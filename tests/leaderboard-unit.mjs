// Leaderboard Worker logic without Wrangler: nickname filter, live answer bank, owner removal.
// node tests/leaderboard-unit.mjs
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID, createHash } from 'node:crypto';
import bundled from '../bank.json' with { type: 'json' };
import { DailyBoard, nicknameOk, currentBank, resetBank, economicsName, NAME_PARTS } from '../worker/leaderboard/worker.mjs';
import { dailyIds, eventFor, evPts, bankVersionFor } from '../worker/leaderboard/rules.mjs';

// Nicknames
for (const n of ['MarginalMaya', 'Adam S', 'econ_fan-12', 'Scunthorpe Sam', 'Essex Analyst', 'Tycoon', 'Pakistan 1', 'Dickens', 'Grapes',
  'Therapist', 'Marvin Gaye', 'Gary B', 'Trader 2026', 'Class 12B', 'Hoover', 'Diesel', 'Snape', 'Discordant', 'Keynes', 'Osama K', 'Skill Issue', 'Skill Allocator', 'Killer Whale', 'a1b2c3d4e5f6', 'Gaynor', 'Mongolia', 'Diego', 'Cumbria'])
  assert.ok(nicknameOk(n), 'should allow ' + n);
for (const n of ['F_u_u_c_k', 'sh1t lord', 'b1tch', 'n1gga', 'hitler2', 'dick', 'Big Cock', 'r3tard', 'whore', 'x', '<tag>',
  'KYS', 'k y s', 'kill yourself', 'K1ll urself', 'ur gay', 'slag', 'mong', 'incel', 'cnut', 'fck you', '07700900123', '07700 900123', 'jake 01022009', 'snap jake07', 'insta jake', 'kill all jews', 'send nudes', 'suck my'])
  assert.ok(!nicknameOk(n), 'should block ' + n);

// Fake Durable Object storage on node:sqlite
function fakeCtx() {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...a) { const st = db.prepare(q); const rows = /^\s*(SELECT|PRAGMA)/i.test(q) ? st.all(...a) : (st.run(...a), []); return { toArray: () => rows, one: () => rows[0] }; } };
  return { storage: { sql, getAlarm: async () => null, setAlarm: async () => {}, deleteAll: async () => {} } };
}
const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const ids = dailyIds(date), rev = bankVersionFor(date);

// Live bank: an answer added to the live bank.json verifies without a redeploy; a failed fetch falls back to the bundled copy.
const q0 = bundled.revs[rev][ids[0]];
const liveBank = JSON.parse(JSON.stringify(bundled));
liveBank.revs[rev][ids[0]].ans.push(['Brand new answer', 5]);
let fetchMode = 'live';
globalThis.fetch = async () => fetchMode === 'live' ? new Response(JSON.stringify(liveBank)) : new Response('', { status: 500 });
resetBank();
assert.ok((await currentBank()).revs[rev][ids[0]].ans.some(a => a[0] === 'Brand new answer'));
fetchMode = 'down'; resetBank();
assert.equal(await currentBank(), bundled);
fetchMode = 'live'; resetBank();

const pts = [], env = { ADMIN_KEY: 'k-' + randomUUID() + '\n ', CHECKER: null, STATS: { writeDataPoint: p => pts.push(p) } };
const board = new DailyBoard(fakeCtx(), env);
const call = async (action, data = {}) => { const r = await board.fetch(new Request('https://board/', { method: 'POST', body: JSON.stringify({ action, date, peer: '1.2.3.4', ...data }) })); return { status: r.status, body: await r.json() }; };

async function play(name, useNew, c = call) {
  const secret = randomUUID(), salt = randomUUID();
  const record = ids.map((id, i) => {
    const [answer, tier] = useNew && i === 0 ? ['Brand new answer', 5] : bundled.revs[rev][id].ans[0];
    return { id, answer, tier, newAnswer: false };
  });
  const score = record.reduce((n, x, i) => n + evPts(eventFor(date), x.tier, i, 7), 0);
  assert.equal((await c('seal', { secret, slot: 0, proof: null })).status, 200);
  for (const [i, x] of record.entries()) {
    const proof = createHash('sha256').update(JSON.stringify([salt, date, i, x.id, x.answer, x.tier, x.newAnswer])).digest('hex');
    assert.equal((await c('seal', { secret, slot: i + 1, proof })).status, 200);
  }
  return { secret, salt, record, score, name };
}
const a = await play('Live Bank Player', true);
const joinedA = await call('join', a);
assert.equal(joinedA.status, 200, JSON.stringify(joinedA.body));
assert.equal(joinedA.body.mine.score, a.score);

const b = await play('Rude Name');
assert.equal((await call('join', { ...b, name: 'sh1t lord' })).status, 400);
assert.equal((await call('join', b)).status, 200);
// V5.17: each new entry is counted for the stats page (date and score only); a repeat join is not.
assert.equal((await call('join', b)).status, 200);
assert.deepEqual(pts, [a, b].map(p => ({ blobs: ['join', date], doubles: [1, p.score], indexes: [date] })));

// Owner tools
assert.equal((await call('admin-list', { adminKey: 'wrong' })).status, 401);
const listed = await call('admin-list', { adminKey: env.ADMIN_KEY.trim() });
assert.equal(listed.status, 200); assert.equal(listed.body.entries.length, 2);
const target = listed.body.entries.find(e => e.name === 'Rude Name');
const after = await call('admin-remove', { adminKey: env.ADMIN_KEY.trim(), id: target.id });
assert.deepEqual(after.body.entries.map(e => e.name), ['Live Bank Player']);
assert.equal((await call('join', { ...b, name: 'Back Again' })).status, 400, 'removed browser cannot rejoin today');
assert.equal((await call('list')).body.count, 1);
for (let i = 0; i < 5; i++) await call('admin-list', { adminKey: 'wrong', peer: '9.9.9.9' });
assert.equal((await call('admin-list', { adminKey: env.ADMIN_KEY.trim(), peer: '9.9.9.9' })).status, 429, 'lockout after 5 wrong keys');
assert.equal((await call('admin-list', { adminKey: '', peer: '5.5.5.5' })).status, 401);

// V5.25: generated economics names. Every pair is a valid, clean nickname; a taken name is never reused.
for (const x of NAME_PARTS.adj) for (const y of NAME_PARTS.noun) assert.ok(nicknameOk(x + ' ' + y) && (x + ' ' + y).length <= 18, x + ' ' + y);
const all = new Set(NAME_PARTS.adj.flatMap(x => NAME_PARTS.noun.map(y => x + ' ' + y)));
assert.match(economicsName(n => all.has(n)), /^[A-Z][a-z]+ \d{4}$/, 'falls back to noun + number when every pair is taken');
assert.ok(all.has(economicsName(() => false)));
// Everyone is entered without typing a name, then may swap the generated name for their own once.
const next = new DailyBoard(fakeCtx(), env);
const call2 = async (action, data = {}) => { const r = await next.fetch(new Request('https://board/', { method: 'POST', body: JSON.stringify({ action, date, peer: '1.2.3.4', ...data }) })); return { status: r.status, body: await r.json() }; };
const p1 = await play(undefined, false, call2), p2 = await play('Taken Name', false, call2);
const auto = await call2('join', { ...p1, name: undefined });
assert.equal(auto.status, 200, JSON.stringify(auto.body));
assert.ok(all.has(auto.body.mine.name) && auto.body.mine.named === false, JSON.stringify(auto.body.mine));
assert.deepEqual((await call2('join', { ...p1, name: undefined })).body, auto.body, 'auto join is idempotent');
assert.equal((await call2('join', p2)).status, 200);
assert.equal((await call2('join', { ...p1, name: 'b1tch' })).status, 400, 'rename still filtered');
assert.equal((await call2('join', { ...p1, name: 'taken name' })).status, 409, 'rename cannot take a used name');
const renamed = await call2('join', { ...p1, name: 'Adam S' });
assert.equal(renamed.body.mine.name, 'Adam S'); assert.equal(renamed.body.mine.named, true);
assert.equal(renamed.body.mine.id, auto.body.mine.id, 'same entry, same score');
assert.equal((await call2('join', { ...p1, name: 'Adam Again' })).status, 400, 'only one rename');
assert.equal((await call2('join', { ...p1, name: 'Adam S' })).status, 200, 'repeating the chosen name is a no-op');
// Top 10, not 3
for (let i = 0; i < 10; i++) await call2('join', await play(undefined, false, call2));
const top = (await call2('list')).body;
assert.equal(top.count, 12); assert.equal(top.leaders.length, 10);
// V5.34: each new entry is also sent to the checker's exact count (service binding), once; a repeat join is not.
const sent = [], ctx3 = { ...fakeCtx(), waitUntil: p => sent.push(p) }, hits = [];
const env3 = { ...env, STATS: null, CHECKER: { fetch: async (url, init) => { hits.push([url, JSON.parse(init.body)]); return new Response('{"ok":true}'); } } };
const b3 = new DailyBoard(ctx3, env3), call3 = async (action, data = {}) => { const r = await b3.fetch(new Request('https://board/', { method: 'POST', body: JSON.stringify({ action, date, peer: '1.2.3.4', ...data }) })); return { status: r.status, body: await r.json() }; };
const p3 = await play(undefined, false, call3);
assert.equal((await call3('join', p3)).status, 200); assert.equal((await call3('join', p3)).status, 200); await Promise.all(sent);
assert.deepEqual(hits, [['https://checker/board-count', { d: date, s: p3.score }]]);
console.log('PASS: join counts for stats (and the exact count via the checker), nickname filter, live answer bank with fallback, admin list/remove, no rejoin after removal, wrong-key lockout, generated economics names, one-time rename, top 10.');
