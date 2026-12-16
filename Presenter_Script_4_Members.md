# Penny Wise — Presenter Script (4 members)

Final round · Friday 18 December 2026 · **presentation + demo ≤ 5:00**, then 5:00 judges' Q&A (not counted here). The demo is a **recorded video** (slide 4, 1:34, silent and captioned) that the team narrates live. If the judges ask for a live demo, we run the app **after** the slides (see `Demo_Runbook.md` part B).

**Planned total: 4:38** (0:22 spare). Spoken words alone take about 4:15 at a slow 125 words per minute; the rest of each slot is for handoffs and breathing room. The demo lines are locked to the video and fit it even at 125 words per minute.

Every fact below was checked against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`). Do not add claims on the day without checking them.

## Who does what

| Member | Speaks on | Speaking time | Code point they own |
|---|---|---|---|
| **Khairul** | Opening, problem, demo step 4 (Advisor), closing line | 1:17 | Health score is calculated in Java by Feature 3 (`AdvisoryFacade` → `FinancialAssessmentEngine`); the AI only explains |
| **Nizar** | Solution, demo video intro/outro, classes & inheritance. **Holds the clicker and starts the video**; drives the laptop if a live demo is requested | 1:15 | Three layers; `Category` (abstract) → `StandardCategory` / `CustomCategory` overriding `isActive()` |
| **Fawwaz** | Demo step 3 (Budget), exceptions, real-world value | 1:03 | `BudgetPlannerException` + 9 subclasses; `ValidationException` in `BudgetPlannerService` |
| **Amzar** | Demo step 2 (transaction), arrays & file I/O, AI feature | 1:03 | `TransactionStore` array + counter; `TransactionFileStore` temp file + `ATOMIC_MOVE`; `AIHelper` + `AIServiceException` |

**Demo roles:** Nizar starts the video; the feature owner of each step speaks over it. **Start speaking when your numbered caption appears** at the bottom of the video (1 · Amzar, 2 · Fawwaz, 3 · Khairul, 4 · Nizar). The video does not wait: if you fall behind, drop your last sentence, never the handoff. For a live demo after the slides, Nizar drives and the same people speak.

## Timing at a glance

| Slide | Section | Speaker(s) | Budget | Clock at end |
|---|---|---|---|---|
| 1 | Title: team, track, members | Khairul | 0:15 | 0:15 |
| 2 | The problem | Khairul | 0:20 | 0:35 |
| 3 | Our solution | Nizar | 0:24 | 0:59 |
| 4 | Demo video | Nizar, Amzar, Fawwaz, Khairul | 1:34 | 2:33 |
| 5 | Java: classes and inheritance | Nizar | 0:30 | 3:03 |
| 6 | Java: exceptions | Fawwaz | 0:20 | 3:23 |
| 7 | Java: arrays and file I/O | Amzar | 0:22 | 3:45 |
| 8 | The AI feature | Amzar | 0:27 | 4:12 |
| 9 | Real-world value | Fawwaz, Khairul | 0:26 | 4:38 |
| 10 | Thank you / Questions | — | (Q&A, not timed here) | 4:38 |

**Time checks:** leave slide 3 by **0:59**; the video ends and slide 5 starts at **2:33**; reach slide 9 by **4:12**. If you are behind when the video ends, Nizar shortens slide 5 to the inheritance sentence only.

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

### Slide 3 · Our solution — 0:24 (0:35 → 0:59)

**Nizar** · 24s
> 🎬 *Cue:* Slide 3. Nizar holds the clicker. On the last sentence, go to slide 4.

"Penny Wise is one JavaFX desktop app with three features. The Financial Tracker records every ringgit. The Budget Planner sets monthly limits and tracks them. And the Financial Advisor scores your financial health and gives AI guidance. Here it is in a demo video recorded from our real app."

### Slide 4 · Demo video — 1:34 (0:59 → 2:33)

**Nizar** · 12s · video 0:00–0:12
> 🎬 *DEMO CUE:* Slide 4: the video starts by itself (if it does not, click it once). Opening card, then the Overview.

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
> 🎬 *DEMO CUE:* Caption "4 · App closed and reopened": Bubble tea is still in the list. When the video ends, click to slide 5.

"Finally we close and reopen the app. The bubble tea is still there, loaded from the text files."

### Slide 5 · Java: classes and inheritance — 0:30 (2:33 → 3:03)

**Nizar** · 30s
> 🎬 *Cue:* Slide 5.

"Under the hood there are three layers. The JavaFX screens only collect input and show results. Java service classes, like TransactionService and BudgetPlannerService, do every calculation and validation. Text files store the data. For inheritance, Category is an abstract class. StandardCategory and CustomCategory extend it and each override isActive, so one Category array holds both kinds."

➡️ *Handoff to Fawwaz.*

### Slide 6 · Java: exceptions — 0:20 (3:03 → 3:23)

**Fawwaz** · 20s
> 🎬 *Cue:* Slide 6.

"For exceptions, Feature 2 has its own family: BudgetPlannerException with nine subclasses, such as ValidationException. In the demo, the screen caught the bad number first. If bad data gets further, the service throws ValidationException, so it is checked twice."

➡️ *Handoff to Amzar.*

### Slide 7 · Java: arrays and file I/O — 0:22 (3:23 → 3:45)

**Amzar** · 22s
> 🎬 *Cue:* Slide 7.

"The course bans ArrayList for storage, so TransactionStore uses a plain Transaction array with a separate counter, and doubles it when it is full. Saving writes a temporary file, then moves it over the real one, so a crash can't leave a half-written file."

### Slide 8 · The AI feature — 0:27 (3:45 → 4:12)

**Amzar** · 27s
> 🎬 *Cue:* Slide 8.

"Our AI feature is the Advisor chat. First, a Java classifier blocks off-topic or unsafe questions. Then my AIHelper class sends the prompt to the ILMU AI service with timeouts, and logs the reply before showing it. If anything fails, it throws AIServiceException and the app shows a fallback. The AI advises; Java owns the numbers."

➡️ *Handoff to Fawwaz.*

### Slide 9 · Real-world value — 0:26 (4:12 → 4:38)

**Fawwaz** · 17s
> 🎬 *Cue:* Slide 9.

"Why it matters: students get one place to track, plan and improve their money, with data kept on their own computer. It supports SDG 4 and SDG 12, and all 1,128 automated tests pass."

➡️ *Handoff to Khairul.*

**Khairul** · 9s
> 🎬 *Cue:* Move to slide 10 (Questions).

"Thank you. We're happy to take your questions, and we can also run the app live for you."

### Slide 10 · Thank you / Questions

Stay on slide 10 for Q&A. Use `Q_and_A_Prep.md`: the named owner answers first, others add one sentence at most. Backup stills are slides 11–16.

**If the judges ask for a live demo:** say "Of course", and Nizar Alt+Tabs to Penny Wise, which is already open on the demo data. Repeat the four video steps with the same speakers and the same lines (`Demo_Runbook.md` part B). It does not count toward the 5 minutes, but keep it under 2 minutes so there is time for questions.

## Rehearsal notes

- Rehearse at least twice **with the video playing**, so each speaker learns where their caption starts. Rehearse the live demo once too, with the real AI key.
- In the video the numbers are fixed (RM 1,311.50 → RM 1,303.00, Food & drinks RM 61.00, score 92). In a live demo they depend on the data and the date, so read them off the screen.
- Live demo only: the prepared Advisor question is in `Demo_Runbook.md`. Do **not** use the app's starter chip "How do I start saving for a laptop?": in testing it was asked for more detail instead of being answered.
- Never show `config.txt`, the real `%LOCALAPPDATA%\PennyWise` data, or any other window during the demo.
