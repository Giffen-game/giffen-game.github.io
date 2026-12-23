// A whole seven-prompt Practice run, really played through the game by play.cjs (a scripted demo, and labelled as one). Look: race day, yellow and chequers.
(() => { const { E, g, big, site, rect } = K, C = 'v12', F = CAPS[C].frames, SC = CAPS[C].scores, N = SC.length, TOT = CAPS[C].total, STEP = 1.4, TYPE = .72, FIN = N * STEP, CTA = FIN + 1.0, DUR = FIN + 2.9;
const R = SC.map((s, k) => { const a = F.findIndex(f => f.i === k), e = F.findIndex((f, i) => i >= a && f.enter), z = k + 1 < N ? F.findIndex(f => f.i === k + 1) : F.findIndex(f => f.finish); const v = F.findIndex((f, i) => i >= a && f.val); return { a: s.typed ? v + 3 : a + 12, e, z: z - 1 }; });
if (SC.reduce((a, s) => a + s.pts, 0) !== TOT) throw new Error('the total on screen must be the real one');
const sum = k => SC.slice(0, k).reduce((a, s) => a + s.pts, 0), BG = p => p === 100 ? '#4be38a' : p === 0 ? '#ff7a6b' : '#fff';
const race = (t, c = '#ffd21f') => { K.bg(c); const o = (t * 420) % 180; for (const y of [0, 1560]) for (let j = 0; j < 4; j++) for (let i = -2; i < 13; i++) rect(i * 90 + o, y + j * 90, 90, 90, (i + j) & 1 ? '#111' : '#fff'); rect(0, 270, 1080, 90, c); };
window.SCENE = { dur: DUR, cover: STEP + TYPE + .3, music: { bpm: 172, prog: [40, 43, 45, 38], per: 16, chord: [0, 3, 7, 10], seed: 71, bass: 'x.xxx.xxx.xxx.xx', hat: 'xxxxxxxxxxxxxxxx', arp: [0, 1, 2, 3, 2, 1, 0, 1], lead: .1 },
  cues: [...SC.flatMap((s, k) => [[k * STEP, 'tick', 1.2], ...(s.typed ? [0, 1, 2, 3, 4].map(j => [k * STEP + .15 + j * .1, 'key', .8]) : []), [k * STEP + TYPE, s.pts === 100 ? 'cash' : s.pts ? 'pop' : 'buzz', s.pts === 100 ? 1.3 : 1]]), [FIN, 'giffen', 1.2], [CTA, 'stamp']],
  async draw(t) { const INK = '#111', rk = Math.min(N - 1, Math.floor(t / STEP)); race(t, t < FIN && t - rk * STEP >= TYPE ? BG(SC[rk].pts) : undefined); // every score is its own shot
    if (t < FIN) { const k = Math.floor(t / STEP), u = t - k * STEP, r = R[k], s = SC[k], done = u >= TYPE; big('Beat this run', { y: 375, h: 130, max: 122, col: INK }); big('demo run', { y: 470, h: 54, max: 44, f: 'mid', col: '#fff', box: INK, pad: 14 });
      if (!done) await P.panel(C, E.lerp(r.a, r.e, E.seg(u, 0, TYPE - .08)), 522, { edge: INK, qw: k === 3 ? 315 : 285 });
      else { const v = u - TYPE; big(s.ans ? '“' + s.typed + '”' : 'Blanked it', { y: 595, h: 130, max: 104, col: INK, scale: E.slam(v, -.04, .1) }); await P.score(C, r.z - 1, 905, 4.7 + .25 * E.out(E.seg(v, 0, .5))); }
      const got = done ? sum(k + 1) : sum(k), from = sum(k), n = done ? Math.round(E.lerp(from, got, E.seg(u - TYPE, 0, .25))) : got; big('Total ' + n, { y: 1338, h: 130, max: 116, col: INK }); }
    else if (t < CTA) { const f = F.length - 1 - 20 + (t - FIN) * 18; await P.cut(C, f, [20, 398, 215, 170], 505 - 107.5 * 3.8, 560, 3.8); big('Final score', { y: 430, h: 170, max: 130, col: INK, scale: E.slam(t, FIN - .04) }); }
    else { big(TOT + '\nto beat', { y: 560, h: 330, max: 190, col: INK, scale: E.slam(t, CTA - .04) }); big('Comment your score', { y: 930, h: 340, max: 160, col: '#d3201b', scale: E.slam(t, CTA + .3) }); big('demo run, Practice mode', { y: 1190, h: 60, max: 46, f: 'mid', col: '#fff', box: INK, pad: 14 }); }
    site(t, { big: CTA, box: INK, y: t < CTA ? 1430 : undefined, small: 32 }); } };
})();
