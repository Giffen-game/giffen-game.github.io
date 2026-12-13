#!/usr/bin/env node
// "Giffen Wrapped" for one week: node tools/tiktok-wrapped.js <stats.json> [out dir]
// stats.json holds REAL numbers copied from the stats page (stats.html), nothing else:
//   { "monday": "2026-12-07", "completions": { "2026-12-07": 0, ... }, "visits": 0, "views": 0 }   (visits/views optional)
// Everything else comes from the game: that week's market events and the size of its 7 Dailies' answer lists.
// Refuses to render if a number is missing or not a whole number: Wrapped never shows an invented stat.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily, events } = require('./tiktok-art'), H = require('../tests/harness');
const [FILE, OUTARG] = process.argv.slice(2), URL_ = 'giffen-game.github.io';
if (!FILE || !fs.existsSync(FILE)) { console.error('usage: node tools/tiktok-wrapped.js <stats.json> [out dir]'); process.exit(2); }
const st = JSON.parse(fs.readFileSync(FILE, 'utf8')), int = v => Number.isInteger(v) && v >= 0;
const MON = st.monday, comp = st.completions || {}, keys = Object.keys(comp).sort();
if (!/^\d{4}-\d{2}-\d{2}$/.test(MON || '') || new Date(MON + 'T12:00:00Z').getUTCDay() !== 1) { console.error('"monday" must be the Monday of the week'); process.exit(2); }
const DATES = [...Array(7)].map((_, i) => new Date(Date.parse(MON + 'T12:00:00Z') + i * 864e5).toISOString().slice(0, 10));
if (!keys.length || keys.some(k => !DATES.includes(k) || !int(comp[k]))) { console.error('"completions" needs a whole number for each day of that week you have (from the stats page)'); process.exit(2); }
for (const f of ['visits', 'views']) if (st[f] !== undefined && st[f] !== null && !int(st[f])) { console.error(`"${f}" must be a whole number or left out`); process.exit(2); }
const OUT = path.resolve(OUTARG || path.join(T.ROOT, 'tiktok', 'wrapped', MON));
const fmt = (k, o) => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', Object.assign({ timeZone: 'UTC' }, o)), n = v => v.toLocaleString('en-GB');
const span = `${fmt(DATES[0], { day: 'numeric' })}–${fmt(DATES[6], { day: 'numeric', month: 'short' })}`;
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
const WCSS = `.big{font-size:180px;line-height:1;color:#ffd84a}.lab{font-size:48px;line-height:1.25;color:#f3ecd9;margin-top:22px}
.ev{display:flex;justify-content:space-between;gap:20px;padding:calc(var(--f)*.45) 20px;border-bottom:2px solid #2a333f;font-size:var(--f)}.ev:last-child{border-bottom:0}.ev b{font-weight:normal;color:#ffd84a}`;
(async () => {
  const played = DATES.filter(k => k <= today), W = await events(DATES), ds = [];
  for (const k of played) ds.push(await daily(k)); await H.closeAll();
  const d = ds[0], total = keys.reduce((a, k) => a + comp[k], 0), best = keys.reduce((a, k) => comp[k] > comp[a] ? k : a, keys[0]);
  const bestEv = W.days.find(x => x.date === best), answers = ds.reduce((a, x) => a + x.prompts.reduce((b, p) => b + p.tiers.reduce((c, t) => c + t.names.length, 0), 0), 0);
  const hundreds = ds.reduce((a, x) => a + x.prompts.reduce((b, p) => b + ((p.tiers.find(t => t.t === 5) || { names: [] }).names.length), 0), 0);
  const ctx = { fontUrl: T.font(), css: WCSS, candles: T.houseCandles(d.candles), tape: d.tape }, S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body));
  const dayRange = keys.length === 7 ? 'this week' : `${fmt(keys[0], { weekday: 'short' })}–${fmt(keys[keys.length - 1], { weekday: 'short' })}`;
  pg('GIFFEN WRAPPED ▶ ' + span.toUpperCase(), 'GIFFEN WRAPPED', `<p class="kick px">WEEK OF ${E(span.toUpperCase())}</p><h1 class="px fit" data-max="140" data-lines="2">Giffen Wrapped</h1>
    <p class="desc" style="margin-top:30px;font-size:44px">One week of A-level economics, in numbers.</p>
    <div class="panel px" style="margin-top:auto;padding:24px 26px;font-size:40px;line-height:1.3;color:#ffd84a;text-align:center">Were you one of them? ▶</div>`);
  pg('WRAPPED ▶ DAILIES', 'DAILIES', `<p class="kick px">${E(dayRange.toUpperCase())}</p><p class="big px" style="margin-top:auto">${n(total)}</p><p class="lab px">Dailies finished</p>
    <p class="desc gold" style="margin-top:30px;font-size:40px;margin-bottom:auto">Busiest day: ${E(fmt(best, { weekday: 'long' }))}${bestEv ? ` (${E(bestEv.name)})` : ''}, ${n(comp[best])} finished.</p>`);
  if (int(st.visits)) pg('WRAPPED ▶ VISITS', 'VISITS', `<p class="kick px">${E(span.toUpperCase())}</p><p class="big px" style="margin-top:auto">${n(st.visits)}</p><p class="lab px">visits to the game</p>
    ${int(st.views) ? `<p class="desc gold" style="margin-top:30px;font-size:40px">${n(st.views)} page views.</p>` : ''}<div style="margin-bottom:auto"></div>`);
  pg('WRAPPED ▶ MARKET EVENTS', 'EVENTS', `<p class="kick px">THE WEEK'S MARKET EVENTS</p><div class="panel list" data-max="42" style="margin-top:26px">${W.days.map(x =>
    `<div class="ev px"><span>${E(fmt(x.date, { weekday: 'short' }).toUpperCase())}</span><b>${E(x.name)}</b></div>`).join('')}</div>`);
  pg('WRAPPED ▶ THE LISTS', 'LISTS', `<p class="kick px">${played.length * 7} PROMPTS</p><p class="big px" style="margin-top:auto">${n(answers)}</p><p class="lab px">right answers on the lists</p>
    <p class="desc gold" style="margin-top:30px;font-size:40px;margin-bottom:auto">${n(hundreds)} of them worth 100 points.</p>`);
  pg('GIFFEN ▶ NEW PROMPTS DAILY', 'GIFFEN', `<p class="kick px">YOUR WRAPPED</p><h1 class="px fit" data-max="96" data-lines="4">Comment your best answer of the week.</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">7 new prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:34px;font-size:46px">Link in bio ▶</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `Giffen Wrapped, ${span}: ${n(total)} Dailies finished ${dayRange}. Comment your best answer of the week 👇\nPlay free: https://${URL_}\n#economics #alevel #aleveleconomics #spotifywrapped #wrapped #december\n`);
  fs.writeFileSync(path.join(OUT, 'pinned.txt'), `Best answer of the week in the comments gets a shoutout 👀 Play free: ${URL_} (link in bio)\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${OUT}`);
})().catch(e => { console.error(e); process.exit(1); });
