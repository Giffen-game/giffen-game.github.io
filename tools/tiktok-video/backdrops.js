// Slide backgrounds in the game's own art, one per slideshow look (tools/tiktok-style.js LOOKS).
// Drawn on the engine's 1080 x 1920 canvas; the slide generators put their text on solid panels over them.
(() => {
const { g, IMG, W } = ENG;
window.BACKDROP = {
  floor() { // trading floor: skyline, wall, price boards with LED ticks, a row of traders
    g.drawImage(IMG.sky, 0, 0, 1080, 360); ENG.tile(IMG.wall, 0, 360, 6); g.fillStyle = '#06090fa0'; g.fillRect(0, 360, W, 1600);
    const R = ENG.rng(4); for (let x = -60; x < W; x += 576) { ENG.img(IMG.floor, x, 1120); const p = ENG.pen(x, 1120); for (let yy = 9; yy < 31; yy += 4) for (let xx = 17; xx < 79; xx += 4) { const r = R(); if (r < .45) p(xx, yy, 2, 1, r < .28 ? '#39d353' : '#ff5a4f'); } }
    for (let k = 0, x = 3; x < 120; x += 12, k++) ENG.person(x * 9, 1440, 9, ['#2b5bb8', '#8f1d22', '#3a6b3a', '#46566a', '#7a3a5a', '#6b4b22'][k % 6], 0, k);
    g.fillStyle = '#06090f'; g.fillRect(0, 1640, W, 400);
  },
  vault() { // the vault: dark wall, deposit boxes and the round door
    g.fillStyle = '#0b0f15'; g.fillRect(0, 0, W, 1920); ENG.img(IMG.vault, -640, 520, 12); g.fillStyle = '#06090f55'; g.fillRect(0, 0, W, 1920);
  },
  street() { // the street by day, close up
    const s = 14, Y0 = 1000; g.fillStyle = '#2d5c99'; g.fillRect(0, 0, W, Y0); for (let k = 0; k < 2; k++) g.drawImage(IMG.sky, -200 + k * 180 * 12, Y0 - 60 * 12 + 8 * s, 180 * 12, 60 * 12);
    ENG.img(IMG.strip, -60 * s, Y0, s); g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 900); g.fillStyle = '#06090f55'; g.fillRect(0, 0, W, 1920);
  },
  night() { // night street in the rain, the red phone box lit up
    const s = 16, Y0 = 1080, ox = 760 - 55 * s; g.fillStyle = '#02040a'; g.fillRect(0, 0, W, 1920);
    g.drawImage(IMG.sky, -260, Y0 - 60 * 12 + 8 * s, 180 * 12, 60 * 12); ENG.img(IMG.strip, ox, Y0, s);
    g.fillStyle = '#02040a99'; g.fillRect(0, 0, W, Y0 + 48 * s); g.fillStyle = '#06090f'; g.fillRect(0, Y0 + 48 * s, W, 900);
    const P = ENG.pen(ox, Y0, s), x = 55; P(x, 4, 9, 20, '#8f1d22'); P(x, 4, 9, 1, '#b8282d'); P(x + 1, 5, 7, 2, '#ffcf5a'); P(x + 1, 8, 7, 13, '#6a1519'); for (let yy = 9; yy < 20; yy += 3) P(x + 2, yy, 5, 2, '#ffe9a8');
    const R = ENG.rng(9); g.fillStyle = '#8fa7c944'; for (let i = 0; i < 140; i++) g.fillRect(R() * 1300 - 100, R() * 1920, 3, 34);
  },
  dusk() { // the skyline at dusk, big
    const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#1b1f4a'); gr.addColorStop(.45, '#c0603a'); gr.addColorStop(.7, '#f0b56a'); g.fillStyle = gr; g.fillRect(0, 0, W, 1920);
    g.save(); g.globalAlpha = .9; g.drawImage(IMG.sky, -540, 1000, 180 * 12, 60 * 12); g.restore(); g.fillStyle = '#1b0f2a66'; g.fillRect(0, 0, W, 1920); g.fillStyle = '#06090f'; g.fillRect(0, 1720, W, 200);
  },
};
})();
