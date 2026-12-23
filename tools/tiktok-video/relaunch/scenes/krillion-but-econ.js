// One real prompt, played twice: the obvious answer, then a rare one. Look: green market, candles sliding by, the game's own panel blown up.
(() => { const { E, g, big, site, rect } = K, A = 'v1-10', B = 'v1-100';
const T = { sub1: 1.27, s1: 2.2, run2: 3.6, sub2: 5.6, s2: 7.4, cta: 9.2, back: 10.3, dur: 10.8 };
const R = K.rng(5), C = Array.from({ length: 40 }, () => [R(), R()]);
const market = t => { K.bg('#0c8a55'); const L = T.dur, step = 90, off = (t / L) * step * 40; for (let i = -1; i < 14; i++) { const k = ((i + Math.floor(off / step)) % 40 + 40) % 40, [a, b] = C[k], x = i * step - off % step, h = 120 + b * 260, y = 1500 - 900 * a * .9 - h / 2 + 100; rect(x + 26, y - 50, 8, h + 100, '#0a7a4b'); rect(x + 4, y, 52, h, a > .35 ? '#0fa066' : '#0a7046'); } };
const txt = (s, t, t0, o = {}) => big(s, { y: 465, h: 320, max: 132, stroke: '#000', scale: E.slam(t, t0, .12), ...o });
const said = (s, t, t0, col) => big(s, { y: 1240, h: 130, max: 104, col, stroke: '#000', scale: E.slam(t, t0 + .3, .12) });
window.SCENE = { dur: T.dur, cover: 1.1,
  music: { bpm: 140, prog: [45, 45, 41, 43], per: 16, chord: [0, 3, 7, 10], seed: 2 },
  cues: [...Array.from({ length: 9 }, (_, i) => [.12 + i * .11, 'key', .7]), [T.sub1, 'pop'], [T.s1, 'low', 1.2], [T.run2, 'whoosh'], ...Array.from({ length: 16 }, (_, i) => [T.run2 + .3 + i * .1, 'key', .7]), [T.sub2, 'pop'], [T.sub2 + .05, 'riser'], [T.sub2 + .85, 'giffen', 1.3], [T.s2, 'cash', 1.2], [T.cta, 'stamp', .8]],
  async draw(t) {
    if (t < T.sub1 || t >= T.back) { market(t); await P.panel(A, t >= T.back ? P.at(t, [T.back, 0, T.dur, 14]) : P.at(t, [0, 14, T.sub1, 52]), 660); big('Krillion, but it’s A-level economics', { y: 470, h: 330, max: 132, stroke: '#000' }); }
    else if (t < T.s1) { const p = E.inOut(E.seg(t, T.sub1, T.s1)); await P.cam(A, P.at(t, [T.sub1, 54, T.s1, 100]), 215, E.lerp(480, 640, p), E.lerp(2.77, 4.4, p)); txt('“job losses”', t, T.sub1); }
    else if (t < T.run2) { market(t); await P.score(A, 140, 900, E.lerp(4.7, 4.95, E.seg(t, T.s1, T.run2))); txt('Correct. But too obvious.', t, T.s1); said('10 points', t, T.s1, '#dfe7ef'); }
    else if (t < T.sub2) { market(t); await P.panel(B, P.at(t, [T.run2, 0, T.sub2, 60]), 660); txt('Same prompt. Think weirder.', t, T.run2); }
    else if (t < T.s2) { const q = E.seg(t, T.sub2, T.s2); await P.cam(B, P.at(t, [T.sub2, 62, T.s2, 138]), 200, E.lerp(480, 400, q), E.lerp(2.77, 3.1, q)); if (t < T.sub2 + .8) txt('“invasive species”', t, T.sub2, { y: 480 }); }
    else if (t < T.cta) { market(t); await P.score(B, 170, 900, E.lerp(4.7, 4.95, E.seg(t, T.s2, T.cta))); txt('Rare answer. Full marks.', t, T.s2, { col: '#ffd84a' }); said('100 points', t, T.s2, '#ffd84a'); K.flash(t, T.s2, '#ffd84a'); }
    else { market(t); await P.score(B, 170, 900, 4.95); txt('7 new prompts every day', t, T.cta); big('Free. No sign-up.', { y: 1235, h: 120, max: 96, stroke: '#000', scale: E.slam(t, T.cta + .3) }); }
    site(t >= T.back ? 0 : t, { big: T.cta });
  } };
})();
