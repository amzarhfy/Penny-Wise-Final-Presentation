// Writes ../Presenter_Script_4_Members.md from content.js (same text as the PPTX speaker notes).
const fs = require('fs');
const path = require('path');
const content = require('./content');

const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const words = s => s.split(/\s+/).filter(Boolean).length;
const secsOf = s => s.parts.reduce((a, p) => a + p.secs, 0);
const plan = mode => content.filter(s => !s.mode || s.mode === mode);
const total = mode => plan(mode).reduce((a, s) => a + secsOf(s), 0);
const per = mode => { const r = {}; for (const s of plan(mode)) for (const p of s.parts) r[p.speaker] = (r[p.speaker] || 0) + p.secs; return r; };
const pv = per('video'), pl = per('live');
const shared = content.filter(s => !s.mode);
const before = shared.filter(s => s.slide < 9).reduce((a, s) => a + secsOf(s), 0); // clock when the demo starts
const both = n => `${fmt(pv[n])} / ${fmt(pl[n])}`;

const out = [];
out.push('# Penny Wise — Presenter Script (4 members)');
out.push('');
out.push('Final round · Friday 18 December 2026 · **presentation + demo ≤ 5:00**, then 5:00 judges\' Q&A (not counted here).');
out.push('');
out.push('**Order: all the slides first, then the demo, then Thank you.** The demo has two options. **Decide on the day** and hide the other demo slide:');
out.push('');
out.push(`| Option | Slide | Planned total | Spare |`);
out.push('|---|---|---|---|');
out.push(`| **A · Recorded video** (1:34, silent, captioned; the team narrates over it) | 9 | **${fmt(total('video'))}** | ${fmt(300 - total('video'))} |`);
out.push(`| **B · Live demo** (Nizar runs the real app; same steps and speakers) | 10 | **${fmt(total('live'))}** | ${fmt(300 - total('live'))} |`);
out.push('');
out.push('To choose: in PowerPoint, right-click the demo slide you **won\'t** use (9 or 10) in the thumbnails → **Hide Slide**. The deck ships in option A (slide 10 hidden). See `Demo_Runbook.md`.');
out.push('');
out.push('The live option has less spare time, and the AI reply can be slow. If the AI hasn\'t answered after about 15 s of waiting, carry on (cue in Part B).');
out.push('');
out.push('Every fact below was checked against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`). Do not add claims on the day without checking them.');
out.push('');
out.push('## Who does what');
out.push('');
out.push('| Member | Speaks on | Speaking time (video / live) | Code point they own |');
out.push('|---|---|---|---|');
out.push(`| **Khairul** | Opening, problem, demo step 3 (health check + Advisor), closing line | ${both('Khairul')} | Health score is calculated in Java by Feature 3 (\`AdvisoryFacade\` → \`FinancialAssessmentEngine\`); the AI only explains |`);
out.push(`| **Nizar** | Solution, classes & inheritance, demo intro/outro. **Holds the clicker**; starts the video, or drives the laptop in the live option | ${both('Nizar')} | Three layers; \`Category\` (abstract) → \`StandardCategory\` / \`CustomCategory\` overriding \`isActive()\` |`);
out.push(`| **Fawwaz** | Exceptions, real-world value, demo step 2 (Budget) | ${both('Fawwaz')} | \`BudgetPlannerException\` + 9 subclasses; \`ValidationException\` in \`BudgetPlannerService\` |`);
out.push(`| **Amzar** | Arrays & file I/O, AI feature, demo step 1 (transaction) | ${both('Amzar')} | \`TransactionStore\` array + counter; \`TransactionFileStore\` temp file + \`ATOMIC_MOVE\`; \`AIHelper\` + \`AIServiceException\` |`);
out.push('');
out.push('**Demo roles (both options):** the feature owner of each step speaks. **Video:** start speaking when your numbered caption appears (1 · Amzar, 2 · Fawwaz, 3 · Khairul, 4 · Nizar). The video does not wait: if you fall behind, drop your last sentence, never the handoff. **Live:** Nizar clicks while you speak; speak to the judges, not the screen.');
out.push('');
out.push('## Timing at a glance');
out.push('');
out.push('| Slide | Section | Speaker(s) | Budget | Clock at end (video / live) |');
out.push('|---|---|---|---|---|');
let cv = 0, cl = 0;
for (const s of content) {
  const t = secsOf(s);
  if (s.mode !== 'live') cv += t;
  if (s.mode !== 'video') cl += t;
  const clock = s.mode === 'video' ? `${fmt(cv)} / —` : s.mode === 'live' ? `— / ${fmt(cl)}` : cv === cl ? fmt(cv) : `${fmt(cv)} / ${fmt(cl)}`;
  const who = [...new Set(s.parts.map(p => p.speaker))].join(', ');
  out.push(`| ${s.slide} | ${s.title} | ${who} | ${fmt(t)} | ${clock} |`);
}
out.push('');
const endOf = n => fmt(shared.filter(c => c.slide <= n).reduce((a, c) => a + secsOf(c), 0));
out.push(`**Time checks:** leave slide 3 by **${endOf(3)}**; reach slide 8 by **${endOf(7)}**; the demo starts at **${fmt(before)}**. If you are more than 10 s behind at the demo, Nizar skips the outro line and goes straight to Thank you.`);
out.push('');
out.push('## Script');
for (const s of content) {
  const t = secsOf(s);
  const start = s.mode ? before : shared.filter(c => c.slide < s.slide).reduce((a, c) => a + secsOf(c), 0);
  out.push('');
  if (s.slide === 9) { out.push('---'); out.push(''); out.push('**DEMO: play ONE of the two options below (A or B), then go to slide 11.**'); out.push(''); }
  if (s.slide === 11) { out.push('---'); out.push(''); }
  const range = s.slide === 11 ? `starts at ${fmt(total('video') - t)} (video) / ${fmt(total('live') - t)} (live)` : `${fmt(start)} → ${fmt(start + t)}`;
  out.push(`### Slide ${s.slide} · ${s.title} — ${fmt(t)} (${range})`);
  for (const p of s.parts) {
    out.push('');
    out.push(`**${p.speaker}** · ${p.secs}s${p.video ? ` · video ${fmt(p.video[0])}–${fmt(p.video[1])}` : ''}`);
    if (p.cue) out.push(`> 🎬 *${s.demo ? 'DEMO CUE' : 'Cue'}:* ${p.cue}`);
    out.push('');
    out.push(`"${p.say}"`);
    if (p.handoff) { out.push(''); out.push(`➡️ *Handoff to ${p.handoff}.*`); }
  }
}
out.push('');
out.push('Stay on slide 11 for Q&A. Use `Q_and_A_Prep.md`: the named owner answers first, others add one sentence at most. Backup stills are slides 12–17.');
out.push('');
out.push('**If you played the video and the judges ask to see it live:** say "Of course", and Nizar Alt+Tabs to Penny Wise, already open on the demo data. Repeat the four steps with the same speakers (option B lines; `Demo_Runbook.md` part B). Q&A time, not the 5 minutes.');
out.push('');
out.push('## Rehearsal notes');
out.push('');
out.push('- Rehearse **both options** at least once each, with a stopwatch: the video (so each speaker learns where their caption starts) and the live demo with the real AI key. Then rehearse the one you pick again.');
out.push('- In the video the numbers are fixed (RM 1,311.50 → RM 1,303.00, Food & drinks RM 61.00, score 92). In the live demo they depend on the data and the date, so the live lines avoid fixed numbers. Read any number off the screen.');
out.push('- Live demo only: paste the prepared Advisor question from `Demo_Runbook.md`. Do **not** use the app\'s starter chip "How do I start saving for a laptop?": in testing it was asked for more detail instead of being answered.');
out.push('- Never show `config.txt`, the real `%LOCALAPPDATA%\\PennyWise` data, or any other window during the demo.');
out.push('');
fs.writeFileSync(path.join(__dirname, '..', 'Presenter_Script_4_Members.md'), out.join('\n'));
console.log(`wrote Presenter_Script_4_Members.md; total video ${fmt(total('video'))}, live ${fmt(total('live'))}`);
