# Penny Wise — Live Demo Runbook

**On the day we do a live demo of the real app, starting from zero (no data), after the slides.** The order is the event banner (slide 1), slides 2–9, then the live demo (slide 10, **1:35**), then Thank you (slide 11). Planned total: **4:40** of the 5:00, so there is only **0:20 spare**: keep to the lines.

**Nizar presents the whole demo alone**: clicking and saying one short line per step. The others stand by. Five steps:

| # | Step | Feature shown | What it proves |
|---|---|---|---|
| 0 | **First-time setup**, done live: RM 500 to start | Setup | A brand-new user starts on the real setup screen |
| 1 | Allowance in (RM 600), bubble tea out (RM 8.50) | F1 | F1: validated, saved to a text file, balance updates |
| 2 | Budget: a −50 limit is rejected, then Food RM 200 | F2 | Bad input is rejected (exception handling); F2 counts spending from F1 automatically |
| 3 | Health check, then ask the AI Advisor | F3 | F3: the score comes from Java, not the AI; the AI gives advice only |
| 4 | Back to the slides | Storage | Everything is saved in local text files |

**Why the allowance matters:** the health score's Spending part compares spending with income this month. The setup balance is not income, so without the allowance Java has too little evidence and shows no overall score ("Not produced"). With it, the score appears.

Tested on the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`; all 16 PRs merged, none open). The full flow from an empty folder was run in the real app on 17 Dec 2026; the results are in the "What should appear" column below.

---

## 1. Setup (before the session starts, so the app is already open)

**Demo laptop: Khairul's.** Nizar presents on it, so rehearse on that laptop. It needs JDK 25 (Eclipse Temurin 25), internet (for the AI step) and its own connection to the projector. The tested route is the Maven wrapper; Maven itself is not needed.

**1a. Make an empty demo folder.** The demo never uses anyone's real `%LOCALAPPDATA%\PennyWise` data. This deletes any earlier demo folder and makes a new, empty one:

```powershell
Remove-Item -Recurse -Force "$env:USERPROFILE\PennyWise-demo" -ErrorAction SilentlyContinue; New-Item -ItemType Directory "$env:USERPROFILE\PennyWise-demo\config" | Out-Null
```

**1b. Add the AI key (the key owner does this, never on the projector).** Create `%USERPROFILE%\PennyWise-demo\config\config.txt` with one line in the format of `config\config.txt.example`:

```
ILMU_API_KEY=<your key>
```

Do not commit, screenshot, share or paste this file anywhere. Delete `PennyWise-demo` after the final. This file is the only thing in the folder: there are no records.

**1c. Start the app on the empty folder.** Run this in PowerShell from a clean checkout of `main`. `Final Presentation\_work\penny-wise-main` is one, and it is the checkout that was tested:

```powershell
$env:SSBT_HOME = "$env:USERPROFILE\PennyWise-demo"; .\mvnw.cmd -q javafx:run
```

- The first start downloads Maven dependencies (needs internet). After that the window appears in about 20 seconds.
- `SSBT_HOME` must be set **in the same window** that starts the app, or the app opens the real data folder instead. Check that it opens on **"Welcome to Penny Wise"** (the setup screen). If it opens on the Overview, it has found data: close it and redo 1a–1c.
- The `WARNING: A restricted method…` lines in the terminal are harmless.
- Not tested: launching `PennyWise.exe` with `SSBT_HOME`. Use the Maven command above.

**1d. Prepare the screen.**
- Maximize the Penny Wise window and leave it on the setup screen. Open `SSBT_Final_Presentation.pptx` and start the slide show. Alt+Tab must go straight between the slide show and Penny Wise.
- Turn on Windows **Do not disturb**, and quit WhatsApp, WeChat, ChatGPT and similar apps. Hide the taskbar if you can.
- Keep the PowerShell window minimized, not closed: closing it closes the app.
- Copy the Advisor question to the clipboard, so Nizar can paste it with Ctrl+V:
  `How can I cut my food spending to save more of my allowance?`
  It matches the demo (allowance in, food spending out). The demo has no savings goal, so don't mention one.

**1e. Rehearse** the whole presentation at least twice with the key and internet on, with a stopwatch. Afterwards redo **1a–1c** (the key file goes with the folder, so 1b too) so the setup screen appears again.

---

## 2. Click by click (slide 10)

| # | Line (Nizar) | Nizar does | What should appear |
|---|---|---|---|
| 0 | Setup | Alt+Tab to Penny Wise (setup screen) → *Money you can spend right now* `500` → leave the savings boxes empty → **Start using Penny Wise** | Overview: balance **RM 500.00**, "No transactions yet" |
| 1 | Money in and out | **Add transaction** (top right) → **Money in** → *What was it?* `Allowance` → *Amount* `600` → **Add transaction**. Then **Add transaction** → keep **Money out** → `Bubble tea` → `8.50` → Category stays **Food & Beverages** → **Add transaction** | Balance **RM 1,091.50** (money in RM 600.00, spent RM 8.50) |
| 2 | Budget | Sidebar **Budget** → **Create December 2026 budget** → **Add your first category** → *Category name* `Food` → *Monthly limit* `-50` → **Add category** → error → **OK**. Then **Add your first category** → `Food` → `200` → **Add category** (*Count spending from* stays **Food & Beverages**) | Error dialog: *"Please enter the limit as a number, e.g. 300.00."* and no category added. Then Food: **RM 8.50 spent**, RM 191.50 left, On track |
| 3 | Health check + AI | Sidebar **Advisor** → **Check** → click the question box → Ctrl+V → **Ask**. Wait; don't click again | A score out of 100 (it was **99, Provisional**: Spending 99, Budget 100; read it off the screen). Then a real AI answer, or the fallback: *"The AI advisor is unavailable right now — everything else in Penny Wise still works…"*. **No reply after about 10 s of waiting: carry on** |
| 4 | Saved | Alt+Tab back to the slide show → click to slide 11 | — |

The exact lines are in `Presenter_Script_4_Members.md` and the slide 10 notes.

**Notes:**
- Type amounts without "RM". On the Budget page the buttons say **"Create December 2026 budget"** and **"Add your first category"** only while the budget is empty, which it is in this demo.
- The Ask request runs on the app's UI thread, so **the window freezes until the reply arrives** (timeouts: 10 s to connect, 30 s to read). That is normal. Don't click.
- Use **only** the prepared question; it passed the scope check on empty data on 17 Dec. The starter chips are not safe: on 17 Dec *"How can I spend less on food?"* came back as *"…needs a bit more detail…"*, and so did *"How do I start saving for a laptop?"* earlier. Questions about stocks or crypto, or asking the AI to change records, are rejected on purpose.
- No close-and-reopen live: the app takes about 20 s to start. Nizar says the data is saved instead. (Restart was tested: the data reloads from the text files.)
- The answer is shown as plain text, so Markdown symbols like `##` and `**` appear. Its money examples may be in dollars: the AI does not see our records or our currency (see Q&A Q18 and Q26).

---

## 3. Recovery plan (decide in under 5 seconds)

| Problem | Do this |
|---|---|
| App won't start before the session | Redo 1a–1c. If it still fails, use the backup video (below) instead of the live app. |
| App opens on the Overview instead of the setup screen | It found old data or the wrong folder. Close it, redo 1a–1c. |
| App freezes during the demo, for more than about 15 s | Don't troubleshoot in front of the judges. Say "Here is the same flow, recorded from our real app", Alt+Tab to the slide show, Esc, double-click `SSBT_Demo_Video.mp4`, and say the same lines. Or click to backup slides **12–17** (stills of the same flow). |
| A typo in a dialog | Cancel and redo that one dialog. Don't explain it. |
| AI slow or no internet | Say "If the AI is unavailable, Penny Wise tells you and everything else keeps working." If the fallback appears, point at it: that is the `AIServiceException` path working. |
| Health check shows no score ("Not produced") | The allowance was missed. Say "It needs income this month before Java will score it", and move on. |
| Projector or laptop problem | Use `SSBT_Final_Presentation.pdf` from a USB stick on any machine. Slides 12–17 hold the stills. |
| Running late when the demo starts (after 3:05) | Nizar skips the −50 test: go straight to Food, 200. |

---

## 4. Backup video (only if the live demo fails)

`SSBT_Demo_Video.mp4` (0:44, silent, captioned) shows the same main steps, recorded from the real app on 16 Dec 2026 with a real AI answer. It started from prepared demo data (`demo-data-seed/`), not from zero, so its numbers differ (balance RM 1,303.00, score 92). Only clicking and waiting time were cut, and it says so on screen. It is **not** in the deck: play it from the folder only if the live app fails. Carry it on a USB stick.

How it was made: the seed was copied to a throwaway folder, and the key owner's `config.txt` was copied in **without being opened or shown** and deleted straight after recording. `_tools/record-window.ps1` recorded only the Penny Wise windows (`PrintWindow`), `_tools/frames-to-video.js` made the takes, and `_tools/make-demo-video.js` cut them and added the captions.

---

## 5. Facts the demo shows, with the code behind them

| Shown on screen | Code that does it |
|---|---|
| First-time setup | `BudgetTrackerApp` shows the Welcome screen when there is no data; the amount is saved as the opening balance, not as income |
| Transaction validated, then saved | `TransactionService` + `TransactionValidator` → `TransactionFileStore.save()` (temp file + `ATOMIC_MOVE`) |
| Negative limit rejected | `Fx.parseAmount` throws `NumberFormatException` → `BudgetView` shows the dialog before anything is created |
| Budget spending counted from transactions | `F1TransactionReadAdapter` → `BudgetPlannerService` utilisation, through the Food & Beverages mapping |
| Health score | `AdvisoryFacade.requestFullAssessment` → `FinancialAssessmentEngine` (pure Java, no AI). Fewer than 2 scored areas → no score; 2–3 → Provisional; 4 → Assessed |
| Advisor answer | `RequestScopeClassifier` → `AdvisoryGuidanceService` → `AIHelper.ask()` (ILMU) → logged to `ai_log.txt` → shown as text only |
| Data is kept for next time | All records reload from the `.txt` files under `SSBT_HOME\data` |
