// "10 points or 100?" videos. Shared pieces (TENKIT) and two formats:
//   RAPID: frame 0 is the prompt, huge, with a hook and a 2-second countdown. Then answers slam down one after another
//          with their real scores, the camera punching in on each; the last gets a slowed-down drumroll and lands as the
//          explosion. cfg: { seed, topic, q, hook?, answers: [[answer, tier, twist?]...] } (last = finale)
//   PICK:  frame 0 shows four answers with hidden scores: "one scores 100, which?". A 3-second countdown, then the scores
//          flip one by one, the 100 last after a drumroll. cfg: { seed, topic, q, hook, answers: [[answer, tier]...] }
// Tiers must match question-bank.js (tier 1..5 = 10/25/45/70/100). Layout keeps to the safe zone (300..1460, 90..920).
window.TENKIT = (() => {
  const { g, E, W } = ENG, PTS = { 1: 10, 2: 25, 3: 45, 4: 70, 5: 100 };
  // the trading floor behind everything: skyline, wall, the board flickering, traders (jumping once it's hot)
  function floor(t, hot, t100) {
    g.drawImage(ENG.IMG.sky, (-t * 10) % 1080, 0, 1080, 360); g.drawImage(ENG.IMG.sky, (-t * 10) % 1080 + 1080, 0, 1080, 360);
    ENG.tile(ENG.IMG.wall, 0, 360, 6); g.fillStyle = '#06090fb0'; g.fillRect(0, 360, W, 1600);
    const R2 = ENG.rng(Math.floor(t * 9) + 3); for (let x = -60; x < W; x += 576) { ENG.img(ENG.IMG.floor, x, 1000); const p = ENG.pen(x, 1000);
      for (let yy = 9; yy < 31; yy += 4) for (let xx = 17; xx < 79; xx += 4) { const r = R2(); if (r < .45) p(xx, yy, 2, 1, hot || r < .25 ? '#39d353' : '#ff5a4f'); } }
    g.fillStyle = '#06090f99'; g.fillRect(0, 1000, W, 1000);
    for (let k = 0, x = 3; x < 120; x += 12, k++) { const jump = hot ? Math.max(0, Math.sin((t - t100) * 12 + k)) * 40 : 0;
      ENG.person(x * 9, 1310 - jump, 9, ['#2b5bb8', '#8f1d22', '#3a6b3a', '#46566a', '#7a3a5a', '#6b4b22'][k % 6], hot && Math.floor(t * 8 + k) % 2, k); }
  }
  // a score badge in the tier colour; grey with "???" while it spins, "?" before it is shown
  function badge(x, y, w, h, tier, pts, mode) {
    const spin = mode === 'spin', hid = mode === 'hidden', col = spin || hid ? '#8d96a3' : ENG.TIER[tier][1];
    g.fillStyle = '#06090f'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = spin || hid ? '#141a22' : '#0b0f15'; g.fillRect(x, y, w, h);
    g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(x + 4, y + 4, w - 8, h - 8);
    if (hid) { ENG.text('?', x + w / 2, y + h * .7, { size: h * .62, col, align: 'center' }); return; }
    if (spin) { g.save(); g.globalAlpha = .35; for (const dy of [-26, 26]) ENG.text(String(pts), x + w / 2, y + h * .62 + dy, { size: h * .5, col, align: 'center' }); g.restore(); }
    ENG.text(String(pts), x + w / 2, y + h * .62, { size: h * .5, col, align: 'center', alpha: spin ? .6 : 1 });
    ENG.text(spin ? '???' : ENG.TIER[tier][0], x + w / 2, y + h - 14, { size: Math.round(h * .14), col, align: 'center' });
  }
  // grey scores flicking past during a drumroll, slowing down (seeded, never the same twice in a row)
  function steps(seed, a, b) { const out = []; let x = a + .1, dt = .06; const R = ENG.rng(seed || 1); while (x < b - .12) { let v; do v = 1 + Math.floor(R() * 5); while (v === out.at(-1)?.v); out.push({ t: x, v }); x += dt; dt *= 1.22; } return out; }
  // a stamp, slammed on at t0 (scale 2.2 -> 1), tilted
  function stamp(t, t0, x, y, txt, { w = 360, size = 50, col = '#ffd84a', ink = '#0b0f15', fg = col } = {}) {
    const sp = E.seg(t, t0, t0 + .18); if (sp <= 0) return; g.save(); g.translate(x, y); g.rotate(-.05); const sc = 2.2 - 1.2 * E.out(sp); g.scale(sc, sc);
    g.fillStyle = '#06090f'; g.fillRect(-w / 2, -size, w, size * 1.8); g.fillStyle = col; g.fillRect(-w / 2 + 8, -size + 8, w - 16, size * 1.8 - 16); g.fillStyle = ink; g.fillRect(-w / 2 + 16, -size + 16, w - 32, size * 1.8 - 32);
    ENG.text(txt, 0, size * .32, { size, col: fg, align: 'center', shadow: false }); g.restore();
  }
  // the bottom slot (1280..1368): the GIFFEN! stamp when the 100 lands, then the question for the comments
  function bottom(t, land, cta) {
    if (t >= land + .12 && t < land + .8) { g.save(); g.globalAlpha = 1 - E.seg(t, land + .65, land + .8); stamp(t, land + .12, 505, 1322, 'GIFFEN!', { w: 520, size: 64 }); g.restore(); }
    if (t >= land + .8) { const p = E.back(E.seg(t, land + .8, land + 1.05)); g.save(); g.translate(505, 1325); g.scale(p, p);
      g.fillStyle = '#06090f'; g.fillRect(-415, -45, 830, 88); g.fillStyle = '#ffd84a'; g.fillRect(-409, -39, 818, 76); ENG.text(cta, 0, 18, { size: 50, col: '#1b1206', align: 'center', shadow: false }); g.restore();
      if (p >= 1) ENG.keep('cta', 90, 1280, 830, 88); }
  }
  // a countdown bar with the seconds left, big, inside it
  function timer(t, dur, y, h) {
    const left = E.clamp(1 - t / dur); g.fillStyle = '#06090f'; g.fillRect(90, y, 830, h); g.fillStyle = left < .34 ? '#ff5a4f' : '#ffd84a'; g.fillRect(98, y + 8, 814 * left, h - 16);
    ENG.text(String(Math.max(1, Math.ceil(left * dur))), 505, y + h / 2 + h * .3, { size: h * .8, col: '#f3ecd9', align: 'center' }); ENG.keep('timer', 90, y, 830, h);
  }
  function burst(t, t0, txt = 'TIME!') { if (t < t0 || t >= t0 + .45) return; const p = E.seg(t, t0, t0 + .45); g.save(); g.globalAlpha = 1 - p; g.translate(540, 900); g.scale(1 + p * .6, 1 + p * .6); ENG.text(txt, 0, 40, { size: 180, col: '#ff5a4f', align: 'center' }); g.restore(); }
  // an answer row: coloured edge, optional letter, the answer in Pixelify (shrinks to fit), room for the badge on the right
  function rowBox(x, y, w, h, ans, size, edge, fill, bw, letter) {
    g.fillStyle = '#06090f'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = fill; g.fillRect(x, y, w, h); g.fillStyle = edge; g.fillRect(x, y, 12, h);
    let lx = x + 40; if (letter) { ENG.text(letter, x + 52, y + h / 2 + 22, { size: 60, col: edge, align: 'center' }); lx = x + 100; }
    const aw = x + w - bw - 30 - lx, one = ENG.wrap(ans, aw, size, 'pix').length === 1, fs = one ? size : Math.round(size * .82), L = ENG.wrap(ans, aw, fs, 'pix');
    L.forEach((l, k) => ENG.text(l, lx, y + h / 2 + fs * .35 + (k - (L.length - 1) / 2) * fs * 1.05, { f: 'pix', size: fs }));
  }
  return { PTS, floor, badge, steps, stamp, bottom, timer, burst, rowBox };
})();

window.RAPID = cfg => {
  const { g, E, W } = ENG, K = TENKIT, A = [], ASK = 2, rows = [], n = cfg.answers.length;
  // timeline: quick slams 0.6 s apart, a beat after a twist, then a 1.25 s drumroll for the finale
  let t = ASK + .45; cfg.answers.forEach(([ans, tier, twist], i) => { const fin = i === n - 1, r = { ans, tier, twist, fin, in: t };
    r.land = fin ? t + 1.25 : t + .12; if (fin) r.steps = K.steps(cfg.seed, t, r.land);
    rows.push(r); t = r.land + (fin ? 0 : twist ? 1.0 : .6); });
  const last = rows.at(-1), END = last.land + 2.2;
  for (let k = 0; k < 8; k++) A.push([k * .25, 'tick', .45 + k * .05]);
  A.push([ASK, 'stamp', 1]);
  for (const r of rows) { A.push([r.in, 'whoosh', .35]); if (r.fin) { for (const s of r.steps) A.push([s.t, 'tick', .6]); A.push([r.land, 'giffen', 1], [r.land, 'land', .9], [r.land + .12, 'stamp', 1], [r.land + .05, 'cash', .7]); }
    else A.push([r.land, 'land', .8], [r.land, r.tier >= 4 ? 'cash' : 'pop', .7]); if (r.twist) A.push([r.land + .25, 'stamp', .8]); }
  const QY = 312, ROW = i => 540 + i * 180, FY = ROW(n - 1);
  function row(t, r, i) {
    if (t < r.in) return; const fin = r.fin, y = ROW(i), h = fin ? 190 : 160, x = 96, w = 818, bw = fin ? 300 : 250;
    const p = E.out(E.seg(t, r.in, r.in + .14)), sx = (1 - p) * 900, sl = fin ? 1 : 1 + .25 * (1 - E.out(E.seg(t, r.land, r.land + .2))), landed = t >= r.land;
    g.save(); g.translate(x + w / 2 + sx, y + h / 2); g.scale(sl, sl); g.translate(-(x + w / 2), -(y + h / 2));
    K.rowBox(x, y, w, h, r.ans, fin ? 72 : 60, landed ? ENG.TIER[r.tier][1] : '#46566a', fin && landed ? '#2a2208' : '#0b0f15', bw);
    if (fin && !landed) { const st = r.steps.findLast(s => t >= s.t) || r.steps[0]; K.badge(x + w - bw - 14, y + 14, bw, h - 28, st.v, K.PTS[st.v], 'spin'); }
    else if (landed) K.badge(x + w - bw - 14, y + 14, bw, h - 28, r.tier, K.PTS[r.tier]);
    g.restore(); if (p === 1 && sl === 1) ENG.keep('row', x - 5, y - 5, w + 10, h + 10);
  }
  // the twist stamp sits in the empty slot below its row until the next answer flies in over it
  function twist(t, r, i) { const nx = rows[i + 1]; if (!r.twist || t < r.land + .25 || (nx && t > nx.in + .1)) return; g.font = `48px ${'Bourse'}`; const w = Math.min(830, g.measureText(r.twist.toUpperCase()).width + 90);
    K.stamp(t, r.land + .25, 505, ROW(i + 1) + 80, r.twist, { w, size: 48, col: '#ff8ad8', ink: '#ff8ad8', fg: '#1b1206' }); }
  return window.SCENE = { dur: END, audio: A, draw(t) {
    ENG.bg('#090c12'); const hot = t >= last.land;
    let z = 1, fy = 900; const [sx, sy] = [ENG.shake(t, ASK, 12), ...rows.map(r => ENG.shake(t, r.land, r.fin ? 34 : 12))].reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
    if (t < ASK) { z = 1 + .05 * t / ASK; fy = 800; }
    else { const cur = rows.findLast(r => t >= r.land) || null, i = rows.indexOf(cur);
      if (cur) { const k = 1 - E.out(E.seg(t, cur.land, cur.land + .45)); z = 1 + (cur.fin ? .12 : .06) * k; fy = ROW(i) + 80; }
      if (t >= last.in && t < last.land) { z = 1 + .1 * E.inOut(E.seg(t, last.in, last.land)); fy = FY + 100; } }
    g.setTransform(z, 0, 0, z, 505 * (1 - z) + sx, fy * (1 - z) + sy);
    K.floor(t, hot, last.land);
    if (t < ASK + .3) {
      // the ask: hook, the prompt huge in the middle, the countdown bar along the bottom
      const out = E.inOut(E.seg(t, ASK, ASK + .3)); g.save(); g.globalAlpha = 1 - out;
      const hh = ENG.bigHook(t, cfg.hook || ['SAY YOUR', 'ANSWER'], 312, { size: 104, t0: -1 });
      const L = ENG.wrap(cfg.q, 740, 92, 'pix'), ph = 120 + L.length * 104, top = 312 + hh + 20, py = top + Math.max(0, (1216 - top - ph) / 2);
      ENG.panel(90, py, 830, ph); ENG.text(cfg.topic, 140, py + 68, { f: 'tx', size: 34, col: '#e6b85d', shadow: false });
      L.forEach((l, i) => ENG.text(l, 140, py + 170 + i * 104, { f: 'pix', size: 92 }));
      if (out === 0) ENG.keep('ask', 90, py, 830, ph);
      K.timer(t, ASK, 1236, 130); g.restore();
    } else {
      const p = E.out(E.seg(t, ASK + .15, ASK + .45)), L = ENG.wrap(cfg.q, 760, 58, 'pix'), ph = 70 + L.length * 64;
      g.save(); g.globalAlpha = p; ENG.panel(90, QY, 830, ph); L.forEach((l, i) => ENG.text(l, 130, QY + 82 + i * 64, { f: 'pix', size: 58 })); g.restore();
      if (p === 1) ENG.keep('prompt', 90, QY, 830, ph);
      rows.forEach((r, i) => { if (!r.fin) { row(t, r, i); twist(t, r, i); } });
      if (t >= last.in && t < last.land) { g.fillStyle = `rgba(6,9,15,${.55 * E.seg(t, last.in, last.in + .3)})`; g.fillRect(-200, -200, W + 400, 2400); }
      if (hot) ENG.confetti(t, last.land, 505, FY + 100, 110, 11);
      row(t, last, n - 1);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    K.burst(t, ASK); if (hot) ENG.flash(t, last.land, '#ffd84a', .35, .35);
    K.bottom(t, last.land, cfg.cta || 'WHAT DID YOU SAY? ▼');
    ENG.watermark();
  } };
};

window.PICK = cfg => {
  const { g, E, W } = ENG, K = TENKIT, A = [], ASK = 3, n = cfg.answers.length, LET = 'ABCD';
  const rows = cfg.answers.map(([ans, tier], i) => ({ ans, tier, i, fin: tier === 5 }));
  // reveal the others first (lowest first), each 0.55 s apart; then the 100 after a 1.2 s drumroll
  let t = ASK + .4; const order = rows.filter(r => !r.fin).sort((a, b) => a.tier - b.tier); order.forEach(r => { r.land = t; t += .55; });
  const last = rows.find(r => r.fin); last.in = t - .1; last.land = t + 1.2; last.steps = K.steps(cfg.seed, last.in, last.land); order.push(last);
  const END = last.land + 2.2;
  for (let k = 0; k < 12; k++) A.push([k * .25, 'tick', .4 + k * .04]);
  A.push([ASK, 'stamp', 1]); for (const r of order) if (!r.fin) A.push([r.land, 'flip', .8], [r.land, r.tier >= 4 ? 'cash' : 'pop', .7]);
  for (const s of last.steps) A.push([s.t, 'tick', .6]); A.push([last.land, 'giffen', 1], [last.land, 'land', .9], [last.land + .12, 'stamp', 1], [last.land + .05, 'cash', .7]);
  const ROW = i => 704 + i * 144, RH = 130;
  return window.SCENE = { dur: END, audio: A, draw(t) {
    ENG.bg('#090c12'); const hot = t >= last.land, cur = order.findLast(r => t >= r.land);
    let z = 1 + .04 * E.seg(t, 0, ASK), fy = 900; const [sx, sy] = [ENG.shake(t, ASK, 12), ...order.map(r => ENG.shake(t, r.land, r.fin ? 34 : 10))].reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
    if (t >= ASK) { z = 1; if (cur) { z = 1 + (cur.fin ? .12 : .05) * (1 - E.out(E.seg(t, cur.land, cur.land + .45))); fy = ROW(cur.i) + 65; } if (t >= last.in && t < last.land) { z = 1 + .1 * E.inOut(E.seg(t, last.in, last.land)); fy = ROW(last.i) + 65; } }
    g.setTransform(z, 0, 0, z, 505 * (1 - z) + sx, fy * (1 - z) + sy);
    K.floor(t, hot, last.land);
    const hh = ENG.bigHook(t, cfg.hook, 312, { size: 92, t0: -1 });
    const L = ENG.wrap(cfg.q, 760, 56, 'pix'), py = 312 + hh + 14, ph = 44 + L.length * 62; ENG.panel(90, py, 830, ph); L.forEach((l, i) => ENG.text(l, 130, py + 70 + i * 62, { f: 'pix', size: 56 })); ENG.keep('prompt', 90, py, 830, ph);
    const roll = t >= last.in && t < last.land, dim = roll ? .55 * E.seg(t, last.in, last.in + .3) : 0;
    const drawRow = r => { const y = ROW(r.i), x = 96, w = 818, bw = 220, shown = t >= r.land, sl = shown && !r.fin ? 1 + .12 * (1 - E.out(E.seg(t, r.land, r.land + .2))) : 1;
      g.save(); g.translate(x + w / 2, y + RH / 2); g.scale(sl, sl); g.translate(-(x + w / 2), -(y + RH / 2));
      K.rowBox(x, y, w, RH, r.ans, 54, shown ? ENG.TIER[r.tier][1] : '#e6b85d', r.fin && shown ? '#2a2208' : '#0b0f15', bw, LET[r.i]);
      const bx = x + w - bw - 12, by = y + 12, bh = RH - 24;
      if (shown) K.badge(bx, by, bw, bh, r.tier, K.PTS[r.tier]); else if (r.fin && roll) { const st = r.steps.findLast(s => t >= s.t) || r.steps[0]; K.badge(bx, by, bw, bh, st.v, K.PTS[st.v], 'spin'); } else K.badge(bx, by, bw, bh, 0, 0, 'hidden');
      g.restore(); ENG.keep('row', x - 5, y - 5, w + 10, RH + 10); };
    rows.filter(r => !r.fin).forEach(drawRow);
    if (dim) { g.fillStyle = `rgba(6,9,15,${dim})`; g.fillRect(-200, ROW(0) - 10, W + 400, ROW(n - 1) + RH + 20 - ROW(0)); }
    if (hot) ENG.confetti(t, last.land, 505, ROW(last.i) + 65, 110, 11);
    drawRow(last);
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (t < ASK + .3) { g.save(); g.globalAlpha = 1 - E.seg(t, ASK, ASK + .3); K.timer(t, ASK, 1282, 84); g.restore(); }
    K.burst(t, ASK); if (hot) ENG.flash(t, last.land, '#ffd84a', .35, .35);
    K.bottom(t, last.land, cfg.cta || 'DID YOU PICK IT? ▼');
    ENG.watermark();
  } };
};
