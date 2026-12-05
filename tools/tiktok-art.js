// Game art for the TikTok renderers, taken from the real game through the test harness (a throwaway browser:
// ranks and trophies are unlocked in memory only, and the saved data is checked unchanged).
'use strict';
const H = require('../tests/harness');
const SKY_SCALE = 5, SKY_EXTRA = 220; // extra rows of night sky available above the scene
const extra = html => { const m = '\n}\n</script>', at = html.lastIndexOf(m); return html.slice(0, at) + '\n;window.__X={drawScene,drawBuilding,sprite,TAPE,CAREER,CITY_NAMES,CITY_DESC,TIERS};' + html.slice(at); };
async function art() {
  const g = await H.openGame({ time: '2026-12-04T22:00:00Z', mutate: extra, reducedMotion: 'reduce' });
  const before = await g.page.evaluate(() => JSON.stringify({ ...localStorage }));
  const r = await g.page.evaluate(EXTRA => { const X = __X, S = __G.store;
    const b = []; for (let i = 0; i < 10; i++) { const cv = document.createElement('canvas'); X.drawBuilding(cv, i, false); b.push({ W: cv.width, H: cv.height, url: cv.toDataURL() }); }
    // in memory only: every rank and the two skyline trophies, at night
    S.rank = 9; S.trophies = Object.assign({}, S.trophies, { giffen: true, streak14: true }); S.settings.light = 'night';
    const box = document.getElementById('scene'); box.style.width = '432px'; box.style.height = '148px'; X.drawScene(); // 216 game px: all nine buildings at full size
    const sc = document.getElementById('sky'), c = document.createElement('canvas'); c.width = sc.width; c.height = sc.height + EXTRA; const x = c.getContext('2d');
    // more night sky above the scene: the game's top sky colour, star colours and density; never stretched
    x.fillStyle = '#02040a'; x.fillRect(0, 0, c.width, EXTRA); let sd = 20261204; const R = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; };
    for (let i = 0; i < Math.round(c.width * EXTRA / (70 * .62)); i++) { x.fillStyle = R() < .3 ? '#eef0ff' : '#6f7aa3'; x.fillRect(Math.floor(R() * c.width), Math.floor(R() * EXTRA), 1, 1); }
    x.drawImage(sc, 0, EXTRA);
    return { b, scene: { W: c.width, H: c.height, base: sc.height, url: c.toDataURL() }, candles: X.sprite('candles', 6), tiers: X.TIERS.slice(1).map(t => ({ name: t.n, p: t.p, hex: t.hex, ic: t.ic, svg: X.sprite(t.ic, 1) })), tape: X.TAPE.map(([a, v]) => a + ' ' + v), career: X.CAREER, names: X.CITY_NAMES, desc: X.CITY_DESC };
  }, SKY_EXTRA);
  if (before !== await g.page.evaluate(() => JSON.stringify({ ...localStorage }))) throw new Error('saved data changed');
  await g.close(); await H.closeAll(); return r;
}

module.exports = { art, SKY_SCALE };
