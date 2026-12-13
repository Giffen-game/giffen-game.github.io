// Shared look and TikTok safe zone for tools/tiktok-daily.js and tools/tiktok-ranks.js.
// Safe zone (measured on an iPhone, Dec 2026): the status bar and "Find related content" bar hide the top ~260 px of a
// 1080x1920 photo-post slide, the caption, username and promo bar the bottom ~440 px, the buttons the right edge.
// Only the background and decorative skyline art may sit outside it; every text node and icon must be inside.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const W = 1080, H = 1920, SAFE = { top: 300, bottom: 460, left: 90, right: 160 };
const TICKER_TOP = SAFE.top + 86;
// Looks: each slideshow format gets its own game-art backdrop (drawn by tools/tiktok-video/backdrops.js) and accent colour,
// so the formats are told apart at a glance. Text always sits on a solid brass-framed panel over the art.
const LOOKS = {
  daily: { bg: 'floor', acc: '#39d353' },   // Yesterday's answers: the trading floor, green
  guess: { bg: 'vault', acc: '#ff8ad8' },   // Guess the tier: the vault, pink
  prompt: { bg: 'street', acc: '#7fd6ff' }, // one prompt / lesson starter: the street by day, blue
  wrong: { bg: 'night', acc: '#ff5a4f' },   // Wrong answers only: the phone box at night, red
  week: { bg: 'dusk', acc: '#f0b56a' },     // this week's events: the skyline at dusk, orange
};
const frameUrl = () => 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'art', 'frame.png')).toString('base64');           // logo (56 px) + gap, then the ticker band
const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const font = () => 'data:font/ttf;base64,' + fs.readFileSync(path.join(ROOT, 'tiktok', 'fonts', 'Bourse.ttf')).toString('base64');
// house style: the 3-candle logo with the right-hand candle amber (the game draws it green)
const houseCandles = svg => svg.replace('<svg class=""', '<svg').replace(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="1" fill="#39d353"\/>/g, (m, x) => +x >= 5 ? m.replace('#39d353', '#ffb000') : m);

const CSS = (fontUrl, extra = '') => `@font-face{font-family:Bourse;src:url(${fontUrl})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;background:#090b0e;overflow:hidden}
body{position:relative;color:#f3ecd9;font-family:ui-monospace,"Cascadia Mono","SFMono-Regular",Consolas,"Liberation Mono","Courier New",monospace;-webkit-font-smoothing:none}
svg{shape-rendering:crispEdges;flex:none}
.px{font-family:Bourse,ui-monospace,monospace;font-weight:400;letter-spacing:.125em}
.safe{position:absolute;top:${SAFE.top}px;left:${SAFE.left}px;right:${SAFE.right}px;bottom:${SAFE.bottom}px;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:18px;color:#ffb000;font-size:56px;line-height:1}
.ticker{position:absolute;left:0;right:0;top:${TICKER_TOP}px;height:60px;background:#050709;border-top:3px solid #2a333f;border-bottom:3px solid #2a333f}
.ticker .in{position:absolute;left:${SAFE.left}px;right:${SAFE.right}px;top:0;bottom:0;overflow:hidden;white-space:nowrap;font-size:30px;line-height:54px;color:#ffb000}
.ticker .ev{color:#ffd84a;padding-right:42px}.ticker .it{padding-right:42px}
.below{margin-top:${TICKER_TOP - SAFE.top + 60 + 30}px;display:flex;flex-direction:column;flex:1;min-height:0}
.kick{color:#ffd84a;font-size:36px;line-height:1.2}
h1{font-size:84px;line-height:1.12;color:#f3ecd9;margin-top:12px}
.panel{background:#10141a;border:2px solid #2a333f}
.desc{font-size:32px;line-height:1.4}
.muted{color:#9aa5b1}.gold{color:#ffd84a}.amber{color:#ffb000}
.skyline{position:absolute;left:0;bottom:0;width:${W}px;overflow:hidden}
.skyline img{position:absolute;left:0;bottom:0;image-rendering:pixelated;display:block}
body.look{background-repeat:no-repeat;background-size:${W}px ${H}px;image-rendering:pixelated}
.look .logo{align-self:flex-start;background:#06090f;padding:4px 14px;border:3px solid var(--acc)}
.look .ticker{border-color:var(--acc)}.look .ticker .ev{color:var(--acc)}
.look .below{flex:0 1 auto;background:#0b0f15;border:20px solid transparent;border-image:var(--frame) 4 / 20px;padding:18px 22px;margin-top:${TICKER_TOP - SAFE.top + 60 + 16}px;image-rendering:auto}
.look .below svg,.look .below img{image-rendering:pixelated}
.look .kick{color:var(--acc)}.look .acc{color:var(--acc)}
${extra}`
const ticker = (head, alt, items) => `<div class="ticker"><div class="in px"><span class="ev" data-alt="${E(alt || '')}">${E(head)}</span>${items.map(t => `<span class="it">${E(t)}</span>`).join('')}</div></div>`;
const page = ({ fontUrl, css = '', candles, tape, look, bg, frame }, head, alt, body, under = '') =>
  `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS(fontUrl, css)}</style></head><body${look ? ` class="look" style="--acc:${LOOKS[look].acc};--frame:url(${frame});background-image:url(${bg})"` : ''}>${under}${ticker(head, alt, tape)}<div class="safe"><div class="logo px">${candles}GIFFEN</div><div class="below">${body}</div></div></body></html>`;

// Runs in the page: fits text and art to the safe zone, sizes the decorative skyline, then checks everything.
function layoutAndCheck(SAFE) {
  const W = 1080, H = 1920, L = SAFE.left, T = SAFE.top, R = W - SAFE.right, B = H - SAFE.bottom, bad = [];
  const safe = document.querySelector('.safe'), over = () => safe.scrollHeight > safe.clientHeight + 0.5;
  // ticker: headline, else its short form, else tighter spacing; drop items that would be cut
  const tin = document.querySelector('.ticker .in'), lim = tin.getBoundingClientRect().right, evs = tin.querySelector('.ev');
  const evEnd = () => evs.getBoundingClientRect().right - 42 - (parseFloat(getComputedStyle(tin).letterSpacing) || 3.75);
  if (evEnd() > lim + .5 && evs.dataset.alt) evs.textContent = evs.dataset.alt;
  if (evEnd() > lim + .5) tin.style.letterSpacing = '.1em';
  if (evEnd() > lim + .5) bad.push('ticker headline does not fit: ' + evs.textContent);
  for (const sp of [...tin.querySelectorAll('.it')]) if (sp.getBoundingClientRect().right - 42 > lim) sp.remove();
  // headings and prompts (.fit): shrink until they fit their width, their line limit and the page
  for (const el of document.querySelectorAll('.fit')) { let f = parseFloat(el.dataset.max || getComputedStyle(el).fontSize); el.style.fontSize = f + 'px';
    const lines = () => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
    while (f > 30 && (el.scrollWidth > el.clientWidth || (el.dataset.lines && lines() > +el.dataset.lines))) { f -= 2; el.style.fontSize = f + 'px'; } }
  // scalable blocks and art start at their minimum; headings give way only if even that does not fit
  for (const b of document.querySelectorAll('.list,.scale')) b.style.setProperty('--f', '14px');
  for (const el of document.querySelectorAll('.fit')) { let f = parseFloat(el.style.fontSize); while (f > 30 && over()) { f -= 2; el.style.fontSize = f + 'px'; } }
  // a scalable block (.list, .scale): the largest --f (max → 14 px) that keeps the page inside the zone
  let used = null;
  for (const list of document.querySelectorAll('.list,.scale')) { let lo = 14, hi = +(list.dataset.max || 42);
    list.style.setProperty('--f', lo + 'px'); if (over()) { bad.push('block does not fit even at 14px'); continue; }
    while (hi - lo > .5) { const m = (lo + hi) / 2; list.style.setProperty('--f', m + 'px'); if (over()) hi = m; else lo = m; }
    used = Math.floor(lo * 2) / 2; list.style.setProperty('--f', used + 'px'); }
  // pixel art (.art): the largest integer scale that fits the space left
  for (const a of document.querySelectorAll('.art')) { const w = +a.dataset.w, h = +a.dataset.h, img = a.querySelector('img');
    img.style.width = w + 'px'; img.style.height = h + 'px'; const r = a.getBoundingClientRect();
    let s = Math.max(1, Math.min(Math.floor((r.width - 4) / w), Math.floor((r.height - 4) / h)));
    img.style.width = w * s + 'px'; img.style.height = h * s + 'px'; while (s > 1 && over()) { s--; img.style.width = w * s + 'px'; img.style.height = h * s + 'px'; } used = s; }
  if (over()) bad.push(`content taller than the safe zone (${safe.scrollHeight} > ${safe.clientHeight})`);
  // text and icons: every text line and svg inside the zone
  let lowest = 0;
  for (const root of [safe, document.querySelector('.ticker')]) { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let tn;
    while ((tn = tw.nextNode())) { if (!tn.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(tn);
      for (const r of rg.getClientRects()) { if (!r.width) continue; if (root === tin.closest('.ticker') && r.left >= lim) continue;
        const right = root === safe ? r.right : Math.min(r.right, lim);
        if (r.left < L - .5 || r.top < T - .5 || right > R + .5 || r.bottom > B + .5) { bad.push(`text outside safe zone: "${tn.textContent.trim().slice(0, 40)}" ${[r.left, r.top, r.right, r.bottom].map(Math.round)}`); break; }
        if (root === safe) lowest = Math.max(lowest, r.bottom); } } }
  for (const el of safe.querySelectorAll('svg,img,.panel')) { const r = el.getBoundingClientRect(); lowest = Math.max(lowest, r.bottom);
    if (r.left < L - .5 || r.right > R + .5 || r.top < T - .5 || r.bottom > B + .5) bad.push('box outside safe zone: ' + (el.className.baseVal ?? el.className) + ' ' + el.tagName); }
  for (const el of safe.querySelectorAll('*')) if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'visible') bad.push('clipped: ' + el.tagName + '.' + el.className);
  // decorative skyline: whole game-pixel rows only, from the bottom of the slide up to 30 px below the lowest content
  const sky = document.querySelector('.skyline');
  if (sky) { const s = +sky.dataset.scale, rows = Math.min(+sky.dataset.rows, Math.floor((H - lowest - 30) / s)); if (rows < +sky.dataset.min) bad.push('no room for the skyline');
    sky.style.height = rows * s + 'px'; }
  const bf = [...document.fonts].filter(f => f.family.replace(/"/g, '') === 'Bourse');
  if (!bf.length || bf.some(f => f.status !== 'loaded')) bad.push('Bourse font not loaded');
  return { bad, used };
}

// Renders HTML slides to PNGs; returns the list of failures (the caller exits 1 on any).
async function render(pages, outDir, log = console.log) {
  const { chromium } = require('playwright');
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }), fails = [];
  for (let k = 0; k < pages.length; k++) {
    await pg.setContent(pages[k]); await pg.evaluate(() => document.fonts.ready);
    const r = await pg.evaluate(layoutAndCheck, SAFE), f = path.join(outDir, String(k + 1).padStart(2, '0') + '.png');
    await pg.screenshot({ path: f });
    if (r.bad.length) fails.push(`${path.basename(f)}: ${r.bad.join('; ')}`); else log(`${path.basename(f)} ok${r.used ? ` (fit ${r.used})` : ''}`);
  }
  await br.close();
  return fails;
}
// Split tier groups ([{ t, names, ... }], in order) across slides of at most `max` answers each, as evenly as possible,
// so answer slides stay big and readable. Returns one list of groups per slide.
function chunkTiers(groups, max = 6) {
  const flat = groups.flatMap(x => x.names.map(n => ({ x, n }))), k = Math.max(1, Math.ceil(flat.length / max)), out = [];
  for (let i = 0, a = 0; i < k; i++) { const b = a + Math.round((flat.length - a) / (k - i));
    out.push(flat.slice(a, b).reduce((gs, f) => { const l = gs.at(-1); if (l && l.t === f.x.t) l.names.push(f.n); else gs.push({ ...f.x, names: [f.n] }); return gs; }, [])); a = b; }
  return out;
}
{ const c = chunkTiers([{ t: 1, names: 'abcdefg'.split('') }, { t: 5, names: ['h', 'i'] }]); console.assert(c.length === 2 && c.every(s => s.flatMap(g => g.names).length <= 6) && c.flatMap(s => s.flatMap(g => g.names)).join('') === 'abcdefghi', 'chunkTiers'); }
module.exports = { W, H, SAFE, E, font, houseCandles, page, render, ROOT, LOOKS, frameUrl, chunkTiers };
