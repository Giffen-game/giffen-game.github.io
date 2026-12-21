// DellaVigna & Malmendier, "Paying Not to Go to the Gym", American Economic Review 96(3), 2006 (three US health clubs):
// members on a flat fee of over $70 a month went 4.3 times a month on average, so paid more than $17 a visit, when a
// 10-visit pass cost $10 a visit. The authors' leading explanation is overconfidence about future self-control.
(() => {
  const { g, E, IMG, W } = ENG, V = [2, 5, 11, 20], D0 = .7, DT = .13, day = t => Math.floor((t - D0) / DT) + 1, at = d => D0 + (d - 1) * DT, A = [[0, 'pop', .5]];
  for (let d = 1; d <= 31; d++) A.push(V.includes(d) ? [at(d), 'cash', .8] : [at(d), 'tick', .35]);
  const S1 = 5.1, S2 = 7, S3 = 9.6, C = 11.6; A.push([S1, 'stamp', .9], [S2, 'land', .9], [S2 + .7, 'low', .9], [S3, 'pop', .7], [C, 'pop', .7]);
  window.SCENE = { dur: 14, audio: A, draw(t) {
    ENG.bg('#090c12'); const [sx, sy] = ENG.shake(t, S2, 18); g.setTransform(1, 0, 0, 1, sx, sy);
    ENG.tile(IMG.wall, 0, 0, 6); g.fillStyle = '#06090f90'; g.fillRect(-40, -40, W + 80, 2000); g.drawImage(IMG.sky, 0, 0, 1080, 360);
    ENG.bigHook(t, ['THE JANUARY', 'GYM TRAP'], 312, { size: 100, t0: -1 });
    // the month: gold = went to the gym, crossed out = didn't
    const n = Math.min(31, day(t)), CX = 100, CY = 572, cw = 74, ch = 76;
    ENG.panel(90, 556, 550, 420); for (let d = 1; d <= 31; d++) { const x = CX + 10 + ((d - 1) % 7) * cw, y = CY + 6 + Math.floor((d - 1) / 7) * ch, past = d <= n, went = past && V.includes(d);
      g.fillStyle = went ? '#ffd84a' : past ? '#141a22' : '#24303d'; g.fillRect(x, y, cw - 8, ch - 8); ENG.text(String(d), x + (cw - 8) / 2, y + 45, { size: 32, col: went ? '#1b1206' : past ? '#8d96a3' : '#f3ecd9', align: 'center', shadow: false });
      if (past && !went) { g.fillStyle = '#ff5a4f'; g.fillRect(x + 10, y + 32, cw - 28, 5); } }
    ENG.keep('calendar', 90, 556, 550, 420);
    // the treadmill: only busy on gym days
    ENG.panel(652, 556, 268, 420); const near = V.some(d => t >= at(d) && t < at(d) + .45) || t < D0; g.fillStyle = '#46566a'; g.fillRect(686, 890, 200, 26); g.fillRect(862, 740, 16, 150); g.fillRect(830, 740, 48, 16);
    for (let k = 0; k < 5; k++) { g.fillStyle = '#8d96a3'; g.fillRect(692 + ((k * 40 - (near ? t * 300 : 0)) % 200 + 200) % 200 * .95, 898, 14, 8); }
    if (near) ENG.person(730, 716, 21, '#2b5bb8', Math.floor(t * 10) % 2, 3); else ENG.text('EMPTY', 770, 690, { size: 44, col: '#ff5a4f', align: 'center' });
    const card = (t0, y, h, f) => { if (t < t0) return; const p = E.out(E.seg(t, t0, t0 + .2)); g.save(); g.globalAlpha = p; g.translate(0, (1 - p) * 60); f(); g.restore(); if (p === 1) ENG.keep('card', 90, y, 830, h); };
    if (t < S2) { if (t < S1) card(-1, 990, 270, () => { ENG.panel(90, 990, 830, 270); ENG.text('OVER $70 A MONTH', 505, 1090, { size: 66, col: '#ffd84a', align: 'center' }); ['How often do members', 'actually go?'].forEach((l, k) => ENG.text(l, 505, 1160 + k * 54, { f: 'pix', size: 48, align: 'center' })); });
      else card(S1, 990, 270, () => { ENG.panel(90, 990, 830, 270); ENG.text('4.3 VISITS', 505, 1120, { size: 110, col: '#ffd84a', align: 'center' }); ENG.text('a month, on average', 505, 1200, { f: 'pix', size: 54, align: 'center' }); }); }
    else if (t < S3) { [[S2, 90, '#ff5a4f', '$17+', 'a visit, they paid'], [S2 + .7, 512, '#39d353', '$10', 'a visit, with a pass']].forEach(([t0, x, col, big, sub]) => card(t0, 990, 270, () => { g.fillStyle = '#06090f'; g.fillRect(x, 990, 408, 270); g.fillStyle = col; g.fillRect(x + 6, 996, 396, 258); g.fillStyle = '#0b0f15'; g.fillRect(x + 16, 1006, 376, 238); ENG.text(big, x + 204, 1140, { size: 108, col, align: 'center' }); ENG.text(sub, x + 204, 1206, { f: 'pix', size: 36, align: 'center' }); })); }
    else card(S3, 990, 270, () => { ENG.panel(90, 990, 830, 270); ENG.wrap('We overestimate our future self-control.', 740, 60, 'pix').forEach((l, k) => ENG.text(l, 505, 1080 + k * 70, { f: 'pix', size: 60, align: 'center' })); });
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (t < C) { ENG.text('US gym study: DellaVigna & Malmendier, 2006', 505, 1330, { f: 'tx', size: 30, col: '#c5ced8', align: 'center' }); }
    else { const p = E.back(E.seg(t, C, C + .25)); g.save(); g.translate(505, 1325); g.scale(p, p); g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text("SEND TO WHOEVER'S SIGNING UP", 0, 15, { size: 42, col: '#1b1206', align: 'center', shadow: false }); g.restore(); }
    ENG.watermark();
  } };
})();
