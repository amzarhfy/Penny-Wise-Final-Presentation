# Makes the demo video on slide 4 start by itself when the slide appears (pptxgenjs cannot set this).
# Usage: set-autoplay.ps1 -Pptx deck.pptx   (edits the file in place; run after build-deck.js)
param([Parameter(Mandatory)][string]$Pptx)
$ErrorActionPreference = 'Stop'
$app = New-Object -ComObject PowerPoint.Application; $had = $app.Presentations.Count
try {
  $d = $app.Presentations.Open($Pptx, $false, $false, $false)
  $v = @($d.Slides(4).Shapes | Where-Object { $_.Type -eq 16 })[0]
  if (-not $v) { throw 'no video on slide 4' }
  $v.AnimationSettings.PlaySettings.PlayOnEntry = -1        # msoTrue: play when the slide appears
  $v.AnimationSettings.PlaySettings.HideWhileNotPlaying = 0
  $d.Save()
  "autoplay on: $($v.AnimationSettings.PlaySettings.PlayOnEntry -ne 0)"
  $d.Close()
} finally { if ($had -eq 0 -and $app.Presentations.Count -eq 0) { $app.Quit() }; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($app) }
