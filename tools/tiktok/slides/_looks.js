// Slideshow looks: one background, accent colour and cover layout per format, so each format is recognisable at a glance.
//   answers  Yesterday's answers   trading floor   green
//   tier     Guess the tier        vault           pink (Veblen)
//   climb    Climb the price list  street by day   blue (Luxury)
//   quote    Who said it?          phone box, rain red + cream speech bubble
//   week     Next week             skyline at dusk orange (Normal)
(() => {
const { g, E, IMG, W, X } = ENG;
const ACC = { answers: '#39d353', tier: '#ff8ad8', climb: '#7fd6ff', quote: '#ff5a4f', week: '#f0b56a' };
const T = k => ENG.TIER[k]; // [name, colour] from the game's tier colours
const BG = {
  answers() { // trading floor: skyline, wall, price boards with LED ticks, a row of traders
    g.drawImage(IMG.sky, 0, 0, 1080, 360); ENG.tile(IMG.wall, 0, 360, 6); g.fillStyle = '#06090fa0'; g.fillRect(0, 360, W, 1600);
    const R = ENG.rng(4); for (let x = -60; x < W; x += 576) { ENG.img(IMG.floor, x, 1000); const p = ENG.pen(x, 1000); for (let yy = 9; yy < 31; yy += 4) for (let xx = 17; xx < 79; xx += 4) { const r = R(); if (r < .45) p(xx, yy, 2, 1, r < .28 ? '#39d353' : '#ff5a4f'); } }
    for (let k = 0, x = 3; x < 120; x += 12, k++) ENG.person(x * 9, 1330, 9, ['#2b5bb8', '#8f1d22', '#3a6b3a', '#46566a', '#7a3a5a', '#6b4b22'][k % 6], 0, k);
    g.fillStyle = '#06090f'; g.fillRect(0, 1520, W, 400);
  },
  tier() { // the vault: dark wall, deposit boxes and the round door
    g.fillStyle = '#0b0f15'; g.fillRect(0, 0, W, 1920); ENG.img(IMG.vault, -640, 520, 12); g.fillStyle = '#06090f55'; g.fillRect(0, 0, W, 1920);
  },
  climb() { // the street by day, close up
    const s = 14, Y0 = 1000; g.fillStyle = '#2d5c99'; g.fillRect(0, 0, W, Y0); for (let k = 0; k < 2; k++) g.drawImage(IMG.sky, -200 + k * 180 * 12, Y0 - 60 * 12 + 8 * s, 180 * 12, 60 * 12);
    ENG.img(IMG.strip, -60 * s, Y0, s); g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 900); g.fillStyle = '#06090f55'; g.fillRect(0, 0, W, 1920);
  },
  quote() { // night street in the rain, the red phone box lit up
    const s = 16, Y0 = 860, ox = 760 - 55 * s; g.fillStyle = '#02040a'; g.fillRect(0, 0, W, 1920);
    g.drawImage(IMG.sky, -260, Y0 - 60 * 12 + 8 * s, 180 * 12, 60 * 12); ENG.img(IMG.strip, ox, Y0, s);
    g.fillStyle = '#02040a99'; g.fillRect(0, 0, W, Y0 + 48 * s); g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 900);
    const P = ENG.pen(ox, Y0, s), x = 55; P(x, 4, 9, 20, '#8f1d22'); P(x, 4, 9, 1, '#b8282d'); P(x + 1, 5, 7, 2, '#ffcf5a'); P(x + 1, 8, 7, 13, '#6a1519'); for (let yy = 9; yy < 20; yy += 3) P(x + 2, yy, 5, 2, '#ffe9a8');
    const R = ENG.rng(9); g.fillStyle = '#8fa7c944'; for (let i = 0; i < 140; i++) g.fillRect(R() * 1300 - 100, R() * 1920, 3, 34);
  },
  week() { // the skyline at dusk, big
    const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#1b1f4a'); gr.addColorStop(.45, '#c0603a'); gr.addColorStop(.7, '#f0b56a'); g.fillStyle = gr; g.fillRect(0, 0, W, 1920);
    g.save(); g.globalAlpha = .9; g.drawImage(IMG.sky, -540, 1000, 180 * 12, 60 * 12); g.restore(); g.fillStyle = '#1b0f2a66'; g.fillRect(0, 0, W, 1920); g.fillStyle = '#06090f'; g.fillRect(0, 1720, W, 200);
  },
};
// shared bits
const big = (s, x, y, size, col, align = 'left') => ENG.text(s, x, y, { size, col, align });
function chip(x, y, w, h, fill, edge) { g.fillStyle = '#06090f'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = fill; g.fillRect(x, y, w, h); g.strokeStyle = edge; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, w - 6, h - 6); }
function swipe(y, col) { ENG.text('SWIPE ▶', 930, y, { size: 44, col, align: 'right' }); }
function frame(name) { ENG.watermark(); }

const COVER = {
  // a closing-prices board: date in big LED digits, the day's event, a teaser line
  answers({ day, event, rule, teaser }) {
    BG.answers(); const a = ACC.answers;
    g.fillStyle = '#06090f'; g.fillRect(0, 170, W, 78); g.fillStyle = '#0f2a17'; g.fillRect(0, 176, W, 66);
    ENG.text('▲ CLOSING PRICES ▲ CLOSING PRICES ▲ CLOSING PRICES', 30, 226, { size: 40, col: a, shadow: false });
    ENG.panel(70, 300, 860, 640); big("YESTERDAY'S", 500, 420, 92, '#f3ecd9', 'center'); big('ANSWERS', 500, 560, 140, a, 'center');
    big(day, 500, 690, 84, '#ffd84a', 'center'); chip(130, 750, 740, 130, '#0f2a17', a); big(event, 500, 806, 52, a, 'center'); ENG.text(rule, 500, 856, { f: 'tx', size: 34, align: 'center', shadow: false });
    ENG.keep('board', 70, 300, 860, 640);
    chip(70, 1110, 860, 280, '#0b0f15', '#e6b85d'); ENG.wrap(teaser, 780, 56, 'pix').forEach((l, i) => ENG.text(l, 110, 1190 + i * 66, { f: 'pix', size: 56 })); swipe(1360, a); ENG.keep('teaser', 70, 1110, 860, 280);
    frame();
  },
  // deposit boxes in the vault, each holding one answer with a "?" price tag
  tier({ q, answers }) {
    BG.tier(); const a = ACC.tier;
    chip(70, 175, 860, 150, '#2a0f22', a); big('GUESS THE TIER', 500, 278, 78, a, 'center');
    ENG.panel(70, 360, 860, 300); ENG.wrap(q, 760, 70, 'pix').forEach((l, i) => ENG.text(l, 110, 460 + i * 80, { f: 'pix', size: 70 })); ENG.keep('prompt', 70, 360, 860, 300);
    answers.forEach((t, i) => { const y = 700 + i * 128; chip(70, y, 860, 110, '#0b0f15', '#46566a'); g.fillStyle = '#aa793e'; g.fillRect(96, y + 46, 24, 24);
      ENG.text(t, 146, y + 76, { f: 'pix', size: 60 }); chip(770, y + 15, 130, 80, '#2a0f22', a); big('?', 835, y + 84, 64, a, 'center'); ENG.keep('box', 70, y, 860, 110); });
    big('RANK THEM 10 TO 100 ▶', 930, 1392, 48, a, 'right');
    frame();
  },
  // price tags climbing a staircase from 10 to 100; only the bottom one is showing
  climb({ q, first }) {
    BG.climb(); const a = ACC.climb;
    g.fillStyle = '#090b0e'; g.fillRect(70, 170, 860, 200); g.fillStyle = '#f3ecd9'; g.fillRect(82, 182, 836, 176); big('CLIMB THE', 500, 250, 56, '#8f1d22', 'center'); big('PRICE LIST', 500, 340, 84, '#8f1d22', 'center');
    { const L = ENG.wrap(q, 770, 60, 'pix'), h = 70 + L.length * 70; ENG.panel(70, 400, 860, h); L.forEach((l, i) => ENG.text(l, 110, 484 + i * 70, { f: 'pix', size: 60 })); ENG.keep('prompt', 70, 400, 860, h); }
    [1, 2, 3, 4, 5].forEach((k, i) => { const [nm, col] = T(k), x = 70 + i * 120, y = 1280 - i * 128, w = 860 - i * 120; chip(x, y, w, 110, '#0b0f15', col);
      big(String({ 1: 10, 2: 25, 3: 45, 4: 70, 5: 100 }[k]), x + 30, y + 82, 64, col); ENG.text(i === 0 ? first : '???', x + 190, y + 76, { f: 'pix', size: 54, col: i === 0 ? '#f3ecd9' : '#8d96a3' }); ENG.keep('step', x, y, w, 110); });
    frame();
  },
  // a big speech bubble from the phone box, and three suspects
  quote({ q, names }) {
    BG.quote(); const a = ACC.quote;
    chip(70, 175, 600, 120, '#2a0b0b', a); big('WHO SAID IT?', 370, 258, 60, a, 'center');
    const lines = ENG.wrap('“' + q + '”', 780, 80, 'pix'), h = 70 + lines.length * 92; g.save(); g.translate(500, 340 + h / 2); g.rotate(-.02); g.translate(-500, -(340 + h / 2));
    g.fillStyle = '#06090f'; g.fillRect(64, 334, 872, h + 12); g.fillStyle = '#f3ecd9'; g.fillRect(70, 340, 860, h); g.beginPath(); g.moveTo(760, 340 + h); g.lineTo(820, 340 + h + 70); g.lineTo(830, 340 + h); g.fill();
    lines.forEach((l, i) => ENG.text(l, 110, 430 + i * 92, { f: 'pix', size: 80, col: '#1b1206', shadow: false })); g.restore(); ENG.keep('quote', 64, 334, 872, h + 12);
    names.forEach((n, i) => { const y = 1000 + i * 140; chip(70, y, 600, 118, '#0b0f15', '#e6b85d'); big(n, 104, y + 80, 52, '#e6b85d'); ENG.keep('name', 70, y, 600, 118); });
    frame();
  },
  // next week's events as a calendar of seven tiles
  week({ title, days }) {
    BG.week(); const a = ACC.week;
    ENG.panel(70, 175, 860, 250); big('NEXT WEEK ON THE', 500, 268, 60, '#f3ecd9', 'center'); big('TRADING FLOOR', 500, 360, 84, a, 'center'); ENG.keep('title', 70, 175, 860, 250);
    days.forEach(([d, ev, note], i) => { const y = 455 + i * 136; chip(70, y, 860, 118, '#0b0f15', i % 2 ? '#e6b85d' : a); big(d, 100, y + 76, 44, '#f3ecd9'); big(ev, 300, y + 60, 44, a); ENG.text(note, 300, y + 102, { f: 'tx', size: 34, shadow: false }); ENG.keep('day', 70, y, 860, 118); });
    frame();
  },
};
window.LOOK = { ACC, BG, COVER, chip, big, swipe };
})();
