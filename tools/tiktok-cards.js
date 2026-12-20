#!/usr/bin/env node
// Free-form card slideshow in the house style: node tools/tiktok-cards.js <folder>
// Reads <folder>/slides.json { look, slides: [{ head, alt?, body }] } and writes <folder>/01.png.. (1080x1920), with the same
// looks, ticker, logo and safe-zone check as the other slideshows (tools/tiktok-style.js). body is HTML (style classes: kick,
// px, fit, desc, panel, gold, amber, acc, muted). {{wrapped}} in a body becomes the game's own "Your Giffen Wrapped" card,
// screenshotted from the real game with an example week from "wrapped": { days: [{ date, res: [{ id, t, n, ms }] }] }.
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tiktok-style'), { events, lookCtx } = require('./tiktok-art'), H = require('../tests/harness');
const DIR = process.argv[2];
if (!DIR || !fs.existsSync(path.join(DIR, 'slides.json'))) { console.error('usage: node tools/tiktok-cards.js <folder with slides.json>'); process.exit(2); }
const spec = JSON.parse(fs.readFileSync(path.join(DIR, 'slides.json'), 'utf8'));
if (!T.LOOKS[spec.look] || !spec.slides?.length) { console.error('slides.json needs a look (' + Object.keys(T.LOOKS) + ') and slides'); process.exit(2); }
const CSS = `.list{display:grid;grid-template-columns:auto 1fr;gap:calc(var(--f)*.4) 0;font-size:var(--f);margin-top:24px}
.row{display:grid;grid-template-columns:subgrid;grid-column:1/3;column-gap:22px;align-items:center;padding:calc(var(--f)*.35) 20px;border:2px solid #2a333f;background:#10141a}
.row .tl{font-size:.62em;line-height:1.2;white-space:nowrap}.row .it{line-height:1.25}
.shot{display:block;margin:20px auto 0;max-width:100%;max-height:740px;border:4px solid #2a333f}`;

// The real Wrapped dialog for an example week (a throwaway browser; no real save is read or written).
async function wrappedShot(w) {
  const sun = w.days.at(-1).date;
  const g = await H.openGame({ time: sun + 'T20:00:00Z', viewport: { width: 1000, height: 2400 }, reducedMotion: 'reduce' });
  await g.page.addStyleTag({ content: '#wrappedDialog{zoom:2;max-width:none!important;width:430px!important}' }); // crisp at slide size: the phone-width card drawn at 2x
  await g.page.evaluate(days => { const G = __G; for (const d of days) { const res = d.res.map(r => ({ ...r, p: G.TIERS[r.t].p }));
    G.store.daily[d.date] = { done: true, res, score: res.reduce((s, r) => s + r.p, 0), max: 700 }; } G.openWrapped(); }, w.days);
  const png = await g.page.locator('#wrappedCard').screenshot();
  await g.close(); return 'data:image/png;base64,' + png.toString('base64');
}

(async () => {
  const W = await events(['2026-12-19']), LK = await lookCtx(spec.look);
  const shot = spec.wrapped ? await wrappedShot(spec.wrapped) : null; await H.closeAll();
  const ctx = { fontUrl: T.font(), css: CSS + (spec.css || ''), candles: T.houseCandles(W.candles), tape: W.tape, ...LK };
  const S = spec.slides.map(s => T.page(ctx, s.head, s.alt || s.head, s.body.replace('{{wrapped}}', `<img class="shot" src="${shot}" alt="Your Giffen Wrapped card">`)));
  for (const f of fs.readdirSync(DIR)) if (/^\d\d\.png$/.test(f)) fs.rmSync(path.join(DIR, f));
  const fails = await T.render(S, DIR);
  if (fails.length) { console.error('SAFE-ZONE CHECK FAILED\n' + fails.join('\n')); process.exit(1); }
  console.log(`${S.length} slides in ${DIR}`);
})().catch(e => { console.error(e); process.exit(1); });
