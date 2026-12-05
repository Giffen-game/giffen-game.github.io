#!/usr/bin/env node
// TikTok "ranks" slideshow: node tools/tiktok-ranks.js  ->  tiktok/ranks/01.png .. 13.png (1080x1920)
// Building art comes from the real game (drawBuilding, the City gallery; drawScene with every rank and trophy unlocked
// in a throwaway browser, never in a real save). Exits 1 if any text leaves the TikTok safe zone (tools/tiktok-style.js).
'use strict';
const fs = require('fs'), path = require('path');
const H = require('../tests/harness'), T = require('./tiktok-style'), { E } = T;
const OUT = path.join(T.ROOT, 'tiktok', 'ranks'), SKY_SCALE = 5, SKY_EXTRA = 220; // extra rows of night sky available above the scene

const extra = html => { const m = '\n}\n</script>', at = html.lastIndexOf(m); return html.slice(0, at) + '\n;window.__X={drawScene,drawBuilding,sprite,TAPE,CAREER,CITY_NAMES,CITY_DESC};' + html.slice(at); };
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
    return { b, scene: { W: c.width, H: c.height, base: sc.height, url: c.toDataURL() }, candles: X.sprite('candles', 6), tape: X.TAPE.map(([a, v]) => a + ' ' + v), career: X.CAREER, names: X.CITY_NAMES, desc: X.CITY_DESC };
  }, SKY_EXTRA);
  if (before !== await g.page.evaluate(() => JSON.stringify({ ...localStorage }))) throw new Error('saved data changed');
  await g.close(); await H.closeAll(); return r;
}

const RCSS = `.pts{color:#ffd84a;font-size:34px;margin-top:16px}
.art{flex:1;min-height:0;margin-top:24px;display:flex;align-items:center;justify-content:center}
.art img{image-rendering:pixelated;display:block;border:2px solid #2a333f}
.bname{color:#ffd84a;font-size:34px;line-height:1.25;margin-top:22px}
.desc2{color:#f3ecd9;font-size:30px;line-height:1.4;margin-top:8px}
ul.l{list-style:none;margin-top:calc(var(--f)*.7)}ul.l li{font-size:var(--f);line-height:1.35;padding:calc(var(--f)*.45) 20px;margin-bottom:calc(var(--f)*.4)}ul.l b{color:#ffd84a;font-weight:700}
table{border-collapse:collapse;width:100%}td{font-size:calc(var(--f)*.9);line-height:1.32;padding:0 16px}td.n{color:#9aa5b1;width:70px}td.p{text-align:right;color:#ffd84a}
`;

(async () => {
  const A = await art(), ctx = { fontUrl: T.font(), css: RCSS, candles: T.houseCandles(A.candles), tape: A.tape };
  const sky = `<div class="skyline" data-scale="${SKY_SCALE}" data-rows="${A.scene.H}" data-min="${A.scene.base}"><img src="${A.scene.url}" style="width:${A.scene.W * SKY_SCALE}px;height:${A.scene.H * SKY_SCALE}px"></div>`;
  const P = [], pg = (head, alt, body, under) => P.push(T.page(ctx, head, alt, body, under));
  pg('GIFFEN ▶ RANKS ▶ BUILD YOUR SKYLINE', 'GIFFEN ▶ RANKS', `<p class="kick px">10 RANKS · 9 BUILDINGS</p><h1 class="px fit" data-max="96" data-lines="3">Climb 10 ranks. Build your City.</h1>
    <p class="desc muted" style="margin-top:28px">Every right answer adds to your lifetime points. Every rank puts a new building on your London skyline.</p>`, sky);
  pg('GIFFEN ▶ HOW RANKS WORK', 'HOW RANKS WORK', `<p class="kick px">THE CAREER LADDER</p><h1 class="px fit" data-max="84">How ranks work</h1>
    <div class="scale" data-max="30" style="--f:30px"><ul class="l"><li class="panel">Every point you score in the Daily, Practice and Margin Call adds to your <b>lifetime total</b>. Archive rounds don't count.</li>
    <li class="panel">Pass a points threshold and you're <b>promoted</b>: a crane builds that rank's building on your skyline.</li>
    <li class="panel">Ranks never go down. Rarer answers climb faster.</li></ul>
    <div class="panel" style="padding:10px 4px"><table>${A.career.map(([n, p], i) => `<tr><td class="n">${i + 1}</td><td>${E(n)}</td><td class="p">${p.toLocaleString('en-GB')}</td></tr>`).join('')}</table></div></div>`);
  A.career.forEach(([name, p], i) => { const b = A.b[i];
    pg(`RANK ${i + 1}/10 ▶ ${name.toUpperCase()}`, `RANK ${i + 1}/10`, `<p class="kick px">RANK ${i + 1}/10</p><h1 class="px fit" data-max="84" data-lines="2">${E(name)}</h1>
      <p class="pts px">${p.toLocaleString('en-GB')} LIFETIME POINTS${i === 0 ? ' · START' : ''}</p>
      <div class="art" data-w="${b.W}" data-h="${b.H}"><img src="${b.url}"></div>
      <p class="bname px">${E(i === 0 ? 'Starting skyline' : A.names[i])}</p><p class="desc2">${E(A.desc[i])}</p>`); });
  pg('GIFFEN ▶ WHAT RANK ARE YOU?', 'WHAT RANK ARE YOU?', `<p class="kick px">YOUR MOVE</p><h1 class="px fit" data-max="104" data-lines="2">What rank are you?</h1>
    <div class="panel" style="margin-top:36px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">giffen-game.github.io</p><p class="desc muted" style="margin-top:10px">Free daily A-level economics game. 7 prompts. The less obvious your right answer, the more it scores.</p></div>
    <p class="px amber" style="margin-top:34px;font-size:48px">LINK IN BIO ▶</p>`, sky);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(P, OUT);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${P.length} slides in ${path.relative(T.ROOT, OUT)}`);
})().catch(e => { console.error(e); process.exit(1); });
