// Single source for the spoken script: used for the PPTX speaker notes, Presenter_Script_4_Members.md
// and the timing check. Every claim here was checked against mkhaifit08-eng/penny-wise main @ 5094e96.
// cue = what happens on screen (not spoken). say = exact narration. secs = time budget for that part.
// Order: slide 1 (event banner), slides 2-9, then the live demo from zero (slide 10), then Thank you.

module.exports = [
  { slide: 1, title: 'Opening: event banner', parts: [
    { speaker: 'Khairul', secs: 3, cue: 'Slide 1 (official WIX1002 FOP Hackathon banner) is on screen when you start. All four stand in speaking order: Khairul, Nizar, Amzar, Fawwaz. Click to slide 2 after the greeting.',
      say: "Hello judges." },
  ]},
  { slide: 2, title: 'Title: team, track, members', parts: [
    { speaker: 'Khairul', secs: 15, cue: 'Slide 2.',
      say: "We are Team ERROR from Universiti Malaya, in Track 8, Fintech and Personal Finance. I'm Khairul, the project leader, here with Nizar, Fawwaz and Amzar. This is Penny Wise." },
  ]},
  { slide: 3, title: 'The problem', parts: [
    { speaker: 'Khairul', secs: 20, cue: 'Slide 3.',
      say: "Students spend, save and borrow money every day, but most of us can't see the full picture. Where did my money go? Am I keeping to my budget? Am I financially healthy? Nizar will show how Penny Wise answers that.",
      handoff: 'Nizar' },
  ]},
  { slide: 4, title: 'Our solution', parts: [
    { speaker: 'Nizar', secs: 22, cue: 'Slide 4. Nizar holds the clicker. On the last sentence, go to slide 5.',
      say: "Penny Wise is one JavaFX desktop app with three features. The Financial Tracker records every ringgit. The Budget Planner sets monthly limits and tracks them. And the Financial Advisor scores your financial health and gives AI guidance. First, how we built it; then we'll show it running." },
  ]},
  { slide: 5, title: 'Java: classes and inheritance', parts: [
    { speaker: 'Nizar', secs: 30, cue: 'Slide 5.',
      say: "Under the hood there are three layers. The JavaFX screens only collect input and show results. Java service classes, like TransactionService and BudgetPlannerService, do every calculation and validation. Text files store the data. For inheritance, Category is an abstract class. StandardCategory and CustomCategory extend it and each override isActive, so one Category array holds both kinds.",
      handoff: 'Fawwaz' },
  ]},
  { slide: 6, title: 'Java: exceptions', parts: [
    { speaker: 'Fawwaz', secs: 22, cue: 'Slide 6.',
      say: "For exceptions, Feature 2 has its own family: BudgetPlannerException with nine subclasses, such as ValidationException. Type a negative budget limit, and the screen catches the bad number first. If bad data gets further, the service throws ValidationException, so it is checked twice. You'll see it in our demo.",
      handoff: 'Amzar' },
  ]},
  { slide: 7, title: 'Java: arrays and file I/O', parts: [
    { speaker: 'Amzar', secs: 22, cue: 'Slide 7.',
      say: "The course bans ArrayList for storage, so TransactionStore uses a plain Transaction array with a separate counter, and doubles it when it is full. Saving writes a temporary file, then moves it over the real one, so a crash can't leave a half-written file." },
  ]},
  { slide: 8, title: 'The AI feature', parts: [
    { speaker: 'Amzar', secs: 27, cue: 'Slide 8.',
      say: "Our AI feature is the Advisor chat. First, a Java classifier blocks off-topic or unsafe questions. Then my AIHelper class sends the prompt to the ILMU AI service with timeouts, and logs the reply before showing it. If anything fails, it throws AIServiceException and the app shows a fallback. The AI advises; Java owns the numbers.",
      handoff: 'Fawwaz' },
  ]},
  { slide: 9, title: 'Real-world value', parts: [
    { speaker: 'Fawwaz', secs: 19, cue: 'Slide 9.',
      say: "Why it matters: students get one place to track, plan and improve their money, with data kept on their own computer. It supports SDG 4 and SDG 12, and all 1,128 automated tests pass. Now let's see it running. Nizar?",
      handoff: 'Nizar' },
  ]},
  // Slide 10 · LIVE DEMO of the real app, starting from ZERO (empty data folder: only the AI key is in it).
  // Checked in the app on 17 Dec 2026: setup RM 500 → +600 allowance, −8.50 bubble tea → balance RM 1,091.50;
  // −50 limit rejected; Food RM 200 counts RM 8.50; health check 99/100 Provisional. The allowance is needed:
  // without income this month the Spending score has no data and Java produces no overall score.
  // ONE presenter: Nizar clicks and speaks for the whole demo; the others stand by.
  // No close-and-reopen live (the app takes ~20 s to start); Nizar states that the data is saved instead.
  { slide: 10, title: 'Live demo', demo: true, parts: [
    { speaker: 'Nizar', secs: 15, cue: 'Slide 10, then Alt+Tab to Penny Wise (open on the Welcome setup screen). Money you can spend right now: 500 → Start using Penny Wise.',
      say: "We start from zero, like a new user. The setup asks how much money you have right now. I enter five hundred ringgit and start.", },
    { speaker: 'Nizar', secs: 20, cue: 'Add transaction → Money in → Allowance, 600 → Add. Add transaction → (Money out) Bubble tea, 8.50 → Add. Balance RM 1,091.50.',
      say: "My allowance comes in, six hundred. Then I buy a bubble tea, eight fifty. Each one is checked, saved to a text file, and the balance updates.", },
    { speaker: 'Nizar', secs: 25, cue: 'Budget → Create December 2026 budget → Add your first category → Food, -50 → Add category → error → OK. Add your first category → Food, 200 → Add category.',
      say: "Now the budget. If I type a negative limit, it's rejected with a clear message and nothing is saved. With two hundred for food, it already counts the bubble tea automatically.", },
    { speaker: 'Nizar', secs: 30, cue: 'Advisor → Check → click the question box → Ctrl+V ("How can I cut my food spending to save more of my allowance?") → Ask, then wait without clicking. No reply after about 10 s of waiting: carry on.',
      say: "Java calculates the health score from these records, not the AI. Now we ask the Advisor; the question goes to the ILMU AI service. Its reply is advice only and never changes our records. If the AI is down, the app says so and everything else still works.", },
    { speaker: 'Nizar', secs: 5, cue: 'Alt+Tab back to the slide show and click to slide 11.',
      say: "It's all saved in text files for next time." },
  ]},
  { slide: 11, title: 'Thank you', parts: [
    { speaker: 'Khairul', secs: 5, cue: 'Slide 11 (Thank you / Questions).',
      say: "Thank you. We're happy to take your questions." },
  ]},
];
