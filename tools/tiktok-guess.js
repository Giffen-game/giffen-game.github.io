#!/usr/bin/env node
// "Guess the tier" slideshow from an already-played Daily: node tools/tiktok-guess.js YYYY-MM-DD
// -> tiktok/guess/<date>/01.png.. + caption.txt. Refuses today's and future Dailies (no spoilers).
// Picks 6 answers from 6 different prompts covering all five tiers, favouring surprises: short, plain-sounding answers
// in the rare tiers and long, fancy-sounding ones in the common tiers. The game has no data on how often players give an
// answer, so the reveal lines describe the answer only.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily, played, lookCtx } = require('./tiktok-art'), H = require('../tests/harness');
const POSTI = process.argv.indexOf('--post'), POST = POSTI > 0 ? process.argv.splice(POSTI, 2)[1] : null;
// --days N: how far ahead the spoiler guard looks (default 7); posts made weeks ahead use more
const DAYSI = process.argv.indexOf('--days'), DAYS = DAYSI > 0 ? +process.argv.splice(DAYSI, 2)[1] : 7;
// --mix: pick from every prompt already played in a Daily (DATE is any played Daily, for the art) that passes the guard,
// for posts made far ahead, when no single Daily has five prompts that stay out of the coming Dailies
const MIX = process.argv.includes('--mix'); if (MIX) process.argv.splice(process.argv.indexOf('--mix'), 1);
if (!(DAYS >= 7)) { console.error('--days needs a number of days, at least 7'); process.exit(2); }
// --early: make it before the Daily has closed, for scheduling ahead. Needs --post after DATE. Keep the output out of git until the post goes out.
const EARLY = process.argv.includes('--early'); if (EARLY) process.argv.splice(process.argv.indexOf('--early'), 1);
if (EARLY && !(POST && POST > process.argv[2])) { console.error('--early needs --post with a posting day after the Daily'); process.exit(2); }
const DATE = process.argv[2], URL_ = 'giffen-game.github.io';
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || isNaN(Date.parse(DATE))) { console.error('usage: node tools/tiktok-guess.js YYYY-MM-DD'); process.exit(2); }
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
if (!EARLY && (DATE > today || DATE >= (POST || today))) { console.error(`refusing ${DATE}: only Dailies before today (${today}, London) are already played`); process.exit(2); }
const OUT = path.join(T.ROOT, 'tiktok', 'guess', MIX ? 'mix-' + (POST || today) : DATE);
const svgUrl = s => 'data:image/svg+xml;base64,' + Buffer.from(s.replace('<svg class=""', '<svg xmlns="http://www.w3.org/2000/svg"')).toString('base64');

// How surprising an answer looks for its tier: plain words in a rare tier, or many fancy words in a common tier.
const words = n => n.split(/\s+/).length, fancy = n => n.length + 4 * (words(n) - 1);
const surprise = (n, t) => t >= 4 ? 40 - fancy(n) : t <= 2 ? fancy(n) : 10;
const why = (n, t) => t === 5 ? (fancy(n) <= 14 ? "Sounds obvious, but it's a deep cut." : 'A deep cut: the rarest tier on the list.')
  : t === 4 ? (fancy(n) <= 14 ? 'Simple to say, but a rare angle.' : 'A rare, specialist answer.')
  : t === 3 ? 'A step beyond the textbook.'
  : t === 2 ? (fancy(n) >= 20 ? "Sounds clever, but it's a standard answer here." : 'A solid, standard answer.')
  : (fancy(n) >= 16 ? "Sounds fancy, but it's the obvious one here." : 'The textbook answer.');

function pick(d, skip) {
  const P = d.prompts.map((p, i) => ({ i, skip: skip.has(p.id), best: Object.fromEntries(p.tiers.map(x => { const c = x.names.map(n => ({ n, s: surprise(n, x.t) })).sort((a, b) => b.s - a.s || a.n.localeCompare(b.n))[0]; return [x.t, c]; })) }));
  // every way to give tiers 1-5 five different prompts; keep the most surprising set
  let best = null; const rec = (t, used, sum, map) => { if (t > 5) { if (!best || sum > best.sum) best = { sum, map: [...map] }; return; }
    for (const p of P) if (!p.skip && !used.has(p.i) && p.best[t]) { used.add(p.i); map.push([p.i, t]); rec(t + 1, used, sum + p.best[t].s, map); map.pop(); used.delete(p.i); } };
  rec(1, new Set(), 0, []);
  if (!best) throw new Error('this Daily cannot cover all five tiers from different prompts that stay out of the Dailies in the guard window (--days)');
  const used = new Set(best.map.map(x => x[0])), sixth = P.filter(p => !p.skip && !used.has(p.i)).flatMap(p => Object.entries(p.best).map(([t, c]) => ({ i: p.i, t: +t, s: c.s + (+t === 5 || +t === 1 ? 5 : 0) }))).sort((a, b) => b.s - a.s)[0];
  const all = best.map.concat(sixth ? [[sixth.i, sixth.t]] : []).sort((a, b) => a[0] - b[0]);
  // order: prompt order, but never two of the same tier in a row where it can be avoided
  return all.map(([i, t]) => ({ i, t, q: d.prompts[i].q, name: P[i].best[t].n }));
}

const GCSS = `.qsmall{font-size:32px;line-height:1.35;color:#9aa5b1;margin-top:20px}
.ans{color:#f3ecd9;line-height:1.15;margin-top:auto;margin-bottom:auto;text-align:center}
.cta{padding:22px 24px;font-size:38px;line-height:1.3;color:#ffd84a;text-align:center}
.pts{display:flex;justify-content:space-between;margin-top:26px;gap:8px}.pts span{flex:1;text-align:center;padding:14px 0;font-size:34px;border:2px solid #2a333f;background:#10141a}
.art{flex:1;min-height:288px;margin-top:20px;display:flex;align-items:center;justify-content:center}.art img{image-rendering:pixelated;display:block}
.tname{text-align:center;font-size:64px;line-height:1.15;margin-top:18px}.tpts{text-align:center;font-size:48px;margin-top:8px}
.whyl{text-align:center;font-size:36px;line-height:1.35;color:#f3ecd9;margin-top:22px}
.icons{display:flex;justify-content:space-between;margin-top:40px}.icons div{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:36px}
.icons img{width:120px;height:120px;image-rendering:pixelated}
`;

(async () => {
  // Spoiler guard (--post YYYY-MM-DD: the posting day, default today): no answer from a prompt back in a Daily within 7 days of posting (only single answers are shown).
  const d = await daily(DATE), pl = await played(POST || today), LK = await lookCtx('guess'); await H.closeAll();
  const skip = new Set(pl.list.filter(x => x.next && (Date.parse(x.next) - Date.parse(POST || today)) / 864e5 <= DAYS).map(x => x.id));
  if (MIX) d.prompts = pl.list.filter(x => x.last < today);
  const L = MIX ? 'DAILIES' : `#${d.no}`;
  const sel = pick(d, skip), N = sel.length, tier = t => d.tiers[t - 1];
  const ctx = { fontUrl: T.font(), css: GCSS, candles: T.houseCandles(d.candles), tape: d.tape, ...LK };
  const S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body));
  const points = `<div class="pts px">${d.tiers.map(t => `<span style="color:${t.hex}">${t.p}</span>`).join('')}</div>`;
  sel.forEach((a, k) => { const n = `${k + 1}/${N}`, t = tier(a.t);
    // the first guess is the cover: the answer itself, huge, is the hook
    if (k === 0) pg(`GIFFEN ${L} ▶ GUESS THE TIER`, 'GUESS THE TIER', `<p class="px acc" style="font-size:64px;line-height:1.1;text-align:center">10 points or 100?</p><p class="qsmall" style="text-align:center">${E(a.q)}</p>
      <h1 class="ans px fit" data-max="170" data-lines="3">${E(a.name)}</h1>${points}<div class="panel cta px" style="margin-top:28px">Guess all ${N}: comment before you swipe ▶</div>`);
    else pg(`GIFFEN ${L} ▶ GUESS ${n}`, `GUESS ${n}`, `<p class="kick px">ANSWER ${n}</p><p class="qsmall">${E(a.q)}</p>
      <h1 class="ans px fit" data-max="120" data-lines="4">${E(a.name)}</h1>${points}<div class="panel cta px" style="margin-top:28px">What tier? Comment your guess</div>`);
    pg(`GIFFEN ${L} ▶ REVEAL ${n}`, `REVEAL ${n}`, `<p class="kick px">ANSWER ${n}</p><p class="qsmall">${E(a.q)}</p><p class="px" style="font-size:44px;line-height:1.2;margin-top:16px;color:#f3ecd9">${E(a.name)}</p>
      <div class="art" data-w="12" data-h="12"><img src="${svgUrl(t.svg1)}" alt="${E(t.name)} icon"></div>
      <p class="tname px" style="color:${t.hex}">${E(t.name)}</p><p class="tpts px" style="color:${t.hex}">${t.p} POINTS</p><p class="whyl">${E(why(a.name, a.t))}</p>`); });
  pg('GIFFEN ▶ PLAY TODAY', 'GIFFEN', `<p class="kick px">GIFFEN ${L}</p><h1 class="px fit" data-max="104" data-lines="3">How many did you get right?</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p></div><p class="px amber" style="margin-top:34px;font-size:48px">Search: Giffen game ▶</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  const when = new Date(DATE + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' });
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `Guess the tier: ${N} real answers from ${MIX ? 'past Giffen Dailies' : `Giffen #${d.no} (${when})`}. Textbook or deep cut? Comment 10, 25, 45, 70 or 100 for each before you swipe.\nPlay today's Daily: https://${URL_}\n#economics #alevel #alevels #dailygames #puzzletok #studytok\n`);
  fs.writeFileSync(path.join(OUT, 'pinned.txt'), `Play today's 7 prompts free: ${URL_}. How many tiers did you guess right? 👇\n`);
  fs.writeFileSync(path.join(OUT, 'answers.txt'), sel.map((a, k) => `${k + 1}. ${a.q} | ${a.name} | ${tier(a.t).name} ${tier(a.t).p}`).join('\n') + '\n');
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)}`);
})().catch(e => { console.error(e); process.exit(1); });
