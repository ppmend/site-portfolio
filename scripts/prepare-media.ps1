# Recria os loops e os posters a partir das simulacoes originais (1920 x 1080).
# Exemplo: .\scripts\prepare-media.ps1 -FFmpeg "C:\ffmpeg\bin\ffmpeg.exe"
param([string] $FFmpeg = 'ffmpeg', [switch] $IncludeAudio)

$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$sources = Join-Path $project 'atualizacoes'
$output = Join-Path $project 'assets/video'
New-Item -Path $output -ItemType Directory -Force | Out-Null

# Os rotulos de aletas ja estao em ingles. Nas outras simulacoes, manter os
# valores, unidades e os mapas de cores e substituir apenas o texto da escala.
$fonts = ($env:WINDIR -replace '\\','/') -replace ':','\:'
$times = "drawtext=fontfile='$fonts/Fonts/times.ttf'"
$arial = "drawtext=fontfile='$fonts/Fonts/arial.ttf'"
$temperature = "${times}:text='Temperature ($([char]176)C)':fontsize=36:fontcolor=black"
$english = @{
    cubo     = "drawbox=x=550:y=300:w=110:h=390:color=white:t=fill,transpose=clock,${temperature}:x=(w-text_w)/2-52:y=556,transpose=cclock"
    cavidade = "drawbox=x=814:y=170:w=74:h=420:color=white:t=fill,transpose=clock,${temperature}:x=(w-text_w)/2-34:y=822,transpose=cclock"
    mistura  = "drawbox=x=420:y=232:w=440:h=52:color=white:t=fill,${arial}:text='Velocity magnitude':fontsize=35:x=(w-text_w)/2:y=247:fontcolor=black"
    karman   = "drawbox=x=490:y=278:w=300:h=64:color=white:t=fill,${times}:text='Velocity (m/s)':fontsize=36:x=(w-text_w)/2:y=304:fontcolor=black"
}

# Recortar o campo e as legendas separadamente permite eliminar as margens
# brancas sem mudar a geometria das simulacoes nem descartar as escalas.
function Convert-Simulation {
    param($Name, $Source, $PosterTime, $Filter, $Duration)
    $inputFile = Join-Path $sources "$Source.mp4"
    $trim = @()
    if ($Duration) { $trim = @('-t', $Duration) }
    $variants = @{ $Name = $Filter }
    if ($english[$Name]) { $variants["$Name-en"] = "$Filter,$($english[$Name])" }
    foreach ($id in $variants.Keys) {
        $movie = Join-Path $output "$id.mp4"
        $poster = Join-Path $output "$id.jpg"
        Write-Host "Gerando $id"
        & $FFmpeg -hide_banner -loglevel error -y @trim -i $inputFile -an -sn -map_metadata -1 `
            -filter_complex "[0:v]fps=25,$($variants[$id]),setsar=1" -c:v libx264 -crf 18 -preset medium `
            -pix_fmt yuv420p -movflags +faststart $movie
        if ($LASTEXITCODE) { throw "Falha ao converter $Source" }
        & $FFmpeg -hide_banner -loglevel error -y -ss $PosterTime -i $movie -frames:v 1 -q:v 2 -update 1 $poster
        if ($LASTEXITCODE) { throw "Falha ao gerar a previa de $Source" }
    }
}

Convert-Simulation 'cubo' 'conveccao natural em cubo' '4.5' `
    'split[a][b];[a]crop=870:1080:726:0,pad=870:1160:0:80:white[plot];[b]crop=270:70:0:0[ra];[plot][ra]overlay=20:8,scale=660:880:flags=lanczos'
Convert-Simulation 'cavidade' 'conveccao natural em cavidade diferencialmente aquecida' '0.68' `
    'split[a][b];[a]crop=1184:936:556:36[plot];[b]crop=270:132:0:0[ra];[plot][ra]overlay=18:2,scale=888:702:flags=lanczos' '5'
Convert-Simulation 'mistura' 'camada de mistura' '1.2' `
    'split[a][b];[a]crop=1920:340:0:314[plot];[b]crop=900:254:36:766,pad=1920:254:510:0:white[legend];[plot][legend]vstack,scale=1280:396:flags=lanczos'
Convert-Simulation 'aletas' 'Transferencia de calor em aletas' '4' `
    'crop=1392:800:232:190,scale=1044:600:flags=lanczos'
Convert-Simulation 'karman' 'karman4' '9.6' `
    'crop=1920:690:0:274,scale=1280:460:flags=lanczos'

# O arquivo fornecido usa AAC apesar da extensao MP3. Atenuar antes de codificar
# tambem limita o volume nos navegadores que ignoram HTMLMediaElement.volume.
if ($IncludeAudio) {
    $audio = Join-Path $project 'assets/audio'
    New-Item -Path $audio -ItemType Directory -Force | Out-Null
    $track = Join-Path $sources 'Chill Brazilian Music Ultimate Soothing Lofi Instrumental Beats - LoFi tropical.mp3'
    & $FFmpeg -nostdin -loglevel error -y -i $track -map 0:a:0 -vn -map_metadata -1 -af 'volume=-12dB' -ar 32000 -ac 1 -c:a libmp3lame -b:a 56k (Join-Path $audio 'lofi.mp3')
    if ($LASTEXITCODE) { throw 'Falha ao converter a musica ambiente' }
}
