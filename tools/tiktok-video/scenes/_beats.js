// Short loopable videos (5-9 s): the hook and the prompt are on screen from frame 0, then answers land one by one
// (a drumroll for the last if roll: true), an optional stamp, a note line, and a closing CTA. Ends on a quick hold so the
// loop restarts straight on the hook. cfg: { seed, hook: [lines], topic, q, rows: [{ at, ans, tier (1-5, or 0: no score),
// roll?, stamp? (over the badge side) }], size? (answer text px), note?: { at, text }, cta: { at, text }, end } (tiers must match question-bank.js)
window.BEATS = cfg => {
  const { g, E } = ENG, K = TENKIT, A = [], END = cfg.end;
  const rows = cfg.rows.map(r => ({ ...r, land: r.roll ? r.at + 1.1 : r.at + .12, steps: r.roll ? K.steps(cfg.seed, r.at, r.at + 1.1) : null }));
  const last = rows.at(-1);
  for (const r of rows) { A.push([r.at, 'whoosh', .35]); if (r.roll) r.steps.forEach(s => A.push([s.t, 'tick', .6]));
    A.push([r.land, 'land', .8], [r.land, r.tier >= 5 ? 'giffen' : r.tier >= 4 ? 'cash' : 'pop', .8]); if (r.stamp) A.push([r.land + .3, 'stamp', 1]); }
  if (cfg.cta) A.push([cfg.cta.at, 'pop', .6]);
  return window.SCENE = { dur: END, audio: A, draw(t) {
    ENG.bg('#090c12');
    const [sx, sy] = rows.map(r => ENG.shake(t, r.land, r.tier >= 5 ? 28 : r.stamp ? 22 : 8)).reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
    g.setTransform(1, 0, 0, 1, sx, sy);
    K.floor(t, last.tier >= 5 && t >= last.land, last.land);
    const hh = ENG.bigHook(t, cfg.hook, 312, { size: 92, t0: -1, col: cfg.hookCol || '#ffd84a' });
    const L = ENG.wrap(cfg.q, 760, 56, 'pix'), py = 312 + hh + 18, ph = 96 + L.length * 62;
    ENG.panel(90, py, 830, ph); ENG.text(cfg.topic, 130, py + 62, { f: 'tx', size: 32, col: '#e6b85d', shadow: false });
    L.forEach((l, i) => ENG.text(l, 130, py + 132 + i * 62, { f: 'pix', size: 56 })); ENG.keep('prompt', 90, py, 830, ph);
    const RH = 132, Y0 = py + ph + 26;
    rows.forEach((r, i) => { if (t < r.at) return; const y = Y0 + i * (RH + 16), x = 96, w = 818, bw = 250, p = E.out(E.seg(t, r.at, r.at + .14)), landed = t >= r.land;
      g.save(); g.translate((1 - p) * 900, 0);
      const col = landed ? ENG.TIER[r.tier][1] : '#46566a';
      K.rowBox(x, y, w, RH, r.ans, cfg.size || 56, col, landed && r.tier >= 5 ? '#2a2208' : '#0b0f15', bw);
      const bx = x + w - bw - 12, by = y + 12, bh = RH - 24;
      if (landed) K.badge(bx, by, bw, bh, r.tier, r.tier ? K.PTS[r.tier] : 0); else if (r.roll) { const st = r.steps.findLast(s => t >= s.t) || r.steps[0]; K.badge(bx, by, bw, bh, st.v, K.PTS[st.v], 'spin'); } else K.badge(bx, by, bw, bh, 0, 0, 'hidden');
      g.restore(); if (p === 1) ENG.keep('row', x - 5, y - 5, w + 10, RH + 10);
      if (r.stamp && t >= r.land + .3) { g.font = '56px Bourse'; K.stamp(t, r.land + .3, 690, y + RH / 2, r.stamp, { w: g.measureText(r.stamp).width + 120, size: 56, col: '#ff5a4f', ink: '#ff5a4f', fg: '#1b1206' }); } });
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (last.tier >= 5) { ENG.confetti(t, last.land, 505, Y0 + (rows.length - 1) * (RH + 16) + 60, 90, 11); ENG.flash(t, last.land, '#ffd84a', .35, .35); }
    // the note: a plain-English line on a solid panel under the rows
    if (cfg.note && t >= cfg.note.at) { const p = E.out(E.seg(t, cfg.note.at, cfg.note.at + .2)), NL = ENG.wrap(cfg.note.text, 760, 44, 'pix'), ny = Y0 + rows.length * (RH + 16) + 6, nh = 40 + NL.length * 54;
      g.save(); g.globalAlpha = p; g.fillStyle = '#06090f'; g.fillRect(86, ny - 4, 838, nh + 8); g.fillStyle = '#f3ecd9'; g.fillRect(90, ny, 830, nh);
      NL.forEach((l, i) => ENG.text(l, 505, ny + 56 + i * 54, { f: 'pix', size: 44, col: '#1b1206', align: 'center', shadow: false })); g.restore(); ENG.keep('note', 90, ny, 830, nh); }
    if (cfg.cta && t >= cfg.cta.at) { const p = E.back(E.seg(t, cfg.cta.at, cfg.cta.at + .25)); g.save(); g.translate(505, 1325); g.scale(p, p);
      let fs = 50; for (;;) { g.font = `${fs}px Bourse`; if (fs <= 30 || g.measureText(cfg.cta.text.toUpperCase()).width <= 780) break; fs -= 2; }
      g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text(cfg.cta.text, 0, fs * .36, { size: fs, col: '#1b1206', align: 'center', shadow: false }); g.restore();
      if (p >= 1) ENG.keep('cta', 90, 1280, 830, 88); }
    ENG.watermark();
  } };
};
