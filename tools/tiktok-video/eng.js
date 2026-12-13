// In-page animation engine: draws one 1080x1920 frame for time t (seconds) with Giffen's own art, fonts and sprites.
// Art is drawn at S device px per art pixel (crisp, nearest-neighbour); camera moves are sub-pixel so motion stays smooth.
(() => {
const W = 1080, H = 1920, S = 6;
const cv = document.getElementById('cv'), g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
const X = window.__X, IMG = window.IMG;
const BAD = []; // safe-zone breaches: TikTok covers the top 300, bottom 460, left 90 and right 160 px (measured on an iPhone; tools/tiktok-style.js)
const SAFE = { t: 300, b: H - 460, l: 90, r: W - 160 };
function keep(name, x, y, w, h) { if (y < SAFE.t - .5 || y + h > SAFE.b + .5 || x + w > SAFE.r + .5 || x < SAFE.l - .5) BAD.push(`${name} [${[x, y, x + w, y + h].map(Math.round)}]`); }
// seeded random, so every render of a video is identical
function rng(seed) { return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const E = {
  clamp: (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  seg: (t, a, b) => E.clamp((t - a) / (b - a)),                     // 0..1 progress of t through [a,b]
  out: p => 1 - (1 - p) ** 3, inOut: p => p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2,
  back: p => { const c = 1.9; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; },
  lerp: (a, b, p) => a + (b - a) * p,
};
// pen that maps art pixels at (ox,oy) with scale s to device pixels
const pen = (ox, oy, s = S) => (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(ox + x * s, oy + y * s, w * s, h * s); };
function img(im, x, y, s = S, sx = 0, sy = 0, sw = im.width, sh = im.height) { g.drawImage(im, sx, sy, sw, sh, x, y, sw * s, sh * s); }
function tileX(im, x0, y, s = S) { const w = im.width * s; for (let x = ((x0 % w) + w) % w - w; x < W; x += w) img(im, x, y, s); }
function tile(im, x0, y0, s = S, y1 = H) { const w = im.width * s, h = im.height * s; for (let y = y0; y < y1; y += h) tileX(im, x0, y, s); }
// brass panel: frame.png as a 9-slice with 4-px slices, scaled like the game's border-image
function panel(x, y, w, h, fill = '#0b0f15', s = 5) {
  const F = IMG.frame, b = 4 * s; g.fillStyle = '#06090f'; g.fillRect(x, y + s * 2, w, h); g.fillStyle = fill; g.fillRect(x + b / 2, y + b / 2, w - b, h - b);
  const part = (sx, sy, dx, dy, dw, dh) => { for (let yy = 0; yy < dh; yy += b) for (let xx = 0; xx < dw; xx += b) { const cw = Math.min(b, dw - xx), ch = Math.min(b, dh - yy); g.drawImage(F, sx, sy, cw / s, ch / s, dx + xx, dy + yy, cw, ch); } };
  part(0, 0, x, y, b, b); part(8, 0, x + w - b, y, b, b); part(0, 8, x, y + h - b, b, b); part(8, 8, x + w - b, y + h - b, b, b);
  part(4, 0, x + b, y, w - 2 * b, b); part(4, 8, x + b, y + h - b, w - 2 * b, b); part(0, 4, x, y + b, b, h - 2 * b); part(8, 4, x + w - b, y + b, b, h - 2 * b);
}
const FONT = { px: 'Bourse', pix: "'Pixelify Sans'", tx: "'Liberation Mono', monospace" };
function text(s, x, y, { f = 'px', size = 40, col = '#f3ecd9', align = 'left', base = 'alphabetic', shadow = true, alpha = 1 } = {}) {
  g.save(); g.globalAlpha = alpha; g.font = `${size}px ${FONT[f]}`; g.textAlign = align; g.textBaseline = base;
  if (f === 'px') s = s.toUpperCase();
  if (shadow) { g.fillStyle = '#06090f'; g.fillText(s, x + size / 12, y + size / 12); }
  g.fillStyle = col; g.fillText(s, x, y); g.restore();
}
function wrap(s, maxW, size, f) { g.font = `${size}px ${FONT[f]}`; const out = []; let line = ''; for (const w of s.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(f === 'px' ? t.toUpperCase() : t).width > maxW && line) { out.push(line); line = w; } else line = t; } out.push(line); return out; }
// hook caption at the top: pops in at t0
function hook(t, s, sub, t0 = 0) {
  const p = E.back(E.seg(t, t0, t0 + .35)); if (p <= 0) return;
  const lines = wrap(s, 760, 58, 'px'), h = 60 + lines.length * 66 + (sub ? 50 : 0), x = 70, y = 175, w = 860;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); g.translate(-(x + w / 2), -(y + h / 2));
  panel(x, y, w, h); lines.forEach((l, i) => text(l, x + w / 2, y + 92 + i * 66, { size: 58, col: '#ffd84a', align: 'center' }));
  if (sub) text(sub, x + w / 2, y + h - 34, { f: 'tx', size: 32, align: 'center', shadow: false });
  g.restore(); keep('hook', x, y, w, h);
}
// the big hook: a few words, huge and centred, popping in at t0 (lines given, top at y)
function bigHook(t, lines, y = 316, { t0 = 0, size = 96, col = '#ffd84a', plate = true } = {}) {
  const p = E.back(E.seg(t, t0, t0 + .28)); if (p <= 0) return 0;
  for (;;) { g.font = `${size}px ${FONT.px}`; if (size <= 30 || Math.max(...lines.map(l => g.measureText(l.toUpperCase()).width)) <= 780) break; size -= 2; }
  const lh = size * 1.08, h = lines.length * lh + 44, w = 830, x = 90;
  g.save(); g.translate(540, y + h / 2); g.scale(p, p); g.translate(-540, -(y + h / 2));
  if (plate) { g.fillStyle = '#06090fe6'; g.fillRect(x, y, w, h); g.fillStyle = col; g.fillRect(x, y, w, 8); g.fillRect(x, y + h - 8, w, 8); }
  lines.forEach((l, i) => text(l, 505, y + 22 + size * .86 + i * lh, { size, col, align: 'center' }));
  g.restore(); keep('hook', x, y, w, h); return h;
}
// "PLAY FREE: GIFFEN-GAME.GITHUB.IO", on screen the whole time (the bio link can't be clicked)
function watermark() {
  const x = 90, y = 1380, h = 74; g.font = `34px ${FONT.px}`; const a = 'PLAY FREE: ', b = 'GIFFEN-GAME.GITHUB.IO', wa = g.measureText(a).width, w = wa + g.measureText(b).width + 44;
  g.fillStyle = '#06090f'; g.fillRect(x - 4, y - 4, w + 8, h + 8); g.fillStyle = '#0b0f15'; g.fillRect(x, y, w, h); g.strokeStyle = '#e6b85d'; g.lineWidth = 5; g.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5);
  text(a, x + 22, y + 50, { size: 34, col: '#f3ecd9', shadow: false }); text(b, x + 22 + wa, y + 50, { size: 34, col: '#ffd84a', shadow: false }); keep('watermark', x, y, w, h);
}
// burned-in captions for the voice: 2-3 words at a time, the word being said in gold, on a dark band just above the
// watermark. Word times come from the audio (window.VOW, measured by say.py --words); voAt is when each line starts.
const CAP = { y: 1262, h: 108 };
function captions(t, voAt) {
  const VOW = window.VOW || []; let cur = null;
  voAt.forEach((t0, i) => { const ws = VOW[i] || []; const chunks = []; let sent = [];
    // sentences first, then each split into balanced groups of at most 3 words
    ws.forEach((w, k) => { sent.push(w); if (/[.,?!]$/.test(w.w) || k === ws.length - 1) { const n = Math.ceil(sent.length / 3); for (let j = 0, a = 0; j < n; j++) { const b = a + Math.round((sent.length - a) / (n - j)); chunks.push(sent.slice(a, b)); a = b; } sent = []; } });
    chunks.forEach((c, j) => { const a = t0 + c[0].s, b = j + 1 < chunks.length ? t0 + chunks[j + 1][0].s : Math.min(t0 + c.at(-1).e + .35, voAt[i + 1] ?? 1e9); if (t >= a && t < b) cur = { c, t0, a }; }); });
  if (!cur) return;
  const words = cur.c.map(w => w.w.toUpperCase()); let size = 66;
  for (;;) { g.font = `${size}px ${FONT.px}`; if (size <= 36 || g.measureText(words.join(' ')).width <= 770) break; size -= 2; }
  const sp = g.measureText(' ').width, tw = g.measureText(words.join(' ')).width, p = E.out(E.seg(t, cur.a, cur.a + .1)), sc = 1.08 - .08 * p, x = 90, w = 830, { y, h } = CAP;
  g.save(); g.translate(505, y + h / 2); g.scale(sc, sc); g.translate(-505, -(y + h / 2));
  g.fillStyle = '#06090ff0'; g.fillRect(x, y, w, h); g.fillStyle = '#f3ecd9'; g.fillRect(x, y, 6, h); g.fillRect(x + w - 6, y, 6, h);
  const now = cur.c.findLastIndex(wd => t >= cur.t0 + wd.s); let xx = 505 - tw / 2; cur.c.forEach((wd, k) => { ENG.text(words[k], xx, y + h / 2 + size * .36, { size, col: k === now ? '#ffd84a' : '#f3ecd9' }); xx += g.measureText(words[k]).width + sp; });
  g.restore(); keep('captions', x, y, w, h);
}
// a big score plate in a tier colour
const TIER = { 0: ['NO SCORE', '#ff5a4f'], 1: ['FREE GOOD', '#b4c2d1'], 2: ['NORMAL GOOD', '#f0b56a'], 3: ['LUXURY GOOD', '#7fd6ff'], 4: ['VEBLEN GOOD', '#ff8ad8'], 5: ['GIFFEN GOOD', '#ffd84a'], 9: ['', '#8d96a3'] };
function plate(cx, cy, num, tier, scale = 1, sub = true) {
  const [name, col] = TIER[tier], w = 560, h = 330;
  g.save(); g.translate(cx, cy); g.scale(scale, scale);
  g.fillStyle = '#06090f'; g.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 32); g.fillStyle = '#0b0f15'; g.fillRect(-w / 2, -h / 2, w, h);
  g.strokeStyle = col; g.lineWidth = 12; g.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12);
  text(String(num), 0, sub ? 50 : 70, { size: 190, col, align: 'center' }); if (sub) text(name, 0, 128, { size: 48, col, align: 'center' });
  g.restore(); keep('score', cx - w / 2 * scale, cy - h / 2 * scale, w * scale, h * scale);
}
// little people, coats and steps as in the game's street (fxPerson)
const person = (ox, oy, s, coat, step, k) => X.fxPerson(pen(ox, oy, s), 0, 0, coat, step, k);
function shake(t, t0, amt = 14, dur = .35) { const p = E.seg(t, t0, t0 + dur); if (p <= 0 || p >= 1) return [0, 0]; const a = amt * (1 - p); return [Math.sin(t * 90) * a, Math.cos(t * 77) * a]; }
function flash(t, t0, col = '#ffd84a', dur = .45, max = .55) { const p = E.seg(t, t0, t0 + dur); if (p <= 0 || p >= 1) return; g.save(); g.globalAlpha = max * (1 - p); g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); }
// pixel confetti of £ notes and gold coins bursting from (x,y) at t0
function confetti(t, t0, x, y, n = 70, seed = 7) {
  const dt = t - t0; if (dt < 0 || dt > 3) return; const R = rng(seed);
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (R() - .5) * 2.4, v = 900 + R() * 1300, gold = R() < .5, spin = R() * 6;
    const px = x + Math.cos(a) * v * dt, py = y + Math.sin(a) * v * dt + 1700 * dt * dt; if (py > H) continue;
    g.save(); g.translate(px, py); g.rotate(Math.round((spin + dt * 8) * 2) / 2);
    if (gold) { g.fillStyle = '#aa793e'; g.fillRect(-15, -15, 30, 30); g.fillStyle = '#ffd84a'; g.fillRect(-12, -12, 24, 24); g.fillStyle = '#fff6d0'; g.fillRect(-6, -9, 6, 6); }
    else { g.fillStyle = '#2f7a3a'; g.fillRect(-27, -15, 54, 30); g.fillStyle = '#6fbf73'; g.fillRect(-21, -9, 42, 18); g.fillStyle = '#2f7a3a'; g.fillRect(-6, -6, 12, 12); }
    g.restore(); }
}
function bg(col = '#0b0f15') { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = col; g.fillRect(0, 0, W, H); }
// the game's 3x5 price glyphs (MINI + £ . T E A +), drawn on a sign
function sign(ox, oy, s, str, fg = '#8f1d22', back = '#f3ecd9') { const p = pen(ox, oy, s), w = X.fxTextW(str) + 4; p(0, 0, w, 7, '#090b0e'); p(1, 1, w - 2, 5, back); X.fxText(p, str, 2, 1, fg); return w; }
window.ENG = { W, H, S, SAFE, CAP, captions, g, E, IMG, X, bigHook, pen, img, tile, tileX, panel, text, wrap, hook, watermark, plate, person, shake, flash, confetti, bg, sign, keep, BAD, rng, TIER };
})();
