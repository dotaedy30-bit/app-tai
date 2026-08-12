Add-Type -AssemblyName System.Drawing

# ---------------------------------------------------------------
# 1) Renomeia as fotos reais (mantendo conteúdo 100% original)
# ---------------------------------------------------------------
$map = @{
  'ChatGPT Image 12_08_2026, 05_09_09 (1).png' = 'alongamento-molde-f1.png'
  'ChatGPT Image 12_08_2026, 05_09_09 (2).png' = 'manutencao-alongamento.png'
  'ChatGPT Image 12_08_2026, 05_09_09 (3).png' = 'esmaltacao-gel-reconstrucao-pe.png'
  'ChatGPT Image 12_08_2026, 05_09_10 (4).png' = 'esmaltacao-gel-mao-pe.png'
  'ChatGPT Image 12_08_2026, 05_09_10 (5).png' = 'manicure-pedicure-simples.png'
  'ChatGPT Image 12_08_2026, 05_09_10 (6).png' = 'spa-pes.png'
  'ChatGPT Image 12_08_2026, 05_09_11 (7).png' = 'alongamento-detalhe.png'
  'ChatGPT Image 12_08_2026, 05_09_11 (8).png' = 'banner-home.png'
}

foreach ($entry in $map.GetEnumerator()) {
  $src = Join-Path (Get-Location) "public\imagem\$($entry.Key)"
  $dst = Join-Path (Get-Location) "public\imagem\$($entry.Value)"
  if (Test-Path $src) {
    if (-not (Test-Path $dst)) { Move-Item -LiteralPath $src -Destination $dst -Force }
    Write-Output "renomeado -> $($entry.Value)"
  } else {
    Write-Output "JA OK: $($entry.Value)"
  }
}

# ---------------------------------------------------------------
# 2) Gera os derivados da LOGO (a original não é alterada)
#    Obs.: ícones PWA precisam ser QUADRADOS -> canvas branco.
# ---------------------------------------------------------------
function Draw-LogoOnCanvas($logoPath, $dstPath, $canvasSize, $logoScale, $bgColor) {
  $canvas = New-Object System.Drawing.Bitmap([int]$canvasSize, [int]$canvasSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($canvas)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clear($bgColor)
  $logo = [System.Drawing.Image]::FromFile($logoPath)
  $fitW = [float]($canvasSize * $logoScale)
  $fitH = [float]($fitW * $logo.Height / $logo.Width)
  $x = [float](($canvasSize - $fitW) / 2)
  $y = [float](($canvasSize - $fitH) / 2)
  $g.DrawImage($logo, $x, $y, $fitW, $fitH)
  $logo.Dispose()
  $g.Dispose()
  $canvas.Save($dstPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $canvas.Dispose()
  Write-Output "gerado -> $dstPath (canvas ${canvasSize}x${canvasSize}, logo ${logoScale}x)"
}

$logo = 'public\icons\ChatGPT Image 12_08_2026, 05_21_46.png'
$dir = Join-Path (Get-Location) 'public\icons'
if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }

# usado pela interface (mantém proporção 3:2 da logo)
$logoApp = Join-Path $dir 'logo-tai-montessi.png'
$src = [System.Drawing.Image]::FromFile($logo)
$bmp = New-Object System.Drawing.Bitmap(536, [int](536 * $src.Height / $src.Width), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($src, 0, 0, $bmp.Width, $bmp.Height)
$g.Dispose(); $src.Dispose()
$bmp.Save($logoApp, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output "gerado -> $logoApp (proporcao original)"

Draw-LogoOnCanvas $logo (Join-Path $dir 'icon-512.png') 512 0.86 ([System.Drawing.Color]::White)
Draw-LogoOnCanvas $logo (Join-Path $dir 'icon-192.png') 192 0.86 ([System.Drawing.Color]::White)
Draw-LogoOnCanvas $logo (Join-Path $dir 'icon-maskable-512.png') 512 0.78 ([System.Drawing.Color]::White)
Draw-LogoOnCanvas $logo (Join-Path $dir 'apple-touch-icon.png') 180 0.9 ([System.Drawing.Color]::White)
Draw-LogoOnCanvas $logo (Join-Path $dir 'favicon.png') 96 0.9 ([System.Drawing.Color]::White)
Draw-LogoOnCanvas $logo (Join-Path (Get-Location) 'public\favicon.png') 64 0.9 ([System.Drawing.Color]::White)

foreach ($old in @('public\favicon.svg', 'public\icons.svg')) {
  if (Test-Path $old) { Remove-Item $old; Write-Output "removido template: $old" }
}
Write-Output 'PWA icons done (origem: chatgpt logo).'