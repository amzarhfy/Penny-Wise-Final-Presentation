// Single source for the spoken script: used for the PPTX speaker notes, Presenter_Script_4_Members.md
// and the timing check. Every claim here was checked against mkhaifit08-eng/penny-wise main @ 5094e96.
// cue = what happens on screen (not spoken). say = exact narration. secs = time budget for that part.
// Order: slides first, demo after. The demo has two options, chosen on the day: mode 'video' (slide 9, recorded 16 Dec 2026,
// real app, real AI answer) or mode 'live' (slide 10, the real app run live). The unused demo slide is hidden in PowerPoint.
// Parts without a mode are spoken in both options.

module.exports = [
  { slide: 1, title: 'Title: team, track, members', parts: [
    { speaker: 'Khairul', secs: 15, cue: 'Slide 1 on screen. All four stand in speaking order: Khairul, Nizar, Amzar, Fawwaz.',
      say: "Hello judges. We are Team ERROR from Universiti Malaya, in Track 8, Fintech and Personal Finance. I'm Khairul, the project leader, here with Nizar, Fawwaz and Amzar. This is Penny Wise." },
  ]},
  { slide: 2, title: 'The problem', parts: [
    { speaker: 'Khairul', secs: 20, cue: 'Slide 2.',
      say: "Students spend, save and borrow money every day, but most of us can't see the full picture. Where did my money go? Am I keeping to my budget? Am I financially healthy? Nizar will show how Penny Wise answers that.",
      handoff: 'Nizar' },
  ]},
  { slide: 3, title: 'Our solution', parts: [
    { speaker: 'Nizar', secs: 22, cue: 'Slide 3. Nizar holds the clicker. On the last sentence, go to slide 4.',
      say: "Penny Wise is one JavaFX desktop app with three features. The Financial Tracker records every ringgit. The Budget Planner sets monthly limits and tracks them. And the Financial Advisor scores your financial health and gives AI guidance. First, how we built it; then we'll show it running." },
  ]},
  { slide: 4, title: 'Java: classes and inheritance', parts: [
    { speaker: 'Nizar', secs: 30, cue: 'Slide 4.',
      say: "Under the hood there are three layers. The JavaFX screens only collect input and show results. Java service classes, like TransactionService and BudgetPlannerService, do every calculation and validation. Text files store the data. For inheritance, Category is an abstract class. StandardCategory and CustomCategory extend it and each override isActive, so one Category array holds both kinds.",
      handoff: 'Fawwaz' },
  ]},
  { slide: 5, title: 'Java: exceptions', parts: [
    { speaker: 'Fawwaz', secs: 22, cue: 'Slide 5.',
      say: "For exceptions, Feature 2 has its own family: BudgetPlannerException with nine subclasses, such as ValidationException. Type a negative budget limit, and the screen catches the bad number first. If bad data gets further, the service throws ValidationException, so it is checked twice. You'll see it in our demo.",
      handoff: 'Amzar' },
  ]},
  { slide: 6, title: 'Java: arrays and file I/O', parts: [
    { speaker: 'Amzar', secs: 22, cue: 'Slide 6.',
      say: "The course bans ArrayList for storage, so TransactionStore uses a plain Transaction array with a separate counter, and doubles it when it is full. Saving writes a temporary file, then moves it over the real one, so a crash can't leave a half-written file." },
  ]},
  { slide: 7, title: 'The AI feature', parts: [
    { speaker: 'Amzar', secs: 27, cue: 'Slide 7.',
      say: "Our AI feature is the Advisor chat. First, a Java classifier blocks off-topic or unsafe questions. Then my AIHelper class sends the prompt to the ILMU AI service with timeouts, and logs the reply before showing it. If anything fails, it throws AIServiceException and the app shows a fallback. The AI advises; Java owns the numbers.",
      handoff: 'Fawwaz' },
  ]},
  { slide: 8, title: 'Real-world value', parts: [
    { speaker: 'Fawwaz', secs: 19, cue: 'Slide 8.',
      say: "Why it matters: students get one place to track, plan and improve their money, with data kept on their own computer. It supports SDG 4 and SDG 12, and all 1,128 automated tests pass. Now let's see it running. Nizar?",
      handoff: 'Nizar' },
  ]},
  // OPTION A · slide 9 plays SSBT_Demo_Video.mp4 (1:34, silent, captioned). The team narrates live over it.
  // video: [start, end] in seconds of the video. Each speaker starts when their numbered caption appears.
  // secs = that speaker's share of the video (from make-demo-video.js / demo-video-segments.json).
  { slide: 9, title: 'Demo · option A: video', demo: true, mode: 'video', parts: [
    { speaker: 'Nizar', secs: 12, video: [0, 12], cue: 'Slide 9: the video starts by itself (if it does not, click it once). Opening card, then the Overview.',
      say: "This is our demo, recorded from the real app. First, the Overview: balance, money in and out, and budget used. Amzar?",
      handoff: 'Amzar' },
    { speaker: 'Amzar', secs: 14, video: [12, 26], cue: 'Caption "1 · Add a spending". The Add transaction dialog opens; Bubble tea, 8.50 is saved; the balance drops to RM 1,303.00.',
      say: "We record a bubble tea, eight ringgit fifty. TransactionService checks it and saves it to a text file, and the balance drops straight away. Fawwaz?",
      handoff: 'Fawwaz' },
    { speaker: 'Fawwaz', secs: 26, video: [26, 52], cue: 'Caption "2 · The budget counts it". Food & drinks shows RM 61.00; then −50 for Fun is typed; the error dialog appears; Fun stays RM 30.00.',
      say: "Nobody typed that spending in twice. The Budget Planner counts it from Amzar's transaction, so Food and drinks is now sixty-one ringgit. Now a negative limit: it's rejected with a clear message, and Fun stays at thirty. Khairul?",
      handoff: 'Khairul' },
    { speaker: 'Khairul', secs: 33, video: [52, 85], cue: 'Caption "3 · Health check": score 92/100 appears; then the question is asked; caption says the ~10 s AI wait was cut; the real AI answer scrolls.',
      say: "One click on Check gives a health score out of a hundred. Java calculates it from our spending and budget, not the AI. Then we ask the Advisor how to cut food spending for a laptop. This is a real reply from the ILMU AI service; we only cut the ten-second wait. It is advice only, and it never changes our records.",
      handoff: 'Nizar' },
    { speaker: 'Nizar', secs: 9, video: [85, 94], cue: 'Caption "4 · App closed and reopened": Bubble tea is still in the list. When the video ends, click to slide 11.',
      say: "Finally we close and reopen the app. The bubble tea is still there, loaded from the text files." },
  ]},
  // OPTION B · slide 10: the real app, live. Nizar drives; same speakers and steps as the video.
  // No close-and-reopen live (the app takes ~20 s to start); Nizar states that the data is saved instead.
  // No first-time setup live either: it is done beforehand (Runbook B1 seed), and slide 10 shows a screenshot of that screen.
  // secs include the clicking and the AI wait (about 10 s on 16 Dec 2026), which Khairul talks over.
  { slide: 10, title: 'Demo · option B: live', demo: true, mode: 'live', parts: [
    { speaker: 'Nizar', secs: 14, cue: 'Slide 10 on screen: point at the setup screenshot. Then Alt+Tab to Penny Wise (already open on the Overview, demo data).',
      say: "New users start on this setup screen: a starting balance and any savings. We did it beforehand. Now the real app, live: balance, money in and out, and budget used. Amzar?",
      handoff: 'Amzar' },
    { speaker: 'Amzar', secs: 18, cue: 'Nizar: Add transaction → Money out → Bubble tea, 8.50, Food & Beverages → Add transaction. The balance drops by RM 8.50.',
      say: "We record a bubble tea, eight ringgit fifty. TransactionService checks it and saves it to a text file, and the balance drops straight away. Fawwaz?",
      handoff: 'Fawwaz' },
    { speaker: 'Fawwaz', secs: 28, cue: 'Nizar: Budget → point at Food & drinks → pencil on Fun → type -50 → Save limit → error dialog → OK. Fun stays RM 30.00.',
      say: "Nobody typed that spending in twice. The Budget Planner counts it from Amzar's transaction, so Food and drinks has gone up by eight fifty. Now a negative limit for Fun: it's rejected with a clear message, and the limit stays at thirty. Khairul?",
      handoff: 'Khairul' },
    { speaker: 'Khairul', secs: 38, cue: 'Nizar: Advisor → Check → click the question box → Ctrl+V → Ask, then wait without clicking (the window freezes until the reply). No reply after about 15 s of waiting: carry on.',
      say: "One click on Check gives a health score out of a hundred. Java calculates it from our spending and budget, not the AI. Now we ask the Advisor how to cut food spending for a laptop. The question goes to the ILMU AI service, so it takes a few seconds. The reply is advice only: the AI never changes our records.",
      handoff: 'Nizar' },
    { speaker: 'Nizar', secs: 9, cue: 'Nizar Alt+Tabs back to the slide show and clicks to slide 11.',
      say: "Everything we just entered is already saved in text files, so it is still there the next time the app opens." },
  ]},
  { slide: 11, title: 'Thank you', parts: [
    { speaker: 'Khairul', secs: 5, cue: 'Slide 11 (Thank you / Questions).',
      say: "Thank you. We're happy to take your questions." },
  ]},
];
