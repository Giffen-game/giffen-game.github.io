#!/usr/bin/env node
// One prompt, five slides, built for comments, shares and watch-through.
//   node tools/tiktok-prompt.js YYYY-MM-DD [1-7] [options]   a prompt from that (already-played) Daily
//   node tools/tiktok-prompt.js --id N [options]              any already-played prompt by id (topic of the week, mocks)
// Options: --teacher (lesson starter), --series "MOCK REVISION" (label on slide 1 and the caption), --shoutout "@name" (yesterday's
// first 100-pointer from the comments), --played N (the real number of players who finished that Daily, from the stats page).
// -> tiktok/prompt/<date>-<n> or id-<N> (+ -teacher)/01.png..05.png + caption.txt + pinned.txt.
// Real numbers only: slide 1 states counts from the answer list; the game keeps no per-answer player counts.
// --post YYYY-MM-DD: the day it will be posted (default today); the spoiler guard counts from then.
// Spoiler guard: refuses a prompt that comes back in a Daily within 30 days (the frozen December schedule repeats some soon).
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily, played, lookCtx } = require('./tiktok-art'), H = require('../tests/harness');
const argv = process.argv.slice(2), opt = (f, v) => { const i = argv.indexOf(f); if (i < 0) return null; const r = v ? argv[i + 1] : true; argv.splice(i, v ? 2 : 1); if (v && (r === undefined || r.startsWith('--'))) { console.error(f + ' needs a value'); process.exit(2); } return r; };
const TEACH = !!opt('--teacher'), PLAYED = opt('--played', 1), SERIES = opt('--series', 1), SHOUT = opt('--shoutout', 1), ID = opt('--id', 1), POST = opt('--post', 1), EARLY = !!opt('--early');
const [DATE, NARG] = argv, URL_ = 'giffen-game.github.io', WINDOW = 30;
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
if (POST !== null && (!/^\d{4}-\d{2}-\d{2}$/.test(POST) || POST < today)) { console.error('--post needs a date from today on'); process.exit(2); }
const BASE = POST || today;
// --early: make it before the Daily has closed, for scheduling ahead (needs --post); keep the output out of git until it's posted
if (EARLY && !(POST && DATE && DATE < POST)) { console.error('--early needs a date and --post with a later posting day'); process.exit(2); }
if (DATE && !EARLY && (DATE > today || DATE >= BASE)) { console.error(`refusing ${DATE}: the Daily must be played before posting (today ${today}, posting ${BASE})`); process.exit(2); }
const usage = () => { console.error('usage: node tools/tiktok-prompt.js YYYY-MM-DD [1-7] | --id N  [--teacher] [--series TEXT] [--shoutout NAME] [--played N]'); process.exit(2); };
if (PLAYED !== null && !/^\d+$/.test(PLAYED)) { console.error('--played needs a whole number (Daily completions from the stats page)'); process.exit(2); }
if (ID !== null ? !/^\d+$/.test(ID) || DATE : !/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || isNaN(Date.parse(DATE)) || (NARG && !/^[1-9]$/.test(NARG))) usage();
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
// Send-to-a-friend lines (shares weigh heavily); one per post, chosen by the prompt so reruns are stable.
const SHARE = ["Send this to the person in your econ class who always says 'it depends'.", 'Send this to your econ study group and compare scores.',
  "Send this to whoever's revising with you tonight.", 'Send this to the friend who thinks they know every answer.'];

const PCSS = `.q{font-weight:600;letter-spacing:-.02em;line-height:1.22;color:#f3ecd9}
.cta{padding:24px 26px;font-size:40px;line-height:1.3;color:#ffd84a;text-align:center}
.grp{margin-top:calc(var(--f)*.8)}.grp:first-child{margin-top:0}
.gh{display:flex;align-items:center;gap:calc(var(--f)*.5);font-size:calc(var(--f)*.9);line-height:1.2}
.gh svg{width:calc(var(--f)*1.06);height:calc(var(--f)*1.06)}
.gl{font-size:var(--f);line-height:1.35;color:#f3ecd9;margin-top:calc(var(--f)*.3)}.gl i{font-style:normal;color:#9aa5b1}
.qs{font-size:34px;line-height:1.3;color:#9aa5b1;margin-top:16px}
`;

(async () => {
  const yday = new Date(Date.parse(today + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
  const pl = await played(BASE), d = await daily(DATE || yday), LK = await lookCtx('prompt'); await H.closeAll();
  const top = p => (p.tiers.find(x => x.t === 5) || { names: [] }).names.length, all = p => p.tiers.reduce((a, x) => a + x.names.length, 0);
  const soon = id => { const x = pl.list.find(x => x.id === id); return x && x.next && days(BASE, x.next) <= WINDOW ? x.next : null; };
  let p, n, label;
  if (ID !== null) { p = pl.list.find(x => x.id === +ID && x.last <= today); if (!p) { console.error(`prompt ${ID} hasn't been played in a Daily yet (spoiler), or is retired`); process.exit(2); } label = null; }
  else {
    const P = d.prompts;
    n = NARG ? +NARG : (P.map((p, i) => ({ i, l: p.q.length, g: top(p), a: all(p), s: soon(p.id) })).filter(x => x.g && !x.s).sort((a, b) => a.a - b.a || a.l - b.l)[0] || { i: -1 }).i + 1;
    if (!n) { console.error(`every prompt of Giffen #${d.no} with 100-point answers returns in a Daily within ${WINDOW} days; pick another date`); process.exit(2); }
    if (n > P.length) { console.error(`Giffen #${d.no} has ${P.length} prompts`); process.exit(2); }
    p = P[n - 1]; label = `Giffen #${d.no}, prompt ${n}`;
  }
  const back = soon(p.id); if (back) { console.error(`refusing: "${p.q}" is in the ${back} Daily (within ${WINDOW} days of ${BASE}), so posting its answers would spoil it`); process.exit(2); }
  const OUT = path.join(T.ROOT, 'tiktok', 'prompt', (ID !== null ? `id-${ID}` : `${DATE}-${n}`) + (TEACH ? '-teacher' : ''));
  const ctx = { fontUrl: T.font(), css: PCSS, candles: T.houseCandles(d.candles), tape: d.tape, ...LK };
  const S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body));
  // answers in slides of at most 6, so the type stays big
  const parts = ts => T.chunkTiers(p.tiers.filter(x => ts.includes(x.t)).sort((a, b) => a.t - b.t));
  const groups = (gs, head = true) => gs.map(x => { const t = d.tiers[x.t - 1];
    return `<div class="grp">${head ? `<div class="gh px">${t.iconS}<span style="color:${t.hex}">${E(t.name)}</span><span class="muted">${t.p} PTS</span></div>` : ''}<p class="gl">${x.names.map(E).join('<br>')}</p></div>`; }).join('');
  const of = (k, n) => n > 1 ? ` · ${k + 1}/${n}` : '';
  const count = ts => p.tiers.filter(x => ts.includes(x.t)).reduce((a, x) => a + x.names.length, 0);
  const g = d.tiers[4], tot = count([1, 2, 3, 4, 5]), hundred = count([5]), share = SHARE[p.id % SHARE.length];
  const stat = `${hundred * 4 <= tot ? 'Only ' : ''}${hundred} of ${tot} right answers score 100.` + (PLAYED ? ` ${Number(PLAYED).toLocaleString('en-GB')} players tried it.` : '');
  const kick = SERIES ? SERIES.toUpperCase() : TEACH ? 'LESSON STARTER' : 'A-LEVEL ECONOMICS';
  // 01: the question is the hook and the thumbnail
  pg(`${kick} ▶ CAN YOU SCORE 100?`, kick, `<p class="kick px">${E(kick)}</p>
    <h1 class="q fit" data-max="104" data-lines="5" style="margin-top:20px">${E(p.q)}</h1>
    <p class="px gold" style="font-size:46px;line-height:1.3;margin-top:34px">${E(stat)}</p>
    ${SHOUT ? `<p class="desc" style="margin-top:22px;font-size:36px">Yesterday's first 100-pointer in the comments: <span class="amber">${E(SHOUT)}</span></p>` : ''}
    <div class="panel cta px" style="margin-top:auto">${TEACH ? 'Class: 2 minutes, write down the rarest answer you can' : 'Comment your answer before you swipe'}</div>`);
  parts([1, 2]).forEach((gs, k, A) => pg('THE OBVIOUS ANSWERS ▶ 10-25 PTS', 'OBVIOUS', `<p class="kick px">THE OBVIOUS ONES · ${count([1, 2])}${of(k, A.length)}</p><p class="qs">${E(p.q)}</p>
    <div class="list" data-max="60" style="margin-top:30px">${groups(gs)}</div><p class="px amber" style="margin-top:auto;font-size:40px">Keep swiping ▶</p>`));
  parts([3, 4]).forEach((gs, k, A) => pg('THE GOOD ANSWERS ▶ 45-70 PTS', 'GOOD', `<p class="kick px">THE RARER ONES · ${count([3, 4])}${of(k, A.length)}</p><p class="qs">${E(p.q)}</p>
    <div class="list" data-max="60" style="margin-top:30px">${groups(gs)}</div><p class="px amber" style="margin-top:auto;font-size:40px">${k + 1 < A.length ? 'Keep swiping ▶' : 'Now the 100s ▶'}</p>`));
  parts([5]).forEach((gs, k, A) => pg('THE GIFFEN ANSWERS ▶ 100 PTS', 'GIFFEN', `<p class="kick px">THE DEEPEST CUTS · ${hundred}${of(k, A.length)}</p><p class="qs">${E(p.q)}</p>
    <div style="display:flex;align-items:center;gap:24px;margin-top:30px">${g.icon}<p class="px" style="font-size:64px;line-height:1.1;color:${g.hex}">${E(g.name)}<br><span class="muted" style="font-size:44px">${g.p} POINTS</span></p></div>
    <div class="list" data-max="72" style="margin-top:26px">${groups(gs, false)}</div>`));
  pg('GIFFEN ▶ NEW PROMPTS DAILY', 'GIFFEN', TEACH ? `<p class="kick px">FOR TEACHERS</p><h1 class="px fit" data-max="96" data-lines="4">Free, no sign-up, a new set every day.</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">Put a prompt on the board, give the class two minutes, then score the answers by rarity.</p></div>
    <p class="px amber" style="margin-top:34px;font-size:46px">Share with your department ▶</p>` : `<p class="kick px">GOT ONE WE MISSED?</p><h1 class="px fit" data-max="96" data-lines="4">Comment it. I'll reply with its tier.</h1>
    <p class="desc" style="margin-top:30px;font-size:38px;color:#ffd84a">${E(share)}</p>
    <div class="panel" style="margin-top:34px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">7 new prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:30px;font-size:46px">Search: Giffen game ▶</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  const tags = '#economics #alevel #alevels #aleveleconomics #dailygames #puzzletok #studytok' + (TEACH ? ' #teachersoftiktok #economicsteacher' : '') + (SERIES && /mock/i.test(SERIES) ? ' #mocks #revision' : '');
  fs.writeFileSync(path.join(OUT, 'caption.txt'), (SERIES ? SERIES + ': ' : '') + (TEACH
    ? `Lesson starter: ${p.q} Two minutes, rarest right answer wins. ${stat} Free daily prompts for A-level economics, no sign-up.`
    : `${p.q} ${stat} Comment your answer before you swipe: I'll reply with its tier 👇 ${share}`) + (label ? ` (${label})` : '') + `\nPlay 7 new prompts every day: https://${URL_}\n${tags}\n`);
  fs.writeFileSync(path.join(OUT, 'pinned.txt'), TEACH
    ? `Free, no sign-up: ${URL_} · a new set of 7 A-level prompts every day. Teachers: tell me which topics you want covered 👇\n`
    : `First 100-pointer in the comments gets a shoutout on tomorrow's post 👀 Play today's 7 prompts free: ${URL_}\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)} ("${p.q}")`);
})().catch(e => { console.error(e); process.exit(1); });
