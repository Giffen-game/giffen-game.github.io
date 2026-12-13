#!/usr/bin/env node
// TikTok "ranks" slideshow: node tools/tiktok-ranks.js  ->  tiktok/ranks/01.png .. 13.png (1080x1920)
// Building art comes from the real game (drawBuilding, the City gallery; drawScene with every rank and trophy unlocked
// in a throwaway browser, never in a real save). Exits 1 if any text leaves the TikTok safe zone (tools/tiktok-style.js).
'use strict';
const fs = require('fs'), path = require('path');
const H = require('../tests/harness'), T = require('./tiktok-style'), { E } = T;
const { art, SKY_SCALE } = require('./tiktok-art');
const OUT = path.join(T.ROOT, 'tiktok', 'ranks');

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
    <p class="px amber" style="margin-top:34px;font-size:48px">Search: Giffen game ▶</p>`, sky);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(P, OUT);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${P.length} slides in ${path.relative(T.ROOT, OUT)}`);
})().catch(e => { console.error(e); process.exit(1); });
