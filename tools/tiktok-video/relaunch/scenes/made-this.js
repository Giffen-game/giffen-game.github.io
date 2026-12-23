// First-person text over the real game (Practice, prompt 300, filmed by play.cjs). Look: plain purple while playing, plain teal for results; only the caption and one piece of the game on screen.
(() => { const { E, big, site, bg } = K, A = 'v9-a', B = 'v9-b', T = { r1: 1.25, s1: 2.3, two: 3.4, r2: 5.2, s2: 6.4, free: 7.6, cta: 8.8, dur: 9.8 }, PLAY = '#5b45d6', RES = '#0c8f8a';
const say = (s, t, t0, o = {}) => big(s, { y: 455, h: 290, max: 92, w: 780, col: '#111', box: '#fff', pad: 22, scale: E.slam(t, t0 - .04, .1), ...o });
const hook = t => say('I’m doing A-level economics and made my own Krillion for it', t, -1), score = (c, f, t, t0, t1) => P.score(c, f, 930, E.lerp(4.7, 4.95, E.seg(t, t0, t1)) * Math.min(1.02, E.slam(t, t0 - .04, .1)));
const chart = async i => { const [x, y, w, h, z] = [75, 568, 860, 796, 860 / 352]; K.rect(x - 12, y - 12, w + 24, h + 24, '#05070b'); K.rect(x - 6, y - 6, w + 12, h + 12, '#e6b85d'); await P.cut(B, i, [32, 428, 352, 326], x, y, z); }; // just the candles and the +100 tag
window.SCENE = { dur: T.dur, cover: .9, music: { bpm: 88, prog: [41, 45, 38, 43], per: 16, chord: [0, 4, 7, 11], seed: 61, kick: 'x.....x...x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x.....x...x.....', arp: [0, null, 2, null, 3, null, 1, null], lead: .1, ring: .2 },
  cues: [...[0, 1, 2, 3, 4].map(k => [.12 + k * .2, 'key', .8]), [T.r1, 'low', 1.2], [T.s1, 'pop'], [T.two, 'whoosh'], ...Array.from({ length: 12 }, (_, k) => [T.two + .35 + k * .12, 'key', .8]), [T.r2, 'riser'], [T.r2 + .7, 'giffen', 1.3], [T.s2, 'cash', 1.2], [T.free, 'pop'], [T.cta, 'stamp']],
  async draw(t) {
    bg((t >= T.r1 && t < T.two) || (t >= T.r2 && t < T.free) ? RES : PLAY);
    if (t < T.r1) { await P.panel(A, P.at(t, [0, 2, 1.15, 29]), 660, { qw: 300 }); hook(t); }
    else if (t < T.two) { await score(A, 107, t, T.r1, T.two); if (t < T.s1) hook(t); else say('obvious answers get 10', t, T.s1, { h: 220 }); }
    else if (t < T.r2) { await P.panel(B, P.at(t, [T.two, 0, T.r2 - .1, 46]), 660, { qw: 300 }); say('you get 25 seconds to think of a better one', t, T.two); }
    else if (t < T.s2) { await chart(P.at(t, [T.r2, 58, T.s2, 116])); say('so I went weirder', t, T.r2, { h: 150, max: 104 }); }
    else if (t < T.free) { await score(B, 154, t, T.s2, T.free); say('rare ones\nget 100', t, T.s2, { h: 220, max: 104 }); K.flash(t, T.s2, '#ffd84a'); }
    else if (t < T.cta) { await P.panel(A, 0, 660, { qw: 300 }); say('7 new prompts every day, free', t, T.free, { h: 220 }); }
    else say('comment your score', t, T.cta, { y: 850, h: 460, max: 190, w: 780 });
    site(t, { big: T.cta, box: '#000' }); } };
})();
