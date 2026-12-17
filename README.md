# Penny Wise — Final Round Presentation Pack

Final round: **Friday 18 December 2026**. Presentation + demo **≤ 5:00** (planned 4:38), then 5:00 of judges' Q&A.

**Order: all the slides first, then the demo, then Thank you.** The demo has **two options, chosen on the day**: **A**, a recorded video (slide 9, 1:34, silent and captioned, narrated live; total 4:36), or **B**, a live demo of the real app (slide 10; total 4:49). Hide the demo slide you don't use. The deck ships in option A (slide 10 hidden). See `Demo_Runbook.md`.

## Deliverables

| File | What it is |
|---|---|
| `SSBT_Final_Presentation.pptx` | 11 main slides (two of them are the demo options; one is hidden) plus 6 backup slides, with speaker notes (time budget, cues, exact lines, video times) on every slide. The demo video is embedded in slide 9 and starts by itself |
| `SSBT_Demo_Video.mp4` | The demo video on its own (1920×1080, 1:34, silent, captioned): a backup if the embedded copy won't play |
| `SSBT_Final_Presentation.pdf` | PDF backup of all 17 slides, both demo options included, exported by Microsoft PowerPoint (slide 9 shows the video's opening card only) |
| `Presenter_Script_4_Members.md` | Who says what, timed sections for both demo options, exact narration, handoffs, video and live cues |
| `Demo_Runbook.md` | Choosing the option · A: the video and its timeline · B: the live demo (setup, demo data, clicks) · C: recovery plan · D: how the video was made |
| `Q_and_A_Prep.md` | 29 likely judge questions with code-accurate answers, each assigned to a member (including questions about the video) |
| `demo-data-seed/` | Made-up demo data (no real records, no API key). Copy it before each run, as the runbook says |
| `screenshots/` | Real screenshots of the latest build running on the demo data, the first-time setup screen (shown on slide 10, so the live demo skips setup), the video's poster frame and a still of the real AI answer |
| `_tools/` | Scripts that rebuild everything (see below) |
| `_work/` | Read-only clone of `main` used for checking and testing, test log, slide renders, the raw video takes and frames. **About 0.6 GB**: delete after the final if you need the space |

Slide order: 1 Title · 2 Problem · 3 Solution · 4 Classes & inheritance · 5 Exceptions · 6 Arrays & file I/O · 7 AI feature · 8 Real-world value · **9 Demo: video (option A)** · **10 Demo: live (option B)** · 11 Thank you / Questions · 12–17 Backup stills.

## What was checked, and against what

- **Project version:** the live repository is `mkhaifit08-eng/penny-wise`; the team moved there from `WIX1002-ERROR-Group-Works` on 10 Dec. Checked `main` @ `5094e96` ("Merge branch 'main'…", after "submission commit"). All **16 PRs are merged and none are open**; the old repository has no open PRs either. So nothing in this pack is PR-only work.
- **Tests:** `mvnw test` on that commit, 16 Dec 2026: **1,128 tests, 0 failures, 0 errors, 0 skipped** (log: `_work/mvn-test.log`).
- **Demo:** run end to end on that commit with isolated demo data: setup, transactions, budget, negative-limit error, health check (93/100 Provisional), Advisor question (fallback path without a key), close and reopen (data kept).
- **Demo video:** recorded 16 Dec 2026 on that commit and the same demo data, **with the real AI key**: bubble tea added (RM 1,311.50 → RM 1,303.00), Food & drinks RM 61.00, −50 rejected and Fun kept at RM 30.00, health check 92/100 Provisional, **a real ILMU answer in about 10 s**, then close and reopen with the data kept. Only waiting time was cut, and the video says so. The timing check confirms each demo line fits its part of the video at 125 words per minute.
- **Feature claims:** each slide claim was checked in the source. GUI-reachable and backend-only features are kept apart: Quick-Add, refunds, subscriptions and PayLater exist in the backend but **are not reachable from the current GUI**, so the slides don't claim them.
- **AI:** the chat returns text only and never edits records. In the current GUI it sends the question, the recent chat turns and, optionally, the education level; **not** the user's transactions (`AdvisorView` passes no assessment context).
- **Team, track, roles:** from the submitted project report (cover: "Track: 8 — Fintech & Personal Finance, Group: ERROR"; individual contribution table), the README team table, and the pitch-video script.

## To confirm before Friday

1. **Which demo option.** Decide on the day and hide the other demo slide (Runbook, "Choosing the option"). The live option has only 11 s spare.
2. **The video plays on the presenting machine.** It worked in PowerPoint on this PC (embedded, autoplay on slide 9). Check once on the venue PC or projector, and carry `SSBT_Demo_Video.mp4` on a USB stick.
3. **Live demo readiness** (option B, or if the judges ask after the video): the app open on the demo data before the session, the key added by its owner, internet available (Runbook B1–B5).
4. **SDG 4 and SDG 12** (slide 8) come from the team's pitch-video script, not the report. Confirm these are the SDGs the team registered.
5. **Team name spelling:** the report says "Group: ERROR" and the pitch says "Team ERROR". Confirm this matches the hackathon registration.
6. **Event wording on slide 1** ("WIX1002 · FOP Hackathon 2026 · Final round") and the faculty line. Adjust if the organisers use a different name.
7. **Roles and speaking order:** the split follows the roles you gave and gives each member about 1:00–1:25 of speaking. Nizar starts the video, or drives the live demo. Agree it as a team.
8. **Venue setup:** projector, clicker, whether PowerPoint on the venue PC plays embedded video, whether Wi-Fi is available (only the live AI step needs it), and whether you may use your own laptop.
9. **`[DEMO LAPTOP — CONFIRM]`**: whose laptop runs the demo. It needs JDK 25 and one earlier run of `mvnw.cmd javafx:run` so Maven dependencies are cached (Runbook B3).

No `[TEAM NAME — CONFIRM]` or `[TRACK — CONFIRM]` placeholders were needed: both are stated in the submitted report.

## Privacy

- No API key, real financial data, matric numbers or personal details are in the slides, notes, scripts or screenshots. Screenshots were taken with `PrintWindow`, so only the Penny Wise window was captured.
- Images have real alt text. By default pptxgenjs writes each image's local file path, which includes the Windows user name, into its alt text. A scan of the final PPTX, the PDF metadata and the Markdown files found no paths, user names, keys or matric numbers.
- `demo-data-seed/` is fictional and contains no `config.txt`. The runbook has the key owner add the key on the demo laptop only, and delete it afterwards.
- **Demo video and the API key:** to record a real AI answer, the existing `config.txt` was copied (not opened or printed) into the throwaway recording folder `_work/rec-home`, with Amzar's approval, and **deleted right after recording**. A search found no `config.txt` left anywhere in this folder. The key never appears on screen: only the Penny Wise window was recorded, and the app doesn't display it. The folder is inside OneDrive, so OneDrive may have briefly synced that copy; the original key file already lives in the same OneDrive.
- The video shows only the Penny Wise window (captured with `PrintWindow`, never the desktop), so no other app, notification or the taskbar can appear. Test recordings that caught other windows were deleted.
- This folder sits inside the old repository's working tree, where Git sees it as untracked (`?? "Final Presentation/"`). **Don't commit it**: it contains a 500 MB clone. Nothing in either repository was edited, committed or pushed.

## Tools installed

- **`pptxgenjs` 3.12.0** (npm), installed locally in `_tools/node_modules`, used to generate the deck. Nothing was installed globally or into the app repository.

Already on the machine and reused, with nothing new installed:
- Microsoft PowerPoint (COM automation): opens the deck to prove it's valid, exports the PDF, renders slide PNGs for checking.
- JDK 25 plus the project's Maven wrapper, to run tests and the app from the `_work` clone. Maven cached its downloads in the usual per-user `%USERPROFILE%\.m2`.
- Windows PowerShell with `System.Drawing`: window screenshots and crops, and the window recorder (`record-window.ps1`).
- **ffmpeg** 9.1 (already installed through winget): turns the recorded frames into video, cuts the clips and adds captions.
- `pdftotext` (from Git for Windows / MSYS2): read the submitted report PDF.
- `_tools/apply_theme.js`, copied from the pptx skill: writes the deck's theme colours.

## Rebuilding

From `_tools` (needs Node.js and PowerPoint):

```powershell
node make-demo-video.js; node timing-check.js; node build-deck.js; node gen-script.js
```

```powershell
powershell -ExecutionPolicy Bypass -File export.ps1 -Pptx "$PWD\..\SSBT_Final_Presentation.pptx" -Pdf "$PWD\..\SSBT_Final_Presentation.pdf" -PngDir "$PWD\..\_work\render"
```

```powershell
powershell -ExecutionPolicy Bypass -File set-demo-mode.ps1 -Pptx "$PWD\..\SSBT_Final_Presentation.pptx" -Mode video
```

Export the PDF before setting the mode, so the PDF keeps both demo slides. `set-demo-mode.ps1` turns on the video's autoplay and hides the unused demo slide.

`make-demo-video.js` needs the recorded takes in `_work` (see `Demo_Runbook.md` part D). Close the deck in PowerPoint before rebuilding, or set `DECK_OUT` to build to another path. `export.ps1` and `set-demo-mode.ps1` never close a PowerPoint window you already have open.

`_tools/content.js` is the single source for the narration. Edit the words there, and the speaker notes, the script and the timing check all follow. `timing-check.js` fails if any part runs over its slot at 140 words per minute, if a demo line doesn't fit its part of the video at 125 words per minute, or if either demo option takes the total over 5:00.
