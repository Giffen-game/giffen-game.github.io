// POV meme, no game data. Opportunity cost: the next best alternative given up (here, the revision those two weeks could have been).
(() => {
  const { g, E, IMG, W } = ENG, K = TENKIT, A = [[0, 'pop', .5], [1.3, 'stamp', .9], [3.1, 'pop', .7], [4.4, 'pop', .6]];
  const bubble = (t, t0, x, y, w, txt, tail) => { const p = E.back(E.seg(t, t0, t0 + .25)); if (p <= 0) return; const L = ENG.wrap(txt, w - 60, 58, 'pix'), h = 44 + L.length * 66;
    g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); g.translate(-(x + w / 2), -(y + h / 2));
    g.fillStyle = '#06090f'; g.fillRect(x - 6, y - 6, w + 12, h + 12); g.fillStyle = '#f3ecd9'; g.fillRect(x, y, w, h);
    g.beginPath(); g.moveTo(tail - 26, y + h); g.lineTo(tail, y + h + 60); g.lineTo(tail + 26, y + h); g.fill();
    L.forEach((l, i) => ENG.text(l, x + 30, y + 22 + 52 + i * 66, { f: 'pix', size: 58, col: '#1b1206', shadow: false })); g.restore(); if (p >= 1) ENG.keep('bubble', x, y, w, h); };
  window.SCENE = { dur: 6.5, audio: A, draw(t) {
    ENG.bg('#090c12'); const [sx, sy] = ENG.shake(t, 1.3, 20);
    g.setTransform(1, 0, 0, 1, sx, sy);
    ENG.tile(IMG.wall, 0, 0, 6); g.fillStyle = '#06090fc0'; g.fillRect(-40, -40, W + 80, 2000);
    // a whiteboard behind the teacher, with the PPF they were halfway through drawing
    g.fillStyle = '#06090f'; g.fillRect(84, 944, 300, 210); g.fillStyle = '#dfe6ee'; g.fillRect(90, 950, 288, 198);
    g.strokeStyle = '#2b5bb8'; g.lineWidth = 6; g.beginPath(); g.moveTo(120, 970); g.lineTo(120, 1120); g.lineTo(300, 1120); g.stroke();
    g.strokeStyle = '#8f1d22'; g.beginPath(); g.moveTo(120, 985); g.quadraticCurveTo(270, 990, 285, 1120); g.stroke();
    ENG.person(330, 960, 56, '#46566a', 0, 1);                      // the teacher
    ENG.person(730, 960, 56, '#2b5bb8', t >= 1.3 && Math.floor(t * 6) % 2, 3); // me
    g.setTransform(1, 0, 0, 1, 0, 0);
    ENG.bigHook(t, ['POV: FIRST ECON', 'LESSON BACK'], 312, { size: 96, t0: -1 });
    if (t < 3.1) bubble(t, -1, 90, 545, 640, 'Define opportunity cost.', 390);
    bubble(t, 1.3, 470, 760, 450, 'Never heard of her.', 790);
    if (t >= 3.1) { const p = E.out(E.seg(t, 3.1, 3.3)), L = ENG.wrap('The opportunity cost of those two weeks? Two weeks of revision.', 760, 46, 'pix'), ny = 545, nh = 30 + L.length * 56;
      g.save(); g.globalAlpha = p; g.fillStyle = '#0b0f15'; g.fillRect(90, ny, 830, nh); g.fillStyle = '#ffd84a'; g.fillRect(90, ny, 830, 6);
      L.forEach((l, i) => ENG.text(l, 505, ny + 54 + i * 56, { f: 'pix', size: 46, col: '#f3ecd9', align: 'center' })); g.restore(); ENG.keep('note', 90, ny, 830, nh); }
    if (t >= 4.4) { const p = E.back(E.seg(t, 4.4, 4.65)); g.save(); g.translate(505, 1325); g.scale(p, p);
      g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text('SEND TO YOUR ECON CLASS ▼', 0, 16, { size: 44, col: '#1b1206', align: 'center', shadow: false }); g.restore();
      if (p >= 1) ENG.keep('cta', 90, 1280, 830, 88); }
    ENG.watermark();
  } };
})();
