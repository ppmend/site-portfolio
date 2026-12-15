<#
  serve.ps1 — servidor estático local (sem dependências), só em 127.0.0.1.
  Uso:  powershell -ExecutionPolicy Bypass -File scripts\serve.ps1 [-Port 8080] [-AllowWebpWrite]
  -AllowWebpWrite: aceita PUT apenas em /assets/img/*.webp e /assets/img/manifest.json
                   (usado por scripts/to-webp.html para gerar as versões WebP). Desligado por padrão.
  Alternativa equivalente, se tiver Python:  python -m http.server 8080
#>
param([int]$Port = 8080, [switch]$AllowWebpWrite)
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$mime = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'
  '.jpeg' = 'image/jpeg'; '.webp' = 'image/webp'; '.pdf' = 'application/pdf'; '.ico' = 'image/x-icon'
  '.webmanifest' = 'application/manifest+json'; '.txt' = 'text/plain; charset=utf-8'; '.xml' = 'application/xml'
  '.woff2' = 'font/woff2'; '.mp4' = 'video/mp4'; '.mp3' = 'audio/mpeg'
}
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://127.0.0.1:$Port/")
$l.Start()
Write-Host "Servindo $root em http://127.0.0.1:$Port/  (Ctrl+C para parar)"
try {
  while ($l.IsListening) {
    $ctx = $l.GetContext(); $req = $ctx.Request; $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart('/')
      if ($rel -eq '') { $rel = 'index.html' }
      $path = [IO.Path]::GetFullPath((Join-Path $root $rel))
      if ($path -ne $root -and -not $path.StartsWith($root + '\', [StringComparison]::OrdinalIgnoreCase)) { $res.StatusCode = 403; continue }

      if ($req.HttpMethod -eq 'PUT') {
        $okPut = $AllowWebpWrite -and ($rel -match '^assets/img/[a-z0-9-]+\.webp$' -or $rel -eq 'assets/img/manifest.json')
        if (-not $okPut) { $res.StatusCode = 405; continue }
        $fs = [IO.File]::Create($path); $req.InputStream.CopyTo($fs); $fs.Close()
        $res.StatusCode = 201; continue
      }

      if ((Test-Path $path -PathType Container)) { $path = Join-Path $path 'index.html' }
      if (-not (Test-Path $path -PathType Leaf)) {
        $res.StatusCode = 404; $path = Join-Path $root '404.html'
        if (-not (Test-Path $path)) { continue }
      }
      $ext = [IO.Path]::GetExtension($path).ToLower()
      $res.ContentType = if ($mime[$ext]) { $mime[$ext] } else { 'application/octet-stream' }
      $res.Headers.Add('X-Content-Type-Options', 'nosniff')
      $res.Headers.Add('Cache-Control', 'no-cache')
      $file = [IO.File]::OpenRead($path)
      try {
        $start = 0L; $end = $file.Length - 1
        if ($ext -in '.mp3','.mp4') {
          $res.Headers.Add('Accept-Ranges', 'bytes')
          if ($req.Headers['Range'] -match '^bytes=(\d+)-(\d*)$') {
            $start = [long]$Matches[1]
            if ($Matches[2]) { $end = [Math]::Min($end, [long]$Matches[2]) }
            if ($start -gt $end) {
              $res.StatusCode = 416
              $res.Headers.Add('Content-Range', "bytes */$($file.Length)")
              continue
            }
            # Limita a resposta parcial para intercalar áudio e recursos da página.
            $end = [Math]::Min($end, $start + 1048575L)
            $res.StatusCode = 206
            $res.Headers.Add('Content-Range', "bytes $start-$end/$($file.Length)")
          }
        }
        $left = $end - $start + 1
        $res.ContentLength64 = $left
        if ($req.HttpMethod -eq 'HEAD') { continue }
        $file.Position = $start
        $buffer = New-Object byte[] 65536
        while ($left -gt 0) {
          $count = $file.Read($buffer, 0, [Math]::Min(65536L, $left))
          if ($count -eq 0) { break }
          $res.OutputStream.Write($buffer, 0, $count)
          $left -= $count
        }
      } finally { $file.Dispose() }
    } catch [System.Net.HttpListenerException] { # cliente interrompeu a reprodução
    } catch { Write-Warning $_; try { $res.StatusCode = 500 } catch {} } finally { $res.Close() }
  }
} finally { $l.Stop() }
