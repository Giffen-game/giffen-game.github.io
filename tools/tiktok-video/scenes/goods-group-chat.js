// Skit: the types of goods in one group chat. Each line is that good's definition as a joke: normal (income up, demand up),
// inferior (income up, demand down), Veblen (price up, demand up for status), Giffen (price up, demand up because the poor
// can no longer afford anything dearer), public good (nobody pays because nobody can be excluded) and the free rider.
(() => {
  const { g, E, IMG, W } = ENG, A = [[0, 'pop', .5]], TOP = 640, BOT = 1262;
  const M = [[-1, 'Normal good', '#f0b56a', "payday!! who's buying me"], [1, 'Inferior good', '#b4c2d1', 'great. ghosted again'],
    [3.2, 'Veblen good', '#ff8ad8', 'just doubled my price. they love me more'], [5.6, 'Giffen good', '#ffd84a', "doubled mine. now they can't afford anything else"],
    [8.3, 'Public good', '#7fd6ff', 'can someone pay for me pls'], [9.9, '', '', 'Seen by everyone'], [11.3, 'Free rider', '#39d353', 'love your work btw']];
  M.forEach(m => { if (m[0] > 0) A.push([m[0], m[1] ? 'pop' : 'low', .8]); }); A.push([12.6, 'cash', .6]);
  const rows = M.map(([at, name, col, txt], i) => { const L = ENG.wrap(txt, 600, 48, 'pix'); return { at, name, col, L, i, h: name ? 84 + L.length * 54 : 58 }; });
  window.SCENE = { dur: 15, audio: A, draw(t) {
    ENG.bg('#090c12'); ENG.tile(IMG.wall, 0, 0, 6); g.fillStyle = '#06090f90'; g.fillRect(0, 0, W, 1920); g.drawImage(IMG.sky, 0, 0, 1080, 360);
    ENG.bigHook(t, ['IF GOODS HAD', 'A GROUP CHAT'], 312, { size: 96, t0: -1 });
    ENG.panel(90, 556, 830, BOT - 556 + 10); ENG.text('Types of goods', 130, 616, { size: 34, col: '#e6b85d', shadow: false }); ENG.text('6 members', 880, 616, { f: 'tx', size: 28, col: '#9aa5b1', align: 'right', shadow: false });
    g.fillStyle = '#e6b85d'; g.fillRect(112, 634, 786, 4); ENG.keep('chat', 90, 556, 830, BOT - 546);
    // the newest message sits at the bottom; older ones slide up and out under the header
    const on = rows.filter(r => t >= r.at), next = rows.find(r => t < r.at && t > r.at - .8 && r.name);
    let hSum = 0; on.forEach(r => { hSum += (r.h + 16) * E.out(E.seg(t, r.at, r.at + .18)); });
    const dots = next ? 60 * E.out(E.seg(t, next.at - .8, next.at - .65)) : 0; let y = TOP + 14 + Math.min(0, BOT - TOP - 30 - hSum - dots);
    g.save(); g.beginPath(); g.rect(100, TOP, 810, BOT - TOP - 8); g.clip();
    for (const r of on) { const p = E.out(E.seg(t, r.at, r.at + .18)); g.globalAlpha = p;
      if (!r.name) { ENG.text(r.L[0], 505, y + 40, { f: 'tx', size: 32, col: '#9aa5b1', align: 'center', shadow: false }); y += (r.h + 16) * p; continue; }
      g.fillStyle = '#1c2530'; g.fillRect(120, y, 84, 84); ENG.person(141, y + 8, 14, r.col, 0, r.i);
      const w = 660; g.fillStyle = '#06090f'; g.fillRect(222, y + 6, w, r.h); g.fillStyle = '#1c2530'; g.fillRect(222, y, w, r.h); g.fillStyle = r.col; g.fillRect(222, y, 8, r.h);
      ENG.text(r.name, 252, y + 40, { size: 32, col: r.col, shadow: false }); r.L.forEach((l, k) => ENG.text(l, 252, y + 90 + k * 54, { f: 'pix', size: 48, shadow: false }));
      y += (r.h + 16) * p; }
    g.globalAlpha = 1; if (dots > 30) for (let k = 0; k < 3; k++) { g.fillStyle = Math.floor(t * 7) % 3 === k ? '#f3ecd9' : '#46566a'; g.fillRect(230 + k * 30, y + 14, 16, 16); }
    g.restore();
    if (t >= 12.6) { const p = E.back(E.seg(t, 12.6, 12.85)); g.save(); g.translate(505, 1325); g.scale(p, p); g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text("WHO'S THE FREE RIDER? TAG THEM", 0, 14, { size: 38, col: '#1b1206', align: 'center', shadow: false }); g.restore(); }
    ENG.watermark();
  } };
})();
