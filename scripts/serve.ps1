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
  '.woff2' = 'font/woff2'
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
      if (-not $path.StartsWith($root)) { $res.StatusCode = 403; continue }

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
      $bytes = [IO.File]::ReadAllBytes($path)
      $res.ContentLength64 = $bytes.Length
      if ($req.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
    } catch { $res.StatusCode = 500 } finally { $res.Close() }
  }
} finally { $l.Stop() }
