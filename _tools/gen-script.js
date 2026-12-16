// Writes ../Presenter_Script_4_Members.md from content.js (same text as the PPTX speaker notes).
const fs = require('fs');
const path = require('path');
const content = require('./content');

const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const words = s => s.split(/\s+/).filter(Boolean).length;
let clock = 0;
const total = content.reduce((a, s) => a + s.parts.reduce((b, p) => b + p.secs, 0), 0);
const per = {};
for (const s of content) for (const p of s.parts) per[p.speaker] = (per[p.speaker] || 0) + p.secs;
const spoken125 = content.reduce((a, s) => a + s.parts.reduce((b, p) => b + words(p.say), 0), 0) / 125 * 60;

const out = [];
out.push('# Penny Wise — Presenter Script (4 members)');
out.push('');
out.push('Final round · Friday 18 December 2026 · **presentation + demo ≤ 5:00**, then 5:00 judges\' Q&A (not counted here). The demo is a **recorded video** (slide 4, 1:34, silent and captioned) that the team narrates live. If the judges ask for a live demo, we run the app **after** the slides (see `Demo_Runbook.md` part B).');
out.push('');
out.push(`**Planned total: ${fmt(total)}** (${fmt(300 - total)} spare). Spoken words alone take about ${fmt(Math.round(spoken125))} at a slow 125 words per minute; the rest of each slot is for handoffs and breathing room. The demo lines are locked to the video and fit it even at 125 words per minute.`);
out.push('');
out.push('Every fact below was checked against the latest merged code (`mkhaifit08-eng/penny-wise`, `main` @ `5094e96`). Do not add claims on the day without checking them.');
out.push('');
out.push('## Who does what');
out.push('');
out.push('| Member | Speaks on | Speaking time | Code point they own |');
out.push('|---|---|---|---|');
out.push(`| **Khairul** | Opening, problem, demo step 4 (Advisor), closing line | ${fmt(per.Khairul)} | Health score is calculated in Java by Feature 3 (\`AdvisoryFacade\` → \`FinancialAssessmentEngine\`); the AI only explains |`);
out.push(`| **Nizar** | Solution, demo video intro/outro, classes & inheritance. **Holds the clicker and starts the video**; drives the laptop if a live demo is requested | ${fmt(per.Nizar)} | Three layers; \`Category\` (abstract) → \`StandardCategory\` / \`CustomCategory\` overriding \`isActive()\` |`);
out.push(`| **Fawwaz** | Demo step 3 (Budget), exceptions, real-world value | ${fmt(per.Fawwaz)} | \`BudgetPlannerException\` + 9 subclasses; \`ValidationException\` in \`BudgetPlannerService\` |`);
out.push(`| **Amzar** | Demo step 2 (transaction), arrays & file I/O, AI feature | ${fmt(per.Amzar)} | \`TransactionStore\` array + counter; \`TransactionFileStore\` temp file + \`ATOMIC_MOVE\`; \`AIHelper\` + \`AIServiceException\` |`);
out.push('');
out.push('**Demo roles:** Nizar starts the video; the feature owner of each step speaks over it. **Start speaking when your numbered caption appears** at the bottom of the video (1 · Amzar, 2 · Fawwaz, 3 · Khairul, 4 · Nizar). The video does not wait: if you fall behind, drop your last sentence, never the handoff. For a live demo after the slides, Nizar drives and the same people speak.');
out.push('');
out.push('## Timing at a glance');
out.push('');
out.push('| Slide | Section | Speaker(s) | Budget | Clock at end |');
out.push('|---|---|---|---|---|');
for (const s of content) {
  const t = s.parts.reduce((a, p) => a + p.secs, 0);
  clock += t;
  const who = [...new Set(s.parts.map(p => p.speaker))].join(', ');
  out.push(`| ${s.slide} | ${s.title} | ${who} | ${fmt(t)} | ${fmt(clock)} |`);
}
out.push(`| 10 | Thank you / Questions | — | (Q&A, not timed here) | ${fmt(clock)} |`);
out.push('');
const endOf = n => fmt(content.filter(c => c.slide <= n).reduce((a, c) => a + c.parts.reduce((b, p) => b + p.secs, 0), 0));
out.push(`**Time checks:** leave slide 3 by **${endOf(3)}**; the video ends and slide 5 starts at **${endOf(4)}**; reach slide 9 by **${endOf(8)}**. If you are behind when the video ends, Nizar shortens slide 5 to the inheritance sentence only.`);
out.push('');
out.push('## Script');
clock = 0;
for (const s of content) {
  const t = s.parts.reduce((a, p) => a + p.secs, 0);
  out.push('');
  out.push(`### Slide ${s.slide} · ${s.title} — ${fmt(t)} (${fmt(clock)} → ${fmt(clock + t)})`);
  for (const p of s.parts) {
    out.push('');
    out.push(`**${p.speaker}** · ${p.secs}s${p.video ? ` · video ${fmt(p.video[0])}–${fmt(p.video[1])}` : ''}`);
    if (p.cue) out.push(`> 🎬 *${s.demo ? 'DEMO CUE' : 'Cue'}:* ${p.cue}`);
    out.push('');
    out.push(`"${p.say}"`);
    if (p.handoff) { out.push(''); out.push(`➡️ *Handoff to ${p.handoff}.*`); }
  }
  clock += t;
}
out.push('');
out.push('### Slide 10 · Thank you / Questions');
out.push('');
out.push('Stay on slide 10 for Q&A. Use `Q_and_A_Prep.md`: the named owner answers first, others add one sentence at most. Backup stills are slides 11–16.');
out.push('');
out.push('**If the judges ask for a live demo:** say "Of course", and Nizar Alt+Tabs to Penny Wise, which is already open on the demo data. Repeat the four video steps with the same speakers and the same lines (`Demo_Runbook.md` part B). It does not count toward the 5 minutes, but keep it under 2 minutes so there is time for questions.');
out.push('');
out.push('## Rehearsal notes');
out.push('');
out.push('- Rehearse at least twice **with the video playing**, so each speaker learns where their caption starts. Rehearse the live demo once too, with the real AI key.');
out.push('- In the video the numbers are fixed (RM 1,311.50 → RM 1,303.00, Food & drinks RM 61.00, score 92). In a live demo they depend on the data and the date, so read them off the screen.');
out.push('- Live demo only: the prepared Advisor question is in `Demo_Runbook.md`. Do **not** use the app\'s starter chip "How do I start saving for a laptop?": in testing it was asked for more detail instead of being answered.');
out.push('- Never show `config.txt`, the real `%LOCALAPPDATA%\\PennyWise` data, or any other window during the demo.');
out.push('');
fs.writeFileSync(path.join(__dirname, '..', 'Presenter_Script_4_Members.md'), out.join('\n'));
console.log('wrote Presenter_Script_4_Members.md; total', fmt(total));
