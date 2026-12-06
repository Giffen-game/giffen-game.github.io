#!/usr/bin/env node
// One prompt, five slides, built for comments and watch-through: node tools/tiktok-prompt.js YYYY-MM-DD [1-7]
// -> tiktok/prompt/<date>-<n>/01.png..05.png + caption.txt. Only already-played Dailies (no spoilers).
// Why: the 16-slide Daily posts lose most viewers in the first few seconds (3.7-6.7 s average watch, ~1% finish, 0 comments),
// so this format opens on the question itself, keeps the best (100-point) answers for the end, and asks for comments.
// Without a prompt number it picks the prompt with the fewest answers (largest text) that has 100-point answers.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily } = require('./tiktok-art'), H = require('../tests/harness');
const [DATE, NARG] = process.argv.slice(2), URL_ = 'giffen-game.github.io';
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || isNaN(Date.parse(DATE)) || (NARG && !/^[1-9]$/.test(NARG))) { console.error('usage: node tools/tiktok-prompt.js YYYY-MM-DD [prompt 1-7]'); process.exit(2); }
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
if (DATE >= today) { console.error(`refusing ${DATE}: only Dailies before today (${today}, London) are already played`); process.exit(2); }

const PCSS = `.q{font-weight:600;letter-spacing:-.02em;line-height:1.22;color:#f3ecd9}
.cta{padding:24px 26px;font-size:40px;line-height:1.3;color:#ffd84a;text-align:center}
.grp{margin-top:calc(var(--f)*.8)}.grp:first-child{margin-top:0}
.gh{display:flex;align-items:center;gap:calc(var(--f)*.5);font-size:calc(var(--f)*.9);line-height:1.2}
.gh svg{width:calc(var(--f)*1.06);height:calc(var(--f)*1.06)}
.gl{font-size:var(--f);line-height:1.35;color:#f3ecd9;margin-top:calc(var(--f)*.3)}.gl i{font-style:normal;color:#9aa5b1}
.qs{font-size:34px;line-height:1.3;color:#9aa5b1;margin-top:16px}
`;

(async () => {
  const d = await daily(DATE); await H.closeAll();
  const P = d.prompts, top = p => (p.tiers.find(x => x.t === 5) || { names: [] }).names.length;
  const all = p => p.tiers.reduce((a, x) => a + x.names.length, 0);
  const n = NARG ? +NARG : P.map((p, i) => ({ i, l: p.q.length, g: top(p), a: all(p) })).filter(x => x.g).sort((a, b) => a.a - b.a || a.l - b.l)[0].i + 1;
  if (n > P.length) { console.error(`Giffen #${d.no} has ${P.length} prompts`); process.exit(2); }
  const p = P[n - 1], OUT = path.join(T.ROOT, 'tiktok', 'prompt', `${DATE}-${n}`);
  const ctx = { fontUrl: T.font(), css: PCSS, candles: T.houseCandles(d.candles), tape: d.tape };
  const S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body));
  const groups = (ts, head = true) => p.tiers.filter(x => ts.includes(x.t)).sort((a, b) => a.t - b.t).map(x => { const t = d.tiers[x.t - 1];
    return `<div class="grp">${head ? `<div class="gh px">${t.iconS}<span style="color:${t.hex}">${E(t.name)}</span><span class="muted">${t.p} PTS</span></div>` : ''}<p class="gl">${x.names.map(E).join(x.names.length > 6 ? '<i> · </i>' : '<br>')}</p></div>`; }).join('');
  const count = ts => p.tiers.filter(x => ts.includes(x.t)).reduce((a, x) => a + x.names.length, 0);
  const g = d.tiers[4];
  // 01: the question is the hook and the thumbnail
  pg('A-LEVEL ECONOMICS ▶ CAN YOU SCORE 100?', 'CAN YOU SCORE 100?', `<p class="kick px">A-LEVEL ECONOMICS</p>
    <h1 class="q fit" data-max="104" data-lines="5" style="margin-top:20px">${E(p.q)}</h1>
    <p class="px gold" style="font-size:46px;line-height:1.3;margin-top:34px">The rarer your right answer, the more it scores.</p>
    <div class="panel cta px" style="margin-top:auto">Comment your answer before you swipe</div>`);
  // 02: the obvious answers
  pg('THE OBVIOUS ANSWERS ▶ 10-25 PTS', 'OBVIOUS', `<p class="kick px">THE OBVIOUS ONES · ${count([1, 2])}</p><p class="qs">${E(p.q)}</p>
    <div class="list" data-max="46" style="margin-top:30px">${groups([1, 2])}</div><p class="px amber" style="margin-top:auto;font-size:40px">Keep swiping ▶</p>`);
  // 03: the good answers
  pg('THE GOOD ANSWERS ▶ 45-70 PTS', 'GOOD', `<p class="kick px">THE RARER ONES · ${count([3, 4])}</p><p class="qs">${E(p.q)}</p>
    <div class="list" data-max="46" style="margin-top:30px">${groups([3, 4])}</div><p class="px amber" style="margin-top:auto;font-size:40px">Now the 100s ▶</p>`);
  // 04: the payoff
  pg('THE GIFFEN ANSWERS ▶ 100 PTS', 'GIFFEN', `<p class="kick px">THE DEEPEST CUTS · ${count([5])}</p><p class="qs">${E(p.q)}</p>
    <div style="display:flex;align-items:center;gap:24px;margin-top:30px">${g.icon}<p class="px" style="font-size:64px;line-height:1.1;color:${g.hex}">${E(g.name)}<br><span class="muted" style="font-size:44px">${g.p} POINTS</span></p></div>
    <div class="list" data-max="72" style="margin-top:26px">${groups([5], false)}</div>`);
  // 05: the comment loop
  pg('GIFFEN ▶ NEW PROMPTS DAILY', 'GIFFEN', `<p class="kick px">GOT ONE WE MISSED?</p><h1 class="px fit" data-max="96" data-lines="4">Comment it. I'll reply with its tier.</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">7 new prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:34px;font-size:46px">Link in bio ▶</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `${p.q} Comment your answer before you swipe: I'll reply with its tier 👇 (Giffen #${d.no}, prompt ${n})\nPlay 7 new prompts every day: https://${URL_}\n#economics #alevel #alevels #alevelEconomics #dailygames #puzzletok #studytok\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)} ("${p.q}")`);
})().catch(e => { console.error(e); process.exit(1); });
