// "10 points or 100?": a trading-floor reveal. The same prompt twice; the price board spins while you guess, then lands.
window.TEN = cfg => {
  const { g, E, IMG, W } = ENG, A = [];
  const CH = .075, rounds = [], R = ENG.rng(cfg.seed || 1);
  let t = .1;
  for (const [ans, tier, pts] of cfg.answers) {
    const r0 = t, ty0 = r0 + .4, tt = ty0 + ans.length * CH, press = tt + .15, roll0 = press + .12, land = roll0 + 1.6;
    // the board's spin: each change a little slower than the last, ending on the real tier
    const steps = []; let k = 0, dt = .05, x = roll0; while (x < land - .3) { let v; do v = 1 + Math.floor(R() * 5); while (v === steps.at(-1)?.v || (x + dt >= land - .3 && v === tier)); steps.push({ t: x, v }); x += dt; dt *= 1.16; k++; }
    steps.push({ t: land, v: tier });
    rounds.push({ ans, tier, pts, r0, ty0, tt, press, roll0, land, steps });
    for (let i = 0; i < ans.length; i++) if (ans[i] !== ' ') A.push([ty0 + i * CH, 'key', .7]);
    A.push([press, 'pop', .8]); for (const s of steps.slice(0, -1)) A.push([s.t, 'tick', .6]);
    A.push([land, tier === 5 ? 'giffen' : 'low', 1]); A.push([land, 'land', .8]);
    if (tier === 5) A.push([land + .15, 'stamp', 1]);
    t = land + (tier === 5 ? 1.9 : 1.05);
    if (rounds.length === 1) A.push([t - .05, 'whoosh', .7]);
  }
  const PTS = { 1: 10, 2: 25, 3: 45, 4: 70, 5: 100 };
  // LED ticks on the floor.png board (art px 16..80 x 8..31), flickering; all green and rising after a Giffen
  function board(x0, y0, t, hot) {
    const p = ENG.pen(x0, y0), R2 = ENG.rng(Math.floor(t * 9) + 3);
    for (let yy = 9; yy < 31; yy += 4) for (let xx = 17; xx < 79; xx += 4) { const r = R2(); if (r < .45) p(xx, yy + (hot ? -((Math.floor(t * 9) + xx) % 3) + 1 : 0), 2, 1, hot || r < .25 ? '#39d353' : '#ff5a4f'); }
  }
  // layout: prompt card at 84 px text (the content people read), answer box under it, the board below
  const QL = ENG.wrap(cfg.q, 760, 84, 'pix'), CY = 320, CHH = 138 + QL.length * 90 + 52, BY = CY + CHH + 22, PY = BY + 423;
  function card(x, t, r) {
    const y = CY, w = 860, h = CHH; ENG.panel(x, y, w, h);
    ENG.text('TRY ' + (rounds.indexOf(r) + 1) + '/' + rounds.length, x + 44, y + 70, { size: 36, col: '#e6b85d' });
    const secs = Math.max(0, 25 - Math.floor(Math.max(0, t - r.r0))); ENG.text(String(secs), x + w - 44, y + 80, { size: 74, col: '#ffd84a', align: 'right' });
    ENG.text(cfg.topic, x + 44, y + 114, { f: 'tx', size: 30, col: '#e6b85d', shadow: false });
    QL.forEach((l, i) => ENG.text(l, x + 62, y + 204 + i * 90, { f: 'pix', size: 84, shadow: false }));
    g.fillStyle = '#e6b85d'; g.fillRect(x + 42, y + 140, 6, QL.length * 90);
    const left = Math.max(0, 1 - (t - r.r0) / 25); for (let i = 0; i < 30; i++) { g.fillStyle = i / 30 < left ? '#ffb000' : '#3a3122'; g.fillRect(x + 44 + i * 26, y + h - 44, 20, 14); }
    if (x === 70) ENG.keep('prompt', x, y, w, h);
    // answer box and TRADE button
    const by = BY, typed = r.ans.slice(0, Math.max(0, Math.min(r.ans.length, Math.floor((t - r.ty0) / CH) + 1) * (t >= r.ty0)));
    g.fillStyle = '#06090f'; g.fillRect(x, by, 600, 120); g.fillStyle = '#0b0f15'; g.fillRect(x + 6, by + 6, 588, 108); g.strokeStyle = t > r.press ? '#39d353' : '#e6b85d'; g.lineWidth = 6; g.strokeRect(x + 3, by + 3, 594, 114);
    ENG.text('> ' + typed + (t < r.press && Math.floor(t * 3) % 2 ? '_' : ''), x + 26, by + 78, { f: 'tx', size: r.ans.length > 14 ? 46 : 56, shadow: false, col: typed ? '#f3ecd9' : '#8d96a3' });
    const dn = t > r.press && t < r.press + .12 ? 8 : 0; g.fillStyle = '#6b4b22'; g.fillRect(x + 620, by + 8, 240, 120); g.fillStyle = '#ffb000'; g.fillRect(x + 620, by + dn, 240, 112);
    ENG.text('TRADE', x + 740, by + 74 + dn, { size: 50, col: '#1b1206', align: 'center', shadow: false }); if (x === 70) ENG.keep('answer', x, by, 860, 128);
  }
  return window.SCENE = {
    dur: t, audio: A,
    draw(t) {
      ENG.bg('#090c12');
      const r = rounds.findLast(r => t >= r.r0) || rounds[0], last = rounds.at(-1), hot = t >= last.land && last.tier === 5;
      const [sx, sy] = rounds.reduce((a, r) => { const s = ENG.shake(t, r.land, r.tier === 5 ? 26 : 10); return [a[0] + s[0], a[1] + s[1]]; }, [0, 0]);
      // slow push-in on the whole scene
      const z = 1 + .035 * t / this.dur; g.setTransform(z, 0, 0, z, W / 2 * (1 - z) + sx, 960 * (1 - z) + sy);
      g.drawImage(IMG.sky, (-t * 14) % 1080, 0, 1080, 360); g.drawImage(IMG.sky, (-t * 14) % 1080 + 1080, 0, 1080, 360);
      ENG.tile(IMG.wall, 0, 360, 6, 1950); g.fillStyle = '#06090f99'; g.fillRect(0, 360, W, 1600);
      for (let x = -60; x < W; x += 576) { ENG.img(IMG.floor, x, 900); board(x, 900, t, hot); }
      g.fillStyle = '#06090f'; g.fillRect(0, 1284, W, 700); ENG.tile(IMG.wall, 0, 1290, 6, 1950); g.fillStyle = '#06090fcc'; g.fillRect(0, 1290, W, 700);
      { const p = ENG.pen(0, 1300, 9), coats = ['#2b5bb8', '#8f1d22', '#3a6b3a', '#46566a', '#7a3a5a', '#6b4b22'];
        for (let k = 0, x = 3; x < 120; x += 12, k++) { const jump = hot ? Math.max(0, Math.sin((t - last.land) * 12 + k)) * 30 : 0, bob = Math.sin(t * 3 + k) > .96 ? 9 : 0;
          ENG.person(x * 9, 1300 - jump - bob, 9, coats[k % 6], hot && Math.floor(t * 8 + k) % 2, k);
          p(x - 3, 7, 11, 5, '#5a4430'); p(x - 3, 7, 11, 1, '#8a6a42'); p(x - 1, 3, 5, 3, '#1b2a22'); p(x, 4, 3, 1, (Math.floor(t * 6) + k) % 3 ? '#39d353' : '#ff5a4f'); } }
      // cards: round 1 slides up into place; round 2 slides in from the right as round 1 leaves left
      const i = rounds.indexOf(r), inP = E.out(E.seg(t, r.r0, r.r0 + .38));
      if (i > 0 && t < r.r0 + .38) card(70 - 1100 * inP, t, rounds[i - 1]);
      card(i === 0 ? 70 : 70 + 1100 * (1 - inP), t, r);
      if (i === 0) { g.setTransform(1, 0, 0, 1, 0, 0); }
      g.setTransform(1, 0, 0, 1, sx, sy);
      // the price board spinning, then landing
      if (t >= r.land && r.tier === 5) ENG.confetti(t, r.land, 500, PY, 90, 11);
      if (t >= r.roll0) { const st = r.steps.findLast(s => t >= s.t); const land = t >= r.land, pop = land ? 1 + .16 * (1 - E.out(E.seg(t, r.land, r.land + .25))) : 1;
        if (land) ENG.plate(500, PY, PTS[st.v], st.v, pop);
        else { g.save(); g.globalAlpha = .3; for (const dy of [-34, 34]) ENG.plate(500, PY + dy, PTS[st.v], 9, 1, false); g.globalAlpha = .55; ENG.plate(500, PY, PTS[st.v], 9, 1, false); g.restore();
          ENG.text('???', 500, PY + 128, { size: 48, col: '#8d96a3', align: 'center' }); } }
      if (t >= r.land && r.tier === 5) {
        ENG.flash(t, r.land, '#ffd84a', .3, .3);
        const sp = E.seg(t, r.land + .15, r.land + .33); if (sp > 0) { g.save(); g.translate(700, PY - 172); g.rotate(.1); const sc = 2 - 1.2 * E.out(sp); g.scale(sc, sc);
          g.fillStyle = '#06090f'; g.fillRect(-190, -62, 380, 112); g.fillStyle = '#ffd84a'; g.fillRect(-180, -54, 360, 96); g.fillStyle = '#0b0f15'; g.fillRect(-170, -44, 340, 76);
          ENG.text('GIFFEN!', 0, 22, { size: 64, col: '#ffd84a', align: 'center', shadow: false }); g.restore(); }
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
      const guessing = rounds.some(r => t >= r.roll0 && t < r.land);
      ENG.hook(t, '10 points or 100?', '', -1);
      if (guessing) { const gr = rounds.find(r => t >= r.roll0 && t < r.land), p = E.back(E.seg(t, gr.roll0, gr.roll0 + .25)), y = PY - 230;
        g.save(); g.translate(540, y); g.scale(p, p); g.fillStyle = '#06090f'; g.fillRect(-430, -50, 860, 90); g.fillStyle = Math.floor(t * 6) % 2 ? '#ffd84a' : '#ffb000'; g.fillRect(-424, -44, 848, 78);
        ENG.text('GUESS BEFORE IT LANDS', 0, 16, { size: 58, col: '#1b1206', align: 'center', shadow: false }); g.restore(); }
      ENG.watermark();
    }
  };
};
