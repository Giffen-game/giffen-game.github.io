// Three answers players really typed and our checker rejected (logs hold no names). Look: lined exam paper, a red pen, one daft drawing each.
// Prompts 179 (rejected 'grazing', V5.35 review), 144 ('free nus') and 80 ('nuclear'), both from the 4-5 Dec 2026 checker log.
(() => { const { E, g, big, site, rect, round } = K, V = VO.map(v => v.d), RED = '#e0201b', INK = '#17171f';
const Q = [['Name an example of herd behaviour', 'grazing', 'Copying\nthe crowd.\nNot cows.'], ['Name a UK welfare benefit', 'free NUS', 'That’s\na student\ndiscount.'], ['Name a renewable resource', 'nuclear', 'Low carbon,\nbut uranium\nruns out.']];
const at = []; let c = 0; for (let k = 0; k < 3; k++) { at.push(c); c += V[k * 3] - .1; at.push(c); c += V[k * 3 + 1] - .1; at.push(c); c += V[k * 3 + 2] + .62; }
const END = c - .1, DUR = Math.round((END + 1.1) * 30) / 30; if (at[2] > 1.5) throw new Error('first cut is too late: ' + at[2]);
const TY = k => at[k * 3] + (k ? .4 : 0), CH = k => (at[k * 3 + 1] + .3 - TY(k)) / Q[k][1].length; // typing starts while the question is still being read out
const paper = t => { K.bg('#fdfcf5'); for (let y = 120; y < 1920; y += 92) rect(0, y, 1080, 4, '#bcd3ea'); rect(56, 0, 5, 1920, '#f2a5a5'); };
const px = (rows, pal, x, y, s) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) rect(Math.round(x + i * s), Math.round(y + j * s), Math.ceil(s), Math.ceil(s), pal[ch]); }));
const cow = (t, x, y, s) => { const chew = Math.floor(t * 5) % 2, L = Math.floor(t * 4) % 2; px(['...kk.........k.', '..kwwkkkkkkkkkwk', '.kwkwwwwkkkwwwwk', 'kwwwwwwkkkkkwwwk', chew ? 'kppkwwwwkkwwwwwk' : 'kppwwwwwkkwwwwwk', 'kppkwwwwwwwkkwwk', '.kkkwwwwwwkkkwwk', '...kwwwwwwwkkwk.', '...kkkkkkkppkkk.', L ? '...kwk....kwk...' : '....kwk..kwk....', L ? '...kwk....kwk...' : '....kwk..kwk....', L ? '...kkk....kkk...' : '....kkk..kkk....'], { k: '#1a1420', w: '#fff', p: '#f5a3b5' }, x, y, s); };
const card = (t, x, y) => { g.save(); g.translate(x, y); g.rotate(-.08 + Math.sin(t * 5) * .04); round(-230, -140, 460, 280, 26, INK); round(-220, -130, 440, 260, 20, '#2f6bff'); rect(-190, -90, 120, 150, '#fff'); rect(-160, -70, 60, 50, '#e8b48c'); rect(-172, -10, 84, 60, '#ffd84a'); K.setFont('big', 44); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('STUDENT', -45, -55); K.setFont('big', 76); g.fillText('10%', -45, 20); K.setFont('mid', 34); g.fillText('off burgers', -45, 85); g.restore(); };
const plant = (t, x, y, s) => { px(['..kkkkkkk....', '..kgggggk....', '...kgggk.....', '...kgggk.....', '..kgggggk.kkk', '..kgggggk.krk', '.kgggggggkkrk', '.kgggggggkkrk', 'kkkkkkkkkkkkk'], { k: '#1a1420', g: '#b8c4cf', r: '#e0201b' }, x, y, s); for (let k = 0; k < 4; k++) { const q = (t * .6 + k / 4) % 1; g.save(); g.globalAlpha = 1 - q; rect(x + (3 + k * .8 + q * 3) * s, y - q * 170, s * (1.2 + q * 2), s * (1.2 + q * 2), '#dfe7ef'); g.restore(); } };
const art = (k, t, no, sy) => { const nod = no ? Math.sin(t * 22) * 26 : Math.sin(t * 2) * 30; if (k === 0) cow(t, 215 + nod, 952 + sy, 34); if (k === 1) card(t, 505 + nod, 1130 + sy); if (k === 2) plant(t, 250 + nod, 985, 38); };
window.SCENE = { dur: DUR, cover: at[2] + .45, voAt: at, music: { bpm: 104, prog: [48, 48, 41, 43], per: 16, chord: [0, 4, 7, 9], seed: 51, kick: 'x.......x.......', snare: '....x.......x...', hat: '..x...x...x...x.', arp: [0, null, null, 2, null, null, 1, null], bass: 'x.......x.....x.', lead: .11, ring: .16, vol: .7 },
  cues: [0, 1, 2].flatMap(k => [...Array.from({ length: Q[k][1].length }, (_, j) => [TY(k) + j * CH(k), 'key', .8]), [at[k * 3 + 2], 'buzz', 1], [at[k * 3 + 2], 'scribble', 1]]).concat([[END, 'pop']]),
  draw(t) { const k = t >= END ? 3 : t >= at[6] ? 2 : t >= at[3] ? 1 : 0;
    if (k === 3) { paper(t); big('What’s your worst one?', { y: 640, h: 520, max: 210, col: INK, scale: E.slam(t, END - .04) }); big('Be honest', { y: 1080, h: 180, max: 150, col: RED, scale: E.slam(t, END + .2) }); site(t, { big: END, box: INK }); return; }
    const [q, a, why] = Q[k], tx = at[k * 3 + 2], sy = Math.sin(t * 6) * 8;
    if (t < tx) { paper(t); round(90, 312, 830, 96, 12, RED); big('Real answers people typed', { y: 360, h: 80, max: 60, col: '#fff', w: 800 }); big(q, { y: 520, h: 190, max: 100, col: INK, scale: k ? E.slam(t, at[k * 3] - .04, .12) : 1 });
      if (t >= TY(k)) { const n = Math.min(a.length, 1 + Math.floor((t - TY(k)) / CH(k))); big('“' + a.slice(0, n) + (n < a.length ? '' : '”'), { y: 745, h: 220, max: 205, col: '#1d3fae' }); } art(k, t, 0, sy);
    } else { // ruled out: a hard cut to red
      const v = t - tx; K.bg(RED); for (let y = 120; y < 1920; y += 92) rect(0, y, 1080, 4, '#c41712'); const [dx, dy] = K.shake(v, .02, 22, .3); g.save(); g.translate(dx, dy);
      big('“' + a + '”', { y: 440, h: 200, max: 190, col: '#fff' }); const p = E.seg(v, .03, .17); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(150, 455); g.lineTo(150 + 710 * p, 455 - 24 * p); g.stroke();
      big(why, { y: 735, h: 330, max: 124, col: '#ffe14d', stroke: INK, scale: E.slam(v, .12, .12) }); art(k, t, 1, sy); g.restore(); }
    site(t, { box: INK, y: 1430, small: 32 }); } };
})();
