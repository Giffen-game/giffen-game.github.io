#!/usr/bin/env node
// TikTok slides for one Daily: node tools/tiktok-daily.js YYYY-MM-DD
// Loads the real game through the test harness at noon London time on that date, starts that day's Daily
// (in a throwaway browser; no real save is touched), and renders 1080x1920 slides with the real Bourse font
// into tiktok/daily/<date>/ plus caption.txt. Fails loudly (exit 1) if any text leaves the TikTok safe zone.
'use strict';
const T = require('./tiktok-style'), { E } = T;
const fs = require('fs'), path = require('path');
const H = require('../tests/harness'), { daily, played, lookCtx } = require('./tiktok-art');
const ROOT = path.resolve(__dirname, '..');
const DATE = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || isNaN(Date.parse(DATE))) { console.error('usage: node tools/tiktok-daily.js YYYY-MM-DD'); process.exit(2); }
const OUT = path.join(ROOT, 'tiktok', 'daily', DATE);
const URL_ = 'giffen-game.github.io';

const DCSS = `.gh{flex-wrap:wrap}.tierrow{display:flex;align-items:center;gap:22px;padding:calc(var(--f)*.4) 20px;border-bottom:2px solid #2a333f}.tierrow:last-child{border-bottom:0}
.tierrow .nm{font-size:var(--f);flex:1}.tierrow .pt{font-size:var(--f);color:#ffd84a}
.prompt{font-weight:600;letter-spacing:-.02em;line-height:1.3;color:#f3ecd9}
.meta{display:flex;align-items:center;gap:16px;font-size:34px;color:#ffb000;margin-top:30px}
.cta{margin-top:auto;padding:22px 24px;font-size:38px;line-height:1.3;color:#ffd84a}
.grp{margin-top:calc(var(--f)*.7)}
.gh{display:flex;align-items:center;gap:calc(var(--f)*.5);font-size:calc(var(--f)*1.05);line-height:1.2}
.gh svg{width:calc(var(--f)*1.06);height:calc(var(--f)*1.06)}
.gh .adj{color:#ffd84a;font-size:calc(var(--f)*.9)}
.gl{font-size:var(--f);line-height:1.38;color:#f3ecd9;margin-top:calc(var(--f)*.25)}
.gl i{font-style:normal;color:#9aa5b1}
`;
const ST = T; const page = (d, head, alt, body) => ST.page({ fontUrl: d.font, css: DCSS, candles: d.candlesH, tape: d.tape, ...d.lk }, head, alt, body);
const longDate = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
const adjText = (base, adj) => adj === base ? '' : adj === base * 2 ? `x2 today: ${adj}` : `${adj} today`;

function slides(d) {
  const S = [], P = d.prompts.length, ev = d.ev, evName = ev ? ev.name : 'No event';
  // 01 cover: curiosity first. The plainest-sounding 100-point answer of the day, huge, then "what else scored?"
  const fancy = n => n.length + 4 * (n.split(/\s+/).length - 1);
  // its score is what it actually earned that day: the game's own evPts, so every event (windfall cap, recession 150,
  // bull run / opening bell double on one prompt, price floor, QE +10) is applied, prompt by prompt
  const star = d.prompts.flatMap(p => { const x = p.tiers.find(x => x.t === 5); return (x?.names || []).map(n => ({ n, q: p.q, pts: x.adj })); }).sort((a, b) => fancy(a.n) - fancy(b.n) || a.n.localeCompare(b.n))[0];
  const G = d.tiers[4];
  S.push(page(d, `GIFFEN #${d.no}: ${ev ? ev.tape : 'DAILY'}`, `GIFFEN #${d.no}`, star ? `
    <p class="kick px">GIFFEN #${d.no} · YESTERDAY'S ANSWERS</p>
    <p class="prompt" style="font-size:36px;color:#9aa5b1;margin-top:18px">${E(star.q)}</p>
    <h1 class="px fit" data-max="150" data-lines="3" style="line-height:1.05;margin-top:auto;text-align:center;color:#f3ecd9">${E(star.n)}</h1>
    <div style="display:flex;align-items:center;justify-content:center;gap:22px;margin-top:22px">${G.icon}<p class="px" style="font-size:66px;white-space:nowrap;color:${G.hex}">= ${star.pts} POINTS</p></div>
    ${star.pts !== G.p ? `<p class="px muted" style="font-size:34px;text-align:center;margin-top:10px">${E(G.name)} · ${E(ev ? ev.name : '')} (usually ${G.p})</p>` : ''}
    <div class="panel cta px" style="margin-top:auto;text-align:center;font-size:46px">What else scored? The rarest answers to all ${P} prompts ▶</div>
    <p class="px muted" style="font-size:28px;margin-top:16px;text-align:center">${E(new Date(DATE + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London' }))}${ev ? ' · ' + E(ev.name) : ''}</p>` : `
    <p class="kick px">GIFFEN #${d.no} · A-LEVEL ECONOMICS</p>
    <h1 class="px fit" data-max="104" data-lines="3" style="line-height:1.05">Yesterday's <span class="acc">answers</span></h1>
    <p class="px gold" style="font-size:48px;line-height:1.2;margin-top:18px">${E(longDate(DATE))}</p>
    <p class="px acc" style="font-size:44px;margin-top:26px">The rarest answers, all ${P} prompts ▶</p>`));
  d.prompts.forEach((p, i) => {
    const n = `${i + 1}/${P}`;
    S.push(page(d, `GIFFEN #${d.no} ▶ PROMPT ${n}`, `PROMPT ${n}`, `
      <p class="kick px">PROMPT ${n}</p>
      <p class="px amber" style="font-size:40px;line-height:1.25;margin-top:14px">${E(p.topic)}</p>
      <p class="prompt fit" data-max="70" style="font-size:70px;margin-top:40px">${E(p.q)}</p>
      <p class="meta px">${d.clock}${d.lim} SECONDS</p>
      ${p.tag ? `<p class="desc gold" style="margin-top:18px">${E(p.tag)}</p>` : ''}
      <div class="panel cta px">Comment your rarest answer, then swipe ▶</div>`));
    // the answers, at most 6 to a slide so they stay big (TikTok allows 35 photos, so only the rarer tiers fit):
    // the 100s, then the 70s and 45s; the count of the rest points to the game
    const total = p.tiers.reduce((a, x) => a + x.names.length, 0), cut = (ts, max = 6) => { let left = max; return ts.map(t => p.tiers.find(x => x.t === t)).filter(Boolean).map(x => { const names = x.names.slice(0, left); left -= names.length; return { ...x, more: x.names.length - names.length, names }; }).filter(x => x.names.length); };
    const shown = [cut([5]), cut([4, 3])].filter(x => x.length), rest = total - shown.flat().reduce((a, x) => a + x.names.length, 0);
    shown.forEach((part, k) => S.push(page(d, `GIFFEN #${d.no} ▶ ANSWERS ${n}`, `ANSWERS ${n}`, `
      <p class="kick px">ANSWERS ${n} · ${k === 0 && part[0].t === 5 ? 'THE GIFFEN GOODS' : 'THE RARE ONES'}</p>
      <p class="prompt" style="font-size:34px;margin-top:14px">${E(p.q)}</p>
      <div class="list" data-max="60" style="margin-top:10px">${part.map(x => { const T = d.tiers[x.t - 1], a = adjText(T.p, x.adj);
        return `<div class="grp"><div class="gh px">${T.iconS}<span style="color:${T.hex}">${E(T.name)}</span><span class="muted">${T.p}</span>${a ? `<span class="adj">${E(a)}</span>` : ''}</div><p class="gl">${x.names.map(E).join('<br>')}${x.more ? `<br><i>+ ${x.more} more</i>` : ''}</p></div>`; }).join('')}</div>
      <p class="px amber" style="margin-top:auto;font-size:36px">${k + 1 < shown.length ? 'Rarer ones next ▶' : `+ ${rest} more right answers in the game ▶`}</p>`)));
  });
  S.push(page(d, `GIFFEN ▶ PLAY TODAY'S DAILY`, 'GIFFEN', `
    <p class="kick px">GIFFEN #${d.no} · ${E(evName.toUpperCase())}</p>
    <h1 class="px fit" data-max="104" data-lines="2">How many did you get?</h1>
    <div class="panel" style="margin-top:46px;padding:30px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">A new set of ${P} prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:40px;font-size:44px;line-height:1.35">Search: Giffen game · follow for tomorrow&apos;s answers</p>`));
  return S;
}

(async () => {
  const d = await daily(DATE);
  // house style: the 3-candle logo with the right-hand candle amber (the game draws it green)
  d.candlesH = T.houseCandles(d.candles); d.clock = d.clock.replace('<svg class=""', '<svg'); d.font = T.font(); d.lk = await lookCtx('daily');
  // These slides reveal every answer. Warn (not refuse: the game shows them after playing too) when a prompt returns within 30 days.
  { const nx = new Date(Date.parse(DATE + 'T12:00:00Z') + 864e5).toISOString().slice(0, 10), pl = await played(nx);
    for (const p of d.prompts) { const x = pl.list.find(x => x.id === p.id); if (x && x.next && (Date.parse(x.next) - Date.parse(nx)) / 864e5 <= 30) console.error(`warning: "${p.q}" returns in the ${x.next} Daily`); } }
  const list = slides(d);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(list, OUT); await H.closeAll();
  const ev = d.ev, hook = ev ? `Giffen #${d.no} was a ${ev.name} day: ${ev.rule.replace(/\.$/, '').replace(/\. /g, ', ').replace(/^./, c => c.toLowerCase())}.` : `Giffen #${d.no}.`;
  const caption = `${hook} Here are the rarest answers to all ${d.prompts.length} prompts. Did you get any Giffen goods? 👀\nPlay today's Daily: https://${URL_}\n#economics #alevel #alevels #dailygames #puzzletok #studytok\n`;
  fs.writeFileSync(path.join(OUT, 'caption.txt'), caption);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${list.length} slides + caption.txt in ${path.relative(ROOT, OUT)} (Giffen #${d.no}, ${ev ? ev.name : 'no event'}, bank ${d.rev})`);
})().catch(e => { console.error(e); process.exit(1); });
