// Game art for the TikTok renderers, taken from the real game through the test harness (a throwaway browser:
// ranks and trophies are unlocked in memory only, and the saved data is checked unchanged).
'use strict';
const H = require('../tests/harness');
// One export line, as the harness does, for the game's own sprites and ticker items.
const dailyExtra = html => { const m = '\n}\n</script>', at = html.lastIndexOf(m); return html.slice(0, at) + '\n;window.__X={sprite,TAPE,evTag,EVENTS};' + html.slice(at); };

// One Daily exactly as the game builds it (noon London on that date, a fresh throwaway save).
async function daily(DATE) {
  const g = await H.openGame({ time: DATE + 'T12:00:00Z', mutate: dailyExtra, reducedMotion: 'reduce' });
  const d = await g.page.evaluate(DATE => {
    const G = __G, X = __X; G.start('daily'); const S = G.S, n = S.list.length;
    if (G.DK !== DATE) throw new Error('game date ' + G.DK + ' is not ' + DATE);
    const ids = G.dailyIds(DATE); if (JSON.stringify(ids) !== JSON.stringify(S.list.map(q => q.id))) throw new Error('daily set mismatch');
    const icon = (t, s) => X.sprite(G.TIERS[t].ic, s);
    return {
      no: G.DAYNO(DATE), rev: S.revision, lim: S.lim,
      ev: S.ev ? { id: S.ev.id, name: S.ev.name, rule: S.ev.rule, tape: S.ev.tape } : null,
      tiers: [1, 2, 3, 4, 5].map(t => ({ t, name: G.TIERS[t].n, p: G.TIERS[t].p, hex: G.TIERS[t].hex, icon: icon(t, 4), iconS: icon(t, 3), svg1: icon(t, 1) })),
      candles: X.sprite('candles', 6), clock: X.sprite('clock', 4), tape: X.TAPE.map(([a, b]) => a + ' ' + b),
      prompts: S.list.map((q, i) => ({
        id: q.id, topic: G.TOPICS[q.topic], q: q.q, tag: X.evTag(S.ev, i, n),
        tiers: [5, 4, 3, 2, 1].map(t => ({ t, adj: G.evPts(S.ev, t, i, n), names: q.ans.filter(a => a.tier === t).map(a => a.name) })).filter(x => x.names.length),
      })),
    };
  }, DATE);
  await g.close();
  return d;
}


// The Daily market event for each date, from the game's own rule: EVENTS[hash('event|' + date) % 7].
async function events(dates) {
  const g = await H.openGame({ time: dates[0] + 'T12:00:00Z', mutate: dailyExtra, reducedMotion: 'reduce' });
  const r = await g.page.evaluate(ds => { const G = __G, X = __X;
    return { tape: X.TAPE.map(([a, b]) => a + ' ' + b), candles: X.sprite('candles', 6),
      days: ds.map(k => { const e = G.EVENTS[G.hash('event|' + k) % G.EVENTS.length]; return { date: k, no: G.DAYNO(k), id: e.id, name: e.name, rule: e.rule, tape: e.tape }; }) }; }, dates);
  await g.close(); return r;
}

// Prompts already played in a Daily (1 Dec 2026 to yesterday), with answers by tier from today's Practice bank and the date of
// their next Daily, if any, in the coming year. Same prompt shape as daily(). Posting a played prompt spoils nothing new.
async function played(today) {
  const g = await H.openGame({ time: today + 'T12:00:00Z', reducedMotion: 'reduce' });
  const r = await g.page.evaluate(today => { const G = __G; G.start('practice'); const rev = G.S.revision, B = G.bankFor(rev), last = {}, next = {};
    for (let k = '2026-12-01'; k < today; k = G.shiftKey(k, 1)) for (const id of G.dailyIds(k)) last[id] = k;
    for (let i = 366; i >= 0; i--) for (const id of G.dailyIds(G.shiftKey(today, i))) next[id] = G.shiftKey(today, i);
    return { rev, list: Object.keys(last).map(Number).filter(id => B[id] && !G.RETIRED.has(id)).map(id => { const q = B[id];
      return { id, topicKey: q.topic, topic: G.TOPICS[q.topic], q: q.q, last: last[id], next: next[id] || null,
        tiers: [5, 4, 3, 2, 1].map(t => ({ t, names: q.ans.filter(a => a.tier === t).map(a => a.name) })).filter(x => x.names.length) }; }) }; }, today);
  await g.close(); return r;
}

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

// A look's backdrop (tools/tiktok-style.js LOOKS) as a 1080 x 1920 PNG data URL, drawn from the game's own art by the video engine.
async function backdrop(look) {
  const { LOOKS } = require('./tiktok-style'), { openCanvas } = require('./tiktok-video/make.cjs'), bg = LOOKS[look].bg;
  const g = await openCanvas({ night: bg === 'night', scripts: [require('path').join(__dirname, 'tiktok-video', 'backdrops.js')] });
  const url = await g.page.evaluate(b => { ENG.bg(); BACKDROP[b](); return document.getElementById('cv').toDataURL(); }, bg);
  await g.close(); return url;
}
// Everything a generator passes to page() for a look.
async function lookCtx(look) { const T = require('./tiktok-style'); return { look, bg: await backdrop(look), frame: T.frameUrl() }; }

module.exports = { art, daily, events, played, SKY_SCALE, backdrop, lookCtx };
