<#
  optimize-images.ps1 — pipeline de imagens do portfólio (sem dependências: usa .NET System.Drawing).
  - corrige orientação EXIF
  - redimensiona (lado maior: 1600 px "lg" e 800 px "sm")
  - grava JPEG progressivo q=80 com nomes kebab-case em assets/img/
  - grava assets/img/manifest.json com largura/altura/cor dominante (usado como placeholder)
  WebP: rode depois scripts/to-webp.html no navegador (ver README) — o .NET não codifica WebP.

  Uso (na raiz do projeto):  powershell -ExecutionPolicy Bypass -File scripts\optimize-images.ps1
#>
param(
  [string]$Raw = "assets-raw",
  [string]$Out = "assets/img"
)
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

# origem (relativa a assets-raw) -> nome final
$map = [ordered]@{
  'foto-de-perfil.png'                                   = 'perfil'
  'foto-parte-final.jpeg'                                = 'contato-formula-sae'
  'lamau/foto equipe.jpeg'                               = 'lamau-equipe'
  'lamau/lamau eu foto.jpg'                              = 'lamau-pedro'
  'lamau/TIME LAMAU NA COMPETICAO.jpeg'                  = 'lamau-competicao'
  'lamau/trabalho carroceria.jpg'                        = 'lamau-carroceria'
  'monitorias/quadro de uma aula minha de cinetica.jpg'  = 'monitoria-cinetica'
  'monitorias/quadro de uma aula minha de mecflu.jpg'    = 'monitoria-mecflu'
  'pesquisa/eu apresentando trabalho na COBEQIC.jpeg'    = 'cobeqic-apresentacao'
  'pesquisa/UFU na COBEQIC.jpeg'                         = 'cobeqic-ufu'
  'pesquisa/foto comunica ciencia 2024.jfif'             = 'comunica-ciencia-2024'
  'pesquisa/foto comunica ciencia 2025.jfif'             = 'comunica-ciencia-2025'
  'PET/eu dando o minicurso de mat*tica.jpg'             = 'pet-minicurso'
  'PET/foto eu na jorneq.jpg'                            = 'pet-jorneq'
  'processos/simulador COCO.jpg'                         = 'coco-simulador'
  'processos/visita tecnica para a bioaroeira.jpg'       = 'visita-bioaroeira'
  'projeto de evaporadores/Algoritmo_1.png'              = 'evaporadores-algoritmo'
  'projeto de evaporadores/M*ltiplosEfeitos.png'         = 'evaporadores-multiplos-efeitos'
  # imagens extraídas de reference/PedroPauloCurriculo.docx (word/media) — ver README
  'docx/chassi-iso.png'                                  = 'chassi-iso'
  'docx/chassi-lateral.png'                              = 'chassi-lateral'
  'docx/evaporadores-perfil-temperatura.png'             = 'evaporadores-perfil-temperatura'
  'docx/cfd-conveccao-natural.png'                       = 'cfd-conveccao-natural'
  'docx/gotas-deteccao-opencv.png'                       = 'gotas-deteccao-opencv'
  'docx/gotas-distribuicao.png'                          = 'gotas-distribuicao'
  # PFD original rasterizado (gerado por scripts/rasterize-pfd.ps1)
  'pfd-original.png'                                     = 'pfd-original'
}

New-Item -ItemType Directory -Force $Out | Out-Null
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 80L

function Fix-Orientation($img) {
  if ($img.PropertyIdList -contains 0x0112) {
    $o = $img.GetPropertyItem(0x0112).Value[0]
    switch ($o) {
      2 { $img.RotateFlip('RotateNoneFlipX') } 3 { $img.RotateFlip('Rotate180FlipNone') }
      4 { $img.RotateFlip('Rotate180FlipX') }  5 { $img.RotateFlip('Rotate90FlipX') }
      6 { $img.RotateFlip('Rotate90FlipNone') } 7 { $img.RotateFlip('Rotate270FlipX') }
      8 { $img.RotateFlip('Rotate270FlipNone') }
    }
    try { $img.RemovePropertyItem(0x0112) } catch {}
  }
}

function Save-Resized($img, $max, $path, $flatten) {
  $s = [Math]::Min(1.0, $max / [Math]::Max($img.Width, $img.Height))
  $w = [int][Math]::Round($img.Width * $s); $h = [int][Math]::Round($img.Height * $s)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  $g.Clear([System.Drawing.Color]::White)
  $g.DrawImage($img, 0, 0, $w, $h)
  $g.Dispose()
  $bmp.Save($path, $jpeg, $ep)
  return $bmp
}

$manifest = [ordered]@{}
foreach ($k in $map.Keys) {
  $src = Get-ChildItem -Path (Join-Path $Raw $k) | Select-Object -First 1
  if (-not $src) { Write-Warning "não encontrado: $k"; continue }
  $name = $map[$k]
  try { $img = [System.Drawing.Image]::FromFile($src.FullName) }
  catch {
    # .jfif que na verdade são WebP: decodifica via WIC (WPF) e repassa ao GDI+ como PNG
    Add-Type -AssemblyName PresentationCore
    $fs = [IO.File]::OpenRead($src.FullName)
    $dec = [System.Windows.Media.Imaging.BitmapDecoder]::Create($fs, 'PreservePixelFormat', 'OnLoad')
    $enc = New-Object System.Windows.Media.Imaging.PngBitmapEncoder
    $enc.Frames.Add($dec.Frames[0]); $ms = New-Object IO.MemoryStream; $enc.Save($ms); $fs.Close()
    $img = [System.Drawing.Image]::FromStream($ms)
  }
  Fix-Orientation $img
  $lg = Save-Resized $img 1600 (Join-Path $Out "$name.jpg") $true
  $sm = Save-Resized $img 800  (Join-Path $Out "$name-sm.jpg") $true
  # cor dominante (média de 1x1)
  $one = New-Object System.Drawing.Bitmap 1, 1
  $g = [System.Drawing.Graphics]::FromImage($one); $g.InterpolationMode = 'HighQualityBilinear'; $g.DrawImage($sm, 0, 0, 1, 1); $g.Dispose()
  $c = $one.GetPixel(0, 0)
  $manifest[$name] = [ordered]@{ w = $lg.Width; h = $lg.Height; smw = $sm.Width; smh = $sm.Height; color = ('#{0:x2}{1:x2}{2:x2}' -f $c.R, $c.G, $c.B) }
  $lg.Dispose(); $sm.Dispose(); $one.Dispose(); $img.Dispose()
  Write-Host ("{0,-34} {1}x{2}" -f $name, $manifest[$name].w, $manifest[$name].h)
}
$manifest | ConvertTo-Json | Set-Content -Encoding utf8 (Join-Path $Out 'manifest.json')
