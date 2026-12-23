// 10 points or 100? One prompt, five answers, a beat to guess, then the whole screen flips to the score. Look: flat colour, giant type.
(() => { const { E, g, big, site, rect } = K;
const A = [['National Grid', 10], ['Toll bridges', 100], ['Water supply', 10], ['Air traffic control', 100], ['Rural broadband', 100]]; // prompt 103, tiers from the bank
const STEP = 2.0, GUESS = 1.2, L = A.length * STEP, DUR = L + 1.0, INK = '#1b0f3b', BG = ['#ff4f9a', '#6a4dff', '#ff7a2f', '#00a6a0', '#e0408f'];
window.SCENE = { dur: DUR, cover: .6, music: { bpm: 120, prog: [40, 43, 45, 38], per: 16, chord: [0, 3, 7, 10], seed: 4, bass: 'x.xx..x.x.xx..x.', arp: [0, null, 2, null, 3, null, 2, 1] },
  cues: [...A.flatMap(([, s], i) => [[i * STEP + .4, 'tick', 1.2], [i * STEP + .8, 'tick', 1.2], [i * STEP + GUESS, s === 100 ? 'giffen' : 'low', 1.2]]), [L, 'whoosh']],
  draw(t) {
    const end = t >= L, i = Math.min(A.length - 1, Math.floor(t / STEP)), u = t - i * STEP, [ans, sc] = A[i];
    if (end) { K.bg(BG[0]); const v = t - L; big('How many out of 5?', { y: 830, h: 760, max: 230, stroke: INK, scale: E.slam(v, -.04, .12) }); site(t, { big: L, box: INK }); return; }
    if (u < GUESS) { const p = u / GUESS; K.bg(BG[i]);
      // the background drains as the time runs out
      g.save(); g.globalAlpha = .28; rect(0, 0, 1080, 1920 * p, INK); g.restore();
      big('10 points or 100?', { y: 385, h: 150, max: 120, col: '#fff', stroke: INK });
      big('Name a natural monopoly', { y: 510, h: 80, max: 60, f: 'mid', col: '#fff', stroke: INK });
      const s = i ? E.slam(u, -.04, .14) : 1 + .04 * Math.sin(p * 9); big(ans, { y: 850, h: 480, max: 215, col: '#fff', stroke: INK, scale: s, w: 800 });
      [['10', 285, '#dfe7ef'], ['100', 725, '#ffd84a']].forEach(([n, x, c], k) => { const on = Math.floor(u / .2) % 2 === k; K.round(x - 195, 1130, 390, 190, 26, INK); K.round(x - 183, 1142, 366, 166, 20, on ? c : '#3a2a66'); big(n, { x, y: 1225, w: 330, h: 150, max: 130, col: on ? INK : c }); });
    } else { const v = u - GUESS, c = sc === 100 ? '#ffd84a' : '#c3ced9'; K.bg(c); const [dx, dy] = K.shake(v, 0, sc === 100 ? 30 : 10); g.translate(dx, dy);
      if (sc === 100) { g.save(); g.translate(505, 900); g.rotate(v * .5); g.fillStyle = '#ffe88f'; for (let k = 0; k < 12; k++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, -1700); g.lineTo(150, -1700); g.fill(); } g.restore(); }
      big(ans, { y: 480, h: 280, max: 130, col: INK }); big(String(sc), { y: 920, h: 520, max: sc === 100 ? 430 : 520, col: INK, scale: E.slam(v, -.04, .14) }); big(sc === 100 ? 'Rare answer' : 'Obvious answer', { y: 1250, h: 130, max: 104, col: INK, scale: E.slam(v, .1, .1) }); }
    site(t, { box: INK });
  } };
})();
