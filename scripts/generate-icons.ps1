Add-Type -AssemblyName System.Drawing

function New-Icon($size, $path, $maskable) {
  $bmp = New-Object System.Drawing.Bitmap([int]$size, [int]$size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $rect = New-Object System.Drawing.Rectangle(0, 0, [int]$size, [int]$size)
  $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::White, [System.Drawing.Color]::White, 45.0)
  $colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(255, 249, 168, 212),
    [System.Drawing.Color]::FromArgb(255, 196, 181, 253),
    [System.Drawing.Color]::FromArgb(255, 139, 92, 246)
  )
  $positions = [Single[]]@(0.0, 0.55, 1.0)
  $blend = New-Object System.Drawing.Drawing2D.ColorBlend
  $blend.Colors = $colors
  $blend.Positions = $positions
  $bg.InterpolationColors = $blend

  if ($maskable) {
    $g.FillRectangle($bg, $rect)
  } else {
    $radius = [float]($size * 0.26)
    $d = [float]($radius * 2)
    $pathObj = New-Object System.Drawing.Drawing2D.GraphicsPath
    $pathObj.AddArc(0, 0, $d, $d, 180, 90)
    $pathObj.AddArc([float]($size - $d), 0, $d, $d, 270, 90)
    $pathObj.AddArc([float]($size - $d), [float]($size - $d), $d, $d, 0, 90)
    $pathObj.AddArc(0, [float]($size - $d), $d, $d, 90, 90)
    $pathObj.CloseFigure()
    $g.FillPath($bg, $pathObj)
  }

  $fontSize = [float]($size * 0.44)
  $font = New-Object System.Drawing.Font('Bahnschrift SemiBold', $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $letterRect = New-Object System.Drawing.RectangleF(0, [float]($size * 0.06), [float]$size, [float]($size * 0.42))
  $g.DrawString('T', $font, [System.Drawing.Brushes]::White, $letterRect, $format)

  $h = [float]($size * 0.155)
  $hw = [float]($h / 2)
  $hx = [float](($size - $h) / 2)
  $hy = [float]($size * 0.74)
  $heartPath = New-Object System.Drawing.Drawing2D.GraphicsPath
  $heartPath.AddEllipse($hx, $hy, $hw, $hw)
  $heartPath.AddEllipse(($hx + $hw), $hy, $hw, $hw)
  $heartPath.AddPolygon([System.Drawing.PointF[]]@(
    (New-Object System.Drawing.PointF([float]($hx - $hw * 0.15), [float]($hy + $hw * 0.85))),
    (New-Object System.Drawing.PointF([float]($hx + $h), [float]($hy + $hw * 0.85))),
    (New-Object System.Drawing.PointF([float]($hx + $h / 2), [float]($hy + $h * 1.22)))
  ))
  $g.FillPath([System.Drawing.Brushes]::White, $heartPath)

  $spark = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(242, 255, 255, 255))
  $s1 = [float]($size * 0.035)
  $sx = [float]($size * 0.145)
  $sy = [float]($size * 0.135)
  $g.FillPolygon($spark, [System.Drawing.PointF[]]@(
    (New-Object System.Drawing.PointF($sx, [float]($sy - $s1))),
    (New-Object System.Drawing.PointF([float]($sx + $s1 * 0.55), [float]($sy - $s1 * 0.55))),
    (New-Object System.Drawing.PointF([float]($sx + $s1), $sy)),
    (New-Object System.Drawing.PointF([float]($sx + $s1 * 0.55), [float]($sy + $s1 * 0.55))),
    (New-Object System.Drawing.PointF($sx, [float]($sy + $s1))),
    (New-Object System.Drawing.PointF([float]($sx - $s1 * 0.55), [float]($sy + $s1 * 0.55))),
    (New-Object System.Drawing.PointF([float]($sx - $s1), $sy)),
    (New-Object System.Drawing.PointF([float]($sx - $s1 * 0.55), [float]($sy - $s1 * 0.55)))
  ))
  $dotR = [float]($size * 0.02)
  $g.FillEllipse($spark, [float]($size * 0.78), [float]($size * 0.22), $dotR * 2, $dotR * 2)

  $g.Dispose()
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

$dir = Join-Path (Get-Location) 'public\icons'
if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }

New-Icon 192 (Join-Path $dir 'icon-192.png') $false
New-Icon 512 (Join-Path $dir 'icon-512.png') $false
New-Icon 512 (Join-Path $dir 'icon-maskable-512.png') $true
New-Icon 180 (Join-Path $dir 'apple-touch-icon.png') $false

Write-Output 'Icons generated'