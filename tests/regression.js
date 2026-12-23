// Giffen regression suite. Run: node tests/regression.js   (needs the preinstalled Playwright + Chromium)
// Every check runs against the real index.html (and, for history checks, real earlier commits).
'use strict';
const H = require('./harness'), CASES = require('./cases');
const { check } = H;
const NOON = d => `${d}T12:00:00Z`;
const ALL = process.argv.includes('--all');
const REVIEW = [];

// ---------- helpers that run inside the page ----------
const PAGE_HELPERS = () => {
  const G = window.__G;
  window.__T = {
    // replicate guess()'s order: length cap + multi() first, then match()
    verdict(input, q) { if (input.length > 120 || G.multi(input, q)) return { kind: 'multi' }; const m = G.match(input, q); if (!m) return { kind: 'miss' }; if (m.want) return { kind: 'way', name: m.a.name }; return { kind: 'hit', name: m.a.name, tier: m.a.tier, idx: m.a.idx }; },
  };
};

async function matcherTests(page, label = 'Answer recognition: brief regression cases', only, list = CASES) {
  const out = await page.evaluate(cases => {
    const G = __G, T = __T, rows = [];
    for (const [id, input, exp] of cases) {
      const q = G.Q[id], v = T.verdict(input, q);
      let ok, detail = { id, input, got: v };
      if (exp === 'ok') ok = v.kind === 'hit';
      else if (exp === 'no') ok = v.kind !== 'hit';
      else if (exp === 'way') ok = v.kind === 'way';
      else if (exp.tierMin != null) ok = v.kind === 'hit' && v.tier >= exp.tierMin;
      else if (exp.tier != null) ok = v.kind === 'hit' && v.tier === exp.tier;
      else if (exp.sameAs) { const r = T.verdict(exp.sameAs, q); ok = v.kind === 'hit' && r.kind === 'hit' && r.idx === v.idx; detail.ref = r; }
      else if (exp.notSameAs) { const r = T.verdict(exp.notSameAs, q); ok = !(v.kind === 'hit' && r.kind === 'hit' && r.idx === v.idx); detail.ref = r; }
      rows.push({ name: `q${id} "${input}" → ${typeof exp === 'string' ? exp : JSON.stringify(exp)}`, ok, detail });
    }
    return rows;
  }, list);
  if (only) return out;
  for (const r of out) check(label, r.name, r.ok, r.detail);
  return out;
}

async function sweepTests(page) {
  // Every stored key/alias of every active prompt must resolve to its own group (same concept, same tier).
  const s = await page.evaluate(() => {
    const G = __G, T = __T, wrongTier = [], rejected = [], otherGroupSameTier = [], dupKeys = [];
    let keys = 0;
    for (const q of G.ACTIVE) {
      const seen = new Map();
      for (const a of q.ans) for (const k of a.keys) {
        // V5.40: norm() stores "state of the economy" as "government of the economy", which is itself ruled out as typed. Both are pinned in AIV540.
        if (q.id === 165 && k.n === 'government of the economy') continue;
        keys++;
        const prev = seen.get(k.nc); if (prev && prev.idx !== a.idx) dupKeys.push({ q: q.id, key: k.n, a: prev.name, b: a.name, ta: prev.tier, tb: a.tier }); else seen.set(k.nc, a);
        const v = T.verdict(k.n, q);
        if (v.kind !== 'hit') rejected.push({ q: q.id, key: k.n, group: a.name, got: v.kind });
        else if (v.tier !== a.tier) wrongTier.push({ q: q.id, key: k.n, group: a.name, tier: a.tier, got: v.name, gotTier: v.tier });
        else if (v.idx !== a.idx) otherGroupSameTier.push({ q: q.id, key: k.n, group: a.name, got: v.name });
      }
    }
    return { keys, wrongTier, rejected, otherGroupSameTier, dupKeys };
  });
  check('Answer recognition: full-bank self-match sweep', `all ${s.keys} active keys accepted`, !s.rejected.length, { count: s.rejected.length, sample: s.rejected.slice(0, 15) });
  check('Answer recognition: full-bank self-match sweep', 'no key resolves to a group with a different tier', !s.wrongTier.length, { count: s.wrongTier.length, sample: s.wrongTier.slice(0, 15) });
  check('Answer recognition: full-bank self-match sweep', 'no key resolves to a different group (same tier)', !s.otherGroupSameTier.length, { count: s.otherGroupSameTier.length, sample: s.otherGroupSameTier.slice(0, 15) });
  check('Answer recognition: full-bank self-match sweep', 'no normalised key shared by two groups', !s.dupKeys.length, { count: s.dupKeys.length, differentTier: s.dupKeys.filter(d => d.ta !== d.tb).length, sample: s.dupKeys.slice(0, 15) });
  return s;
}

async function distinctTests(page) {
  // FAIL only when an input for concept B is counted as a group that is specifically concept A
  // (the group's own keys contain A but not B). Generic groups that accept both are listed for review.
  const r = await page.evaluate(pairs => {
    const G = __G, T = __T, bad = [], generic = [];
    for (const q of G.ACTIVE) for (const [x, y] of pairs) for (const [a, b] of [[x, y], [y, x]]) {
      const ref = T.verdict(a, q); if (ref.kind !== 'hit') continue;
      const v = T.verdict(b, q);
      if (!(v.kind === 'hit' && v.idx === ref.idx)) continue;
      const grp = q.ans.find(z => z.idx === v.idx), keys = new Set(grp.keys.map(k => k.n));
      const row = { q: q.id, prompt: q.q, typed: b, countedAs: v.name, tier: v.tier, otherConcept: a };
      const agnostic = /inflation|deflation/.test(a) && /determinant|factor that affects/i.test(q.q);
      if (keys.has(G.norm(a)) && !keys.has(G.norm(b)) && !agnostic) bad.push(row); else generic.push(row);
    }
    return { bad, generic };
  }, CASES.DISTINCT);
  for (const b of r.bad) check('Answer recognition: distinct concepts stay distinct', `q${b.q} "${b.typed}" is accepted as "${b.countedAs}" (a key for "${b.otherConcept}")`, false, b);
  check('Answer recognition: distinct concepts stay distinct', `sweep of ${CASES.DISTINCT.length} concept pairs over all active prompts`, r.bad.length === 0, { conflations: r.bad.length });
  REVIEW.push(...r.generic.map(g => `q${g.q} [${g.prompt}] "${g.typed}" and "${g.otherConcept}" both count as "${g.countedAs}" (tier ${g.tier})`));
}

async function historicalMatchTests(page) {
  // Revision 35 and 4 banks still accept their own keys with their own tiers (past dailies re-render from them).
  const r = await page.evaluate(() => {
    const G = __G, out = {};
    for (const rev of [35, 4]) {
      const bank = G.bankFor(rev); let n = 0, bad = [];
      for (const q of bank) { if (!q) continue; for (const a of q.ans) { n++; const m = G.match(a.name, q); if (!m || m.want || m.a.tier !== a.tier) bad.push({ q: q.id, name: a.name, tier: a.tier, got: m && m.a && [m.a.name, m.a.tier, !!m.want] }); } }
      out[rev] = { n, bad: bad.length, sample: bad.slice(0, 10) };
    }
    return out;
  });
  for (const rev of [35, 4]) check('Answer recognition: historical revisions', `revision ${rev}: all ${r[rev].n} canonical names resolve at their own tier`, !r[rev].bad, r[rev]);
}

async function scoringTests(page) {
  const r = await page.evaluate(() => {
    const G = __G, ev = id => G.evById(id), seven = 7, out = {};
    out.tiers = G.TIERS.map(t => t.p);
    out.max = Object.fromEntries([null, 'bull', 'bell', 'recession', 'windfall', 'floor', 'qe', 'rush'].map(id => [id || 'none', G.evMax(id && ev(id), seven)]));
    out.table = {};
    for (const e of G.EVENTS) out.table[e.id] = [0, 1, 2, 3, 4, 5].map(t => [0, 3, 6].map(i => G.evPts(e, t, i, 7)));
    out.q54top = Math.max(...G.Q[54].ans.map(a => a.tier));
    out.q54max = G.evMax(null, [G.Q[54]]);
    const ids = G.dailyIds('2026-12-10'); out.realMax = G.evMax(null, ids.map(i => G.Q[i])); out.realTops = ids.map(i => Math.max(...G.Q[i].ans.map(a => a.tier)));
    return out;
  });
  check('Scoring', 'tier points are 0/10/25/45/70/100', JSON.stringify(r.tiers) === '[0,10,25,45,70,100]', r.tiers);
  const want = { none: 700, bull: 800, bell: 800, recession: 1050, windfall: 490, floor: 700, qe: 770, rush: 700 };
  for (const k in want) check('Scoring', `7×Giffen ceiling under ${k} = ${want[k]}`, r.max[k] === want[k], r.max[k]);
  const T = r.table;
  check('Scoring', 'bull: only last prompt doubles', T.bull[5][2] === 200 && T.bull[5][0] === 100 && T.bull[2][2] === 50, T.bull);
  check('Scoring', 'bell: only first prompt doubles', T.bell[5][0] === 200 && T.bell[5][2] === 100, T.bell);
  check('Scoring', 'recession: Free 0, Giffen 150, others unchanged', T.recession[1][1] === 0 && T.recession[5][1] === 150 && T.recession[3][1] === 45, T.recession);
  check('Scoring', 'windfall caps at 70', T.windfall[5][1] === 70 && T.windfall[4][1] === 70 && T.windfall[3][1] === 45, T.windfall);
  check('Scoring', 'floor: scoring tiers ≥25, miss = 0', T.floor[1][1] === 25 && T.floor[0][1] === 0 && T.floor[5][1] === 100, T.floor);
  check('Scoring', 'qe: +10 on scoring answers, miss = 0', T.qe[1][1] === 20 && T.qe[5][1] === 110 && T.qe[0][1] === 0, T.qe);
  check('Scoring', 'rush: no scoring change', T.rush[5][1] === 100 && T.rush[1][1] === 10, T.rush);
  check('Scoring', 'q54 (factors of production) has a top tier below Giffen and max reflects it', r.q54top < 5 && r.q54max === [0, 10, 25, 45, 70, 100][r.q54top], r);
  check('Scoring', 'daily max is computed from actual prompts', r.realMax === r.realTops.reduce((a, t) => a + [0, 10, 25, 45, 70, 100][t], 0), r);
}

function dates(from, n) { const out = []; const d = new Date(from + 'T12:00:00Z'); for (let i = 0; i < n; i++) { out.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); } return out; }

async function dailyTests(page) {
  const days = dates('2026-12-01', 400);
  const r = await page.evaluate(days => {
    const G = __G, FIRST = ['basics', 'markets', 'macro'], out = { bad: [], repeatGap: Infinity, repeatAt: null, retiredUsed: [], lateAdded: [], ev: {} };
    const last = new Map();
    days.forEach((k, di) => {
      const ids = G.dailyIds(k), qs = ids.map(i => G.Q[i]), c = t => qs.filter(q => q.topic === t).length;
      const okShape = k >= '2027-01-01' || ids.length === 7 && new Set(ids).size === 7 && FIRST.every(t => c(t) === 2) && qs.filter(q => !FIRST.includes(q.topic)).length === 1;
      if (!okShape) out.bad.push({ k, ids, topics: qs.map(q => q.topic) });
      if (k >= '2026-12-04') for (const i of ids) if (G.RETIRED.has(i)) out.retiredUsed.push([k, i]);
      for (const q of qs) if (q.added && !(q.added < k)) out.lateAdded.push([k, q.id, q.added]);
      if (k >= '2026-12-04' && k < '2027-01-01') for (const i of ids) { if (last.has(i)) { const gap = di - last.get(i); if (gap < out.repeatGap) { out.repeatGap = gap; out.repeatAt = [k, i]; } } last.set(i, di); }
      out.ev[k] = G.EVENTS[G.hash('event|' + k) % G.EVENTS.length].id;
    });
    { const seen = new Map(); out.early = []; days.slice(0, 14).forEach((k, di) => { for (const i of G.dailyIds(k)) { if (seen.has(i)) out.early.push([days[seen.get(i)], k, i]); seen.set(i, di); } }); }
    out.d1 = G.dailyIds('2026-12-01'); out.day1 = G.DAYNO('2026-12-01'); out.day400 = G.DAYNO(days[399]);
    return out;
  }, days);
  check('Daily selection', '1–31 Dec 2026 (V4.4 epoch): 7 unique prompts, 2/2/2 core + 1 wildcard', !r.bad.length, r.bad.slice(0, 5));
  check('Daily selection', 'no retired prompt on/after 4 Dec 2026', !r.retiredUsed.length, r.retiredUsed.slice(0, 5));
  check('Daily selection', 'prompts only after their batch date', !r.lateAdded.length, r.lateAdded.slice(0, 5));
  check('Daily selection', `December 2026 (frozen V4.4 epoch): no prompt repeats within 10 days (min gap ${r.repeatGap} days at ${JSON.stringify(r.repeatAt)})`, r.repeatGap >= 10, r.repeatAt);
  check('Daily selection', 'no prompt repeats within the first 14 days (1–14 Dec)', !r.early.length, r.early);
  check('Daily selection', 'DAYNO(1 Dec 2026) = 1', r.day1 === 1, r.day1);
  const evCount = {}; for (const e of Object.values(r.ev)) evCount[e] = (evCount[e] || 0) + 1;
  check('Daily selection', 'all 7 events occur over 400 days', Object.keys(evCount).length === 7, evCount);
  return r;
}

async function timezoneTests() {
  // Same London date → same puzzle/event regardless of the player's own time zone.
  const instants = ['2026-12-03T23:30:00Z', '2026-12-04T00:30:00Z', '2027-06-30T23:30:00Z', '2027-03-28T00:30:00Z', '2027-03-28T01:30:00Z', '2027-10-30T23:30:00Z', '2027-10-31T00:30:00Z', '2027-10-31T01:30:00Z'];
  const expect = { '2026-12-03T23:30:00Z': '2026-12-03', '2026-12-04T00:30:00Z': '2026-12-04', '2027-06-30T23:30:00Z': '2027-07-01', '2027-03-28T00:30:00Z': '2027-03-28', '2027-03-28T01:30:00Z': '2027-03-28', '2027-10-30T23:30:00Z': '2027-10-31', '2027-10-31T00:30:00Z': '2027-10-31', '2027-10-31T01:30:00Z': '2027-10-31' };
  const per = {};
  for (const tz of ['Europe/London', 'America/Los_Angeles', 'Asia/Tokyo', 'Pacific/Kiritimati']) {
    const g = await H.openGame({ tz, time: '2026-12-03T12:00:00Z' });
    per[tz] = await g.page.evaluate(instants => {
      const G = __G; return {
        keys: instants.map(i => G.ldnKey(new Date(i))), ids: G.dailyIds('2026-12-05').join(','), dk: G.DK,
        nm: ['2026-12-03T12:00:00Z', '2027-03-27T12:00:00Z', '2027-03-28T12:00:00Z', '2027-10-30T12:00:00Z', '2027-10-31T12:00:00Z', '2027-06-30T23:30:00Z'].map(i => new Date(G.nextMidnight(new Date(i))).toISOString())
      };
    }, instants);
    await g.close();
  }
  const L = per['Europe/London'];
  instants.forEach((i, n) => check('Day rollover (Europe/London)', `${i} → ${expect[i]}`, L.keys[n] === expect[i], L.keys[n]));
  const nmWant = ['2026-12-04T00:00:00.000Z', '2027-03-28T00:00:00.000Z', '2027-03-28T23:00:00.000Z', '2027-10-30T23:00:00.000Z', '2027-11-01T00:00:00.000Z', '2027-07-01T23:00:00.000Z'];
  nmWant.forEach((w, n) => check('Day rollover (Europe/London)', `nextMidnight #${n} = ${w} (DST-aware, ±1s)`, Math.abs(new Date(L.nm[n]) - new Date(w)) <= 1000, L.nm[n]));
  for (const tz in per) {
    check('Day rollover (Europe/London)', `${tz}: same London keys, same puzzle, DK = 2026-12-03`, JSON.stringify(per[tz].keys) === JSON.stringify(L.keys) && per[tz].ids === L.ids && per[tz].dk === '2026-12-03', per[tz]);
  }
}

// Drive the actual UI: answer the current prompt with `text` (or pass), then click Next.
async function answer(page, text, { next = true } = {}) {
  if (text == null) await page.click('#pass'); else { await page.fill('#inp', text); await page.press('#inp', 'Enter'); }
  if (next) { await page.waitForSelector('#next', { timeout: 5000 }); await page.click('#next'); }
}
const validFor = (page) => page.evaluate(() => { const q = __G.S.list[__G.S.i]; const a = q.ans.slice().sort((x, y) => x.tier - y.tier)[0]; return a.name; });

async function inAppRollover() {
  // Home screen open across London midnight updates to the next Giffen number without a reload.
  const g = await H.openGame({ time: '2026-12-03T23:59:20Z', tz: 'America/New_York' });
  await g.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  const before = await g.page.textContent('#hNo');
  await g.page.clock.fastForward(45000); await g.page.waitForTimeout(100);
  const after = await g.page.textContent('#hNo'), dk = await g.page.evaluate(() => __G.DK);
  check('Day rollover: in-app', `home screen rolls from "${before}" to the next number after midnight (got "${after}")`, before !== after && dk === '2026-12-04', { before, after, dk });
  await g.close();
}

async function playDaily(page, { stepMs = 0, wrongFirst = false } = {}) {
  await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('daily'); });
  const n = await page.evaluate(() => __G.S.list.length);
  for (let i = 0; i < n; i++) {
    if (stepMs) await page.clock.fastForward(stepMs);
    if (wrongFirst && i === 0) { await page.fill('#inp', 'zzqx nonsense'); await page.press('#inp', 'Enter'); }
    await answer(page, await validFor(page));
  }
  await page.waitForSelector('#end:not([hidden])', { timeout: 5000 });
}

async function midnightStraddle() {
  // Started 23:59:00 London on 3 Dec, ~12 s per prompt: the last prompt settles at about 00:00:24 on 4 Dec.
  const g = await H.openGame({ time: '2026-12-03T23:59:00Z' });
  await playDaily(g.page, { stepMs: 12000 });
  const r = await g.page.evaluate(() => { const d = __G.store.daily['2026-12-03']; return { done: d.done, completed: d.completed, streak: __G.streaks(), share: __G.shareText() }; });
  check('Day rollover: streak', 'a Daily started before midnight and finished just after it still counts toward the streak', r.streak.current >= 1 || r.streak.days.includes('2026-12-03'), r);
  await g.close();
  const g2 = await H.openGame({ time: '2026-12-03T23:58:00Z' });
  await playDaily(g2.page);
  await g2.page.clock.setSystemTime(new Date('2026-12-04T00:05:00Z'));
  const r2 = await g2.page.evaluate(() => ({ c: __G.store.daily['2026-12-03'].completed, st: __G.streaks() }));
  check('Day rollover: streak', 'Daily settled before midnight keeps its streak when viewed after midnight', r2.c === '2026-12-03' && r2.st.current === 1, r2);
  await g2.close();
}

async function practiceShortcutTests() {
  // V5.20: a Practice button in the top card, promoted to the main button once the Daily is done.
  const g = await H.openGame({ time: '2026-12-03T10:00:00Z' });
  const { page } = g;
  const top = () => page.evaluate(() => { const b = [...document.querySelectorAll('#hBtns button')]; return { ids: b.map(x => x.id), cls: Object.fromEntries(b.map(x => [x.id, x.className])), text: document.getElementById('hPrac').textContent }; });
  await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.renderHome(); });
  const fresh = await top();
  check('Practice shortcut (V5.20)', 'before the Daily: Play stays the main button, Practice round is a link beside it', fresh.ids[0] === 'hGo' && fresh.ids[1] === 'hPrac' && fresh.cls.hGo === 'btn' && fresh.cls.hPrac === 'link' && fresh.text === 'Practice round', fresh);
  await page.click('#hPrac');
  const mode = await page.evaluate(() => ({ mode: __G.S.mode, screen: document.body.dataset.screen }));
  check('Practice shortcut (V5.20)', 'the top-card button starts a practice round', mode.mode === 'practice' && mode.screen === 'play', mode);
  await page.evaluate(() => { __G.store.daily['2026-12-03'] = { done: true, score: 100, ids: [0, 1, 2, 3, 4, 5, 6], res: [] }; __G.renderHome(); });
  const done = await top();
  check('Practice shortcut (V5.20)', 'after the Daily: practice becomes the main button and offers to resume; the Daily button stays as a link', done.ids[0] === 'hPrac' && done.cls.hPrac === 'btn' && done.cls.hGo === 'link' && done.text === 'Resume practice round', done);
  await page.evaluate(() => { delete __G.store.practice; __G.store.topics = []; __G.renderHome(); });
  await page.click('#hPrac');
  const none = await page.evaluate(() => ({ screen: document.body.dataset.screen, tab: __G.store.tab, hint: !document.getElementById('noTopics').hidden }));
  check('Practice shortcut (V5.20)', 'with no topics ticked it opens the Practice tab and shows the hint instead of doing nothing', none.screen === 'home' && none.tab === 'practice' && none.hint, none);
  check('Console', 'no page errors around the practice shortcut', !g.errors.length, g.errors);
  await g.close();
}
async function flowTests() {
  // Full Daily via the UI, refresh-resume, timeout draft, late edit, share text.
  const g = await H.openGame({ time: '2026-12-03T10:00:00Z' });
  const { page } = g;
  await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('daily'); });
  await page.route('**/check', route => route.fulfill({ json: {verdict:'wrong'}, headers: {'access-control-allow-origin':'*'} }));
  // Prompt 1: wrong guess, then reload 8s later → same prompt, rejected guess kept, clock continues
  await page.fill('#inp', 'zzqx nonsense'); await page.press('#inp', 'Enter');
  await page.waitForFunction(() => !__G.S.checking); // the (unavailable) answer check pauses the clock until it replies
  await page.clock.fastForward(8000);
  const before = await page.evaluate(() => ({ i: __G.S.i, secs: document.getElementById('pSecs').textContent }));
  await page.reload(); await page.waitForFunction(() => window.__G && __G.Q);
  await page.evaluate(() => __G.start('daily'));
  const after = await page.evaluate(() => ({ i: __G.S.i, secs: +document.getElementById('pSecs').textContent, tries: __G.S.tries.map(t => t.i) }));
  check('Daily flow', 'refresh resumes the same prompt with its timer still running and rejected guesses kept', after.i === before.i && after.secs <= 18 && after.tries.includes('zzqx nonsense'), { before, after });
  // Prompt 1: type a valid answer but do not submit; let the clock expire → the draft is evaluated
  const ans = await validFor(page);
  await page.fill('#inp', ans);
  await page.clock.fastForward(26000); await page.waitForSelector('#next');
  const r1 = await page.evaluate(() => { const r = __G.S.res[0]; return { tier: r.tier, timeout: r.timeout, pts: r.pts }; });
  check('Daily flow', 'draft typed before the deadline is auto-submitted and scores', r1.tier > 0, r1);
  await page.click('#next');
  // Prompt 2: time expires with empty box, then a late edit cannot score
  await page.clock.fastForward(26000); await page.waitForSelector('#next');
  const r2 = await page.evaluate(() => __G.S.res[1]);
  check('Daily flow', 'empty box at timeout scores 0 (timeout)', r2.tier === 0 && r2.timeout, { tier: r2.tier, timeout: r2.timeout });
  const late = await page.evaluate(() => { __G.S.revealed || 0; const before = __G.S.res.length; __G.guess('labour', false); return __G.S.res.length === before; });
  check('Daily flow', 'late guess after settlement is ignored', late, null);
  await page.click('#next');
  // Prompt 3: pass; prompt 4: multi-answer list rejected then valid; rest valid
  await answer(page, null);
  await page.fill('#inp', 'cars, petrol, bananas, tea'); await page.press('#inp', 'Enter'); await page.clock.runFor(100);
  const fb = await page.textContent('#fb');
  check('Daily flow', 'a list of guesses is turned away ("One answer at a time")', /one answer at a time/i.test(fb), fb);
  await answer(page, await validFor(page));
  for (let i = 4; i < 7; i++) await answer(page, await validFor(page));
  await page.waitForSelector('#end:not([hidden])');
  const res = await page.evaluate(() => {
    const G = __G, d = G.store.daily['2026-12-03'];
    return { score: d.score, sum: d.res.reduce((a, r) => a + r.p, 0), done: d.done, life: G.store.life, share: G.shareText(), names: G.S.res.flatMap(r => [r.input, r.ans && r.ans.name].filter(Boolean)), ev: G.S.ev && G.S.ev.name, tiers: G.S.res.map(r => r.tier), prompts: G.S.list.map(q => q.q), max: G.sessionMax(), shown: document.getElementById('eScore').textContent + document.getElementById('eMax').textContent };
  });
  check('Daily flow', 'saved score equals sum of per-prompt points and equals lifetime points', res.done && res.score === res.sum && res.life === res.score, res);
  // Share text
  const lines = res.share.split('\n'), sq = ['🟥', '⬜', '🟦', '🟩', '🟪', '🟨'];
  check('Share text', 'header "Giffen #3 · <event>"', lines[0] === `Giffen #3${res.ev ? ' · ' + res.ev : ''}`, lines[0]);
  check('Share text', 'score line "Closed at X/MAX"', lines[1] === `Closed at ${res.score}/${res.max}`, lines[1]);
  check('Share text', 'one square per prompt in tier colours', lines[2] === res.tiers.map(t => sq[t]).join(''), { line: lines[2], tiers: res.tiers });
  check('Share text', 'Giffen goods count and streak', lines[3] === `Giffen goods: ${res.tiers.filter(t => t === 5).length}/7` && /^Streak: 1$/.test(lines[4]), lines.slice(3, 5));
  check('Share text', 'ends with site link', lines[lines.length - 1] === 'giffen-game.github.io', lines[lines.length - 1]);
  const leaked = res.names.filter(n => n.length > 3 && res.share.toLowerCase().includes(n.toLowerCase()));
  check('Share text', 'no submitted answer or accepted answer name appears', !leaked.length, leaked);
  const promptLeak = res.prompts.filter(p => res.share.includes(p.replace(/^Name\s+/i, '').replace(/[.?!]\s*$/, '')));
  check('Share text', 'spoiler-free: no prompt text from today\'s set appears (brief §11 lists no challenge line)', !promptLeak.length, { challengeLine: lines[5], promptLeak });
  // Disputed square
  const disp = await page.evaluate(() => { const r = __G.S.res[2]; r.ap = true; const s = __G.shareText(); r.ap = false; return s.split('\n')[2][2 * 2] ? s.split('\n')[2] : s; });
  check('Share text', 'an appealed zero shows ⬛', [...disp][2] === '⬛', disp);
  // Reload after completion: score unchanged, results screen re-renders same numbers
  await page.reload(); await page.waitForFunction(() => window.__G && __G.Q);
  const again = await page.evaluate(() => { __G.start('daily'); return { screen: document.body.dataset.screen, shown: document.getElementById('eScore').textContent + document.getElementById('eMax').textContent, life: __G.store.life }; });
  check('Daily flow', 'reopening a finished Daily shows the saved result, no replay', again.screen === 'end' && again.life === res.life, again);
  // Archive share
  const ar = await page.evaluate(() => { __G.start('archive', '2026-12-01'); return { mode: __G.S.mode, n: __G.S.list.length, life: __G.store.life }; });
  for (let i = 0; i < ar.n; i++) await answer(page, await validFor(page));
  const ash = await page.evaluate(() => ({ s: __G.shareText(), life: __G.store.life, arch: __G.store.archive['2026-12-01'] && __G.store.archive['2026-12-01'].done }));
  check('Share text', 'archive: "(archive)" header and no streak line', /^Giffen #1 \(archive\)/.test(ash.s) && !/Streak/.test(ash.s), ash.s);
  check('Daily flow', 'archive round awards no lifetime points', ash.life === res.life && ash.arch, ash);
  check('Console', 'no page errors during a full Daily + archive', !g.errors.length, g.errors);
  await g.close();
}

async function liftTests() {
  // V5.24 day chart (was the V5.12 answer lift): Enter only skips it, trophies wait for it, Back ends it, and the next prompt gets its full clock.
  const g = await H.openGame({ time: NOON('2026-12-03') });
  const { page } = g;
  await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('practice'); });
  await page.fill('#inp', await validFor(page)); await page.press('#inp', 'Enter');
  const playing = await page.evaluate(() => !!document.querySelector('#dayFX.playing'));
  check('Answer chart', 'the full-screen day chart plays after a scoring answer', playing, null);
  const toastsWhilePlaying = await page.evaluate(() => document.querySelectorAll('.toast').length);
  check('Answer chart', 'no trophy banner covers the chart while it plays (a 3-second answer earns one)', toastsWhilePlaying === 0, toastsWhilePlaying);
  await page.keyboard.press('Enter');
  const afterEnter = await page.evaluate(() => ({ i: __G.S.i, playing: !!document.querySelector('#dayFX.playing'), toasts: document.querySelectorAll('.toast').length }));
  check('Answer chart', 'Enter skips the chart without moving to the next prompt', afterEnter.i === 0 && !afterEnter.playing, afterEnter);
  check('Answer chart', 'a held-back trophy banner appears once the chart stops', afterEnter.toasts === 1, afterEnter);
  await page.clock.runFor(4000);
  await page.click('#next');
  const lim = await page.evaluate(() => __G.S.lim);
  const secs = await page.evaluate(() => +document.getElementById('pSecs').textContent);
  check('Answer chart', 'the next prompt starts with its full clock', secs === lim, { secs, lim });
  // Leaving mid-lift ends it, so a later Enter on the home screen is not swallowed.
  await page.fill('#inp', await validFor(page)); await page.press('#inp', 'Enter');
  // The phone's Back button (no tap, so nothing else stops the lift).
  await page.evaluate(() => history.back()); await page.waitForFunction(() => document.body.dataset.screen === 'home');
  const left = await page.evaluate(() => ({ stop: !!__G.S.liftStop, playing: !!document.querySelector('#dayFX.playing') }));
  check('Answer chart', 'leaving the round with Back ends the chart', !left.stop && !left.playing, left);
  await g.close();

  // V5.24: it fills the screen, names the prompt, a tap on it only skips (never presses what's hidden underneath), and reduced motion has none
  const g2 = await H.openGame({ time: NOON('2026-12-03'), viewport: { width: 390, height: 844 } });
  await g2.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('practice'); });
  await g2.page.fill('#inp', await validFor(g2.page)); await g2.page.press('#inp', 'Enter');
  const fx = await g2.page.evaluate(() => { const e = document.getElementById('dayFX'), r = e && e.getBoundingClientRect(); return e && { w: r.width, h: r.height, hud: e.querySelector('.dfx-hud').textContent, hidden: e.getAttribute('aria-hidden') }; });
  check('Answer chart', 'the chart covers the whole phone screen, names the prompt and is hidden from screen readers', fx && fx.w === 390 && fx.h === 844 && /Prompt 1\/7/.test(fx.hud) && fx.hidden === 'true', fx);
  await g2.page.mouse.click(195, 700);
  const tapped = await g2.page.evaluate(() => { const e = document.querySelector(".dfx-in"), p = document.getElementById('pChart').getBoundingClientRect(); return { playing: !!document.querySelector('#dayFX.playing'), clip: e && e.style.clipPath, top: Math.round(p.top), i: __G.S.i, revealed: __G.S.revealed }; });
  check('Answer chart', 'a tap on the chart skips it and stays on the result', !tapped.playing && tapped.i === 0 && tapped.revealed, tapped);
  check('Answer chart', 'it shrinks back into the small chart in the prompt panel, then is removed', tapped.clip && Math.round(parseFloat(tapped.clip.slice(6))) === tapped.top, tapped);
  await g2.page.clock.runFor(500);
  check('Answer chart', 'the shrunk chart is gone afterwards', await g2.page.evaluate(() => !document.getElementById('dayFX')), null);
  await g2.page.clock.runFor(3000); await g2.page.click('#next');
  check('Answer chart', 'the next prompt eases in rather than snapping', await g2.page.evaluate(() => document.getElementById('pQ').classList.contains('enter') && getComputedStyle(document.getElementById('pQ')).animationName === 'qin'), null);
  await g2.page.emulateMedia({ reducedMotion: 'reduce' });
  await g2.page.fill('#inp', await validFor(g2.page)); await g2.page.press('#inp', 'Enter');
  const rm = await g2.page.evaluate(() => !!document.getElementById('dayFX'));
  check('Answer chart', 'no chart with reduced motion (the small chart in the prompt panel still updates)', !rm, rm);
  await g2.close();
}

async function fxTests() {
  // V5.14 street and vault: they animate only on the home screen with motion allowed, and the eggs never run in a round.
  const g = await H.openGame({ time: NOON('2026-12-03'), viewport: { width: 1280, height: 900 } });
  const { page } = g;
  const anim = p => p.evaluate(() => getComputedStyle(document.querySelector('.world')).animationName);
  await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  await page.locator('#street').scrollIntoViewIfNeeded();
  const f0 = await page.evaluate(() => __G.FX.frame); await page.clock.runFor(2000);
  const f1 = await page.evaluate(() => __G.FX.frame);
  check('Street and vault', 'the street animates on the home screen', f1 > f0, { f0, f1 });
  check('Street and vault', 'the quote boards scroll on the home screen', await anim(page) === 'quotes', await anim(page));
  const top = await page.evaluate(() => (document.getElementById('tab-practice').getBoundingClientRect().top + scrollY));
  await page.click('#eggPotato'); await page.click('#eggPhone'); await page.click('#eggPress');
  const after = await page.evaluate(() => ({ top: (document.getElementById('tab-practice').getBoundingClientRect().top + scrollY), pot: __G.FX.potato, q: __G.FX.queue, tea: __G.FX.tea, quote: document.getElementById('phoneBubble').textContent }));
  check('Street and vault', 'eggs: dearer potatoes lengthen the queue, the press adds 1p to street prices, the phone gives a quote, nothing shifts', after.top === top && after.pot === 111 && after.q === 3 && after.tea === 121 && /long run/.test(after.quote), after);
  // V5.16: dearer tea shortens its queue (and comes back down once nobody's left); the gold bars give a gold-standard note.
  await page.click('#eggTea'); await page.click('#eggGold');
  const t1 = await page.evaluate(() => ({ top: (document.getElementById('tab-practice').getBoundingClientRect().top + scrollY), tea: __G.FX.tea, q: __G.FX.teaQ, gold: document.getElementById('vaultBubble').textContent }));
  await page.click('#eggTea'); await page.click('#eggTea'); await page.click('#eggTea');
  const t2 = await page.evaluate(() => ({ tea: __G.FX.tea, q: __G.FX.teaQ }));
  check('Street and vault', 'eggs: dearer tea shortens its queue and resets once empty (keeping the press’s 1p), the gold bars give a 1931 note, nothing shifts', t1.top === top && t1.tea === 141 && t1.q === 2 && /21 September 1931/.test(t1.gold) && t2.tea === 121 && t2.q === 3, { t1, t2 });
  // In a round: nothing moves, the phone never rings and the eggs can't be reached.
  await page.evaluate(() => { __G.start('practice'); __G.FX.nextRing = 1; __G.FX.ring = 0; });
  const p0 = await page.evaluate(() => __G.FX.frame); await page.clock.runFor(3000);
  const inRound = await page.evaluate(() => ({ frames: __G.FX.frame, ring: __G.FX.ring, eggs: ['eggPotato', 'eggPhone', 'eggPress', 'eggTea', 'eggGold'].some(id => document.getElementById(id).getClientRects().length) }));
  check('Street and vault', 'nothing animates or rings during a round, and the eggs are out of reach', inRound.frames === p0 && !inRound.ring && !inRound.eggs, { p0, ...inRound });
  check('Street and vault', 'the quote boards stop during a round', await anim(page) === 'none', await anim(page));
  await g.close();
  // Reduced motion: still pictures and no ringing; the eggs still work, without flying notes.
  const r = await H.openGame({ time: NOON('2026-12-03'), viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await r.page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); __G.FX.nextRing = 1; });
  await r.page.locator('#street').scrollIntoViewIfNeeded(); await r.page.clock.runFor(3000);
  await r.page.click('#eggPress'); await r.page.click('#eggTea'); await r.page.click('#eggGold');
  const rm = await r.page.evaluate(() => ({ frames: __G.FX.frame, ring: __G.FX.ring, notes: __G.FX.notes.length, tea: __G.FX.tea, q: __G.FX.teaQ, leavers: __G.FX.leavers.length, glint: __G.FX.glint }));
  check('Street and vault', 'reduced motion: no animation, ringing, flying notes, walking-off or glint (prices and queues still change)', rm.frames === 0 && !rm.ring && !rm.notes && !rm.leavers && !rm.glint && rm.tea === 141 && rm.q === 2 && await anim(r.page) === 'none', rm);
  await r.close();
  // V5.29 Christmas: 1 Dec to 6 Jan only. The tree gives the deadweight loss of Christmas, never shifts layout, and is gone in February.
  const x = await H.openGame({ time: NOON('2026-12-15'), viewport: { width: 390, height: 900 } });
  await x.page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  await x.page.locator('#street').scrollIntoViewIfNeeded();
  const xtop = await x.page.evaluate(() => document.getElementById('tab-practice').getBoundingClientRect().top + scrollY);
  const boxes = await x.page.evaluate(() => ['eggTree', 'eggPotato', 'eggPhone'].map(id => document.getElementById(id).getBoundingClientRect()).map(r => [r.left, r.right]));
  await x.page.click('#eggTree'); await x.page.click('#eggTree');
  const xs = await x.page.evaluate(() => ({ top: document.getElementById('tab-practice').getBoundingClientRect().top + scrollY, xmas: document.body.classList.contains('xmas'), gift: document.getElementById('treeBubble').textContent, flakes: __G.FX.flakes.length }));
  const apart = boxes[0][0] >= boxes[1][1] && boxes[0][1] <= boxes[2][0];
  check('Street and vault', 'Christmas (V5.29): snow and a tree whose presents give Waldfogel’s deadweight loss of Christmas (1993); its button overlaps no other egg; nothing shifts', xs.xmas && xs.flakes > 0 && /Waldfogel/.test(xs.gift) && /1993/.test(xs.gift) && apart && xs.top === xtop, { ...xs, boxes });
  await x.close();
  const n = await H.openGame({ time: NOON('2027-02-15'), viewport: { width: 390, height: 900 } });
  const off = await n.page.evaluate(() => ({ xmas: document.body.classList.contains('xmas'), tree: !!document.getElementById('eggTree').getClientRects().length, flakes: __G.FX.flakes.length }));
  check('Street and vault', 'Christmas (V5.29): gone outside 1 Dec to 6 Jan', !off.xmas && !off.tree && !off.flakes, off);
  await n.close();
}

async function historyTests() {
  // Every committed version that served a given London day must produce the same seven prompts and event as V4.4.
  const { execSync } = require('child_process');
  const log = execSync(`git -C ${H.ROOT} log --format=%h%x09%cI`).toString().trim().split('\n').map(l => l.split('\t'));
  const versions = []; let lastBlob = null;
  for (const [sha, when] of log.reverse()) {
    let blob; try { blob = execSync(`git -C ${H.ROOT} ls-tree ${sha} -- index.html question-bank.js`).toString().trim(); } catch { continue; }
    if (blob && blob !== lastBlob) { versions.push({ sha, when }); lastBlob = blob; }
  }
  const days = ['2026-12-01', '2026-12-02', '2026-12-03'], future = dates('2026-12-04', 28);
  const cur = await H.openGame({ time: NOON('2026-12-03') });
  const getSets = (page, ks) => page.evaluate(ks => { const G = __G; return ks.map(k => { const ids = G.dailyIds(k); const raw = G.RAW || []; return { k, ids, ev: G.EVENTS[G.hash('event|' + k) % G.EVENTS.length].id, text: ids.map(i => (raw[i] && raw[i][1]) || (G.Q[i] && G.Q[i].q)) }; }); }, ks);
  const mine = await getSets(cur.page, days.concat(future));
  await cur.close();
  const lastFuture = {};
  for (let vi = 0; vi < versions.length; vi++) {
    const v = versions[vi], until = versions[vi + 1] ? versions[vi + 1].when : '9999';
    let g; try { g = await H.openGame({ rev: v.sha, time: v.when }); } catch (e) { check('Daily history across commits', `${v.sha} loads`, false, String(e)); continue; }
    const theirs = await getSets(g.page, days.concat(future)).catch(e => null);
    const ver = await g.page.evaluate(() => __G.GAME_VERSION || 'pre-4');
    await g.close();
    if (!theirs) { check('Daily history across commits', `${v.sha} exposes dailyIds`, false); continue; }
    for (const k of days) {
      const londonStart = new Date(k + 'T00:00:00Z'), londonEnd = new Date(+londonStart + 864e5);
      const live = new Date(v.when) < londonEnd && new Date(until) > londonStart;
      if (!live) continue;
      const a = theirs.find(x => x.k === k), b = mine.find(x => x.k === k);
      check('Daily history across commits', `${k}: V4.4 reproduces the set served by ${v.sha} (${ver})`, a && JSON.stringify(a.ids) === JSON.stringify(b.ids) && a.ev === b.ev && JSON.stringify(a.text) === JSON.stringify(b.text), { theirs: a, v44: b });
    }
    lastFuture[v.sha + ' ' + ver] = future.filter(k => JSON.stringify(theirs.find(x => x.k === k).ids) !== JSON.stringify(mine.find(x => x.k === k).ids)).length;
  }
  const prev = Object.entries(lastFuture).slice(-2, -1)[0];
  check('Daily history across commits', `future dailies (4–31 Dec) match the previous deployed version ${prev && prev[0]} — players on a stale cached copy see the same puzzle`, prev && prev[1] === 0, lastFuture);
}

async function migrationTests() {
  // 1) Play on the oldest committed version (2 Dec), move its save to the legacy scarcity-v1 key, then open V4.4 on 3 Dec.
  const { execSync } = require('child_process');
  const oldest = execSync(`git -C ${H.ROOT} log --reverse --format=%h -- index.html`).toString().trim().split('\n').find(sha => { try { execSync(`git -C ${H.ROOT} cat-file -e ${sha}:index.html`); return true; } catch { return false; } });
  const v41 = execSync(`git -C ${H.ROOT} log --format=%h -S"GAME_VERSION='4.1'" -- index.html`).toString().trim().split('\n').pop();
  for (const [label, rev, day, legacyKey] of [['oldest commit ' + oldest + ' via scarcity-v1', oldest, '2026-12-02', true], ['V4.1 ' + v41, v41, '2026-12-03', false]]) {
    const g = await H.openGame({ rev, time: day + 'T09:00:00Z' });
    let played;
    try {
      await playDaily(g.page, { wrongFirst: true });
      // a practice round too
      await g.page.evaluate(() => __G.start('practice'));
      const pn = await g.page.evaluate(() => __G.S.list.length);
      for (let i = 0; i < pn; i++) await answer(g.page, i % 2 ? null : await validFor(g.page));
      played = await g.page.evaluate(day => { const G = __G, s = G.store; return { raw: localStorage.getItem('giffen-v1'), life: s.life, score: s.daily[day].score, res: s.daily[day].res.map(r => ({ id: r.id, a: r.a, n: r.n, t: r.t, p: r.p })), hist: (s.history || []).length, trophies: Object.keys(s.trophies || {}), streak: typeof G.streaks === 'function' ? G.streaks().current : null }; }, day);
    } catch (e) { check('Save migration', `${label}: could drive a game in the old version`, false, String(e)); await g.close(); continue; }
    await g.close();
    const storage = legacyKey ? { 'scarcity-v1': played.raw } : { 'giffen-v1': played.raw };
    const n = await H.openGame({ time: '2026-12-03T18:00:00Z', storage });
    const now = await n.page.evaluate(day => { const G = __G, s = G.store; const d = s.daily[day]; G.showSaved(day, 'daily'); return {
      life: s.life, score: d.score, res: d.res.map(r => ({ id: r.id, a: r.a, n: r.n, t: r.t, p: r.p })), hist: s.history.length, trophies: Object.keys(s.trophies), streak: G.streaks().current,
      rev: d.revision, issues: G.recoveryIssues, migrated: G.MIGRATED, oldKeyKept: localStorage.getItem('scarcity-v1') != null, newKey: localStorage.getItem('giffen-v1') != null,
      shown: document.getElementById('eScore').textContent, unpacked: G.S.res.map(r => [r.ans && r.ans.name, r.tier, r.pts]) }; }, day);
    check('Save migration', `${label}: no repair issues reported`, !now.issues.length, now.issues);
    check('Save migration', `${label}: lifetime points preserved (${played.life})`, now.life === played.life, { before: played.life, after: now.life });
    check('Save migration', `${label}: daily score preserved (${played.score})`, now.score === played.score && +now.shown === played.score, { before: played.score, after: now.score, shown: now.shown });
    check('Save migration', `${label}: per-prompt answer slots, names, tiers and points preserved`, JSON.stringify(now.res) === JSON.stringify(played.res), { before: played.res, after: now.res });
    check('Save migration', `${label}: results re-render with the original names/tiers`, now.unpacked.reduce((a, u) => a + u[2], 0) === played.score && now.unpacked.every((u, i) => u[1] === played.res[i].t && (played.res[i].p == null || u[2] === played.res[i].p) && (!played.res[i].n || u[0] === played.res[i].n)), { saved: played.res.map(r => r.n), shown: now.unpacked });
    check('Save migration', `${label}: practice history and trophies preserved`, now.hist === played.hist && played.trophies.every(t => now.trophies.includes(t)), { before: [played.hist, played.trophies], after: [now.hist, now.trophies] });
    check('Save migration', `${label}: streak preserved`, now.streak >= (day === '2026-12-02' ? 0 : played.streak), { before: played.streak, after: now.streak, note: day === '2026-12-02' ? 'played 2 Dec, opened 3 Dec: streak continues until 3 Dec ends' : '' });
    if (legacyKey) check('Save migration', `${label}: scarcity-v1 migrated once, old key left untouched`, now.migrated && now.oldKeyKept && now.newKey, now);
    await n.close();
  }
  // 2) repairSave is idempotent on a healthy current save, and keeps good records when one is damaged.
  const g = await H.openGame({ time: '2026-12-03T10:00:00Z' });
  await playDaily(g.page);
  const r = await g.page.evaluate(() => {
    const G = __G, s = JSON.parse(JSON.stringify(G.store));
    const a = G.repairSave(JSON.parse(JSON.stringify(s)));
    const dmg = JSON.parse(JSON.stringify(s)); dmg.daily['2026-12-02'] = { ids: 'garbage' };
    const b = G.repairSave(dmg);
    const pinned = JSON.parse(JSON.stringify(s)); pinned.daily['2026-12-04'] = JSON.parse(JSON.stringify(s.daily['2026-12-03'])); pinned.daily['2026-12-04'].revision = 35;
    const c = G.repairSave(pinned);
    const sem = d => JSON.stringify(Object.fromEntries(Object.entries(d).map(([k, x]) => [k, { ids: x.ids, score: x.score, max: x.max, done: x.done, completed: x.completed, ev: x.ev, revision: x.revision, res: x.res.map(r => [r.id, r.a, r.n, r.t, r.p, r.i]) }])));
    return { idem: !a.issues.length && sem(a.data.daily) === sem(s.daily) && a.data.life === s.life && JSON.stringify(a.data.trophies) === JSON.stringify(s.trophies), issues: a.issues, dmgIssues: b.issues, kept: !!b.data.daily['2026-12-03'] && b.data.daily['2026-12-03'].score === s.daily['2026-12-03'].score && b.data.life === s.life, pinnedRev: c.data.daily['2026-12-04'].revision, valid: G.validateSave ? G.validateSave(s) : 'n/a' };
  });
  check('Save migration', 'repairSave is a no-op on a healthy V4.4 save', r.idem, r.issues);
  check('Save migration', 'a damaged record is dropped/flagged but other dailies and lifetime points survive', r.kept && r.dmgIssues.length > 0, r);
  check('Save migration', 'an explicit saved bank revision takes precedence over the date registry', r.pinnedRev === 35, r.pinnedRev);
  check('Save migration', 'validateSave accepts the current store (backup export/import)', r.valid === true, r.valid);
  // 3) A corrupted save on load: original copied to giffen-recovery-v4, game still boots.
  const bad = await H.openGame({ time: '2026-12-03T10:00:00Z', storage: { 'giffen-v1': '{"life":120,"daily":{"2026-12-02":{"ids":[1,2],"res":"x"}},"trophies":{"zzz":1}' } });
  const b2 = await bad.page.evaluate(() => ({ rec: localStorage.getItem('giffen-recovery-v4'), life: __G.store.life, issues: __G.recoveryIssues }));
  check('Save migration', 'unreadable JSON is preserved to giffen-recovery-v4 and the game boots', !!b2.rec && b2.issues.length > 0, b2);
  check('Console', 'no page errors booting with a corrupt save', !bad.errors.length, bad.errors);
  await bad.close();
  await g.close();
}


// ---------------- P0 tests ----------------
const FLIP = { reduce: 'increase', increase: 'reduce', correct: 'worsen', improve: 'worsen', cut: 'raise', lower: 'raise', boost: 'reduce', raise: 'cut' };
async function purposeSweep(page) {
  const r = await page.evaluate(FLIP => {
    const G = __G, T = __T, way = [], wrongHit = [], miss = []; let n = 0;
    for (const q of G.ACTIVE) {
      if (!q.dir) continue;
      const m = q.q.match(/^Name an? (?:[\w-]+ )?(?:policy|way)\b.*?\bto (reduce|increase|correct|improve|cut|raise|boost|lower) (.+?)\.?$/i); if (!m) continue; const flip = !/^(?:correct|improve)$/i.test(m[1]);
      const goal = m[1].toLowerCase() + ' ' + m[2], bad = FLIP[m[1].toLowerCase()] + ' ' + m[2];
      for (const a of q.ans) {
        n++;
        const v = T.verdict(a.name + ' to ' + goal, q);
        if (v.kind === 'way') way.push({ q: q.id, input: a.name + ' to ' + goal });
        else if (v.kind !== 'hit') miss.push(q.id);
        const w = flip ? T.verdict(a.name + ' to ' + bad, q) : { kind: 'skip' };
        if (w.kind === 'hit') wrongHit.push({ q: q.id, input: a.name + ' to ' + bad, countedAs: w.name });
      }
    }
    return { n, way, wrongHit, miss: miss.length };
  }, FLIP);
  check('P0-1 purpose clauses', `${r.n} correct answers + the prompt's own goal never get "wrong direction" (Contrarian)`, !r.way.length, { count: r.way.length, sample: r.way.slice(0, 12) });
  check('P0-1 purpose clauses', `${r.n} correct answers + the OPPOSITE goal never score`, !r.wrongHit.length, { count: r.wrongHit.length, sample: r.wrongHit.slice(0, 12) });
  REVIEW.push(`purpose sweep: ${r.miss} of ${r.n} "answer + to <goal>" inputs are not recognised at all (recognition gap, P1)`);
}
async function oppositeSweep(page) {
  const r = await page.evaluate(({ OPP, DIR }) => {
    const G = __G, T = __T, bad = [];
    const sub = (s, a, b) => s.replace(new RegExp('\\b' + a + '\\b', 'g'), b);
    for (const q of G.ACTIVE) {
      const allKeys = new Set(q.ans.flatMap(a => a.keys.map(k => k.n)));
      const pairs = q.dir ? OPP.concat(DIR) : OPP;
      for (const a of q.ans) for (const k of a.keys) for (const [x, y] of pairs) for (const [p, o] of [[x, y], [y, x]]) {
        if (!new RegExp('\\b' + p + '\\b').test(k.n)) continue;
        const inp = sub(k.n, p, o), ni = G.norm(inp);
        if (allKeys.has(ni) || allKeys.has(inp)) continue;
        { const pi = G.parse(ni, false), sg = JSON.stringify(pi.sig); if (a.keys.some(k2 => k2.core === pi.core && JSON.stringify(k2.sig || {}) === sg)) continue; } // a listed wording means the same
        const v = T.verdict(inp, q);
        if (v.kind === 'hit' && v.idx === a.idx) bad.push({ q: q.id, prompt: q.q, key: k.n, typed: inp, countedAs: a.name, tier: a.tier });
      }
    }
    return bad;
  }, { OPP: CASES.OPPOSITES, DIR: CASES.DIRWORDS });
  const seen = new Set();
  for (const b of r) { const id = b.q + '|' + b.typed; if (seen.has(id)) continue; seen.add(id); check('P0-2 opposites cross-accepted', `q${b.q} "${b.typed}" scores as "${b.countedAs}" (key "${b.key}")`, false, b); }
  check('P0-2 opposites cross-accepted', 'sweep: no key with an opposite word swapped in scores as the same answer', !r.length, { count: seen.size });
}
async function contrarianUI() {
  const g = await H.openGame({ time: NOON('2026-12-03') });
  const p = g.page;
  await p.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('practice'); __G.S.list[__G.S.i] = __G.Q[133]; });
  await p.fill('#inp', 'raise interest rates to reduce aggregate demand'); await p.press('#inp', 'Enter'); await p.clock.runFor(100);
  const r = await p.evaluate(() => ({ contra: !!__G.store.trophies.contra, res: __G.S.res.map(x => x.tier), fb: document.getElementById('fb').textContent }));
  check('P0-1 purpose clauses', 'typing a correct answer with its purpose scores and does not award Contrarian (UI)', !r.contra && r.res[0] > 0, r);
  await g.close();
}

// ---- V5.26: fixes from the 14 Dec 2026 product audit ----
async function auditFixes() {
  const G = 'Audit fixes (V5.26)';
  const g = await H.openGame({ time: NOON('2026-12-14') }), p = g.page;
  // The audit's 146 synthetic denials ("not language barriers"); only Q348 lists "not smoking"/"not littering" as real answers.
  const rows = require('fs').readFileSync(require('path').join(__dirname, 'audit-negation-cases.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(',')).map(r => ({ id: +r[1], input: r[3], label: r[4] }));
  const neg = await p.evaluate(rows => rows.map(x => { const q = __G.Q.find(y => y.id === x.id), m = __G.match(x.input, q); return { ...x, got: m && !m.want ? m.a.name : null }; }), rows);
  const wrong = neg.filter(x => x.got === x.label && x.id !== 348);
  check(G, 'a phrase that denies a listed answer ("not <answer>") no longer scores as that answer (146 audit cases)', rows.length === 146 && !wrong.length, wrong.slice(0, 5));
  const keep = await p.evaluate(() => [[348, 'not smoking', 'Smoking'], [174, 'not raising prices in a crisis', 'Not raising prices in a crisis'], [174, 'not raising prices during a crisis', 'Not raising prices in a crisis'], [25, 'no barriers to entry', 'Free entry and exit'], [20, 'not enough supply', 'Lack of supply'], [55, 'no price signals', 'No price signals']].map(([id, s, want]) => { const m = __G.match(s, __G.Q.find(q => q.id === id)); return [s, m && m.a.name, want]; }));
  check(G, 'legitimate negatives still score (not smoking, not raising prices, no barriers to entry, not enough supply)', keep.every(([, got, want]) => got === want), keep);
  const pos = await p.evaluate(() => { const bad = []; let n = 0; for (const q of __G.ACTIVE) for (const a of q.ans) { n++; const m = __G.match(a.name, q); if (!m || m.want || m.a.tier !== a.tier) bad.push([q.id, a.name]); } return { n, bad: bad.slice(0, 5) }; });
  check(G, 'every listed answer on an active prompt still matches its own tier (positive control)', pos.n > 8000 && !pos.bad.length, pos);
  // Practice topic buttons count the prompts that can actually be drawn.
  const chips = await p.evaluate(() => ({ sum: [...document.querySelectorAll('#chips small')].reduce((a, b) => a + +b.textContent, 0), active: __G.ACTIVE.length }));
  check(G, 'Practice topic buttons add up to the playable prompts', chips.sum === chips.active, chips);
  // Leaderboard choice sits above Play and says what is shared; the footer says top 10.
  const home = await p.evaluate(() => { const l = document.getElementById('boardOptLabel'), b = document.getElementById('hGo'); return { above: !!(l && b && (l.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)), text: l.textContent, priv: document.getElementById('privNote').textContent }; });
  check(G, 'the leaderboard choice comes before Play and says it lists your score and shares accepted answers in the top 10', home.above && /random name/.test(home.text) && /top 10/.test(home.text), home.text);
  check(G, 'the privacy note says top 10, not top three', /top 10/.test(home.priv) && !/top three/.test(home.priv), home.priv);
  // Suggested answers show what they'd pay under today's event (QE: +10).
  await p.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('practice'); __G.S.ev = __G.EVENTS.find(e => e.id === 'qe'); __G.S.list[__G.S.i] = __G.Q.find(q => q.id === 33); });
  await p.click('#pass'); await p.waitForSelector('#next');
  const better = await p.evaluate(() => document.querySelector('#reveal .better')?.textContent || '');
  const nums = (better.match(/\((\d+)\)/g) || []).map(x => +x.slice(1, -1));
  check(G, 'suggested answers show event prices (QE adds 10: 55, 80, 110), not base points', nums.length > 0 && nums.every(n => [55, 80, 110].includes(n)), better);
  await g.close();
  // An appealed answer says where it went (this device) and offers the email.
  const a = await H.openGame({ time: NOON('2026-12-14'), mutate: AI_OFF });
  await a.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('practice'); __G.S.list[__G.S.i] = __G.Q.find(q => q.id === 33); });
  await a.page.fill('#inp', 'zzqx made up'); await a.page.press('#inp', 'Enter'); await a.page.click('#pass'); await a.page.waitForSelector('#reveal [data-k]');
  await a.page.click('#reveal [data-k]');
  const ap = await a.page.evaluate(() => ({ text: document.querySelector('#reveal .rtry')?.textContent || '', mail: !!document.querySelector('#reveal .rtry a[href^="mailto:"]') }));
  check(G, 'a reported answer says "Saved on this device" and offers "Email this answer"', /Saved on this device/.test(ap.text) && !/Reported/.test(ap.text) && /Email this answer/.test(ap.text) && ap.mail, ap);
  await a.close();
}

// ---- V5.26 (second batch): trophies, Daily draft, Wrapped spoiler, teaching notes, least-seen topic, Margin call split ----
async function auditFixes2() {
  const G = 'Audit fixes (V5.26)';
  const g = await H.openGame({ time: NOON('2026-12-14'), mutate: AI_OFF }), p = g.page;
  await p.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  // Trophies: a checker match to a listed answer counts; a new, unlisted checker answer doesn't.
  const tro = await p.evaluate(() => { const out = {}; for (const kind of ['match', 'new']) {
      __G.start('daily'); const S = __G.S; __G.store.trophies = {};
      S.res = S.list.map((q, i) => { const top = q.ans.find(a => a.tier === 5), low = q.ans.find(a => a.tier === 1) || q.ans[0];
        const a = i < 3 ? (i === 0 && kind === 'new' ? { name: 'zzqx new', tier: 5, idx: -1, ai: 1 } : top) : low;
        return { q, ans: a, tier: a.tier, pts: 10, aiv: i === 0, ap: false, tries: [] }; });
      S.awardsDone = false; __G.sessionAwards(); out[kind] = !!__G.store.trophies.giffen; }
    __G.store.daily = {}; return out; });
  check(G, 'Giffen hunter counts a checker match to a listed answer, but not a new unlisted checker answer', tro.match && !tro.new, tro);
  // Teaching notes: a miss on Q25 explains one of the rarer answers it suggests, above Next.
  await p.evaluate(() => { __G.start('practice'); __G.S.ev = null; __G.S.list[__G.S.i] = __G.Q.find(q => q.id === 25); });
  await p.click('#pass'); await p.waitForSelector('#next');
  const note = await p.evaluate(() => { const n = document.querySelector('#reveal .note'), nx = document.getElementById('next'); return { text: n?.textContent || '', above: !!(n && (n.compareDocumentPosition(nx) & Node.DOCUMENT_POSITION_FOLLOWING)), better: document.querySelector('#reveal .better')?.textContent || '' }; });
  const named = (note.text.match(/note(.+?):/) || [])[1] || '';
  check(G, 'after a miss, the analyst’s note explains a suggested rarer answer and sits above Next', note.above && named && note.better.includes(named), note);
  await p.evaluate(() => { __G.store.practice = null; __G.start('practice'); __G.S.ev = null; __G.S.list[__G.S.i] = __G.Q.find(q => q.id === 25); });
  await p.fill('#inp', 'perfectly elastic demand curve'); await p.press('#inp', 'Enter'); await p.waitForSelector('#next');
  const pce = await p.evaluate(() => document.querySelector('#reveal .note')?.textContent || '');
  check(G, 'Q25 "perfectly elastic demand curve" note says the firm, not the market, faces horizontal demand', /price-taking firm/.test(pce) && /market demand curve still slopes downwards/.test(pce), pce);
  // Least-seen topic: after a Daily, one tap starts Practice in it and leaves the player's topics as they were.
  const least = await p.evaluate(() => { const S0 = __G.store.exposure; __G.store.exposure = {}; for (const q of __G.ACTIVE) if (q.topic !== 'labour') __G.store.exposure[q.id] = { n: 1, last: 1 };
    const k = __G.leastTopic(); __G.store.practice = null; const keep = JSON.stringify(__G.store.topics); const b = document.getElementById('leastGo'); b.dataset.k = k; b.click();
    const r = { k, topics: [...new Set(__G.S.list.map(q => q.topic))], kept: JSON.stringify(__G.store.topics) === keep, mode: __G.S.mode }; __G.store.exposure = S0; return r; });
  check(G, 'least-seen topic is the one with the smallest share seen, and its button starts Practice there without changing your topic choice', least.k === 'labour' && least.mode === 'practice' && least.topics.length === 1 && least.topics[0] === 'labour' && least.kept, least);
  // Margin call split: a recent miss is "missed"; always right but only common answers is "rarer".
  const mc = await p.evaluate(() => { const [a, b, c] = __G.ACTIVE; __G.store.stats = { [a.id]: { n: 3, s: 75, b: 25, recent: [25, 25, 25] }, [b.id]: { n: 2, s: 25, b: 25, recent: [25, 0] }, [c.id]: { n: 2, s: 200, b: 100, recent: [100, 100] } };
    return { a: [__G.isMissed(a), __G.isRarer(a)], b: [__G.isMissed(b), __G.isRarer(b)], c: [__G.isMissed(c), __G.isRarer(c)] }; });
  check(G, 'Margin call separates missed prompts from correct-but-common ones (and leaves rare hits out)', mc.a.join() === 'false,true' && mc.b.join() === 'true,false' && mc.c.join() === 'false,false', mc);
  // Wrapped: today's best answer is hidden until the Daily closes.
  const wr = await p.evaluate(() => { const ids = __G.dailyIds('2026-12-14'); __G.store.daily = { '2026-12-14': { done: true, score: 100, max: 700, res: [{ id: ids[0], i: 'x', a: 0, n: 'Secret today answer', t: 5, p: 100 }] } };
    const w = __G.wrappedData(), t = __G.wrappedText(w); __G.openWrapped(); const card = document.getElementById('wrappedDialog').textContent; document.getElementById('wrappedDialog').close(); return { t, card }; });
  check(G, 'Wrapped hides today’s best answer (text and card) until the Daily closes, and says "This week so far"', !/Secret today answer/.test(wr.t + wr.card) && /hidden until/i.test(wr.t) && /This week so far/.test(wr.card), wr);
  await g.close();
  // Daily draft survives a reload and is restored with the original deadline.
  const d = await H.openGame({ time: NOON('2026-12-14'), mutate: AI_OFF });
  await d.page.evaluate(() => { const i = document.getElementById('intro'); if (i?.open) i.close(); __G.start('daily'); });
  await d.page.fill('#inp', 'draft before reload'); await d.page.clock.runFor(3000);
  await d.page.reload(); await d.page.waitForFunction(() => window.__G && window.__G.Q);
  await d.page.evaluate(() => { const i = document.getElementById('intro'); if (i?.open) i.close(); __G.start('daily'); });
  const dr = await d.page.evaluate(() => ({ v: document.getElementById('inp').value, el: Date.now() - __G.S.startedAt }));
  check(G, 'a Daily reload keeps the text in the answer box and the clock keeps running from the original start', dr.v === 'draft before reload' && dr.el >= 2500, dr);
  await d.close();
}

// ---- AI answer checker (client side). The Worker is always mocked or unreachable here. ----
const AI_ON = h => h.replace(/const AI_URL='[^']*'/, "const AI_URL='https://ai.test/check'");
const AI_OFF = h => h.replace(/const AI_URL='[^']*'/, "const AI_URL=''");
async function aiGame(reply, opts = {}) {
  const g = await H.openGame({ time: NOON('2026-12-03'), mutate: AI_ON, ...opts });
  g.hits = [];
  if (reply) await g.page.route('https://ai.test/**', async route => {
    // The anonymous stats pings (/done: finished, and since V5.17 started) are not answer checks.
    if (new URL(route.request().url()).pathname === '/done') return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' });
    g.hits.push(JSON.parse(route.request().postData() || '{}'));
    const r = await reply(route, g.hits.length);
    if (r !== 'hang') await route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(r) });
  });
  await g.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  return g;
}
const st = p => p.evaluate(() => ({ fb: document.getElementById('fb').textContent, res: __G.S.res.map(r => ({ t: r.tier, aiv: r.aiv, name: r.ans && r.ans.name, ms: r.ms })), tries: __G.S.tries, troph: Object.keys(__G.store.trophies || {}), secs: document.getElementById('pSecs').textContent, checking: !!__G.S.checking }));
async function typeIn(p, t) { await p.fill('#inp', t); await p.press('#inp', 'Enter'); }
async function aiTests() {
  const G = 'AI checker: game side';
  // 1. bank.json in sync with index.html
  { const g = await H.openGame({ rev: 'WORK' }); const fresh = await require('../tools/build-bank').build(g.page);
    let disk = ''; try { disk = require('fs').readFileSync(require('../tools/build-bank').OUT, 'utf8'); } catch (e) {}
    check(G, 'bank.json matches index.html (run node tools/build-bank.js after editing the bank)', fresh === disk, { fresh: fresh.length, disk: disk.length });
    const off = await g.page.evaluate(() => __G.AI_URL);
    check(G, 'shipped index.html points the checker at the Worker /check address', off === 'https://giffen-checker.giffen-game.workers.dev/check', off);
    await g.close(); }
  // 2. Off: no request leaves the page; rejection is immediate
  { const g = await H.openGame({ time: NOON('2026-12-03'), mutate: AI_OFF }), ext = [];
    g.page.on('request', r => { if (!r.url().startsWith('http://giffen.test/')) ext.push(r.url()); });
    await g.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('daily'); });
    await typeIn(g.page, 'zzqx made up answer'); await g.page.clock.runFor(100); const s = await st(g.page);
    check(G, 'checker off: unrecognised answer says "Not on the list" at once and makes no network request', s.fb === 'Not on the list' && !ext.length, { s, ext }); await g.close(); }
  // 3. Worker unreachable (harness answers 404).
  { const g = await aiGame(null); await g.page.evaluate(() => __G.start('daily'));
    await typeIn(g.page, 'zzqx made up answer'); await g.page.waitForFunction(() => !__G.S.checking); await g.page.clock.runFor(100); const s = await st(g.page);
    check(G, 'Worker unreachable: neutral feedback, no rejection or score', /checker unavailable/i.test(s.fb) && !s.tries.length && !s.res.length, s); await g.close(); }
  // 4. Timeout: "AI is checking…", clock paused, then a retryable timeout after 3 s
  { const g = await aiGame(() => 'hang'); await g.page.evaluate(() => __G.start('daily'));
    const before = (await st(g.page)).secs;
    await typeIn(g.page, 'zzqx slow answer'); await g.page.clock.runFor(50); const mid = await st(g.page);
    await g.page.clock.runFor(2500); const mid2 = await st(g.page);
    await g.page.clock.runFor(700); await g.page.waitForFunction(() => !__G.S.checking); await g.page.clock.runFor(100); const after = await st(g.page);
    check(G, 'timeout: shows "AI is checking…" and holds the clock while waiting', mid.fb === 'AI is checking…' && mid.checking && mid2.secs === mid.secs, { before, mid, mid2 });
    check(G, 'timeout: no rejected guess, round stays open', /checker timed out/i.test(after.fb) && !after.res.length && !after.tries.length, after);
    await g.close(); }
  // 5. match: scored at the listed answer's tier; HFT for a fast checker match (V5.26); check time excluded from ms
  { let k = -1; const g = await aiGame(async () => { await new Promise(r => setTimeout(r, 1200)); return { verdict: 'match', id: k }; });
    k = await g.page.evaluate(() => { __G.start('daily'); const q = __G.S.list[0]; return q.ans.reduce((b, a, i) => a.tier > q.ans[b].tier ? i : b, 0); });
    const want = await g.page.evaluate(k => __G.S.list[0].ans[k], k);
    await typeIn(g.page, 'zzqx reworded answer'); await g.page.waitForFunction(() => __G.S.res.length === 1, null, { timeout: 4000 }); const s = await st(g.page);
    check(G, 'match: scores the listed answer at its tier', s.res[0].t === want.tier && s.res[0].name === want.name && s.res[0].aiv, { s, want });
    // V5.26 (audit, Noah's request): a checker match to a listed answer counts like a local match (was: no trophy from any AI verdict).
    check(G, 'match: a fast checker match to a listed answer earns High-Frequency Trader like a local match', s.troph.includes('hft'), s.troph);
    check(G, 'match: check time is left out of the recorded response time', s.res[0].ms < 1000, s.res[0].ms);
    check(G, 'request carries only rev, prompt id, list hash, the mode (V5.42), the answer and (if it changed) its spelling correction', Object.keys(g.hits[0]).every(k => ['a', 'c', 'h', 'id', 'm', 'rev'].includes(k)) && ['a', 'h', 'id', 'm', 'rev'].every(k => k in g.hits[0]), g.hits[0]);
    await g.close(); }
  // 6. new: lowest tier, saved, survives a reload and save validation
  { const g = await aiGame(() => ({ verdict: 'new', id: null }));
    await g.page.evaluate(() => __G.start('daily'));
    await typeIn(g.page, 'zzqx brand new idea'); await g.page.waitForFunction(() => __G.S.res.length === 1); const s = await st(g.page);
    check(G, 'new: an unlisted checker answer earns no prompt trophy (High-Frequency Trader)', !s.troph.includes('hft'), s.troph);
    check(G, 'new: scores at the lowest tier under the player\'s own words', s.res[0].t === 1 && s.res[0].name === 'zzqx brand new idea', s);
    await g.page.reload(); await g.page.waitForFunction(() => window.__G && window.__G.Q);
    const r = await g.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('daily'); return { res: __G.S.res.map(x => ({ t: x.tier, n: x.ans && x.ans.name, aiv: x.aiv })), issues: __G.recoveryIssues, valid: __G.validateSave(JSON.parse(localStorage.getItem('giffen-v1'))), rep: __G.repairSave(JSON.parse(localStorage.getItem('giffen-v1'))) }; });
    const rr = r.rep && (r.rep.store || r.rep).daily && (r.rep.store || r.rep).daily['2026-12-03'];
    check(G, 'new: survives reload, passes save validation and repair', r.res[0] && r.res[0].t === 1 && r.res[0].n === 'zzqx brand new idea' && r.res[0].aiv && r.valid !== false && (!r.issues || !r.issues.length), { r: { ...r, rep: undefined }, rr: rr && rr.res && rr.res[0] });
    await g.close(); }
  // 6b (V4.9). "new" pays Luxury (45): Practice at once, dated rounds from AI_LUX_FROM (5 Dec 2026); saved results keep their tier; no trophy.
  { const newAt = async (time, mode, q) => { const g = await aiGame(() => ({ verdict: 'new', id: null }), { time });
      const t0 = await g.page.evaluate(([mode, q]) => { __G.start(mode); if (q != null) __G.S.list[__G.S.i] = __G.Q[q]; return Object.keys(__G.store.trophies || {}); }, [mode, q]);
      await typeIn(g.page, 'zzqx brand new idea'); await g.page.waitForFunction(() => __G.S.res.length === 1); const s = await st(g.page); await g.close(); return { s, t0 }; };
    const lux = await g0(); async function g0() { return newAt(NOON('2026-12-05'), 'daily'); }
    check(G, 'new (V4.9): from 5 Dec 2026 the Daily scores it at Luxury (tier 3, 45 points before events) under the player\'s words', lux.s.res[0].t === 3 && lux.s.res[0].aiv && lux.s.res[0].name === 'zzqx brand new idea', lux.s);
    check(G, 'new (V4.9): no trophy from a Luxury-tier AI answer', JSON.stringify(lux.s.troph) === JSON.stringify(lux.t0), { before: lux.t0, after: lux.s.troph });
    const d4 = await newAt(NOON('2026-12-04'), 'daily'), p4 = await newAt(NOON('2026-12-04'), 'practice');
    check(G, 'new (V4.9): the 4 Dec Daily (released mid-day) keeps the old rule (tier 1); Practice switches at once (tier 3)', d4.s.res[0].t === 1 && p4.s.res[0].t === 3, { daily: d4.s.res[0], practice: p4.s.res[0] });
    // A Luxury-tier AI answer survives reload, validation and repair; a 3 Dec tier-1 AI answer is never re-scored.
    const g = await aiGame(() => ({ verdict: 'new', id: null }), { time: NOON('2026-12-05') });
    await g.page.evaluate(() => __G.start('daily')); await typeIn(g.page, 'zzqx brand new idea'); await g.page.waitForFunction(() => __G.S.res.length === 1);
    await g.page.reload(); await g.page.waitForFunction(() => window.__G && window.__G.Q);
    const r = await g.page.evaluate(() => { const o = JSON.parse(localStorage.getItem('giffen-v1')), rep = __G.repairSave(JSON.parse(localStorage.getItem('giffen-v1'))); return { valid: __G.validateSave(o), issues: rep.issues || [], x: o.daily['2026-12-05'].res[0] }; });
    check(G, 'new (V4.9): a Luxury-tier AI answer passes save validation and repair after reload', r.valid !== false && !r.issues.length && r.x.t === 3 && r.x.ai, r);
    await g.close();
    const old = await aiGame(() => ({ verdict: 'new', id: null }), { time: NOON('2026-12-03') });
    await old.page.evaluate(() => __G.start('daily')); await typeIn(old.page, 'zzqx brand new idea'); await old.page.waitForFunction(() => __G.S.res.length === 1);
    const saved = await old.page.evaluate(() => localStorage.getItem('giffen-v1')); await old.close();
    const later = await aiGame(null, { time: NOON('2026-12-06'), storage: { 'giffen-v1': saved } });
    const kept = await later.page.evaluate(() => ({ t: __G.store.daily['2026-12-03'].res[0].t, life: __G.store.life }));
    check(G, 'new (V4.9): a 3 Dec AI answer saved at tier 1 is still tier 1 (and the same points) after the switch', kept.t === 1 && kept.life === JSON.parse(saved).life, kept);
    await later.close(); }
  // 6c (V4.9). Typos: local correction first, then the corrected text is sent with the original.
  { const g = await aiGame(() => ({ verdict: 'wrong', id: null }), { time: NOON('2026-12-04') });
    const fx = await g.page.evaluate(() => [__G.aiFix('securoty'), __G.aiFix('Securoty risk'), __G.aiFix('zzqx')]);
    check(G, 'typo (V4.9): "securoty" is corrected to "security" before any AI call; unknown nonsense is left alone', fx[0] === 'security' && fx[1] === 'security risk' && fx[2] === 'zzqx', fx);
    await g.page.evaluate(() => { __G.start('practice'); __G.S.list[__G.S.i] = __G.Q[325]; });
    await typeIn(g.page, 'securoty'); await g.page.waitForFunction(() => document.getElementById('fb').textContent === 'Incorrect answer');
    check(G, 'typo (V4.9): the checker gets the corrected text with the original ({a:"securoty", c:"security"})', g.hits.length === 1 && g.hits[0].a === 'securoty' && g.hits[0].c === 'security', g.hits);
    // A typo of a listed answer that the corrected text matches scores locally, with no AI call.
    const loc = await g.page.evaluate(() => __G.match('innvation', __G.Q[0]) ? null : { typo: 'innvation', name: 'Innovation', q: 0 }); // a typo the local matcher alone misses
    if (loc) { await g.page.evaluate(() => { __G.start('practice'); __G.S.list[__G.S.i] = __G.Q[0]; }); const n0 = g.hits.length; await typeIn(g.page, loc.typo); await g.page.waitForFunction(() => __G.S.res.length === 1);
      const s = await st(g.page); check(G, `typo (V4.9): "${loc.typo}" is corrected and scored locally as ${loc.name}, with no AI call`, g.hits.length === n0 && s.res[0].name === loc.name && !s.res[0].aiv, { s, hits: g.hits.length - n0 }); }
    else check(G, 'typo (V4.9): "innvation" is still missed by the local matcher alone (test premise)', false, null);
    await g.close(); }
  // 6d (V4.9). Ruled-out answers never reach the checker, and bank.json tells the Worker.
  { const g = await aiGame(() => ({ verdict: 'new', id: null }), { time: NOON('2026-12-04') });
    await g.page.evaluate(() => { __G.start('daily'); __G.S.list[__G.S.i] = __G.bankFor(5)[224]; });
    await typeIn(g.page, 'Playgrounds'); await g.page.waitForFunction(() => document.getElementById('fb').textContent === 'Not on the list');
    const s = await st(g.page), bank = JSON.parse(require('fs').readFileSync(require('../tools/build-bank').OUT, 'utf8'));
    check(G, '"playgrounds" on the common-access prompts (224, 98): no AI call, "Not on the list", no score', g.hits.length === 0 && !s.res.length, { hits: g.hits, s });
    for (const [id, a] of CASES.AI_BLOCKED.slice(2)) { const n0 = g.hits.length;
      await g.page.evaluate(id => { __G.start('practice'); __G.S.list[__G.S.i] = __G.Q[id]; __G.S.tries = []; }, id); // a fresh prompt: Practice resumes the last round's tries, and "brain drain" is ruled out on both 84 and 190
      await typeIn(g.page, a); await g.page.waitForFunction(() => document.getElementById('fb').textContent === 'Not on the list');
      const s2 = await st(g.page); check(G, `V5.3+: "${a}" on ${id} is ruled out: no AI call, no score`, g.hits.length === n0 && !s2.res.length, { hits: g.hits.slice(n0), s2 });
      check(G, `V5.3+: bank.json lists "${a}" as ruled out on ${id} in every revision`, ['35', '4', '5', '6'].every(r => ((bank.revs[r].find(e => e.id === id) || {}).no || []).includes(a)), null); }
    // V5.40: held and wrong-way wordings, plus variants only the pattern catches. The stub checker would accept them, so a call would score.
    for (const [id, a, listed = true] of [...CASES.AI_BLOCKED540, [116, 'substantial exit costs', false], [198, 'gaining investor confidence', false], [215, 'contraction of the service sector', false], [378, 'more incentive to work', false], [161, 'investing in gold', false], [395, 'streamlined customs procedures', false]]) { const n0 = g.hits.length;
      await g.page.evaluate(id => { __G.start('practice'); __G.S.list[__G.S.i] = __G.Q[id]; __G.S.tries = []; }, id);
      await typeIn(g.page, a); await g.page.waitForFunction(() => document.getElementById('fb').textContent === 'Not on the list');
      const s2 = await st(g.page), no = r => (bank.revs[r].find(e => e.id === id) || {}).no || [];
      check(G, `V5.40: "${a}" on ${id}: no AI call, no score${listed ? ', and ruled out in bank.json for revision 6 only' : ''}`, g.hits.length === n0 && !s2.res.length && (!listed || (no('6').includes(a) && !no('5').includes(a))), { hits: g.hits.slice(n0), s2 }); }
    check(G, 'bank.json lists "playgrounds" as ruled out on 224 (every revision) and 98, for the Worker', ['35', '4', '5', '6'].every(r => (bank.revs[r].find(e => e.id === 224) || {}).no) && (bank.revs['6'].find(e => e.id === 98) || {}).no, null);
    await g.close(); }
  // 6e (V5.0). Text left in the box at 0 is a final guess: local list, autocorrect, then the checker with the clock stopped.
  // Practice at once; dated rounds from FINAL_FROM (5 Dec 2026). Response time = the full limit; "Out of time" only if empty or wrong.
  { const fin = async ({ time = NOON('2026-12-04'), mode = 'practice', q = null, text, reply = () => ({ verdict: 'wrong', id: null }) }) => {
      const g = await aiGame(reply, { time });
      await g.page.evaluate(([mode, q]) => { __G.start(mode); if (q != null) __G.S.list[__G.S.i] = __G.Q[q]; }, [mode, q]);
      if (text) { await g.page.fill('#inp', text); }
      await g.page.clock.fastForward(26000); await g.page.waitForSelector('#next', { timeout: 6000 });
      const r = await g.page.evaluate(() => { const r = __G.S.res[0]; return { t: r.tier, to: r.timeout, ms: r.ms, aiv: r.aiv, name: r.ans && r.ans.name, tries: r.tries.map(x => x.i), title: document.getElementById('reveal').textContent.slice(0, 200), rows: document.querySelector('#reveal .rtry')?.textContent || '' }; });
      const saved = await g.page.evaluate(() => localStorage.getItem('giffen-v1'));
      await g.close(); return { r, hits: g.hits, saved }; };
    const m = await fin({ text: 'zzqx reworded', reply: () => ({ verdict: 'match', id: 0 }) });
    check(G, 'final guess (V5.0): unlisted text in the box at 0 goes to the checker once and scores its match, not "Out of time"', m.hits.length === 1 && m.hits[0].a === 'zzqx reworded' && m.r.t > 0 && !m.r.to && !/out of time/i.test(m.r.title), m);
    check(G, 'final guess (V5.0): its response time is the full time limit (25 s)', m.r.ms === 25000, m.r.ms);
    const ty = await fin({ q: 0, text: 'innvation' });
    check(G, 'final guess (V5.0): a typo of a listed answer left in the box is autocorrected and scored locally, no AI call', ty.hits.length === 0 && ty.r.name === 'Innovation' && !ty.r.to && ty.r.ms === 25000, ty);
    const w = await fin({ text: 'zzqx nonsense' });
    check(G, 'final guess (V5.0): a wrong final guess is one check, kept as a rejected guess, then "Out of time" with 0', w.hits.length === 1 && w.r.t === 0 && w.r.to && w.r.tries.includes('zzqx nonsense'), w);
    const failed = await fin({text:'zzqx final', reply:() => ({verdict:'unavailable'})});
    // V5.26 (audit): the unchecked final answer is kept as a 0-point rejected row, so it can still be reported (was: no row).
    const capped = await fin({ text: 'zzqx final', reply: () => ({ verdict: 'unavailable', error: 'limit' }) }), kr = JSON.parse(capped.saved).practice;
    const re = await aiGame(null, { storage: { 'giffen-v1': capped.saved } }), kept42 = await re.page.evaluate(() => __G.store.practice?.res?.[0]?.checkFailure); await re.close();
    check(G, 'V5.42: a refused final answer in Practice says the check limit was reached, is kept as "not checked in time", and the reason survives a reload', /check limit reached/i.test(capped.r.title) && !/incorrect/i.test(capped.r.title + capped.r.rows) && /not checked in time/.test(capped.r.rows) && kept42 === 'limit', { r: capped.r, kept42, kr });
    check(G, 'unverified final answer explains the outage and timeout, and keeps the answer as a reportable row with 0 points', failed.r.to && failed.r.t === 0 && failed.r.tries.length === 1 && failed.r.tries[0] === 'zzqx final' && /checker unavailable/i.test(failed.r.title) && /not checked in time/.test(failed.r.rows), failed.r);
    const e = await fin({});
    check(G, 'final guess (V5.0): an empty box is "Out of time" with no check', e.hits.length === 0 && e.r.t === 0 && e.r.to, e);
    const n5 = await fin({ time: NOON('2026-12-05'), mode: 'daily', text: 'zzqx brand new idea', reply: () => ({ verdict: 'new', id: null }) });
    check(G, 'final guess (V5.0): from 5 Dec 2026 the Daily uses it too (AI "new" scores Luxury, full-limit time)', n5.hits.length === 1 && n5.r.t === 3 && n5.r.ms === 25000 && !n5.r.to, n5);
    const d4 = await fin({ mode: 'daily', text: 'zzqx brand new idea', reply: () => ({ verdict: 'new', id: null }) });
    check(G, 'final guess (V5.0): the 4 Dec Daily (released mid-day) keeps the old rule: unlisted text at 0 is "Out of time", no check', d4.hits.length === 0 && d4.r.t === 0 && d4.r.to, d4);
    const later = await aiGame(null, { time: NOON('2026-12-06'), storage: { 'giffen-v1': d4.saved } });
    const kept = await later.page.evaluate(() => { const x = __G.store.daily['2026-12-04'].res[0]; return { t: x.t, to: x.to, life: __G.store.life }; });
    check(G, 'final guess (V5.0): that 4 Dec result is not re-scored after the switch', kept.t === 0 && kept.to && kept.life === JSON.parse(d4.saved).life, kept);
    await later.close(); }
  // 7. wrong_direction: message, never Contrarian
  { const g = await aiGame(() => ({ verdict: 'wrong_direction', id: 0 }));
    await g.page.evaluate(() => __G.start('daily'));
    await typeIn(g.page, 'zzqx backwards answer'); await g.page.waitForFunction(() => !__G.S.checking && __G.S.tries.length === 1); await g.page.clock.runFor(100); const s = await st(g.page);
    check(G, 'wrong_direction: "Right idea, wrong direction", no Contrarian trophy, prompt stays open', s.fb === 'Right idea, wrong direction' && !s.troph.includes('contra') && !s.res.length && s.tries[0].aw, s);
    await g.close(); }
  // 8. wrong, off, bad replies, and the per-prompt cap
  for (const [label, reply] of [['wrong', { verdict: 'wrong', id: null }], ['kill switch (off)', { verdict: 'off' }], ['unavailable', { verdict: 'unavailable' }], ['id not on this prompt', { verdict: 'match', id: 999 }], ['unknown verdict', { verdict: 'correct', id: 0 }]]) {
    const g = await aiGame(() => reply); await g.page.evaluate(() => __G.start('daily'));
    await typeIn(g.page, 'zzqx answer');
    const expected = label === 'wrong' ? 'Incorrect answer' : 'Answer checker unavailable.';
    await g.page.waitForFunction(prefix => document.getElementById('fb').textContent.startsWith(prefix), expected);
    const s = await st(g.page);
    check(G, label + ': only a wrong verdict records a rejection', s.tries.length === Number(label === 'wrong') && !s.res.length, s);
    await g.close(); }
  // 8b. A rate-limited (429) or unreachable checker says so, keeps the check allowance and records no rejection.
  for (const [label, act, expected] of [['rate limited (429)', r => r.fulfill({ status: 429, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"verdict":"unavailable"}' }), 'Too many checks on this network.'], ['network blocked', r => r.abort('blockedbyclient'), 'Can’t reach the answer checker.']]) {
    const g = await aiGame(async route => { await act(route); return 'hang'; }); await g.page.evaluate(() => __G.start('daily'));
    await typeIn(g.page, 'zzqx answer');
    await g.page.waitForFunction(prefix => document.getElementById('fb').textContent.startsWith(prefix), expected);
    const s = await st(g.page);
    check(G, label + ': own message, no rejection, allowance kept', !s.tries.length && !s.res.length, s);
    await g.close(); }
  // 8c. V5.42: every check says which mode it is; a refused Practice or Margin Call check shows the check-limit message and costs nothing.
  { const g = await aiGame(() => ({ verdict: 'unavailable', error: 'limit' }));
    for (const m of ['daily', 'practice', 'weak']) {
      await g.page.evaluate(m => { if (m === 'weak') { __G.start('practice'); __G.S.mode = 'weak'; } else __G.start(m); }, m);
      const n = g.hits.length; await typeIn(g.page, 'zzqx refused ' + m);
      await g.page.waitForFunction(() => document.getElementById('fb').textContent.startsWith('Check limit reached')); const s = await st(g.page);
      check(G, `V5.42 ${m}: the check carries its mode; when refused, "Check limit reached", never "Incorrect", with no rejection, result or check used`, g.hits.length === n + 1 && g.hits[n].m === m && !/incorrect|not on the list/i.test(s.fb) && !s.tries.length && !s.res.length, { s, hit: g.hits[n] }); }
    await g.close(); }
  { const g = await aiGame((_, n) => n === 1 ? { verdict:'timeout' } : { verdict:'wrong' });
    await g.page.evaluate(() => __G.start('daily'));
    await typeIn(g.page, 'zzqx try zero');
    await g.page.waitForFunction(() => document.getElementById('fb').textContent.includes('timed out'));
    for (const [i,word] of ['zero','one','two'].entries()) {
      await typeIn(g.page, 'zzqx try ' + word);
      await g.page.waitForFunction(n => __G.S.tries.length === n, i + 1);
    }
    await typeIn(g.page, 'zzqx try three');
    await g.page.waitForFunction(() => document.getElementById('fb').textContent.includes('limit reached'));
    const s = await st(g.page);
    check(G, 'timeout allows same-answer retry and three completed checks before the cap', g.hits.length === 4 && s.tries.length === 3 && !s.res.length, s);
    const listed = await validFor(g.page);
    await typeIn(g.page, listed);
    await g.page.waitForFunction(() => __G.S.res.length === 1);
    check(G, 'a listed answer still scores at the check limit', (await st(g.page)).res[0].t > 0 && g.hits.length === 4);
    await g.close(); }
}
async function scheduleVsDeployed() {
  const days = dates('2026-12-01', 800);
  const get = async rev => { const g = await H.openGame({ rev, time: NOON('2026-12-03') }); const r = await g.page.evaluate(days => days.map(k => [__G.dailyIds(k).join(','), __G.EVENTS[__G.hash('event|' + k) % __G.EVENTS.length].id, __G.bankVersionFor(k)].join('|')), days); await g.close(); return r; };
  const a = await get('4a8de0e'), b = await get(undefined);
  const diff = days.filter((k, i) => k < ROT && a[i] !== b[i]), n = days.filter(k => k < ROT).length;
  check('P0-3 schedule frozen', `same Daily (prompts, order, event, bank revision) as deployed 4a8de0e for all ${n} days 2026-12-01 → 2026-12-31 (the new rotation starts 1 Jan 2027)`, !diff.length, { count: diff.length, first: diff.slice(0, 5) });
}
const MUT = html => {
  // 1) a new prompt in a back-dated batch, appended after the last batch (ids stay stable)
  html = html.replace('const RAW=BATCHES.flatMap(b=>', 'BATCHES.push({added:\'2026-12-02\',rows:[["basics","Name a test prompt.","Alpha","Beta","Gamma","Delta","Epsilon",0,0]]});\nconst RAW=BATCHES.flatMap(b=>');
  // 2) an edited answer
  html = html.replace('"Technology|technological progress', '"Tech|technological progress');
  // 3) a retired prompt that is scheduled in the past and the future
  html = html.replace('const RETIRED=new Set([', 'const RETIRED=new Set([12,127,');
  return html;
};
async function scheduleMutation() {
  const days = dates('2026-12-01', 500);
  const ids = async mutate => { const g = await H.openGame({ time: NOON('2026-12-03'), mutate }); const r = await g.page.evaluate(days => ({ ids: days.map(k => __G.dailyIds(k).join(',')), newId: __G.Q.length - 1, epoch: typeof __G.epochFrom === 'function' ? __G.epochFrom('2027-03-01') : null }), days); await g.close(); return r; };
  const base = await ids(), mut = await ids(MUT);
  const changed = days.filter((k, i) => base.ids[i] !== mut.ids[i]);
  check('P0-3 schedule frozen', 'adding a prompt, editing an answer and retiring prompts changes no scheduled date (no new epoch)', !changed.length, { count: changed.length, first: changed.slice(0, 5) });
  if (!mut.epoch) { check('P0-3 schedule frozen', 'a new epoch with an explicit future start date applies the edits only from that date', false, 'no epochFrom()'); return; }
  const withEpoch = html => MUT(html).replace('/*NEXT-EPOCH*/', ',' + mut.epoch + '/*NEXT-EPOCH*/');
  const e = await ids(withEpoch);
  const before = days.filter(k => k < '2027-03-01'), after = days.filter(k => k >= '2027-03-01');
  const chBefore = before.filter(k => e.ids[days.indexOf(k)] !== base.ids[days.indexOf(k)]);
  const usesRetired = after.filter(k => e.ids[days.indexOf(k)].split(',').some(i => i === '12' || i === '127'));
  const newSeen = after.some(k => e.ids[days.indexOf(k)].split(',').includes(String(e.newId)));
  check('P0-3 schedule frozen', 'new epoch from 2027-03-01: every earlier date unchanged', !chBefore.length, { count: chBefore.length, first: chBefore.slice(0, 5) });
  check('P0-3 schedule frozen', 'new epoch: retired prompts never appear from its start, and the new prompt does', !usesRetired.length && newSeen, { usesRetired: usesRetired.slice(0, 3), newSeen });
}
async function streakMonotonic() {
  const days = dates('2026-12-01', 20);
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const ledgers = Array.from({ length: 300 }, () => Object.fromEntries(days.filter(() => rnd() < 0.85).map(k => { const c = [undefined, k, k, k, '+1', '+2'][Math.floor(rnd() * 6)]; return [k, { done: rnd() < 0.95, completed: c && c[0] === '+' ? c : c }]; })));
  const run = async rev => { const g = await H.openGame({ rev, time: '2026-12-20T20:00:00Z' }); const r = await g.page.evaluate(ls => ls.map(l => { const d = {}; for (const [k, x] of Object.entries(l)) d[k] = { ...x, completed: x.completed && x.completed[0] === '+' ? __G.shiftKey(k, +x.completed[1]) : x.completed, ids: [1], res: [] }; __G.store.daily = d; const s = __G.streaks(); return [s.current, s.best]; }), ledgers); await g.close(); return r; };
  const old = await run('4a8de0e'), now = await run(undefined);
  const down = old.map((o, i) => [o, now[i]]).filter(([o, n]) => n[0] < o[0] || n[1] < o[1]);
  const up = old.filter((o, i) => now[i][0] > o[0] || now[i][1] > o[1]).length;
  check('P0-4 streak across midnight', `300 random ledgers: no current or best streak is lower than under 4a8de0e (${up} higher)`, !down.length, { count: down.length, sample: down.slice(0, 3) });
}

// ---------- P1 batch (V4.8) ----------
const V47 = '7fbf471', ROT = '2027-01-01'; // V4.7 = the live build before this batch; ROT = first date of the new rotation and bank revision 6
const FIRST3 = ['basics', 'markets', 'macro'];
async function p1BankTests(page) {
  await matcherTests(page, 'P1 answers (bank revision 6)', false, CASES.P1);
  const r = await page.evaluate(list => list.map(([id, input]) => { const v6 = __T.verdict(input, __G.bankFor(6)[id]), v5 = __T.verdict(input, __G.bankFor(5)[id]); return { id, input, t6: v6.tier, t5: v5.tier }; }), CASES.P1_SAME_TIER);
  for (const x of r) check('P1 answers (bank revision 6)', `q${x.id} "${x.input}" keeps its revision-5 tier (${x.t5})`, x.t5 && x.t6 === x.t5, x);
  const changes = await page.evaluate(list => list.map(([id, input, oldTier, newTier]) => ({
    id, input, oldTier, newTier, t5: __T.verdict(input, __G.bankFor(5)[id]).tier, t6: __T.verdict(input, __G.bankFor(6)[id]).tier
  })), CASES.P1_RETIERED);
  for (const x of changes) check('P1 answers (bank revision 6)', `q${x.id} "${x.input}" changes only in revision 6`, x.t5 === x.oldTier && x.t6 === x.newTier, x);
  const rt = await page.evaluate(list => list.map(([id, name, t]) => { const a6 = __G.match(name,__G.bankFor(6)[id])?.a, a5 = __G.bankFor(5)[id].ans.find(a => a.name === name), v = __T.verdict(name, __G.bankFor(6)[id]); return { id, name, t, t6: a6 && a6.tier, t5: a5 && a5.tier, typed: v.tier }; }).filter(x => x.t6 !== x.t || x.t5 !== 1 || x.typed !== x.t), CASES.P1_TIERS);
  check('P1 answers (bank revision 6)', `${CASES.P1_TIERS.length} re-rated long-named answers: new tier in revision 6, typing the name scores it, still 10 points in revision 5`, !rt.length, rt.slice(0, 5));
  const rv = await page.evaluate(() => ({ rev: __G.BANK_REV, v: [['2026-12-31', __G.bankVersionFor('2026-12-31')], ['2027-01-01', __G.bankVersionFor('2027-01-01')]] }));
  check('P1 bank revisions frozen', 'bank revision 6 is current for Practice and starts in the Daily on 1 Jan 2027 (31 Dec stays on 5)', rv.rev === 6 && rv.v[0][1] === 5 && rv.v[1][1] === 6, rv);
}
// Revisions 35, 4 and 5 (every Daily up to 31 Dec 2026, and every saved result) must be byte-for-byte what V4.7 has, and judge answers the same way.
// V5.10 freeze exception: displayed wording only, for these 26 prompts in rev 5 (answers, tiers, keys and slots stay frozen).
const REWORDED = [228,246,254,256,264,266,275,289,297,309,319,323,330,336,344,345,349,351,353,360,362,368,372,391,398,435];
async function p1FrozenRevs() {
  const probe = CASES.concat(CASES.P1, CASES.P0_1, CASES.P0_2).map(c => [c[0], c[1]]);
  const dump = async rev => { const g = await H.openGame({ rev, time: NOON('2026-12-03') }); await g.page.evaluate(PAGE_HELPERS);
    const r = await g.page.evaluate(([probe, REWORDED]) => { const G = __G, out = {}; for (const rv of [35, 4, 5]) { const B = G.bankFor(rv); let h = 0, s = '';
        for (const q of B) { s = q.id + '|' + (rv === 5 && REWORDED.includes(q.id) ? '(V5.10 wording exception)' : q.q) + '|' + q.ans.map(a => a.name + '~' + a.tier + '~' + a.idx + '~' + a.keys.map(k => k.n).join(',')).join(';') + '|' + [...q.legacy].map(a => a.name + '~' + a.tier + '~' + a.idx).join(';'); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; }
        out[rv] = { h, verdicts: probe.map(([id, t]) => JSON.stringify(__T.verdict(t, B[id]))) }; } return out; }, [probe, REWORDED]);
    await g.close(); return r; };
  const a = await dump(V47), b = await dump(undefined);
  for (const rv of [35, 4, 5]) {
    check('P1 bank revisions frozen', `revision ${rv}: every prompt, answer name, tier, slot and key identical to V4.7`, a[rv].h === b[rv].h, { v47: a[rv].h, now: b[rv].h });
    // Historical data stays frozen, but the audited deflation alias must no longer award falling-inflation points.
    const deflation = probe.findIndex(([id, text]) => id === 130 && text === 'deflation');
    check('P1 bank revisions frozen', `revision ${rv}: deflation cannot claim the falling-inflation award`, JSON.parse(b[rv].verdicts[deflation]).kind === 'miss', b[rv].verdicts[deflation]);
    const diff = probe.filter((p, i) => i !== deflation && a[rv].verdicts[i] !== b[rv].verdicts[i]);
    check('P1 bank revisions frozen', `revision ${rv}: ${probe.length-1} unaffected probe answers judged exactly as V4.7 judged them`, !diff.length, { count: diff.length, sample: diff.slice(0, 5) });
  }
}
async function p1RotationTests(page) {
  const days = dates('2026-12-01', 800);
  const r = await page.evaluate(([days, ROT, FIRST3]) => {
    const G = __G, out = { bad: [], gaps: [], minGap: Infinity, minAt: null, retired: [], late: [], unseen: [] };
    const last = new Map(), seen = new Set();
    days.forEach((k, di) => {
      const ids = G.dailyIds(k);
      if (k >= ROT) {
        const qs = ids.map(i => G.Q[i]), c = t => qs.filter(q => q.topic === t).length;
        if (!(ids.length === 7 && new Set(ids).size === 7 && c('basics') === 1 && c('markets') === 2 && c('macro') === 2 && qs.filter(q => !FIRST3.includes(q.topic)).length === 2)) out.bad.push({ k, topics: qs.map(q => q.topic) });
        for (const i of ids) { if (G.RETIRED.has(i)) out.retired.push([k, i]); if (G.Q[i].added && !(G.Q[i].added < k)) out.late.push([k, i]); if (di < days.indexOf(ROT) + 365) seen.add(i); }
        const steady = k >= '2027-02-01';
        for (const i of ids) if (last.has(i)) { const gap = di - last.get(i); out.gaps.push(gap); if (steady && gap < out.minGap) { out.minGap = gap; out.minAt = [k, i]; } if (!steady && gap < (out.minT || Infinity)) { out.minT = gap; out.minTAt = [k, i]; } }
      }
      for (const i of ids) last.set(i, di);
    });
    out.unseen = G.ACTIVE.filter(q => !seen.has(q.id)).map(q => q.id);
    const g = out.gaps.sort((a, b) => a - b); out.median = g[Math.floor(g.length / 2)]; delete out.gaps;
    return out;
  }, [days, ROT, FIRST3]);
  const G = 'P1-9 Daily rotation (from 1 Jan 2027)';
  check(G, '7 unique prompts a day: 1 Economic problem, 2 Markets, 2 Macro, 2 wildcards', !r.bad.length, r.bad.slice(0, 5));
  check(G, `from February 2027 no prompt repeats within 20 days (min gap ${r.minGap} at ${JSON.stringify(r.minAt)})`, r.minGap >= 20, r.minAt);
  // December already shows each Economic-problem prompt every ~16 days, so the first weeks of January can't all be spaced further.
  check(G, `switchover in January 2027: no prompt repeats within 14 days of its December showing (min gap ${r.minT} at ${JSON.stringify(r.minTAt)})`, r.minT >= 14, r.minTAt);
  check(G, `typical (median) gap between repeats is at least 4 weeks (${r.median} days)`, r.median >= 28, r.median);
  check(G, 'every active prompt appears within the first year of the new rotation', !r.unseen.length, r.unseen.slice(0, 10));
  check(G, 'no retired prompt and no prompt before its batch date', !r.retired.length && !r.late.length, { retired: r.retired.slice(0, 3), late: r.late.slice(0, 3) });
}
// Every date before the new rotation is exactly what V4.7 (and the V4.4 baseline) serve or have scheduled.
async function p1ScheduleFrozen() {
  const days = dates('2026-12-01', 800), get = async rev => { const g = await H.openGame({ rev, time: NOON('2026-12-03') }); const r = await g.page.evaluate(days => days.map(k => [__G.dailyIds(k).join(','), __G.EVENTS[__G.hash('event|' + k) % __G.EVENTS.length].id, __G.bankVersionFor(k), __G.DAYNO(k)].join('|')), days); await g.close(); return r; };
  const a = await get(V47), b = await get(undefined), before = days.filter(k => k < ROT);
  const diff = before.filter(k => a[days.indexOf(k)] !== b[days.indexOf(k)]);
  check('P1-9 Daily rotation (from 1 Jan 2027)', `all ${before.length} dates 1 Dec 2026 → 31 Dec 2026 identical to V4.7 (prompts, order, event, bank revision, number)`, !diff.length, { count: diff.length, first: diff.slice(0, 3) });
  const after = days.filter(k => k >= ROT), evSame = after.every(k => a[days.indexOf(k)].split('|')[1] === b[days.indexOf(k)].split('|')[1] && a[days.indexOf(k)].split('|')[3] === b[days.indexOf(k)].split('|')[3]);
  check('P1-9 Daily rotation (from 1 Jan 2027)', 'from 1 Jan 2027 only the prompts and bank change: events and Giffen numbers are as V4.7 scheduled them', evSame, null);
}
// Spoiler-free share: no prompt's wording can appear, whichever prompt the best answer came from.
async function p1ShareSweep(page) {
  const r = await page.evaluate(() => { const G = __G, bad = []; const save = G.S;
    for (const q of G.ACTIVE) { G.S = { mode: 'daily', res: [{ tier: 5, pts: 100, q, ans: q.ans[0], tries: [] }], list: [q] };
      const line = G.challenge(100), words = q.q.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
      for (let i = 0; i + 3 <= words.length; i++) { const tri = words.slice(i, i + 3).join(' '); if (line.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').includes(tri) && !/^(a|an|the) /.test(tri)) { bad.push({ id: q.id, line, tri }); break; } } }
    G.S = save; return bad; });
  check('Share text', `challenge line never quotes a prompt (all ${await page.evaluate(() => __G.ACTIVE.length)} active prompts as the best answer)`, !r.length, { count: r.length, sample: r.slice(0, 3) });
}
// V5.30 search pages: types-of-goods explainers, topic quiz pages, breadcrumbs on every static page, IndexNow key.
async function p1SearchPagesTests(page) {
  const fs = require('fs'), path = require('path'), R = f => { try { return fs.readFileSync(path.join(H.ROOT, f), 'utf8'); } catch (e) { return ''; } };
  const S = 'Search pages (V5.30)', sm = R('sitemap.xml'), html = R('index.html');
  const { GOODS, TOPIC_PAGES } = await import(path.join(H.ROOT, 'tools/seo-content.mjs'));
  const goods = ['/types-of-goods/'].concat(Object.values(GOODS).map(g => `/types-of-goods/${g.slug}/`)), topics = ['/topics/'].concat(Object.values(TOPIC_PAGES).map(t => `/topics/${t.slug}/`));
  const bad = goods.concat(topics).filter(u => { const p = R(u.slice(1) + 'index.html'); return !p || !p.includes(`<link rel="canonical" href="https://giffen-game.github.io${u}">`) || !/<a class="btn" href="\/">Play today/.test(p) || !sm.includes(`<loc>https://giffen-game.github.io${u}</loc>`); });
  check(S, `${goods.length} types-of-goods and ${topics.length} topic pages exist, canonical, with a Play link, in the sitemap`, !bad.length, bad);
  const hub = R('topics/index.html'), rounds = [...hub.matchAll(/<details><summary>Check answer (\d+)<\/summary><p>([^<]+)<\/p><p><a href="([^"]+)"/g)];
  check(S, 'revision quiz has one worked answer and a relevant link per topic', rounds.length === topics.length - 1 && topics.slice(1).every(u => rounds.some(m => m[3] === u)) && rounds.every((m,i) => +m[1] === i+1), rounds.length);
  const titles = goods.concat(topics).map(u => (R(u.slice(1) + 'index.html').match(/<title>([^<]+)/) || [])[1]);
  check(S, 'search pages have unique titles', new Set(titles).size === titles.length && titles.every(Boolean), titles);
  const gp = R('types-of-goods/giffen-good/index.html'), vp = R('types-of-goods/veblen-good/index.html');
  check(S, 'Giffen and Veblen pages keep their attributions (Giffen, Marshall 1895, Jensen and Miller 2008; Veblen 1899, Leibenstein 1950)', /Sir Robert Giffen/.test(gp) && /Alfred Marshall[^.]*1895/.test(gp) && /Jensen and Nolan Miller \(2008/.test(gp) && /Theory of the Leisure Class<\/i> \(1899\)/.test(vp) && /Leibenstein in 1950/.test(vp), null);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
  const linkedDays = goods.concat(topics).flatMap(u => [...R(u.slice(1) + 'index.html').matchAll(/href="\/answers\/(\d{4}-\d{2}-\d{2})\/"/g)].map(m => m[1]));
  check(S, 'example answers and prompts on search pages come only from finished Dailies (never today)', linkedDays.length > 0 && linkedDays.every(d => d < today && fs.existsSync(path.join(H.ROOT, 'answers', d))), { today, bad: linkedDays.filter(d => d >= today) });
  const counts = await page.evaluate(() => Object.fromEntries(Object.keys(__G.TOPICS).map(k => [k, __G.ACTIVE.filter(q => q.topic === k).length]))), labels = await page.evaluate(() => __G.TOPICS);
  const wrongN = Object.entries(TOPIC_PAGES).filter(([k, t]) => !R(`topics/${t.slug}/index.html`).includes(`Giffen has ${counts[k]} open-ended prompts`) || !R(`topics/${t.slug}/index.html`).includes(`select <b>${labels[k].replace(/&/g, '&amp;')}</b>`));
  check(S, 'each topic page states the same prompt count as the game\'s Practice chip and names the chip', !wrongN.length, { counts, wrong: wrongN.map(x => x[0]) });
  const pages = ['how-to-play/', 'answers/'].concat(goods.concat(topics).map(u => u.slice(1)), fs.readdirSync(path.join(H.ROOT, 'answers')).filter(d => /^\d/.test(d)).map(d => `answers/${d}/`));
  const noCrumb = pages.filter(p => { const m = R(p + 'index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); try { const j = JSON.parse(m[1]); return j['@type'] !== 'BreadcrumbList' || j.itemListElement.at(-1).item !== `https://giffen-game.github.io/${p}`; } catch (e) { return true; } });
  check(S, `all ${pages.length} static pages carry a BreadcrumbList ending at their own URL`, !noCrumb.length, noCrumb);
  check(S, 'home footer and How to play link the topic and types-of-goods pages', /<footer class="foot">[\s\S]*href="\/topics\/"[\s\S]*href="\/types-of-goods\/"[\s\S]*<\/footer>/.test(html) && /href="\/types-of-goods\/giffen-good\/"/.test(R('how-to-play/index.html')), null);
  const soc = /href="https:\/\/www\.tiktok\.com\/@giffen\.game" rel="me">TikTok<\/a> · <a class="mlink" href="https:\/\/www\.instagram\.com\/giffen\.game\/" rel="me">Instagram<\/a>/;
  const ldSame = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]).sameAs || []);
  check(S, 'TikTok and Instagram (@giffen.game) linked in the home, How to play and search-page footers (the static-page footer is shown, not hidden by the game\'s off-home rule), and in the home JSON-LD sameAs', /body\.sp \.foot\{display:block/.test(R('styles.css')) && soc.test(html) && soc.test(R('how-to-play/index.html')) && soc.test(R('topics/index.html')) && ldSame.length === 2 && ldSame.every(a => a.length === 2 && a.every(u => /^https:\/\/www\.(tiktok\.com\/@giffen\.game|instagram\.com\/giffen\.game\/)$/.test(u))), ldSame);
  // V5.31: homepage metadata and one visible line target "Krillion-style A-level economics" searches; titles stay short enough for Google
  const title = (html.match(/<title>([^<]+)/) || [])[1] || '', desc = (html.match(/<meta name="description" content="([^"]+)"/) || [])[1] || '', line = 'Like Krillion, but for A-level economics: the rarer your correct answer, the more it scores.';
  const same = ['og:title', 'twitter:title'].every(k => html.includes(`content="${title}"`.replace('content', k.startsWith('og') ? `property="${k}" content` : `name="${k}" content`))) && ['og:description', 'twitter:description'].every(k => html.includes(`${k.startsWith('og') ? 'property' : 'name'}="${k}" content="${desc}"`));
  check(S, 'home title (≤65 chars), description, Open Graph, Twitter and VideoGame text say free, daily, Krillion-style A-level economics; the visible line is on home and How to play; non-affiliation with Krillion is stated', title.length <= 65 && /Krillion-Style/.test(title) && /A-Level Economics/.test(title) && /free, daily, Krillion-style A-level &amp; IB economics game, also an economics game to play in class/.test(desc) && /rarer your correct answer/.test(desc) && same && /"description":"A free, daily, Krillion-style A-level & IB economics trivia game/.test(html) && html.includes(`<p class="kline">${line}</p>`) && R('how-to-play/index.html').includes(`<p class="sp-lede">${line}</p>`) && /Not affiliated with Krillion or any exam board/.test(html) && /affiliated with Krillion/.test(R('how-to-play/index.html')), { title, len: title.length, desc, same });
  const keyFile = fs.readdirSync(H.ROOT).find(f => /^[0-9a-f]{32}\.txt$/.test(f)), wf = R('.github/workflows/daily-pages.yml');
  check(S, 'IndexNow key file holds its own name, and the nightly workflow pings with it and commits the new page folders', keyFile && R(keyFile) === keyFile.slice(0, 32) && wf.includes(keyFile.slice(0, 32)) && /git add answers topics types-of-goods sitemap\.xml/.test(wf), keyFile);
}
async function p1SiteTests() {
  const fs = require('fs'), path = require('path'), R = f => { try { return fs.readFileSync(path.join(H.ROOT, f), 'utf8'); } catch (e) { return ''; } };
  const G = 'P1 search engines', robots = R('robots.txt'), sm = R('sitemap.xml'), html = R('index.html');
  check(G, 'robots.txt allows crawling and names the sitemap', /User-agent:\s*\*/i.test(robots) && /^Allow:\s*\/\s*$/im.test(robots) && /Sitemap:\s*https:\/\/giffen-game\.github\.io\/sitemap\.xml/i.test(robots), robots);
  check(G, 'sitemap has a lastmod date', /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sm), sm);
  // V5.22 SEO pages
  const S = 'Static pages (V5.22)', today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
  const days = fs.existsSync(path.join(H.ROOT, 'answers')) ? fs.readdirSync(path.join(H.ROOT, 'answers')).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort() : [];
  check(S, 'answers archive has past days and never today or a future day', days.length > 0 && days[0] === '2026-12-01' && days.every(d => d < today), { first: days[0], last: days.at(-1), today });
  const { dailyIds, bankVersionFor } = await import(path.join(H.ROOT, 'worker/leaderboard/rules.mjs')), bank = JSON.parse(R('bank.json')), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const wrong = days.filter(d => { const p = R(`answers/${d}/index.html`); return !dailyIds(d).every(id => { const q = bank.revs[bankVersionFor(d)][id]; return p.includes(esc(q.q)) && q.ans.every(a => p.includes(esc(a[0]))); }) || !p.includes(`<link rel="canonical" href="https://giffen-game.github.io/answers/${d}/">`); });
  check(S, 'each answers page lists that day\'s seven Daily prompts and all their accepted answers, with its own canonical URL', days.length && !wrong.length, wrong);
  const titles = days.map(d => (R(`answers/${d}/index.html`).match(/<title>([^<]+)/) || [])[1]);
  check(S, 'answers pages have unique titles', new Set(titles).size === days.length && titles.every(Boolean), titles.slice(0, 2));
  check(S, 'sitemap lists home, how to play, the answers index and every answers page', ['/', '/how-to-play/', '/answers/'].concat(days.map(d => `/answers/${d}/`)).every(u => sm.includes(`<loc>https://giffen-game.github.io${u}</loc>`)) && !new RegExp(`answers/${today}`).test(sm), null);
  const how = R('how-to-play/index.html'), words = how.slice(how.indexOf('<body')).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  check(S, `how-to-play page is static text (${words} words), canonical, with a Play link`, words >= 350 && /<link rel="canonical" href="https:\/\/giffen-game\.github\.io\/how-to-play\/">/.test(how) && /<a class="btn" href="\/">Play today/.test(how) && !/<script(?! defer src='https:\/\/static\.cloudflareinsights| type="application\/ld\+json")/.test(how), words);
  check(S, 'footer and How to play dialog link to the how-to-play page; footer links past answers', /<footer class="foot">[\s\S]*href="\/how-to-play\/"[\s\S]*href="\/answers\/"[\s\S]*<\/footer>/.test(html) && /<dialog class="intro" id="intro"[\s\S]*?href="\/how-to-play\/"[\s\S]*?<\/dialog>/.test(html), null);
  // V5.23: whole-row archive links tall enough to tap; How to play tier wording matches the game's Price List (RARITY)
  const idx = R('answers/index.html'), css = R('styles.css'), rar = (html.match(/const RARITY=\[([^\]]*)\]/) || [])[1] || '';
  const rows = [...idx.matchAll(/<li><a href="\/answers\/(\d{4}-\d{2}-\d{2})\/"><span class="sp-date">[^<]+<\/span> <span class="dim">· [^<]+<\/span><\/a><\/li>/g)].length;
  const blurbs = [...how.matchAll(/<b class="sp-tier"[^>]*>[^<]*<\/b> ([^<]+)<\/li>/g)].map(m => m[1].toLowerCase()), gameWords = rar.split(',').slice(1).map(x => x.trim().replace(/^'|'$/g, '').toLowerCase());
  check(S, 'answers index: each day is one whole-row link padded to at least 44 px; day-to-day links padded too', rows === days.length && /\.sp-days a\{display:block;padding:12px 0/.test(css) && /\.sp-nav a\{display:inline-block;padding:12px 0\}/.test(css), { rows, days: days.length });
  check(S, 'How to play tier descriptions match the game\'s Price List wording', blurbs.length === 5 && JSON.stringify(blurbs) === JSON.stringify(gameWords), { blurbs, gameWords });
  check(S, '404.html (noindex, links home) and llms.txt exist', /noindex/.test(R('404.html')) && /href="\/"/.test(R('404.html')) && /^# Giffen/.test(R('llms.txt')), null);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => { try { return JSON.parse(m[1]); } catch (e) { return { bad: m[1].slice(0, 80) }; } });
  const all = ld.flatMap(x => x['@graph'] || [x]), vg = all.find(x => [].concat(x['@type']).includes('VideoGame'));
  check(G, 'JSON-LD parses and keeps the WebSite entry', ld.length && !ld.some(x => x.bad) && all.some(x => x['@type'] === 'WebSite'), ld);
  check(G, 'JSON-LD VideoGame: name, url, description, genre, free offer, browser platform, en-GB, image', vg && vg.name === 'Giffen' && vg.url === 'https://giffen-game.github.io/' && vg.description && vg.genre && vg.isAccessibleForFree === true && vg.offers && String(vg.offers.price) === '0' && /browser/i.test(vg.gamePlatform) && vg.inLanguage === 'en-GB' && /og\.png$/.test(vg.image || ''), vg);
  check(G, 'title, description, canonical, Open Graph and Twitter tags kept', /<title>[^<]+<\/title>/.test(html) && /<meta name="description" content="[^"]{50,}"/.test(html) && /<link rel="canonical" href="https:\/\/giffen-game\.github\.io\/"/.test(html) && /property="og:image"/.test(html) && /name="twitter:card"/.test(html), null);
}
async function homeCardTests() {
  // V5.41: Play is on screen without scrolling, and the How to play pop-up opens at its heading with Got it in view.
  for (const [width, height] of [[390, 664], [360, 640], [375, 553], [1366, 650]]) {
    const g = await H.openGame({ time: '2026-12-22T10:00:00Z', viewport: { width, height }, reducedMotion: 'reduce' });
    const r = await g.page.evaluate(() => { const d = document.getElementById('intro'), box = id => document.getElementById(id).getBoundingClientRect(), seen = id => box(id).top >= 0 && box(id).bottom <= innerHeight;
      const pop = { open: d.open, top: d.scrollTop, head: seen('introH'), ok: seen('introOk'), focus: document.activeElement.id }; d.close();
      return { pop, play: seen('hGo'), choice: seen('boardOptLabel'), scroll: scrollY, bottom: box('hGo').bottom }; });
    check('First screen (V5.41)', `${width}×${height}: Play and the leaderboard choice show without scrolling`, r.play && r.choice && !r.scroll, r);
    check('First screen (V5.41)', `${width}×${height}: How to play opens at its heading, with Got it in view`, r.pop.open && r.pop.top === 0 && r.pop.head && r.pop.ok && r.pop.focus === 'introOk', r.pop);
    if (width === 390) { await g.page.evaluate(() => { __G.store.intro = 0; __G.intro(); });
      const hid = []; for (let i = 0; i < 7; i++) { await g.page.keyboard.press('Shift+Tab'); hid.push(await g.page.evaluate(() => { const e = document.activeElement, b = document.querySelector('.intro-go').getBoundingClientRect(); return !!e.closest('.intro-go') || !e.closest('#intro') || (e.getBoundingClientRect().bottom <= b.top && e.getBoundingClientRect().top >= 0); })); }
      check('First screen (V5.41)', 'tabbing through How to play never leaves the focused item behind the Got it bar', hid.every(Boolean), hid);
      await g.page.evaluate(() => document.getElementById('intro').close());
      const priv = await g.page.evaluate(() => document.getElementById('privNote').textContent);
      check('First screen (V5.41)', 'the privacy note says the checker is AI, who runs it, how long answers are kept, and that the leaderboard comes back on each day', /this is AI, not a person/.test(priv) && /Anthropic/.test(priv) && /180 days/.test(priv) && /personal details/.test(priv) && /on again each day/.test(priv), priv); }
    await g.close();
  }
  // V5.28: the Daily card groups the event with the daily target, and its secondary links fit a 360 px phone.
  for (const done of [false, true]) {
    const g = await H.openGame({ time: '2026-12-03T10:00:00Z', viewport: { width: 360, height: 800 } });
    const r = await g.page.evaluate(done => { document.querySelectorAll('dialog[open]').forEach(d => d.close());
      if (done) { __G.store.daily['2026-12-03'] = { done: true, score: 240, ids: [0, 1, 2, 3, 4, 5, 6], res: [] }; __G.store.practice = {}; __G.renderHome(); }
      const c = document.querySelector('.ticketP').getBoundingClientRect(), box = document.querySelector('.hday');
      return { grouped: box.contains(document.getElementById('dailyTarget')) && box.contains(document.getElementById('hEvent')),
        over: [...document.querySelectorAll('.ticketP *')].filter(e => e.getBoundingClientRect().right > c.right + 1).map(e => e.id || e.className),
        links: ['hGo', 'hPrac', 'hHow', 'hCity', 'homeBoard'].every(id => document.getElementById(id)?.getClientRects().length) }; }, done);
    check('Home card (V5.28)', `${done ? 'after' : 'before'} the Daily: event and target share a box, all five actions show, nothing overflows at 360 px`, r.grouped && r.links && !r.over.length, r);
    check('Console', `no page errors on the home card (${done ? 'after' : 'before'} the Daily)`, !g.errors.length, g.errors);
    if (!done) {
      // Links stay on one line each (a wrapped label's underline overlapped its second line on a phone).
      const one = await g.page.evaluate(() => [...document.querySelectorAll('.hact .link,.hact>.board-open')].every(e => e.getClientRects().length === 1 && e.getBoundingClientRect().height <= 46));
      check('Home card (V5.28)', 'each secondary link sits on one line at 360 px', one, one);
      // Settings opens from the gear in the top bar; the tab row shows six tabs.
      await g.page.click('#setBtn');
      // V5.32: the gear opens a side panel (a modal dialog) instead of a tab further down the page; Esc closes it and focus returns to the gear.
      const st = await g.page.evaluate(() => { const d = document.getElementById('setDrawer'); d.getAnimations().forEach(a => a.finish()); const r = d.getBoundingClientRect();
        return { open: d.open, filled: !!d.querySelector('#settingSound'), focus: document.activeElement.id, side: Math.abs(r.right - document.documentElement.clientWidth) < 2 && r.top <= 1,
          tabs: [...document.querySelectorAll('[role=tab]')].filter(t => t.getClientRects().length).length, reach: document.querySelector('[role=tab][tabindex="0"]') !== null }; });
      await g.page.keyboard.press('Escape');
      const shut = await g.page.evaluate(() => !document.getElementById('setDrawer').open && document.activeElement.id === 'setBtn');
      await g.page.focus('#tab-city'); await g.page.evaluate(() => document.getElementById('tab-city').click()); await g.page.keyboard.press('ArrowRight');
      const kb = await g.page.evaluate(() => __G.store.tab);
      check('Home card (V5.28)', 'the gear opens the Settings side panel (Esc closes it, focus returns to the gear), six tabs show, the tab row stays reachable, and ArrowRight from City goes to Practice', st.open && st.filled && st.focus === 'setClose' && st.side && shut && st.tabs === 6 && st.reach && kb === 'practice', { st, shut, kb });
      await g.page.evaluate(() => __G.start('practice'));
      const hid = await g.page.evaluate(() => !document.getElementById('setBtn').getClientRects().length);
      check('Home card (V5.28)', 'the gear is hidden during a round', hid, hid);
    }
    await g.close();
  }
}
async function resultLayoutTests() {
  // V5.28: the expanded answer list spans the result panel on desktop (it was a ~300 px side column), every tier
  // badge keeps its icon, and the rejected guesses with their Report buttons come after the list.
  for (const w of [1280, 390]) {
    const g = await H.openGame({ time: '2026-12-03T10:00:00Z', viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const { page } = g;
    await page.route('**/check', r => r.fulfill({ json: { verdict: 'wrong' }, headers: { 'access-control-allow-origin': '*' } }));
    await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); __G.start('daily'); });
    await page.fill('#inp', 'zzqx nonsense'); await page.press('#inp', 'Enter');
    await page.waitForFunction(() => !__G.S.checking);
    await page.clock.fastForward(26000); await page.waitForSelector('#next');
    const r = await page.evaluate(() => { const rv = document.getElementById('reveal'), d = rv.querySelector('details'); d.open = true;
      const kids = [...rv.children];
      return { ratio: d.getBoundingClientRect().width / rv.clientWidth, icons: [...d.querySelectorAll('.tag svg')].every(s => s.getBoundingClientRect().width > 0),
        order: kids.indexOf(d) < kids.indexOf(rv.querySelector(':scope>.rtl')), inRes: !!rv.querySelector('.res .rtl') }; });
    check('Result screen (V5.28)', `${w} px: the answer list spans the panel, tier icons show, rejected guesses follow the list`, r.ratio > 0.85 && r.icons && r.order && !r.inRes, r);
    check('Console', `no page errors on the result screen at ${w} px`, !g.errors.length, g.errors);
    await g.close();
  }
}
async function classModeTests() {
  const G = 'Class mode (V5.33)';
  // URL settings: valid values are kept, anything else falls back to 5 prompts, All topics, no timer.
  const g = await H.openGame({ time: '2026-12-16T10:00:00Z', viewport: { width: 1280, height: 900 } });
  const u = await g.page.evaluate(() => [['?mode=class&n=7&topic=macro&timer=120'], ['?mode=class&n=3&topic=MICRO&timer=60'], ['?mode=class'], ['?mode=class&n=4&topic=econ&timer=90'], ['?n=5&topic=all&timer=abc'], ['?mode=class&n=7&topic=macro&timer=180']]
    .map(([q]) => { const o = __G.classOpts(q); return [q, o, __G.classUrl(o)]; }));
  const want = [{ n: 7, topic: 'macro', timer: 120 }, { n: 3, topic: 'micro', timer: 60 }, { n: 5, topic: 'all', timer: 0 }, { n: 5, topic: 'all', timer: 0 }, { n: 5, topic: 'all', timer: 0 }, { n: 7, topic: 'macro', timer: 180 }];
  check(G, 'URL settings parse (n 3/5/7, topic all/micro/macro, timer off/60/120/180), bad values fall back to the defaults, and the URL round-trips', u.every(([q, o], i) => JSON.stringify(o) === JSON.stringify(want[i])) && __roundTrip(u), u);
  const pools = await g.page.evaluate(() => { const all = __G.classPool('all'), mi = __G.classPool('micro'), ma = __G.classPool('macro');
    return { all: all.length, active: __G.ACTIVE.length, split: mi.length + ma.length, rev6: all.every(q => q.revision === 6 && !__G.RETIRED.has(q.id)), micro: mi.every(q => __G.CLASS_MICRO.includes(q.topic)), macro: ma.every(q => !__G.CLASS_MICRO.includes(q.topic)) }; });
  check(G, 'prompts come from the Practice bank (rev 6, retired prompts left out); Micro and Macro split it with nothing lost', pools.all === pools.active && pools.split === pools.all && pools.rev6 && pools.micro && pools.macro, pools);
  await g.close();
  // A bookmarked URL opens the setup with its settings; then a whole round leaves the player's save as it was.
  const b = await H.openGame({ time: '2026-12-16T10:00:00Z', viewport: { width: 390, height: 844 }, mutate: h => h.replace("new URLSearchParams(location.search).get('mode')==='class'?classOpts(location.search)", "true?classOpts('?mode=class&n=3&topic=micro&timer=60')") });
  const { page } = b, sent = [];
  await page.route('**/check', r => { sent.push(JSON.parse(r.request().postData())); return r.fulfill({ json: { verdict: 'new', id: null }, headers: { 'access-control-allow-origin': '*' } }); });
  await page.waitForFunction(() => __G.writeReady); await page.waitForTimeout(300); // the save system starts after boot and must not send the teacher home
  const boot = await page.evaluate(() => ({ screen: document.body.dataset.screen, url: location.search, n: document.querySelector('#cSetup input[name=n]:checked')?.value, t: document.querySelector('#cSetup input[name=topic]:checked')?.value, tm: document.querySelector('#cSetup input[name=timer]:checked')?.value, intro: document.getElementById('intro').open }));
  check(G, 'a bookmarked Class mode URL opens straight to the setup with its settings ticked (no intro popup)', boot.screen === 'class' && boot.url === '?mode=class&n=3&topic=micro&timer=60' && boot.n === '3' && boot.t === 'micro' && boot.tm === '60' && !boot.intro, boot);
  const KEYS = ['stats', 'life', 'rank', 'buildDates', 'daily', 'archive', 'history', 'trophies', 'practice', 'topics', 'timer'];
  const before = await page.evaluate(K => { const s = __G.store; s.life = 120; s.stats[3] = { b: 25, n: 1, s: 25, recent: [25] }; return JSON.stringify(K.map(k => s[k])) + JSON.stringify(__G.streaks()); }, KEYS);
  await page.click('#cGo');
  for (let i = 0; i < 3; i++) {
    const names = await page.evaluate(() => { const q = __G.S.list[__G.S.list.length ? document.querySelector('#classH').textContent.match(/Prompt (\d)/)[1] - 1 : 0]; return [q.ans[0].name, q.ans[q.ans.length - 1].name]; });
    for (const a of [...names, names[0], 'qqzx frobnicate', 'zzz']) { await page.fill('#cInp', a); await page.press('#cInp', 'Enter'); await page.waitForFunction(() => !document.getElementById('cInp')?.readOnly); }
    await page.click('#cReveal'); await page.click('#cNext');
  }
  const end = await page.evaluate(K => ({ after: JSON.stringify(K.map(k => __G.store[k])) + JSON.stringify(__G.streaks()), total: +document.querySelector('.cbig b').textContent, screen: document.body.dataset.screen, mode: __G.S.mode }), KEYS);
  check(G, 'a full Class round scores (list answers, a duplicate refused, checker answers) yet leaves stats, lifetime points, rank, Dailies, history, trophies, streaks and Practice untouched', end.after === before && end.total > 0 && end.screen === 'class' && end.mode === 'class', { total: end.total, same: end.after === before });
  check(G, 'Class mode checks are tagged m:"class" and stay within the per-prompt check allowance', sent.length > 0 && sent.every(x => x.m === 'class') && sent.length <= 3 * 3, sent.length);
  await page.click('#cLeave'); await page.waitForTimeout(300);
  const home = await page.evaluate(() => ({ screen: document.body.dataset.screen, url: location.search }));
  check(G, 'leaving Class mode goes home and clears the class settings from the address', home.screen === 'home' && !home.url, home);
  check('Console', 'no page errors in Class mode', !b.errors.length, b.errors);
  await b.close();
}
function __roundTrip(u) { return u.every(([, o, url]) => url === `?mode=class&n=${o.n}&topic=${o.topic}&timer=${o.timer}`); }
async function p1UiTests() {
  const old = H.source(V47), now = H.source('WORK') + H.source('WORK', 'styles.css');
  const fira = (old.match(/@font-face\{font-family:'Fira Sans'[^}]*\}/g) || []).join('').length;
  check('P1 fonts', `unused Fira Sans fonts removed (${(fira / 1024).toFixed(0)} KB of embedded font data gone)`, !/Fira Sans/.test(now) && fira >= 70000, fira);
  const fonts = async rev => { const g = await H.openGame({ rev, time: '2026-12-03T10:00:00Z' }); const p = g.page;
    await p.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('daily'); });
    const r = await p.evaluate(() => ['body', '.prompt', '#inp', '.foot', '.btn'].map(s => { const e = document.querySelector(s); return e ? s + ':' + getComputedStyle(e).fontFamily + '/' + getComputedStyle(e).fontWeight : s + ':none'; }));
    await g.close(); return r; };
  const f0 = await fonts(V47), f1 = await fonts(undefined);
  // V5.15 moved the prompt (only) to the Pixelify Sans pixel font on purpose; everything else stays as in V4.7.
  const notPrompt = f => f.filter(x => !x.startsWith('.prompt:'));
  check('P1 fonts', 'text other than the prompt renders in exactly the same fonts as V4.7', JSON.stringify(notPrompt(f0)) === JSON.stringify(notPrompt(f1)), { v47: f0, now: f1 });
  check('P1 fonts', 'the prompt uses the Pixelify Sans pixel font, with a fallback', /^\.prompt:"Pixelify Sans", ui-monospace/.test(f1.find(x => x.startsWith('.prompt:')) || ''), f1);

  // V5.7: the career line in the top bar wraps instead of running off a phone-width screen.
  for (const w of [320, 360]) { const gs = await H.openGame({ time: '2026-12-06T10:00:00Z', viewport: { width: w, height: 700 }, storage: { 'giffen-v1': JSON.stringify({ life: 12145, daily: { '2026-12-05': { done: true } } }) } });
    await gs.page.evaluate(() => document.fonts.ready);
    const r = await gs.page.evaluate(() => { const e = document.getElementById('stats'), b = e.getBoundingClientRect(); return { t: e.textContent, right: b.right, sw: e.scrollWidth, cw: e.clientWidth, vw: document.documentElement.clientWidth }; });
    check('P1 layout', `"Senior governor 12145/20000" fits a ${w}px screen`, /Senior governor/.test(r.t) && r.right <= r.vw && r.sw <= r.cw, r); await gs.close(); }

  const g = await H.openGame({ time: '2026-12-03T10:00:00Z', viewport: { width: 390, height: 700 } }), { page } = g;
  const intro = await page.textContent('#introL');
  check('P1 play-test', 'How to play says the first accepted answer locks in', /first (?:accepted|correct) answer (?:locks in|counts)/i.test(intro), intro);
  await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  const tapeHome = await page.evaluate(() => getComputedStyle(document.getElementById('tape')).animationPlayState);
  // Screen-reader timer: one polite region, announcing 10 and 5 seconds left, not every second.
  await page.evaluate(() => { __G.start('daily'); window.__said = []; const el = document.getElementById('pSay'); if (el) new MutationObserver(() => { const t = el.textContent.trim(); if (t) __said.push(t); }).observe(el, { childList: true, characterData: true, subtree: true }); });
  const tapePlay = await page.evaluate(() => getComputedStyle(document.getElementById('tape')).animationPlayState);
  check('P1 play-test', 'ticker tape pauses during a timed prompt and runs on the home screen', tapePlay === 'paused' && tapeHome !== 'paused', { tapeHome, tapePlay });
  const region = await page.evaluate(() => { const e = document.getElementById('pSay'); return e && { live: e.getAttribute('aria-live'), atomic: e.getAttribute('aria-atomic'), secs: document.getElementById('pSecs').getAttribute('aria-live') }; });
  for (let i = 0; i < 26; i++) { await page.clock.fastForward(1000); await page.waitForTimeout(5); }
  const said = await page.evaluate(() => __said);
  check('P1 screen-reader timer', 'polite live region for the timer (the per-second counter stays silent)', region && region.live === 'polite' && region.secs === 'off', region);
  check('P1 screen-reader timer', 'announces "10 seconds left" and "5 seconds left" only (not every second)', JSON.stringify(said.filter(s => /second/i.test(s))) === JSON.stringify(['10 seconds left', '5 seconds left']), said);
  // Finish a Daily by passing every prompt: Market crash trophy appears over the results screen.
  await page.waitForSelector('#next', { timeout: 5000 }); await page.click('#next');
  for (let i = 1; i < 7; i++) await answer(page, null);
  await page.waitForSelector('#end:not([hidden])', { timeout: 5000 });
  await page.waitForSelector('.toast', { timeout: 3000 }).catch(() => {});
  await page.clock.fastForward(1200); await page.waitForTimeout(600); // the toast's entry animation runs on real time
  const ov = await page.evaluate(() => { const t = document.querySelector('.toast'), s = document.querySelector('#end .score'); if (!t || !s) return { toast: !!t }; const a = t.getBoundingClientRect(), b = s.getBoundingClientRect(); return { toast: true, overlap: !(a.bottom <= b.top || a.top >= b.bottom || a.right <= b.left || a.left >= b.right), a: [a.top, a.bottom], b: [b.top, b.bottom], vh: innerHeight }; });
  check('P1 play-test', 'a trophy banner never covers the closing score (390 px phone)', ov.toast && ov.overlap === false && ov.a[1] <= ov.vh, ov);
  const endText = await page.textContent('#end');
  check('P1 play-test', 'results screen has no "Bank revision / Response times" debug line', !/Bank revision|Response times recorded/i.test(endText), endText.match(/.{0,40}(Bank revision|Response times).{0,40}/i));
  check('Console', 'no page errors during the P1 UI checks', !g.errors.length, g.errors);
  await g.close();
}

// ---------- V5.38 hand-made pass: one pixel grid ----------
async function handMadeTests() {
  const G = 'One pixel grid (V5.38)';
  for (const w of [390, 1280]) {
    const g = await H.openGame({ time: '2026-12-21T12:00:00Z', viewport: { width: w, height: 900 } });
    const { page } = g;
    await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
    await page.waitForTimeout(300);
    const px = await page.evaluate(() => { const c = document.getElementById('sky'), h = document.querySelector('#homeGlove svg');
      return { sky: parseFloat(c.style.width) / c.width, hand: h && h.width.baseVal.value / h.viewBox.baseVal.width }; });
    check(G, `the home hand uses the skyline's pixel size (${w} px)`, px.hand === px.sky, px);
    await page.evaluate(() => __G.start('daily'));
    const n = await page.evaluate(() => __G.S.list.length);
    for (let i = 0; i < n; i++) {
      if (i === 0) { // a top-tier answer shows the stamp
        await answer(page, await page.evaluate(() => __G.S.list[0].ans.slice().sort((x, y) => y.tier - x.tier)[0].name), { next: false });
        await page.waitForTimeout(600);
        const st = await page.evaluate(() => { const e = document.querySelector('.stamp'); if (!e) return null; const m = new DOMMatrix(getComputedStyle(e).transform); return { b: m.b, c: m.c }; });
        check(G, `the tier stamp sits straight on the grid (${w} px)`, st && Math.abs(st.b) < 1e-6 && Math.abs(st.c) < 1e-6, st); await page.click('#next');
      } else await answer(page, await validFor(page)); }
    await page.waitForSelector('#end:not([hidden])', { timeout: 5000 });
    await page.waitForSelector('.toast', { timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(500);
    const t = await page.evaluate(() => { const e = document.querySelector('.toast'); if (!e) return null; const cs = getComputedStyle(e), m = new DOMMatrix(cs.transform);
      return { cls: e.className, header: e.classList.contains('top') || e.classList.contains('bot'), areas: cs.gridTemplateAreas, rotated: Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6 }; });
    check(G, `a trophy banner on the results screen is straight and keeps its own layout, not the header bar's (${w} px)`, t && !t.rotated && t.areas === 'none' && !t.header, t);
    check('Console', `no page errors during the one-pixel-grid checks (${w} px)`, !g.errors.length, g.errors);
    await g.close();
  }
}

// ---------- V5.8 Your Giffen Wrapped ----------
async function wrappedTests() {
  const G = 'Giffen Wrapped (V5.8)';
  // Sun 13 Dec 2026: the week is Mon 7 – Sun 13. Seed real prompt ids; the previous Sunday and an unfinished day must not count.
  const seed = () => { const g = __G, ids = g.Q.filter(q => q && q.topic && g.Q[q.id] === q).slice(0, 12).map(q => q.id);
    const rec = (id, t, n, ms) => ({ id, i: n, a: t ? 0 : -1, n: t ? n : '', t, p: g.TIERS[t].p, ...(ms ? { ms } : {}) });
    g.store.daily = {
      '2026-12-06': { done: true, score: 100, max: 700, res: [rec(ids[0], 5, 'Old Sunday answer', 900)] },
      '2026-12-07': { done: true, score: 135, max: 700, res: [rec(ids[1], 5, 'Week answer A', 6400), rec(ids[2], 2, 'Week answer B', 2100), rec(ids[3], 1, 'Week answer C', 8000)] },
      '2026-12-08': { done: true, score: 70, max: 700, res: [rec(ids[4], 4, 'Week answer D', 3000), rec(ids[5], 0, '', 500)] },
      '2026-12-10': { done: true, score: 145, max: 700, res: [rec(ids[6], 5, 'Week answer E', 1500), rec(ids[7], 3, 'Week answer F', 4000)] },
      '2026-12-12': { done: false, score: 0, max: 700, res: [rec(ids[8], 5, 'Unfinished answer', 100)] } };
    g.store.life = 12145; return ids; };
  const g = await H.openGame({ time: '2026-12-13T12:00:00Z', viewport: { width: 390, height: 800 } }), { page } = g;
  await page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  const ids = await page.evaluate(seed);
  const w = await page.evaluate(() => __G.wrappedData());
  check(G, 'week runs Monday to Sunday in London dates (Mon 7 – Sun 13 Dec)', w && w.from === '2026-12-07' && w.to === '2026-12-13', w && [w.from, w.to]);
  check(G, 'counts finished Dailies this week only (3/7; not last Sunday or an unfinished day)', w.days === 3, w.days);
  check(G, 'total score adds this week\'s Dailies (350 of 2100)', w.score === 350 && w.max === 2100, [w.score, w.max]);
  check(G, 'best answer is the highest-scoring one, with its tier and topic', w.best && w.best.name === 'Week answer A' && w.best.tier === 5 && w.best.topic === await page.evaluate(id => __G.TOPICS[__G.Q[id].topic], ids[1]), w.best);
  check(G, 'rarest tier hit and Giffen goods found (2)', w.rare === 5 && w.giffen === 2, [w.rare, w.giffen]);
  check(G, 'fastest scoring answer ignores misses and other weeks (1.5 s)', w.fastMs === 1500, w.fastMs);
  check(G, 'streak, rank and building come from the save', w.rank === 'Senior governor' && typeof w.streak === 'number' && w.city, [w.streak, w.rank, w.city]);
  const prompts = await page.evaluate(ids => ids.map(id => __G.Q[id].q), ids);
  const txt = await page.evaluate(() => __G.wrappedText(__G.wrappedData()));
  check(G, 'share text: own week, score, best answer, link, no prompt text', /My Giffen Wrapped/.test(txt) && /350/.test(txt) && /Week answer A/.test(txt) && /giffen-game\.github\.io/.test(txt) && !prompts.some(q => txt.includes(q)), txt);
  await page.evaluate(() => __G.openWrapped());
  const card = await page.evaluate(() => { const d = document.getElementById('wrappedDialog'); return { open: d.open, text: d.textContent }; });
  check(G, 'card opens and says it is my own week on this device, with the link', card.open && /Giffen Wrapped/.test(card.text) && /this device/i.test(card.text) && /giffen-game\.github\.io/.test(card.text), card.text.slice(0, 300));
  check(G, 'card shows answers and topics but never prompt text', /Week answer A/.test(card.text) && card.text.includes(await page.evaluate(id => __G.TOPICS[__G.Q[id].topic], ids[1])) && !prompts.some(q => card.text.includes(q)), null);
  // Share on a computer copies the text.
  await page.evaluate(() => { window.__copied = null; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.__copied = t; return Promise.resolve(); } } }); });
  await page.click('#wrappedShare'); await page.waitForTimeout(50);
  const copied = await page.evaluate(() => [window.__copied, document.getElementById('wrappedShare').textContent]);
  check(G, 'Share copies the Wrapped text and says Copied', copied[0] === txt && /Copied/.test(copied[1]), copied);
  await page.click('#wrappedClose');
  check(G, 'Close shuts the card', !(await page.evaluate(() => document.getElementById('wrappedDialog').open)), null);
  // Opened from the Portfolio tab.
  await page.click('#tab-folio'); await page.waitForSelector('#wrapOpen', { timeout: 3000 }).catch(() => {});
  const fromFolio = await page.evaluate(() => { const b = document.getElementById('wrapOpen'); if (!b) return false; b.click(); return document.getElementById('wrappedDialog').open; });
  check(G, 'Portfolio has a "Your Giffen Wrapped" button that opens the card', fromFolio, null);
  await page.evaluate(() => document.getElementById('wrappedDialog').close());
  // Empty week.
  await page.evaluate(() => { __G.store.daily = {}; __G.openWrapped(); });
  const empty = await page.evaluate(() => ({ t: document.getElementById('wrappedDialog').textContent, share: document.getElementById('wrappedShare').hidden }));
  check(G, 'empty week says so and hides Share', /No Dailies yet this week/.test(empty.t) && empty.share, empty);
  check('Console', 'no page errors during the Wrapped checks', !g.errors.length, g.errors);
  await g.close();
  // Fits a phone.
  for (const wd of [320, 360]) { const gs = await H.openGame({ time: '2026-12-13T12:00:00Z', viewport: { width: wd, height: 700 } });
    await gs.page.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
    await gs.page.evaluate(seed); await gs.page.evaluate(() => { __G.openWrapped(); return document.fonts.ready; });
    const r = await gs.page.evaluate(() => { const d = document.getElementById('wrappedDialog'), b = d.getBoundingClientRect(); const over = [...d.querySelectorAll('*')].filter(e => { const x = e.getBoundingClientRect(); return x.width && (x.right > b.right + 0.5 || x.left < b.left - 0.5); }).map(e => e.className || e.tagName).slice(0, 5); return { left: b.left, right: b.right, vw: document.documentElement.clientWidth, sw: d.scrollWidth, cw: d.clientWidth, over }; });
    const icons = await gs.page.evaluate(() => [...document.querySelectorAll('#wrappedCard svg')].map(e => e.getBoundingClientRect().width));
    check(G, `tier icons stay visible at ${wd}px`, icons.length >= 3 && icons.every(x => x > 0), icons);
    check(G, `card fits a ${wd}px screen`, r.left >= 0 && r.right <= r.vw && r.sw <= r.cw && !r.over.length, r); await gs.close(); }
}

// ---------- V5.1 visitor stats ----------
// Compare against the deployed snippet without duplicating its site token in tests.
const BEACON = H.source('a452803').match(/<script defer src='https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js'[^>]*><\/script>/)[0];
async function statsTests() {
  const G = 'Visitor stats (V5.1)', fs = require('fs'), path = require('path');
  const html = fs.readFileSync(path.join(H.ROOT, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(H.ROOT, 'sw.js'), 'utf8');
  // V5.34: a small loader adds the same beacon (same address and site token) unless the owner muted this device on stats.html.
  const bTok = BEACON.match(/data-cf-beacon='([^']+)'/)[1], loader = (html.match(/<script>[^\n]*cloudflareinsights[^\n]*<\/script>/g) || []);
  check(G, 'Cloudflare Web Analytics loader appears exactly once, just before </body>, with the deployed address and site token', loader.length === 1 && html.split('cloudflareinsights').length === 2 && loader[0].includes("b.src='https://static.cloudflareinsights.com/beacon.min.js'") && loader[0].includes(`b.setAttribute('data-cf-beacon','${bTok}')`) && /^\s*<\/body>/.test(html.slice(html.indexOf(loader[0]) + loader[0].length)), loader);
  check(G, 'service worker leaves cross-origin requests (the beacon) to the browser and never caches them', /url\.origin!==self\.location\.origin\)return/.test(sw.replace(/\s/g, '')) && !/cloudflareinsights/.test(sw), null);
  // The beacon loads (stubbed) with no console errors; the completion ping goes once per device per Daily.
  const run = async ({ time = NOON('2026-12-05'), mode = 'daily', reply = () => ({ ok: true }), storage, mutate = AI_ON } = {}) => {
    const g = await H.openGame({ time, mutate, storage }); g.done = []; g.beacon = 0;
    await g.page.route('https://static.cloudflareinsights.com/**', r => { g.beacon++; return r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); });
    await g.page.route('https://ai.test/**', async r => { const u = new URL(r.request().url()); if (u.pathname === '/done') { g.done.push({ body: r.request().postData(), type: r.request().headers()['content-type'] }); const x = reply(); return r.fulfill({ status: x === 404 ? 404 : 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(x) }); } return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"verdict":"wrong","id":null}' }); });
    await g.page.reload(); await g.page.waitForFunction(() => window.__G && __G.Q);
    await g.page.evaluate(m => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start(m); }, mode);
    const n = await g.page.evaluate(() => __G.S.list.length); for (let i = 0; i < n; i++) await answer(g.page, null);
    await g.page.waitForSelector('#end:not([hidden])'); await g.page.waitForTimeout(300);
    g.saved = await g.page.evaluate(() => JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)]))));
    return g; };
  const fin = g => g.done.filter(x => !/"e":/.test(x.body || x)), kinds = g => g.done.map(x => (JSON.parse(x.body || x).e) || 'done');
  const a = await run(), a1 = fin(a)[0] && JSON.parse(fin(a)[0].body);
  // V5.17: the finish also carries the score, the seven tiers and the streak length, and nothing else (no id, no answers).
  check(G, 'finishing a Daily sends one anonymous completion: {d, s, t, k} only (date, score, 7 tiers, streak), plain text (no preflight)', fin(a).length === 1 && a1 && Object.keys(a1).sort().join() === 'd,k,s,t' && a1.d === '2026-12-05' && a1.s === 0 && a1.t.length === 7 && a1.t.every(t => t === 0) && a1.k === 1 && /^text\/plain/.test(fin(a)[0].type), a.done);
  check(G, 'starting a Daily sends one anonymous start ping {d, e:"start"} (V5.17)', a.done.filter(x => x.body === '{"d":"2026-12-05","e":"start"}').length === 1 && kinds(a).join() === 'start,done', kinds(a));
  await a.page.click('#share').catch(() => {}); await a.page.click('#share').catch(() => {}); await a.page.waitForTimeout(200);
  check(G, 'the Share button sends one {d, e:"share"} ping per day, however often it is tapped (V5.17)', a.done.filter(x => x.body === '{"d":"2026-12-05","e":"share"}').length === 1, kinds(a));
  check(G, 'the page loads the analytics beacon without console errors', a.beacon >= 1 && !a.errors.length, { beacon: a.beacon, errors: a.errors });
  await a.page.reload(); await a.page.waitForFunction(() => window.__G && __G.Q); await a.page.waitForTimeout(300);
  check(G, 'not sent again after a reload (once per device per Daily)', fin(a).length === 1, a.done.length); await a.close();
  const p = await run({ mode: 'practice' }); check(G, 'Practice rounds send nothing', p.done.length === 0, p.done); await p.close();
  // V5.34: "Don't count this device" on stats.html sets giffen-no-stats on the site; the game then sends no pings and loads no beacon.
  const mu = await run({ storage: { 'giffen-no-stats': '1' } }); check(G, 'a device muted on stats.html sends no stats pings and loads no visitor beacon (V5.34)', mu.done.length === 0 && mu.beacon === 0 && !mu.errors.length, { done: mu.done, beacon: mu.beacon, errors: mu.errors }); await mu.close();
  const off = await run({ mutate: AI_OFF }); check(G, 'with the Worker switched off (AI_URL empty) nothing is sent', off.done.length === 0, off.done); await off.close();
  // A failed send (old Worker: 404) is retried on the next load, then stops once accepted.
  const f = await run({ reply: () => 404 }); const st = JSON.parse(f.saved); await f.close();
  // V5.17: a Daily started but not finished is reported once, on a visit 2 or more days later, with how many prompts were answered.
  const lst = JSON.parse(JSON.stringify(st)), key = Object.keys(lst).find(k => /"daily"/.test(lst[k]) && /2026-12-05/.test(lst[k]));
  if (key) { const o = JSON.parse(lst[key]); o.daily['2026-12-05'].done = false; o.daily['2026-12-05'].res = o.daily['2026-12-05'].res.slice(0, 3); lst[key] = JSON.stringify(o); }
  const lv = []; for (const t of ['2026-12-07T18:00:00Z', '2026-12-08T18:00:00Z']) { const g2 = await H.openGame({ time: t, mutate: AI_ON, storage: lv.length ? lv.at(-1).saved : lst }); g2.done = [];
    await g2.page.route('https://static.cloudflareinsights.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await g2.page.route('https://ai.test/**', r => { g2.done.push(r.request().postData()); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' }); });
    await g2.page.reload(); await g2.page.waitForFunction(() => window.__G && __G.Q); await g2.page.waitForTimeout(300);
    lv.push({ done: g2.done, saved: await g2.page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)]))) }); await g2.close(); }
  check(G, 'an unfinished Daily is reported once as {d, e:"left", n: answers} on a visit 2+ days later, then never again (V5.17)', !!key && lv[0].done.includes('{"d":"2026-12-05","e":"left","n":3}') && !lv[1].done.some(b => /"left"/.test(b)), lv.map(x => x.done));
  const f2 = await H.openGame({ time: '2026-12-05T18:00:00Z', mutate: AI_ON, storage: st }); f2.done = [];
  await f2.page.route('https://static.cloudflareinsights.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await f2.page.route('https://ai.test/**', r => { f2.done.push(r.request().postData()); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' }); });
  await f2.page.reload(); await f2.page.waitForFunction(() => window.__G && __G.Q); await f2.page.waitForTimeout(300);
  check(G, 'a completion the Worker did not accept is retried on the next visit (same day or the next)', f2.done.length === 1 && /^\{"d":"2026-12-05","s":0,"t":\[0,0,0,0,0,0,0\],"k":1\}$/.test(f2.done[0]), f2.done);
  await f2.close();
}

// ---------- V5.2 stats page ----------
async function statsPageTests() {
  const G = 'Stats page (V5.2)', fs = require('fs'), path = require('path'), R = f => { try { return fs.readFileSync(path.join(H.ROOT, f), 'utf8'); } catch (e) { return ''; } };
  const page0 = R('stats.html'), idx = R('index.html');
  check(G, 'stats.html exists, noindex, kept out of the sitemap, robots.txt, the game and the service-worker cache', !!page0 && /<meta name="robots" content="noindex, ?nofollow">/.test(page0) && !/stats/.test(R('sitemap.xml')) && /^Disallow:\s*\/stats\.html\s*$/m.test(R('robots.txt')) && !/stats\.html/.test(idx) && !/stats/.test(R('sw.js')), null);
  // V5.34: the only localStorage use is the "Don't count this device" flag (MUTE), never the key.
  const lsUses = page0.match(/localStorage\.\w+\([^)]*\)/g) || [];
  check(G, 'the key is never written to localStorage or put in a URL (source check)', !!page0 && lsUses.length > 0 && lsUses.every(x => /\(MUTE/.test(x)) && !/[?&#]key=/i.test(page0) && /sessionStorage/.test(page0), lsUses);
  const KEY = require('node:crypto').randomUUID(), today = '2026-12-20';
  const open = async ({ stats = 'ok', traffic = 'ok' } = {}) => {
    const g = await H.openGame({ time: '2026-12-20T12:00:00Z' }); g.reqs = [];
    await g.page.route('https://giffen-checker.giffen-game.workers.dev/**', async r => {
      const u = new URL(r.request().url()), auth = r.request().headers().authorization || ''; g.reqs.push({ url: r.request().url(), auth });
      const send = (status, body) => r.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
      if (stats === 'locked') return send(429, { error: 'locked', retryAfterMinutes: 15 });
      if (auth !== 'Bearer ' + KEY) return send(401, { error: 'unauthorised' });
      if (u.pathname === '/stats') return send(200, { days: [{ day: '2026-12-05', completed: 41 }, { day: today, completed: 12 }, { day: '2026-10-01', completed: 99 }] });
      if (u.pathname === '/traffic') return traffic === 'denied' ? send(502, { error: 'cloudflare', detail: 'not authorized for that account' }) : send(200, { days: [{ day: '2026-12-05', visits: 60, views: 150 }, { day: today, visits: 20, views: 31 }] });
      return send(404, {});
    });
    await g.page.goto('http://giffen.test/stats.html'); return g; };
  const login = async (g, k) => { await g.page.fill('#key', k); await g.page.press('#key', 'Enter'); await g.page.waitForTimeout(300); };
  const g = await open();
  check(G, 'asks for the key in a password box and sends nothing before it is entered', (await g.page.getAttribute('#key', 'type')) === 'password' && !g.reqs.length, g.reqs);
  await login(g, 'wrong-key-000000000');
  const msg = await g.page.textContent('[role=alert]').catch(() => '');
  check(G, 'a wrong key gives a friendly message and no data', /didn.t match|not right|wrong key/i.test(msg) && !(await g.page.$('#table tbody tr')), msg);
  await login(g, KEY);
  const st = await g.page.evaluate(k => ({ url: location.href, ls: Object.keys(localStorage).filter(x => (localStorage.getItem(x) || '').includes(k) || x.includes(k)).length, ss: Object.keys(sessionStorage).map(x => sessionStorage.getItem(x)) }), KEY);
  const ok = g.reqs.filter(r => r.auth === 'Bearer ' + KEY);
  check(G, 'the key goes only in the Authorization header, to /stats and /traffic; not in any URL or localStorage, kept in sessionStorage', ok.some(r => r.url.endsWith('/stats')) && ok.some(r => r.url.endsWith('/traffic')) && g.reqs.every(r => !r.url.includes(KEY)) && !st.url.includes(KEY) && st.ls === 0 && st.ss.includes(KEY), { reqs: g.reqs, st });
  const rows = await g.page.$$eval('#table tbody tr', trs => trs.map(tr => [...tr.cells].map(c => c.textContent.trim())));
  const r5 = rows.find(r => r[0].includes('5 Dec')), rT = rows[rows.length - 1];
  check(G, 'table: one row per London day for the last 30 days (21 Nov to 20 Dec): started, finished, visits, page views, shares; 0 where none, – for starts before they were counted (V5.34)', rows.length === 30 && /21 Nov/.test(rows[0][0]) && /20 Dec/.test(rT[0]) && r5 && r5.slice(1).join() === '–,41,60,150,0' && rT.slice(1).join() === '–,12,20,31,0' && rows.filter(r => r.slice(1).join() === '–,0,0,0,0').length === 28, { first: rows[0], r5, last: rT, n: rows.length });
  const charts = await g.page.$$eval('#p-overview svg[role=img]', ss => ss.map(s => ({ label: s.getAttribute('aria-label'), bars: s.querySelectorAll('rect.bar').length, titles: s.querySelectorAll('title').length })));
  check(G, 'Overview: two labelled charts (finished and started; visits and page views), every bar with a hover title', charts.length === 2 && charts.every(c => c.label && c.bars >= 30 && c.titles >= 30) && /finish/i.test(charts[0].label) && /start/i.test(charts[0].label) && /visit/i.test(charts[1].label) && /page view/i.test(charts[1].label), charts);
  const n0 = g.reqs.length; await g.page.reload(); await g.page.waitForTimeout(400);
  check(G, 'reloading in the same tab reloads the data from sessionStorage without retyping', g.reqs.length > n0 && (await g.page.$$('#table tbody tr')).length === 30, g.reqs.length - n0);
  await g.page.click('#forget'); const after = await g.page.evaluate(() => sessionStorage.length);
  check(G, '"Forget key" clears it from the tab and hides the data', after === 0 && !(await g.page.$('#table tbody tr')), after);
  const errs = g.errors.filter(e => !/status of 401/.test(e)); // the browser logs the wrong-key 401 itself
  check(G, 'no console errors on the stats page (apart from the browser noting the wrong-key 401)', !errs.length, errs); await g.close();
  const l = await open({ stats: 'locked' }); await login(l, KEY); const lm = await l.page.textContent('[role=alert]').catch(() => '');
  check(G, 'after too many wrong keys the page says so and when to try again', /too many/i.test(lm) && /15 minutes/.test(lm), lm); await l.close();
  const d = await open({ traffic: 'denied' }); await login(d, KEY); const dm = await d.page.textContent('#trafficNote').catch(() => '');
  const drows = await d.page.$$('#table tbody tr');
  check(G, 'if Cloudflare refuses the visitor query, completions still show and the page names the error and the permission to check', drows.length === 30 && /not authorized for that account/.test(dm) && /Account Analytics/.test(dm), dm); await d.close();
}

// ---------- V5.17 stats page: tabs, players, prompts, answers, past boards ----------
async function statsTabsTests() {
  const G = 'Stats page tabs (V5.17)', KEY = require('node:crypto').randomUUID(), T = '2026-12-20', path = require('path');
  const rules = await import(path.join(H.ROOT, 'worker/leaderboard/rules.mjs')), ids = rules.dailyIds('2026-12-19'), rev = rules.bankVersionFor('2026-12-19');
  const bank = JSON.parse(require('fs').readFileSync(path.join(H.ROOT, 'bank.json'), 'utf8'));
  const rows = [['done', '2026-12-10', '', '', 5, 0, 0], ['done', '2026-12-19', '1', '200-299', 6, 1500, 290], ['done', '2026-12-19', '7-29', '300-399', 4, 1400, 380], ['start', '2026-12-19', '', '', 20, 0, 0], ['share', '2026-12-19', '', '', 3, 0, 0],
    ['ai', '2026-12-19', '', '', 42, 0, 0], ['ai', '2026-12-19', 'daily', '', 30, 0, 0], ['ai', '2026-12-19', 'practice', '', 28, 0, 0], ['join', '2026-12-19', '', '', 5, 1500, 410], ['left', '2026-12-18', '2', '', 4, 0, 0],
    ...[0, 1, 2, 3, 4, 5, 6].map(i => ['tier', '2026-12-19', String(i), i === 3 ? '0' : '5', 10, 0, 0]), ...[0, 1, 2, 3, 4, 5, 6].map(i => ['tier', '2026-12-18', String(i), '2', 1, 0, 0])];
  const g = await H.openGame({ time: T + 'T12:00:00Z' }); g.reqs = [];
  await g.page.route('https://giffen-checker.giffen-game.workers.dev/**', r => { const u = new URL(r.request().url()); g.reqs.push(u.pathname);
    const send = b => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) });
    if (u.pathname === '/stats') return send({ days: [{ day: '2026-12-19', completed: 10 }], rows, aiToday: 7, exactFrom: '2026-12-19' });
    if (u.pathname === '/traffic') return send({ days: [{ day: '2026-12-19', visits: 40, views: 90 }], sources: [{ name: 'www.tiktok.com', visits: 30, views: 60 }, { name: '', visits: 10, views: 30 }], devices: [{ name: 'mobile', visits: 35, views: 80 }], countries: [{ name: 'GB', visits: 40, views: 90 }],
      total: { visits: 50, views: 120 }, w7: { total: { visits: 8, views: 9 }, sources: [{ name: 'www.instagram.com', visits: 8, views: 9 }], devices: [{ name: 'desktop', visits: 8, views: 9 }], countries: [{ name: 'FR', visits: 8, views: 9 }] } });
    if (u.pathname === '/log') return send({ items: [{ rev, prompt: ids[0], h: 'x', answer: 'A <b>brand</b> new answer', verdict: 'new', listed: null, at: '2026-12-21T10:00:00.000Z' }, { rev, prompt: ids[0], h: 'x', answer: 'already reviewed', verdict: 'new', listed: null, at: '2026-12-09T10:00:00.000Z' }, { rev, prompt: 240, h: 'x', answer: 'Wallet', verdict: 'new', listed: null, at: '2026-12-21T10:00:00.000Z' }], cursor: null });
    return send({}); });
  await g.page.route('https://giffen-leaderboard.giffen-game.workers.dev/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"entries":[]}' }));
  await g.page.goto('http://giffen.test/stats.html'); await g.page.fill('#key', KEY); await g.page.press('#key', 'Enter'); await g.page.waitForTimeout(500);
  const tabs = await g.page.$$eval('[role=tab]', b => b.map(x => [x.textContent, x.getAttribute('aria-selected'), x.tabIndex]));
  check(G, 'six tabs (Overview, Players, V5.36 Google, Prompts, Answers, Leaderboard); Overview open, only the open tab in the Tab order', tabs.map(t => t[0]).join() === 'Overview,Players,Google,Prompts,Answers,Leaderboard' && tabs.filter(t => t[1] === 'true').length === 1 && tabs[0][1] === 'true' && tabs.filter(t => t[2] === 0).length === 1, tabs);
  check(G, 'Overview tiles: finished, started, finish rate against visits', (await g.page.textContent('#tDone')) === '15' && (await g.page.textContent('#tStart')) === '20' && (await g.page.textContent('#tRate')) === '25%', null);
  // V5.34: rates compare only days with both numbers: 5 finishes on 10 Dec, before starts or visits were counted, are left out of both.
  const ov = await g.page.evaluate(() => ({ c: document.getElementById('cRate').textContent, dots: document.querySelectorAll('#chart1 circle').length, line: document.querySelectorAll('#chart1 polyline').length, ex: document.getElementById('exactNote').textContent }));
  check(G, 'Overview (V5.34): started-to-finished rate uses only days since starts were counted; the Started line starts there (a gap, not 0s); exact-from date named', /^50% of started Dailies were finished \(10 of 20, from 19 Dec\)$/.test(ov.c) && ov.dots === 2 && ov.line === 1 && /exact from 19 Dec/.test(ov.ex), ov);
  await g.page.focus('#t-overview'); await g.page.keyboard.press('ArrowRight');
  const kb = await g.page.evaluate(() => ({ hash: location.hash, focus: document.activeElement.id, shown: [...document.querySelectorAll('[role=tabpanel]')].filter(p => !p.hidden).map(p => p.id) }));
  check(G, 'arrow keys move between tabs, show one panel and put it in the address (#players)', kb.hash === '#players' && kb.focus === 't-players' && kb.shown.join() === 'p-players', kb);
  const pl = await g.page.evaluate(() => ({ src: document.getElementById('sources').textContent, dev: document.getElementById('devices').textContent, co: document.getElementById('countries').textContent, st: document.getElementById('streaks').textContent, sh: document.getElementById('tShareRate').textContent, ev: document.querySelectorAll('#events tbody tr').length }));
  check(G, 'Players: sources named (TikTok, no referrer), phones, countries by name, streak bands, shares per 100 finishes, event table', /TikTok/.test(pl.src) && /No referrer/.test(pl.src) && /Phone/.test(pl.dev) && /United Kingdom/.test(pl.co) && /First day of a streak\s*6/.test(pl.st) && /7 to 29 days in a row\s*4/.test(pl.st) && pl.sh === '30' && pl.ev >= 1, pl);
  // V5.34: percentages are of all visits (the rest as "Other"); the lists follow the Period picker (7 days, else Cloudflare's 31).
  const ev = await g.page.$$eval('#events tbody tr', trs => trs.map(tr => [...tr.cells].map(c => c.textContent.trim())));
  check(G, 'Players (V5.34): sources as a share of all visits with an "Other" row; event days count only days since the first finish', /TikTok\s*30 · 60%/.test(pl.src) && /Other\s*10 · 20%/.test(pl.src) && ev.reduce((n, r) => n + +r[1], 0) === 11, { src: pl.src, ev });
  await g.page.selectOption('#range', '7'); await g.page.waitForTimeout(100);
  const p7 = await g.page.evaluate(() => ({ src: document.getElementById('sources').textContent, co: document.getElementById('countries').textContent, n: document.getElementById('srcNote').textContent }));
  check(G, 'Players (V5.34): "Last 7 days" shows that week\'s sources, devices and countries', /Instagram/.test(p7.src) && !/TikTok/.test(p7.src) && /France/.test(p7.co) && /^Last 7 days/.test(p7.n), p7);
  await g.page.selectOption('#range', '30');
  await g.page.click('#t-prompts'); await g.page.waitForTimeout(200);
  const pr = await g.page.$$eval('#prompts tbody tr', trs => trs.map(tr => [...tr.cells].map(c => c.textContent.trim())));
  check(G, 'Prompts: the latest Daily with its seven real prompt texts, average points, share with no score, hardest flagged', pr.length === 7 && pr[0][1].startsWith(bank.revs[rev][ids[0]].q) && pr[3][3] === '100%' && /Hardest/.test(pr[3][1]) && pr[0][3] === '0%' && pr[0][4] === '100%', pr);
  const smp = await g.page.evaluate(() => document.getElementById('pSample').hidden); // 19 Dec is exact (exactFrom)
  check(G, 'Prompts (V5.21): each row says how many finished Dailies it is based on; no small-sample warning at 10', pr.every(r => r[5] === '10') && smp, { pr, smp });
  await g.page.selectOption('#pday', '2026-12-18'); await g.page.waitForTimeout(100);
  const few = await g.page.evaluate(() => ({ hidden: document.getElementById('pSample').hidden, text: document.getElementById('pSample').textContent, n: [...document.querySelectorAll('#prompts tbody tr')].map(tr => tr.cells[5].textContent) }));
  check(G, 'Prompts (V5.21): a Daily with only 1 finish warns that one player can swing a whole row', !few.hidden && /Only 1 finished Daily so far/.test(few.text) && few.n.every(x => x === '1'), few);
  check(G, 'Prompts (V5.34): a day before exact counting says its rows come from a sample', /Cloudflare sample/.test(few.text) && /exact from 19 Dec/.test(few.text), few.text);
  const left18 = await g.page.textContent('#left');
  await g.page.selectOption('#pday', '2026-12-19');
  const pp = await g.page.evaluate(() => [document.getElementById('spread').textContent, document.getElementById('left').textContent]);
  check(G, 'Prompts: score spread for that Daily, and where that Daily\'s unfinished games stopped (V5.34: per Daily, and "reported from" for the last two days)', /200 to 299 points\s*6/.test(pp[0]) && /Stopped after 2 of 7\s*4/.test(left18) && /reported from 21 Dec/.test(pp[1]) && !/Stopped after 2 of 7\s*4/.test(pp[1]), { pp, left18 });
  await g.page.click('#t-answers'); await g.page.waitForTimeout(300);
  const an = await g.page.evaluate(() => ({ rows: [...document.querySelectorAll('#newAnswers tbody tr')].map(tr => [...tr.cells].map(c => c.textContent)), html: document.querySelector('#newAnswers tbody').innerHTML, note: document.getElementById('aiNote').textContent, logNote: document.getElementById('logNote').textContent, bars: document.querySelectorAll('#chart3 rect.bar').length }));
  check(G, 'Answers (V5.18, V5.39): answers logged before the last review, and that review\'s 21 Dec answers, are hidden, and the note says how many', an.rows.length === 1 && /2 older answers, already reviewed \(up to 21 Dec\), are hidden/.test(an.logNote), an.logNote);
  check(G, 'Answers: AI checks chart and today\'s count; new answers listed with the prompt text, as text (no HTML injected)', an.bars === 30 && /Today so far: 7/.test(an.note) && an.rows.length === 1 && an.rows[0][1] === bank.revs[rev][ids[0]].q && an.rows[0][2] === 'A <b>brand</b> new answer' && !/<b>/.test(an.html) && g.reqs.includes('/log'), an);
  const md = await g.page.textContent('#aiModes');
  check(G, 'Answers (V5.42): AI checks by mode, with checks from older pages as "Mode not sent"', /Daily\s*30 · 30%/.test(md) && /Practice\s*28 · 28%/.test(md) && /Margin Call\s*0/.test(md) && /Mode not sent\s*42 · 42%/.test(md), md);
  await g.page.click('#t-board'); await g.page.waitForTimeout(200);
  const pb = await g.page.$$eval('#pastBoard tbody tr', trs => trs.map(tr => [...tr.cells].map(c => c.textContent.trim())));
  check(G, 'Leaderboard: past boards with players, top and average score', pb.length === 1 && /19 Dec/.test(pb[0][0]) && pb[0].slice(1).join() === '5,410,300', pb);
  await g.page.selectOption('#range', '7'); await g.page.click('#t-overview'); await g.page.waitForTimeout(200);
  check(G, 'the period picker changes every view (7 days: 7 rows, 7 bars)', (await g.page.$$('#table tbody tr')).length === 7 && (await g.page.$$('#chart1 rect.bar')).length === 7, null);
  await g.page.reload(); await g.page.waitForTimeout(500);
  check(G, 'reloading keeps the open tab from the address', await g.page.evaluate(() => !document.getElementById('p-overview').hidden && document.getElementById('t-overview').getAttribute('aria-selected') === 'true'), null);
  // V5.34: "Don't count this device" sets (and clears) the flag the game reads.
  await g.page.click('#mute'); const m1 = await g.page.evaluate(() => [localStorage.getItem('giffen-no-stats'), document.getElementById('mute').getAttribute('aria-pressed'), document.getElementById('muteNote').textContent]);
  await g.page.click('#mute'); const m2 = await g.page.evaluate(() => [localStorage.getItem('giffen-no-stats'), document.getElementById('mute').textContent]);
  check(G, '"Don\'t count this device" sets the game\'s giffen-no-stats flag, says so, and can be undone (V5.34)', m1[0] === '1' && m1[1] === 'true' && /isn.t counted/.test(m1[2]) && m2[0] === null && /Don.t count this device/.test(m2[1]), { m1, m2 });
  const errs = g.errors.filter(e => !/status of 401/.test(e));
  check(G, 'no console errors while using every tab', !errs.length, errs); await g.close();
}

// ---------- V5.36 stats page: Google tab (Search Console through the checker's /search) ----------
async function statsSearchTests() {
  const G = 'Stats page Google tab (V5.36)', KEY = require('node:crypto').randomUUID(), T = '2026-12-20';
  const open = async mode => {
    const g = await H.openGame({ time: T + 'T12:00:00Z' }); g.reqs = [];
    await g.page.route('https://giffen-checker.giffen-game.workers.dev/**', r => { const u = new URL(r.request().url()); g.reqs.push(u.pathname + u.search);
      const send = (st, b) => r.fulfill({ status: st, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(b) });
      if (u.pathname === '/stats') return send(200, { days: [{ day: '2026-12-19', completed: 10 }] });
      if (u.pathname === '/traffic') return send(200, { days: [] });
      if (u.pathname !== '/search') return send(200, {});
      if (mode === 'setup') return send(503, { error: 'setup', detail: 'set the GSC_CLIENT_ID, GSC_CLIENT_SECRET and GSC_REFRESH_TOKEN secrets' });
      if (mode === 'denied') return send(502, { error: 'google', status: 403, detail: 'User does not have sufficient permission for site.', site: 'https://giffen-game.github.io/' });
      if (mode === 'expired') return send(502, { error: 'google', stage: 'sign-in', detail: 'invalid_grant: Token has been expired or revoked.', site: 'https://giffen-game.github.io/' });
      const n = +u.searchParams.get('days');
      return send(200, { site: 'https://giffen-game.github.io/', days: [{ day: '2026-12-19', clicks: 4, impressions: 100, position: 6 }, { day: '2026-12-18', clicks: 1, impressions: 100, position: 10 }, { day: '2026-11-10', clicks: 1, impressions: 50, position: 20 }],
        queries: n === 7 ? [{ name: 'seven day search', clicks: 1, impressions: 9, position: 3 }] : [{ name: 'giffen <b>game</b>', clicks: 3, impressions: 40, position: 1.2 }, { name: 'a level economics game', clicks: 2, impressions: 60, position: 7.5 }],
        pages: [{ name: 'https://giffen-game.github.io/answers/', clicks: 2, impressions: 70, position: 9 }] }); });
    await g.page.route('https://giffen-leaderboard.giffen-game.workers.dev/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"entries":[]}' }));
    await g.page.goto('http://giffen.test/stats.html'); await g.page.fill('#key', KEY); await g.page.press('#key', 'Enter'); await g.page.waitForTimeout(400); return g; };
  const g = await open('ok');
  check(G, 'Google search data is only asked for when the Google tab opens', !g.reqs.some(x => x.startsWith('/search')), g.reqs);
  await g.page.click('#t-search'); await g.page.waitForTimeout(300);
  const v = await g.page.evaluate(() => ({ hash: location.hash, t: ['gClicks', 'gImpr', 'gCtr', 'gPos', 'cgClicks'].map(id => document.getElementById(id).textContent), msg: document.getElementById('gscMsg').textContent,
    q: [...document.querySelectorAll('#gQueries tbody tr')].map(tr => [...tr.cells].map(c => c.textContent)), html: document.querySelector('#gQueries tbody').innerHTML, p: [...document.querySelectorAll('#gPages tbody tr')].map(tr => tr.cells[0].textContent),
    svg: (s => s && [s.getAttribute('aria-label'), s.querySelectorAll('rect.bar').length])(document.querySelector('#gChart svg[role=img]')), note: document.getElementById('gscNote').textContent }));
  check(G, 'tiles: clicks, times shown, share clicked, impressions-weighted average position, change on the previous 30 days', v.hash === '#search' && v.t.join('|') === '5|200|3%|8.0|▲ +400% on the previous 30 days' && !v.msg, v);
  check(G, 'top searches (as text, no HTML injected) and top pages (path only), a labelled 30-day chart, and a note on Google\'s delay and privacy', v.q.length === 2 && v.q[0].join('|') === 'giffen <b>game</b>|3|40|1.2' && !/<b>/.test(v.html) && v.p.join() === '/answers/' && v.svg && /Google/.test(v.svg[0]) && v.svg[1] === 30 && /2 to 3 days/.test(v.note), v);
  check(G, 'asked the checker for the chosen period with the key in the header only', g.reqs.includes('/search?days=30') && g.reqs.every(x => !x.includes(KEY)), g.reqs);
  await g.page.selectOption('#range', '7'); await g.page.waitForTimeout(300);
  const q7 = await g.page.$$eval('#gQueries tbody tr', trs => trs.map(tr => tr.cells[0].textContent));
  check(G, 'changing the period fetches that period', g.reqs.includes('/search?days=7') && q7.join() === 'seven day search' && (await g.page.$$('#gChart rect.bar')).length === 7, { reqs: g.reqs, q7 });
  await g.page.selectOption('#range', '30'); await g.page.waitForTimeout(200);
  check(G, 'going back to a period already loaded doesn\'t ask again', g.reqs.filter(x => x === '/search?days=30').length === 1, g.reqs);
  await g.page.click('#t-players'); await g.page.keyboard.press('ArrowRight');
  check(G, 'the Google tab sits between Players and Prompts for the arrow keys', await g.page.evaluate(() => document.activeElement.id === 't-search' && !document.getElementById('p-search').hidden), null);
  for (const w of [390, 1280]) { await g.page.setViewportSize({ width: w, height: 900 }); const ov = await g.page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(G, `no sideways scrolling at ${w} px`, ov <= 0, ov); }
  check(G, 'no console errors on the Google tab', !g.errors.length, g.errors); await g.close();
  const s = await open('setup'); await s.page.click('#t-search'); await s.page.waitForTimeout(300);
  const sm = await s.page.evaluate(() => [document.getElementById('gscMsg').textContent, document.getElementById('gscData').hidden, document.getElementById('gscMsg').getAttribute('role')]);
  check(G, 'before the Google key is added, the tab says how to set it up (and hides the empty numbers)', /Not set up yet/.test(sm[0]) && /SETUP-AI-CHECKER/.test(sm[0]) && /V5\.37/.test(sm[0]) && /GSC_REFRESH_TOKEN/.test(sm[0]) && !/GSC_KEY/.test(sm[0]) && sm[1] && sm[2] === 'status', sm);
  await s.page.click('#t-overview'); await s.page.waitForTimeout(100);
  check(G, 'the other tabs still work when Google is not set up', (await s.page.$$('#table tbody tr')).length === 30, null); await s.close();
  const d = await open('denied'); await d.page.click('#t-search'); await d.page.waitForTimeout(300);
  const dm = await d.page.textContent('#gscMsg');
  check(G, 'if Google refuses the site (V5.37), the tab shows Google\'s words and says to make the token as the property\'s owner (no user to add)', /sufficient permission/.test(dm) && /owns https:\/\/giffen-game\.github\.io\//.test(dm) && !/Restricted|service account|as a user/i.test(dm), dm); await d.close();
  const x = await open('expired'); await x.page.click('#t-search'); await x.page.waitForTimeout(300);
  const xm = await x.page.textContent('#gscMsg');
  check(G, 'if Google refuses the saved sign-in (V5.37), the tab says the refresh token expired, how to replace it, and about Testing apps', /refused the saved sign-in/.test(xm) && /expired or was revoked/.test(xm) && /GSC_REFRESH_TOKEN/.test(xm) && /Testing/.test(xm), xm); await x.close();
}

(async () => {
  const t0 = Date.now();
  try {
    if (process.env.ONLY === 'p1') { const g = await H.openGame({ time: NOON('2026-12-03') }); await g.page.evaluate(PAGE_HELPERS); await matcherTests(g.page); await dailyTests(g.page); await p1BankTests(g.page); await p1RotationTests(g.page); await p1ShareSweep(g.page); await p1SearchPagesTests(g.page); await g.close(); await p1FrozenRevs(); await p1ScheduleFrozen(); await p1SiteTests(); await p1UiTests(); throw 'ONLY'; }
    if (process.env.ONLY === 'class') { await classModeTests(); throw 'ONLY'; }
    if (process.env.ONLY === 'wrapped') { await wrappedTests(); throw 'ONLY'; }
    if (process.env.ONLY === 'handmade') { await handMadeTests(); throw 'ONLY'; }
    if (process.env.ONLY === 'chart') { await liftTests(); throw 'ONLY'; }
    if (process.env.ONLY === 'audit') { await auditFixes(); await auditFixes2(); throw 'ONLY'; }
    if (process.env.ONLY === 'ai') { await aiTests(); await statsTests(); await statsPageTests(); await statsTabsTests(); await statsSearchTests(); const W = await import('./worker.test.mjs'); for (const r of await W.run()) check('AI checker: Worker (mocked API)', r.name, r.ok, r.detail); throw 'ONLY'; }
    const g = await H.openGame({ time: NOON('2026-12-03') });
    await g.page.evaluate(PAGE_HELPERS);
    const now = await matcherTests(g.page);
    // Label each failure: did V4.1 (the version the brief's 23 extra cases were written for) pass it?
    const v41 = require('child_process').execSync(`git -C ${H.ROOT} log --format=%h -S"GAME_VERSION='4.1'" -- index.html`).toString().trim().split('\n').pop();
    const old = await H.openGame({ rev: v41, time: NOON('2026-12-03') }); await old.page.evaluate(PAGE_HELPERS);
    const then = await matcherTests(old.page, null, true); await old.close();
    now.forEach((r, i) => { if (!r.ok) REVIEW.push(`${r.name}: ${then[i].ok ? 'REGRESSION (passed in V4.1 ' + v41 + ')' : 'also failed in V4.1'}`); });
    await distinctTests(g.page);
    await historicalMatchTests(g.page);
    await matcherTests(g.page, 'P0-1 purpose clauses', false, CASES.P0_1);
    await matcherTests(g.page, 'P0-2 opposites cross-accepted', false, CASES.P0_2);
    await purposeSweep(g.page);
    await oppositeSweep(g.page);
    await sweepTests(g.page);
    await scoringTests(g.page);
    await dailyTests(g.page);
    await p1BankTests(g.page);
    await matcherTests(g.page, 'V4.9 answers (bank revision 6)', false, CASES.AIV49);
    await matcherTests(g.page, 'V5.3 answers (bank revision 6)', false, CASES.AIV53);
    await matcherTests(g.page, 'V5.4 answers (bank revision 6)', false, CASES.AIV54);
    await matcherTests(g.page, 'V5.6 answers (bank revision 6)', false, CASES.AIV56);
    await matcherTests(g.page, 'V5.9 answers (bank revision 6)', false, CASES.AIV59);
    await matcherTests(g.page, 'V5.19 audit', false, CASES.AIV519);
    await matcherTests(g.page, 'V5.18 answers (bank revision 6)', false, CASES.AIV518);
    await matcherTests(g.page, 'V5.35 answers (bank revision 6)', false, CASES.AIV535);
    await matcherTests(g.page, 'V5.39 answers (bank revision 6)', false, CASES.AIV539);
    await matcherTests(g.page, 'V5.40 score review (bank revision 6)', false, CASES.AIV540);
    await matcherTests(g.page, 'V5.41 everyday answers (bank revision 6)', false, CASES.AIV541);
    { const r = await g.page.evaluate(() => { const G = __G, W = G.V6_WORDING, ids = Object.keys(W).map(Number), B5 = G.bankFor(5), gone = [355, 285, 286];
        const wrong6 = ids.filter(id => G.Q[id].q !== W[id]), same5 = ids.filter(id => B5[id].q === W[id]), act = G.ACTIVE.filter(q => gone.includes(q.id)).map(q => q.id);
        const bad = []; for (const id of ids) for (const a of G.Q[id].ans) { const m = G.match(a.name, G.Q[id]); if (!m || m.want || m.a !== a) bad.push(id + ' ' + a.name); }
        const drawn = []; for (let k = '2027-01-01'; k <= '2028-12-31'; k = G.shiftKey(k, 1)) for (const id of G.dailyIds(k)) if (gone.includes(id)) drawn.push(k + ':' + id);
        const dec = []; for (let k = '2026-12-01'; k <= '2026-12-31'; k = G.shiftKey(k, 1)) dec.push(G.bankVersionFor(k));
        return { n: ids.length, wrong6, same5, act, bad: bad.slice(0, 10), drawn: drawn.slice(0, 5), decRev: [...new Set(dec)] }; });
      const G = 'V5.10 prompt wording audit';
      check(G, `rev 6 shows the new wording on all ${r.n} reworded prompts`, r.n === 26 && !r.wrong6.length, r.wrong6);
      check(G, 'rev 5 carries the new wording too (freeze exception), and December still plays rev 5', r.n === 26 && r.same5.length === 26 && !r.decRev.includes(6), r);
      check(G, 'every listed answer on the reworded prompts is still accepted at its own tier', !r.bad.length, r.bad);
      const d = await g.page.evaluate(async () => { const G = __G, out = {}; const bank = await (await fetch('bank.json')).json();
        for (const [k, id] of [['2026-12-05', 435], ['2026-12-08', 368], ['2026-12-08', 391], ['2026-12-12', 228], ['2026-12-29', 297]]) {
          const ids = G.dailyIds(k), q = G.shownQ(G.bankFor(5)[id], k), e = bank.revs[5].find(x => x.id === id);
          out[k + ':' + id] = { inDaily: ids.includes(id), shown: q.q, new: G.V6_WORDING[id], ai: G.aiSig(q), bank: e.h, bankQ: e.q }; }
        return out; });
      const ok = (k, wantNew) => { const x = d[k]; return x.inDaily && (x.shown === x.new) === wantNew && x.ai === x.bank && x.bankQ === x.new; };
      check(G, 'Dailies before 9 Dec keep the wording they were played with (435 on 5 Dec, 368 and 391 on 8 Dec)', ok('2026-12-05:435', false) && ok('2026-12-08:368', false) && ok('2026-12-08:391', false), d);
      check(G, 'Dailies from 9 Dec show the new wording (first: 228 on 12 Dec)', ok('2026-12-12:228', true) && ok('2026-12-29:297', true), d);
      check(G, 'the AI checker always gets the new wording: every Daily signs with the rev-5 entry in bank.json', Object.values(d).every(x => x.ai === x.bank && x.bankQ === x.new), d);
      for (const [k, id, wantNew] of [['2026-12-08', 368, false], ['2026-12-12', 228, true]]) { const g2 = await H.openGame({ time: k + 'T10:00:00Z' });
        const x = await g2.page.evaluate(id => { const d = document.getElementById('intro'); if (d?.open) d.close(); __G.start('daily'); const q = __G.S.list.find(q => q.id === id); return { has: !!q, shown: q && q.q, new: __G.V6_WORDING[id], dom: document.body.innerText.includes(q && q.q) }; }, id);
        check(G, `playing the ${k} Daily shows the ${wantNew ? 'new' : 'old'} wording for prompt ${id}`, x.has && (x.shown === x.new) === wantNew, x); await g2.close(); }
      check(G, '355, 285 and 286 are out of Practice and never drawn for a Daily from 1 Jan 2027 (two years checked)', !r.act.length && !r.drawn.length, r); }
    { const r = await g.page.evaluate(() => { const q6 = __G.Q[156], q5 = __G.bankFor(5).find(q => q.id === 156);
        return { list: q6.ans.map(a => a.name + ':' + a.tier), closed6: __G.aiBlocked(q6, 'vietnam'), closed5: __G.aiBlocked(q5, 'vietnam'), n5: q5.ans.length, saudi5: q5.ans.some(a => a.name === 'Saudi Arabia'), miss: __G.V6_MISS.filter(x => /^156 /.test(x)) }; });
      const want = 'United States:1,Germany:1,Netherlands:1,China:2,France:2,Ireland:2,Spain:2,Belgium:2,Switzerland:3,Italy:3,India:3,Norway:3,Sweden:3,Canada:3,Japan:4,Poland:4,Hong Kong:4,Singapore:4,Turkey:4,Luxembourg:4,United Arab Emirates:5,Australia:5,Denmark:5,South Korea:5,South Africa:5';
      check('V5.9 q156 ranked list', 'rev 6 lists exactly the ONS top 25 by total trade, in rank order, tiered by rank', r.list.join(',') === want && !r.miss.length, r);
      check('V5.9 q156 ranked list', 'the AI checker is never asked on q156 in rev 6 (countries outside the top 25 are wrong)', r.closed6 === true, r.closed6);
      check('V5.9 q156 ranked list', 'rev 5 (frozen Dailies before 1 Jan) is unchanged and still open to the checker', r.closed5 === false && r.n5 === 23 && r.saudi5, r); }
    { const r5 = await g.page.evaluate(() => [['weight-loss drugs', 16], ['bubble burst', 131], ['microfinance', 231], ['yachts', 82], ['immigration', 126], ['ulez', 260], ['semiconductor foundry', 271], ['use as medium of exchange', 319]].map(([a, id]) => { const m = __G.match(a, __G.bankFor(5)[id]); return m && !m.want; }));
      check('V5.4 answers (bank revision 6)', 'revision 5 (today\'s Daily) is unchanged: the V5.4 answers are not listed there', r5.every(x => !x), r5); }
    { const r5 = await g.page.evaluate(() => [['review bombing', 358], ['herd trading', 179], ['larger consumer base', 426]].map(([a, id]) => __T.verdict(a, __G.bankFor(5)[id]).kind));
      check('V5.3 answers (bank revision 6)', 'revision 5 (today\'s Daily) is unchanged: the V5.3 spellings are not listed there', r5.every(k => k !== 'hit'), r5); }
    { const r5 = await g.page.evaluate(() => [['food shortages', 424], ['tariffs', 145], ['peat', 62], ['linda yueh', 442], ['nigeria', 193], ['christmas goods', 253], ['wealth hoarding', 414], ['toys', 240]].map(([a, id]) => __T.verdict(a, __G.bankFor(5)[id]).kind));
      check('V5.18 answers (bank revision 6)', 'revision 5 (December Dailies) is unchanged: the V5.18 answers and spellings are not listed there', r5.every(k => k !== 'hit'), r5); }
    { const r5 = await g.page.evaluate(() => [['monetary overhang', 36], ['bale wrapper', 246], ['fortnite', 256], ['mortgage', 161], ['bread', 15], ['insider trading', 204], ['ebitda', 106], ['strava', 266]].map(([a, id]) => __T.verdict(a, __G.bankFor(5)[id]).kind));
      check('V5.35 answers (bank revision 6)', 'revision 5 (December Dailies) is unchanged: the V5.35 answers and spellings are not listed there', r5.every(k => k !== 'hit'), r5); }
    { const r5 = await g.page.evaluate(() => [['basis risk', 403], ['wallet', 240], ['botond koszegi', 171], ['crowdfunding', 197], ['pear', 239], ['interoperability', 66], ['cost of living', 388], ['methane', 96]].map(([a, id]) => __T.verdict(a, __G.bankFor(5)[id]).kind));
      check('V5.39 answers (bank revision 6)', 'revision 5 (December Dailies) is unchanged: the V5.39 answers and spellings are not listed there', r5.every(k => k !== 'hit'), r5); }
    { const r5 = await g.page.evaluate(() => [['brexit', 36], ['gin and tonic', 61], ['primark', 15], ['climate change', 8], ['vat', 145], ['making money', 87], ['museum', 256], ['reviews', 360]].map(([a, id]) => __T.verdict(a, __G.bankFor(5)[id]).kind));
      check('V5.41 everyday answers (bank revision 6)', 'revision 5 (December Dailies) is unchanged: the V5.41 answers and spellings are not listed there', r5.every(k => k !== 'hit'), r5); }
    { const r = await g.page.evaluate(() => { const G = __G, t = (r, id, n) => G.bankFor(r)[id].ans.find(a => a.name === n)?.tier;
        // Practice results saved before the review, two of them under names that changed.
        const saved = [[187, 'Opportunity cost for donor taxpayers', 5, 100], [70, 'Remote working', 5, 100], [172, 'Fear of missing out', 5, 100], [259, 'Inelastic supply', 1, 10], [161, 'Gold', 4, 70]].map(([id, n, tier, p]) => {
          const a = G.bankFor(5)[id].ans.find(a => a.name === n), old = { id, i: n, a: a.idx, n, t: tier, p }, now = G.pack(G.unpack(old, null, 0, 7, 6)); return Object.keys(old).every(k => now[k] === old[k]); });
        return { r5: [t(5, 187, 'Opportunity cost for donor taxpayers'), t(5, 131, 'Falling money supply'), t(5, 259, 'Inelastic supply'), t(5, 70, 'Remote working')], saved, blocked5: G.aiBlocked(G.bankFor(5)[172], 'fomo'), blocked6: G.aiBlocked(G.Q[172], 'fomo'), way5: G.aiBlocked(G.bankFor(5)[221], 'gain of confidence') }; });
      const S = 'V5.40 score review (bank revision 6)';
      check(S, 'revision 5 (December Dailies) keeps its scores and wordings', r.r5.join() === '5,5,1,5' && !r.blocked5 && r.blocked6 && !r.way5, r);
      check(S, 'results saved before the review keep their name, tier and points, including the three renamed answers', r.saved.every(Boolean), r.saved); }
    check('V4.9 answers (bank revision 6)', 'every revision-6 addition, alias and split found its answer (V6_MISS empty)', !(await g.page.evaluate(() => __G.V6_MISS.length)), await g.page.evaluate(() => __G.V6_MISS));
    await p1RotationTests(g.page);
    await p1ShareSweep(g.page);
    await p1SearchPagesTests(g.page);
    await g.close();
    await p1FrozenRevs();
    await p1ScheduleFrozen();
    await p1SiteTests();
    await p1UiTests();
    await resultLayoutTests();
    await handMadeTests();
    await homeCardTests();
    await classModeTests();
    await wrappedTests();
    await contrarianUI();
    await auditFixes();
    await auditFixes2();
    await aiTests();
    await statsTests();
    await statsPageTests(); await statsTabsTests(); await statsSearchTests();
    { const W = await import('./worker.test.mjs'); for (const r of await W.run()) check('AI checker: Worker (mocked API)', r.name, r.ok, r.detail); }
    await scheduleVsDeployed();
    await scheduleMutation();
    await streakMonotonic();
    await timezoneTests();
    await inAppRollover();
    await midnightStraddle();
    await flowTests();
    await practiceShortcutTests();
    await liftTests();
    await fxTests();
    await migrationTests();
    await historyTests();
  } catch (e) { if (e !== 'ONLY') check('Harness', 'suite ran to completion', false, String(e.stack || e)); }
  await H.closeAll();
  if (REVIEW.length) { console.log('\n## For human review (not counted as failures)'); for (const l of REVIEW) console.log('  - ' + l); }
  const fails = H.report(require('path').join(__dirname, 'last-run.json'));
  console.log(`(${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  process.exit(fails ? 1 : 0);
})();
