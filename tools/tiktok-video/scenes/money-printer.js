// Money printer, opening mid-eruption. Paced to George's lines:
//   "Print money, and everyone's rich?"     the vault press is already pouring notes; the traders cheer
//   "Not quite."                            the press grinds to a halt, the hook flips to "...NOT QUITE."
//   "Same goods, more money chasing them."  three price tags appear and their reels start spinning
//   "So every price goes up."               the reels land one by one on double the price
//   "That's inflation."                     the INFLATION stamp
// Economics: with the same goods and twice the money (spending at the same pace), prices double: the quantity theory.
(() => {
const { g, E, IMG, W } = ENG, A = [], [d0, d1, d2, d3, d4] = VOD, w3 = VOW[3];
const v0 = .1, v1 = v0 + d0 + .2, v2 = v1 + d1 + .15, v3 = v2 + d2 + .1, v4 = v3 + d3 + .15, end = v4 + d4 + 1.1;
const STOP = v1 + .05, TAGS = [['TEA', 120], ['POTATOES', 100], ['BUS FARE', 200]];
// the reels land on "every", "price" and "up"
const LAND = [1, 2, 4].map(i => v3 + (w3[Math.min(i, w3.length - 1)] || w3.at(-1)).s), STAMP = v4 + .1;
A.push([0, 'cash', .7], [STOP, 'low', 1], [STAMP, 'stamp', 1], [STAMP, 'low', .6]);
for (let k = 0; k * .11 < STOP; k++) A.push([k * .11, 'flip', .3]);
for (let k = 0; v2 + k * .09 < LAND[2]; k++) A.push([v2 + k * .09, 'tick', .35]);
LAND.forEach(t => A.push([t, 'cash', .8], [t, 'land', .6]));
const R = ENG.rng(42), notes = [];
for (let i = 0; i < 220; i++) notes.push({ t0: -2 + i * .012, vx: -420 + R() * 840, vy: -900 - R() * 900, w: R() * 6, k: R() * 6 });
function note(x, y, a, s = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = '#2f7a3a'; g.fillRect(-27, -15, 54, 30); g.fillStyle = '#6fbf73'; g.fillRect(-21, -9, 42, 18); g.fillStyle = '#2f7a3a'; g.fillRect(-6, -6, 12, 12); g.restore(); }
const money = p => '£' + (p / 100).toFixed(2);
const PZ = 18, OX = 505 - 14 * PZ, OY = 1000 - 39 * PZ, TRAY = [OX + 25 * PZ, OY + 32 * PZ];
// a price tag with a slot-machine reel: old price, then a spin from v2, landing on double at its time
function tag(t, i, [name, was]) {
  const w = 262, h = 222, x = 90 + i * 284, y = 1024, p = E.back(E.seg(t, v1 + .1 + i * .08, v1 + .35 + i * .08)); if (p <= 0) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); g.translate(-(x + w / 2), -(y + h / 2));
  ENG.panel(x, y, w, h, '#0b0f15', 4); ENG.text(name, x + w / 2, y + 52, { size: name.length > 6 ? 26 : 32, col: '#e6b85d', align: 'center' });
  const wx = x + 18, wy = y + 70, ww = w - 36, wh = 96, landed = t >= LAND[i];
  g.fillStyle = '#f3ecd9'; g.fillRect(wx, wy, ww, wh);
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  if (t < v2 || landed) { const b = landed ? 14 * Math.sin(E.seg(t, LAND[i], LAND[i] + .25) * Math.PI) : 0; ENG.text(money(landed ? was * 2 : was), x + w / 2, wy + 72 + b, { size: 58, col: landed ? '#8f1d22' : '#1b1206', align: 'center', shadow: false }); }
  else { const sp = (t - v2) * 2400, step = 70; for (let k = -1; k < 3; k++) { const n = Math.floor(sp / step) + k, yy = wy + 72 - (sp % step) + k * step; ENG.text(money(was + ((n * 37) % 25) * 10), x + w / 2, yy, { size: 58, col: '#1b1206', align: 'center', shadow: false, alpha: .7 }); } }
  g.restore(); g.fillStyle = '#06090f55'; g.fillRect(wx, wy, ww, 10); g.fillRect(wx, wy + wh - 10, ww, 10);
  if (landed) ENG.text('▲ ×2', x + w / 2, y + h - 22, { size: 36, col: '#ff5a4f', align: 'center' });
  g.restore(); ENG.keep(name, x, y, w, h);
}
function draw(t) {
  ENG.bg('#06090f'); const on = t < STOP, [sx, sy] = [ENG.shake(t, -.2, 16, .5), ENG.shake(t, STOP, 10), ...LAND.map(l => ENG.shake(t, l, 8, .2)), ENG.shake(t, STAMP, 18)].reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
  const z = 1.08 - .08 * E.out(E.seg(t, 0, .5)) + .04 * E.inOut(E.seg(t, STOP, end)), fy = 760;
  g.setTransform(z, 0, 0, z, 505 * (1 - z) + sx, fy * (1 - z) + sy);
  // the vault, dimmed, with the press (the game's vault press, drawn big): roller and cog turn, lamp blinks while it runs
  ENG.img(IMG.vault, -180, 1000 - 74 * 9, 9); g.fillStyle = '#06090f99'; g.fillRect(-100, 0, W + 200, 2000); ENG.tile(IMG.wall, 0, 1000, 6); g.fillStyle = '#06090fd8'; g.fillRect(-100, 1000, W + 200, 1000);
  { const p = ENG.pen(OX, OY, PZ), f = Math.floor(on ? t * 18 : STOP * 18), kick = on ? Math.sin(t * 60) * 4 : 0; g.save(); g.translate(kick, 0);
    p(-1, 39, 24, 1, '#06090fcc'); p(1, 36, 2, 3, '#1a222d'); p(19, 36, 2, 3, '#1a222d'); p(0, 22, 22, 14, '#46566a'); p(1, 23, 20, 12, '#26303c'); p(0, 22, 22, 1, '#6e7f92');
    p(3, 24, 16, 5, '#8d9aa8'); for (let i = 0; i < 16; i++) if ((i + f) % 4 === 0) p(3 + i, 24, 1, 5, '#5d6b7a'); p(3, 29, 16, 1, '#06090f');
    p(4, 31, 14, 3, '#e6b85d'); p(5, 32, 12, 1, '#aa793e'); p(17, 17, 5, 5, '#aa793e'); p(18 + (f % 2), 18, 2, 3, '#6b4b22'); p(18, 18 + (f % 2), 3, 1, '#6b4b22');
    p(2, 25, 1, 1, on && f % 4 < 2 ? '#39d353' : on ? '#1d5a2a' : '#8f1d22'); p(22, 33, 6, 1, '#aa793e'); p(23, 32, 4, 1, '#6fbf73'); g.restore(); }
  // traders either side, jumping with notes while it prints, standing still after
  for (let k = 0; k < 4; k++) { const x = [100, 165, 790, 855][k], jump = on ? Math.max(0, Math.sin(t * 11 + k * 1.7)) * 60 : 0;
    ENG.person(x, 916 - jump, 12, ['#2b5bb8', '#8f1d22', '#3a6b3a', '#7a3a5a'][k], on && Math.floor(t * 8 + k) % 2, k); if (on) note(x + 18, 900 - jump, .3 * Math.sin(t * 7 + k), .8); }
  // notes: already mid-eruption at frame 0; once the press stops they only fall
  for (const n of notes) { if (n.t0 > STOP) continue; const dt = t - n.t0; if (dt < 0 || dt > 3.2) continue;
    const x = TRAY[0] + n.vx * dt + Math.sin(dt * 5 + n.k) * 30, y = TRAY[1] + n.vy * dt + 900 * dt * dt; if (y > 1500) continue; note(x, y, Math.round((n.w + dt * 6) * 2) / 2); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  TAGS.forEach((tg, i) => tag(t, i, tg));
  if (t >= STAMP) { const sp = E.seg(t, STAMP, STAMP + .18); g.save(); g.translate(505, 760); g.rotate(-.08); const sc = 2.4 - 1.4 * E.out(sp); g.scale(sc, sc);
    g.fillStyle = '#06090f'; g.fillRect(-300, -70, 600, 130); g.fillStyle = '#ff5a4f'; g.fillRect(-290, -60, 580, 110); g.fillStyle = '#0b0f15'; g.fillRect(-278, -48, 556, 86);
    ENG.text('INFLATION', 0, 24, { size: 76, col: '#ff5a4f', align: 'center', shadow: false }); g.restore(); if (sp >= 1) ENG.keep('stamp', 505 - 300, 690, 600, 140); }
  if (t < v1) ENG.bigHook(t, ['PRINT MONEY =', "EVERYONE'S RICH?"], 312, { size: 84, t0: -1 });
  else ENG.bigHook(t, ['...NOT QUITE.'], 312, { size: 96, t0: v1, col: '#ff5a4f' });
  ENG.watermark();
}
window.SCENE = { dur: end, audio: A, voAt: [v0, v1, v2, v3, v4], draw };
})();
