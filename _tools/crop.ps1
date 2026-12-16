# Crops a PNG: crop.ps1 in.png out.png x y w h
param($In, $Out, [int]$X, [int]$Y, [int]$W, [int]$H)
Add-Type -AssemblyName System.Drawing
$b = [System.Drawing.Bitmap]::FromFile($In)
$c = $b.Clone((New-Object System.Drawing.Rectangle $X, $Y, $W, $H), $b.PixelFormat)
$c.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png); $c.Dispose(); $b.Dispose()
