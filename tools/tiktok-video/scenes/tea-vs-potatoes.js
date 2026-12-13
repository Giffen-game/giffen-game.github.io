// Tea vs potatoes, split screen from frame 0, paced to George's four lines:
//   "Both prices go up."       both price plates flip up 40p, three times, on "prices", "go" and "up"
//   "Tea loses its queue."     the tea queue walks off, its counter drops to 0 and its demand curve draws (sloping down)
//   "The potato queue grows."  newcomers walk in to the potato sack, the counter climbs and its curve draws (sloping up)
//   "That's a Giffen good."    the hook changes, and lands with a gold flash and a shake on "Giffen"
(() => {
const { g, E, IMG, W, X } = ENG, A = [], [d0, d1, d2, d3] = VOD, [w0, , , w3] = VOW;
const v0 = .15, v1 = v0 + d0 + .2, v2 = v1 + d1 + .15, v3 = v2 + d2 + .2, end = v3 + d3 + 1.3;
const HIKES = [1, 2, 3].map(i => v0 + w0[Math.min(i, w0.length - 1)].s), STAMP = v3 + (w3.find(w => /giffen/i.test(w.w)) || w3[0]).s;
const LEAVE = [0, 1, 2, 3, 4].map(k => v1 + .1 + (4 - k) * d1 / 6);          // tea queue, back of the queue first
const ARRIVE = [0, 1, 2, 3, 4, 5].map(k => v2 + .05 + k * d2 / 7);            // six newcomers to the potato queue
HIKES.forEach(t => A.push([t, 'flip', 1], [t + .04, 'cash', .6]));
LEAVE.forEach(t => A.push([t, 'whoosh', .25])); ARRIVE.forEach(t => A.push([t, 'pop', .35]));
A.push([STAMP, 'stamp', 1], [STAMP, 'giffen', .7]);
const coatsT = ['#7a3a5a', '#2f6b5a', '#46566a', '#6b4b22', '#2b5bb8'], coatsP = ['#46566a', '#6b4b22', '#2f6b5a', '#7a3a5a', '#3a3a40', '#2b5bb8', '#8f1d22', '#3a6b3a'];
const TX = 8, SX = 150; // world art x of the tea stall and the potato sack (strip.png is 192 art px wide)
const money = p => '£' + (p / 100).toFixed(2);
// the chalk price plate both stalls use (dark board, cream text), flipping over as the price changes
function plate(P, t, x, y, price) { const s = money(price), w = X.fxTextW(s) + 4, k = HIKES.findLast(h => t >= h), f = k === undefined ? 1 : Math.abs(Math.cos(E.clamp((t - k) / .16) * Math.PI));
  return { w, draw(oy, sc) { g.save(); g.translate(0, oy + (y + 3.5) * sc); g.scale(1, Math.max(.08, f)); g.translate(0, -(oy + (y + 3.5) * sc));
    P(x, y, w, 7, '#5a4430'); P(x + 1, y + 1, w - 2, 5, '#1b2a22'); X.fxText(P, s, x + 2, y + 1, '#f3ecd9'); g.restore(); } }; }
function world(t, ox, Y0, s) {
  g.fillStyle = '#2d5c99'; g.fillRect(0, 0, W, Y0); const ss = s * .9; for (let k = -1; k < 3; k++) g.drawImage(IMG.sky, ox * .5 + k * 180 * ss, Y0 - 60 * ss + 8 * s, 180 * ss, 60 * ss);
  for (let k = 0; k < 3; k++) ENG.img(IMG.strip, ox + k * 192 * s, Y0, s);
  g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 2000);
  const P = ENG.pen(ox, Y0, s), up = HIKES.filter(h => t >= h).length;
  // tea stall (as on the game's street): striped awning, vendor, urn, counter and price
  P(TX + 4, 0, 17, 6, '#5a4430'); P(TX + 5, 0, 15, 5, '#1b2a22'); X.fxText(P, 'TEA', TX + 7, 0, '#f3ecd9');
  for (let i = 0; i < 25; i++) { P(TX + i, 6, 1, 3, (i >> 1) % 2 ? '#f3ecd9' : '#8f1d22'); if (i % 2 === 0) P(TX + i, 9, 1, 1, (i >> 1) % 2 ? '#f3ecd9' : '#8f1d22'); }
  P(TX + 1, 10, 1, 13, '#5a4430'); P(TX + 23, 10, 1, 13, '#5a4430'); ENG.person(ox + (TX + 15) * s, Y0 + 10 * s, s, '#f3ecd9', 0, 1);
  P(TX + 4, 11, 5, 4, '#9aa5b1'); P(TX + 5, 10, 3, 1, '#c3ccd6'); P(TX + 4, 12, 5, 1, '#c3ccd6'); if (Math.floor(t * 6) % 3) P(TX + 6 + Math.floor(t * 6) % 2, 9, 1, 1, '#c3ccd6');
  P(TX, 15, 25, 1, '#8a6a42'); P(TX, 16, 25, 7, '#2f5a3a'); P(TX, 22, 25, 1, '#1d3a26');
  { const tw = X.fxTextW(money(120 + 40 * up)) + 4; plate(P, t, TX + Math.floor((25 - tw) / 2), 16, 120 + 40 * up).draw(Y0, s); }
  // tea queue of five, walking off to the right one by one
  for (let k = 0; k < 5; k++) { const qx = TX + 28 + k * 5, gone = t - LEAVE[k], x = gone > 0 ? qx + gone * 26 : qx;
    ENG.person(ox + x * s, Y0 + 16 * s, s, coatsT[k], gone > 0 ? Math.floor(t * 8 + k) % 2 : Math.sin(t * 2 + k) > .97, k + 2); }
  // potato sack: two waiting, six more walk in from the left
  for (let k = 0; k < 8; k++) { const slot = SX - 5 - k * 5, arrive = k < 2 ? -1 : ARRIVE[k - 2]; if (t < arrive) continue;
    const p = k < 2 ? 1 : E.out(E.seg(t, arrive, arrive + .6)), x = E.lerp(slot - 30, slot, p); ENG.person(ox + x * s, Y0 + 16 * s, s, coatsP[k], p < 1 && Math.floor(t * 8) % 2, k); }
  const pt = 100 + 40 * up, pw = X.fxTextW(money(pt)) + 4; P(SX + 4, 13, 1, 4, '#5a4430'); plate(P, t, SX + 4 - Math.floor(pw / 2), 7, pt).draw(Y0, s);
  P(SX + 1, 16, 7, 1, '#7a5a3a'); P(SX, 17, 9, 6, '#8a6a42'); P(SX + 7, 17, 2, 6, '#6b5032'); P(SX + 1, 18, 7, 1, '#5a4430'); P(SX, 22, 9, 1, '#5a4430');
  [[2, 15], [4, 15], [6, 15]].forEach(([dx, dy]) => P(SX + dx, dy, 2, 1, '#c9a064')); P(SX + 3, 14, 2, 1, '#d9b47a');
}
const teaQ = t => LEAVE.filter(l => t < l + .3).length, potQ = t => 2 + ARRIVE.filter(a => t > a + .3).length;
// the live queue count; while its line is spoken the demand curve draws in below it
function counter(x, y, t, title, n, up, col, c0, c1) {
  const w = 270, h = 200; ENG.panel(x, y, w, h, '#0b0f15', 4);
  ENG.text(title, x + 26, y + 46, { size: 30, col }); ENG.text(String(n), x + 26, y + 116, { size: 70, col: '#f3ecd9' }); ENG.text('IN THE QUEUE', x + 80, y + 102, { size: 19, col: '#8d96a3' });
  const p = E.out(E.seg(t, c0, c1)); if (p > 0) { const ax = x + 40, ay = y + h - 22, aw = w - 80, ah = 62; g.fillStyle = '#8d96a3'; g.fillRect(ax, ay - ah, 4, ah); g.fillRect(ax, ay, aw, 4);
    for (let i = 0; i <= 14 * p; i++) { const u = i / 14, yy = up ? ay - 8 - u * (ah - 14) : ay - ah + 6 + u * (ah - 14); g.fillStyle = col; g.fillRect(ax + 10 + u * (aw - 24) - 5, yy - 5, 10, 10); }
    if (p > .9) ENG.text('D', ax + aw + 6, up ? ay - ah + 14 : ay - 4, { size: 26, col }); }
  ENG.keep(title, x, y, w, h);
}
function draw(t) {
  ENG.bg('#0b0f15'); ENG.tile(IMG.wall, 0, 1250, 6); g.fillStyle = '#06090fd0'; g.fillRect(0, 1250, W, 700);
  const S2 = 22, TOP = 516, MID = 890, BOT = 1252, YA = TOP - 7 * S2, YB = MID - 6.5 * S2;
  const [sx, sy] = [...HIKES, STAMP].reduce((a, h) => { const s = ENG.shake(t, h, 7, .25); return [a[0] + s[0], a[1] + s[1]]; }, [0, 0]);
  const z = 1 + .1 * (1 - E.out(E.seg(t, 0, .4))) + .03 * E.inOut(E.seg(t, v1, end)); // punch out from frame 0, then a slow push in
  g.drawImage(IMG.sky, -240, TOP + 40 - 60 * 9, 180 * 9, 60 * 9); g.drawImage(IMG.sky, -240 + 180 * 9, TOP + 40 - 60 * 9, 180 * 9, 60 * 9);
  const band = (y0, y1, ox, Y0, fy) => { g.save(); g.beginPath(); g.rect(0, y0, W, y1 - y0); g.clip(); g.translate(505 * (1 - z) + sx, fy * (1 - z) + sy); g.scale(z, z); world(t, ox, Y0, S2); g.restore(); };
  band(TOP, MID - 6, 95 - TX * S2, YA, 800); band(MID - 6, BOT, 905 - (SX + 15) * S2, YB, 1200);
  g.fillStyle = '#06090f'; g.fillRect(0, MID - 12, W, 14); g.fillStyle = '#e6b85d'; g.fillRect(0, MID - 8, W, 5); g.fillRect(0, BOT, W, 5);
  ENG.keep('tea price', 95 + 4 * S2, YA + 16 * S2, 17 * S2, 7 * S2); ENG.keep('potato price', 905 - 21 * S2, YB + 7 * S2, 21 * S2, 7 * S2);
  counter(648, TOP + 10, t, 'TEA', teaQ(t), false, '#7fd6ff', v1, v1 + d1); counter(95, MID + 6, t, 'POTATOES', potQ(t), true, '#ffd84a', v2, v2 + d2);
  // a "+40P" sticker pops on the corner of each price plate as it rises
  for (const [x, y] of [[540, 700], [815, 887]]) for (const h of HIKES) { const p = E.seg(t, h, h + .75); if (p <= 0 || p >= 1) continue; g.save(); g.globalAlpha = 1 - p ** 3; g.translate(x, y - 30 * p); g.rotate(-.12); const sc = E.back(E.seg(t, h, h + .15)); g.scale(sc, sc);
    g.fillStyle = '#06090f'; g.fillRect(-112, -44, 224, 84); g.fillStyle = '#ffd84a'; g.fillRect(-105, -37, 210, 70); ENG.text('+40P', 0, 20, { size: 56, col: '#1b1206', align: 'center', shadow: false }); g.restore(); }
  ENG.flash(t, STAMP, '#ffd84a', .4, .4);
  if (t < v3) ENG.bigHook(t, ['SAME PRICE RISE.', 'OPPOSITE REACTION.'], 312, { size: 70, t0: -1 });
  else ENG.bigHook(t, ["THAT'S A", 'GIFFEN GOOD.'], 312, { size: 70, t0: v3 });
  ENG.watermark();
}
window.SCENE = { dur: end, audio: A, voAt: [v0, v1, v2, v3], draw };
})();
