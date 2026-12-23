// Diagrams dropped into a tier list by how painful they are to draw; an opinion, meant to be argued with. Look: the classic tier-list grid.
(() => { const { E, g, big, site, rect } = K, ROW = { S: ['#ff7f7f', 0], A: ['#ffbf7f', 1], B: ['#ffdf7f', 2], C: ['#d9f27f', 3], D: ['#7fe08a', 4] }, Y0 = 478, RH = 100, STEP = 1.12;
const N = [['Supply and demand', 'D'], ['PPF', 'D'], ['Lorenz curve', 'C'], ['AD/AS', 'C'], ['Negative externality', 'B'], ['Monopoly', 'A'], ['Monopsony', 'A'], ['Kinked demand', 'S']], LAST = (N.length - 1) * STEP, END = LAST + 1.55, DUR = END + 1.2, SAY = { S: 'S tier pain' };
const card = (n, x, y, w, h, p, mini, a = 1) => { g.save(); g.globalAlpha = a; K.round(x, y, w, h, mini ? 6 : 18, '#fff'); DGM(n, x + w * .05, y + h * .05, w * .9, h * .9, p, mini ? { mini: 1, lw: w / 26 } : {}); g.restore(); };
const slot = k => { const r = N[k][1], idx = N.slice(0, k).filter(n => n[1] === r).length; return [218 + idx * 152, Y0 + ROW[r][1] * RH + 8, 140, RH - 16]; };
window.SCENE = { dur: DUR, cover: LAST + 1.3, music: { bpm: 107, prog: [41, 41, 44, 46], per: 16, chord: [0, 3, 7, 10], seed: 31, bass: 'x.....x...x.....', kick: 'x.....x...x.....', snare: '....x.......x...', hat: 'x.xxx.xxx.xxx.xx', arp: [0, null, 1, null, 2, null, 1, 3] },
  cues: [...N.flatMap((n, i) => [[i * STEP + (i === N.length - 1 ? .75 : .62), i === N.length - 1 ? 'boom' : 'land', 1.2]]), [LAST, 'riser', 1.2], [END, 'pop']],
  draw(t) { K.bg('#17171c'); const [sx, sy] = K.shake(t, LAST + .75, 26, .4); g.translate(sx, sy); big('A-level diagrams ranked by pain', { y: 386, h: 160, max: 88, col: '#fff' });
    for (const [r, [c, k]] of Object.entries(ROW)) { rect(90, Y0 + k * RH, 830, RH - 6, '#2a2a33'); rect(90, Y0 + k * RH, 118, RH - 6, c); big(r, { x: 149, y: Y0 + k * RH + RH / 2 - 3, w: 100, h: 90, max: 84, col: '#17171c' }); }
    const qx = 200 - (t / STEP) * 300; for (let k = 0; k < N.length * 2; k++) { const x = qx + k * 300; if (x > -290 && x < 1080) card(N[k % N.length][0], x, 1530, 270, 190, 1, true, .35); } // the queue going by underneath
    const cur = Math.min(N.length - 1, Math.floor(t / STEP)), u = t - cur * STEP, drop = cur === N.length - 1 ? .75 : .62;
    N.forEach(([n], k) => { if (k < cur) card(n, ...slot(k), 1, true); });
    const q = E.inOut(E.seg(u, drop - .22, drop)), B = [185, 1062, 640, 330], T = slot(cur), R = B.map((b, j) => E.lerp(b, T[j], q));
    if (q < 1) { card(N[cur][0], ...R, cur ? E.seg(u, -.05, .32) : E.seg(u, -.25, .3), q > .6); if (q < .1) { big(N[cur][0], { y: 1020, h: 74, max: 62, col: '#17171c', box: ROW[N[cur][1]][0], pad: 20 }); } } else { card(N[cur][0], ...T, 1, true);
      if (cur < N.length - 1) { big(N[cur][1] + ' tier', { y: 1195, h: 260, max: 230, col: ROW[N[cur][1]][0], scale: E.slam(u, drop - .03, .1) }); } else { const v = t < END; big(v ? 'Kinked demand. S tier pain.' : 'Wrong? Tell me why', { y: v ? 1200 : 1165, h: 330, max: 150, col: v ? '#ff7f7f' : '#fff', scale: v ? E.slam(u, drop - .03, .14) : E.slam(t, END - .04, .12) }); if (v) { const [a, b, c, d] = T; g.strokeStyle = '#ff3b3b'; g.lineWidth = 8 + 5 * Math.sin(t * 18); g.strokeRect(a - 4, b - 4, c + 8, d + 8); } } }
    K.flash(t, LAST + .75, '#ff7f7f', .3, .5); site(t, { big: END, box: '#000', y: 1428, small: 32 }); } };
})();
