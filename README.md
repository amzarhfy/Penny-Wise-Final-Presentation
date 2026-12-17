# Penny Wise — Final Round Presentation Pack

Final round: **Friday 18 December 2026**. Presentation + live demo **≤ 5:00** (planned 4:40), then 5:00 of judges' Q&A.

**Order: the official event banner (slide 1), slides 2–9, then a live demo of the real app **starting from zero, with no data** (slide 10, 1:35), then Thank you.** Nizar fills in the first-time setup screen live, then clicks through four steps. **Nizar presents the whole demo alone**, clicking and speaking. Only 0:20 is spare, so keep to the lines. See `Demo_Runbook.md`.

## Deliverables

| File | What it is |
|---|---|
| `SSBT_Final_Presentation.pptx` | 11 main slides plus 6 backup slides, with speaker notes (time budget, cues, exact lines) on every slide |
| `SSBT_Demo_Video.mp4` | **Backup only**, not in the deck: the same four steps recorded from the real app (0:44, silent, captioned). Play it only if the live app fails |
| `SSBT_Final_Presentation.pdf` | PDF backup of all 17 slides, exported by Microsoft PowerPoint |
| `Presenter_Script_4_Members.md` | Who says what, timed sections, exact narration, handoffs and demo cues |
| `Demo_Runbook.md` | Live demo setup (empty folder), click-by-click steps, recovery plan, backup video |
| `Q_and_A_Prep.md` | 29 likely judge questions with code-accurate answers, each assigned to a member (including questions about the demo) |
| `demo-data-seed/` | Made-up data used for the backup video and backup stills only. The live demo starts from an empty folder |
| `screenshots/` | Real screenshots of the latest build running on the demo data, the first-time setup screen (slide 10) and a still of the real AI answer |
| `_tools/` | Scripts that rebuild everything (see below) |
| `_work/` | Read-only clone of `main` used for checking and testing, test log, slide renders, the raw video takes and frames. **About 0.6 GB**: delete after the final if you need the space |

Slide order: 1 Event banner · 2 Title · 3 Problem · 4 Solution · 5 Classes & inheritance · 6 Exceptions · 7 Arrays & file I/O · 8 AI feature · 9 Real-world value · **10 Live demo** (with the setup screenshot) · 11 Thank you / Questions · 12–17 Backup stills.

## What was checked, and against what

- **Project version:** the live repository is `mkhaifit08-eng/penny-wise`; the team moved there from `WIX1002-ERROR-Group-Works` on 10 Dec. Checked `main` @ `5094e96` ("Merge branch 'main'…", after "submission commit"). All **16 PRs are merged and none are open**; the old repository has no open PRs either. So nothing in this pack is PR-only work.
- **Tests:** `mvnw test` on that commit, 16 Dec 2026: **1,128 tests, 0 failures, 0 errors, 0 skipped** (log: `_work/mvn-test.log`).
- **Live demo from zero:** run on that commit from an empty folder on 17 Dec 2026: setup RM 500, allowance RM 600 and bubble tea RM 8.50 (balance RM 1,091.50), −50 limit rejected, Food RM 200 counting RM 8.50, health check 99/100 Provisional, the prepared Advisor question accepted (fallback without a key). Without the allowance the health check gives no score.
- **Earlier demo-data run:** on that commit with isolated demo data: setup, transactions, budget, negative-limit error, health check (93/100 Provisional), Advisor question (fallback path without a key), close and reopen (data kept).
- **Backup video:** recorded 16 Dec 2026 on that commit and the same demo data, **with the real AI key**, and cut to 0:44 on 17 Dec (only clicking and waiting removed): bubble tea added (RM 1,311.50 → RM 1,303.00), Food & drinks RM 61.00, −50 rejected and Fun kept at RM 30.00, health check 92/100 Provisional, **a real ILMU answer in about 10 s**, then close and reopen with the data kept. The video says on screen what was cut.
- **Feature claims:** each slide claim was checked in the source. GUI-reachable and backend-only features are kept apart: Quick-Add, refunds, subscriptions and PayLater exist in the backend but **are not reachable from the current GUI**, so the slides don't claim them.
- **AI:** the chat returns text only and never edits records. In the current GUI it sends the question, the recent chat turns and, optionally, the education level; **not** the user's transactions (`AdvisorView` passes no assessment context).
- **Team, track, roles:** from the submitted project report (cover: "Track: 8 — Fintech & Personal Finance, Group: ERROR"; individual contribution table), the README team table, and the pitch-video script.

## To confirm before Friday

1. **Live demo readiness:** the app open on an empty folder (setup screen showing) before the session, the key added by its owner, internet available (Runbook step 1). Rehearse it at least twice with a stopwatch.
2. **Backup:** carry `SSBT_Demo_Video.mp4` and the PDF on a USB stick, in case the live app or the laptop fails.
3. **The new live flow from zero** was clicked through in the app but not rehearsed with speakers. Time it: the demo slot is 1:35 and only 0:20 of the 5:00 is spare.
4. **SDG 4 and SDG 12** (slide 9) come from the team's pitch-video script, not the report. Confirm these are the SDGs the team registered.
5. **Team name spelling:** the report says "Group: ERROR" and the pitch says "Team ERROR". Confirm this matches the hackathon registration.
6. **Event banner (slide 1, its own slide):** the official WIX1002 FOP Hackathon UM banner (`_tools/assets/wix1002-fop-hackathon-banner.png`). It is only 718×409 px, so at full-slide size it looks a little soft on a big screen: ask the organisers for a higher-resolution copy and drop it in at the same path. Also check the event wording on slide 2 ("WIX1002 · FOP Hackathon 2026 · Final round").
7. **Roles and speaking order:** the split follows the roles you gave and gives Khairul, Fawwaz and Amzar about 0:40–0:50 of speaking each, and Nizar about 2:30. Nizar presents the whole live demo alone (about 1:35 of it). Agree it as a team.
8. **Venue setup:** projector, clicker, whether you may use your own laptop (the live demo needs it), and whether Wi-Fi is available (the AI step needs it).
9. **Demo laptop: Khairul's.** Before Friday, check it has JDK 25 (Eclipse Temurin 25), a clean checkout of `main`, and one earlier run of `mvnw.cmd javafx:run` so Maven dependencies are cached (Runbook 1c). Nizar presents the demo on it, so Nizar should rehearse on that laptop.

No `[TEAM NAME — CONFIRM]` or `[TRACK — CONFIRM]` placeholders were needed: both are stated in the submitted report.

## Privacy

- No API key, real financial data, matric numbers or personal details are in the slides, notes, scripts or screenshots. Screenshots were taken with `PrintWindow`, so only the Penny Wise window was captured.
- Images have real alt text. By default pptxgenjs writes each image's local file path, which includes the Windows user name, into its alt text. A scan of the final PPTX, the PDF metadata and the Markdown files found no paths, user names, keys or matric numbers.
- `demo-data-seed/` is fictional and contains no `config.txt`. The live demo folder holds only the key file, which the key owner adds on the demo laptop and deletes afterwards.
- **Backup video and the API key:** to record a real AI answer, the existing `config.txt` was copied (not opened or printed) into the throwaway recording folder `_work/rec-home`, with Amzar's approval, and **deleted right after recording**. A search found no `config.txt` left anywhere in this folder. The key never appears on screen: only the Penny Wise window was recorded, and the app doesn't display it. The folder is inside OneDrive, so OneDrive may have briefly synced that copy; the original key file already lives in the same OneDrive.
- The video shows only the Penny Wise window (captured with `PrintWindow`, never the desktop), so no other app, notification or the taskbar can appear. Test recordings that caught other windows were deleted.
- This folder is its own Git repository (`amzarhfy/Penny-Wise-Final-Presentation`). Its `.gitignore` keeps `_work/` (the 0.6 GB clone and recordings) out. Nothing in the app repositories was edited, committed or pushed.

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
node timing-check.js; node build-deck.js; node gen-script.js
```

```powershell
powershell -ExecutionPolicy Bypass -File export.ps1 -Pptx "$PWD\..\SSBT_Final_Presentation.pptx" -Pdf "$PWD\..\SSBT_Final_Presentation.pdf" -PngDir "$PWD\..\_work\render"
```

Close the deck in PowerPoint before rebuilding, or set `DECK_OUT` to build to another path. `export.ps1` never closes a PowerPoint window you already have open. `make-demo-video.js` rebuilds the backup video from the recorded takes in `_work`.

`_tools/content.js` is the single source for the narration. Edit the words there, and the speaker notes, the script and the timing check all follow. `timing-check.js` fails if any part runs over its slot at 140 words per minute, or if the total goes over 5:00.
