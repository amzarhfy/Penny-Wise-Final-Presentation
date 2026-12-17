// Cuts the two recorded takes into SSBT_Demo_Video.mp4 (1920x1080, silent, captioned).
// Source takes: _work/take-main.mp4 and _work/take-reopen.mp4 (made by record-window.ps1 + frames-to-video.js).
// Only waiting time is cut; every on-screen value is what the real app showed. Clip times are in seconds of the take.
// The speaker groups match the demo parts in content.js (checked by timing-check.js).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..'), WORK = path.join(ROOT, '_work'), TMP = path.join(WORK, 'video-build');
const OUT = path.join(ROOT, 'SSBT_Demo_Video.mp4');
const RECORDED = '16 Dec 2026';

// Short cut (17 Dec 2026): no opening card or Overview tour; each step keeps only the moment that shows the result.
const CLIPS = [
  { speaker: 'Amzar',   src: 'main',   from: 10.0,  to: 19.0,  cap: '1 · Add a spending: Bubble tea, RM 8.50  →  balance RM 1,303.00' },
  { speaker: 'Fawwaz',  src: 'main',   from: 30.0,  to: 34.0,  cap: '2 · The budget counts it: Food & drinks RM 61.00 of RM 200' },
  { speaker: 'Fawwaz',  src: 'main',   from: 43.0,  to: 46.3,  cap: 'Invalid limit for Fun: −50' },
  { speaker: 'Fawwaz',  src: 'main',   from: 46.3,  to: 49.0,  cap: 'Rejected with a clear message. Nothing is saved.' },
  { speaker: 'Fawwaz',  src: 'main',   from: 57.0,  to: 59.0,  cap: 'The Fun limit is still RM 30.00' },
  { speaker: 'Khairul', src: 'main',   from: 62.5,  to: 67.5,  cap: '3 · Health score: calculated in Java, not by the AI' },
  { speaker: 'Khairul', src: 'main',   from: 76.5,  to: 79.8,  cap: 'Ask the AI Advisor (live ILMU AI service)' },
  { speaker: 'Khairul', src: 'main',   from: 79.8,  to: 80.8,  cap: 'Waiting for the AI reply: about 10 s cut from the video' },
  { speaker: 'Khairul', src: 'main',   from: 88.4,  to: 90.1,  cap: 'Waiting for the AI reply: about 10 s cut from the video' },
  { speaker: 'Khairul', src: 'main',   from: 110.2, to: 118.2, cap: 'Real AI answer. Advice only: it never changes your records.' },
  { speaker: 'Nizar',   src: 'reopen', from: 0.3,   to: 4.3,   cap: '4 · App closed and reopened: Bubble tea is still there' },
];

const FONT = "C\\:/Windows/Fonts/seguisb.ttf", FONT_R = "C\\:/Windows/Fonts/segoeui.ttf";
const esc = p => p.replace(/\\/g, '/').replace(/:/g, '\\:');
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const ENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30', '-video_track_timescale', '30000'];

fs.mkdirSync(TMP, { recursive: true });
const txt = (name, s) => { const f = path.join(TMP, name); fs.writeFileSync(f, s, 'utf8'); return esc(f); };
const side = txt('side.txt', `Recorded from the real app · ${RECORDED} · made-up demo data`);
const parts = [];
CLIPS.forEach((c, i) => {
  const out = path.join(TMP, `c${String(i).padStart(2, '0')}.mp4`);
  if (c.card) {
    const t1 = txt('card1.txt', 'Penny Wise · demo video');
    const t2 = txt('card2.txt', `Recorded from the real app on ${RECORDED}, with made-up demo data and a real AI answer.`);
    const t3 = txt('card3.txt', 'Only waiting time is cut. A live demo is available after the presentation.');
    const logo = path.join(__dirname, 'assets', 'logo-blue.png');
    ff(['-f', 'lavfi', '-i', `color=c=0x1E2761:s=1920x1080:d=${c.dur}:r=30`, '-i', logo, '-filter_complex',
      `[1:v]scale=-1:150[l];[0:v][l]overlay=(W-w)/2:250,` +
      `drawtext=fontfile='${FONT}':textfile='${t1}':fontsize=76:fontcolor=white:x=(w-text_w)/2:y=450,` +
      `drawtext=fontfile='${FONT_R}':textfile='${t2}':fontsize=36:fontcolor=0xCADCFC:x=(w-text_w)/2:y=580,` +
      `drawtext=fontfile='${FONT_R}':textfile='${t3}':fontsize=32:fontcolor=0xCADCFC:x=(w-text_w)/2:y=640,` +
      `fade=t=out:st=${c.dur - 0.3}:d=0.3`, '-t', String(c.dur), ...ENC, out]);
  } else {
    const cap = txt(`cap${i}.txt`, c.cap);
    const src = path.join(WORK, c.src === 'main' ? 'take-main.mp4' : 'take-reopen.mp4');
    ff(['-ss', String(c.from), '-to', String(c.to), '-i', src, '-vf',
      `pad=1920:1080:0:0:color=0x1E2761,` +
      `drawtext=fontfile='${FONT}':textfile='${cap}':fontsize=33:fontcolor=white:x=32:y=1008+(72-text_h)/2,` +
      `drawtext=fontfile='${FONT_R}':textfile='${side}':fontsize=22:fontcolor=0xCADCFC:x=w-text_w-32:y=1008+(72-text_h)/2`,
      '-an', ...ENC, out]);
  }
  parts.push(out);
});
const list = path.join(TMP, 'list.txt');
fs.writeFileSync(list, parts.map(p => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
ff(['-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', OUT]);
// poster frame for the slide (the Add transaction dialog) and a check of each speaker's share of the video
ff(['-ss', '3.0', '-i', OUT, '-frames:v', '1', path.join(ROOT, 'screenshots', '00-demo-video-poster.png')]);
const dur = c => c.card ? c.dur : +(c.to - c.from).toFixed(2);
const groups = [];
CLIPS.forEach(c => { const g = groups[groups.length - 1]; if (g && g.speaker === c.speaker) g.secs += dur(c); else groups.push({ speaker: c.speaker, secs: dur(c) }); });
groups.forEach(g => g.secs = +g.secs.toFixed(1));
fs.writeFileSync(path.join(__dirname, 'demo-video-segments.json'), JSON.stringify(groups, null, 2));
console.log('written', OUT, 'total', groups.reduce((a, g) => a + g.secs, 0).toFixed(1), 's', groups);
