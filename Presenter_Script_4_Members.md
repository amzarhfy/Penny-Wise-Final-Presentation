# Penny Wise — Presenter Script (4 members)

Final round · Friday 18 December 2026 · **presentation + demo ≤ 5:00**, then 5:00 judges' Q&A (not counted here).

**Order: all the slides first, then the demo, then Thank you.** The demo has two options. **Decide on the day** and hide the other demo slide:

| Option | Slide | Planned total | Spare |
|---|---|---|---|
| **A · Recorded video** (1:34, silent, captioned; the team narrates over it) | 9 | **4:36** | 0:24 |
| **B · Live demo** (Nizar runs the real app; same steps and speakers) | 10 | **4:49** | 0:11 |

To choose: in PowerPoint, right-click the demo slide you **won't** use (9 or 10) in the thumbnails → **Hide Slide**. The deck ships in option A (slide 10 hidden). See `Demo_Runbook.md`.

The live option has less spare time, and the AI reply can be slow. If the AI hasn't answered after about 15 s of waiting, carry on (cue in Part B).

Every fact below was checked against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`). Do not add claims on the day without checking them.

## Who does what

| Member | Speaks on | Speaking time (video / live) | Code point they own |
|---|---|---|---|
| **Khairul** | Opening, problem, demo step 3 (health check + Advisor), closing line | 1:13 / 1:22 | Health score is calculated in Java by Feature 3 (`AdvisoryFacade` → `FinancialAssessmentEngine`); the AI only explains |
| **Nizar** | Solution, classes & inheritance, demo intro/outro. **Holds the clicker**; starts the video, or drives the laptop in the live option | 1:13 / 1:11 | Three layers; `Category` (abstract) → `StandardCategory` / `CustomCategory` overriding `isActive()` |
| **Fawwaz** | Exceptions, real-world value, demo step 2 (Budget) | 1:07 / 1:09 | `BudgetPlannerException` + 9 subclasses; `ValidationException` in `BudgetPlannerService` |
| **Amzar** | Arrays & file I/O, AI feature, demo step 1 (transaction) | 1:03 / 1:07 | `TransactionStore` array + counter; `TransactionFileStore` temp file + `ATOMIC_MOVE`; `AIHelper` + `AIServiceException` |

**Demo roles (both options):** the feature owner of each step speaks. **Video:** start speaking when your numbered caption appears (1 · Amzar, 2 · Fawwaz, 3 · Khairul, 4 · Nizar). The video does not wait: if you fall behind, drop your last sentence, never the handoff. **Live:** Nizar clicks while you speak; speak to the judges, not the screen.

## Timing at a glance

| Slide | Section | Speaker(s) | Budget | Clock at end (video / live) |
|---|---|---|---|---|
| 1 | Title: team, track, members | Khairul | 0:15 | 0:15 |
| 2 | The problem | Khairul | 0:20 | 0:35 |
| 3 | Our solution | Nizar | 0:22 | 0:57 |
| 4 | Java: classes and inheritance | Nizar | 0:30 | 1:27 |
| 5 | Java: exceptions | Fawwaz | 0:22 | 1:49 |
| 6 | Java: arrays and file I/O | Amzar | 0:22 | 2:11 |
| 7 | The AI feature | Amzar | 0:27 | 2:38 |
| 8 | Real-world value | Fawwaz | 0:19 | 2:57 |
| 9 | Demo · option A: video | Nizar, Amzar, Fawwaz, Khairul | 1:34 | 4:31 / — |
| 10 | Demo · option B: live | Nizar, Amzar, Fawwaz, Khairul | 1:47 | — / 4:44 |
| 11 | Thank you | Khairul | 0:05 | 4:36 / 4:49 |

**Time checks:** leave slide 3 by **0:57**; reach slide 8 by **2:38**; the demo starts at **2:57**. If you are more than 10 s behind at the demo, Nizar skips the outro line and goes straight to Thank you.

## Script

### Slide 1 · Title: team, track, members — 0:15 (0:00 → 0:15)

**Khairul** · 15s
> 🎬 *Cue:* Slide 1 on screen. All four stand in speaking order: Khairul, Nizar, Amzar, Fawwaz.

"Hello judges. We are Team ERROR from Universiti Malaya, in Track 8, Fintech and Personal Finance. I'm Khairul, the project leader, here with Nizar, Fawwaz and Amzar. This is Penny Wise."

### Slide 2 · The problem — 0:20 (0:15 → 0:35)

**Khairul** · 20s
> 🎬 *Cue:* Slide 2.

"Students spend, save and borrow money every day, but most of us can't see the full picture. Where did my money go? Am I keeping to my budget? Am I financially healthy? Nizar will show how Penny Wise answers that."

➡️ *Handoff to Nizar.*

### Slide 3 · Our solution — 0:22 (0:35 → 0:57)

**Nizar** · 22s
> 🎬 *Cue:* Slide 3. Nizar holds the clicker. On the last sentence, go to slide 4.

"Penny Wise is one JavaFX desktop app with three features. The Financial Tracker records every ringgit. The Budget Planner sets monthly limits and tracks them. And the Financial Advisor scores your financial health and gives AI guidance. First, how we built it; then we'll show it running."

### Slide 4 · Java: classes and inheritance — 0:30 (0:57 → 1:27)

**Nizar** · 30s
> 🎬 *Cue:* Slide 4.

"Under the hood there are three layers. The JavaFX screens only collect input and show results. Java service classes, like TransactionService and BudgetPlannerService, do every calculation and validation. Text files store the data. For inheritance, Category is an abstract class. StandardCategory and CustomCategory extend it and each override isActive, so one Category array holds both kinds."

➡️ *Handoff to Fawwaz.*

### Slide 5 · Java: exceptions — 0:22 (1:27 → 1:49)

**Fawwaz** · 22s
> 🎬 *Cue:* Slide 5.

"For exceptions, Feature 2 has its own family: BudgetPlannerException with nine subclasses, such as ValidationException. Type a negative budget limit, and the screen catches the bad number first. If bad data gets further, the service throws ValidationException, so it is checked twice. You'll see it in our demo."

➡️ *Handoff to Amzar.*

### Slide 6 · Java: arrays and file I/O — 0:22 (1:49 → 2:11)

**Amzar** · 22s
> 🎬 *Cue:* Slide 6.

"The course bans ArrayList for storage, so TransactionStore uses a plain Transaction array with a separate counter, and doubles it when it is full. Saving writes a temporary file, then moves it over the real one, so a crash can't leave a half-written file."

### Slide 7 · The AI feature — 0:27 (2:11 → 2:38)

**Amzar** · 27s
> 🎬 *Cue:* Slide 7.

"Our AI feature is the Advisor chat. First, a Java classifier blocks off-topic or unsafe questions. Then my AIHelper class sends the prompt to the ILMU AI service with timeouts, and logs the reply before showing it. If anything fails, it throws AIServiceException and the app shows a fallback. The AI advises; Java owns the numbers."

➡️ *Handoff to Fawwaz.*

### Slide 8 · Real-world value — 0:19 (2:38 → 2:57)

**Fawwaz** · 19s
> 🎬 *Cue:* Slide 8.

"Why it matters: students get one place to track, plan and improve their money, with data kept on their own computer. It supports SDG 4 and SDG 12, and all 1,128 automated tests pass. Now let's see it running. Nizar?"

➡️ *Handoff to Nizar.*

---

**DEMO: play ONE of the two options below (A or B), then go to slide 11.**

### Slide 9 · Demo · option A: video — 1:34 (2:57 → 4:31)

**Nizar** · 12s · video 0:00–0:12
> 🎬 *DEMO CUE:* Slide 9: the video starts by itself (if it does not, click it once). Opening card, then the Overview.

"This is our demo, recorded from the real app. First, the Overview: balance, money in and out, and budget used. Amzar?"

➡️ *Handoff to Amzar.*

**Amzar** · 14s · video 0:12–0:26
> 🎬 *DEMO CUE:* Caption "1 · Add a spending". The Add transaction dialog opens; Bubble tea, 8.50 is saved; the balance drops to RM 1,303.00.

"We record a bubble tea, eight ringgit fifty. TransactionService checks it and saves it to a text file, and the balance drops straight away. Fawwaz?"

➡️ *Handoff to Fawwaz.*

**Fawwaz** · 26s · video 0:26–0:52
> 🎬 *DEMO CUE:* Caption "2 · The budget counts it". Food & drinks shows RM 61.00; then −50 for Fun is typed; the error dialog appears; Fun stays RM 30.00.

"Nobody typed that spending in twice. The Budget Planner counts it from Amzar's transaction, so Food and drinks is now sixty-one ringgit. Now a negative limit: it's rejected with a clear message, and Fun stays at thirty. Khairul?"

➡️ *Handoff to Khairul.*

**Khairul** · 33s · video 0:52–1:25
> 🎬 *DEMO CUE:* Caption "3 · Health check": score 92/100 appears; then the question is asked; caption says the ~10 s AI wait was cut; the real AI answer scrolls.

"One click on Check gives a health score out of a hundred. Java calculates it from our spending and budget, not the AI. Then we ask the Advisor how to cut food spending for a laptop. This is a real reply from the ILMU AI service; we only cut the ten-second wait. It is advice only, and it never changes our records."

➡️ *Handoff to Nizar.*

**Nizar** · 9s · video 1:25–1:34
> 🎬 *DEMO CUE:* Caption "4 · App closed and reopened": Bubble tea is still in the list. When the video ends, click to slide 11.

"Finally we close and reopen the app. The bubble tea is still there, loaded from the text files."

### Slide 10 · Demo · option B: live — 1:47 (2:57 → 4:44)

**Nizar** · 10s
> 🎬 *DEMO CUE:* Slide 10 on screen. Nizar Alt+Tabs to Penny Wise (already open on the Overview, demo data).

"This is the real app, running live on made-up data. The Overview shows the balance, money in and out, and budget used. Amzar?"

➡️ *Handoff to Amzar.*

**Amzar** · 18s
> 🎬 *DEMO CUE:* Nizar: Add transaction → Money out → Bubble tea, 8.50, Food & Beverages → Add transaction. The balance drops by RM 8.50.

"We record a bubble tea, eight ringgit fifty. TransactionService checks it and saves it to a text file, and the balance drops straight away. Fawwaz?"

➡️ *Handoff to Fawwaz.*

**Fawwaz** · 28s
> 🎬 *DEMO CUE:* Nizar: Budget → point at Food & drinks → pencil on Fun → type -50 → Save limit → error dialog → OK. Fun stays RM 30.00.

"Nobody typed that spending in twice. The Budget Planner counts it from Amzar's transaction, so Food and drinks has gone up by eight fifty. Now a negative limit for Fun: it's rejected with a clear message, and the limit stays at thirty. Khairul?"

➡️ *Handoff to Khairul.*

**Khairul** · 42s
> 🎬 *DEMO CUE:* Nizar: Advisor → Check → click the question box → Ctrl+V → Ask, then wait without clicking (the window freezes until the reply). No reply after about 15 s of waiting: carry on.

"One click on Check gives a health score out of a hundred. Java calculates it from our spending and budget, not the AI. Now we ask the Advisor how to cut food spending for a laptop. The question goes to the ILMU AI service, so it takes a few seconds. The reply is advice only: the AI never changes our records, and if it is unavailable, the app says so and everything else keeps working."

➡️ *Handoff to Nizar.*

**Nizar** · 9s
> 🎬 *DEMO CUE:* Nizar Alt+Tabs back to the slide show and clicks to slide 11.

"Everything we just entered is already saved in text files, so it is still there the next time the app opens."

---

### Slide 11 · Thank you — 0:05 (starts at 4:31 (video) / 4:44 (live))

**Khairul** · 5s
> 🎬 *Cue:* Slide 11 (Thank you / Questions).

"Thank you. We're happy to take your questions."

Stay on slide 11 for Q&A. Use `Q_and_A_Prep.md`: the named owner answers first, others add one sentence at most. Backup stills are slides 12–17.

**If you played the video and the judges ask to see it live:** say "Of course", and Nizar Alt+Tabs to Penny Wise, already open on the demo data. Repeat the four steps with the same speakers (option B lines; `Demo_Runbook.md` part B). Q&A time, not the 5 minutes.

## Rehearsal notes

- Rehearse **both options** at least once each, with a stopwatch: the video (so each speaker learns where their caption starts) and the live demo with the real AI key. Then rehearse the one you pick again.
- In the video the numbers are fixed (RM 1,311.50 → RM 1,303.00, Food & drinks RM 61.00, score 92). In the live demo they depend on the data and the date, so the live lines avoid fixed numbers. Read any number off the screen.
- Live demo only: paste the prepared Advisor question from `Demo_Runbook.md`. Do **not** use the app's starter chip "How do I start saving for a laptop?": in testing it was asked for more detail instead of being answered.
- Never show `config.txt`, the real `%LOCALAPPDATA%\PennyWise` data, or any other window during the demo.
