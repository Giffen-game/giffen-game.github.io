// Sudden death: three prompts, less time each round. The screen itself is the clock. Starts part-way into the first countdown.
window.SUDDEN = ({ rounds, cols: [hot, dark, ok], music, skip = .6 }) => { const { E, g, big, site, rect } = K, REV = 1.25, T = []; let a = -skip; for (const r of rounds) { T.push(a); a += r.secs + REV; } const END = a, DUR = END + 1.2;
  const ray = (p, col) => { g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(540, 960); g.arc(540, 960, 1400, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.fill(); g.restore(); };
  window.SCENE = { dur: Math.round(DUR * 30) / 30, cover: .15, music,
    cues: [...rounds.flatMap((r, i) => [...Array.from({ length: r.secs }, (_, k) => [T[i] + k, 'tick', 1.6]).filter(c => c[0] >= 0), [T[i] + r.secs, 'buzz', .8], ...r.ok.map((_, k) => [T[i] + r.secs + .06 + k * .24, 'pop', 1.2])]), [END, 'stamp']],
    draw(t) { if (t >= END) { K.bg(dark); const v = t - END; ray(1 - E.seg(v, 0, 1.2) * .15, hot); big('Still in?', { y: 560, h: 260, max: 230, stroke: dark, scale: E.slam(v, -.04) }); big('Comment 0, 1, 2 or 3', { y: 950, h: 420, max: 180, col: '#fff', stroke: dark, scale: E.slam(v, .15) }); site(t, { big: END, box: dark }); return; }
      const i = T.findLastIndex(x => t >= x), r = rounds[i], u = t - T[i], left = r.secs - u;
      if (left > 0) { const n = Math.ceil(left - 1e-6), f = n - left, last = n === 1;
        // two seconds left: cut to a giant number with the clock full again (first cut at 1.4 s)
        if (n <= 2) { K.bg(dark); ray(left / 2, last && Math.floor(t * 10) % 2 ? '#fff' : hot); big(r.q2, { y: 450, h: 280, max: 100, stroke: dark }); big(String(n), { y: 995, h: 820, max: 820, col: '#fff', stroke: dark, scale: 1.12 - .12 * E.out(E.seg(f, 0, .25)) }); site(t, { box: dark }); return; }
        K.bg(dark); ray(left / r.secs, hot);
        big('Miss one, you’re out', { y: 365, h: 120, max: 104, stroke: dark }); big(r.q, { y: 640, h: 380, max: 150, stroke: dark, scale: i ? E.slam(u, -.04, .14) : 1 });
        big(String(n), { y: 1090, h: 460, max: 440, col: '#fff', stroke: dark, scale: 1.18 - .18 * E.out(E.seg(f, 0, .25)) }); rounds.forEach((_, k) => { K.round(505 - 150 + k * 110, 1338, 80, 26, 13, dark); K.round(505 - 145 + k * 110, 1343, 70, 16, 8, k < i ? ok : k === i ? '#fff' : '#0000'); });
      } else { const v = -left; K.bg(ok); K.flash(v, 0, '#fff', .2, .7); big('These all count', { y: 420, h: 130, max: 110, stroke: dark }); r.ok.forEach((w, k) => big(w, { y: 640 + k * 240, h: 200, max: 160, col: '#fff', stroke: dark, scale: E.slam(v, k * .24 - .01, .12) })); }
      site(t, { box: dark }); } }; };
