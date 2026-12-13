// Tea vs potatoes, split screen from frame 0: the same 40p rises hit both at once. The tea queue empties; the potato
// queue grows. Live queue counters, then each demand curve draws in. Voice: George.
(() => {
const { g, E, IMG, W, X } = ENG, A = [], [d0, d1, d2] = VOD;
const HIKES = [.3, .95, 1.6], teaHikes = HIKES, potHikes = HIKES;
const v0 = .1, v1 = v0 + d0 + .15, v2 = Math.max(v1 + d1 + .15, 3.2), end = v2 + d2 + 1.4;
HIKES.forEach(t => A.push([t, 'flip', 1], [t + .04, 'cash', .6]));
A.push([2.3, 'whoosh', .5], [v2 + .1, 'stamp', 1], [v2 + .1, 'giffen', .7]);
const coatsT = ['#7a3a5a', '#2f6b5a', '#46566a', '#6b4b22', '#2b5bb8'], coatsP = ['#46566a', '#6b4b22', '#2f6b5a', '#7a3a5a', '#3a3a40', '#2b5bb8'];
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
  for (let k = 0; k < 2 + 2 * potHikes.length; k++) { const slot = sx - 5 - k * 5, arrive = k < 2 ? -1 : potHikes[(k - 2) >> 1] + ((k - 2) & 1) * .12; if (t < arrive) continue;
    const p = k < 2 ? 1 : E.out(E.seg(t, arrive, arrive + .6)), x = E.lerp(slot - 30, slot, p); ENG.person(ox + x * s, Y0 + 16 * s, s, coatsP[k % 6], p < 1 && Math.floor(t * 8) % 2, k); }
  P(sx + 1, 16, 7, 1, '#7a5a3a'); P(sx, 17, 9, 6, '#8a6a42'); P(sx + 7, 17, 2, 6, '#6b5032'); P(sx + 1, 18, 7, 1, '#5a4430'); P(sx, 22, 9, 1, '#5a4430');
  [[2, 15], [4, 15], [6, 15]].forEach(([dx, dy]) => P(sx + dx, dy, 2, 1, '#c9a064')); P(sx + 3, 14, 2, 1, '#d9b47a'); P(sx + 4, 10, 1, 5, '#6b4b22');
  { const pt = money(pot), pw = X.fxTextW(pt) + 4, px0 = sx + 4 - Math.floor(pw / 2), f = flipT(potHikes); g.save(); g.translate(0, Y0 + 6.5 * s); g.scale(1, Math.max(.08, f)); g.translate(0, -(Y0 + 6.5 * s));
    P(px0, 3, pw, 7, '#090b0e'); P(px0 + 1, 4, pw - 2, 5, '#f3ecd9'); X.fxText(P, pt, px0 + 2, 4, '#8f1d22'); g.restore(); }
  // "+40p" floats up from each sign as it rises
  const floatUp = (hs, wx, wy) => { for (const h of hs) { const p = E.seg(t, h, h + .8); if (p > 0 && p < 1) ENG.text('+40P', ox + wx * s, Y0 + wy * s - 90 * p, { size: 60, col: '#ffd84a', align: 'center', alpha: 1 - p * p }); } };
  floatUp(teaHikes, TX + 34, 12); floatUp(potHikes, sx + 4, 1);
}
// how many are queueing at time t
const teaQ = t => 5 - [2, 1, 1, 0, 0].filter(h => t > teaHikes[h] + .35).length;
const potQ = t => 2 + Array.from({ length: 6 }, (_, k) => potHikes[k >> 1] + (k & 1) * .12).filter(a => t > a + .35).length;
// a panel with the live queue count; at the end the demand curve draws in below it
function counter(x, y, t, title, n, up, col) {
  const w = 270, h = 210; ENG.panel(x, y, w, h, '#0b0f15', 4);
  ENG.text(title, x + 26, y + 46, { size: 30, col }); ENG.text(String(n), x + 26, y + 118, { size: 70, col: '#f3ecd9' }); ENG.text('IN THE QUEUE', x + 80, y + 104, { size: 19, col: '#8d96a3' });
  const p = E.out(E.seg(t, 2.3, 2.9)); if (p > 0) { const ax = x + 40, ay = y + h - 26, aw = w - 80, ah = 70; g.fillStyle = '#8d96a3'; g.fillRect(ax, ay - ah, 4, ah); g.fillRect(ax, ay, aw, 4);
    for (let i = 0; i <= 14 * p; i++) { const u = i / 14, yy = up ? ay - 8 - u * (ah - 14) : ay - ah + 6 + u * (ah - 14); g.fillStyle = col; g.fillRect(ax + 10 + u * (aw - 24) - 5, yy - 5, 10, 10); }
    if (p > .9) ENG.text('D', ax + aw + 6, up ? ay - ah + 14 : ay - 4, { size: 26, col }); }
  ENG.keep(title, x, y, w, h);
}
function draw(t) {
  ENG.bg('#0b0f15');
  const S2 = 22, TOP = 512, MID = 914, YA = TOP - 6 * S2, YB = MID - 3 * S2, [sx, sy] = HIKES.reduce((a, h) => { const s = ENG.shake(t, h, 7, .25); return [a[0] + s[0], a[1] + s[1]]; }, [0, 0]);
  g.drawImage(IMG.sky, -240, TOP + 40 - 60 * 9, 180 * 9, 60 * 9); g.drawImage(IMG.sky, -240 + 180 * 9, TOP + 40 - 60 * 9, 180 * 9, 60 * 9);
  // two bands: tea on top, potatoes below, each its own camera on the same street
  g.save(); g.beginPath(); g.rect(0, TOP, W, MID - 6 - TOP); g.clip(); g.translate(sx, sy); world(t, 95 - TX * S2, YA, S2); g.restore();
  g.save(); g.beginPath(); g.rect(0, MID - 6, W, 1376 - MID + 6); g.clip(); g.translate(sx, sy); world(t, 915 - (SX + 13) * S2, YB, S2); g.restore();
  g.fillStyle = '#06090f'; g.fillRect(0, MID - 12, W, 14); g.fillStyle = '#e6b85d'; g.fillRect(0, MID - 8, W, 5); g.fillRect(0, 1376, W, 5);
  ENG.keep('tea price', 95 + 4 * S2, YA + 16 * S2, 17 * S2, 7 * S2); ENG.keep('potato price', 915 - 19 * S2, YB + 3 * S2, 19 * S2, 7 * S2);
  counter(648, TOP + 10, t, 'TEA', teaQ(t), false, '#7fd6ff'); counter(95, MID + 8, t, 'POTATOES', potQ(t), true, '#ffd84a');
  if (t > v2 + .1) { const sp = E.seg(t, v2 + .1, v2 + .28); g.save(); g.translate(600, MID + 190); g.rotate(-.07); const sc = 2.2 - 1.2 * E.out(sp); g.scale(sc, sc);
    g.fillStyle = '#06090f'; g.fillRect(-196, -46, 392, 84); g.fillStyle = '#ffd84a'; g.fillRect(-188, -40, 376, 72); g.fillStyle = '#0b0f15'; g.fillRect(-180, -32, 360, 56);
    ENG.text('GIFFEN GOOD', 0, 14, { size: 40, col: '#ffd84a', align: 'center', shadow: false }); g.restore(); }
  if (t < v2) ENG.bigHook(t, ['SAME PRICE RISE.', 'OPPOSITE REACTION.'], 312, { size: 70, t0: -1 });
  else ENG.bigHook(t, ["THAT'S A", 'GIFFEN GOOD.'], 312, { size: 70, t0: v2 });
  ENG.watermark();
}
window.SCENE = { dur: end, audio: A, voAt: [v0, v1, v2], draw };
})();
