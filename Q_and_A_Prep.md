# Penny Wise — Judges' Q&A Prep (5 minutes)

Rules for Q&A: the **named owner answers first**, in two or three sentences. Someone else adds **one** sentence only if something important is missing. If you don't know, say so ("We didn't measure that; what we can say is …"). Never guess numbers.

All answers were checked against `mkhaifit08-eng/penny-wise` `main` @ `5094e96` (16 Dec 2026). File names are given so you can point to code if a judge asks to see it.

---

## Project, team and process

**1. What problem are you solving, and who is it for?** — *Khairul*
University students who handle their own allowance, part-time pay and daily spending. They can't easily see where money goes, whether they're on budget, or how healthy their finances are. Penny Wise puts tracking, budgeting and a health check in one desktop app.

**2. How did you split the work?** — *Khairul*
One owner per feature. Amzar: Feature 1 Financial Tracker. Fawwaz: Feature 2 Budget Planner. Khairul: Feature 3 Financial Advisor, plus backend integration. Nizar: the JavaFX GUI and its connection to the backend. We worked through GitHub pull requests; all 16 PRs on the final repository are merged.

**3. What was the hardest part?** — *Khairul* (Amzar can add the F1 side)
Integration between features. Feature 1 and Feature 2 first had separate, incompatible ID counters, so we agreed a shared ID counter contract and migrated to one (`SharedCounterMigrator`, `docs/technical-design/SHARED_ID_COUNTER_CONTRACT.md`). We were also strict that missing data is never treated as zero: the health check shows "—" for areas without enough data.

**4. How do you know it works?** — *Khairul*
1,128 automated JUnit tests across 108 test classes, with 0 failures and 0 errors. We ran `mvnw test` on the final `main` branch on 16 Dec 2026. We also ran the whole demo flow in the real app, including a close-and-reopen restart, and recorded that run for the demo video.

---

## GUI and architecture

**5. Why JavaFX and a desktop app?** — *Nizar*
It keeps everything in one Java project with no separate server, which fits the course rule that Java does the processing. JavaFX also lets us style the screens with CSS.

**6. How does the GUI talk to the backend?** — *Nizar*
`AppLauncher` creates all the backend services once and hands them to the screens. A screen collects input and calls a service method directly, in the same program, for example `BudgetView` → `BudgetPlannerService.setCategoryBudget(...)`. Screens never calculate money themselves.

**7. How many classes do you have?** — *Nizar*
251 Java source files in `src/main` (classes plus some interfaces, enums and records), and 111 test files. Each feature has a main service: `TransactionService`, `BudgetPlannerService` and `AdvisoryFacade`.

**8. Where exactly is inheritance, and where is polymorphism?** — *Nizar* (Fawwaz for F2)
`Category` is abstract with abstract `isStandard()` and `isActive()`. `StandardCategory` and `CustomCategory` extend it and override both. `CategoryStore` keeps both kinds in `Category[]` arrays, and Java calls the right `isActive()` at run time. In Feature 2, `FinancialRecord` is the abstract base of `BudgetCategory`, `CategoryBudget` and `IncomeAllocation` (abstract `getAmount()`). `ObjectStore<T>` is the abstract base of eight Feature 2 store classes.

---

## Arrays, files and exceptions

**9. Why plain arrays and not ArrayList? How do you add and delete?** — *Amzar*
The course bans Java Collections for object storage. `TransactionStore` has a `Transaction[]` plus a separate `int transactionCount`. When the array is full, `ensureCapacity()` doubles it with `Arrays.copyOf`. Searching uses a loop. In Feature 2, `ObjectStore.removeAt()` deletes by shifting the rest left with `System.arraycopy`.

**10. How is data saved, and what if the app crashes while saving?** — *Amzar*
Every feature saves UTF-8 `.txt` files. `TransactionFileStore.save()` writes `transactions.txt.tmp` first, then `Files.move(..., ATOMIC_MOVE)` replaces the real file in one step. A crash mid-save leaves either the old file or the new one, never half of one.

**11. What if a data file is corrupted or edited by hand?** — *Amzar* (Fawwaz for F2)
Loading checks the header and schema version, and the field count on every line. A bad line throws `IOException("Invalid transaction at line N")`. Feature 2 has `CorruptedDataFileException` and `UnsupportedSchemaVersionException`. At startup the app shows "Some saved data could not be loaded and was skipped", and the other features keep working.

**12. Explain your custom exceptions. Checked or unchecked?** — *Fawwaz*
Feature 2 has `BudgetPlannerException`, which extends `RuntimeException`, with nine subclasses such as `ValidationException`, `AllocationExceededException` and `CategoryNotFoundException`. The service throws them, and the screen catches them and shows a message. The AI side uses a **checked** `AIServiceException` (and its subclass `AILoggingException`), so every caller is forced to handle an AI failure.

**13. In the demo, which exception caught the −50?** — *Fawwaz*
Honestly, the first check: `Fx.parseAmount` rejects negatives with a `NumberFormatException`, and `BudgetView` catches it and shows the dialog. If a negative amount ever reached the service, `BudgetPlannerService.setCategoryBudget` would throw `ValidationException("Budget amount cannot be null or negative.")`. Either way nothing is saved.

---

## Features

**14. How is budget spending calculated? Do users type it in?** — *Fawwaz*
No. Each budget category is linked to transaction categories ("Category links"), for example Food & Beverages → Food & drinks. Spending comes from Feature 1's validated transactions through `F1TransactionReadAdapter`; refunds and savings interest are excluded. Alerts are based on thresholds at 50%, 75%, 90% and 100% of the limit (`DEFAULT_THRESHOLDS`). The screen shows "On track", "Getting close" or "Over by RM …".

**15. How is the financial health score calculated?** — *Khairul*
In Java, not by the AI. `AdvisoryFacade.requestFullAssessment` gathers evidence from Features 1 and 2. `FinancialAssessmentEngine` then scores the domains (spending, budget, savings, debt), and `FinancialHealthScoreAggregator` combines them into a score out of 100. Areas without enough data show "—" instead of zero, and the result is labelled *Provisional*, as in the demo.

**16. What Feature 1 functions exist that we didn't see?** — *Amzar*
In the GUI: savings goals, debts, balance corrections, monthly history and appearance themes. The Feature 1 backend also has refunds, PayLater instalments, subscriptions and a rule-based Quick-Add parser. **These four are implemented and tested in the backend but not yet reachable from the current GUI.** Don't claim them as screen features.

---

## The AI feature

**17. What AI do you use, and how is it called?** — *Amzar*
The ILMU API (chat-completions endpoint, model `ilmu-glm-5.3`), called from our `AIHelper.ask()` using Java's `HttpURLConnection`, with a 10 s connect and 30 s read timeout. The key is read from a local `config/config.txt` that is git-ignored and never committed.

**18. Does the AI see my transactions or balance?** — *Amzar / Khairul*
Not in the current version. The Advisor chat sends your question, the recent turns of this chat session, and, only if you choose it under "Tailor answers", your education level. Your records stay on your computer. The advice is therefore general money guidance, not a calculation on your data. The numbers come from Java.

**19. Can the AI change my records?** — *Khairul*
No. The chat only returns text, and every reply is logged to `ai_log.txt` before it is shown; if logging fails, the reply is not shown. The separate "Suggested actions" card says "Nothing happens until you review and confirm", and any change runs through the owning feature's own Java code.

**20. What stops misuse, like prompt injection or "delete my transactions"?** — *Khairul*
`RequestScopeClassifier` runs first, in plain Java, before anything reaches the AI. It rejects off-topic questions, attempts like "ignore previous instructions" or "show the API key", requests to change records, and regulated topics like picking stocks or crypto. Rejected requests are logged and never sent to the AI.

**21. What happens if the internet or the AI is down?** — *Amzar*
`AIHelper` throws `AIServiceException`, and the chat shows "The AI advisor is unavailable right now — everything else in Penny Wise still works." Tracking, budgets and the health score don't need the internet.

**22. Why did the starter question not work?** (only if a judge tries it in a live demo) — *Khairul*
The scope checker is deliberately strict, keyword-based Java. "How do I start saving for a laptop?" has no word it recognises as money-related ("saving" alone isn't in its list), so it asks for more detail instead of guessing. Rephrasing with "save money" or "spending" works. It's a known limitation we would tune next.

**26. The AI answer showed "##" and "**", and used dollars. Why?** — *Amzar*
The Advisor shows the AI's reply as plain text, so the Markdown formatting symbols appear as they are. The AI doesn't see our records or our currency (see Q18), so its examples can be in dollars. Rendering Markdown and telling the AI to use ringgit are small fixes we'd make next. The Java numbers on screen are always in RM.

---

## The demo

Q27–Q29 apply if we played the video (option A). After a live demo, Q21 and Q22 matter most.

**27. Was the demo real? Why a video?** — *Nizar*
Yes. It was recorded on 16 Dec 2026 from the real app on the latest merged code, with made-up demo data and a real answer from the ILMU AI service. We only cut waiting time (the AI took about 10 seconds), and the video says so on screen. We used a video so the demo fits the 5 minutes and doesn't depend on venue Wi-Fi.

**28. Can you show it live?** — *Nizar* (drives), same speakers as the video
"Of course." Nizar switches to Penny Wise, which is already open on the demo data, and we repeat the steps with the live lines (`Demo_Runbook.md` part B, script slide 10). If the AI is slow or offline, the fallback message appears. That is the `AIServiceException` path working.

**29. Was the AI answer picked or edited?** — *Khairul*
No. The reply in the video is exactly what the AI returned in that take. We recorded the flow twice, because the first recording missed the pop-up dialogs, not to choose a better answer. Answers vary each time, so a live answer will be worded differently.

---

## Value and future

**23. Why would a student use this instead of a banking app?** — *Fawwaz*
A bank app shows one account's transactions. Penny Wise combines cash, e-wallet and bank spending in one place, plans a budget per category and checks overall financial health. Everything is stored locally, and it works offline except the AI chat. It supports SDG 4 (financial literacy) and SDG 12 (responsible spending).

**24. What would you improve next?** — *Fawwaz*
From our report: move storage to a database for multi-user support, finish the persistence coordinator for recovery across multiple files, and improve how features notify each other of changes. From the demo: expose Quick-Add, refunds and subscriptions in the GUI, run the AI call in the background so the window never freezes, and tune the scope checker's keywords.

**25. Is it a real installable app?** — *Amzar*
Yes. `build-exe.cmd` builds a portable `PennyWise.exe` with its own Java runtime (via `jpackage`), and the repository includes `release/PennyWise-windows.zip`. Data goes to `%LOCALAPPDATA%\PennyWise`.

---

## Avoid saying

- Don't say the AI is personalised to the user's own transactions (see Q18).
- Don't present Quick-Add, refunds, subscriptions or PayLater as GUI features (see Q16).
- Don't quote the health score as a fixed number in a live demo: it depends on the data and the date (it was 92 in the video).
- After a live demo, don't claim the restart was shown: say the data is saved in text files (the video shows the restart).
- Don't call the video a live demo. Say "recorded from the real app on 16 Dec"; only waiting time was cut.
- Don't mention test numbers other than 1,128 / 0 failures, and say they come from 16 Dec 2026.
