#!/usr/bin/env node
// The 16 trophies as a slideshow: node tools/tiktok-achievements.js -> tiktok/achievements/01.png.. + caption.txt + pinned.txt
// From tiktok/achievements.json (exported from the game's TROPHIES): real names, descriptions and pixel icons.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily } = require('./tiktok-art'), H = require('../tests/harness');
const A = JSON.parse(fs.readFileSync(path.join(T.ROOT, 'tiktok', 'achievements.json'), 'utf8')), OUT = path.join(T.ROOT, 'tiktok', 'achievements'), URL_ = 'giffen-game.github.io';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()), yday = new Date(Date.parse(today + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
const icon = (ic, s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${ic.width * s}" height="${ic.height * s}" viewBox="0 0 ${ic.width} ${ic.height}" shape-rendering="crispEdges">${ic.grid.flatMap((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1" height="1" fill="${ic.palette[c]}"/>`)).join('')}</svg>`;
const ACSS = `.tr{display:flex;gap:28px;align-items:center;padding:calc(var(--f)*.55) 22px;border-bottom:2px solid #2a333f}.tr:last-child{border-bottom:0}
.tr svg{flex:none;width:calc(var(--f)*2.6);height:calc(var(--f)*2.6)}.tn{color:#ffd84a;font-size:calc(var(--f)*1.05);line-height:1.2}.td{color:#f3ecd9;font-size:calc(var(--f)*.85);line-height:1.35;margin-top:6px}`;
(async () => {
  const d = await daily(yday); await H.closeAll();
  const ctx = { fontUrl: T.font(), css: ACSS, candles: T.houseCandles(d.candles), tape: d.tape }, S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body));
  const tr = A.trophies, N = tr.length, per = 4;
  pg('GIFFEN ▶ TROPHY CABINET', 'TROPHIES', `<p class="kick px">THE TROPHY CABINET</p><h1 class="px fit" data-max="112" data-lines="3">${N} trophies. How many have you got?</h1>
    <div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:40px">${tr.map(t => icon(t.icon, 7)).join('')}</div>
    <div class="panel px" style="margin-top:auto;padding:24px 26px;font-size:40px;line-height:1.3;color:#ffd84a;text-align:center">Comment your count before you swipe</div>`);
  for (let i = 0; i < N; i += per) { const k = i / per + 1, K = Math.ceil(N / per);
    pg(`TROPHIES ▶ ${k}/${K}`, `${k}/${K}`, `<p class="kick px">TROPHIES ${i + 1}-${Math.min(N, i + per)} OF ${N}</p>
      <div class="panel list" data-max="44" style="margin-top:24px">${tr.slice(i, i + per).map(t => `<div class="tr">${icon(t.icon, 1)}<div><p class="tn px">${E(t.name)}</p><p class="td">${E(t.description)}</p></div></div>`).join('')}</div>`); }
  pg('GIFFEN ▶ NEW PROMPTS DAILY', 'GIFFEN', `<p class="kick px">WHICH IS HARDEST?</p><h1 class="px fit" data-max="96" data-lines="4">Comment the one you'll never get.</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">7 new prompts every day at midnight, London time.</p></div>
    <p class="px amber" style="margin-top:34px;font-size:46px">Link in bio ▶</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `All ${N} Giffen trophies. How many have you got? Comment your count, and the one you'll never get 👇\nPlay free: https://${URL_}\n#economics #alevel #alevels #aleveleconomics #dailygames\n`);
  fs.writeFileSync(path.join(OUT, 'pinned.txt'), `Which trophy is hardest? Comment it 👇 Play free: ${URL_} (link in bio)\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)}`);
})().catch(e => { console.error(e); process.exit(1); });
