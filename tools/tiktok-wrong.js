#!/usr/bin/env node
// "Wrong answers only": node tools/tiktok-wrong.js tiktok/wrong/<set>.json -> tiktok/wrong/<set>/01.png.. + caption.txt + pinned.txt
// The set lists real answers the AI checker rejected ({id, answer, why}); copy them from the checker log, which stores no names.
// Optional "cover": the index of the item to put on the cover (the funniest one); default 0.
// Each one is re-checked against the real game: it must not be an accepted answer, so nothing correct is ever mocked.
// Keep it kind: laugh with the answer, never at a person; leave out anything about drugs, violence or real people.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { E } = T, { daily, lookCtx } = require('./tiktok-art'), H = require('../tests/harness');
const FILE = process.argv[2], URL_ = 'giffen-game.github.io';
if (!FILE || !fs.existsSync(FILE)) { console.error('usage: node tools/tiktok-wrong.js tiktok/wrong/<set>.json'); process.exit(2); }
const set = JSON.parse(fs.readFileSync(FILE, 'utf8')), PERIOD = set.period || 'this week', OUT = path.join(path.dirname(path.resolve(FILE)), path.basename(FILE, '.json'));
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
const yday = new Date(Date.parse(today + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
const WCSS = `.qs{font-size:36px;line-height:1.3;color:#9aa5b1;margin-top:16px}.ans{color:#f3ecd9;line-height:1.15;text-align:center}
.stamp{align-self:center;margin-top:26px;padding:10px 26px;border:5px solid #ff6b5e;color:#ff6b5e;font-size:52px;letter-spacing:.12em;transform:rotate(-4deg)}
.whyl{text-align:center;font-size:40px;line-height:1.35;color:#ffd84a;margin-top:34px}`;

(async () => {
  const d = await daily(yday), g = await H.openGame({ time: today + 'T12:00:00Z', reducedMotion: 'reduce' });
  const items = await g.page.evaluate(items => { const G = __G; G.start('practice'); const B = G.bankFor(G.S.revision);
    return items.map(x => { const q = B[x.id]; if (!q) return { ...x, err: 'no prompt ' + x.id }; const m = G.match(x.answer, q);
      return { ...x, q: q.q, err: m && !m.want ? `"${x.answer}" is accepted on ${x.id} (${m.a.name}): not a wrong answer` : null }; }); }, set.items);
  const LK = await lookCtx('wrong'); await H.closeAll();
  const bad = items.filter(x => x.err); if (bad.length) { console.error(bad.map(x => x.err).join('\n')); process.exit(1); }
  const ctx = { fontUrl: T.font(), css: WCSS, candles: T.houseCandles(d.candles), tape: d.tape, ...LK };
  const S = [], pg = (head, alt, body) => S.push(T.page(ctx, head, alt, body)), N = items.length;
  // cover: the funniest reject (the set's "cover" index, else the first), huge and stamped, then how many more
  const C = items[set.cover ?? 0];
  pg('GIFFEN ▶ WRONG ANSWERS ONLY', 'WRONG ANSWERS ONLY', `<p class="px acc" style="font-size:64px;line-height:1.1;text-align:center">Wrong answers only</p><p class="qs" style="text-align:center">${E(C.q)}</p>
    <h1 class="ans px fit" data-max="170" data-lines="3" style="margin-top:auto">“${E(C.answer)}”</h1><p class="stamp px">REJECTED</p>
    <div class="panel px" style="margin-top:auto;padding:24px 26px;font-size:42px;line-height:1.3;color:#ffd84a;text-align:center">${N - 1} more real rejects ▶</div>`);
  items.forEach((x, k) => pg(`WRONG ANSWERS ONLY ▶ ${k + 1}/${N}`, `${k + 1}/${N}`, `<p class="kick px">${k + 1}/${N} · THE PROMPT</p><p class="qs">${E(x.q)}</p>
    <h1 class="ans px fit" data-max="130" data-lines="3" style="margin-top:auto">${E(x.answer)}</h1><p class="stamp px">REJECTED</p>
    <p class="whyl" style="margin-bottom:auto">${E(x.why)}</p>`));
  pg('GIFFEN ▶ NEW PROMPTS DAILY', 'GIFFEN', `<p class="kick px">YOUR TURN</p><h1 class="px fit" data-max="96" data-lines="4">Send this to someone who'd say one of these.</h1>
    <div class="panel" style="margin-top:40px;padding:26px 28px"><p class="px gold" style="font-size:44px;line-height:1.2">${URL_}</p><p class="desc muted" style="margin-top:12px">7 new prompts every day. Right answers only, ideally.</p></div>
    <p class="px amber" style="margin-top:34px;font-size:46px">Search: Giffen game ▶</p>`);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const fails = await T.render(S, OUT);
  fs.writeFileSync(path.join(OUT, 'caption.txt'), `Wrong answers only: ${N} real answers our checker rejected ${PERIOD} 😭 Send this to someone who'd say one of these.\nPlay (right answers please): https://${URL_}\n#economics #alevel #alevels #aleveleconomics #wronganswersonly #studytok\n`);
  fs.writeFileSync(path.join(OUT, 'pinned.txt'), `Best wrong answer in the comments makes next week's list (no names, ever) 👇 Play free: ${URL_}\n`);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides + caption.txt in ${path.relative(T.ROOT, OUT)}`);
})().catch(e => { console.error(e); process.exit(1); });
