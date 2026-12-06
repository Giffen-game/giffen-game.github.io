#!/usr/bin/env node
// Cross-post any slide folder as a vertical video for Instagram Reels and YouTube Shorts:
//   node tools/tiktok-export.js tiktok/prompt/2026-12-04-1 [seconds per slide, default 3]
// -> <folder>/reels.mp4 (1080x1920, H.264, silent: add a sound in each app) + caption-instagram.txt + youtube.txt.
// Both apps cover the bottom and right of the frame much like TikTok, so the same safe zone holds.
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const DIR = process.argv[2], SEC = +(process.argv[3] || 3);
if (!DIR || !fs.existsSync(path.join(DIR, '01.png')) || !(SEC >= 1 && SEC <= 10)) { console.error('usage: node tools/tiktok-export.js <slide folder> [seconds per slide 1-10]'); process.exit(2); }
const pngs = fs.readdirSync(DIR).filter(f => /^\d\d\.png$/.test(f)).sort(), cap = fs.readFileSync(path.join(DIR, 'caption.txt'), 'utf8').trim().split('\n');
// the first slide (the hook) stays up a little longer; the last one too, for the link
const list = pngs.map((f, i) => `file '${path.resolve(DIR, f)}'\nduration ${i === 0 || i === pngs.length - 1 ? SEC + 1 : SEC}`).join('\n') + `\nfile '${path.resolve(DIR, pngs[pngs.length - 1])}'\n`;
const tmp = path.join(require('os').tmpdir(), 'giffen-export-' + process.pid + '.txt'); fs.writeFileSync(tmp, list);
try { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', tmp, '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', path.join(DIR, 'reels.mp4')], { stdio: 'inherit' }); }
finally { fs.rmSync(tmp, { force: true }); }
const body = cap.filter(l => !l.startsWith('#')).join('\n'), tags = (cap.find(l => l.startsWith('#')) || '').split(' ').filter(Boolean);
// Instagram: a handful of specific hashtags works better than many; YouTube: title up to 100 characters, #Shorts in the description.
fs.writeFileSync(path.join(DIR, 'caption-instagram.txt'), body.replace(/link in bio/gi, 'link in bio') + '\n\n' + tags.filter(t => !/tok$/i.test(t)).slice(0, 5).join(' ') + '\n');
const first = body.split('\n')[0].match(/^.*?[.?!](?=\s|$)/)[0].replace(/^[^:]{0,20}: /, ''), title = (first.length <= 70 ? first + ' Can you score 100?' : first.slice(0, first.lastIndexOf(' ', 88)) + '…') + ' #Shorts';
fs.writeFileSync(path.join(DIR, 'youtube.txt'), `TITLE (${title.length}/100):\n${title}\n\nDESCRIPTION:\n${body}\n\n#Shorts ${tags.filter(t => !/tok$/i.test(t)).slice(0, 3).join(' ')}\n`);
const secs = pngs.reduce((a, _, i) => a + (i === 0 || i === pngs.length - 1 ? SEC + 1 : SEC), 0);
console.log(`${path.join(DIR, 'reels.mp4')} (${pngs.length} slides, ${secs}s) + caption-instagram.txt + youtube.txt`);
