// "Who said it?": a red phone box rings at night in the rain. From frame 0 the quote is up, three names are stacked
// beside the box and a 3.5-second countdown runs. Then a highlight flicks between the names, slows, and lands on the right
// one with its year and source. cfg: { q, names: [3], who, yr, src, hook } (quotes as in the game's QUOTES list)
window.PHONE = cfg => {
  const { g, E, IMG, W } = ENG, K = TENKIT, A = [], ASK = 3.5, LAND = ASK + 1.15, END = LAND + 2.6;
  // the highlight's path: through the names, slowing, ending on the right one
  const hops = []; { let x = ASK + .15, dt = .08, i = 0; while (x < LAND - .1) { hops.push({ t: x, i }); i = (i + 1) % 3; x += dt; dt *= 1.25; } while (hops.at(-1).i === cfg.who) hops.pop(); }
  for (const r of [0, 1.2, 2.4]) A.push([r, 'ring', .9]); for (let k = 0; k < 14; k++) A.push([k * .25, 'tick', .35 + k * .03]);
  A.push([ASK, 'stamp', 1]); hops.forEach(h => A.push([h.t, 'tick', .7])); A.push([LAND, 'cash', .9], [LAND, 'land', .8], [LAND + .7, 'pop', .6]);
  const s = 16, Y0 = 860, PH = 55, ox = 832 - PH * s; // phone box at art x PH on strip.png, drawn at screen x 832
  const R = ENG.rng(9), drops = []; for (let i = 0; i < 140; i++) drops.push({ x: R() * 1300, y: R() * 1920, v: 1300 + R() * 600 });
  const BX = ox + (PH + 4.5) * s, BY = Y0 + 14 * s;
  const QS = ENG.wrap('“' + cfg.q + '”', 760, 68, 'pix').length > 3 ? 60 : 68, QL = ENG.wrap('“' + cfg.q + '”', 760, QS, 'pix'), QLH = QS + 12, QY = 312 + cfg.hook.length * 112 + 64, QH = 50 + QL.length * QLH, NY = QY + QH + 28, NH = 112;
  return window.SCENE = { dur: END, audio: A, draw(t) {
    ENG.bg('#02040a'); // during the countdown the box rings and shakes nonstop and the camera pushes in on it; a punch when the answer lands
    const ringing = t < ASK, z = 1 + .12 * E.inOut(E.seg(t, 0, ASK)) + .06 * (1 - E.out(E.seg(t, LAND, LAND + .4))) * (t >= LAND);
    const [sx, sy] = [ENG.shake(t, ASK, 10), ENG.shake(t, LAND, 18)].reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
    g.setTransform(z, 0, 0, z, BX * (1 - z) + sx, BY * (1 - z) + sy);
    g.drawImage(IMG.sky, -260, Y0 - 60 * 12 + 8 * s, 180 * 12, 60 * 12);
    ENG.img(IMG.strip, ox, Y0, s); ENG.img(IMG.strip, ox - 192 * s, Y0, s);
    g.fillStyle = '#02040a88'; g.fillRect(-200, Y0, W + 400, 48 * s); g.fillStyle = '#06090f'; g.fillRect(-200, Y0 + 48 * s, W + 400, 900);
    for (const lx of [24, 120]) { const gx = ox + lx * s + s / 2, gy = Y0 + 3 * s, gr = g.createRadialGradient(gx, gy, 10, gx, gy, 260); gr.addColorStop(0, '#ffcf5a55'); gr.addColorStop(1, '#ffcf5a00'); g.fillStyle = gr; g.fillRect(gx - 260, gy - 260, 520, 520); }
    // the red telephone box, as on the game's street; it shakes and sparks while it rings
    const jit = ringing ? (Math.floor(t * 30) % 2 ? 1 : -1) * s * ((t % 1.2) < .6 ? .5 : .2) : 0, P = ENG.pen(ox + jit, Y0 - Math.abs(jit) / 2, s), x = PH;
    P(x, 4, 9, 20, '#8f1d22'); P(x, 4, 9, 1, '#b8282d'); P(x + 1, 5, 7, 2, '#ffcf5a'); P(x + 1, 8, 7, 13, '#6a1519');
    for (let yy = 9; yy < 20; yy += 3) P(x + 2, yy, 5, 2, '#ffe9a8'); P(x - 1, 23, 11, 1, '#06090f');
    { const gr = g.createRadialGradient(BX, BY, 20, BX, BY, 260); gr.addColorStop(0, '#ffe9a833'); gr.addColorStop(1, '#ffe9a800'); g.fillStyle = gr; g.fillRect(BX - 260, BY - 260, 520, 520); }
    if (ringing && Math.floor(t * 12) % 2) for (const [dx, dy] of [[-2, 7], [-3, 6], [-3, 9], [10, 7], [11, 6], [11, 9]]) P(x + dx, dy, 1, 1, '#ffcf5a');
    g.fillStyle = '#8fa7c955'; for (const d of drops) { const y = (d.y + d.v * t) % 1920, xx = (d.x - y * .18) % 1300; g.fillRect(xx, y, 3, 34); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    // the quote in a speech bubble whose tail points at the box
    { const bx = 90, bw = 830; g.fillStyle = '#06090f'; g.fillRect(bx - 6, QY - 6, bw + 12, QH + 12); g.fillStyle = '#f3ecd9'; g.fillRect(bx, QY, bw, QH);
      g.beginPath(); g.moveTo(BX - 60, QY + QH); g.lineTo(BX, Y0 + 3 * s); g.lineTo(BX - 4, QY + QH); g.fill();
      QL.forEach((l, i) => ENG.text(l, bx + 34, QY + 16 + QS + i * QLH, { f: 'pix', size: QS, col: '#1b1206', shadow: false })); ENG.keep('quote', bx, QY, bw, QH); }
    // three names beside the box; the highlight flicks between them, then the right one lights up with its year
    const hop = t >= ASK && t < LAND ? hops.findLast(h => t >= h.t) : null, done = t >= LAND;
    cfg.names.forEach((nm, i) => { const bx = 96, w = 700, by = NY + i * (NH + 14), ok = i === cfg.who, lit = hop?.i === i || (done && ok);
      const sl = done && ok ? 1 + .12 * (1 - E.out(E.seg(t, LAND, LAND + .25))) : 1;
      g.save(); g.translate(bx + w / 2, by + NH / 2); g.scale(sl, sl); g.translate(-(bx + w / 2), -(by + NH / 2));
      const col = done ? (ok ? '#ffd84a' : '#3a4150') : lit ? '#ffd84a' : '#e6b85d'; g.fillStyle = '#06090f'; g.fillRect(bx - 5, by - 5, w + 10, NH + 10); g.fillStyle = lit ? '#2a2208' : '#0b0f15'; g.fillRect(bx, by, w, NH);
      g.strokeStyle = col; g.lineWidth = 7; g.strokeRect(bx + 3.5, by + 3.5, w - 7, NH - 7);
      ENG.text(nm, bx + 30, by + 74, { size: 44, col: done && !ok ? '#5b6372' : col }); if (done && ok) ENG.text(cfg.yr, bx + w - 26, by + 72, { size: 38, col: '#f3ecd9', align: 'right' });
      g.restore(); ENG.keep('names', bx, by, w, NH); });
    // the countdown, then the source of the quote in its place
    const SY = NY + 3 * (NH + 14) + 6;
    if (t < ASK + .3) { g.save(); g.globalAlpha = 1 - E.seg(t, ASK, ASK + .3); K.timer(t, ASK, SY, 74); g.restore(); }
    if (t >= LAND + .7) { const p = E.out(E.seg(t, LAND + .7, LAND + 1)); g.save(); g.globalAlpha = p; g.fillStyle = '#0b0f15ee'; g.fillRect(90, SY, 830, 74);
      let fs = 44; for (;;) { g.font = `${fs}px 'Pixelify Sans'`; if (fs <= 28 || g.measureText(cfg.src).width <= 780) break; fs -= 2; }
      ENG.text(cfg.src, 505, SY + 37 + fs * .36, { f: 'pix', size: fs, col: '#f3ecd9', align: 'center', shadow: false }); g.restore(); ENG.keep('source', 90, SY, 830, 74); }
    ENG.bigHook(t, cfg.hook, 312, { size: 104, t0: -1 });
    K.burst(t, ASK);
    if (t >= LAND + 1.1) { const p = E.back(E.seg(t, LAND + 1.1, LAND + 1.35)); g.save(); g.translate(505, 1325); g.scale(p, p);
      g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text(cfg.cta || 'DID YOU GET IT? ▼', 0, 18, { size: 50, col: '#1b1206', align: 'center', shadow: false }); g.restore();
      if (p >= 1) ENG.keep('cta', 90, 1280, 830, 88); }
    ENG.watermark();
  } };
};
