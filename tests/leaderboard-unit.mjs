// Leaderboard Worker logic without Wrangler: nickname filter, live answer bank, owner removal.
// node tests/leaderboard-unit.mjs
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID, createHash } from 'node:crypto';
import bundled from '../bank.json' with { type: 'json' };
import { DailyBoard, nicknameOk, currentBank, resetBank } from '../worker/leaderboard/worker.mjs';
import { dailyIds, eventFor, evPts, bankVersionFor } from '../worker/leaderboard/rules.mjs';

// Nicknames
for (const n of ['MarginalMaya', 'Adam S', 'econ_fan-12', 'Scunthorpe Sam', 'Essex Analyst', 'Tycoon', 'Pakistan 1', 'Dickens', 'Grapes'])
  assert.ok(nicknameOk(n), 'should allow ' + n);
for (const n of ['F_u_u_c_k', 'sh1t lord', 'b1tch', 'n1gga', 'hitler2', 'dick', 'Big Cock', 'r3tard', 'whore', 'x', '<tag>'])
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

async function play(name, useNew) {
  const secret = randomUUID(), salt = randomUUID();
  const record = ids.map((id, i) => {
    const [answer, tier] = useNew && i === 0 ? ['Brand new answer', 5] : bundled.revs[rev][id].ans[0];
    return { id, answer, tier, newAnswer: false };
  });
  const score = record.reduce((n, x, i) => n + evPts(eventFor(date), x.tier, i, 7), 0);
  assert.equal((await call('seal', { secret, slot: 0, proof: null })).status, 200);
  for (const [i, x] of record.entries()) {
    const proof = createHash('sha256').update(JSON.stringify([salt, date, i, x.id, x.answer, x.tier, x.newAnswer])).digest('hex');
    assert.equal((await call('seal', { secret, slot: i + 1, proof })).status, 200);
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
console.log('PASS: join counts for stats, nickname filter, live answer bank with fallback, admin list/remove, no rejoin after removal, wrong-key lockout.');
