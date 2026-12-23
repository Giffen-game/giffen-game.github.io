// Eight diagrams, about 1.25 s each; the name lands late so you can beat it. Look: graph paper and thick marker.
(() => { const { E, g, big, site, rect } = K, N = ['Supply and demand', 'PPF', 'Lorenz curve', 'Phillips curve', 'Laffer curve', 'J-curve', 'Kinked demand', 'Monopsony'], STEP = 1.25, LAND = .8, END = N.length * STEP, DUR = END + 1.1, COL = ['#1f5fe0', '#8b3fd9', '#e0322b', '#e98a00', '#0c9a57', '#1f5fe0', '#e0322b', '#8b3fd9'];
const PAPER = ['#fbf8ef', '#ffe9a8', '#dff0ff', '#ffdfd6', '#dcf5e3', '#ece2ff', '#ffe9a8', '#dff0ff'];
const paper = t => { K.bg(PAPER[Math.floor(t / STEP)] || PAPER[0]); const o = (t * 18) % 54; for (let i = -1; i < 37; i++) { rect(0, i * 54 + o, 1080, i % 4 ? 2 : 4, '#5a82aa38'); if (i < 21) rect(i * 54 + o, 0, i % 4 ? 2 : 4, 1920, '#5a82aa38'); } };
window.SCENE = { dur: DUR, cover: 6 * STEP + .7, music: { bpm: 96, prog: [45, 48, 41, 43], per: 16, chord: [0, 3, 7, 10], seed: 21, hat: 'xxxxxxxxxxxxxxxx', arp: [0, 2, 1, 3, 2, 4, 3, 1] },
  cues: [...N.flatMap((_, i) => [[i * STEP, 'scribble', 1], [i * STEP + LAND, 'stamp', 1]]), [END, 'pop']],
  draw(t) { paper(t); if (t >= END) { big('How many out of 8?', { y: 640, h: 560, max: 230, col: '#15151c', scale: E.slam(t, END - .04) }); big('Comment your score', { y: 1130, h: 260, max: 140, col: '#e0322b', scale: E.slam(t, END + .25) }); site(t, { big: END, box: '#15151c' }); return; }
    const i = Math.floor(t / STEP), u = t - i * STEP; big('Name the diagram', { y: 365, h: 120, max: 112, col: '#15151c' }); big('before the label lands', { y: 462, h: 70, max: 58, f: 'mid', col: '#15151c' });
    DGM(N[i], 95, 515, 820, 715, i ? E.seg(u, -.03, .5) : E.seg(u, -.3, .4), { paper: PAPER[i] }); K.keep("diagram", 95, 515, 820, 715);
    if (u >= LAND) big(N[i], { y: 1316, h: 104, max: 96, col: '#fff', box: COL[i], scale: E.slam(u, LAND - .03, .12), w: 770 }); else { rect(90, 1300, 830, 40, '#15151c22'); rect(90, 1300, 830 * (1 - u / LAND), 40, COL[i]); }
    site(t, { box: '#15151c', y: 1432, small: 32 }); } };
})();
