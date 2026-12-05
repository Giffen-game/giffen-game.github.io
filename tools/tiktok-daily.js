#!/usr/bin/env node
// TikTok slides for one Daily: node tools/tiktok-daily.js YYYY-MM-DD
// Loads the real game through the test harness at noon London time on that date, starts that day's Daily
// (in a throwaway browser; no real save is touched), and renders 1080x1920 slides with the real Bourse font
// into tiktok/daily/<date>/ plus caption.txt. Fails loudly (exit 1) if any text leaves the TikTok safe zone.
'use strict';
const fs = require('fs'), path = require('path');
const H = require('../tests/harness');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const DATE = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || isNaN(Date.parse(DATE))) { console.error('usage: node tools/tiktok-daily.js YYYY-MM-DD'); process.exit(2); }
const OUT = path.join(ROOT, 'tiktok', 'daily', DATE);
const SAFE = { top: 150, left: 90, right: 150, bottom: 330 }, W = 1080, HT = 1920;
const URL_ = 'giffen-game.github.io';
const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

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

const CSS = font => `@font-face{font-family:Bourse;src:url(${font})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${HT}px;background:#090b0e;overflow:hidden}
body{position:relative;color:#f3ecd9;font-family:ui-monospace,"Cascadia Mono","SFMono-Regular",Consolas,"Liberation Mono","Courier New",monospace;-webkit-font-smoothing:none}
svg{shape-rendering:crispEdges;flex:none}
.px{font-family:Bourse,ui-monospace,monospace;font-weight:400;letter-spacing:.125em}
.safe{position:absolute;top:${SAFE.top}px;left:${SAFE.left}px;right:${SAFE.right}px;bottom:${SAFE.bottom}px;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:18px;color:#ffb000;font-size:56px;line-height:1}
.ticker{position:absolute;left:0;right:0;top:236px;height:60px;background:#050709;border-top:3px solid #2a333f;border-bottom:3px solid #2a333f}
.ticker .in{position:absolute;left:${SAFE.left}px;right:${SAFE.right}px;top:0;bottom:0;overflow:hidden;white-space:nowrap;font-size:30px;line-height:54px;color:#ffb000}
.ticker .ev{color:#ffd84a;padding-right:42px}.ticker .it{padding-right:42px}
.below{margin-top:126px;display:flex;flex-direction:column;flex:1;min-height:0}
.kick{color:#ffd84a;font-size:36px;line-height:1.2}
h1{font-size:84px;line-height:1.12;color:#f3ecd9;margin-top:14px}
.panel{background:#10141a;border:2px solid #2a333f}
.desc{font-size:30px;line-height:1.4}
.muted{color:#9aa5b1}.gold{color:#ffd84a}.amber{color:#ffb000}
.tierrow{display:flex;align-items:center;gap:22px;padding:14px 20px;border-bottom:2px solid #2a333f}.tierrow:last-child{border-bottom:0}
.tierrow .nm{font-size:34px;flex:1}.tierrow .pt{font-size:34px;color:#ffd84a}
.prompt{font-weight:600;letter-spacing:-.02em;line-height:1.3;color:#f3ecd9}
.meta{display:flex;align-items:center;gap:16px;font-size:34px;color:#ffb000;margin-top:34px}
.cta{margin-top:auto;padding:26px 24px;font-size:40px;line-height:1.3;color:#ffd84a}
.grp{margin-top:calc(var(--f)*.7)}
.gh{display:flex;align-items:center;gap:calc(var(--f)*.5);font-size:calc(var(--f)*1.05);line-height:1.2}
.gh .adj{color:#ffd84a;font-size:calc(var(--f)*.9)}
.gl{font-size:var(--f);line-height:1.38;color:#f3ecd9;margin-top:calc(var(--f)*.25)}
.gl i{font-style:normal;color:#9aa5b1}
`;
const ticker = (head, alt, items) => `<div class="ticker"><div class="in px"><span class="ev" data-alt="${E(alt || '')}">${E(head)}</span>${items.map(t => `<span class="it">${E(t)}</span>`).join('')}</div></div>`;
const page = (font, d, head, alt, body) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS(font)}</style></head><body>${ticker(head, alt, d.tape)}<div class="safe"><div class="logo px">${d.candlesH}GIFFEN</div><div class="below">${body}</div></div></body></html>`;

const longDate = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
const adjText = (base, adj) => adj === base ? '' : adj === base * 2 ? `x2 today: ${adj}` : `${adj} today`;

function slides(font, d) {
  const S = [], P = d.prompts.length, ev = d.ev, evName = ev ? ev.name : 'No event';
  // 01 title
  S.push(page(font, d, `GIFFEN #${d.no}: ${ev ? ev.tape : 'DAILY'}`, `GIFFEN #${d.no}`, `
    <p class="kick px">DAILY A-LEVEL ECONOMICS</p>
    <h1 class="px fit" data-max="84" data-lines="3">Name the answer nobody else thinks of.</h1>
    <p class="desc muted" style="margin-top:24px">${P} prompts, unlimited guesses: the less obvious your right answer, the more it scores.</p>
    <div class="panel" style="margin-top:34px">${d.tiers.slice().reverse().map(t => `<div class="tierrow">${t.icon}<span class="nm px" style="color:${t.hex}">${E(t.name)}</span><span class="pt px">${t.p}</span></div>`).join('')}</div>
    <p class="px gold" style="margin-top:auto;font-size:34px;line-height:1.45">Yesterday's answers<br>Giffen #${d.no} · ${E(evName)}<br><span class="amber">${E(longDate(DATE))}</span></p>`));
  d.prompts.forEach((p, i) => {
    const n = `${i + 1}/${P}`;
    S.push(page(font, d, `GIFFEN #${d.no} ▶ PROMPT ${n}`, `PROMPT ${n}`, `
      <p class="kick px">PROMPT ${n}</p>
      <p class="px amber" style="font-size:40px;line-height:1.25;margin-top:14px">${E(p.topic)}</p>
      <p class="prompt fit" data-max="70" style="font-size:70px;margin-top:40px">${E(p.q)}</p>
      <p class="meta px">${d.clock}${d.lim} SECONDS</p>
      ${p.tag ? `<p class="desc gold" style="margin-top:18px">${E(p.tag)}</p>` : ''}
      <div class="panel cta px">Comment your rarest answer, then swipe ▶</div>`));
    const total = p.tiers.reduce((a, x) => a + x.names.length, 0);
    S.push(page(font, d, `GIFFEN #${d.no} ▶ ANSWERS ${n}`, `ANSWERS ${n}`, `
      <p class="kick px">ANSWERS ${n} · ${total} ACCEPTED</p>
      <p class="prompt" style="font-size:34px;margin-top:14px">${E(p.q)}</p>
      <div class="list" style="--f:34px">${p.tiers.map(x => { const T = d.tiers[x.t - 1], a = adjText(T.p, x.adj);
        return `<div class="grp"><div class="gh px">${T.iconS}<span style="color:${T.hex}">${E(T.name)}</span><span class="muted">${T.p}</span>${a ? `<span class="adj">${E(a)}</span>` : ''}</div><p class="gl">${x.names.map(E).join('<i> · </i>')}</p></div>`; }).join('')}</div>`));
  });
  S.push(page(font, d, `GIFFEN ▶ PLAY TODAY'S DAILY`, 'GIFFEN', `
    <p class="kick px">GIFFEN #${d.no} · ${E(evName.toUpperCase())}</p>
    <h1 class="px" style="font-size:104px">How many did you get?</h1>
    <div class="panel" style="margin-top:46px;padding:30px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">A new set of ${P} prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:40px;font-size:44px;line-height:1.35">Link in bio · follow for tomorrow's answers</p>`));
  return S;
}

// In-page: fit headings/prompts and the answer list, then check every text box against the safe zone.
function layoutAndCheck(SAFE) {
  const bad = [], W = 1080, H = 1920, safe = document.querySelector('.safe'), over = () => safe.scrollHeight > safe.clientHeight + 0.5;
  const tin = document.querySelector('.ticker .in'), lim = tin.getBoundingClientRect().right, evs = tin.querySelector('.ev');
  const evEnd = () => evs.getBoundingClientRect().right - 42 - parseFloat(getComputedStyle(tin).letterSpacing || 0);
  if (evEnd() > lim + .5 && evs.dataset.alt) evs.textContent = evs.dataset.alt;
  if (evEnd() > lim + .5) tin.style.letterSpacing = '.1em';
  if (evEnd() > lim + .5) bad.push('ticker headline does not fit: ' + evs.textContent);
  for (const sp of [...tin.querySelectorAll('.it')]) if (sp.getBoundingClientRect().right - 42 > lim) sp.remove();
  // headings and prompts: shrink until each fits its width (2 lines max for headings) and the page fits
  for (const el of document.querySelectorAll('.fit')) { let f = parseFloat(el.dataset.max);
    const lines = () => Math.round(el.getBoundingClientRect().height / (f * parseFloat(getComputedStyle(el).lineHeight) / f));
    while (f > 36 && (el.scrollWidth > el.clientWidth || (el.tagName === 'H1' && lines() > (+el.dataset.lines || 2)) || over())) { f -= 2; el.style.fontSize = f + 'px'; } }
  // answer list: largest font size (42px down to 14px) that keeps the whole page inside the safe zone
  const list = document.querySelector('.list'); let used = null;
  if (list) { let lo = 14, hi = 42; list.style.setProperty('--f', lo + 'px'); if (over()) bad.push('answer list does not fit even at 14px');
    else { while (hi - lo > .5) { const m = (lo + hi) / 2; list.style.setProperty('--f', m + 'px'); if (over()) hi = m; else lo = m; } const f = Math.floor(lo * 2) / 2; list.style.setProperty('--f', f + 'px'); used = f; } }
  if (over()) bad.push(`content taller than the safe zone (${safe.scrollHeight} > ${safe.clientHeight})`);
  const L = SAFE.left, T = SAFE.top, R = W - SAFE.right, B = H - SAFE.bottom;
  const walker = document.createTreeWalker(safe, NodeFilter.SHOW_TEXT); let tn;
  while ((tn = walker.nextNode())) { if (!tn.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(tn);
    for (const r of rg.getClientRects()) if (r.left < L - .5 || r.top < T - .5 || r.right > R + .5 || r.bottom > B + .5) { bad.push(`text outside safe zone: "${tn.textContent.slice(0, 40)}" ${[r.left, r.top, r.right, r.bottom].map(Math.round)}`); break; } }
  for (const el of safe.querySelectorAll('*')) if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'visible') bad.push('clipped: ' + el.className);
  for (const svg of safe.querySelectorAll('svg')) { const r = svg.getBoundingClientRect(); if (r.left < L - .5 || r.right > R + .5 || r.top < T - .5 || r.bottom > B + .5) bad.push('icon outside safe zone'); }
  const fonts = [...document.fonts].filter(f => f.family.replace(/"/g, '') === 'Bourse');
  if (!fonts.length || fonts.some(f => f.status !== 'loaded')) bad.push('Bourse font not loaded');
  return { bad, used };
}

(async () => {
  const d = await gameData();
  // house style: the 3-candle logo with the right-hand candle amber (the game draws it green)
  d.candlesH = d.candles.replace(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="1" fill="#39d353"\/>/g, (m, x) => +x >= 5 ? m.replace('#39d353', '#ffb000') : m).replace('<svg class=""', '<svg');
  d.clock = d.clock.replace('<svg class=""', '<svg');
  const font = 'data:font/ttf;base64,' + fs.readFileSync(path.join(ROOT, 'tiktok', 'fonts', 'Bourse.ttf')).toString('base64');
  const list = slides(font, d);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: W, height: HT }, deviceScaleFactor: 1 });
  const fails = [];
  for (let k = 0; k < list.length; k++) {
    await pg.setContent(list[k]); await pg.evaluate(() => document.fonts.ready);
    const r = await pg.evaluate(layoutAndCheck, SAFE);
    const f = path.join(OUT, String(k + 1).padStart(2, '0') + '.png');
    await pg.screenshot({ path: f });
    if (r.bad.length) fails.push(`${path.basename(f)}: ${r.bad.join('; ')}`);
    else console.log(`${path.basename(f)} ok${r.used ? ` (list ${r.used}px)` : ''}`);
  }
  await br.close(); await H.closeAll();
  const ev = d.ev, hook = ev ? `Giffen #${d.no} was a ${ev.name} day: ${ev.rule.replace(/\.$/, '').toLowerCase()}.` : `Giffen #${d.no}.`;
  const caption = `${hook} Here's every accepted answer to all ${d.prompts.length} prompts. How many did you get, and how rare? 👀\nPlay today's Daily: https://${URL_}\n#economics #alevel #alevels #dailygames #puzzletok #studytok\n`;
  fs.writeFileSync(path.join(OUT, 'caption.txt'), caption);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${list.length} slides + caption.txt in ${path.relative(ROOT, OUT)} (Giffen #${d.no}, ${ev ? ev.name : 'no event'}, bank ${d.rev})`);
})().catch(e => { console.error(e); process.exit(1); });
