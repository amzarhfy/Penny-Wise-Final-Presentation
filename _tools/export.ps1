# Opens the deck in the installed Microsoft PowerPoint (proves it opens), saves a PDF copy,
# and renders every slide to PNG for visual checks. Usage: export.ps1 -Pptx deck.pptx -Pdf out.pdf -PngDir dir
param([Parameter(Mandatory)][string]$Pptx, [Parameter(Mandatory)][string]$Pdf, [string]$PngDir)
$ErrorActionPreference = 'Stop'
$app = New-Object -ComObject PowerPoint.Application
# PowerPoint is single-instance: if the user already has decks open, only close ours and never Quit.
$hadOpen = $app.Presentations.Count
try {
  $deck = $app.Presentations.Open($Pptx, $true, $false, $false)  # ReadOnly, Untitled=false, WithWindow=false
  "opened: $($deck.Slides.Count) slides, notes pages: $(@($deck.Slides | Where-Object { $_.NotesPage.Shapes.Placeholders.Count -ge 2 -and $_.NotesPage.Shapes.Placeholders(2).TextFrame.TextRange.Text.Length -gt 0 }).Count) with notes"
  $deck.SaveAs($Pdf, 32)  # ppSaveAsPDF
  "pdf: $Pdf"
  if ($PngDir) {
    New-Item -ItemType Directory -Force $PngDir | Out-Null
    Get-ChildItem $PngDir -Filter 'slide-*.png' | Remove-Item
    foreach ($s in $deck.Slides) { $s.Export((Join-Path $PngDir ('slide-{0:D2}.png' -f $s.SlideIndex)), 'PNG', 1600, 900) }
    "pngs: $PngDir"
  }
  $deck.Close()
} finally { if ($hadOpen -eq 0 -and $app.Presentations.Count -eq 0) { $app.Quit() }; [System.Runtime.InteropServices.Marshal]::ReleaseComObject($app) | Out-Null }
