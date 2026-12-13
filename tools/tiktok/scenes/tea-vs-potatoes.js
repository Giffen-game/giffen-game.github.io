// Tea vs potatoes: the camera works along the street. Dearer tea empties the tea queue; dearer potatoes lengthen the potato queue.
(() => {
const { g, E, IMG, W, X } = ENG, A = [], [d0, d1, d2] = VOD;
const v0 = .15, teaHikes = [.45, 1.15, 1.85], pan0 = v0 + d0 + .05, v1 = pan0 + .45, potHikes = [0, .55, 1.1, 1.65].map(x => v1 + .35 + x), v2 = Math.max(v1 + d1 + .15, potHikes[3] + .9), end = v2 + d2 + 1.5;
teaHikes.forEach(t => A.push([t, 'flip', 1], [t + .05, 'cash', .5])); potHikes.forEach(t => A.push([t, 'flip', 1], [t + .05, 'cash', .5]));
A.push([pan0, 'whoosh', .6], [v2 - .05, 'whoosh', .5], [v2 + .55, 'stamp', 1], [v2 + .55, 'giffen', .7]);
const coatsT = ['#7a3a5a', '#2f6b5a', '#46566a'], coatsP = ['#46566a', '#6b4b22', '#2f6b5a', '#7a3a5a', '#3a3a40', '#2b5bb8'];
const TX = 8, SX = 150; // world art x of the tea stall and the potato sack (strip.png is 192 art px wide)
const money = p => '£' + (p / 100).toFixed(2);
function world(t, ox, Y0, s) {
  // sky and skyline above the street, with a little parallax
  g.fillStyle = '#2d5c99'; g.fillRect(0, 0, W, Y0); const ss = s * .9; for (let k = -1; k < 3; k++) g.drawImage(IMG.sky, ox * .5 + k * 180 * ss, Y0 - 60 * ss + 8 * s, 180 * ss, 60 * ss);
  for (let k = 0; k < 3; k++) ENG.img(IMG.strip, ox + k * 192 * s, Y0, s);
  g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 2000); ENG.tile(IMG.wall, 0, Y0 + 48 * s + 6, 6); g.fillStyle = '#06090fcc'; g.fillRect(0, Y0 + 48 * s + 6, W, 2000);
  const P = ENG.pen(ox, Y0, s);
  // tea stall (as on the game's street): TEA sign, striped awning, vendor, urn, counter and chalk price
  const nT = teaHikes.filter(h => t >= h).length, tea = 120 + 40 * nT;
  P(TX + 4, 0, 17, 6, '#5a4430'); P(TX + 5, 0, 15, 5, '#1b2a22'); X.fxText(P, 'TEA', TX + 7, 0, '#f3ecd9');
  for (let i = 0; i < 25; i++) { P(TX + i, 6, 1, 3, (i >> 1) % 2 ? '#f3ecd9' : '#8f1d22'); if (i % 2 === 0) P(TX + i, 9, 1, 1, (i >> 1) % 2 ? '#f3ecd9' : '#8f1d22'); }
  P(TX + 1, 10, 1, 13, '#5a4430'); P(TX + 23, 10, 1, 13, '#5a4430'); ENG.person(ox + (TX + 15) * s, Y0 + 10 * s, s, '#f3ecd9', 0, 1);
  P(TX + 4, 11, 5, 4, '#9aa5b1'); P(TX + 5, 10, 3, 1, '#c3ccd6'); P(TX + 4, 12, 5, 1, '#c3ccd6'); if (Math.floor(t * 6) % 3) P(TX + 6 + Math.floor(t * 6) % 2, 9, 1, 1, '#c3ccd6');
  P(TX, 15, 25, 1, '#8a6a42'); P(TX, 16, 25, 7, '#2f5a3a'); P(TX, 22, 25, 1, '#1d3a26');
  const flipT = h => { const k = h.findLast(x => t >= x); return k === undefined ? 1 : Math.abs(Math.cos(E.clamp((t - k) / .16) * Math.PI)); };
  { const tt = money(tea), tw = X.fxTextW(tt) + 4, bx = TX + Math.floor((25 - tw) / 2), f = flipT(teaHikes); g.save(); g.translate(0, Y0 + 19.5 * s); g.scale(1, Math.max(.08, f)); g.translate(0, -(Y0 + 19.5 * s));
    P(bx, 16, tw, 7, '#5a4430'); P(bx + 1, 17, tw - 2, 5, '#1b2a22'); X.fxText(P, tt, bx + 2, 17, '#f3ecd9'); g.restore(); }
  // tea queue of five: two leave at the first rise, two at the second, the last at the third, walking off to the right
  for (let k = 0; k < 5; k++) { const qx = TX + 28 + k * 5, leaveAt = teaHikes[[2, 1, 1, 0, 0][k]]; let x = qx, step = Math.floor(t * 8 + k) % 2 && t > leaveAt;
    if (t > leaveAt) x = qx + (t - leaveAt) * 22; ENG.person(ox + x * s, Y0 + 16 * s, s, coatsT[k % 5], step || (t < leaveAt && Math.sin(t * 2 + k) > .97), k + 2); }
  // potato sack and its queue: the dearer the sack, the longer the queue; newcomers walk in from the left
  const nP = potHikes.filter(h => t >= h).length, pot = 100 + 40 * nP, sx = SX;
  for (let k = 0; k < 2 + potHikes.length; k++) { const slot = sx - 5 - k * 5, arrive = k < 2 ? -1 : potHikes[k - 2]; if (t < arrive) continue;
    const p = k < 2 ? 1 : E.out(E.seg(t, arrive, arrive + .7)), x = E.lerp(slot - 40, slot, p); ENG.person(ox + x * s, Y0 + 16 * s, s, coatsP[k % 6], p < 1 && Math.floor(t * 8) % 2, k); }
  P(sx + 1, 16, 7, 1, '#7a5a3a'); P(sx, 17, 9, 6, '#8a6a42'); P(sx + 7, 17, 2, 6, '#6b5032'); P(sx + 1, 18, 7, 1, '#5a4430'); P(sx, 22, 9, 1, '#5a4430');
  [[2, 15], [4, 15], [6, 15]].forEach(([dx, dy]) => P(sx + dx, dy, 2, 1, '#c9a064')); P(sx + 3, 14, 2, 1, '#d9b47a'); P(sx + 4, 10, 1, 5, '#6b4b22');
  { const pt = money(pot), pw = X.fxTextW(pt) + 4, px0 = sx + 4 - Math.floor(pw / 2), f = flipT(potHikes); g.save(); g.translate(0, Y0 + 6.5 * s); g.scale(1, Math.max(.08, f)); g.translate(0, -(Y0 + 6.5 * s));
    P(px0, 3, pw, 7, '#090b0e'); P(px0 + 1, 4, pw - 2, 5, '#f3ecd9'); X.fxText(P, pt, px0 + 2, 4, '#8f1d22'); g.restore(); }
  // "+40p" floats up from each sign as it rises
  const floatUp = (hs, wx, wy) => { for (const h of hs) { const p = E.seg(t, h, h + .8); if (p > 0 && p < 1) ENG.text('+40P', ox + wx * s, Y0 + wy * s - 90 * p, { size: 60, col: '#ffd84a', align: 'center', alpha: 1 - p * p }); } };
  floatUp(teaHikes, TX + 34, 12); floatUp(potHikes, sx + 4, 1);
}
function draw(t) {
  ENG.bg('#0b0f15');
  // camera: tea close-up, pan to the potatoes, then stack two bands: tea (stall left, curve right) over potatoes (curve left, queue right)
  const pz = E.inOut(E.seg(t, v2, v2 + .7)), pp = E.inOut(E.seg(t, pan0, pan0 + .6));
  const S1 = 18, S2 = 12, Y1 = 930 - 24 * S1, YA = 560, YB = 1110, MID = 875;
  const s = E.lerp(S1, S2, pz), Y0 = E.lerp(Y1, YB, pz), ox = E.lerp(-E.lerp(TX - 6, SX - 36, pp) * S1, 940 - (SX + 13) * S2, pz);
  g.save(); g.beginPath(); g.rect(0, MID * pz, W, 1920); g.clip(); world(t, ox, Y0, s); g.restore();
  if (pz > 0) { g.save(); g.beginPath(); g.rect(0, 0, W, MID * pz); g.clip(); world(t, 50 - TX * S2, YA - MID * (1 - pz), S2); g.restore();
    g.fillStyle = '#06090f'; g.fillRect(0, MID * pz - 8, W, 16); g.fillStyle = '#e6b85d'; g.fillRect(0, MID * pz - 3, W, 6); }
  if (pz === 1) { ENG.keep('tea stall', 50, YA, 25 * S2, 24 * S2); ENG.keep('potato price', 940 - 19 * S2, YB + 3 * S2, 19 * S2, 7 * S2); }
  // the payoff: two demand curves, drawn as the camera pulls out
  if (t > v2 + .3) {
    const p = E.out(E.seg(t, v2 + .3, v2 + 1.1));
    const chart = (x, y, w, h, title, up, col) => { ENG.panel(x, y, w, h); ENG.text(title, x + w / 2, y + 74, { size: 50, col, align: 'center' });
      const ax = x + 70, ay = y + h - 60, aw = w - 130, ah = h - 170; g.fillStyle = '#8d96a3'; g.fillRect(ax, ay - ah, 6, ah); g.fillRect(ax, ay, aw, 6);
      ENG.text('P', ax - 34, ay - ah + 24, { f: 'tx', size: 34, shadow: false, col: '#8d96a3' }); ENG.text('Q', ax + aw - 4, ay + 44, { f: 'tx', size: 34, shadow: false, col: '#8d96a3' });
      for (let i = 0; i <= 20 * p; i++) { const u = i / 20, yy = up ? ay - 16 - u * (ah - 24) : ay - ah + 8 + u * (ah - 24); g.fillStyle = col; g.fillRect(ax + 16 + u * (aw - 40) - 6, yy - 6, 14, 14); }
      if (p > .9) ENG.text('D', ax + aw - 10, up ? ay - ah + 20 : ay - 22, { size: 40, col }); ENG.keep('chart', x, y, w, h); };
    chart(560, 395, 380, 455, 'TEA', false, '#7fd6ff'); chart(50, 895, 365, 485, 'POTATOES', true, '#ffd84a');
    const sp = E.seg(t, v2 + .55, v2 + .75); if (sp > 0) { g.save(); g.translate(232, 1335); g.rotate(-.08); const sc = 2 - E.out(sp); g.scale(sc, sc);
      g.fillStyle = '#06090f'; g.fillRect(-196, -46, 392, 84); g.fillStyle = '#ffd84a'; g.fillRect(-188, -40, 376, 72); g.fillStyle = '#0b0f15'; g.fillRect(-180, -32, 360, 56);
      ENG.text('GIFFEN GOOD', 0, 14, { size: 40, col: '#ffd84a', align: 'center', shadow: false }); g.restore(); }
  }
  ENG.hook(t, t < v2 ? 'Why does the queue get LONGER when the price goes UP?' : "That's a Giffen good", '', t < v2 ? -1 : v2);
  ENG.watermark();
}
window.SCENE = { dur: end, audio: A, voAt: [v0, v1, v2], draw };
})();
