// Turns the timed JPEG frames from record-window.ps1 (f<ms>.jpg) into a constant 30 fps MP4 that keeps real timing.
// Usage: node frames-to-video.js <framesDir> <out.mp4>
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [dir, out] = process.argv.slice(2);
const frames = fs.readdirSync(dir).filter(f => /^f\d+\.jpg$/.test(f)).sort();
if (frames.length < 2) throw new Error('not enough frames in ' + dir);
const ms = frames.map(f => parseInt(f.slice(1), 10));
let list = 'ffconcat version 1.0\n';
frames.forEach((f, i) => {
  const dur = i < frames.length - 1 ? (ms[i + 1] - ms[i]) / 1000 : 0.1;
  list += `file '${path.join(dir, f).replace(/\\/g, '/')}'\nduration ${dur.toFixed(3)}\n`;
});
list += `file '${path.join(dir, frames[frames.length - 1]).replace(/\\/g, '/')}'\n`; // concat demuxer needs the last file twice
const listFile = path.join(dir, 'frames.ffconcat');
fs.writeFileSync(listFile, list);
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile,
  '-vf', 'fps=30,scale=1920:1008:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', out], { stdio: 'inherit' });
console.log(`${out}: ${frames.length} frames, ${((ms[ms.length - 1] - ms[0]) / 1000).toFixed(1)} s`);
