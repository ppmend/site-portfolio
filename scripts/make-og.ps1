<#
  make-og.ps1 — gera assets/img/og-image.jpg (1200x630) e ícones PNG (192/512) a partir do PFD original.
  Uso: powershell -ExecutionPolicy Bypass -File scripts\make-og.ps1   (rode depois de optimize-images.ps1)
#>
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 86L
$paper = [System.Drawing.Color]::FromArgb(251, 250, 246)
$ink = [System.Drawing.Color]::FromArgb(17, 17, 17)
$acc = [System.Drawing.Color]::FromArgb(31, 78, 158)
$hot = [System.Drawing.Color]::FromArgb(194, 65, 12)

function Grid($g, $w, $h) {
  $minor = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(10, 0, 0, 0)), 1
  $major = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(18, 0, 0, 0)), 1
  for ($x = 0; $x -lt $w; $x += 10) { $g.DrawLine($(if ($x % 50 -eq 0) { $major } else { $minor }), $x, 0, $x, $h) }
  for ($y = 0; $y -lt $h; $y += 10) { $g.DrawLine($(if ($y % 50 -eq 0) { $major } else { $minor }), 0, $y, $w, $y) }
}

# ---------- OG 1200x630 ----------
$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'; $g.InterpolationMode = 'HighQualityBicubic'
$g.Clear($paper); Grid $g $W $H
$pfd = [System.Drawing.Image]::FromFile((Resolve-Path 'assets-raw/pfd-original.png'))
$pw = 700; $ph = [int]($pfd.Height * $pw / $pfd.Width)
$attr = New-Object System.Drawing.Imaging.ImageAttributes
$cm = New-Object System.Drawing.Imaging.ColorMatrix
$cm.Matrix00 = 0.33; $cm.Matrix01 = 0.33; $cm.Matrix02 = 0.33
$cm.Matrix10 = 0.33; $cm.Matrix11 = 0.33; $cm.Matrix12 = 0.33
$cm.Matrix20 = 0.33; $cm.Matrix21 = 0.33; $cm.Matrix22 = 0.33
$attr.SetColorMatrix($cm)
$rect = New-Object System.Drawing.Rectangle 470, 70, $pw, $ph
$g.FillRectangle([System.Drawing.Brushes]::White, $rect)
$g.DrawImage($pfd, $rect, 0, 0, $pfd.Width, $pfd.Height, 'Pixel', $attr)
$pen = New-Object System.Drawing.Pen $ink, 2
$g.DrawRectangle($pen, $rect)
# carimbo
$g.FillRectangle([System.Drawing.Brushes]::White, 40, 70, 400, 495)
$g.DrawRectangle($pen, 40, 70, 400, 495)
$g.DrawLine($pen, 40, 108, 440, 108)
$mono = New-Object System.Drawing.Font 'Consolas', 13
$monoB = New-Object System.Drawing.Font 'Consolas', 17, ([System.Drawing.FontStyle]::Bold)
$big = New-Object System.Drawing.Font 'Segoe UI Semibold', 40
$mid = New-Object System.Drawing.Font 'Segoe UI', 15
$bInk = New-Object System.Drawing.SolidBrush $ink
$bMut = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(85, 85, 79))
$bAcc = New-Object System.Drawing.SolidBrush $acc
$bHot = New-Object System.Drawing.SolidBrush $hot
$g.DrawString('FOLHA 1/1 · PFD · PORTFÓLIO', $mono, $bMut, 56, 80)
$g.DrawString('Pedro Paulo', $big, $bInk, 52, 130)
$g.DrawString('N. Mendonça', $big, $bInk, 52, 192)
$g.DrawString('Engenharia Química · UFU', $monoB, $bInk, 58, 280)
$g.DrawString('9º período', $monoB, $bInk, 58, 306)
$g.DrawString("Fórmula SAE (LAMAU) · CFD (MFLab)", $mid, $bMut, 56, 348)
$g.FillRectangle((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(251, 233, 223))), 58, 410, 360, 44)
$g.DrawRectangle((New-Object System.Drawing.Pen $hot, 2), 58, 410, 360, 44)
$g.FillEllipse($bHot, 74, 426, 12, 12)
$g.DrawString('Buscando estágio em processos', (New-Object System.Drawing.Font 'Consolas', 14, ([System.Drawing.FontStyle]::Bold)), $bHot, 94, 421)
$g.DrawString('Role para acompanhar a corrente →', $mono, $bAcc, 58, 520)
# header CW
$cw = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(91, 155, 213)), 2
$cw.DashPattern = @(6, 3)
$g.DrawLine($cw, 0, 36, $W, 36)
$g.DrawString('COOLING WATER — CW', $mono, (New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(45, 106, 168))), 40, 12)
$g.Dispose()
$bmp.Save((Join-Path (Get-Location) 'assets/img/og-image.jpg'), $jpeg, $ep)
$bmp.Dispose(); $pfd.Dispose()

# ---------- ícones (coluna de destilação) ----------
foreach ($s in 192, 512) {
  $b = New-Object System.Drawing.Bitmap $s, $s
  $g = [System.Drawing.Graphics]::FromImage($b); $g.SmoothingMode = 'AntiAlias'
  $g.Clear($paper)
  $k = $s / 32.0
  $p = New-Object System.Drawing.Pen $ink, (2 * $k)
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $r = 12 * $k
  $path.AddArc(10 * $k, 3 * $k, $r, $r, 180, 180); $path.AddArc(10 * $k, 17 * $k, $r, $r, 0, 180); $path.CloseFigure()
  $g.FillPath([System.Drawing.Brushes]::White, $path); $g.DrawPath($p, $path)
  $tp = New-Object System.Drawing.Pen $ink, (1.5 * $k)
  foreach ($y in 10, 14, 18, 22) { $g.DrawLine($tp, 10 * $k, $y * $k, 22 * $k, $y * $k) }
  $g.DrawLine((New-Object System.Drawing.Pen $acc, (2.5 * $k)), 3 * $k, 16 * $k, 10 * $k, 16 * $k)
  $g.DrawLine($p, 22 * $k, 6 * $k, 29 * $k, 6 * $k); $g.DrawLine($p, 22 * $k, 26 * $k, 29 * $k, 26 * $k)
  $g.Dispose()
  $b.Save((Join-Path (Get-Location) "assets/img/icon-$s.png"), [System.Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
}
Write-Host 'ok: og-image.jpg, icon-192.png, icon-512.png'
