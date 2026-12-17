# Chooses the demo option in the deck: -Mode video shows slide 9 (recorded video) and hides slide 10 (live);
# -Mode live does the opposite. Also makes the video start by itself (pptxgenjs cannot set this).
# Usage: set-demo-mode.ps1 -Pptx deck.pptx -Mode video|live   (edits the file in place; close it in PowerPoint first)
# By hand instead: in PowerPoint, right-click slide 9 or 10 in the thumbnails → Hide Slide.
param([Parameter(Mandatory)][string]$Pptx, [Parameter(Mandatory)][ValidateSet('video', 'live')][string]$Mode)
$ErrorActionPreference = 'Stop'
$app = New-Object -ComObject PowerPoint.Application; $had = $app.Presentations.Count
try {
  $d = $app.Presentations.Open($Pptx, $false, $false, $false)
  $vs = $d.Slides(9); $ls = $d.Slides(10)
  $v = @($vs.Shapes | Where-Object { $_.Type -eq 16 })[0]
  if (-not $v) { throw 'no video on slide 9' }
  if ($ls.Shapes.Title.TextFrame.TextRange.Text -ne 'Live demo') { throw 'slide 10 is not the live demo slide' }
  $v.AnimationSettings.PlaySettings.PlayOnEntry = -1        # msoTrue: play when the slide appears
  $v.AnimationSettings.PlaySettings.HideWhileNotPlaying = 0
  $vs.SlideShowTransition.Hidden = [int]($Mode -eq 'live') * -1
  $ls.SlideShowTransition.Hidden = [int]($Mode -eq 'video') * -1
  $d.Save()
  "mode $Mode`: slide 9 (video) hidden=$($vs.SlideShowTransition.Hidden -ne 0), slide 10 (live) hidden=$($ls.SlideShowTransition.Hidden -ne 0), autoplay=$($v.AnimationSettings.PlaySettings.PlayOnEntry -ne 0)"
  $d.Close()
} finally { if ($had -eq 0 -and $app.Presentations.Count -eq 0) { $app.Quit() }; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($app) }
