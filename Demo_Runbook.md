# Penny Wise — Live Demo Runbook

**On the day we do a live demo of the real app, after the slides.** The order is the event banner (slide 1), slides 2–9, then the live demo (slide 10, **1:13**), then Thank you (slide 11). Planned total: **4:18** of the 5:00.

The demo is four steps on made-up data, with one short line from each feature owner while Nizar clicks:

| # | Step | Who speaks | What it proves |
|---|---|---|---|
| 0 | **First-time setup**, shown as a screenshot on slide 10 | Nizar | The app's starting point (balance and savings). It's already done in the demo data, so no time is spent typing it live |
| 1 | Add a bubble tea, RM 8.50 | Amzar | F1: validated, saved to a text file, balance updates |
| 2 | Budget page, then try a −50 limit | Fawwaz | F2 counts spending from F1 automatically; bad input is rejected (exception handling) |
| 3 | Health check, then ask the AI Advisor | Khairul | F3: the score comes from Java, not the AI; the AI gives advice only |
| 4 | Back to the slides | Nizar | Everything is saved in local text files |

Tested on the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`; all 16 PRs merged, none open).

---

## 1. Setup (before the session starts, so the app is already open)

**Demo laptop:** `[DEMO LAPTOP — CONFIRM]`. It needs JDK 25 (Eclipse Temurin 25), internet (for the AI step) and its own connection to the projector. The tested route is the Maven wrapper; Maven itself is not needed.

**1a. Get a clean copy of the demo data.** The demo uses made-up data in its own folder, never anyone's real `%LOCALAPPDATA%\PennyWise` data. Run this in PowerShell from the `Final Presentation` folder. It replaces the demo folder with the seed:

```powershell
Remove-Item -Recurse -Force "$env:USERPROFILE\PennyWise-demo" -ErrorAction SilentlyContinue; Copy-Item -Recurse ".\demo-data-seed" "$env:USERPROFILE\PennyWise-demo"
```

The seed already contains the **first-time setup**, which is why the app opens on the Overview and not on the "Welcome to Penny Wise" screen. Slide 10 shows that screen as a real screenshot. What the seed contains (all fictional):

| Item | Value |
|---|---|
| First-time setup | RM 800.00 to spend, savings goal "New laptop" RM 1,500 with RM 200 saved |
| Transactions (16 Dec 2026) | +600.00 Monthly allowance · −7.50 Nasi lemak lunch · −45.00 Weekly groceries · −12.00 Grab to campus · −6.00 Printing lecture notes · −18.00 Movie night |
| December 2026 budget | Food & drinks RM 200 (Food & Beverages) · Transport RM 80 (Transportation) · Fun RM 30 (Entertainment) |
| Starting screen values | Balance **RM 1,311.50** · spent RM 88.50 · budget used **27%** |

**1b. Add the AI key (the key owner does this, never on the projector).** Create `%USERPROFILE%\PennyWise-demo\config\config.txt` with one line in the format of `config\config.txt.example`:

```
ILMU_API_KEY=<your key>
```

Do not commit, screenshot, share or paste this file anywhere. Delete `PennyWise-demo` after the final.

**1c. Start the app on the demo data.** Run this in PowerShell from a clean checkout of `main`. `Final Presentation\_work\penny-wise-main` is one, and it is the checkout that was tested:

```powershell
$env:SSBT_HOME = "$env:USERPROFILE\PennyWise-demo"; .\mvnw.cmd -q javafx:run
```

- The first start downloads Maven dependencies (needs internet). After that the window appears in about 20 seconds.
- `SSBT_HOME` must be set **in the same window** that starts the app, or the app opens the real data folder instead. Check that the Overview shows **RM 1,311.50**. If it shows the setup screen or anything else, close it and redo 1a and 1c.
- The `WARNING: A restricted method…` lines in the terminal are harmless.
- Not tested: launching `PennyWise.exe` with `SSBT_HOME`. Use the Maven command above.

**1d. Prepare the screen.**
- Maximize the Penny Wise window and leave it on **Overview**. Open `SSBT_Final_Presentation.pptx` and start the slide show. Alt+Tab must go straight between the slide show and Penny Wise.
- Turn on Windows **Do not disturb**, and quit WhatsApp, WeChat, ChatGPT and similar apps. Hide the taskbar if you can.
- Keep the PowerShell window minimized, not closed: closing it closes the app.
- Copy the Advisor question to the clipboard, so Nizar can paste it with Ctrl+V:
  `How can I cut my food spending to save money for my laptop goal?`

**1e. Rehearse** the whole presentation once with the key and internet on, then redo 1a and 1b so it starts from the clean seed again.

---

## 2. Click by click (slide 10)

| # | Who speaks | Nizar does | What should appear |
|---|---|---|---|
| 0 | Nizar | Points at the setup screenshot on slide 10, then Alt+Tabs to Penny Wise | Overview: balance RM 1,311.50, budget used 27% |
| 1 | Amzar | **Add transaction** (top right) → keep **Money out** → *What was it?* `Bubble tea` → *Amount* `8.50` → Category stays **Food & Beverages** → **Add transaction** | Balance drops by RM 8.50 (to **RM 1,303.00** from the clean seed); the new row appears in Recent transactions |
| 2 | Fawwaz | Sidebar **Budget** → pencil ✏️ on the **Fun** row → type `-50` (the old value is already selected) → **Save limit** → **OK** | Food & drinks shows RM 61.00 spent. Error dialog: *"Please enter the limit as a number, e.g. 300.00."* Fun still shows RM 30.00 |
| 3 | Khairul | Sidebar **Advisor** → **Check** → click the question box → Ctrl+V → **Ask**. Wait; don't click again | A score out of 100 (it was **92** on 16 Dec; read it off the screen). Then a real AI answer (about 10 s on 16 Dec), or the fallback: *"The AI advisor is unavailable right now — everything else in Penny Wise still works…"*. **No reply after about 10 s of waiting: carry on** |
| 4 | Nizar | Alt+Tab back to the slide show → click to slide 11 | — |

The exact lines are in `Presenter_Script_4_Members.md` and the slide 10 notes.

**Notes:**
- The Ask request runs on the app's UI thread, so **the window freezes until the reply arrives** (timeouts: 10 s to connect, 30 s to read). That is normal. Don't click.
- Use **only** the prepared question. In testing, the starter chip *"How do I start saving for a laptop?"* came back as *"…needs a bit more detail…"* because the Java scope checker didn't recognise "saving" as a money keyword. Questions about stocks or crypto, or asking the AI to change records, are rejected on purpose.
- No close-and-reopen live: the app takes about 20 s to start. Nizar says the data is saved instead. (Restart was tested: the data reloads from the text files.)
- The answer is shown as plain text, so Markdown symbols like `##` and `**` appear. Its money examples may be in dollars: the AI does not see our records or our currency (see Q&A Q18 and Q26).

---

## 3. Recovery plan (decide in under 5 seconds)

| Problem | Do this |
|---|---|
| App won't start or freezes before the session | Redo 1a and 1c. If it still fails, use the backup video (below) instead of the live app. |
| App freezes during the demo, for more than about 15 s | Don't troubleshoot in front of the judges. Say "Here is the same flow, recorded from our real app", Alt+Tab to the slide show, Esc, double-click `SSBT_Demo_Video.mp4`, and say the same lines. Or click to backup slides **12–17** (stills of the same flow). |
| AI slow or no internet | Say "If the AI is unavailable, Penny Wise tells you and everything else keeps working." If the fallback appears, point at it: that is the `AIServiceException` path working. |
| Overview doesn't show RM 1,311.50, or the setup screen appears (wrong data folder) | Close the app, redo 1a and 1c (set `SSBT_HOME`). |
| Projector or laptop problem | Use `SSBT_Final_Presentation.pdf` from a USB stick on any machine. Slides 12–17 hold the stills. |
| Running late when the demo starts (after 3:00) | Nizar skips the setup sentence and Alt+Tabs straight to the app. |

After every rehearsal, redo **1a** so the bubble tea from the last run is gone.

---

## 4. Backup video (only if the live demo fails)

`SSBT_Demo_Video.mp4` (0:44, silent, captioned) shows the same four steps, recorded from the real app on 16 Dec 2026 with the same demo data and a real AI answer. Only clicking and waiting time were cut, and it says so on screen. It is **not** in the deck: play it from the folder only if the live app fails. Carry it on a USB stick.

How it was made: the seed was copied to a throwaway folder, and the key owner's `config.txt` was copied in **without being opened or shown** and deleted straight after recording. `_tools/record-window.ps1` recorded only the Penny Wise windows (`PrintWindow`), `_tools/frames-to-video.js` made the takes, and `_tools/make-demo-video.js` cut them and added the captions.

---

## 5. Facts the demo shows, with the code behind them

| Shown on screen | Code that does it |
|---|---|
| Transaction validated, then saved | `TransactionService` + `TransactionValidator` → `TransactionFileStore.save()` (temp file + `ATOMIC_MOVE`) |
| Budget spending counted from transactions | `F1TransactionReadAdapter` → `BudgetPlannerService` utilisation, through category mappings |
| Negative limit rejected | `Fx.parseAmount` throws `NumberFormatException` → `BudgetView` shows the dialog. `BudgetPlannerService.setCategoryBudget` would also throw `ValidationException` |
| Health score | `AdvisoryFacade.requestFullAssessment` → `FinancialAssessmentEngine` (pure Java, no AI) |
| Advisor answer | `RequestScopeClassifier` → `AdvisoryGuidanceService` → `AIHelper.ask()` (ILMU) → logged to `ai_log.txt` → shown as text only |
| Data is kept for next time | All records reload from the `.txt` files under `SSBT_HOME\data` |
