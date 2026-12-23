// Pieces of the filmed game (play.cjs), cut out and blown up. Positions are in the game's own CSS px; captures are 4x.
window.P = {
  f: (cap, i) => { const F = CAPS[cap].frames; return F[Math.max(0, Math.min(F.length - 1, Math.round(i)))]; },
  im: (cap, i) => K.load(CAPDIR + cap + '/' + String(P.f(cap, i).f).padStart(5, '0') + '.jpg'),
  // draws css box [x, y, w, h] with its top left at (X, Y), z output px per css px
  async cut(cap, i, [x, y, w, h], X, Y, z) { const im = await P.im(cap, i); K.g.imageSmoothingEnabled = true; K.g.imageSmoothingQuality = 'high'; K.g.drawImage(im, x * 4, y * 4, w * 4, h * 4, X, Y, w * z, h * z); },
  // whole screen behind everything: css point (cx, cy) sits at (540, Y)
  async cam(cap, i, cx, cy, z, Y = 960, dim = 0) { K.rect(0, 0, 1080, 1920, '#06090f'); await P.cut(cap, i, [0, 0, 390, 844], 540 - cx * z, Y - cy * z, z); if (dim) { K.g.save(); K.g.globalAlpha = dim; K.rect(0, 0, 1080, 1920, '#04060a'); K.g.restore(); } },
  // the live prompt, clock and answer box, each blown up: header, prompt text, time bar, what's being typed. Returns the bottom edge.
  async panel(cap, i, y, { edge = '#e6b85d', x = 75, w = 860, qw = 240 } = {}) { const m = P.f(cap, i), z = w / 358.8, [qx, qy, , qh] = m.q, zq = Math.min(3.5, 300 / (qh + 8), w / (Math.min(330, qw) + 16)), hq = (qh + 8) * zq, [fx, fy] = m.field;
    K.rect(x - 12, y - 12, w + 24, 112 + hq + 50 + 216 + 48, '#05070b'); K.rect(x - 6, y - 6, w + 12, 112 + hq + 50 + 216 + 36, edge); K.rect(x, y, w, 112 + hq + 50 + 216 + 24, '#0b0f15');
    await P.cut(cap, i, [15.6, m.board[1], 358.8, 46.5], x, y, z); await P.cut(cap, i, [qx - 4, qy - 4, w / zq, qh + 8], x, y + 119, zq); await P.cut(cap, i, [m.segs[0] - 6, m.segs[1] - 3, m.segs[2] + 12, 16], x + 4, y + 119 + hq, (w - 8) / (m.segs[2] + 12));
    K.rect(x, y + 119 + hq + 48, w, 6, edge); const zf = Math.min(4.5, w / (44 + 10 * (CAPS[cap].scores[m.i]?.typed || '').length)); K.rect(x, y + 119 + hq + 54, w, 216, '#05070b'); await P.cut(cap, i, [fx + 6, fy + 4, w / zf, 48], x, y + 119 + hq + 54 + 108 - 24 * zf, zf); return y + 119 + hq + 54 + 216; },
  // the real score tiles, huge, centred on (505, y)
  async score(cap, i, y, z = 5) { const f = P.f(cap, i).flap, b = [f[0] - 4, f[1] - 45, 168, 97]; K.rect(505 - 84 * z - 10, y - 48.5 * z - 10, 168 * z + 20, 97 * z + 20, '#05070b'); await P.cut(cap, i, b, 505 - 84 * z, y - 48.5 * z, z); },
  at: (t, ...keys) => { for (let k = keys.length - 1; k >= 0; k--) if (t >= keys[k][0]) { const [a, f0, b, f1] = keys[k]; return f0 + (f1 - f0) * K.E.clamp((t - a) / (b - a)); } return keys[0][1]; }, // time -> filmed frame
};
