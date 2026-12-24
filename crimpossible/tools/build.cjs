// Turns bank/*.txt into bank.js (the game) and bank.json (the Worker), and keeps schedule.json.
//   node tools/build.cjs                 rebuild the bank; days up to tomorrow stay exactly as they are, later days are redrawn only if prompts were added or removed
//   node tools/build.cjs --start DATE    LAUNCH ONLY: start again with DATE as Daily #1
// Bank format: "# key | Topic name", then per prompt "@id[flags] text", five tier lines "1: Name|other wording; Name", optional "x: ruled out; ruled out".
// Flags: * = good opener (every Daily starts with one), ! = complete list (never sent to the AI), p = people (surname is enough).
'use strict';
const fs = require('fs'), path = require('path'), E = require('../engine.js');
const ROOT = path.resolve(__dirname, '..'), at = f => path.join(ROOT, f), VERSION = '1.0', DAYS = 730;
const topics = [], prompts = [], ids = new Set(), warn = [];
for (const f of ['holds', 'moves', 'gear', 'gym', 'body', 'world', 'people', 'talk']) {
  let p = null;
  for (const l of fs.readFileSync(at(`bank/${f}.txt`), 'utf8').split('\n').map(s => s.trim()).filter(Boolean)) {
    let m;
    if ((m = /^# (\w+) \| (.+)$/.exec(l))) topics.push([m[1], m[2]]);
    else if ((m = /^@(\d+)([*!p]*) (.+)$/.exec(l))) {
      const id = +m[1]; if (ids.has(id)) throw Error('two prompts have id ' + id); ids.add(id);
      prompts.push(p = { id, t: f, f: m[2], q: m[3], a: [], x: [] });
    } else if ((m = /^([1-5]): (.+)$/.exec(l))) for (const g of m[2].split(';').map(s => s.trim()).filter(Boolean)) {
      const names = g.split('|').map(s => s.trim()).filter(Boolean), k = E.keyExact(E.words(names[0]));
      if (!k) throw Error(`empty answer "${g}" on ${p.id}`);
      const twin = p.a.find(a => a.some((x, j) => j !== 1 && E.keyExact(E.words(x)) === k));
      if (twin) { warn.push(`${p.id}: "${names[0]}" is already "${twin[0]}"`); twin.push(...names); } else p.a.push([names[0], +m[1], ...names.slice(1)]);
    } else if ((m = /^x: (.+)$/.exec(l))) p.x.push(...m[1].split(';').map(s => s.trim()));
    else throw Error(`can't read this line in ${f}.txt: ${l.slice(0, 80)}`);
  }
}
for (const p of prompts) { // drop repeated wordings, and check every tier has something to find
  p.a = p.a.map(a => { const seen = new Set([E.keyExact(E.words(a[0]))]); return a.filter((x, j) => { if (j < 2) return true; const k = E.keyExact(E.words(x)); if (!k || seen.has(k)) return false; seen.add(k); return true; }); });
  if (new Set(p.a.map(a => a[1])).size < 4) throw Error(`prompt ${p.id} needs answers on at least four tiers`);
}
// ---- schedule: explicit lists of days, so editing the bank can never change a day that has been played ----
const rng = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const byId = new Map(prompts.map(p => [p.id, p])), args = process.argv.slice(2), startArg = args.includes('--start') && args[args.indexOf('--start') + 1];
let sch = !startArg && fs.existsSync(at('schedule.json')) ? JSON.parse(fs.readFileSync(at('schedule.json'), 'utf8')) : null;
const pool = prompts.map(p => p.id).sort((a, b) => a - b).join();
if (startArg && !/^\d{4}-\d\d-\d\d$/.test(startArg)) throw Error('--start needs a date like 2027-01-15');
if (!sch) sch = { start: startArg || E.dayKey(Date.now()), pool: '', days: [] };
if (sch.pool !== pool || sch.days.length < DAYS) {
  const keep = startArg ? 0 : Math.max(0, Math.min(sch.days.length, E.dayNo(sch.start, E.dayKey(Date.now())) + 1)); // today and tomorrow are fixed
  const days = sch.days.slice(0, keep), last = new Map();
  days.forEach((d, i) => d[1].forEach(id => last.set(id, i)));
  for (let i = days.length; i < DAYS; i++) {
    const r = rng(`crimp|${sch.start}|${i}`), age = id => (last.has(id) ? i - last.get(id) : 1000 + r());
    // One prompt from each topic but one; the topic left out is the one whose prompts have rested least. An opener comes first.
    const pick = list => { const s = list.map(id => [age(id), id]).sort((a, b) => b[0] - a[0]); return s[Math.floor(r() * Math.min(3, s.length))][1]; };
    const need = topics.map(([t]) => { const l = prompts.filter(p => p.t === t).map(p => p.id); return [l.filter(id => age(id) > l.length * 0.6).length / l.length + r() * 0.3, t]; }).sort((a, b) => b[0] - a[0]).slice(0, 7).map(x => x[1]);
    let ids = need.map(t => pick(prompts.filter(p => p.t === t && !p.f.includes('*')).map(p => p.id)));
    const openers = prompts.filter(p => p.f.includes('*')).map(p => p.id), op = pick(openers), j = need.indexOf(byId.get(op).t);
    if (j >= 0) ids.splice(j, 1); else ids.pop();
    for (let k = ids.length - 1; k > 0; k--) { const m = Math.floor(r() * (k + 1)); [ids[k], ids[m]] = [ids[m], ids[k]]; }
    ids = [op, ...ids]; ids.forEach(id => last.set(id, i));
    const prev = days.slice(-3).map(d => d[0]), evs = E.EVENTS.map(e => e.id).filter(e => !prev.includes(e));
    days.push([evs[Math.floor(r() * evs.length)], ids]);
  }
  sch = { start: sch.start, pool, days };
  fs.writeFileSync(at('schedule.json'), JSON.stringify(sch).replace(/\],\["/g, '],\n["') + '\n');
}
for (const [, d] of sch.days) for (const id of d) if (!byId.has(id)) throw Error(`the schedule uses prompt ${id}, which is gone: put it back (a played day must keep its prompts)`);
const out = { v: VERSION, start: sch.start, topics, days: sch.days, prompts: prompts.map(p => (p.x.length ? p : (({ x, ...r }) => r)(p))) };
fs.writeFileSync(at('bank.js'), '// Made by tools/build.cjs from bank/*.txt. Don\'t edit by hand.\nconst BANK = ' + JSON.stringify(out) + ';\nif (typeof module !== \'undefined\') module.exports = BANK;\n');
fs.writeFileSync(at('bank.json'), JSON.stringify({ v: VERSION, start: sch.start, days: sch.days, p: prompts.map(p => ({ id: p.id, q: p.q, f: p.f, a: p.a.map(a => [a[0], a[1]]), x: p.x })) }));
if (args.includes('-v')) console.log(warn.join('\n'));
console.log(`${prompts.length} prompts, ${prompts.reduce((n, p) => n + p.a.length, 0)} answers, ${prompts.reduce((n, p) => n + p.a.reduce((m, a) => m + a.length - 1, 0), 0)} wordings, ${warn.length} repeats merged; Daily #1 is ${sch.start}, ${sch.days.length} days`);
