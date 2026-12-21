// Elimination round: three prompts, less time each go. Real tiers (question-bank.js): q255 Food 1, A reserved parking space 5;
// q103 Water supply 1, Air traffic control 5; q212 Calorie labelling 1, Save More Tomorrow scheme 5. Back in the Daily: 103 on
// 4 Apr 2027, the others not before July 2027.
(() => {
  const { g, E } = ENG, K = TENKIT, A = [];
  const R = [['Name an example of a private good.', 4, 'Food', 'A reserved parking space'], ['Name an example of a natural monopoly.', 3.5, 'Water supply', 'Air traffic control'], ['Name a nudge that could influence consumer behaviour.', 3, 'Calorie labelling', 'Save More Tomorrow scheme']];
  let t0 = 0; const rs = R.map(([q, d, a, b], i) => { const r = { q, d, a, b, i, in: t0, stop: t0 + d, end: t0 + d + 2.1 }; t0 = r.end; return r; }), OVER = t0, END = OVER + 1.6;
  for (const r of rs) { for (let x = r.in; x < r.stop - .01; x += .5) A.push([x, 'tick', .4 + .3 * (x - r.in) / r.d]); A.push([r.stop, 'stamp', .9], [r.stop + .35, 'pop', .7], [r.stop + .85, 'giffen', .8]); if (r.i) A.push([r.in, 'whoosh', .5]); }
  A.push([OVER, 'cash', .8]);
  window.SCENE = { dur: END, audio: A, draw(t) {
    ENG.bg('#090c12'); const r = rs.findLast(r => t >= r.in), done = t >= OVER, [sx, sy] = ENG.shake(t, r.stop, 14);
    g.setTransform(1, 0, 0, 1, sx, sy); K.floor(t, false, 0);
    ENG.bigHook(t, ['MISS ONE AND', "YOU'RE OUT"], 312, { size: 96, t0: -1 });
    // round lights: gold for the one being played, green for the ones survived
    rs.forEach((x, k) => { const X = 90 + k * 280; g.fillStyle = '#06090f'; g.fillRect(X, 556, 270, 66); g.fillStyle = done || k < r.i ? '#39d353' : k === r.i ? '#ffd84a' : '#2a333f'; g.fillRect(X + 6, 562, 258, 54); ENG.text('ROUND ' + (k + 1), X + 135, 602, { size: 34, col: k > r.i && !done ? '#c5ced8' : '#0b0f15', align: 'center', shadow: false }); });
    if (!done) {
      const L = ENG.wrap(r.q, 750, 72, 'pix'), ph = 70 + 3 * 82; ENG.panel(90, 642, 830, ph); L.forEach((l, k) => ENG.text(l, 130, 642 + 104 + k * 82 + (3 - L.length) * 41, { f: 'pix', size: 72 })); ENG.keep('prompt', 90, 642, 830, ph);
      if (t < r.stop) { const left = 1 - (t - r.in) / r.d; g.fillStyle = '#06090f'; g.fillRect(90, 990, 830, 280); g.fillStyle = left < .34 ? '#ff5a4f' : '#ffd84a'; g.fillRect(98, 998, 814 * left, 264);
        g.fillStyle = '#06090f'; g.fillRect(395, 1006, 220, 248); ENG.text(String(Math.ceil(left * r.d)), 512, 1210, { size: 220, align: 'center' }); ENG.keep('timer', 90, 990, 830, 280); }
      else [[r.a, 1, .35], [r.b, 5, .85]].forEach(([ans, tier, d], k) => { if (t < r.stop + d) return; const y = 994 + k * 146, p = E.out(E.seg(t, r.stop + d, r.stop + d + .14)); g.save(); g.translate((1 - p) * 900, 0);
        K.rowBox(96, y, 818, 130, ans, 54, ENG.TIER[tier][1], tier === 5 ? '#2a2208' : '#0b0f15', 220); K.badge(682, y + 12, 220, 106, tier, K.PTS[tier]); g.restore(); if (p === 1) ENG.keep('row', 91, y - 5, 828, 140); });
      if (t >= r.stop && t < r.stop + .35) K.burst(t, r.stop, 'TIME!');
    } else { ENG.panel(90, 642, 830, 626); ['How many', 'rounds did you', 'survive?'].forEach((l, k) => ENG.text(l, 505, 800 + k * 100, { f: 'pix', size: 88, align: 'center' })); ENG.text('0  1  2  3', 505, 1190, { size: 120, col: '#ffd84a', align: 'center' }); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#06090f'; g.fillRect(90, 1280, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(96, 1286, 818, 76); ENG.text(done ? 'COMMENT YOUR NUMBER ▼' : t < r.stop ? 'SAY IT OUT LOUD' : 'DID YOU GET ONE?', 505, 1340, { size: 46, col: '#1b1206', align: 'center', shadow: false }); ENG.keep('cta', 90, 1280, 830, 88);
    ENG.watermark();
  } };
})();
