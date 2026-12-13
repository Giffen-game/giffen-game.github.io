#!/usr/bin/env node
// Reply-to-comment video: node tools/tiktok-reply.js YYYY-MM-DD <prompt 1-7> "<answer from the comment>"
// -> tiktok/reply/<date>-<n>-<answer>/01.png, 02.png + caption.txt. The verdict is the real game's own matcher on that Daily
// (listed answers, spellings and the creator's ruled-out list), so it is exactly what the game would have said, minus the AI
// checker: an unlisted answer is shown as "not on the list", never as wrong. Add TikTok's "reply to comment" sticker by hand.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily } = require('./tiktok-art'), H = require('../tests/harness');
const [DATE, NARG, ANS] = process.argv.slice(2), URL_ = 'giffen-game.github.io';
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '') || !/^[1-9]$/.test(NARG || '') || !(ANS || '').trim()) { console.error('usage: node tools/tiktok-reply.js YYYY-MM-DD <prompt 1-7> "<answer>"'); process.exit(2); }
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
if (DATE >= today) { console.error(`refusing ${DATE}: only Dailies before today (${today}, London) are already played`); process.exit(2); }
const svgUrl = s => 'data:image/svg+xml;base64,' + Buffer.from(s.replace('<svg class=""', '<svg xmlns="http://www.w3.org/2000/svg"')).toString('base64');
const RCSS = `.ans{color:#f3ecd9;line-height:1.15;text-align:center}.qs{font-size:36px;line-height:1.3;color:#9aa5b1;margin-top:16px}
.art{flex:1;min-height:0;margin-top:20px;display:flex;align-items:center;justify-content:center}.art img{image-rendering:pixelated;display:block}
.tname{text-align:center;font-size:64px;line-height:1.15;margin-top:18px}.tpts{text-align:center;font-size:48px;margin-top:8px}
.whyl{text-align:center;font-size:38px;line-height:1.35;color:#f3ecd9;margin-top:24px}`;

(async () => {
  const d = await daily(DATE), n = +NARG;
  if (n > d.prompts.length) { console.error(`Giffen #${d.no} has ${d.prompts.length} prompts`); process.exit(2); }
  const g = await H.openGame({ time: DATE + 'T12:00:00Z', reducedMotion: 'reduce' });
  const v = await g.page.evaluate(([n, a, id]) => { const G = __G; G.start('daily'); const q = G.S.list[n - 1];
    if (q.id !== id) throw new Error('prompt mismatch');
    if (G.aiBlocked(q, a)) return { blocked: true };
    const m = G.match(a, q); return m && !m.want ? { name: m.a.name, t: m.a.tier } : null; }, [n, ANS, d.prompts[n - 1].id]);
  await H.closeAll();
  const p = d.prompts[n - 1], slug = ANS.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'answer';
  const OUT = path.join(T.ROOT, 'tiktok', 'reply', `${DATE}-${n}-${slug}`);
  const ctx = { fontUrl: T.font(), css: RCSS, candles: T.houseCandles(d.candles), tape: d.tape };
  const S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body));
  pg(`GIFFEN #${d.no} ▶ YOUR ANSWER`, 'YOUR ANSWER', `<p class="kick px">YOU ANSWERED</p><p class="qs">${E(p.q)}</p>
    <h1 class="ans px fit" data-max="120" data-lines="4" style="margin-top:auto;margin-bottom:auto">${E(ANS.trim())}</h1>
    <p class="px gold" style="font-size:46px;text-align:center">What tier is it? ▶</p>`);
  const t = v && v.t ? d.tiers[v.t - 1] : null;
  if (t) pg(`GIFFEN #${d.no} ▶ ${t.name.toUpperCase()}`, t.name.toUpperCase(), `<p class="kick px">VERDICT</p><p class="qs">${E(p.q)}</p>
    <div class="art" data-w="12" data-h="12"><img src="${svgUrl(t.svg1)}" alt="${E(t.name)} icon"></div>
    <p class="tname px" style="color:${t.hex}">${E(t.name)}</p><p class="tpts px" style="color:${t.hex}">${t.p} POINTS</p>
    <p class="whyl">Counts as "${E(v.name)}".${v.t >= 4 ? ' A deep cut.' : v.t === 1 ? ' The textbook answer.' : ''}</p>`);
  else pg(`GIFFEN #${d.no} ▶ NOT ON THE LIST`, 'NOT ON THE LIST', `<p class="kick px">VERDICT</p><p class="qs">${E(p.q)}</p>
    <h1 class="px fit" data-max="100" data-lines="3" style="margin-top:auto;color:#9aa5b1">Not on the list</h1>
    <p class="whyl" style="margin-bottom:auto">${v && v.blocked ? "It's been checked, and it doesn't answer this prompt." : 'Not one of the listed answers. Try it in the game: new correct answers can still be accepted.'}</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `"${ANS.trim()}" for "${p.q}": ${t ? `${t.name}, ${t.p} points` : 'not on the list'}. Comment yours and I'll check it 👇 (Giffen #${d.no}, prompt ${n})\n#economics #alevel #alevels #aleveleconomics #studytok\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides in ${path.relative(T.ROOT, OUT)}: ${t ? t.name + ' (' + v.name + ')' : v && v.blocked ? 'ruled out' : 'not on the list'}`);
})().catch(e => { console.error(e); process.exit(1); });
