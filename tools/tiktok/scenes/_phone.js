// "Which dead economist is calling?": a red phone box rings at night in the rain; each call types out a quote,
// three names stack up beside the box, and after a pause to guess the right one lights up with its year.
window.PHONE = cfg => {
  const { g, E, IMG, W } = ENG, A = [], CPS = 30, T0 = .15;
  let t = T0; const calls = cfg.calls.map(c => { const r = t, ty = r + .45, te = ty + c.q.length / CPS, ch = te + .1, rv = ch + 1.5; t = rv + 1; return { ...c, r, ty, te, ch, rv }; });
  for (const c of calls) { A.push([c.r, 'ring', .9], [c.ch, 'pop', .5], [c.rv, 'cash', .8]); for (let k = 0; k < c.q.length; k += 3) A.push([c.ty + k / CPS, 'key', .25]); }
  const end = t - .1, s = 16, Y0 = 860, PH = 55, ox = 760 - PH * s; // phone box at art x PH on strip.png, its door at screen x 760
  const R = ENG.rng(9), drops = []; for (let i = 0; i < 140; i++) drops.push({ x: R() * 1300, y: R() * 1920, v: 1300 + R() * 600 });
  const BX = ox + (PH + 4.5) * s, BY = Y0 + 14 * s;
  function draw(t) {
    ENG.bg('#02040a'); const c = calls.findLast(c => t >= c.r) || calls[0], ci = calls.indexOf(c);
    const z = 1 + .04 * t / end; g.setTransform(z, 0, 0, z, BX * (1 - z), BY * (1 - z));
    g.drawImage(IMG.sky, -260, Y0 - 60 * 12 + 8 * s, 180 * 12, 60 * 12);
    ENG.img(IMG.strip, ox, Y0, s); ENG.img(IMG.strip, ox + 192 * s, Y0, s);
    g.fillStyle = '#02040a88'; g.fillRect(0, Y0, W, 48 * s); g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 900);
    for (const lx of [24, 120]) { const gx = ox + lx * s + s / 2, gy = Y0 + 3 * s, gr = g.createRadialGradient(gx, gy, 10, gx, gy, 260); gr.addColorStop(0, '#ffcf5a55'); gr.addColorStop(1, '#ffcf5a00'); g.fillStyle = gr; g.fillRect(gx - 260, gy - 260, 520, 520); }
    // the red telephone box, as on the game's street; it shakes and sparks while it rings
    const ringing = t - c.r < .5, P = ENG.pen(ox + (ringing && Math.floor(t * 30) % 2 ? s / 2 : 0), Y0, s), x = PH;
    P(x, 4, 9, 20, '#8f1d22'); P(x, 4, 9, 1, '#b8282d'); P(x + 1, 5, 7, 2, '#ffcf5a'); P(x + 1, 8, 7, 13, '#6a1519');
    for (let yy = 9; yy < 20; yy += 3) P(x + 2, yy, 5, 2, '#ffe9a8'); P(x - 1, 23, 11, 1, '#06090f');
    { const gr = g.createRadialGradient(BX, BY, 20, BX, BY, 260); gr.addColorStop(0, '#ffe9a833'); gr.addColorStop(1, '#ffe9a800'); g.fillStyle = gr; g.fillRect(BX - 260, BY - 260, 520, 520); }
    if (ringing && Math.floor(t * 12) % 2) for (const [dx, dy] of [[-2, 7], [-3, 6], [-3, 9], [10, 7], [11, 6], [11, 9]]) P(x + dx, dy, 1, 1, '#ffcf5a');
    g.fillStyle = '#8fa7c955'; for (const d of drops) { const y = (d.y + d.v * t) % 1920, xx = (d.x - y * .18) % 1300; g.fillRect(xx, y, 3, 34); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (ringing) { const p = E.back(E.seg(t, c.r, c.r + .2)); ENG.text('RING RING', BX, Y0 + 2 * s, { size: 64 * p, col: '#ffcf5a', align: 'center' }); }
    // the quote, typed into a speech bubble whose tail points at the box
    if (t >= c.ty) { const n = Math.floor((t - c.ty) * CPS), lines = ENG.wrap('“' + c.q + '”', 780, 76, 'pix'), h = 56 + lines.length * 88, bx = 70, by = 400, bw = 860;
      g.fillStyle = '#06090f'; g.fillRect(bx - 6, by - 6, bw + 12, h + 12); g.fillStyle = '#f3ecd9'; g.fillRect(bx, by, bw, h);
      g.beginPath(); g.moveTo(BX - 70, by + h); g.lineTo(BX, Y0 + 3 * s); g.lineTo(BX - 10, by + h); g.fill();
      let left = '“' + c.q.slice(0, n) + (n >= c.q.length ? '”' : ''); lines.forEach((l, i) => { const part = left.slice(0, l.length); left = left.slice(l.length + 1); ENG.text(part, bx + 36, by + 92 + i * 88, { f: 'pix', size: 76, col: '#1b1206', shadow: false }); });
      ENG.keep('quote', bx, by, bw, h); }
    // three names stacked beside the box; after the pause the right one lights up with its year
    if (t >= c.ch) c.names.forEach((nm, i) => { const p = E.back(E.seg(t, c.ch + i * .08, c.ch + i * .08 + .25)), bx = 70, w = 675, h = 124, by = 945 + i * 145, rv = t >= c.rv, ok = i === c.who;
      g.save(); g.translate(bx + w / 2, by + h / 2); g.scale(p, p); g.translate(-(bx + w / 2), -(by + h / 2));
      const col = rv ? (ok ? '#ffd84a' : '#3a4150') : '#e6b85d'; g.fillStyle = '#06090f'; g.fillRect(bx - 5, by - 5, w + 10, h + 10); g.fillStyle = rv && ok ? '#2a2208' : '#0b0f15'; g.fillRect(bx, by, w, h);
      g.strokeStyle = col; g.lineWidth = 7; g.strokeRect(bx + 3.5, by + 3.5, w - 7, h - 7);
      ENG.text(nm, bx + 30, by + 82, { size: 52, col: rv && !ok ? '#5b6372' : col }); if (rv && ok) ENG.text(c.yr, bx + w - 26, by + 80, { size: 42, col: '#f3ecd9', align: 'right' });
      g.restore(); ENG.keep('names', bx, by, w, h); });
    ENG.hook(t, 'Which economist is calling?', '', -1);
    ENG.watermark();
  }
  window.SCENE = { dur: end, audio: A, draw };
};
