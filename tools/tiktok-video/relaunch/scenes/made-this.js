// First-person text over the real game (Practice, prompt 300, filmed by play.cjs). Look: the game at night with TikTok-style white text boxes.
(() => { const { E, big, site } = K, A = 'v9-a', B = 'v9-b', T = { r1: 1.25, s1: 2.3, two: 3.4, r2: 5.2, s2: 6.4, free: 7.6, cta: 8.8, dur: 10.2 };
const SR = K.rng(9), STARS = Array.from({ length: 34 }, (_, k) => [SR(), SR(), k % 5 ? 4 : 8]);
const say = (s, t, t0, o = {}) => big(s, { y: 455, h: 290, max: 92, w: 780, col: '#111', box: '#fff', pad: 22, scale: E.slam(t, t0 - .04, .1), ...o });
const night = (t, i = 0) => (K.bg('#070b12'), K.rect(0, 0, 1080, 240, '#030409'), STARS.forEach(([x, y, s], k) => K.rect(x * 1080, y * 236, s, s, (t * 2 + k * .37) % 3 < 2.4 ? '#dfe7ff' : '#6b7bb0')), P.cut(A, i, [104 + 12 * Math.sin(t / T.dur * Math.PI * 2), 122, 257.2, 96], 0, 238, 4.2).then(() => P.cut(A, i, [0, 766, 240, 78], 0, 1569, 4.5))); // skyline behind the text, drifting; the vault below
window.SCENE = { dur: T.dur, cover: .9, music: { bpm: 88, prog: [41, 45, 38, 43], per: 16, chord: [0, 4, 7, 11], seed: 61, kick: 'x.....x...x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x.....x...x.....', arp: [0, null, 2, null, 3, null, 1, null], lead: .1, ring: .2 },
  cues: [...[0, 1, 2, 3, 4].map(k => [k * .2, 'key', .8]), [T.r1, 'pop', 1.2], [T.s1, 'low', 1.2], [T.two, 'whoosh'], ...Array.from({ length: 12 }, (_, k) => [T.two + .35 + k * .12, 'key', .8]), [T.r2, 'riser'], [T.r2 + .7, 'giffen', 1.3], [T.s2, 'cash', 1.2], [T.free, 'pop'], [T.cta, 'stamp']],
  async draw(t) {
    const hook = () => say('I’m doing A-level economics and made my own Krillion for it', t, -1);
    if (t >= T.r1 && t < T.s1) { await P.cam(A, P.at(t, [T.r1, 42, T.s1, 72]), 207, 600, 2.95, 1000); hook(); } // cut to the game's full-screen chart; the hook stays up to be read
    else if (t >= T.r2 && t < T.s2) { await P.cam(B, P.at(t, [T.r2, 58, T.s2, 116]), 207, 430, 2.95, 1000); say('so I went weirder', t, T.r2, { y: 580, h: 130 }); }
    else { await night(t);
      if (t < T.r1) { await P.panel(A, P.at(t, [0, 2, 1.15, 29]), 660, { qw: 300 }); hook(); }
      else if (t < T.two) { await P.score(A, 107, 920, E.lerp(4.7, 4.95, E.seg(t, T.s1, T.two))); say('obvious answers get 10', t, T.s1, { h: 220 }); }
      else if (t < T.r2) { await P.panel(B, P.at(t, [T.two, 0, T.r2 - .1, 46]), 660, { qw: 300 }); say('you get 25 seconds to think of a better one', t, T.two); }
      else if (t < T.free) { await P.score(B, 154, 920, E.lerp(4.7, 4.95, E.seg(t, T.s2, T.free))); say('rare ones\nget 100', t, T.s2, { h: 220, max: 104 }); K.flash(t, T.s2, '#ffd84a'); }
      else { if (t < T.cta) await P.panel(A, 0, 660, { qw: 300 }); if (t < T.cta) say('7 new prompts every day, free', t, T.free, { h: 220 }); else say('comment your score', t, T.cta, { y: 900, h: 420, max: 180, w: 780 }); } }
    site(t, { big: T.cta, box: '#000' }); } };
})();
