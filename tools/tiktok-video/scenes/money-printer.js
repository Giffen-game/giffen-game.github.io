// Money printer, opening mid-eruption. Paced to George's lines:
//   "Print money, and everyone's rich?"   the vault press is already pouring notes; the traders cheer
//   "Not quite."                          the press grinds to a halt, the hook flips to "...NOT QUITE."; the tags appear
//   "Your wallet doubles,"                the wallet's reel spins and lands on £20 (x2) on "doubles"
//   "but so does every price."            the three price reels spin and land on double, on "does", "every" and "price"
//   "That's inflation."                   the INFLATION stamp: twice the money, twice the prices, no richer
// While a reel spins it is grey and dimmed (it never shows a readable wrong price). Notes drift down the whole video.
// Economics: with the same goods and twice the money (spending at the same pace), prices double: the quantity theory.
(() => {
const { g, E, IMG, W } = ENG, A = [], [d0, d1, d2, d3, d4] = VOD, [, , w2, w3] = VOW;
const v0 = .1, v1 = v0 + d0 + .2, v2 = v1 + d1 + .15, v3 = v2 + d2 + .05, v4 = v3 + d3 + .15, end = v4 + d4 + 1.2;
const STOP = v1 + .05, wordAt = (ws, re, t0, i) => t0 + (ws.find(w => re.test(w.w)) || ws[Math.min(i, ws.length - 1)]).s;
const WALLET = { name: 'YOUR WALLET', was: 1000, spin: v2, land: wordAt(w2, /doubles/i, v2, 2) };
const TAGS = [['TEA', 120, /does/i, 2], ['POTATOES', 100, /every/i, 3], ['BUS FARE', 200, /price/i, 4]].map(([name, was, re, i]) => ({ name, was, spin: v3, land: wordAt(w3, re, v3, i) }));
const STAMP = v4 + .1;
A.push([0, 'cash', .7], [STOP, 'low', 1], [STAMP, 'stamp', 1], [STAMP, 'low', .6]);
for (let k = 0; k * .11 < STOP; k++) A.push([k * .11, 'flip', .3]);
for (const r of [WALLET, ...TAGS]) { for (let x = r.spin; x < r.land - .05; x += .09) if (r === WALLET || r === TAGS[0] || x > TAGS[0].land) A.push([x, 'tick', .3]); A.push([r.land, 'cash', .8], [r.land, 'land', .6]); }
const R = ENG.rng(42), notes = [], rain = [];
for (let i = 0; i < 220; i++) notes.push({ t0: -2 + i * .012, vx: -420 + R() * 840, vy: -900 - R() * 900, w: R() * 6, k: R() * 6 });
for (let i = 0; i < 60; i++) rain.push({ x: R() * W, y: R() * 2200, v: 140 + R() * 160, k: R() * 6, s: .6 + R() * .5 });
function note(x, y, a, s = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = '#2f7a3a'; g.fillRect(-27, -15, 54, 30); g.fillStyle = '#6fbf73'; g.fillRect(-21, -9, 42, 18); g.fillStyle = '#2f7a3a'; g.fillRect(-6, -6, 12, 12); g.restore(); }
const money = p => '£' + (p / 100).toFixed(p >= 1000 ? 0 : 2); // wallet in whole pounds, prices in pence
const PZ = 18, OX = 505 - 14 * PZ, OY = 1000 - 39 * PZ, TRAY = [OX + 25 * PZ, OY + 32 * PZ];
// a tag with a slot-machine reel: the old price, a grey dimmed blur while it spins, then double, in red, with "x2"
function tag(t, r, x, y, w, h, size, delay = 0) {
  const p = E.back(E.seg(t, v1 + .1 + delay, v1 + .35 + delay)); if (p <= 0) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); g.translate(-(x + w / 2), -(y + h / 2));
  const landed = t >= r.land, spinning = t >= r.spin && !landed;
  ENG.panel(x, y, w, h, landed ? '#1f0c0c' : '#0b0f15', 4); ENG.text(r.name, x + w / 2, y + 50, { size: r.name.length > 8 ? 28 : 34, col: '#e6b85d', align: 'center' });
  const wx = x + 16, wy = y + 66, ww = w - 32, wh = size * 1.5;
  g.fillStyle = spinning ? '#8d96a3' : '#f3ecd9'; g.fillRect(wx, wy, ww, wh);
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  if (!spinning) { const b = landed ? 12 * Math.sin(E.seg(t, r.land, r.land + .25) * Math.PI) : 0; ENG.text(money(landed ? r.was * 2 : r.was), x + w / 2, wy + wh / 2 + size * .36 + b, { size, col: landed ? '#8f1d22' : '#1b1206', align: 'center', shadow: false }); }
  else { const sp = (t - r.spin) * 2600, step = size * 1.1; for (let k = -1; k < 3; k++) { const yy = wy + wh / 2 + size * .36 - (sp % step) + (k - .5) * step; ENG.text('£' + '8'.repeat(String(r.was).length - 2), x + w / 2, yy, { size, col: '#3a4150', align: 'center', shadow: false, alpha: .45 }); } }
  g.restore(); g.fillStyle = '#06090f66'; g.fillRect(wx, wy, ww, 10); g.fillRect(wx, wy + wh - 10, ww, 10);
  if (landed) ENG.text('▲ ×2', x + w / 2, y + h - 26, { size: 46, col: '#ff5a4f', align: 'center' });
  g.restore(); ENG.keep(r.name, x, y, w, h);
}
function draw(t) {
  ENG.bg('#06090f'); const on = t < STOP, after = E.seg(t, STOP, STOP + .4);
  const [sx, sy] = [ENG.shake(t, -.2, 16, .5), ENG.shake(t, STOP, 10), ...[WALLET, ...TAGS].map(r => ENG.shake(t, r.land, 8, .2)), ENG.shake(t, STAMP, 18)].reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
  const z = 1.08 - .08 * E.out(E.seg(t, 0, .5)) + .05 * E.inOut(E.seg(t, STOP, end)), fy = 760;
  g.setTransform(z, 0, 0, z, 505 * (1 - z) + sx, fy * (1 - z) + sy);
  // the vault with the press (the game's vault press, drawn big): roller and cog turn, lamp blinks while it runs
  ENG.img(IMG.vault, -180, 1000 - 74 * 9, 9); g.fillStyle = '#06090f99'; g.fillRect(-100, 0, W + 200, 2000); ENG.tile(IMG.wall, 0, 1000, 6); g.fillStyle = '#06090fd8'; g.fillRect(-100, 1000, W + 200, 1000);
  { const p = ENG.pen(OX, OY, PZ), f = Math.floor(on ? t * 18 : STOP * 18), kick = on ? Math.sin(t * 60) * 4 : 0; g.save(); g.translate(kick, 0);
    p(-1, 39, 24, 1, '#06090fcc'); p(1, 36, 2, 3, '#1a222d'); p(19, 36, 2, 3, '#1a222d'); p(0, 22, 22, 14, '#46566a'); p(1, 23, 20, 12, '#26303c'); p(0, 22, 22, 1, '#6e7f92');
    p(3, 24, 16, 5, '#8d9aa8'); for (let i = 0; i < 16; i++) if ((i + f) % 4 === 0) p(3 + i, 24, 1, 5, '#5d6b7a'); p(3, 29, 16, 1, '#06090f');
    p(4, 31, 14, 3, '#e6b85d'); p(5, 32, 12, 1, '#aa793e'); p(17, 17, 5, 5, '#aa793e'); p(18 + (f % 2), 18, 2, 3, '#6b4b22'); p(18, 18 + (f % 2), 3, 1, '#6b4b22');
    p(2, 25, 1, 1, on && f % 4 < 2 ? '#39d353' : on ? '#1d5a2a' : '#8f1d22'); p(22, 33, 6, 1, '#aa793e'); p(23, 32, 4, 1, '#6fbf73'); g.restore(); }
  for (let k = 0; k < 4; k++) { const x = [100, 165, 790, 855][k], jump = on ? Math.max(0, Math.sin(t * 11 + k * 1.7)) * 60 : 0;
    ENG.person(x, 916 - jump, 12, ['#2b5bb8', '#8f1d22', '#3a6b3a', '#7a3a5a'][k], on && Math.floor(t * 8 + k) % 2, k); if (on) note(x + 18, 900 - jump, .3 * Math.sin(t * 7 + k), .8); }
  // once the tags are up, the press and traders sink into the dark
  if (after > 0) { g.fillStyle = `rgba(6,9,15,${.55 * after})`; g.fillRect(-100, 0, W + 200, 2000); }
  // notes: mid-eruption at frame 0; then a slow drift of notes down the whole screen, all the way to the end
  for (const n of notes) { if (n.t0 > STOP) continue; const dt = t - n.t0; if (dt < 0 || dt > 3.2) continue;
    const x = TRAY[0] + n.vx * dt + Math.sin(dt * 5 + n.k) * 30, y = TRAY[1] + n.vy * dt + 900 * dt * dt; if (y > 1500) continue; note(x, y, Math.round((n.w + dt * 6) * 2) / 2); }
  for (const n of rain) { const y = (n.y + n.v * t) % 2200 - 140; note(n.x + Math.sin(t * 1.5 + n.k) * 40, y, Math.round((n.k + t * 2) * 2) / 2, n.s); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  tag(t, WALLET, 90, 556, 830, 262, 90);
  TAGS.forEach((r, i) => tag(t, r, 90 + i * 284, 950, 262, 290, 66, .1 + i * .08));
  if (t >= STAMP) { const sp = E.seg(t, STAMP, STAMP + .18); g.save(); g.translate(505, 884); g.rotate(-.06); const sc = 2.4 - 1.4 * E.out(sp); g.scale(sc, sc);
    g.fillStyle = '#06090f'; g.fillRect(-300, -62, 600, 118); g.fillStyle = '#ff5a4f'; g.fillRect(-290, -52, 580, 98); g.fillStyle = '#0b0f15'; g.fillRect(-278, -40, 556, 74);
    ENG.text('INFLATION', 0, 22, { size: 72, col: '#ff5a4f', align: 'center', shadow: false }); g.restore(); if (sp >= 1) ENG.keep('stamp', 505 - 300, 822, 600, 118); }
  if (t < v1) ENG.bigHook(t, ['PRINT MONEY =', "EVERYONE'S RICH?"], 312, { size: 84, t0: -1 });
  else ENG.bigHook(t, ['...NOT QUITE.'], 312, { size: 96, t0: v1, col: '#ff5a4f' });
  ENG.watermark();
}
window.SCENE = { dur: end, audio: A, voAt: [v0, v1, v2, v3, v4], draw };
})();
