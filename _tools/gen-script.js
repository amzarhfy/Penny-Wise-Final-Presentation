// Writes ../Presenter_Script_4_Members.md from content.js (same text as the PPTX speaker notes).
const fs = require('fs');
const path = require('path');
const content = require('./content');

const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const words = s => s.split(/\s+/).filter(Boolean).length;
const secsOf = s => s.parts.reduce((a, p) => a + p.secs, 0);
const total = content.reduce((a, s) => a + secsOf(s), 0);
const per = {}; for (const s of content) for (const p of s.parts) per[p.speaker] = (per[p.speaker] || 0) + p.secs;
const spoken125 = content.reduce((a, s) => a + s.parts.reduce((b, p) => b + words(p.say), 0), 0) / 125 * 60;
const endOf = n => fmt(content.filter(c => c.slide <= n).reduce((a, c) => a + secsOf(c), 0));
const demo = content.find(s => s.demo);

const out = [];
out.push('# Penny Wise — Presenter Script (4 members)');
out.push('');
out.push('Final round · Friday 18 December 2026 · **presentation + live demo ≤ 5:00**, then 5:00 judges\' Q&A (not counted here).');
out.push('');
out.push(`**Order: slide 1 (event banner), slides 2–9, then the live demo (slide 10), then Thank you (slide 11).** Planned total: **${fmt(total)}** (${fmt(300 - total)} spare, mostly for the AI reply). Spoken words alone take about ${fmt(Math.round(spoken125))} at a slow 125 words per minute.`);
out.push('');
out.push(`**The live demo takes ${fmt(secsOf(demo))}:** Nizar points at the first-time setup screenshot on slide 10 (the setup is already done in the demo data), switches to the app, and clicks through four steps. Each feature owner says one short line. Setup: \`Demo_Runbook.md\`.`);
out.push('');
out.push('Every fact below was checked against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`). Do not add claims on the day without checking them.');
out.push('');
out.push('## Who does what');
out.push('');
out.push('| Member | Speaks on | Speaking time | Code point they own |');
out.push('|---|---|---|---|');
out.push(`| **Khairul** | Opening, problem, demo step 3 (health check + Advisor), closing line | ${fmt(per.Khairul)} | Health score is calculated in Java by Feature 3 (\`AdvisoryFacade\` → \`FinancialAssessmentEngine\`); the AI only explains |`);
out.push(`| **Nizar** | Solution, classes & inheritance, demo setup and last line. **Holds the clicker and drives the laptop in the demo** | ${fmt(per.Nizar)} | Three layers; \`Category\` (abstract) → \`StandardCategory\` / \`CustomCategory\` overriding \`isActive()\` |`);
out.push(`| **Fawwaz** | Exceptions, real-world value, demo step 2 (Budget) | ${fmt(per.Fawwaz)} | \`BudgetPlannerException\` + 9 subclasses; \`ValidationException\` in \`BudgetPlannerService\` |`);
out.push(`| **Amzar** | Arrays & file I/O, AI feature, demo step 1 (transaction) | ${fmt(per.Amzar)} | \`TransactionStore\` array + counter; \`TransactionFileStore\` temp file + \`ATOMIC_MOVE\`; \`AIHelper\` + \`AIServiceException\` |`);
out.push('');
out.push('**Demo roles:** Nizar clicks; the owner of each step says their line while Nizar clicks. Speak to the judges, not the screen.');
out.push('');
out.push('## Timing at a glance');
out.push('');
out.push('| Slide | Section | Speaker(s) | Budget | Clock at end |');
out.push('|---|---|---|---|---|');
let clock = 0;
for (const s of content) {
  clock += secsOf(s);
  out.push(`| ${s.slide} | ${s.title} | ${[...new Set(s.parts.map(p => p.speaker))].join(', ')} | ${fmt(secsOf(s))} | ${fmt(clock)} |`);
}
out.push('');
out.push(`**Time checks:** leave slide 4 by **${endOf(4)}**; reach slide 9 by **${endOf(8)}**; the live demo starts at **${endOf(9)}**. If the AI hasn't answered after about 10 s of waiting, carry on.`);
out.push('');
out.push('## Script');
clock = 0;
for (const s of content) {
  const t = secsOf(s);
  out.push('');
  out.push(`### Slide ${s.slide} · ${s.title} — ${fmt(t)} (${fmt(clock)} → ${fmt(clock + t)})`);
  for (const p of s.parts) {
    out.push('');
    out.push(`**${p.speaker}** · ${p.secs}s`);
    if (p.cue) out.push(`> 🎬 *${s.demo ? 'DEMO CUE' : 'Cue'}:* ${p.cue}`);
    out.push('');
    out.push(`"${p.say}"`);
    if (p.handoff) { out.push(''); out.push(`➡️ *Handoff to ${p.handoff}.*`); }
  }
  clock += t;
}
out.push('');
out.push('Stay on slide 11 for Q&A. Use `Q_and_A_Prep.md`: the named owner answers first, others add one sentence at most. Backup stills are slides 12–17.');
out.push('');
out.push('## Rehearsal notes');
out.push('');
out.push('- Rehearse the whole thing at least twice on the demo laptop, with a stopwatch, the real AI key and internet. After each run, reset the demo data (`Demo_Runbook.md` step 1) so the bubble tea is gone.');
out.push('- The demo lines have no numbers to remember. Read any number off the screen: they depend on the data and the date.');
out.push('- Paste the prepared Advisor question from `Demo_Runbook.md`. Do **not** use the app\'s starter chip "How do I start saving for a laptop?": in testing it was asked for more detail instead of being answered.');
out.push('- Never show `config.txt`, the real `%LOCALAPPDATA%\\PennyWise` data, or any other window during the demo.');
out.push('');
fs.writeFileSync(path.join(__dirname, '..', 'Presenter_Script_4_Members.md'), out.join('\n'));
console.log('wrote Presenter_Script_4_Members.md; total', fmt(total));
