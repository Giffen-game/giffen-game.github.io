#!/usr/bin/env node
// A week of posts, ready to load into TikTok drafts: node tools/tiktok-drafts.js drafts/week-YYYY-MM-DD.schedule.json
// -> drafts/week-YYYY-MM-DD/NN-Day-DD-HHMM-kind/ (numbered slides, caption.txt, pinned.txt, sound.txt) + README.md checklist
//    + drafts/week-YYYY-MM-DD.zip. Each post is made by its generator with --post set to its day, so every spoiler guard
//    counts from the day it goes out. Hashtags are rewritten here: the core set rotated per post, 5-6 per post.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..'), FILE = process.argv[2];
if (!FILE || !fs.existsSync(FILE)) { console.error('usage: node tools/tiktok-drafts.js drafts/week-YYYY-MM-DD.schedule.json'); process.exit(2); }
const SCH = JSON.parse(fs.readFileSync(FILE, 'utf8')), MON = SCH.monday, NAME = `week-${MON}`, OUT = path.join(ROOT, 'drafts', NAME);
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], dateOf = day => new Date(Date.parse(MON + 'T12:00:00Z') + DAYS.indexOf(day) * 864e5).toISOString().slice(0, 10);
const CORE = ['#economics', '#alevel', '#alevels', '#aleveleconomics', '#econtok', '#studytok', '#dailygames', '#puzzletok', '#trivia'];
const SOUNDS = { // [first choice, backup]: UK charts, Metricool 2 Dec and SocialPilot 1-10 Dec 2026
  'one-prompt': ["'Careful Consideration' by Jon Björk", "'Numbers' by TEMPOREX (rising)"], 'mock-revision': ["'Careful Consideration' by Jon Björk", "'Numbers' by TEMPOREX (rising)"],
  'guess-the-tier': ["'Stonks Me' by Bruno Boe", "'Numbers' by TEMPOREX (rising)"], ranks: ["'Stonks Me' by Bruno Boe", "'Numbers' by TEMPOREX (rising)"],
  achievements: ["'Stonks Me' by Bruno Boe", "'Numbers' by TEMPOREX (rising)"], 'giffen-name': ["'Careful Consideration' by Jon Björk", "'Gentle and warm background piano solo' by Noru"],
  'teacher-starter': ["'Animal Crossing 8:00 pm BGM' by Prico Studio", "'Gentle and warm background piano solo' by Noru"],
  'next-weeks-events': ["'All Day, All Week (Extended Instrumental)' by Soul Heads", "'Classic deep house' by Yorm"],
  'wrong-answers-only': ["'Mari-Mari' by Benyamin S", "'Stonks Me' by Bruno Boe"], 'giffen-wrapped': ["'Classic deep house' by Yorm", "'All Day, All Week (Extended Instrumental)' by Soul Heads"],
  'flash-recording': ["Zay's original sound 'Huss Huss Huss' (rising, 'locked in' clips)", "'Numbers' by TEMPOREX (rising)"] };
const GONE = "If it's gone, search it in TikTok's sound picker or pick from the Trending tab, keep volume low";
const tagsFor = (p, k) => { const x = p.wrapped ? ['#spotifywrapped', '#wrapped', '#december'] : p.weekly ? ['#december'] : [], n = p.wrapped ? 3 : 5;
  return [...Array(n)].map((_, j) => CORE[(k * 4 + j * 2) % CORE.length]).concat(x); };
const human = k => k.replace(/-/g, ' ');

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const rows = [], perDay = {};
SCH.posts.forEach((p, k) => {
  perDay[p.day] = (perDay[p.day] || 0) + 1; if (perDay[p.day] > 3) { console.error(`more than 3 posts on ${p.day}`); process.exit(1); }
  const date = dateOf(p.day), dir = path.join(OUT, `${String(k + 1).padStart(2, '0')}-${p.day}-${date.slice(8)}-${p.time.replace(':', '')}-${p.kind}`);
  fs.mkdirSync(dir); let src = null, caption = p.caption || null, pinned = p.pinned || null;
  if (p.gen) { // run the generator with the posting day; keep whatever it had in tiktok/ before
    const args = [path.join('tools', p.gen[0]), ...p.gen.slice(1)]; if (/tiktok-(prompt|guess)\.js/.test(p.gen[0])) args.push('--post', date);
    let out; try { out = execFileSync(process.execPath, args, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] }).toString(); }
    catch (e) { console.error(`${p.day} ${p.time} ${p.kind}: ${String(e.stderr || e.message).trim()}`); process.exit(1); }
    const m = out.trim().split('\n').pop().match(/ in (\S+?):?(?:\s|$)/); src = path.resolve(ROOT, m[1]);
  } else if (p.copy) src = path.join(ROOT, p.copy);
  if (src) { for (const f of fs.readdirSync(src)) if (/^\d\d\.png$/.test(f)) fs.copyFileSync(path.join(src, f), path.join(dir, f));
    const read = f => fs.existsSync(path.join(src, f)) ? fs.readFileSync(path.join(src, f), 'utf8').trim() : null;
    caption = caption || read('caption.txt'); pinned = pinned || read('pinned.txt'); }
  const tags = tagsFor(p, k).join(' ');
  if (p.wrapped) { caption = `My Giffen Wrapped 📊 my own week of the daily economics game, Mon ${+MON.slice(8)} – Sun ${+date.slice(8)} Dec. My own save, not site data.\nWhat was your best answer this week? Find yours: Portfolio → Your Giffen Wrapped\nPlay free: link in bio`;
    pinned = 'Post your own Wrapped best answer below 👇 Yours is in Portfolio → Your Giffen Wrapped. Play free: giffen-game.github.io (link in bio)';
    try { fs.unlinkSync(path.join(dir, 'NEEDS-NUMBERS.txt')); } catch (e) {}
    fs.writeFileSync(path.join(dir, 'HOW-TO.txt'), `My Giffen Wrapped: a screenshot of YOUR card, so it's your own week, not site data.\nThe card arrives with game V5.8: merge it first.\n\n1. On Sun ${+date.slice(8)}, after that day's Daily, open giffen-game.github.io on the phone and browser you played on all week (saves stay on that device).\n2. Portfolio tab → "Your Giffen Wrapped".\n3. Screenshot the whole card, keeping the "my own week, saved on this device" line and the link at the bottom.\n4. Post it as a single photo with caption.txt, then sound.txt at low volume. Optional on-screen text: "My own week, not site data".\n5. The card shows answers and topics only, never the prompts, so it can't spoil a Daily.\n`); }
  if (p.manual) fs.writeFileSync(path.join(dir, 'onscreen-text.txt'), `${p.note}\n\nON-SCREEN TEXT (rough timestamps; add each with TikTok's Text tool and 'Set duration'):\n${p.onscreen.map(x => '- ' + x).join('\n')}\n\nFILMING\n${(p.filming || []).map((x, i) => `${i + 1}. ${x}`).join('\n')}\n`);
  const lines = (caption || '').split('\n').filter(l => !/^#/.test(l.trim()));
  fs.writeFileSync(path.join(dir, 'caption.txt'), lines.join('\n') + '\n' + tags + '\n');
  fs.writeFileSync(path.join(dir, 'pinned.txt'), (pinned || '') + '\n');
  const [s1, s2] = SOUNDS[p.kind]; fs.writeFileSync(path.join(dir, 'sound.txt'), `First choice: ${s1}\nBackup: ${s2}\n${GONE}\n`);
  rows.push({ n: k + 1, day: p.day, date, time: p.time, kind: p.kind, dir: path.basename(dir), sound: s1, slides: fs.readdirSync(dir).filter(f => f.endsWith('.png')).length, p });
});
const fmt = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
fs.writeFileSync(path.join(OUT, 'README.md'), `# Giffen TikTok drafts: week of ${fmt(MON)}\n\nOne folder per post, in posting order. Each has the numbered slides, \`caption.txt\` (caption + hashtags), \`pinned.txt\` (pin it as the first comment) and \`sound.txt\`.\nAll times UK. Max 3 posts a day. Answers only come from Dailies already played on the posting day, and no prompt that returns in a Daily within 30 days (7 for Guess the tier).\n\n| ✓ | # | Day | Time | Post | Slides | Sound (first choice) |\n|---|---|---|---|---|---|---|\n` +
  rows.map(r => `| ☐ | ${r.n} | ${fmt(r.date)} | ${r.time} | ${human(r.kind)}${r.p.manual ? ' (you film it, no voiceover: see onscreen-text.txt)' : r.p.wrapped ? ' (your screenshot of the in-game card: see HOW-TO.txt)' : ''} | ${r.slides || '–'} | ${r.sound} |`).join('\n') +
  `\n\n## Every post\n- Upload the slides in order as a photo slideshow, paste \`caption.txt\`, add the sound from \`sound.txt\` at low volume.\n- After posting: pin \`pinned.txt\` as the first comment, then reply to every comment in the first hour.\n- First 100-pointer in a comment: tell Claude the handle and the next one-prompt post gets a shoutout (\`--shoutout\`).\n- Good comment answers: \`node tools/tiktok-reply.js\` makes a reply video (or ask Claude).\n\n## Changes from the plan\n- Guess the tier skips Friday and Sunday to stay at 3 posts a day (Flash, Wrapped and the booked one-offs take those slots).\n- The Flash trading recording is filmed Thu 10 but posted Fri 11 at 07:45, so it never shows a Daily that's still live.\n- My Giffen Wrapped (Sun 13) is your own screenshot of the in-game card (game V5.8), labelled as your own week: see its HOW-TO.txt.\n`);
const zip = path.join(ROOT, 'drafts', NAME + '.zip'); fs.rmSync(zip, { force: true });
execFileSync('zip', ['-qr', zip, NAME], { cwd: path.join(ROOT, 'drafts') });
console.log(`${rows.length} posts in drafts/${NAME} + ${path.relative(ROOT, zip)}`);
