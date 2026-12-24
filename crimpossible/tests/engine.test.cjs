// Matcher, scoring, dates and schedule. Run: node tests/engine.test.cjs
const assert = require('assert'), E = require('../engine.js'), B = require('../bank.js');
let n = 0; const ok = (c, m) => { n++; if (!c) { console.error('FAIL ' + m); process.exitCode = 1; } };
const got = (id, t) => { const p = E.promptOf(B, id), r = E.judge(B, p, t); return 'hit' in r ? p.a[r.hit][0] : r.multi ? 'MULTI' : r.empty ? 'EMPTY' : r.out ? 'OUT' : null; };
// every listed wording is recognised, as its own answer or a commoner one that shares it
let shared = 0;
for (const p of B.prompts) p.a.forEach((a, i) => a.forEach((x, j) => { if (j === 1) return; const r = E.judge(B, p, x); ok('hit' in r, `${p.id} "${x}" is not recognised: ${JSON.stringify(r)}`); if (r.hit !== i) { shared++; if (process.argv[2] === '-v') console.log(p.id, x, '(', a[0], a[1], ') ->', p.a[r.hit] && p.a[r.hit].slice(0, 2).join()); ok(!p.a[r.hit] || p.a[r.hit][1] <= a[1], `${p.id} "${x}" pays more than its own tier`); } }));
console.log(shared, 'wordings go to a commoner answer');
// one tiny synthetic prompt for the rules
const S = { v: 't', start: '2026-12-20', topics: [], days: [['temps', [1]]], prompts: [
  { id: 1, q: 'Name a type of climbing hold.', f: '', a: [['Jug', 1, 'bucket'], ['Crimp', 1], ['Sloper', 2], ['No hands rest', 4, 'no-hands'], ['Hands-free kneebar', 5], ['Chalk bag', 2], ['Carabiner', 2], ['Rock and roll', 3], ['Finger strength', 3], ['5.10+', 4], ['Dülfer', 5]], x: ['handle'] },
  { id: 2, q: 'Name a climber.', f: 'p', a: [['Adam Ondra', 1], ['Alex Honnold', 1], ['Alex Megos', 2], ['Janja Garnbret', 1], ['Lynn Hill', 2]] }] };
const g = (id, t) => { const p = E.promptOf(S, id), r = E.judge(S, p, t); return 'hit' in r ? p.a[r.hit][0] : r.multi ? 'MULTI' : r.empty ? 'EMPTY' : r.out ? 'OUT' : null; };
for (const [id, t, want] of [
  [1, 'jugs', 'Jug'], [1, 'a big jug hold', null], [1, 'the JUG', 'Jug'], [1, 'a jug hold', 'Jug'], [1, 'i think a crimp', 'Crimp'], [1, 'crimping', 'Crimp'], [1, 'slopper', 'Sloper'], [1, 'sloepr', 'Sloper'],
  [1, 'chalkbag', 'Chalk bag'], [1, 'karabiner', 'Carabiner'], [1, 'krab', 'Carabiner'], [1, 'carabeener', 'Carabiner'], [1, 'rock & roll', 'Rock and roll'], [1, 'strength in your fingers', 'Finger strength'], [1, 'strong fingers', null], [1, 'no jug', null], [1, 'not a crimp', null],
  [1, 'jug, crimp', 'MULTI'], [1, 'jug or sloper', 'MULTI'], [1, 'jug crimp sloper', 'MULTI'], [1, 'jug crimp', null], [1, 'crimp / sloper / jug', 'MULTI'], [1, '...', 'EMPTY'], [1, '', 'EMPTY'], [1, 'the', 'EMPTY'], [1, 'handle', 'OUT'], [1, '5.10+', '5.10+'], [1, '5.10', null], [1, 'dulfer', 'Dülfer'], [1, 'nohands', 'No hands rest'], [1, 'mug', null],
  [2, 'ondra', 'Adam Ondra'], [2, 'adam', 'Adam Ondra'], [2, 'alex', null], [2, 'honold', 'Alex Honnold'], [2, 'Alex Honold', 'Alex Honnold'], [2, 'janja', 'Janja Garnbret'], [2, 'garnbret', 'Janja Garnbret'], [2, 'hill', 'Lynn Hill'],
]) ok(g(id, t) === want, `"${t}" should be ${want}, got ${g(id, t)}`);
// everyday answers real players will type
for (const [id, l] of [[101, 'big jug|pocket|bucket|side pull'], [206, 'foot slip|pumped|ran out of chalk'], [301, 'shoes|grigri|atc|slings'], [303, 'figure of eight|prussik|munter'], [404, 'im tired|my skin hurts|its reachy|greasy'], [602, 'america|england'], [603, 'font|el cap'], [701, 'honnold|janja|magnus midtbo'], [802, '7c+|v4|5.12a'], [804, 'lets go|cmon']]) for (const a of l.split('|')) ok(got(id, a) && got(id, a) !== 'MULTI', `${id} should know "${a}"`);
// scoring
const P = (ev, t, i) => E.points(ev, t, i, 7);
assert.deepStrictEqual([1, 2, 3, 4, 5].map(t => P('', t, 1)), [10, 25, 45, 70, 100]);
assert.deepStrictEqual([P('temps', 1, 0), P('temps', 0, 0), P('crux', 5, 6), P('crux', 5, 5), P('warm', 4, 0), P('tiny', 1, 0), P('tiny', 5, 0), P('greasy', 5, 0), P('auto', 1, 0), P('auto', 0, 0)], [20, 0, 200, 100, 140, 0, 150, 70, 25, 0]);
ok(E.gradeOf(0, 700) === '3' && E.gradeOf(700, 700) === '9c' && E.gradeOf(315, 700) === '7a' && E.gradeOf(315, 700, 1) === 'V7', 'grades');
// London dates, including both clock changes
ok(E.dayKey(Date.parse('2026-06-30T23:30:00Z')) === '2026-07-01', 'summer midnight'); ok(E.dayKey(Date.parse('2026-12-30T23:59:59Z')) === '2026-12-30', 'winter midnight');
ok(Math.abs(E.toMidnight(Date.parse('2027-03-28T00:30:00Z')) - 22.5 * 36e5) < 1000, 'spring clock change'); ok(Math.abs(E.toMidnight(Date.parse('2026-10-24T23:30:00Z')) - 24.5 * 36e5) < 1000, 'autumn clock change');
// schedule
ok(E.dailyFor(B, E.addDays(B.start, -1)) === null, 'nothing before day one'); ok(E.dailyFor(B, E.addDays(B.start, B.days.length)).ids.join() === B.days[0][1].join(), 'the list starts again at the end');
const topic = id => E.promptOf(B, id).t, last = new Map(); let gap = 999;
B.days.forEach(([ev, ids], i) => { ok(ids.length === 7 && new Set(ids.map(topic)).size === 7, `day ${i + 1} has a repeated topic`); ok(E.promptOf(B, ids[0]).f.includes('*'), `day ${i + 1} has no opener`); ok(E.EVENTS.some(e => e.id === ev), 'event'); ids.forEach(id => { if (last.has(id)) gap = Math.min(gap, i - last.get(id)); last.set(id, i); }); });
ok(last.size === B.prompts.length, `only ${last.size} prompts ever used`); ok(gap >= 6, `a prompt came back after ${gap} days`);
const use = {}; B.days.forEach(d => d[1].forEach(id => (use[id] = (use[id] || 0) + 1))); console.log('shortest gap', gap, 'days; uses per prompt', Math.min(...Object.values(use)), 'to', Math.max(...Object.values(use)), '; openers', B.prompts.filter(p => p.f.includes('*')).length);
console.log(process.exitCode ? 'FAILED' : `engine: ${n} checks passed`);
