// Money printer: notes pour out of the vault press, the camera rises with them to the street, and every price climbs.
(() => {
const { g, E, IMG, W, X } = ENG, A = [], [d0, d1, d2] = VOD;
const v0 = .15, pan0 = v0 + d0 + .55, pan1 = pan0 + .9, v1 = pan1 - .2, rise0 = v1 + .25, rise1 = v1 + d1, v2 = rise1 + .15, end = v2 + Math.max(d2, .5) + .3;
const S = 9, SS = 14, SKY = 0, STREET = 0, UNDER = 48 * SS, VAULT = UNDER + 42 * S; // world y of each layer (device px at S)
const camAt = t => E.lerp(520 - VAULT, 540, E.inOut(E.seg(t, pan0, pan1)));
A.push([v0, 'pop', .6], [pan0, 'whoosh', .8], [v2 + .15, 'stamp', 1], [v2 + .15, 'low', .8]);
for (let k = 0; v0 + .2 + k * .11 < pan0 + .3; k++) A.push([v0 + .2 + k * .11, 'flip', .35]);
for (let k = 0; rise0 + k * .16 < rise1; k++) A.push([rise0 + k * .16, 'tick', .5]);
const R = ENG.rng(42), notes = [];
for (let i = 0; i < 160; i++) notes.push({ t0: v0 + .2 + i * .02 * (1 - i / 400), vx: -120 + R() * 360, vy: -500 - R() * 700, w: R() * 6, k: R() * 6 });
const rain = []; for (let i = 0; i < 70; i++) rain.push({ x: R() * W, t0: pan1 - .3 + R() * 2.4, v: 300 + R() * 300, k: R() * 6 });
function note(x, y, a) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#2f7a3a'; g.fillRect(-27, -15, 54, 30); g.fillStyle = '#6fbf73'; g.fillRect(-21, -9, 42, 18); g.fillStyle = '#2f7a3a'; g.fillRect(-6, -6, 12, 12); g.restore(); }
const money = p => '£' + (p / 100).toFixed(2);
function draw(t) {
  ENG.bg('#0b0f15'); const cam = camAt(t);
  // sky above the street, the street, the ground, then the vault
  g.fillStyle = '#2d5c99'; g.fillRect(0, 0, W, Math.max(0, cam + 8 * SS)); g.drawImage(IMG.sky, -200, cam - 60 * 9 + 8 * SS, 180 * 9, 60 * 9);
  ENG.img(IMG.strip, -30 * SS, cam + STREET, SS);
  ENG.img(IMG.street, -20 * S, cam + UNDER, S, 0, 42, 192, 42);
  ENG.img(IMG.vault, -14 * S, cam + VAULT, S);
  // tea stall and potato sack on the street, prices climbing 1p at a time
  const rp = E.inOut(E.seg(t, rise0, rise1)), tea = Math.round(120 + 60 * rp), pot = Math.round(100 + 50 * rp), P = ENG.pen(0, cam, SS), TX = 2, SX = 48;
  P(TX + 4, 0, 17, 6, '#5a4430'); P(TX + 5, 0, 15, 5, '#1b2a22'); X.fxText(P, 'TEA', TX + 7, 0, '#f3ecd9');
  for (let i = 0; i < 25; i++) { P(TX + i, 6, 1, 3, (i >> 1) % 2 ? '#f3ecd9' : '#8f1d22'); if (i % 2 === 0) P(TX + i, 9, 1, 1, (i >> 1) % 2 ? '#f3ecd9' : '#8f1d22'); }
  P(TX + 1, 10, 1, 13, '#5a4430'); P(TX + 23, 10, 1, 13, '#5a4430'); ENG.person((TX + 15) * SS, cam + 10 * SS, SS, '#f3ecd9', 0, 1);
  P(TX + 4, 11, 5, 4, '#9aa5b1'); P(TX + 5, 10, 3, 1, '#c3ccd6'); P(TX + 4, 12, 5, 1, '#c3ccd6'); P(TX, 15, 25, 1, '#8a6a42'); P(TX, 16, 25, 7, '#2f5a3a'); P(TX, 22, 25, 1, '#1d3a26');
  { const tt = money(tea), tw = X.fxTextW(tt) + 4, bx = TX + Math.floor((25 - tw) / 2); P(bx, 16, tw, 7, '#5a4430'); P(bx + 1, 17, tw - 2, 5, '#1b2a22'); X.fxText(P, tt, bx + 2, 17, rp > 0 && rp < 1 ? '#ffd84a' : '#f3ecd9'); }
  ['#7a3a5a'].forEach((c, k) => ENG.person((TX + 28 + k * 5) * SS, cam + 16 * SS, SS, c, 0, k + 2));
  [0, 1].forEach(k => ENG.person((SX - 5 - k * 5) * SS, cam + 16 * SS, SS, ['#46566a', '#6b4b22', '#2f6b5a'][k], 0, k));
  P(SX + 1, 16, 7, 1, '#7a5a3a'); P(SX, 17, 9, 6, '#8a6a42'); P(SX + 7, 17, 2, 6, '#6b5032'); P(SX + 1, 18, 7, 1, '#5a4430'); P(SX, 22, 9, 1, '#5a4430'); P(SX + 4, 10, 1, 5, '#6b4b22');
  [[2, 15], [4, 15], [6, 15]].forEach(([dx, dy]) => P(SX + dx, dy, 2, 1, '#c9a064'));
  { const pt = money(pot), pw = X.fxTextW(pt) + 4, px0 = SX + 4 - Math.floor(pw / 2); P(px0, 3, pw, 7, '#090b0e'); P(px0 + 1, 4, pw - 2, 5, '#f3ecd9'); X.fxText(P, pt, px0 + 2, 4, '#8f1d22'); }
  if (t > rise0 && t < pan1 + 6) { ENG.keep('tea price', (TX + 4) * SS, cam + 16 * SS, 17 * SS, 7 * SS); ENG.keep('potato price', (SX - 7) * SS, cam + 3 * SS, 22 * SS, 7 * SS); }
  // little red arrows over both prices while they climb
  if (rp > 0 && rp < 1) for (const [x, y] of [[TX + 12, 13], [SX + 4, 0]]) { const b = Math.floor(t * 6) % 2 * 10; ENG.text('▲', x * SS, cam + y * SS - 10 - b, { size: 56, col: '#ff5a4f', align: 'center' }); }
  // the printing press (the game's vault press, drawn big): roller and cog turn, lamp blinks
  { const pz = 12, ox = 150, oy = cam + VAULT + 74 * S - 39 * pz, p = ENG.pen(ox, oy, pz), f = Math.floor(t * (t > v0 ? 18 : 4)), on = t > v0 && t < pan1 + .5;
    const kick = on ? Math.sin(t * 60) * 3 : 0; g.save(); g.translate(kick, 0);
    p(-1, 39, 24, 1, '#06090fcc'); p(1, 36, 2, 3, '#1a222d'); p(19, 36, 2, 3, '#1a222d'); p(0, 22, 22, 14, '#46566a'); p(1, 23, 20, 12, '#26303c'); p(0, 22, 22, 1, '#6e7f92');
    p(3, 24, 16, 5, '#8d9aa8'); for (let i = 0; i < 16; i++) if ((i + f) % 4 === 0) p(3 + i, 24, 1, 5, '#5d6b7a'); p(3, 29, 16, 1, '#06090f');
    p(4, 31, 14, 3, '#e6b85d'); p(5, 32, 12, 1, '#aa793e'); p(17, 17, 5, 5, '#aa793e'); p(18 + (f % 2), 18, 2, 3, '#6b4b22'); p(18, 18 + (f % 2), 3, 1, '#6b4b22');
    p(2, 25, 1, 1, on && f % 4 < 2 ? '#39d353' : '#1d5a2a'); p(22, 33, 6, 1, '#aa793e'); p(23, 32, 4, 1, '#6fbf73'); g.restore();
    // notes fly out of the tray and up towards the street
    for (const n of notes) { const dt = t - n.t0; if (dt < 0 || dt > 2.6) continue; const x = ox + 25 * pz + n.vx * dt + Math.sin(dt * 5 + n.k) * 30, y = oy + 32 * pz + n.vy * dt - 260 * dt * dt * (t > pan0);
      note(x, y, Math.round((n.w + dt * 6) * 2) / 2); } }
  // notes rain down on the street once we're up there
  for (const n of rain) { const dt = t - n.t0; if (dt < 0) continue; const y = -60 + n.v * dt; if (y > 1500) continue; note(n.x + Math.sin(dt * 3 + n.k) * 40, y, Math.round((n.k + dt * 4) * 2) / 2); }
  // big price cards: the payoff, counting up with the street prices
  if (t > rise0 - .1) { const cp = E.back(E.seg(t, rise0 - .1, rise0 + .2));
    const card = (x, name, now, was) => { const w = 420, h = 250, y = 1150; g.save(); g.translate(x + w / 2, y + h / 2); g.scale(cp, cp); g.translate(-(x + w / 2), -(y + h / 2));
      ENG.panel(x, y, w, h); ENG.text(name, x + 36, y + 62, { size: 38, col: '#e6b85d' }); ENG.text(money(now), x + 36, y + 150, { size: 92, col: '#f3ecd9' });
      ENG.text('▲ +' + (now - was) + 'P', x + 36, y + 216, { size: 46, col: '#ff5a4f' }); g.restore(); ENG.keep(name, x, y, w, h); };
    card(70, 'TEA', tea, 120); card(510, 'POTATOES', pot, 100); }
  if (t > v2) { const sp = E.seg(t, v2 + .15, v2 + .33); if (sp > 0) { g.save(); g.translate(540, 930); g.rotate(-.08); const sc = 2.6 - 1.4 * E.out(sp); g.scale(sc, sc);
    g.fillStyle = '#06090f'; g.fillRect(-250, -60, 500, 110); g.fillStyle = '#ff5a4f'; g.fillRect(-242, -52, 484, 94); g.fillStyle = '#0b0f15'; g.fillRect(-232, -42, 464, 74);
    ENG.text('INFLATION', 0, 20, { size: 60, col: '#ff5a4f', align: 'center', shadow: false }); g.restore(); ENG.keep('stamp', 540 - 250, 870, 500, 110); } }
  ENG.hook(t, t < v2 ? 'What happens if you print more money?' : 'More money, same goods', '', t < v2 ? -1 : v2);
  ENG.watermark();
}
window.SCENE = { dur: end, audio: A, voAt: [v0, v1, v2], draw };
})();
