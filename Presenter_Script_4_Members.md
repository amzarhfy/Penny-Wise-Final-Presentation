# Penny Wise — Presenter Script (4 members)

Final round · Friday 18 December 2026 · **presentation + live demo ≤ 5:00**, then 5:00 judges' Q&A (not counted here).

**Order: slide 1 (event banner), slides 2–9, then the live demo (slide 10), then Thank you (slide 11).** Planned total: **4:18** (0:42 spare, mostly for the AI reply). Spoken words alone take about 3:55 at a slow 125 words per minute.

**The live demo takes 1:13:** Nizar points at the first-time setup screenshot on slide 10 (the setup is already done in the demo data), switches to the app, and clicks through four steps. Each feature owner says one short line. Setup: `Demo_Runbook.md`.

Every fact below was checked against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`). Do not add claims on the day without checking them.

## Who does what

| Member | Speaks on | Speaking time | Code point they own |
|---|---|---|---|
| **Khairul** | Opening, problem, demo step 3 (health check + Advisor), closing line | 1:13 | Health score is calculated in Java by Feature 3 (`AdvisoryFacade` → `FinancialAssessmentEngine`); the AI only explains |
| **Nizar** | Solution, classes & inheritance, demo setup and last line. **Holds the clicker and drives the laptop in the demo** | 1:07 | Three layers; `Category` (abstract) → `StandardCategory` / `CustomCategory` overriding `isActive()` |
| **Fawwaz** | Exceptions, real-world value, demo step 2 (Budget) | 0:57 | `BudgetPlannerException` + 9 subclasses; `ValidationException` in `BudgetPlannerService` |
| **Amzar** | Arrays & file I/O, AI feature, demo step 1 (transaction) | 1:01 | `TransactionStore` array + counter; `TransactionFileStore` temp file + `ATOMIC_MOVE`; `AIHelper` + `AIServiceException` |

**Demo roles:** Nizar clicks; the owner of each step says their line while Nizar clicks. Speak to the judges, not the screen.

## Timing at a glance

| Slide | Section | Speaker(s) | Budget | Clock at end |
|---|---|---|---|---|
| 1 | Opening: event banner | Khairul | 0:03 | 0:03 |
| 2 | Title: team, track, members | Khairul | 0:15 | 0:18 |
| 3 | The problem | Khairul | 0:20 | 0:38 |
| 4 | Our solution | Nizar | 0:22 | 1:00 |
| 5 | Java: classes and inheritance | Nizar | 0:30 | 1:30 |
| 6 | Java: exceptions | Fawwaz | 0:22 | 1:52 |
| 7 | Java: arrays and file I/O | Amzar | 0:22 | 2:14 |
| 8 | The AI feature | Amzar | 0:27 | 2:41 |
| 9 | Real-world value | Fawwaz | 0:19 | 3:00 |
| 10 | Live demo | Nizar, Amzar, Fawwaz, Khairul | 1:13 | 4:13 |
| 11 | Thank you | Khairul | 0:05 | 4:18 |

**Time checks:** leave slide 4 by **1:00**; reach slide 9 by **2:41**; the live demo starts at **3:00**. If the AI hasn't answered after about 10 s of waiting, carry on.

## Script

### Slide 1 · Opening: event banner — 0:03 (0:00 → 0:03)

**Khairul** · 3s
> 🎬 *Cue:* Slide 1 (official WIX1002 FOP Hackathon banner) is on screen when you start. All four stand in speaking order: Khairul, Nizar, Amzar, Fawwaz. Click to slide 2 after the greeting.

"Hello judges."

### Slide 2 · Title: team, track, members — 0:15 (0:03 → 0:18)

**Khairul** · 15s
> 🎬 *Cue:* Slide 2.

"We are Team ERROR from Universiti Malaya, in Track 8, Fintech and Personal Finance. I'm Khairul, the project leader, here with Nizar, Fawwaz and Amzar. This is Penny Wise."

### Slide 3 · The problem — 0:20 (0:18 → 0:38)

**Khairul** · 20s
> 🎬 *Cue:* Slide 3.

"Students spend, save and borrow money every day, but most of us can't see the full picture. Where did my money go? Am I keeping to my budget? Am I financially healthy? Nizar will show how Penny Wise answers that."

➡️ *Handoff to Nizar.*

### Slide 4 · Our solution — 0:22 (0:38 → 1:00)

**Nizar** · 22s
> 🎬 *Cue:* Slide 4. Nizar holds the clicker. On the last sentence, go to slide 5.

"Penny Wise is one JavaFX desktop app with three features. The Financial Tracker records every ringgit. The Budget Planner sets monthly limits and tracks them. And the Financial Advisor scores your financial health and gives AI guidance. First, how we built it; then we'll show it running."

### Slide 5 · Java: classes and inheritance — 0:30 (1:00 → 1:30)

**Nizar** · 30s
> 🎬 *Cue:* Slide 5.

"Under the hood there are three layers. The JavaFX screens only collect input and show results. Java service classes, like TransactionService and BudgetPlannerService, do every calculation and validation. Text files store the data. For inheritance, Category is an abstract class. StandardCategory and CustomCategory extend it and each override isActive, so one Category array holds both kinds."

➡️ *Handoff to Fawwaz.*

### Slide 6 · Java: exceptions — 0:22 (1:30 → 1:52)

**Fawwaz** · 22s
> 🎬 *Cue:* Slide 6.

"For exceptions, Feature 2 has its own family: BudgetPlannerException with nine subclasses, such as ValidationException. Type a negative budget limit, and the screen catches the bad number first. If bad data gets further, the service throws ValidationException, so it is checked twice. You'll see it in our demo."

➡️ *Handoff to Amzar.*

### Slide 7 · Java: arrays and file I/O — 0:22 (1:52 → 2:14)

**Amzar** · 22s
> 🎬 *Cue:* Slide 7.

"The course bans ArrayList for storage, so TransactionStore uses a plain Transaction array with a separate counter, and doubles it when it is full. Saving writes a temporary file, then moves it over the real one, so a crash can't leave a half-written file."

### Slide 8 · The AI feature — 0:27 (2:14 → 2:41)

**Amzar** · 27s
> 🎬 *Cue:* Slide 8.

"Our AI feature is the Advisor chat. First, a Java classifier blocks off-topic or unsafe questions. Then my AIHelper class sends the prompt to the ILMU AI service with timeouts, and logs the reply before showing it. If anything fails, it throws AIServiceException and the app shows a fallback. The AI advises; Java owns the numbers."

➡️ *Handoff to Fawwaz.*

### Slide 9 · Real-world value — 0:19 (2:41 → 3:00)

**Fawwaz** · 19s
> 🎬 *Cue:* Slide 9.

"Why it matters: students get one place to track, plan and improve their money, with data kept on their own computer. It supports SDG 4 and SDG 12, and all 1,128 automated tests pass. Now let's see it running. Nizar?"

➡️ *Handoff to Nizar.*

### Slide 10 · Live demo — 1:13 (3:00 → 4:13)

**Nizar** · 10s
> 🎬 *DEMO CUE:* Slide 10: point at the setup screenshot. Then Alt+Tab to Penny Wise (already open on the Overview, demo data).

"Penny Wise starts with this one-minute setup: a starting balance and any savings. We did it beforehand, so here is the app."

➡️ *Handoff to Amzar.*

**Amzar** · 12s
> 🎬 *DEMO CUE:* Nizar: Add transaction → Bubble tea, 8.50 (Food & Beverages) → Add transaction. The balance drops by RM 8.50.

"I add a bubble tea, eight fifty. It's saved to a text file, and the balance drops."

➡️ *Handoff to Fawwaz.*

**Fawwaz** · 16s
> 🎬 *DEMO CUE:* Nizar: Budget (Food & drinks has gone up) → pencil on Fun → type -50 → Save limit → error dialog → OK.

"The budget counts it automatically: Food and drinks went up by eight fifty. A negative limit is rejected with a clear message, and nothing is saved."

➡️ *Handoff to Khairul.*

**Khairul** · 30s
> 🎬 *DEMO CUE:* Nizar: Advisor → Check → click the question box → Ctrl+V → Ask, then wait without clicking. No reply after about 10 s of waiting: carry on.

"Java calculates the health score, not the AI. Now we ask the Advisor; the question goes to the ILMU AI service. Its reply is advice only and never changes our records. If the AI is down, the app says so and everything else still works."

➡️ *Handoff to Nizar.*

**Nizar** · 5s
> 🎬 *DEMO CUE:* Nizar Alt+Tabs back to the slide show and clicks to slide 11.

"It's all saved in text files for next time."

### Slide 11 · Thank you — 0:05 (4:13 → 4:18)

**Khairul** · 5s
> 🎬 *Cue:* Slide 11 (Thank you / Questions).

"Thank you. We're happy to take your questions."

Stay on slide 11 for Q&A. Use `Q_and_A_Prep.md`: the named owner answers first, others add one sentence at most. Backup stills are slides 12–17.

## Rehearsal notes

- Rehearse the whole thing at least twice on the demo laptop, with a stopwatch, the real AI key and internet. After each run, reset the demo data (`Demo_Runbook.md` step 1) so the bubble tea is gone.
- The demo lines have no numbers to remember. Read any number off the screen: they depend on the data and the date.
- Paste the prepared Advisor question from `Demo_Runbook.md`. Do **not** use the app's starter chip "How do I start saving for a laptop?": in testing it was asked for more detail instead of being answered.
- Never show `config.txt`, the real `%LOCALAPPDATA%\PennyWise` data, or any other window during the demo.
