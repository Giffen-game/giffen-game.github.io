// Films the real game being played in Practice, frame by frame on a stopped clock, so nothing is dropped or sped up.
//   play({ name, ids, plays: [{ type: 'job losses', cps: 13, wait: .4, after: 2.4 }], out })
// Writes <out>/<name>/00000.jpg ... (30 fps, 390 x 844 at 4x) and meta.json with where the prompt, answer box and score are.
const pw = require('playwright'), fs = require('fs'), path = require('path');
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async o => { const b = await launch(o), nc = b.newContext.bind(b); b.newContext = opt => nc({ ...opt, deviceScaleFactor: 4 }); return b; };
const H = require('../../tests/harness.js');
const FPS = 30;
async function play({ name, ids, plays, out, night = false, lead = 0, finish = 0 }) {
  const g = await H.openGame({ time: night ? '2026-12-23T21:00:00Z' : '2026-12-23T12:00:00Z', viewport: { width: 390, height: 844 } }), p = g.page;
  const dir = path.join(out, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  await p.clock.pauseAt(new Date(night ? '2026-12-23T21:00:20Z' : '2026-12-23T12:00:20Z')); await p.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  // the game's own "resume a practice round" path, so the round has exactly these prompts
  await p.evaluate(ids => { __G.store.practice = { ids, revision: __G.BANK_REV, timed: true, res: [], revealed: false, draft: '', tries: [], elapsed: 0 }; __G.start('practice'); }, ids);
  await p.addStyleTag({ content: '.toast,#toasts,.practice-exit{visibility:hidden!important}' });
  const meta = []; let n = 0;
  const frame = async () => {
    await p.clock.runFor(n % 3 ? 33 : 34);
    // CSS animations run on real time, so hold them and step them by hand
    const m = await p.evaluate(() => {
      window.__a ??= new WeakMap();
      for (const a of document.getAnimations()) { try { if (!__a.has(a)) { a.pause(); __a.set(a, 0); } const t = __a.get(a) + 1000 / 30; __a.set(a, t); const end = a.effect.getComputedTiming().endTime; if (t >= end) a.finish(); else a.currentTime = t; } catch (e) {} }
      const r = s => { const e = document.querySelector(s); if (!e || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return null; const b = e.getBoundingClientRect(); return b.width ? [b.x, b.y, b.width, b.height].map(v => +v.toFixed(1)) : null; };
      return { q: r('#pQ'), board: r('#play .board'), field: r('#field'), secs: r('#pSecs'), segs: r('#pTimer'), res: r('#reveal .res'), flap: r('#rFlap'), fx: !!document.getElementById('dayFX'), sec: document.getElementById('pSecs').textContent, val: document.getElementById('inp').value, i: __G.S.i, shown: !!__G.S.revealed };
    });
    await p.screenshot({ path: path.join(dir, String(n).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 }); m.f = n; meta.push(m); n++;
  };
  const run = async s => { for (let i = 0; i < Math.round(s * FPS); i++) await frame(); };
  const scores = [];
  if (lead) await p.clock.runFor(lead * 1000);
  for (const [k, pl] of plays.entries()) {
    if (k) { await p.evaluate(() => document.getElementById('next').click()); }
    await run(pl.wait ?? .3);
    let acc = 0; for (const ch of pl.type) { await p.keyboard.type(ch); acc += FPS / (pl.cps || 13); while (acc >= 1) { await frame(); acc--; } }
    await run(pl.hold ?? .15); if (pl.pass) await p.evaluate(() => document.getElementById('pass').click()); else await p.keyboard.press('Enter'); meta.at(-1).enter = true;
    if (pl.skip) { await run(pl.skip); await p.keyboard.press('Enter'); } await run(pl.after ?? 2.4); // skip: tap past the big chart, as a player can
    scores.push(await p.evaluate(() => { const r = __G.S.res[__G.S.i]; return r ? { q: r.q.q, id: r.q.id, typed: r.input, ans: r.ans?.name, tier: r.tier, pts: r.pts } : null; }));
  }
  let total = null; if (finish) { await p.evaluate(() => document.getElementById('next').click()); meta.at(-1).finish = true; await run(finish); total = await p.evaluate(() => __G.S.res.reduce((a, r) => a + r.pts, 0)); }
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ frames: meta, scores, total }));
  console.log(name, n, 'frames', JSON.stringify(scores.map(s => [s.id, s.typed, s.ans, s.pts])), 'total', total, g.errors.filter(e => !/404|ERR_/.test(e)).join(' | '));
  await g.close();
}
module.exports = { play, done: H.closeAll };
if (require.main === module) (async () => { await play(JSON.parse(process.argv[2])); await H.closeAll(); })().catch(e => { console.error(e); process.exit(1); });
