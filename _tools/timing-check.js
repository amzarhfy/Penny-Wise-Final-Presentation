// Checks that each part's narration fits its time budget at a natural pace, and that the total stays under 5:00
// for BOTH demo options (video and live): a run = the shared slides plus one demo slide.
const all = require('./content');
const plan = mode => all.filter(s => !s.mode || s.mode === mode);
const content = all;
const words = s => s.split(/\s+/).filter(Boolean).length;
let at140 = 0, at125 = 0, fail = 0;
for (const s of content) for (const p of s.parts) {
  const w = words(p.say), t140 = w / 140 * 60, t125 = w / 125 * 60;
  at140 += t140; at125 += t125;
  const ok = t140 <= p.secs;
  if (!ok) fail++;
  console.log(`S${s.slide}${s.mode ? s.mode[0] : ' '} ${p.speaker.padEnd(8)} ${String(w).padStart(3)}w  budget ${String(p.secs).padStart(3)}s  @140wpm ${t140.toFixed(1).padStart(5)}s  @125wpm ${t125.toFixed(1).padStart(5)}s ${ok ? '' : '<-- OVER'}`);
}
const fmt = x => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`;
const totals = {};
for (const mode of ['video', 'live']) {
  const parts = plan(mode).flatMap(s => s.parts);
  const budget = totals[mode] = parts.reduce((a, p) => a + p.secs, 0);
  const per = {}; for (const p of parts) per[p.speaker] = (per[p.speaker] || 0) + p.secs;
  console.log(`TOTAL ${mode.padEnd(5)} budget ${fmt(budget)} | speech @125wpm ${fmt(parts.reduce((a, p) => a + words(p.say), 0) / 125 * 60)} | per speaker: ${Object.entries(per).map(([k, v]) => `${k} ${fmt(v)}`).join(', ')}`);
}
// Demo video parts: the video does not wait, so each line must fit its video segment even at a slow 125 wpm,
// and the segments must match the cut video (demo-video-segments.json, written by make-demo-video.js).
const segs = require('./demo-video-segments.json');
const vparts = content.flatMap(s => s.parts).filter(p => p.video);
let vfail = 0, end = 0;
vparts.forEach((p, i) => {
  const t125 = words(p.say) / 125 * 60, seg = segs[i];
  const bad = [];
  if (t125 > p.video[1] - p.video[0]) bad.push(`speech ${t125.toFixed(1)}s @125wpm > segment`);
  if (!seg || seg.speaker !== p.speaker || Math.abs(seg.secs - (p.video[1] - p.video[0])) > 1) bad.push(`video has ${seg && seg.speaker} ${seg && seg.secs}s`);
  if (p.video[0] !== end) bad.push('segments not contiguous');
  if (p.secs !== p.video[1] - p.video[0]) bad.push('secs != segment length');
  end = p.video[1];
  if (bad.length) vfail++;
  console.log(`VIDEO ${fmt(p.video[0])}-${fmt(p.video[1])} ${p.speaker.padEnd(8)} speech @125wpm ${t125.toFixed(1)}s ${bad.join('; ')}`);
});
console.log(`Demo video ${fmt(end)} (cut video: ${fmt(segs.reduce((a, s) => a + s.secs, 0))})`);
const over = Object.values(totals).some(t => t > 300);
console.assert(!over, 'a demo option goes over 5:00');
console.assert(fail === 0, `${fail} part(s) over budget at 140 wpm`);
console.assert(vfail === 0, `${vfail} demo video part(s) out of sync`);
if (over || fail || vfail) process.exitCode = 1;
