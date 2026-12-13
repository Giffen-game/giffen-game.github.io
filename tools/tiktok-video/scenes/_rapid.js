// "10 points or 100?", viewer-plays version. Frame 0: the prompt, huge, with "SAY YOUR ANSWER" and a 2-second countdown.
// Then answers slam down one after another with their real scores, the camera punching in on each; the last one gets a
// slowed-down drumroll before it lands as the explosion. Ends on "What did you say?".
// cfg: { seed, topic, q, answers: [[answer, tier, twist?]...] } (last answer is the finale; tiers must match the bank)
window.RAPID = cfg => {
  const { g, E, W } = ENG, A = [], PTS = { 1: 10, 2: 25, 3: 45, 4: 70, 5: 100 };
  const ASK = 2, rows = [], n = cfg.answers.length;
  // timeline: quick slams 0.7 s apart, a beat for a twist, then a 1.2 s drumroll for the finale
  let t = ASK + .45; cfg.answers.forEach(([ans, tier, twist], i) => { const fin = i === n - 1, r = { ans, tier, twist, fin, in: t };
    if (fin) { r.land = t + 1.25; const steps = []; let x = t + .1, dt = .06; const R = ENG.rng(cfg.seed || 1); while (x < r.land - .12) { let v; do v = 1 + Math.floor(R() * 5); while (v === steps.at(-1)?.v); steps.push({ t: x, v }); x += dt; dt *= 1.22; } r.steps = steps; }
    else r.land = t + .12;
    rows.push(r); t = r.land + (fin ? 0 : twist ? 1.0 : .6); });
  const last = rows.at(-1), END = last.land + 2.1;
  for (let k = 0; k < 8; k++) A.push([k * .25, 'tick', .45 + k * .05]);
  A.push([ASK, 'stamp', 1]);
  for (const r of rows) { A.push([r.in, 'whoosh', .35]); if (r.fin) { for (const s of r.steps) A.push([s.t, 'tick', .6]); A.push([r.land, 'giffen', 1], [r.land, 'land', .9], [r.land + .12, 'stamp', 1], [r.land + .05, 'cash', .7]); }
    else A.push([r.land, 'land', .8], [r.land, r.tier >= 4 ? 'cash' : 'pop', .7]); if (r.twist) A.push([r.land + .25, 'stamp', .8]); }
  // layout inside the safe zone (300..1460): compact prompt, three rows, the finale row, the watermark
  const QY = 312, ROW = i => 540 + i * 180, FY = ROW(n - 1);
  function floor(t, hot) {
    g.drawImage(ENG.IMG.sky, (-t * 10) % 1080, 0, 1080, 360); g.drawImage(ENG.IMG.sky, (-t * 10) % 1080 + 1080, 0, 1080, 360);
    ENG.tile(ENG.IMG.wall, 0, 360, 6); g.fillStyle = '#06090fb0'; g.fillRect(0, 360, W, 1600);
    const R2 = ENG.rng(Math.floor(t * 9) + 3); for (let x = -60; x < W; x += 576) { ENG.img(ENG.IMG.floor, x, 1000); const p = ENG.pen(x, 1000);
      for (let yy = 9; yy < 31; yy += 4) for (let xx = 17; xx < 79; xx += 4) { const r = R2(); if (r < .45) p(xx, yy, 2, 1, hot || r < .25 ? '#39d353' : '#ff5a4f'); } }
    g.fillStyle = '#06090f99'; g.fillRect(0, 1000, W, 400);
    for (let k = 0, x = 3; x < 120; x += 12, k++) { const jump = hot ? Math.max(0, Math.sin((t - last.land) * 12 + k)) * 40 : 0;
      ENG.person(x * 9, 1310 - jump, 9, ['#2b5bb8', '#8f1d22', '#3a6b3a', '#46566a', '#7a3a5a', '#6b4b22'][k % 6], hot && Math.floor(t * 8 + k) % 2, k); }
  }
  // a score badge in the tier colour (grey and blurred while it spins)
  function badge(x, y, w, h, tier, pts, spinning) {
    const col = spinning ? '#8d96a3' : ENG.TIER[tier][1];
    g.fillStyle = '#06090f'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = spinning ? '#141a22' : '#0b0f15'; g.fillRect(x, y, w, h);
    g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(x + 4, y + 4, w - 8, h - 8);
    if (spinning) { g.save(); g.globalAlpha = .35; for (const dy of [-26, 26]) ENG.text(String(pts), x + w / 2, y + h * .62 + dy, { size: h * .5, col, align: 'center' }); g.restore(); }
    ENG.text(String(pts), x + w / 2, y + h * .62, { size: h * .5, col, align: 'center', alpha: spinning ? .6 : 1 });
    ENG.text(spinning ? '???' : ENG.TIER[tier][0], x + w / 2, y + h - 16, { size: Math.round(h * .14), col, align: 'center' });
  }
  function row(t, r, i) {
    if (t < r.in) return; const fin = r.fin, y = ROW(i), h = fin ? 190 : 160, x = 96, w = 818;
    const p = E.out(E.seg(t, r.in, r.in + .14)), sx = (1 - p) * 900; // flies in from the right
    const sl = fin ? 1 : 1 + .25 * (1 - E.out(E.seg(t, r.land, r.land + .2)));
    g.save(); g.translate(x + w / 2 + sx, y + h / 2); g.scale(sl, sl); g.translate(-(x + w / 2), -(y + h / 2));
    const landed = t >= r.land, col = landed ? ENG.TIER[r.tier][1] : '#46566a';
    g.fillStyle = '#06090f'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = fin && landed ? '#2a2208' : '#0b0f15'; g.fillRect(x, y, w, h);
    g.fillStyle = col; g.fillRect(x, y, 12, h);
    const bw = fin ? 300 : 250, aw = w - bw - 60, lines = ENG.wrap(r.ans, aw, fin ? 72 : 60, 'pix'), fs = lines.length > 1 ? (fin ? 58 : 50) : (fin ? 72 : 60);
    ENG.wrap(r.ans, aw, fs, 'pix').forEach((l, k, L) => ENG.text(l, x + 40, y + h / 2 + fs * .35 + (k - (L.length - 1) / 2) * fs * 1.05, { f: 'pix', size: fs }));
    if (fin && !landed) { const st = r.steps.findLast(s => t >= s.t) || r.steps[0]; badge(x + w - bw - 14, y + 14, bw, h - 28, st.v, PTS[st.v], true); }
    else if (landed) badge(x + w - bw - 14, y + 14, bw, h - 28, r.tier, PTS[r.tier], false);
    g.restore();
    if (p === 1 && sl === 1) ENG.keep('row', x - 5, y - 5, w + 10, h + 10);
    // the twist: an everyday-sounding answer that scores high
    if (r.twist && t > r.land + .25) { const sp = E.seg(t, r.land + .25, r.land + .4); g.save(); g.translate(700, y - 6); g.rotate(-.06); const sc = 1.8 - .8 * E.out(sp); g.scale(sc, sc);
      g.fillStyle = '#06090f'; g.fillRect(-150, -34, 300, 62); g.fillStyle = '#ff8ad8'; g.fillRect(-144, -28, 288, 50); ENG.text(r.twist, 0, 10, { size: 32, col: '#1b1206', align: 'center', shadow: false }); g.restore(); }
  }
  return window.SCENE = { dur: END, audio: A, draw(t) {
    ENG.bg('#090c12'); const hot = t >= last.land;
    // camera: a slow push during the countdown, a punch-in on every slam, a slow creep during the drumroll, a big punch on the 100
    let z = 1, fy = 900; const [sx, sy] = [ENG.shake(t, ASK, 12), ...rows.map(r => ENG.shake(t, r.land, r.fin ? 34 : 12))].reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
    if (t < ASK) { z = 1 + .05 * t / ASK; fy = 800; }
    else { const cur = rows.findLast(r => t >= r.land) || null, i = rows.indexOf(cur);
      if (cur) { const k = 1 - E.out(E.seg(t, cur.land, cur.land + .45)); z = 1 + (cur.fin ? .12 : .06) * k; fy = ROW(i) + 80; }
      if (t >= last.in && t < last.land) { z = 1 + .1 * E.inOut(E.seg(t, last.in, last.land)); fy = FY + 100; } }
    g.setTransform(z, 0, 0, z, 505 * (1 - z) + sx, fy * (1 - z) + sy);
    floor(t, hot);
    if (t < ASK + .3) {
      // the ask: hook, the prompt huge, a draining countdown
      const out = E.inOut(E.seg(t, ASK, ASK + .3)); g.save(); g.globalAlpha = 1 - out;
      ENG.bigHook(t, ['SAY YOUR', 'ANSWER'], 312, { size: 104, t0: -1 });
      const L = ENG.wrap(cfg.q, 740, 92, 'pix'), ph = 120 + L.length * 104; ENG.panel(90, 600, 830, ph);
      ENG.text(cfg.topic, 140, 668, { f: 'tx', size: 34, col: '#e6b85d', shadow: false });
      L.forEach((l, i) => ENG.text(l, 140, 770 + i * 104, { f: 'pix', size: 92 }));
      const left = E.clamp(1 - t / ASK), by = 600 + ph + 40; g.fillStyle = '#06090f'; g.fillRect(90, by, 830, 56); g.fillStyle = left < .3 ? '#ff5a4f' : '#ffd84a'; g.fillRect(98, by + 8, 814 * left, 40);
      ENG.text(String(Math.max(1, Math.ceil(left * ASK))), 505, by + 130, { size: 80, col: '#f3ecd9', align: 'center' });
      if (out === 0) ENG.keep('ask', 90, 600, 830, ph + 170);
      g.restore();
    } else {
      // the prompt, compact at the top
      const p = E.out(E.seg(t, ASK + .15, ASK + .45)), L = ENG.wrap(cfg.q, 760, 58, 'pix'), ph = 70 + L.length * 64;
      g.save(); g.globalAlpha = p; ENG.panel(90, QY, 830, ph); L.forEach((l, i) => ENG.text(l, 130, QY + 82 + i * 64, { f: 'pix', size: 58 })); g.restore();
      if (p === 1) ENG.keep('prompt', 90, QY, 830, ph);
      // during the drumroll everything but the finale dims
      rows.forEach((r, i) => { if (!r.fin) row(t, r, i); });
      if (t >= last.in && t < last.land) { g.fillStyle = `rgba(6,9,15,${.55 * E.seg(t, last.in, last.in + .3)})`; g.fillRect(-200, -200, W + 400, 2400); }
      if (hot) ENG.confetti(t, last.land, 505, FY + 100, 110, 11);
      row(t, last, n - 1);
      if (hot) { const sp = E.seg(t, last.land + .12, last.land + .3); if (sp > 0) { g.save(); g.translate(720, FY - 12); g.rotate(-.08); const sc = 2.2 - 1.2 * E.out(sp); g.scale(sc, sc);
        g.fillStyle = '#06090f'; g.fillRect(-180, -48, 360, 90); g.fillStyle = '#ffd84a'; g.fillRect(-172, -40, 344, 74); g.fillStyle = '#0b0f15'; g.fillRect(-164, -32, 328, 58);
        ENG.text('GIFFEN!', 0, 16, { size: 50, col: '#ffd84a', align: 'center', shadow: false }); g.restore(); } }
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (t >= ASK && t < ASK + .45) { const p = E.seg(t, ASK, ASK + .45); g.save(); g.globalAlpha = 1 - p; g.translate(540, 900); g.scale(1 + p * .6, 1 + p * .6); ENG.text('TIME!', 0, 40, { size: 180, col: '#ff5a4f', align: 'center' }); g.restore(); }
    if (hot) ENG.flash(t, last.land, '#ffd84a', .35, .35);
    if (t >= last.land + .6) { const p = E.back(E.seg(t, last.land + .6, last.land + .9)); g.save(); g.translate(505, 1325); g.scale(p, p);
      g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text('WHAT DID YOU SAY? ▼', 0, 18, { size: 50, col: '#1b1206', align: 'center', shadow: false }); g.restore();
      if (p >= 1) ENG.keep('cta', 90, 1280, 830, 88); }
    ENG.watermark();
  } };
};
