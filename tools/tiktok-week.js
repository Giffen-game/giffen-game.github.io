#!/usr/bin/env node
// "This week's market events" slideshow from the real event schedule: node tools/tiktok-week.js YYYY-MM-DD (a Monday)
// -> tiktok/week/<monday>/01.png..04.png + caption.txt. Same style and safe zone as the other renderers.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { art, events, SKY_SCALE, lookCtx } = require('./tiktok-art'), H = require('../tests/harness');
const MON = process.argv[2], URL_ = 'giffen-game.github.io';
if (!/^\d{4}-\d{2}-\d{2}$/.test(MON || '') || isNaN(Date.parse(MON))) { console.error('usage: node tools/tiktok-week.js YYYY-MM-DD (a Monday)'); process.exit(2); }
const d0 = new Date(MON + 'T12:00:00Z');
if (d0.getUTCDay() !== 1) { console.error(`${MON} is not a Monday`); process.exit(2); }
const DATES = [...Array(7)].map((_, i) => new Date(d0.getTime() + i * 864e5).toISOString().slice(0, 10));
const OUT = path.join(T.ROOT, 'tiktok', 'week', MON);
const fmt = (k, o) => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', Object.assign({ timeZone: 'UTC' }, o));
const span = (() => { const a = fmt(DATES[0], { day: 'numeric', month: 'short' }), b = fmt(DATES[6], { day: 'numeric', month: 'short' });
  return a.split(' ')[1] === b.split(' ')[1] ? `${a.split(' ')[0]}–${b}` : `${a} – ${b}`; })();
// the days with the biggest swings, and one tip each (from the game's own rules)
const TIPS = { recession: 'Free goods pay 0 and Giffen goods pay 150: skip the obvious answers.',
  bull: 'Save your best answer for the last prompt: it pays double.',
  bell: 'Start strong: prompt 1 pays double.',
  windfall: 'Nothing pays over 70, so a solid Veblen answer is enough.' };
const WCSS = `.cal,.watch{display:flex;flex-direction:column;gap:calc(var(--f)*.35);margin-top:22px;font-size:var(--f)}
.row{display:flex;gap:calc(var(--f)*.6);padding:calc(var(--f)*.35) 20px;border:2px solid #2a333f;background:#10141a;align-items:flex-start}
.row .dd{flex:0 0 auto;width:5.2em;color:#9aa5b1;line-height:1.2;white-space:nowrap}.row .dd b{display:block;color:#f3ecd9;font-weight:normal}
.row .ev{flex:1;min-width:0}.row .en{color:#ffd84a;line-height:1.2}.row .er{color:#9aa5b1;line-height:1.3;margin-top:4px;font-size:.8em}
.watch{gap:calc(var(--f)*.5)}.watch .er{color:#f3ecd9;font-size:.85em}
`;
(async () => {
  const W = await events(DATES), A = await art(), LK = await lookCtx('week'); await H.closeAll();
  for (const x of W.days) if (!x.name || !x.rule) throw new Error('missing event for ' + x.date);
  const ctx = { fontUrl: T.font(), css: WCSS, candles: T.houseCandles(W.candles), tape: W.tape, ...LK };
  const S = [], pg = (head, alt, body, under) => S.push(T.page(ctx, head, alt, body, under));
  const day = x => fmt(x.date, { weekday: 'short' }).toUpperCase(), dm = x => fmt(x.date, { day: 'numeric', month: 'short' });
  pg(`GIFFEN ▶ WEEK OF ${span.toUpperCase()}`, 'THIS WEEK', `<p class="kick px">GIFFEN #${W.days[0].no}–#${W.days[6].no}</p>
    <h1 class="px fit" data-max="120" data-lines="3">This week in Giffen</h1><p class="px gold" style="font-size:64px;margin-top:30px">${E(span)}</p>
    <p class="desc" style="margin-top:30px;font-size:40px">A new market event every day. Here's what's coming.</p>`);
  pg(`GIFFEN ▶ ${span.toUpperCase()}`, 'CALENDAR', `<p class="kick px">THE WEEK AHEAD</p><div class="cal list" data-max="40">${W.days.map(x =>
    `<div class="row"><div class="dd px">${day(x)}<b>${E(dm(x))}</b></div><div class="ev"><div class="en px">${E(x.name)}</div><div class="er">${E(x.rule)}</div></div></div>`).join('')}</div>`);
  const big = W.days.filter(x => TIPS[x.id]);
  pg(`GIFFEN ▶ DAYS TO WATCH`, 'DAYS TO WATCH', `<p class="kick px">${E(span.toUpperCase())}</p><h1 class="px fit" data-max="80" data-lines="2">Days to watch</h1>` + (big.length
    ? `<div class="watch list" data-max="44">${big.map(x => `<div class="row"><div class="dd px">${day(x)}<b>${E(dm(x))}</b></div><div class="ev"><div class="en px">${E(x.name)}</div><div class="er">${E(TIPS[x.id])}</div></div></div>`).join('')}</div>`
    : `<p class="desc" style="margin-top:30px;font-size:40px">No big swings this week: every day plays close to normal.</p>`));
  const sky = `<div class="skyline" data-scale="${SKY_SCALE}" data-rows="${A.scene.H}" data-min="${A.scene.base}"><img src="${A.scene.url}" style="width:${A.scene.W * SKY_SCALE}px;height:${A.scene.H * SKY_SCALE}px"></div>`;
  pg('GIFFEN ▶ NEW DAILY AT MIDNIGHT', 'GIFFEN', `<p class="kick px">EVERY DAY · UK TIME</p><h1 class="px fit" data-max="110" data-lines="3">See you at midnight</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p></div><p class="px amber" style="margin-top:34px;font-size:48px">Search: Giffen game ▶</p>`, sky);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  const names = [...new Set(big.map(x => x.name))];
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `This week in Giffen (${span}): ${names.length ? names.join(', ') + ' and more' : 'a new market event every day'}. Which day are you saving your best answers for?\nPlay the Daily: https://${URL_}\n#economics #alevel #alevels #dailygames #puzzletok #studytok\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)}: ` + W.days.map(x => day(x) + ' ' + x.id).join(', '));
})().catch(e => { console.error(e); process.exit(1); });
