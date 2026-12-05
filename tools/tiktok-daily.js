#!/usr/bin/env node
// TikTok slides for one Daily: node tools/tiktok-daily.js YYYY-MM-DD
// Loads the real game through the test harness at noon London time on that date, starts that day's Daily
// (in a throwaway browser; no real save is touched), and renders 1080x1920 slides with the real Bourse font
// into tiktok/daily/<date>/ plus caption.txt. Fails loudly (exit 1) if any text leaves the TikTok safe zone.
'use strict';
const T = require('./tiktok-style'), { E } = T;
const fs = require('fs'), path = require('path');
const H = require('../tests/harness');
const ROOT = path.resolve(__dirname, '..');
const DATE = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || isNaN(Date.parse(DATE))) { console.error('usage: node tools/tiktok-daily.js YYYY-MM-DD'); process.exit(2); }
const OUT = path.join(ROOT, 'tiktok', 'daily', DATE);
const URL_ = 'giffen-game.github.io';

// One export line, as the harness does, for the game's own sprites and ticker items.
const extra = html => { const m = '\n}\n</script>', at = html.lastIndexOf(m); return html.slice(0, at) + '\n;window.__X={sprite,TAPE,evTag};' + html.slice(at); };

async function gameData() {
  const g = await H.openGame({ time: DATE + 'T12:00:00Z', mutate: extra, reducedMotion: 'reduce' });
  const d = await g.page.evaluate(DATE => {
    const G = __G, X = __X; G.start('daily'); const S = G.S, n = S.list.length;
    if (G.DK !== DATE) throw new Error('game date ' + G.DK + ' is not ' + DATE);
    const ids = G.dailyIds(DATE); if (JSON.stringify(ids) !== JSON.stringify(S.list.map(q => q.id))) throw new Error('daily set mismatch');
    const icon = (t, s) => X.sprite(G.TIERS[t].ic, s);
    return {
      no: G.DAYNO(DATE), rev: S.revision, lim: S.lim,
      ev: S.ev ? { id: S.ev.id, name: S.ev.name, rule: S.ev.rule, tape: S.ev.tape } : null,
      tiers: [1, 2, 3, 4, 5].map(t => ({ t, name: G.TIERS[t].n, p: G.TIERS[t].p, hex: G.TIERS[t].hex, icon: icon(t, 4), iconS: icon(t, 3) })),
      candles: X.sprite('candles', 6), clock: X.sprite('clock', 4), tape: X.TAPE.map(([a, b]) => a + ' ' + b),
      prompts: S.list.map((q, i) => ({
        id: q.id, topic: G.TOPICS[q.topic], q: q.q, tag: X.evTag(S.ev, i, n),
        tiers: [5, 4, 3, 2, 1].map(t => ({ t, adj: G.evPts(S.ev, t, i, n), names: q.ans.filter(a => a.tier === t).map(a => a.name) })).filter(x => x.names.length),
      })),
    };
  }, DATE);
  await g.close();
  return d;
}

const DCSS = `.tierrow{display:flex;align-items:center;gap:22px;padding:calc(var(--f)*.4) 20px;border-bottom:2px solid #2a333f}.tierrow:last-child{border-bottom:0}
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
const ST = T; const page = (d, head, alt, body) => ST.page({ fontUrl: d.font, css: DCSS, candles: d.candlesH, tape: d.tape }, head, alt, body);
const longDate = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
const adjText = (base, adj) => adj === base ? '' : adj === base * 2 ? `x2 today: ${adj}` : `${adj} today`;

function slides(d) {
  const S = [], P = d.prompts.length, ev = d.ev, evName = ev ? ev.name : 'No event';
  // 01 title
  S.push(page(d, `GIFFEN #${d.no}: ${ev ? ev.tape : 'DAILY'}`, `GIFFEN #${d.no}`, `
    <p class="kick px">DAILY A-LEVEL ECONOMICS</p>
    <h1 class="px fit" data-max="84" data-lines="3">Name the answer nobody else thinks of.</h1>
    <p class="desc muted" style="margin-top:24px">${P} prompts, unlimited guesses: the less obvious your right answer, the more it scores.</p>
    <div class="panel scale" data-max="34" style="margin-top:28px;--f:34px">${d.tiers.slice().reverse().map(t => `<div class="tierrow">${t.icon}<span class="nm px" style="color:${t.hex}">${E(t.name)}</span><span class="pt px">${t.p}</span></div>`).join('')}</div>
    <p class="px gold" style="margin-top:auto;font-size:34px;line-height:1.45">Yesterday's answers<br>Giffen #${d.no} · ${E(evName)}<br><span class="amber">${E(longDate(DATE))}</span></p>`));
  d.prompts.forEach((p, i) => {
    const n = `${i + 1}/${P}`;
    S.push(page(d, `GIFFEN #${d.no} ▶ PROMPT ${n}`, `PROMPT ${n}`, `
      <p class="kick px">PROMPT ${n}</p>
      <p class="px amber" style="font-size:40px;line-height:1.25;margin-top:14px">${E(p.topic)}</p>
      <p class="prompt fit" data-max="70" style="font-size:70px;margin-top:40px">${E(p.q)}</p>
      <p class="meta px">${d.clock}${d.lim} SECONDS</p>
      ${p.tag ? `<p class="desc gold" style="margin-top:18px">${E(p.tag)}</p>` : ''}
      <div class="panel cta px">Comment your rarest answer, then swipe ▶</div>`));
    const total = p.tiers.reduce((a, x) => a + x.names.length, 0);
    S.push(page(d, `GIFFEN #${d.no} ▶ ANSWERS ${n}`, `ANSWERS ${n}`, `
      <p class="kick px">ANSWERS ${n} · ${total} ACCEPTED</p>
      <p class="prompt" style="font-size:34px;margin-top:14px">${E(p.q)}</p>
      <div class="list" style="--f:34px">${p.tiers.map(x => { const T = d.tiers[x.t - 1], a = adjText(T.p, x.adj);
        return `<div class="grp"><div class="gh px">${T.iconS}<span style="color:${T.hex}">${E(T.name)}</span><span class="muted">${T.p}</span>${a ? `<span class="adj">${E(a)}</span>` : ''}</div><p class="gl">${x.names.map(E).join('<i> · </i>')}</p></div>`; }).join('')}</div>`));
  });
  S.push(page(d, `GIFFEN ▶ PLAY TODAY'S DAILY`, 'GIFFEN', `
    <p class="kick px">GIFFEN #${d.no} · ${E(evName.toUpperCase())}</p>
    <h1 class="px" style="font-size:104px">How many did you get?</h1>
    <div class="panel" style="margin-top:46px;padding:30px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">A new set of ${P} prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:40px;font-size:44px;line-height:1.35">Link in bio · follow for tomorrow's answers</p>`));
  return S;
}

(async () => {
  const d = await gameData();
  // house style: the 3-candle logo with the right-hand candle amber (the game draws it green)
  d.candlesH = T.houseCandles(d.candles); d.clock = d.clock.replace('<svg class=""', '<svg'); d.font = T.font();
  const list = slides(d);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(list, OUT); await H.closeAll();
  const ev = d.ev, hook = ev ? `Giffen #${d.no} was a ${ev.name} day: ${ev.rule.replace(/\.$/, '').toLowerCase()}.` : `Giffen #${d.no}.`;
  const caption = `${hook} Here's every accepted answer to all ${d.prompts.length} prompts. How many did you get, and how rare? 👀\nPlay today's Daily: https://${URL_}\n#economics #alevel #alevels #dailygames #puzzletok #studytok\n`;
  fs.writeFileSync(path.join(OUT, 'caption.txt'), caption);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${list.length} slides + caption.txt in ${path.relative(ROOT, OUT)} (Giffen #${d.no}, ${ev ? ev.name : 'no event'}, bank ${d.rev})`);
})().catch(e => { console.error(e); process.exit(1); });
