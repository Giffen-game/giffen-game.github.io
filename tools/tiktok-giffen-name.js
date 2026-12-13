#!/usr/bin/env node
// TikTok slideshow "Why is it called Giffen?": node tools/tiktok-giffen-name.js -> tiktok/giffen-name/01..09.png + caption.txt
// Same style and safe zone as the other renderers (tools/tiktok-style.js); tier icons and skyline from the real game.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { art, SKY_SCALE } = require('./tiktok-art');
const OUT = path.join(T.ROOT, 'tiktok', 'giffen-name');
const svgUrl = s => 'data:image/svg+xml;base64,' + Buffer.from(s.replace('<svg class=""', '<svg xmlns="http://www.w3.org/2000/svg"')).toString('base64');

// A pixel demand curve on a 48x36 grid: axes in muted grey, a 2-pixel curve, every column filled so it never breaks.
function curve(up, col) {
  const W = 48, H = 36, ax = 3, ay = H - 4, px = new Set(), put = (x, y) => px.add(x + ',' + y);
  const f = x => { const t = (x - 7) / (W - 13); return up ? ay - 4 - Math.round(24 * (t * t * .55 + t * .45)) : 5 + Math.round(24 * (1 - (1 - t) * (1 - t) * .55 - (1 - t) * .45)); };
  let prev = null; for (let x = 7; x <= W - 6; x++) { const y = f(x); const a = prev == null ? y : prev; for (let yy = Math.min(a, y); yy <= Math.max(a, y); yy++) { put(x, yy); put(x, yy + 1); } prev = y; }
  let r = ''; for (const k of px) { const [x, y] = k.split(','); r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  const axes = `<rect x="${ax}" y="2" width="2" height="${ay - 1}"/><rect x="${ax}" y="${ay}" width="${W - ax - 2}" height="2"/><rect x="${ax - 1}" y="3" width="4" height="1"/><rect x="${W - 4}" y="${ay - 1}" width="1" height="4"/>`;
  return { w: W, h: H, url: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" shape-rendering="crispEdges"><g fill="#9aa5b1">${axes}</g><g fill="${col}">${r}</g></svg>`) };
}

const GCSS = `.body{font-size:var(--f);line-height:1.42;color:#f3ecd9;margin-top:calc(var(--f)*.9)}
.body + .body{margin-top:calc(var(--f)*.6)}
.goldline{font-size:var(--f);line-height:1.35;color:#ffd84a;margin-top:calc(var(--f)*.9)}
.foot{margin-top:auto;font-size:44px;color:#ffb000}
.art{flex:1;min-height:0;margin-top:20px;display:flex;align-items:center;justify-content:center}
.art img{image-rendering:pixelated;display:block}
.chart{flex:1;min-height:0;display:flex;flex-direction:column;margin-top:24px}
.chart .art{margin-top:0}
.axl{font-size:28px;color:#9aa5b1;line-height:1.2}
.cap{font-size:calc(var(--f)*.95);line-height:1.38;color:#ffd84a;text-align:center;margin-top:14px}
.tiers{margin-top:calc(var(--f)*.8)}
.tr{display:flex;gap:20px;align-items:flex-start;padding:calc(var(--f)*.55) 18px;border-bottom:2px solid #2a333f}.tr:last-child{border-bottom:0}
.tr img{width:calc(var(--f)*2.4);height:calc(var(--f)*2.4);image-rendering:pixelated;flex:none}
.tr .h{display:flex;justify-content:space-between;gap:12px;font-size:calc(var(--f)*1.05);line-height:1.2}
.tr .t{flex:1}.tr .l{font-size:var(--f);line-height:1.35;color:#f3ecd9;margin-top:6px}
`;

(async () => {
  const A = await art();
  const ctx = { fontUrl: T.font(), css: GCSS, candles: T.houseCandles(A.candles), tape: A.tape };
  const tier = Object.fromEntries(A.tiers.map(t => [t.ic, { ...t, url: svgUrl(t.svg) }]));
  const P = [], pg = (head, body, under) => P.push(T.page(ctx, head, '', body, under));
  const h1 = (t, max = 84) => `<h1 class="px fit" data-max="${max}" data-lines="3">${E(t)}</h1>`;
  const body = (...ps) => bodyM(44, ...ps), bodyM = (max, ...ps) => `<div class="scale" data-max="${max}" style="--f:${max}px">${ps.join('')}</div>`;
  const p = t => `<p class="body">${t}</p>`;
  const chart = (c, label) => `<div class="chart"><p class="axl px">↑ PRICE</p><div class="art" data-w="${c.w}" data-h="${c.h}"><img src="${c.url}" alt="${E(label)}"></div><p class="axl px" style="text-align:right">QUANTITY →</p></div>`;
  const sky = `<div class="skyline" data-scale="${SKY_SCALE}" data-rows="${A.scene.H}" data-min="${A.scene.base}"><img src="${A.scene.url}" style="width:${A.scene.W * SKY_SCALE}px;height:${A.scene.H * SKY_SCALE}px"></div>`;

  pg('GIFFEN ▶ WHERE THE NAME COMES FROM', `${h1('Why is it called Giffen?', 104)}${body(p('The name comes from one of the strangest ideas in economics.'))}<p class="foot px">Swipe →</p>`);
  pg('GIFFEN ▶ THE LAW OF DEMAND', `${h1('The law of demand')}${body(p('Almost everything works like this: when the price goes up, people buy less.'))}${chart(curve(false, '#ffb000'), 'A demand curve sloping down')}`);
  pg('GIFFEN ▶ THE GIFFEN GOOD', `${h1("Then there's the Giffen good")}${body(p('When its price goes up, people buy <span class="gold">MORE</span> of it.'))}${chart(curve(true, '#ffd84a'), 'A demand curve sloping up, in gold')}`);
  pg('GIFFEN ▶ HOW CAN THAT HAPPEN?', `${h1('How can that happen?', 72)}${bodyM(34, p('Picture a very poor household that lives mostly on bread. The price of bread rises. They can no longer afford meat, so they drop it and fill the gap with even more bread, which is still the cheapest food.'), '<p class="goldline px">The income effect beats the substitution effect.</p>')}<div class="art" data-w="12" data-h="12"><img src="${tier.loaf.url}" alt="Bread"></div>`);
  pg('GIFFEN ▶ WHO WAS GIFFEN?', `${h1('Who was Giffen?')}${body(p('Sir Robert Giffen (1837–1910) was a Scottish economist and statistician. Alfred Marshall credited him with the idea in his Principles of Economics, so the name stuck.'))}`);
  pg('GIFFEN ▶ DOES IT REALLY EXIST?', `${h1('Does it really exist?', 72)}${bodyM(32, p('Economists have argued about it for over a century. One of the best real examples: a 2008 study by Jensen and Miller found very poor households in Hunan, China bought more rice when its price went up.'))}<div class="art" data-w="12" data-h="12"><img src="${tier.potato.url}" alt="Potato, the Giffen good icon"></div><div class="scale" data-max="36" style="--f:34px"><p class="cap px">So rare that economists still argue over whether it exists.</p></div>`);
  pg('GIFFEN ▶ WHY NAME A GAME AFTER IT?', `${h1('Why name a game after it?')}${body(p("Because in Giffen, the rarest right answer wins. Find the answer nobody else thinks of and it's a Giffen good: 100 points."))}<div class="art" data-w="12" data-h="12"><img src="${tier.potato.url}" alt="Potato, the Giffen good icon"></div>`);
  const rows = [['air', 'Like air: no opportunity cost.'], ['loaf', 'Demand rises with income.'], ['watch', 'Demand rises faster than income.'], ['diamond', 'Wanted more because it costs more: a status symbol.'], ['potato', 'Bought more as the price rises, because buyers are poor.']];
  pg('GIFFEN ▶ FIVE TIERS', `${h1('Every tier is real economics')}<div class="scale" data-max="36" style="--f:32px"><div class="tiers panel">${rows.map(([ic, line]) => { const t = tier[ic];
    return `<div class="tr"><img src="${t.url}" alt=""><div class="t"><div class="h px"><span style="color:${t.hex}">${E(t.name)}</span><span class="gold">${t.p}</span></div><p class="l">${E(line)}</p></div></div>`; }).join('')}</div></div>`);
  pg('GIFFEN ▶ PLAY TODAY', `${h1('Now go find a Giffen good.', 96)}<div class="panel" style="margin-top:36px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">giffen-game.github.io</p></div><p class="px amber" style="margin-top:34px;font-size:40px;line-height:1.35">Search: Giffen game · a new Daily every midnight</p>`, sky);

  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(P, OUT);
  fs.writeFileSync(path.join(OUT, 'caption.txt'), "Why would anyone buy MORE of something when its price goes up? Meet the Giffen good, the economics puzzle our game is named after. 🥔\nPlay free: https://giffen-game.github.io\n#economics #alevel #alevels #dailygames #puzzletok #studytok\n");
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${P.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)}`);
})().catch(e => { console.error(e); process.exit(1); });
