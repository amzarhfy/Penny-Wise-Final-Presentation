// Checks that each part's narration fits its time budget at a natural pace (140 wpm), and that the total stays under 5:00.
const content = require('./content');
const words = s => s.split(/\s+/).filter(Boolean).length;
const fmt = x => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`;
let budget = 0, at125 = 0, fail = 0;
const per = {};
for (const s of content) for (const p of s.parts) {
  const w = words(p.say), t140 = w / 140 * 60, t125 = w / 125 * 60;
  budget += p.secs; at125 += t125; per[p.speaker] = (per[p.speaker] || 0) + p.secs;
  const ok = t140 <= p.secs;
  if (!ok) fail++;
  console.log(`S${s.slide} ${p.speaker.padEnd(8)} ${String(w).padStart(3)}w  budget ${String(p.secs).padStart(3)}s  @140wpm ${t140.toFixed(1).padStart(5)}s  @125wpm ${t125.toFixed(1).padStart(5)}s ${ok ? '' : '<-- OVER'}`);
}
console.log(`TOTAL budget ${fmt(budget)} | speech @125wpm ${fmt(at125)} | per speaker: ${Object.entries(per).map(([k, v]) => `${k} ${fmt(v)}`).join(', ')}`);
console.assert(budget <= 300, 'total budget over 5:00');
console.assert(fail === 0, `${fail} part(s) over budget at 140 wpm`);
if (budget > 300 || fail) process.exitCode = 1;
