# Penny Wise — Demo Runbook

**Order on the day: all the slides first (1–8), then the demo (slide 9 or 10), then Thank you (11).** The demo has two options, and **we choose one on the day**. Both fit the 5 minutes.

| | **Option A · Recorded video** (slide 9) | **Option B · Live demo** (slide 10) |
|---|---|---|
| What | `SSBT_Demo_Video.mp4` (1:34, silent, captioned), narrated live | The real app on made-up demo data, run in front of the judges |
| Planned total | 4:36 (0:24 spare) | 4:49 (0:11 spare) |
| Who | Nizar holds the clicker; each owner speaks over their part | Nizar drives the laptop; the same owners speak |
| Needs | PowerPoint on the presenting machine | JDK 25, the demo data, the AI key, internet (for the AI step), our own laptop on the projector |
| Risk | Low: nothing can go wrong in the app | Medium: the AI can be slow; the venue Wi-Fi may fail |
| Setup | Part A | Part B (do A too, as the fallback) |

Both were run against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`; all 16 PRs merged, none open).

### Choosing the option in the deck

The deck holds both demo slides. **Hide the one you won't use.** In PowerPoint's slide thumbnails, right-click slide **10** (for the video) or slide **9** (for live) → **Hide Slide**. The deck ships in **option A** (slide 10 hidden). A hidden slide is skipped in the slide show, so the clicker goes 8 → demo → 11.

Or, with the deck closed, run this from `_tools`. `-Mode live` hides slide 9 instead:

```powershell
powershell -ExecutionPolicy Bypass -File set-demo-mode.ps1 -Pptx "$PWD\..\SSBT_Final_Presentation.pptx" -Mode video
```

**Switching during the show:** type `9` (or `10`) and press Enter to jump to that slide, even if it is hidden. Use this if the live demo fails: jump to slide 9 and play the video instead.

Simple rule for deciding: **choose live only if our own laptop is on the projector, the internet works there, and we've rehearsed it that morning.** Otherwise play the video.

---

## A. Option A: the demo video (slide 9)

### What is in it

Recorded on **16 Dec 2026** from the real app (`main` @ `5094e96`), on the made-up demo data in `demo-data-seed/`, with a **real answer from the ILMU AI service**. Only the Penny Wise window was recorded, so no other app, notification or taskbar appears. **Only waiting time was cut**: the AI's reply took about 10 s, and a caption says so. Every number on screen is what the app showed.

| Video time | Caption at the bottom | Speaker starts | What the app shows |
|---|---|---|---|
| 0:00–0:12 | Opening card, then "Overview: balance, money in and out, budget used" | **Nizar** | Balance RM 1,311.50, budget used 27% |
| 0:12–0:26 | **1 ·** Add a spending: Bubble tea, RM 8.50 … | **Amzar** | Add transaction dialog → balance RM 1,303.00, Bubble tea at the top of the list |
| 0:26–0:52 | **2 ·** The budget counts it automatically … | **Fawwaz** | Food & drinks RM 61.00 of RM 200 → Fun limit set to −50 → *"Please enter the limit as a number, e.g. 300.00."* → Fun stays RM 30.00 |
| 0:52–1:25 | **3 ·** Health check: the score is calculated in Java … | **Khairul** | Score **92/100 Provisional** (Spending 84, Budget 100) → question asked → "about 10 s cut" → real AI answer scrolls |
| 1:25–1:34 | **4 ·** App closed and reopened … | **Nizar** | Reopened app still shows RM 1,303.00 and Bubble tea (loaded from the text files) |

**Rule for speakers: start when your numbered caption appears.** The video does not wait for you. If you are behind, drop your last sentence, never the handoff. The exact lines are in `Presenter_Script_4_Members.md` and in the slide 9 notes.

### Setup (the evening before, and again 15 minutes before)

1. Copy the whole `Final Presentation` folder to the presenting laptop, and also to a USB stick.
2. Open `SSBT_Final_Presentation.pptx` in PowerPoint and check that slide 10 is hidden (its thumbnail is greyed out). Start the Slide Show and go to slide 9 (type `9`, Enter): **the video starts by itself** (if it does not, click it once). Watch it play to the end once on the venue projector, if you can.
3. The video is **silent**, so sound settings don't matter. Turn on Windows **Do not disturb** anyway.
4. Rehearse at least twice with the video playing and a stopwatch. The demo should start at about **2:57**.

The video is embedded inside the PPTX (about 4 MB), so the PPTX works on its own. The PDF can't play video. It has both demo slides, and slide 9 shows only the video's opening card.

---

## B. Option B: live demo (slide 10)

Used when we choose the live option. Also used if we played the video and the judges then ask to see it live (in Q&A time). Budget: **1:47**, including the AI wait. The exact lines and cues are in `Presenter_Script_4_Members.md` (slide 10) and the slide 10 notes.

**No setup screen in the live demo.** A brand-new data folder opens on the first-time setup screen ("Welcome to Penny Wise"). The demo seed already contains that setup (RM 800 starting money, "New laptop" goal of RM 1,500 with RM 200 saved), so the app opens straight on the Overview. Slide 10 shows a real screenshot of the setup screen, and Nizar mentions it in one sentence before switching to the app. If the app opens on the setup screen on the day, the wrong data folder was used: redo B1 and B3.

On the day: hide slide **9** (see "Choosing the option" above). Set up part A too, so the video is ready if the live demo fails.

### B1–B5. Setup (before the session starts, so the app is already open)

**Demo laptop:** `[DEMO LAPTOP — CONFIRM]`. It needs JDK 25 (Eclipse Temurin 25). The tested route is the Maven wrapper; Maven itself is not needed.

**B1. Get a clean copy of the demo data.** The demo uses made-up data in its own folder, never anyone's real `%LOCALAPPDATA%\PennyWise` data. Run this in PowerShell from the `Final Presentation` folder. It replaces the demo folder with the seed:

```powershell
Remove-Item -Recurse -Force "$env:USERPROFILE\PennyWise-demo" -ErrorAction SilentlyContinue; Copy-Item -Recurse ".\demo-data-seed" "$env:USERPROFILE\PennyWise-demo"
```

What the seed contains (all fictional):

| Item | Value |
|---|---|
| Opening balance | RM 800.00, savings goal "New laptop" RM 1,500 with RM 200 saved |
| Transactions (16 Dec 2026) | +600.00 Monthly allowance · −7.50 Nasi lemak lunch · −45.00 Weekly groceries · −12.00 Grab to campus · −6.00 Printing lecture notes · −18.00 Movie night |
| December 2026 budget | Food & drinks RM 200 (Food & Beverages) · Transport RM 80 (Transportation) · Fun RM 30 (Entertainment) |
| Starting screen values | Balance **RM 1,311.50** · spent RM 88.50 · budget used **27%** |

**B2. Add the AI key (the key owner does this, never on the projector).** Create `%USERPROFILE%\PennyWise-demo\config\config.txt` with one line in the format of `config\config.txt.example`:

```
ILMU_API_KEY=<your key>
```

Do not commit, screenshot, share or paste this file anywhere. Delete `PennyWise-demo` after the final.

**B3. Start the app on the demo data.** Run this in PowerShell from a clean checkout of `main`. `Final Presentation\_work\penny-wise-main` is one, and it is the checkout that was tested:

```powershell
$env:SSBT_HOME = "$env:USERPROFILE\PennyWise-demo"; .\mvnw.cmd -q javafx:run
```

- The first start downloads Maven dependencies (needs internet). After that the window appears in about 20 seconds.
- `SSBT_HOME` must be set **in the same window** that starts the app, or the app opens the real data folder instead. Check that the Overview shows **RM 1,311.50**. If it shows anything else, close it and fix this first.
- The `WARNING: A restricted method…` lines in the terminal are harmless.
- Not tested: launching `PennyWise.exe` with `SSBT_HOME`. Use the Maven command above.

**B4. Prepare the screen.**
- Maximize the Penny Wise window, leave it on **Overview**, then switch to the slide show. Alt+Tab must go straight between the slide show and Penny Wise.
- Turn on Windows **Do not disturb**, and quit WhatsApp, WeChat, ChatGPT and similar apps. Hide the taskbar if you can.
- Keep the PowerShell window minimized, not closed: closing it closes the app.
- Copy the Advisor question to the clipboard, so Nizar can paste it with Ctrl+V:
  `How can I cut my food spending to save money for my laptop goal?`

**B5. Rehearse the live path once** with the key and internet on, then redo B1 (and B2) so it starts from the clean seed again.

### B6. Click-by-click sequence (Nizar's hands, speaker in brackets)

| # | Who speaks | Nizar does | What should appear |
|---|---|---|---|
| 0 | Nizar | On slide 10, Alt+Tab to Penny Wise (Overview already open) | Balance RM 1,311.50, budget used 27%, savings RM 200 |
| 1 | Amzar | **Add transaction** (top right) → keep **Money out** → *What was it?* `Bubble tea` → *Amount* `8.50` → Category stays **Food & Beverages** → **Add transaction** | Balance drops by RM 8.50 (to **RM 1,303.00** from the clean seed), and the new row appears in Recent transactions |
| 2 | Fawwaz | Sidebar **Budget** → point at Food & drinks → pencil ✏️ on the **Fun** row → type `-50` (the old value is already selected) → **Save limit** | Food & drinks now shows RM 61.00 spent. Error dialog: *"Please enter the limit as a number, e.g. 300.00."* → click **OK**. Fun still shows RM 30.00 |
| 3 | Khairul | Sidebar **Advisor** → **Check** (month December 2026) | A score out of 100. It was **92** (Spending 84, Budget 100) on 16 Dec after the bubble tea. It depends on the date, so read it off the screen |
| 4 | Khairul | Click the question box → Ctrl+V the prepared question → **Ask**. Wait; don't click again | A real AI answer (about 10 s on 16 Dec), or without key/internet the fallback: *"The AI advisor is unavailable right now — everything else in Penny Wise still works…"*. **No reply after about 15 s of waiting: carry on to step 5** |
| 5 | Nizar | Says the data is saved in text files, Alt+Tabs back to the slide show, clicks to slide 11 | — |

**Notes on step 4:**
- The Ask request runs on the app's UI thread, so **the window freezes until the reply arrives** (timeouts: 10 s to connect, 30 s to read). That is normal. Don't click.
- Use **only** the prepared question. In testing, the starter chip *"How do I start saving for a laptop?"* came back as *"…needs a bit more detail…"* because the Java scope checker didn't recognise "saving" as a money keyword. Questions about stocks or crypto, or asking the AI to change records, are rejected on purpose.
- There is no close-and-reopen in the live demo: the app takes about 20 s to start. Nizar says the data is saved instead; the video shows the restart.
- The answer is shown as plain text, so Markdown symbols like `##` and `**` appear. Its money examples may be in dollars: the AI does not see our records or our currency (see Q&A Q18 and Q26).

---

## C. Recovery plan (decide in under 5 seconds)

| Problem | Do this |
|---|---|
| The video doesn't start on slide 9 | Click it once. If it still doesn't play, Esc out of the slide show and double-click `SSBT_Demo_Video.mp4` (any video player) and narrate as planned. |
| PowerPoint can't play video at all (venue PC) | Play `SSBT_Demo_Video.mp4` from the USB stick in any player. If no player works, use backup slides **12–17** (stills of the same flow) and say the same lines, starting with "Here is the same flow from our latest build". |
| A speaker falls behind the video | Drop your last sentence and hand over. Never pause the video to catch up. |
| Projector or laptop problem | Use `SSBT_Final_Presentation.pdf` from a USB stick on any machine. Slides 12–17 hold the stills. |
| Live demo: app won't start or freezes | Don't troubleshoot in front of the judges. Say "Here is the same flow, recorded from the real app", Alt+Tab to the slide show, type `9`, Enter, and narrate the video (the video lines). |
| Live demo: AI slow or no internet | Say "If the AI is unavailable, Penny Wise tells you and everything else keeps working." If the fallback appears, point at it: that is the `AIServiceException` path working. |
| Live demo: Overview doesn't show RM 1,311.50 before the session (wrong data folder) | Close the app, re-run B1 and B3 (set `SSBT_HOME`). If there's no time, switch to option A: hide slide 10 and unhide slide 9. |
| Running more than 10 s late when the demo starts (after 2:57) | In the live demo, Nizar skips his last line. In the video, speakers drop their last sentence. |

After every rehearsal of the live path, re-run **B1** so the bubble tea from the last run is gone.

---

## D. How the video was made (to re-record it)

1. Seed copied to a throwaway folder (`_work/rec-home`). The key owner's `config.txt` was copied in **without being opened or shown**, and deleted straight after recording.
2. App started with `SSBT_HOME` pointing at that folder, window maximized.
3. `_tools/record-window.ps1` recorded **only the Penny Wise windows** (the main window plus its dialogs, using `PrintWindow`) as timed frames, with the cursor. The flow was run once. Then the app was closed and reopened, and that was recorded as a second take.
4. `_tools/frames-to-video.js` turned the frames into two takes at their real speed. `_tools/make-demo-video.js` cut them into `SSBT_Demo_Video.mp4`, and added the opening card and captions under the app picture. The clip times and captions are listed at the top of that script.
5. `_tools/timing-check.js` checks that each speaker's line fits their part of the video at 125 words per minute.

To re-record: repeat 1–4 (the clip times in `make-demo-video.js` will need adjusting for a new take), then rebuild the deck (README, "Rebuilding").

---

## E. Facts the demo shows, with the code behind them

| Shown on screen | Code that does it |
|---|---|
| Transaction validated, then saved | `TransactionService` + `TransactionValidator` → `TransactionFileStore.save()` (temp file + `ATOMIC_MOVE`) |
| Budget spending counted from transactions | `F1TransactionReadAdapter` → `BudgetPlannerService` utilisation, through category mappings |
| Negative limit rejected | `Fx.parseAmount` throws `NumberFormatException` → `BudgetView` shows the dialog. `BudgetPlannerService.setCategoryBudget` would also throw `ValidationException` |
| Health score | `AdvisoryFacade.requestFullAssessment` → `FinancialAssessmentEngine` (pure Java, no AI) |
| Advisor answer | `RequestScopeClassifier` → `AdvisoryGuidanceService` → `AIHelper.ask()` (ILMU) → logged to `ai_log.txt` → shown as text only |
| Data survives a restart | All records reload from the `.txt` files under `SSBT_HOME\data` |
