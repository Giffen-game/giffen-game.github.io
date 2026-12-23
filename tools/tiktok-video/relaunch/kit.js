// Drawing kit for the relaunch videos (Dec 2026): plain heavy text, simple shapes and pixel people on a 1080 x 1920 canvas.
// Every video has its own look; only the kit, the safe area and the fonts are shared.
(() => {
const W = 1080, H = 1920, cv = document.getElementById('cv'), g = cv.getContext('2d');
const SAFE = { t: 300, b: 1460, l: 90, r: 920 }, CX = 505, BAD = new Set(); // TikTok covers everything outside SAFE
const FONT = { big: "'Inter Display Black','Inter Display',Inter", mid: "Inter", pix: "'Pixelify Sans'", px: 'Bourse' };
const E = { clamp: (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg: (t, a, b) => E.clamp((t - a) / (b - a)), out: p => 1 - (1 - p) ** 3, inOut: p => p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2,
  back: p => 1 + 2.9 * (p - 1) ** 3 + 1.9 * (p - 1) ** 2, lerp: (a, b, p) => a + (b - a) * p,
  slam: (t, t0, d = .16) => { const p = E.seg(t, t0, t0 + d); return p <= 0 ? 0 : 1 + .3 * (1 - p) ** 2; } }; // 0 before t0, then 1.3 -> 1
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const keep = (name, x, y, w, h) => { if (x < SAFE.l - 1 || y < SAFE.t - 1 || x + w > SAFE.r + 1 || y + h > SAFE.b + 1) BAD.add(`${name} [${[x, y, x + w, y + h].map(Math.round)}]`); };
const setFont = (f, size, w) => { g.font = `${w || (f === 'big' ? 900 : f === 'mid' ? 700 : 400)} ${size}px ${FONT[f]}`; };
function wrapAt(s, size, f, maxW) { setFont(f, size); const out = []; for (const para of s.split('\n')) { let l = ''; for (const w of para.split(' ')) { const t = l ? l + ' ' + w : w; if (l && g.measureText(t).width > maxW) { out.push(l); l = w; } else l = t; } out.push(l); } return out; }
// Text that fills its box: the biggest size (up to max) whose wrapped lines fit w x h. y is the middle of the block.
function big(s, { x = CX, y = 880, w = 830, h = 600, max = 200, f = 'big', col = '#fff', stroke = null, sw = .16, lh = 1.04, align = 'center', scale = 1, rot = 0, alpha = 1, box = null, pad = 26, safe = true, name } = {}) {
  if (scale <= 0 || alpha <= 0) return; let size = max, lines;
  for (;; size -= 2) { lines = wrapAt(s, size, f, w); if (size <= 20 || lines.length * size * lh <= h && Math.max(...lines.map(l => g.measureText(l).width)) <= w) break; }
  const tw = Math.max(...lines.map(l => g.measureText(l).width)), th = lines.length * size * lh;
  g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(rot); g.scale(scale, scale); g.textBaseline = 'alphabetic'; g.textAlign = align; g.lineJoin = 'round';
  const bx = align === 'center' ? -tw / 2 : 0;
  if (box) { g.fillStyle = box; g.fillRect(bx - pad, -th / 2 - pad * .7, tw + 2 * pad, th + pad * 1.4); }
  lines.forEach((l, i) => { const yy = -th / 2 + size * lh * i + size * (lh / 2 + .36); if (stroke) { g.strokeStyle = stroke; g.lineWidth = size * sw; g.strokeText(l, 0, yy); } g.fillStyle = col; g.fillText(l, 0, yy); });
  g.restore(); if (safe && !rot) keep(name || s, x + bx - (box ? pad : 0), y - th / 2, tw + (box ? 2 * pad : 0), th); return { size, w: tw, h: th, x: x + bx, y: y - th / 2 };
}
const rect = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
const round = (x, y, w, h, r, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const bg = col => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.imageSmoothingEnabled = true; rect(0, 0, W, H, col); };
// the site address: small the whole way through, bigger only at the end
const site = (t, { big: from = 1e9, col = '#fff', box = '#000', y = 1420, small = 36, large = 66 } = {}) => { const p = E.out(E.seg(t, from, from + .18)); const s = E.lerp(small, large, p); setFont('mid', s, 800); const a = 'giffen-game.github.io', w = g.measureText(a).width, pad = s * .45, hh = s * 1.6, yy = Math.min(y, SAFE.b - hh / 2); round(CX - w / 2 - pad, yy - hh / 2, w + 2 * pad, hh, 10, box); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(a, CX, yy + s * .35); keep('site', CX - w / 2 - pad, yy - hh / 2, w + 2 * pad, hh); };
const shake = (t, t0, amt = 18, d = .3) => { const p = E.seg(t, t0, t0 + d); return p <= 0 || p >= 1 ? [0, 0] : [Math.sin(t * 95) * amt * (1 - p), Math.cos(t * 81) * amt * (1 - p)]; };
const flash = (t, t0, col = '#fff', d = .22, max = .8) => { const p = E.seg(t, t0, t0 + d); if (p <= 0 || p >= 1) return; g.save(); g.globalAlpha = max * (1 - p); rect(0, 0, W, H, col); g.restore(); };
// images by path, loaded once; draw() may await them
const cache = new Map(); const load = u => { if (!cache.has(u)) { cache.set(u, new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => j(new Error('no image ' + u)); i.src = u; })); if (cache.size > 80) cache.delete(cache.keys().next().value); } return cache.get(u); };
// pixel person, 16 wide x 22 high art px, feet not shown (sits behind a table). o: skin, hair, shirt, style, mouth, eyes, arms, look
function guy(x, y, s, o = {}) {
  const p = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x + a * s), Math.round(y + b * s), Math.ceil(w * s), Math.ceil(h * s)); }, { skin = '#e8b48c', hair = '#3a2a20', shirt = '#c0392b', style = 'short', mouth = 'smile', eyes = 'open', arms = 'down', look = 0, line = '#1a1420' } = o;
  const shade = '#' + [1, 3, 5].map(i => Math.round(parseInt(skin.slice(i, i + 2), 16) * .74).toString(16).padStart(2, '0')).join('');
  p(1, 15, 1, 8, line); p(14, 15, 1, 8, line); p(2, 14, 12, 9, shirt); p(6, 11, 4, 3.6, shade); p(5, 14, 6, 1, skin); p(6, 15, 4, .8, skin); // body, neck in its own shadow, open collar
  p(2, 1, 12, 4, line); p(3, 2, 10, 9, skin); p(4, 11, 8, 1, skin); p(2, 6, 1, 3, shade); p(13, 6, 1, 3, shade);  // head with a rounded chin, ears; no dark outline below the hair, it read as a beard
  if (style === 'short') { p(3, 1, 10, 3, hair); p(3, 4, 2, 1, hair); p(12, 4, 1, 1, hair); }
  if (style === 'long') { p(2, 1, 12, 3, hair); p(1, 3, 2, 12, hair); p(13, 3, 2, 12, hair); p(3, 4, 3, 1, hair); }
  if (style === 'bun') { p(6, -2, 4, 3, hair); p(2, 1, 12, 3, hair); p(2, 4, 1, 3, hair); p(13, 4, 1, 3, hair); }
  if (style === 'curly') { p(1, 0, 14, 4, hair); p(1, 4, 2, 4, hair); p(13, 4, 2, 4, hair); p(4, -1, 3, 1, hair); p(9, -1, 3, 1, hair); }
  if (style === 'cap') { p(3, 0, 10, 3, hair); p(2, 3, 14, 1, hair); }
  if (o.hat) { p(2, 0, 12, 2, o.hat); p(4, -2, 8, 2, o.hat); p(5, -5, 3, 3, o.hat); p(8, -4, 3, 2, o.hat); p(2, 1, 12, 1, '#fff'); }
  const ex = [5 + look, 10 + look]; for (const e of ex) { if (eyes === 'open') p(e, 6, 1, 2, line); if (eyes === 'shut') p(e - .5, 7, 2, .6, line); if (eyes === 'wide') { p(e - 1, 5, 2.4, 3, '#fff'); p(e, 6, 1, 1.4, line); } if (eyes === 'side') { p(e - .7, 6, 2.2, 2, '#fff'); p(e - .7 + (o.sideTo || 1) * .6 + .5, 6, 1, 2, line); } }
  if (eyes === 'angry') { p(4 + look, 6.6, 1.4, 1.4, line); p(10 + look, 6.6, 1.4, 1.4, line); p(3.4 + look, 5, 1.5, 1, line); p(4.7 + look, 5.6, 1.4, 1, line); p(11 + look, 5, 1.5, 1, line); p(9.8 + look, 5.6, 1.4, 1, line); }
  if (mouth === 'smile') { p(6 + look, 9.6, 4, 1, line); p(5.4 + look, 9, 1, 1, line); p(9.6 + look, 9, 1, 1, line); }
  if (mouth === 'flat') p(6 + look, 10, 4, .8, line); if (mouth === 'open') { p(6 + look, 9, 4, 2.4, line); p(6.6 + look, 10.4, 2.8, 1, '#d2605a'); } if (mouth === 'sad') { p(6 + look, 9.4, 4, 1, line); p(5.4 + look, 10, 1, 1, line); p(9.6 + look, 10, 1, 1, line); }
  const arm = (ax, ay, w, h) => { p(ax - .6, ay - .6, w + 1.2, h + 1.2, line); p(ax, ay, w, h, shirt); };
  if (arms === 'up') { const k = o.armUp ?? 0; arm(-1, 5 - k, 2.4, 11); arm(14.6, 5 - k, 2.4, 11); p(-1, 3 - k, 2.4, 2.4, skin); p(14.6, 3 - k, 2.4, 2.4, skin); }
  if (arms === 'cross') { arm(2.5, 16.5, 11, 2.4); p(2, 16.4, 2, 2.6, skin); p(12, 16.4, 2, 2.6, skin); }
  if (arms === 'right') { const k = o.armUp ?? 0; arm(13.6, 15 - k, 6, 2.4); p(19.6, 14.8 - k, 2.4, 2.8, skin); }
  if (arms === 'left') { const k = o.armUp ?? 0; arm(-3.6, 15 - k, 6, 2.4); p(-6, 14.8 - k, 2.4, 2.8, skin); }
}
// captions for the voice, 2-4 words at a time, from measured word times (window.VO = [{ d, words }])
function captions(t, at, { y = 1300, max = 74, col = '#fff', now = '#ffd84a', box = '#000d', stroke = null } = {}) {
  for (const [i, t0] of at.entries()) { const ws = VO[i]?.words || [], n = Math.max(1, Math.ceil(ws.length / 3)); let a = 0;
    for (let j = 0; j < n; j++) { const b = a + Math.round((ws.length - a) / (n - j)), c = ws.slice(a, b), s = t0 + c[0].s, e = j + 1 < n ? t0 + ws[b].s : Math.min(t0 + c.at(-1).e + .25, at[i + 1] ?? 1e9); a = b; if (t < s || t >= e) continue;
      let size = max; const str = c.map(w => w.w).join(' '); for (;; size -= 2) { setFont('big', size); if (g.measureText(str).width <= 790) break; } const tw = g.measureText(str).width, sp = g.measureText(' ').width; let x = CX - tw / 2;
      if (box) round(x - 20, y - size * .75, tw + 40, size * 1.5, 12, box); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const k = c.findLastIndex(w => t >= t0 + w.s);
      c.forEach((w, m) => { if (stroke) { g.lineJoin = 'round'; g.lineWidth = size * .18; g.strokeStyle = stroke; g.strokeText(w.w, x, y + size * .36); } g.fillStyle = m === k ? now : col; g.fillText(w.w, x, y + size * .36); x += g.measureText(w.w).width + sp; }); keep('captions', CX - tw / 2 - 20, y - size * .75, tw + 40, size * 1.5); } } }
const TIERS = { 0: ['No score', '#ff5a4f'], 10: ['Free good', '#b4c2d1'], 25: ['Normal good', '#f0b56a'], 45: ['Luxury good', '#7fd6ff'], 70: ['Veblen good', '#ff8ad8'], 100: ['Giffen good', '#ffd84a'] };
window.K = { W, H, g, SAFE, CX, E, rng, big, rect, round, bg, site, shake, flash, load, guy, captions, keep, setFont, BAD, TIERS };
})();
