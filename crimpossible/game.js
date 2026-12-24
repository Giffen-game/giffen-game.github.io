// Crimpossible: screens, rounds and saved progress. The rules live in engine.js, the pictures in art.js.
'use strict';
const VERSION = '1.0.0', KEY = 'crimpossible.v1', B = BANK, N = 7;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const plural = (n, w, ws) => `${n.toLocaleString('en-GB')} ${n === 1 ? w : ws || w + 's'}`;
const niceDay = (d, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const say = t => { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = t; }, 40); };
let toastT; const toast = t => { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => { e.className = ''; }, 3800); };

// ---------------- saved progress ----------------
const blank = () => ({ v: 1, days: {}, open: {}, runs: [], best: {}, c: { moves: 0, tiers: [0, 0, 0, 0, 0, 0], ai: 0, boulders: 0, projects: 0, clean: 0, shares: 0 }, tp: {}, chalk: 0, tg: { d: '', done: [] }, tr: {}, eggs: [], look: { ...LOOK0 }, set: { snd: 0, rm: 0, mute: 0, flat: 0 }, lb: null, seen: {}, first: '' });
let store = null; try { store = window.localStorage; store.getItem(KEY); } catch (e) { store = null; }
let warned = false;
const isSave = o => o && typeof o === 'object' && o.v === 1 && o.days && typeof o.days === 'object' && !Array.isArray(o.days);
function read() {
  const base = blank(); let raw = null;
  try { raw = store && store.getItem(KEY); if (!raw) return base; const o = JSON.parse(raw); if (!isSave(o)) throw 0; for (const k in base) if (o[k] == null) o[k] = base[k]; else if (base[k] && base[k].constructor === Object) o[k] = { ...base[k], ...o[k] }; for (const k in LOOK0) if (!Number.isInteger(o.look[k]) || !LOOK[k][o.look[k]]) o.look[k] = LOOK0[k]; return o; }
  catch (e) { try { if (raw) store.setItem(KEY + '.broken', raw); } catch (_) {} return base; }
}
let S = read();
function save() { try { if (!store) throw 0; store.setItem(KEY, JSON.stringify(S)); } catch (e) { if (!warned) { warned = true; toast('This browser won’t save your progress. It will be lost when you close the page.'); } } }
const draftGet = () => { try { return (store && store.getItem(KEY + '.draft')) || ''; } catch (e) { return ''; } }, draftSet = t => { try { store && store.setItem(KEY + '.draft', t); } catch (e) {} };

const today = () => dayKey(Date.now()), daily = d => dailyFor(B, d || today()), routeNo = d => dayNo(B.start, d);
const sysRM = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => sysRM.matches || !!S.set.rm;

// ---------------- sound (off until switched on) ----------------
let ac; function tone(f, at = 0, len = .12, type = 'triangle', vol = .12, to) {
  if (!S.set.snd) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); } catch (e) {}
}
const sfx = { clack: t => { tone(150, 0, .07, 'square', .08); tone([0, 262, 330, 392, 523, 784][t], .06, .3); }, miss: () => tone(300, 0, .5, 'sine', .14, 70), no: () => tone(140, 0, .12, 'square', .05), top: () => [392, 494, 587, 784].forEach((f, i) => tone(f, i * .11, .35)), tick: () => tone(900, 0, .04, 'square', .04), chalk: () => tone(1800, 0, .15, 'sawtooth', .02, 300) };

// ---------------- the Worker: answer checks, counts, leaderboard ----------------
async function call(path, body, ms = 6000) {
  if (!API) return null;
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(body), signal: c.signal }); return await r.json(); } catch (e) { return null; } finally { clearTimeout(t); }
}
const ping = b => { if (!S.set.mute) return call('/ping', b); return Promise.resolve(null); };

// ---------------- rounds ----------------
// run = {m: 'daily' | 'archive' | 'boulder' | 'project', day, n, ids, secs, i, res, dl, left, rej}. S.open.daily and S.open.other survive a reload.
let slot = 'other', timer = 0, busy = false;
const run = () => S.open[slot];
const prompt = r => promptOf(B, r.ids[r.i]);
const asking = r => r.res.length === r.i;
function start(m, o) {
  slot = m === 'daily' ? 'daily' : 'other';
  const secs = o.secs != null ? o.secs : 25;
  S.open[slot] = { m, day: o.day || '', n: o.n || 0, ids: o.ids, secs, i: 0, res: [], dl: 0, rej: [] };
  if (!S.first) S.first = today();
  ask(); if (m === 'daily') ping({ d: o.day, e: 'start' });
}
function ask() { const r = run(); r.dl = r.secs ? Date.now() + r.secs * 1000 : 0; r.at = Date.now(); r.rej = []; delete r.left; draftSet(''); save(); go('play'); }
function startDaily() {
  const d = today(), D = daily(d); if (!D || S.days[d]) return go('home');
  if (S.open.daily && S.open.daily.day === d) return resume('daily');
  const begin = () => start('daily', { day: d, n: D.n, ids: D.ids });
  if (S.seen.how) return begin();
  S.seen.how = 1; save(); howDialog(begin);
}
function resume(which) { slot = which; const r = run(); if (!r) return go('home'); if (r.left) { r.dl = Date.now() + r.left; delete r.left; save(); } go('play'); }
// A Daily left unfinished when its day ended can't be finished; it can still be climbed from the Archive.
function tidy() {
  const r = S.open.daily; if (r && r.day !== today() && !(cur.s === 'play' && slot === 'daily')) { ping({ d: r.day, e: 'left', n: r.res.length }); delete S.open.daily; save(); }
  for (const k of ['daily', 'other']) { const o = S.open[k]; if (o && !o.ids.every(id => promptOf(B, id))) { delete S.open[k]; save(); } }
}
const scoreOf = r => r.res.reduce((s, x) => s + x.p, 0);

async function submit(text, final) {
  const r = run(); if (!r || !asking(r) || busy) return;
  const p = prompt(r); text = String(text).slice(0, 120).trim(); let j = judge(B, p, text);
  if (final && j.multi) { text = text.split(/[,;\/\n]|\s(?:or|and|&)\s/i)[0].trim(); j = judge(B, p, text); }
  if ('hit' in j) return land(p.a[j.hit][1], p.a[j.hit][0], text);
  if (j.empty) return final ? land(0, null, '') : tell('Type an answer first.');
  if (j.multi) return final ? land(0, null, text) : tell('One hold at a time. Give a single answer.');
  const k = keyStem(words(text));
  if (r.rej.some(x => x[1] === k)) return final ? land(0, null, text) : retry(`You’ve already tried “${text}”.`);
  const no = msg => { r.rej.push([text, k]); save(); if (final) return land(0, null, text); sfx.no(); retry(msg); };
  if (j.out) return no(`“${text}” doesn’t count here. Try another hold.`);
  if (/!/.test(p.f)) return no(`“${text}” isn’t on this list, and the list is complete. Try another.`);
  if (!API) return no(`“${text}” isn’t on our list. Try another hold.`);
  // Not on the list: the clock stops while the AI checker looks at it.
  busy = true; r.left = r.dl ? Math.max(1000, r.dl - Date.now()) : 0; save(); tell(`Testing “${text}”…`, 'wait'); const inp = $('#guess'), me = r.i; if (inp) inp.disabled = true;
  const v = await call('/check', { id: p.id, a: text, m: r.m }, 3200);
  busy = false; if (S.open[slot] !== r || r.i !== me || !asking(r)) return;
  if (inp) inp.disabled = false;
  if (r.dl) r.dl = Date.now() + (final ? 0 : r.left); delete r.left; save();
  if (v && v.v === 'match') { const a = p.a.find(a => a[0] === v.n); if (a) return land(a[1], a[0], text); }
  if (v && v.v === 'new') return land(3, text.charAt(0).toUpperCase() + text.slice(1), text, 1);
  if (v && v.v === 'wrong') return no(`“${text}” spins. It doesn’t fit the prompt, so try another.`);
  const why = v && v.v === 'limit' ? `The checker has reached its limit for ${r.m === 'daily' ? 'today' : 'practice today'}, so “${text}” couldn’t be tested.` : `“${text}” isn’t on our list, and we couldn’t reach the checker.`;
  if (final) return land(0, null, text, 0, why); no(why + ' Try another.');
}
const retry = msg => { tell(msg); const i = $('#guess'); if (i) { i.value = ''; draftSet(''); i.focus(); } };
function land(t, name, typed, ai, why) {
  const r = run(), p = prompt(r), pts = TIERS[t].p, x = { id: p.id, q: p.q, g: typed || '', n: name, t, p: pts };
  if (ai) x.ai = 1; if (why) x.u = why; x.s = Math.round((Date.now() - r.at) / 1000);
  r.res.push(x); clearInterval(timer); draftSet('');
  S.c.moves++; S.c.tiers[t]++; if (ai) S.c.ai++;
  const b = S.best[p.id] || [0, 0, '']; S.best[p.id] = [b[0] + 1, Math.max(b[1], t), today()];
  const tp = S.tp[p.t] || [0, 0]; S.tp[p.t] = [tp[0] + 1, tp[1] + TIERS[t].p];
  save(); landing = () => { t ? sfx.clack(t) : sfx.miss(); if (t === 5) buzz(); const g = $('.got.wait'); if (g) setTimeout(() => g.classList.remove('wait'), 350); }; // a beat to see the hit before the score covers it
  go('play', null, true);
  say(t ? `${name}. ${TIERS[t].n}, ${plural(pts, 'point')}.` : `No hold. ${why || 'You came off that move.'} No points.`);
}
const buzz = () => { try { if (!calm()) navigator.vibrate && navigator.vibrate(30); } catch (e) {} };
function next() { const r = run(); if (!r || asking(r)) return; if (r.i + 1 < r.ids.length) { r.i++; ask(); } else finish(); }
function finish() {
  const r = run(), score = scoreOf(r), max = maxFor(B, r.ids), rec = { m: r.m, day: r.day, n: r.n, res: r.res, score, max, at: Date.now() };
  const daily = r.m === 'daily', wasStreak = streak().now, bestBefore = Math.max(0, ...dayRecs().map(d => 100 * d.score / d.max));
  delete S.open[slot];
  if (daily) S.days[r.day] = rec; else if (r.m === 'archive' && !S.days[r.day]) { rec.late = 1; S.days[r.day] = rec; } else { S.runs.unshift(rec); S.runs.length = Math.min(S.runs.length, 60); }
  if (r.m === 'boulder') S.c.boulders++; if (r.m === 'project') S.c.projects++;
  if (r.res.every(x => x.t) && r.res.length >= N) S.c.clean++;
  const got = { chalk: daily ? score : Math.round(score / 4), from: S.chalk, tg: checkTargets(rec), pb: daily && dayRecs().length > 1 && 100 * score / max > bestBefore };
  got.chalk += got.tg.length * 50; S.chalk += got.chalk;
  got.tr = checkTrophies(); got.unl = ['top', 'legs', 'shoes', 'hat'].flatMap(k => LOOK[k].filter(o => o[2] > got.from && o[2] <= S.chalk).map(o => `${o[0]} ${{ top: 'top', legs: 'trousers', shoes: 'shoes', hat: '' }[k]}`.trim()));
  got.lvl = level(S.chalk) !== level(got.from) ? level(S.chalk) : ''; got.up = streak().now > wasStreak;
  save(); sfx.top(); last = { rec, got, fresh: true };
  if (daily) {
    ping({ d: r.day, e: 'done', s: score, t: r.res.map(x => x.t), k: streak().now }).then(c => { if (c && c.n > 1) { rec.cmp = [c.below, c.n]; if (S.days[r.day]) S.days[r.day].cmp = rec.cmp; save(); if (cur.s === 'result' && last.rec === rec) { const e = $('#cmp'); if (e) e.textContent = cmpText(rec); } } });
    if (S.lb && S.lb.on) join(r.day);
  }
  go('result');
}
const cmpText = r => r.cmp ? `You beat ${Math.round(100 * r.cmp[0] / (r.cmp[1] - 1))}% of the ${plural(r.cmp[1] - 1, 'other climber')} who had finished this route.` : '';

// ---------------- streaks, targets, trophies, levels ----------------
const dayRecs = () => Object.entries(S.days).filter(([, r]) => !r.late).map(([d, r]) => ({ d, ...r })).sort((a, b) => (a.d < b.d ? -1 : 1));
// Climbers need rest days: one missed day in any seven doesn't break a streak.
function streak() {
  const on = d => S.days[d] && !S.days[d].late, recs = dayRecs(); if (!recs.length) return { now: 0, best: 0, rest: '' };
  let best = 0, now = 0, n = 0, lastRest = '', rest = '';
  for (let d = recs[0].d, t = today(); d <= t; d = addDays(d, 1)) {
    if (on(d)) n++; else if (d === t) { /* still time today */ } else if (n && (!lastRest || dayNo(lastRest, d) > 7)) { lastRest = d; } else { n = 0; lastRest = ''; }
    best = Math.max(best, n); now = n; rest = lastRest;
  }
  return { now, best, rest: now ? rest : '' };
}
const LEVELS = [[0, 'First-timer'], [250, 'Top-roper'], [900, 'Gym regular'], [2200, 'Boulderer'], [4500, 'Lead climber'], [8000, 'Crag rat'], [14000, 'Crusher'], [22000, 'Route setter'], [35000, 'Guidebook author'], [60000, 'Local legend']];
const level = c => LEVELS.reduce((a, l) => (c >= l[0] ? l[1] : a), '');
const TARGETS = [ // [id, wording, test on a finished climb]
  [['clean', 'Finish a route with no missed moves', r => r.res.length >= N && r.res.every(x => x.t)], ['slope', 'Catch two slopers in one climb', r => r.res.filter(x => x.t === 3).length > 1], ['quick', 'Catch three holds in under 10 seconds each', r => r.res.filter(x => x.t && x.s < 10).length > 2], ['boulder', 'Finish a bouldering session', r => r.m === 'boulder']],
  [['crimp', 'Catch a crimp or a mono', r => r.res.some(x => x.t > 3)], ['mix', 'Use four kinds of hold in one climb', r => new Set(r.res.filter(x => x.t).map(x => x.t)).size > 3], ['nojug', 'Catch five holds that aren’t jugs', r => r.res.filter(x => x.t > 1).length > 4], ['first', 'Catch a sloper or smaller on your first move', r => r.res[0].t > 2]],
  [['mono', 'Catch a mono', r => r.res.some(x => x.t === 5)], ['three', 'Catch three crimps or monos in one climb', r => r.res.filter(x => x.t > 3).length > 2], ['last', 'Finish on a crimp or a mono', r => r.res[r.res.length - 1].t > 3], ['grade', 'Climb 6b or harder on today’s route', r => r.m === 'daily' && 100 * r.score / r.max >= 33]],
];
const targets = d => TARGETS.map((l, i) => l[(dayNo('2026-01-01', d) * (i + 1) + i) % l.length]);
function checkTargets(rec) { const d = today(); if (S.tg.d !== d) S.tg = { d, done: [] }; const won = targets(d).filter(t => !S.tg.done.includes(t[0]) && t[2](rec)); S.tg.done.push(...won.map(t => t[0])); return won.map(t => t[1]); }
const EGGS = 5;
const TROPHIES = [ // [id, name, how, test]
  ['one', 'Off the ground', 'Finish a Daily', () => dayRecs().length > 0], ['clean', 'Clean ascent', 'Finish a seven-move climb with no misses', () => S.c.clean > 0], ['mono', 'One-finger wonder', 'Catch a mono', () => S.c.tiers[5] > 0], ['mono10', 'Pocket money', 'Catch 10 monos', () => S.c.tiers[5] >= 10], ['mono50', 'Mono poly', 'Catch 50 monos', () => S.c.tiers[5] >= 50],
  ['crimp25', 'Crimp my style', 'Catch 25 crimps', () => S.c.tiers[4] >= 25], ['slop50', 'Slippery customer', 'Catch 50 slopers', () => S.c.tiers[3] >= 50], ['jug50', 'Jug life', 'Catch 50 jugs', () => S.c.tiers[1] >= 50], ['all', 'Full set', 'Use all five hold types in one climb', () => all().some(r => new Set(r.res.filter(x => x.t).map(x => x.t)).size === 5)],
  ['g6', 'Sixth sense', 'Climb a Daily at 6b or harder', () => dayRecs().some(r => r.score / r.max >= .33)], ['g7', 'Lucky sevens', 'Climb a Daily at 7a or harder', () => dayRecs().some(r => r.score / r.max >= .45)], ['g8', 'Eight-a day', 'Climb a Daily at 8a or harder', () => dayRecs().some(r => r.score / r.max >= .63)], ['g9', 'Off the scale', 'Climb a Daily at 9a or harder', () => dayRecs().some(r => r.score / r.max >= .87)],
  ['s3', 'Warmed up', 'A 3-day streak', () => streak().best >= 3], ['s7', 'Week on the wall', 'A 7-day streak', () => streak().best >= 7], ['s30', 'Season pass', 'A 30-day streak', () => streak().best >= 30], ['s100', 'Part of the wall', 'A 100-day streak', () => streak().best >= 100],
  ['b10', 'Mat rat', 'Finish 10 bouldering sessions', () => S.c.boulders >= 10], ['pr', 'Unfinished business', 'Turn a fall into a crimp or mono on a later try', () => !!S.seen.redeem], ['seen', 'Read the guidebook', 'Try every prompt in the game', () => Object.keys(S.best).length >= B.prompts.length],
  ['ai', 'New hold bolted on', 'Find a right answer that isn’t on our list', () => S.c.ai > 0], ['fast', 'Speed climber', 'Catch seven holds in under 10 seconds each', () => all().some(r => r.res.length >= N && r.res.every(x => x.t && x.s < 10))], ['egg', 'Off route', 'Find all five secrets on the home wall', () => S.eggs.length >= EGGS],
];
const all = () => [...Object.values(S.days), ...S.runs];
function checkTrophies() {
  for (const r of all().slice(0, 400)) for (const x of r.res) if (x.t === 0) (S.seen.fell = S.seen.fell || {})[x.id] = 1;
  if (S.seen.fell && last0().some(x => x.t > 3 && x.again)) S.seen.redeem = 1;
  const won = TROPHIES.filter(t => !S.tr[t[0]] && t[3]()); for (const t of won) S.tr[t[0]] = today(); return won;
}
// Moves of the climb just finished, marked if the prompt had thrown the player off before.
const last0 = () => { const r = all().sort((a, b) => b.at - a.at)[0]; return r ? r.res.map(x => ({ ...x, again: all().some(o => o !== r && o.res.some(y => y.id === x.id && y.t === 0)) })) : []; };

// ---------------- the 3D gym ----------------
// gym.js draws it on one canvas behind the screens that have a #gap to look through. gym is undefined while it loads, and false where it can't run or the player chose simple pictures: then the flat drawings in art.js are used.
// A computer with no graphics chip would crawl, so it counts as can't. (Tests set CRIMP_ANY.)
const can3d = () => { try { const c = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: !window.CRIMP_ANY }), x = c && c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return !!c; } catch (e) { return false; } };
let gym = S.set.flat || !can3d() ? false : undefined, cv = null, raf = 0, was = 0, worn = '', landing = null, topped = false, lost = 0, pace = [];
const VIEW = { home: 'home', play: 'climb', result: 'route', locker: 'dress' }, flat = () => gym === false, inMove = () => cur.s === 'play' && !!run() && asking(run()); // the clock is running
const moving = () => !!gym && !!VIEW[cur.s] && !calm() && !document.hidden && !inMove();
function loadGym() {
  if (gym) return; if (!can3d()) { gym = false; toast('This browser can’t show the 3D gym.'); return; } gym = undefined;
  if (window.GYM) return showGym(); const s = document.createElement('script'); s.src = 'gym.js'; s.onload = showGym; s.onerror = () => { gym = false; render(); }; document.head.append(s);
}
function dropGym() { const g = gym, c = cv; gym = false; cv = null; worn = ''; if (c) { c.remove(); try { g && g.dispose(); } catch (e) {} } }
function makeGym() {
  cv = document.createElement('canvas'); cv.id = 'gym'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv); const mine = cv;
  try { gym = GYM.makeScene(cv, S.look, { chalk: () => sfx.chalk() }); worn = JSON.stringify(S.look); if (calm()) while (gym.more()); } catch (e) { dropGym(); render(); return; }
  // a phone can take the picture away while the game is in the background: draw it again, but don't fight over it
  mine.addEventListener('webglcontextlost', () => { if (cv !== mine) return; dropGym(); if (++lost < 4) { gym = undefined; setTimeout(showGym, 300); } else render(); });
}
const dressGym = () => { const l = cur.s === 'locker' && trying ? trying : S.look, k = JSON.stringify(l); if (k !== worn) { gym.wear(l); worn = k; } if (!moving()) gym.still(); };
// the part of the picture this screen leaves clear, then whatever sits on top of it
function place() {
  const g = $('#gap'); if (!g) return; const a = g.getBoundingClientRect();
  const c = gym && VIEW[cur.s] && cv.getBoundingClientRect(); if (c) { gym.look(VIEW[cur.s], { x: a.left - c.left, y: a.top - c.top, w: Math.max(110, a.width), h: Math.max(110, a.height) }); if (cur.s !== 'result' || !moving()) gym.still(); }
  if (cur.s === 'locker') { // each pair of arrows sits level with its part of the climber, but never on top of the next pair
    const l = $$('.pair'), h = l[0].offsetHeight + 4, n = l.length, y = rackRows().map(x => (c ? gym.where([0, 2.9 * (1 - x[2]), 1.75])[1] + c.top - a.top : a.height / 2 + (155 * x[2] - 75) * Math.min(a.width / 76, a.height / 184)));
    for (let i = 0; i < n; i++) y[i] = Math.max(y[i], i ? y[i - 1] + h : h / 2); for (let i = n - 1; i >= 0; i--) y[i] = Math.min(y[i], i < n - 1 ? y[i + 1] - h : a.height - h / 2); l.forEach((e, i) => { e.style.top = Math.round(y[i]) + 'px'; });
  }
  if (c && cur.s === 'home') { const s = $('.stage').getBoundingClientRect(); for (const [id, p] of [['#at-jug', 0], ['#at-climber', 'climber']]) { const e = $(id), q = e && gym.where(p); if (q) { e.style.left = q[0] + c.left - s.left + 'px'; e.style.top = q[1] + c.top - s.top + 'px'; } } }
}
function showGym() {
  const v = VIEW[cur.s], hit = landing; landing = null; if (gym === undefined && window.GYM && v && !inMove()) makeGym();
  document.body.classList.toggle('g3', !!gym && !!v); const D = daily(), rec = S.days[today()];
  if (gym && v) {
    if (cur.s === 'home') rec ? gym.load(rec.res.length, rec.res.map(x => x.t), rec.n) : gym.load(N, [1, 3, 2], D ? D.n : 3);
    if (cur.s === 'result') { const r = last.rec; gym.load(r.res.length, r.res.map(x => x.t), r.n || 3); if (topped && !calm()) gym.sim.top(); topped = false; }
    if (cur.s === 'play') { const r = run(), t = r.res.map(x => x.t), go = hit && !calm(); gym.load(r.ids.length, go ? t.slice(0, -1) : t, r.n || 3); if (go) { let done = 0; const now = () => { if (!done++) hit(); }; gym.sim.answer(t[t.length - 1], now); setTimeout(now, 1500); place(); dressGym(); return wake(); } }
    dressGym(); place(); wake();
  } else place();
  if (hit) hit();
}
function wake() { if (!raf && moving()) { was = performance.now(); raf = requestAnimationFrame(frame); } }
function frame(now) {
  raf = 0; if (!moving()) return; raf = requestAnimationFrame(frame); const ms = now - was, act = gym.sim.busy; if (ms < (act ? 4 : 30)) return; was = now; // calm moments run at half speed, to save the battery
  if (cv.getBoundingClientRect().bottom < 40) return; if (!act) gym.more(); gym.tick(Math.min(.05, ms / 1000));
  if (act && ms < 400) { pace.push(ms); if (pace.length > 26) { const m = pace.sort((a, b) => a - b)[13]; pace = []; if (m > 27 && !gym.softer() && m > 75) { S.set.flat = 1; save(); dropGym(); render(); toast('Switched to simple pictures, because the 3D gym was running slowly here. You can change it back in Settings.'); } } }
}
let sizeT; addEventListener('resize', () => { clearTimeout(sizeT); sizeT = setTimeout(place, 120); });
{ let px = null; addEventListener('pointerdown', e => { px = e.target.closest('#mirror') && !e.target.closest('button') ? e.clientX : null; }); addEventListener('pointermove', e => { if (px === null || !gym || cur.s !== 'locker') return; gym.turn((e.clientX - px) * .012); px = e.clientX; if (!moving()) gym.still(); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { px = null; }); }

// ---------------- screens ----------------
let cur = { s: 'home', a: null }, last = null, anim = 0;
const btn = (t, act, c = '', extra = '') => `<button type="button" class="${c}" data-act="${act}" ${extra}>${t}</button>`;
const bar = (t, back = 'home') => `<header class="bar">${btn('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12l8 8"/></svg>', 'go:' + back, 'ico', 'aria-label="Back"')}<h1 tabindex="-1">${t}</h1></header>`;
const icon = { gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>' };
function go(s, a = null, stay) {
  cancelAnimationFrame(anim); clearInterval(timer); clearTimeout(idleT);
  const push = !stay && (cur.s !== s || cur.a !== a); cur = { s, a };
  if (push) try { history.pushState({ s, a }, ''); } catch (e) {}
  render(); if (!stay || s === 'play') { scrollTo(0, 0); const h = $('h1', app); if (s !== 'play' && h) h.focus({ preventScroll: true }); }
}
function render() {
  document.body.dataset.screen = cur.s; document.body.classList.toggle('rm', calm()); document.title = 'Crimpossible: the daily climbing game';
  (screens[cur.s] || screens.home)(cur.a); showGym();
}
addEventListener('popstate', e => { if ($('#dlg').open) $('#dlg').close(); const st = e.state || { s: 'home' }; cur = { s: st.s === 'play' && !run() ? 'home' : st.s, a: st.a || null }; cancelAnimationFrame(anim); clearInterval(timer); render(); scrollTo(0, 0); });
const countdown = () => { const m = Math.ceil(toMidnight(Date.now()) / 6e4); return m > 59 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
const tierLine = x => x.t ? `${TIERS[x.t].n}, ${plural(x.p, 'point')}` : 'No hold, 0 points';
const dots = res => res.map(x => holdIcon(x.t, 26)).join('');
const recGrade = r => gradeOf(r.score, r.max, !r.day);
const beat = (() => { const m = /[?&]beat=(\d{1,5})-(\d{1,4})\b/.exec(location.search); return m ? { n: +m[1], s: +m[2] } : null; })();

const HERO = [[1, 78, 372, 1.15, -8, 3], [1, 318, 392, 1, 12, 9], [3, 196, 318, 1.1, 6, 5], [2, 92, 226, 1, 18, 4], [2, 312, 262, 1, -25, 8], [4, 196, 176, 1.1, -6, 6], [5, 322, 138, 1, 0, 2]];
const HERO_POSE = { c: [222, 238], hip: [226, 274], h: [[196, 180], [300, 246]], f: [[192, 306], [266, 316]] };
const screens = {
  home() {
    tidy(); const d = today(), D = daily(d), rec = S.days[d], open = S.open.daily, st = streak(), oth = S.open.other;
    let hero, cta;
    if (!flat()) hero = `<div class="gap" id="gap"></div>${rec ? '' : '<button type="button" class="spot" id="at-jug" data-act="egg:spin" aria-label="A yellow jug"></button>'}<button type="button" class="spot tall" id="at-climber" data-act="egg:chalk" aria-label="The climber"></button>`;
    else if (rec) hero = routeSvg({ w: 390, h: 430, tiers: rec.res.map(x => x.t), seed: rec.n, s: .95, climberAt: rec.res.length - 1, look: S.look, bg: false, top: 40, bottom: 40, cls: 'hero' }).svg;
    else hero = `<svg class="hero" viewBox="0 0 390 430" preserveAspectRatio="xMidYMax meet">${HERO.map((h, i) => `<g class="h" ${i ? '' : 'role="button" tabindex="0" data-act="egg:spin" aria-label="A yellow jug"'}>${hold(...h)}</g>`).join('')}<g class="climber" role="button" tabindex="0" data-act="egg:chalk" aria-label="The climber">${climber(HERO_POSE, S.look)}</g></svg>`;
    if (!D) cta = `<h2>The wall opens on ${niceDay(B.start, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><p>Warm up with some bouldering until then.</p>${btn('Go bouldering', 'go:practice', 'big')}`;
    else if (rec) cta = `<div class="done"><b class="grade">${recGrade(rec)}</b><div><h2>Route ${rec.n} climbed</h2><p>${plural(rec.score, 'point')}. Next route in <span class="cd">${countdown()}</span>.</p></div></div>${btn('See your route', 'day:' + d, 'big')}`;
    else cta = `${beat && beat.n === D.n ? `<p class="beat"><b>Someone scored ${beat.s} on this route.</b> Your turn.</p>` : ''}${st.now || S.first ? `<h2>Route ${D.n}</h2><p>Seven new prompts, 25 seconds each.</p>` : `<p>Seven climbing prompts, 25 seconds each. The rarer your right answer, the smaller the hold and the bigger the score.</p>`}${btn(open ? `Carry on from move ${Math.min(N, open.i + 1)}` : 'Climb today’s route', 'daily', 'big')}`;
    app.innerHTML = `<section class="top"><header class="brand"><h1 tabindex="-1" class="mark">Crimpossible</h1>${st.now ? `<span class="chip" title="One rest day a week won’t break it">${st.now}-day streak</span>` : ''}${btn(icon.gear, 'go:settings', 'ico', 'aria-label="Settings"')}</header>
      <div class="stage">${rec ? '' : '<p class="head">Find the hold nobody else grabs.</p>'}${hero}${eggButtons()}</div>
      <div class="card cta">${cta}<div class="links">${btn('Bouldering practice', 'go:practice', 'link')}${btn('How to play', 'go:guide', 'link')}</div></div></section>
      <section class="more">${oth ? `<div class="card row"><p>You’re halfway up a ${oth.m === 'archive' ? 'route from the Archive' : oth.m === 'project' ? 'project session' : 'bouldering session'}.</p>${btn('Carry on', 'resume', 'small')}</div>` : ''}
      ${targetCard()}
      <nav class="tiles" aria-label="More climbing">${[['practice', 'Bouldering', 'Pick topics, climb with or without a clock', 1], ['projects', 'Projects', 'Go back to the moves that beat you', 4], ['archive', 'Archive', 'Climb any route you missed', 3], ...(API ? [['board', 'Leaderboard', 'Today’s highest scores', 5]] : []), ['log', 'Logbook', 'Your grades, stats and trophies', 2], ['locker', 'Locker', 'Dress your climber', 1]].map(([s, n, t, k], i) => btn(`${holdIcon(k, 44)}<span><b>${n}</b><small>${t}</small></span>`, 'go:' + s, 'tile t' + i)).join('')}</nav>
      ${floorArt()}
      <footer><p>Crimpossible is free, with no sign-up. Hold sizes are our own estimate of how rare an answer is, not live player data.</p><p><a href="how-to-play.html">How to play</a> <a href="privacy.html">Privacy</a></p></footer></section>`;
    idle(!rec || !flat());
  },
  play() {
    const r = run(); if (!r) return go('home', null, true); const p = prompt(r), A = asking(r), n = r.ids.length, x = r.res[r.i];
    const what = r.m === 'boulder' || r.m === 'project' ? 'Problem' : 'Move', tiers = r.ids.map((_, i) => (r.res[i] ? r.res[i].t : null));
    const R = !flat() ? { svg: '' } : routeSvg({ w: 390, h: 300, tiers, seed: r.n || 3, s: .8, hs: .85, climberAt: r.res.length - 1, look: S.look, bg: false, top: 34, bottom: 34, cls: 'mini' });
    if (A) {
      app.innerHTML = `<div class="play"><header class="bar">${btn('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12l8 8"/></svg>', 'go:home', 'ico', 'aria-label="Leave this climb. Your place is saved, but the clock keeps going."')}<h1 tabindex="-1">${what} ${r.i + 1} of ${n}</h1><b class="secs" id="secs" aria-hidden="true">${r.secs ? '' : '∞'}</b></header>
        ${r.secs ? '<div class="grip" aria-hidden="true"><i id="grip"></i></div>' : ''}
        <p class="tape" id="q">${esc(p.q)}</p>
        <form id="f" autocomplete="off"><label class="sr" for="guess">Your answer</label><input id="guess" maxlength="120" enterkeyhint="go" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="q" placeholder="Your answer"><button class="big">Grab</button></form>
        <p id="msg" role="status"></p>${btn(`Skip this ${what.toLowerCase()}`, 'skip', 'small alt skip')}${flat() ? `<div class="wallbit">${R.svg}</div>` : '<div class="gap" id="gap"></div>'}</div>`;
      const g = $('#guess'); g.value = draftGet(); g.focus({ preventScroll: true }); if (r.i === 0 || !r.spoke || r.spoke !== r.i + 1) { r.spoke = r.i + 1; say(p.q); }
      if (r.secs) { lastSec = -1; tick(); timer = setInterval(tick, 200); }
    } else {
      const nm = x.t ? esc(x.n) : 'Slipped!', mean = meaning(x.n), same = x.n && keyExact(words(x.g)) === keyExact(words(x.n)), best = p.a.filter(a => a[1] > 3 && a[0] !== x.n && meaning(a[0]))[(r.i + p.id) % 5];
      const said = x.t ? (x.ai ? '<p>That wasn’t on our list, so the AI checker tested it. It holds.</p>' : same ? '' : `<p>You said “${esc(x.g)}”.</p>`) : `<p>${x.u ? esc(x.u) : x.g ? `You ended on “${esc(x.g)}”.` : 'You let go of that one.'}</p>`, about = mean ? `<p class="mean">${mean}</p>` : '', head = `<header class="bar"><h1 tabindex="-1">${what} ${r.i + 1} of ${n}</h1><b class="secs">${scoreOf(r)} pts</b></header>`, name = `<h2>${nm}</h2><p class="tl" style="color:${TIERS[x.t].dark}">${tierLine(x)}</p>${said}`;
      app.innerHTML = `<div class="play reveal">${!flat() ? `<div class="first">${head}<div class="card got t${x.t}${landing && gym && !calm() ? ' wait' : ''}">${name}</div><div class="gap" id="gap"></div></div>` : `${head}
        <p class="tape small">${esc(p.q)}</p>
        <div class="got t${x.t}"><svg class="bighold" viewBox="-75 -58 150 116" aria-hidden="true">${hold(x.t, 0, 0, x.t === 5 ? 2.6 : x.t === 2 ? 1.6 : x.t === 4 ? 2.6 : 1.9, x.t === 2 ? 60 : -7, 6)}</svg>${name}${about}</div>
        <div class="wallbit">${R.svg}</div>`}
        <div class="card others">${flat() ? '' : `<p><b>${esc(p.q)}</b></p>${about}`}<h3>What else was up there</h3>${othersHtml(p, x.n)}${best ? `<p class="mean"><b>${esc(best[0])}:</b> ${meaning(best[0])}</p>` : ''}
        <details><summary>Every answer on our list</summary>${fullList(p)}</details>${API && r.rej.length + (x.t ? 0 : x.g ? 1 : 0) ? btn('We got an answer wrong? Tell us', 'report', 'link') : ''}</div>
        <div class="stick">${btn(r.i + 1 < n ? `Next ${what.toLowerCase()}` : 'Top out', 'next', 'big', 'id="next"')}</div></div>`;
      $('#next').focus({ preventScroll: true });
      if (flat() && !calm()) animate($('.wallbit svg'), R, tiers.map(t => t || 0), .8, 390, 300, r.i - 1, r.i);
    }
  },
  result() {
    if (!last) return go('home', null, true); const { rec, got } = last, day = rec.day, tiers = rec.res.map(x => x.t), n = tiers.length, st = streak(), h = Math.max(360, n * 74 + 40);
    const title = rec.m === 'boulder' ? 'Bouldering session' : rec.m === 'project' ? 'Project session' : `Route ${rec.n}`, misses = rec.res.filter(x => x.t < 2).length, vs = beat && beat.n === rec.n && rec.m === 'daily' ? rec.score - beat.s : null;
    const label = `Your route, bottom to top: ${rec.res.map(x => TIERS[x.t].n.toLowerCase()).join(', ')}.`, R = !flat() ? { svg: `<div class="gap" id="gap" role="img" aria-label="${label}"></div>` } : routeSvg({ w: 390, h, tiers, seed: rec.n || 3, s: 1.05, climberAt: calm() || !last.fresh ? n - 1 : -1, look: S.look, bg: false, top: 70, bottom: 60, cls: 'route', label });
    app.innerHTML = `${bar(title)}<div class="cols"><div class="col"><div class="wallroute">${R.svg}</div></div><div class="col">
      <div class="card sum"><b class="grade">${recGrade(rec)}</b><p class="pts">${plural(rec.score, 'point')}</p><p>${rec.m === 'daily' || rec.m === 'archive' ? `${rec.late || rec.m === 'archive' ? 'Climbed from the Archive.' : ''}` : ''} ${got && got.pb ? '<b>Your hardest route yet.</b>' : ''} ${rec.m === 'daily' && st.now > 1 ? `${st.now}-day streak.` : ''}</p>
      ${vs === null ? '' : `<p><b>${vs > 0 ? `You beat their ${beat.s} by ${vs}.` : vs ? `Their ${beat.s} still stands, by ${-vs}.` : 'A dead heat.'}</b></p>`}<p id="cmp">${cmpText(rec)}</p>
      <div class="btns">${btn('Share result', 'share', 'big')}${btn('Save picture', 'picture', 'big alt')}</div></div>
      ${got && last.fresh ? rewards(got) : ''}
      ${rec.m === 'daily' && API ? boardJoin(day) : ''}
      <div class="card"><h2>Move by move</h2><ol class="moves">${rec.res.map((x, i) => `<li>${holdIcon(x.t, 40)}<div><p>${esc(x.q)}</p><b>${x.t ? esc(x.n) : x.g ? `“${esc(x.g)}” didn’t hold` : 'No answer'}</b> <span style="color:${TIERS[x.t].dark}">${tierLine(x)}</span>${promptOf(B, x.id) ? `<details><summary>What else was up there</summary>${othersHtml(promptOf(B, x.id), x.n)}</details>` : ''}</div></li>`).join('')}</ol></div>
      <div class="card"><h2>${rec.m === 'daily' ? `Next route in <span class="cd">${countdown()}</span>` : 'Keep climbing'}</h2><div class="btns">${misses ? btn(`Work the ${plural(misses, 'move')} that beat you`, 'work', 'small') : ''}${rec.m === 'boulder' ? btn('Another session', 'go:practice', 'small') : btn('Go bouldering', 'go:practice', 'small')}${btn('Home', 'go:home', 'small alt')}</div></div></div></div>`;
    topped = last.fresh; if (flat() && last.fresh && !calm()) animate($('.route'), R, tiers, 1.05, 390, h, -1, n - 1);
    if (last.fresh) say(`${title} finished. Grade ${recGrade(rec)}, ${plural(rec.score, 'point')}.`); last.fresh = false;
    if (rec.m === 'daily' && API) loadBoard(day);
  },
  practice() {
    const P = S.seen.pr || { t: [], secs: 25, n: 5 };
    app.innerHTML = `${bar('Bouldering')}<div class="card"><p>Short sessions on the topics you choose. Prompts you haven’t seen come up first. Nothing here touches your streak.</p>
      <form id="pf"><fieldset><legend>Topics</legend><div class="chips">${B.topics.map(([k, n]) => `<label><input type="checkbox" name="t" value="${k}" ${P.t.includes(k) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div><p class="hint">Leave them all off for a mix of everything.</p></fieldset>
      <fieldset><legend>Problems</legend><div class="chips">${[3, 5, 7, 10].map(n => `<label><input type="radio" name="n" value="${n}" ${P.n === n ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>Clock</legend><div class="chips">${[[25, '25 seconds'], [45, '45 seconds'], [0, 'No clock']].map(([n, t]) => `<label><input type="radio" name="s" value="${n}" ${P.secs === n ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
      <button class="big">Start climbing</button></form></div>${projectCard()}<div class="card row"><p>Rather have a full route? Every past Daily is in the Archive.</p>${btn('Open the Archive', 'go:archive', 'small')}</div>`;
  },
  projects() { app.innerHTML = `${bar('Projects')}${projectCard(true)}`; },
  archive(a) {
    const d0 = today(), n = Math.max(0, routeNo(d0) - 1), show = a || 30; let rows = '';
    for (let i = 1; i <= Math.min(n, show); i++) { const d = addDays(d0, -i), r = S.days[d], D = daily(d); rows += `<li>${btn(`<b>Route ${D.n}</b><span>${niceDay(d)}</span>${r ? `<i class="grade">${recGrade(r)}</i>` : '<i class="go">Climb</i>'}`, (r ? 'day:' : 'arch:') + d, 'arow' + (r ? ' done' : ''))}</li>`; }
    app.innerHTML = `${bar('Archive')}<div class="card"><p>Climb any past route. It earns a little chalk and goes in your logbook, but only today’s route counts for your streak.</p>${n ? `<ul class="arch">${rows}</ul>${n > show ? btn('Show older routes', 'older:' + (show + 60), 'small') : ''}` : '<p><b>No past routes yet.</b> Today’s is the first. It will be here tomorrow.</p>'}</div>`;
  },
  log() {
    const D = dayRecs(), st = streak(), c = S.c, tot = c.moves || 1, avg = D.length ? D.reduce((a, r) => a + r.score / r.max, 0) / D.length * 100 : 0, best = D.reduce((a, r) => (!a || r.score / r.max > a.score / a.max ? r : a), null), rec = D.slice(-14), lv = LEVELS.findIndex(l => l[1] === level(S.chalk)), nx = LEVELS[lv + 1];
    const mx = Math.max(1, ...c.tiers), W = week();
    app.innerHTML = `${bar('Logbook')}<div class="card lvl"><h2>${level(S.chalk)}</h2><p>${S.chalk.toLocaleString('en-GB')} chalk. ${nx ? `${plural(nx[0] - S.chalk, 'more', 'more')} to become a ${nx[1].toLowerCase()}.` : 'Nowhere left to climb.'}</p>${nx ? `<div class="meter"><i style="width:${Math.round(100 * (S.chalk - LEVELS[lv][0]) / (nx[0] - LEVELS[lv][0]))}%"></i></div>` : ''}</div>
      ${W ? `<div class="card week"><h2>Your week on the wall</h2><p>${W.label}</p>${weekList(W)}${btn('Save as a picture', 'weekpic', 'small')}</div>` : ''}
      <div class="card"><h2>Daily routes</h2>${D.length ? `<dl class="nums"><div><dt>Climbed</dt><dd>${D.length}</dd></div><div><dt>Streak</dt><dd>${st.now}</dd></div><div><dt>Best streak</dt><dd>${st.best}</dd></div><div><dt>Average</dt><dd>${gradeOf(avg, 100)}</dd></div><div><dt>Hardest</dt><dd>${recGrade(best)}</dd></div><div><dt>Top score</dt><dd>${Math.max(...D.map(r => r.score))}</dd></div></dl>${st.rest ? `<p class="hint">Rest day used on ${niceDay(st.rest)}. You get one in any seven days.</p>` : '<p class="hint">One missed day in any seven is a rest day. It won’t break your streak.</p>'}
        <h3>Recent routes</h3><div class="cols14" role="img" aria-label="${rec.map(r => `Route ${r.n}: ${r.score} points, ${recGrade(r)}`).join('. ')}">${rec.map(r => `<div><span>${recGrade(r)}</span><i style="height:${Math.max(4, Math.round(110 * r.score / r.max))}px"></i><small>${r.n}</small></div>`).join('')}</div>` : `<p>Nothing here yet. Climb today’s route and it will be the first line in your logbook.</p>${btn('Climb today’s route', 'daily', 'small')}`}</div>
      <div class="card"><h2>Holds you’ve caught</h2><ul class="hb">${[1, 2, 3, 4, 5, 0].map(t => `<li>${holdIcon(t, 34)}<b>${TIERS[t].n}</b><span class="track"><i style="width:${Math.round(100 * c.tiers[t] / mx)}%;background:${TIERS[t].hex}"></i></span><em>${c.tiers[t]}</em></li>`).join('')}</ul>${c.moves ? `<p class="hint">${plural(c.moves, 'move')} tried, ${Math.round(100 * (tot - c.tiers[0]) / tot)}% caught${c.ai ? `, ${c.ai} with an answer that wasn’t on our list` : ''}.</p>` : ''}</div>
      <div class="card"><h2>By topic</h2><ul class="hb topics">${B.topics.map(([k, n]) => { const v = S.tp[k], a = v ? Math.round(v[1] / v[0]) : 0; return `<li><b>${n}</b><span class="track"><i style="width:${a}%"></i></span><em>${v ? a : '–'}</em></li>`; }).join('')}</ul><p class="hint">Average points a move.</p></div>
      <div class="card"><h2>Trophies</h2><p>${Object.keys(S.tr).length} of ${TROPHIES.length}</p><ul class="troph">${TROPHIES.map(t => `<li class="${S.tr[t[0]] ? 'on' : ''}">${holdIcon(S.tr[t[0]] ? 1 + t[0].length % 5 : 0, 36)}<div><b>${t[1]}</b><small>${t[2]}${S.tr[t[0]] ? `. Won ${niceDay(S.tr[t[0]], { day: 'numeric', month: 'short' })}` : ''}</small></div></li>`).join('')}</ul></div>
      ${all().length ? `<div class="card"><h2>Recent climbs</h2><ul class="arch">${all().sort((a, b) => b.at - a.at).slice(0, 12).map(r => `<li>${btn(`<b>${r.day ? 'Route ' + r.n : r.m === 'project' ? 'Projects' : 'Boulders'}</b><span class="dots">${dots(r.res)}</span><i class="grade">${recGrade(r)}</i>`, 'rec:' + r.at, 'arow done')}</li>`).join('')}</ul></div>` : ''}`;
  },
  locker() {
    trying = { ...S.look }; const seg = (k, t) => `<button type="button" data-act="rack:${k}" class="${rack === k ? 'on' : ''}" aria-pressed="${rack === k}">${t}</button>`;
    app.innerHTML = `<div class="fit">${bar('Locker')}<div class="mirror" id="mirror"><div class="gap" id="gap">${flat() ? '<svg viewBox="22 4 76 184" aria-hidden="true"></svg>' : ''}</div>
      ${rackRows().map(([k, t]) => `<div class="pair" data-k="${k}"><button type="button" data-act="wear:${k}:-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12l7 7"/></svg><small></small></button><button type="button" data-act="wear:${k}:1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg><small></small></button></div>`).join('')}</div>
      <p class="fitnote" id="fitnote"></p><div class="fitbar"><div class="seg" role="group" aria-label="What the arrows change">${seg('style', 'Style')}${seg('colour', 'Colour')}</div>${btn('Surprise me', 'surprise', 'small')}${flat() ? '' : btn('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a8 8 0 1 0 1 6M20 3v6h-6"/></svg>', 'turn', 'ico', 'aria-label="Turn round"')}</div></div>`;
    showFit();
  },
  board(d) {
    if (!API) return go('home', null, true); d = d || today(); const t = today();
    app.innerHTML = `${bar('Leaderboard')}<div class="card"><div class="chips tabs">${[[t, 'Today'], [addDays(t, -1), 'Yesterday']].filter(x => routeNo(x[0]) > 0).map(([k, n]) => btn(n, 'board:' + k, k === d ? 'on' : '', `aria-pressed="${k === d}"`)).join('')}</div><h2>Route ${routeNo(d)}</h2><div id="bd"><p>Loading…</p></div></div>${d === t ? boardJoin(d) : ''}<p class="hint wide">Only you choose whether to join. Names are checked, scores are worked out again by our server, and nobody can see anything else about you.</p>`;
    loadBoard(d);
  },
  guide() {
    app.innerHTML = `${bar('How to play')}<div class="card"><h2>Find the hold nobody else grabs</h2><p>Each day brings a new route: seven climbing prompts, 25 seconds each. Any right answer gets you a hold. The one everyone says is a big easy jug. The one hardly anyone thinks of is a one-finger mono, and it’s worth ten times as much.</p>${tierTable()}<p>Wrong answers cost nothing but time, so keep trying until the clock runs out. Miss a move and you score nothing for it.</p></div>
      <div class="card"><h2>Grades</h2><p>Your score, as a share of the most you could have scored, becomes a climbing grade. Routes run from 3 to 9c, like real sport climbs. Bouldering sessions run from VB to V17.</p><p class="hint">Hold sizes are our own estimate of how rare an answer is. They aren’t live player data.</p></div>
      <div class="card"><h2>Answers that aren’t on our list</h2><p>${plural(Math.floor(B.prompts.reduce((n, p) => n + p.a.length, 0) / 100) * 100, 'answer')} are built in, and spelling slips are fine. If yours isn’t there, an AI checker tests it while the clock is stopped. A right answer that’s new to us counts as a sloper.${API ? '' : ' The checker isn’t switched on yet.'}</p><p>Only the prompt and what you typed are sent. Don’t type anything personal. <a href="privacy.html">Privacy</a></p></div>
      <div class="card"><h2>Streaks and rest days</h2><p>Climb the Daily every day to build a streak. Climbers need rest, so one missed day in any seven won’t break it. A new route goes up at midnight, London time.</p></div>${btn('Back to the wall', 'go:home', 'big')}`;
  },
  settings() {
    const tog = (k, t, h) => `<label class="tog"><span><b>${t}</b><small>${h}</small></span><input type="checkbox" role="switch" data-set="${k}" ${S.set[k] ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
    app.innerHTML = `${bar('Settings')}<div class="card">${tog('snd', 'Sound', 'Clacks, falls and a tune at the top')}${tog('rm', 'Less movement', 'Turns off every animation')}${tog('flat', 'Simple pictures', 'Swaps the 3D gym for flat drawings. Try it if the game stutters or your phone gets hot')}${API ? tog('mute', 'Don’t count this device', 'Leaves your climbs out of the player totals') : ''}</div>
      ${S.lb ? `<div class="card"><h2>Leaderboard name</h2><p>You’re climbing as <b>${esc(S.lb.name)}</b>.</p>${btn('Change name', 'rename', 'small')}${btn('Leave the leaderboard', 'unjoin', 'small alt')}</div>` : ''}
      <div class="card"><h2>Your progress</h2><p>Everything is saved in this browser only. Save a copy if you’re changing phone or clearing your browser.</p><div class="btns">${btn('Save a copy', 'backup', 'small')}<label class="btn small alt">Load a copy<input type="file" id="restore" accept="application/json,.json" class="sr"></label></div></div>
      <div class="card"><h2>Keep it handy</h2><p>${installEvt ? 'Put Crimpossible on your home screen. It works without a signal too.' : 'Use your browser’s “Add to Home Screen” to keep Crimpossible as an app. It works without a signal too.'}</p>${installEvt ? btn('Install', 'install', 'small') : ''}</div>
      <div class="card"><h2>Start again</h2><p>Deletes your logbook, streak, chalk and kit from this browser. There’s no undo.</p>${btn('Delete everything', 'wipe', 'small danger')}</div><p class="hint wide">Version ${VERSION}. <a href="privacy.html">Privacy</a></p>`;
  },
};

// ---------------- pieces of screens ----------------
const tierTable = () => `<table class="tiers"><caption class="sr">Hold types and points</caption><tbody>${[1, 2, 3, 4, 5].map(t => `<tr><td>${holdIcon(t, 46)}</td><th scope="row">${TIERS[t].n}<small>${TIERS[t].d}</small></th><td class="pt">${TIERS[t].p}</td></tr>`).join('')}</tbody></table>`;
function othersHtml(p, mine) {
  return `<ul class="oth">${[5, 4, 3, 2, 1].map(t => { const l = p.a.filter(a => a[1] === t && a[0] !== mine).map(a => a[0]); if (!l.length) return ''; const k = (p.id * 7 + routeNo(today())) % l.length, s = [...l.slice(k), ...l.slice(0, k)].slice(0, 3); return `<li>${holdIcon(t, 30)}<span><b style="color:${TIERS[t].dark}">${TIERS[t].n}</b> ${s.map(esc).join(', ')}</span></li>`; }).join('')}</ul>`;
}
const fullList = p => [5, 4, 3, 2, 1].map(t => { const l = p.a.filter(a => a[1] === t); return l.length ? `<p><b style="color:${TIERS[t].dark}">${TIERS[t].n}s:</b> ${l.map(a => esc(a[0])).join(', ')}.</p>` : ''; }).join('');
const targetCard = () => { const d = today(); if (!daily(d)) return ''; const done = S.tg.d === d ? S.tg.done : []; return `<div class="card tg"><h2>Today’s targets</h2><ul>${targets(d).map(t => `<li class="${done.includes(t[0]) ? 'on' : ''}"><i aria-hidden="true"></i>${t[1]}<span class="sr">${done.includes(t[0]) ? ', done' : ', not done'}</span></li>`).join('')}</ul><p class="hint">Any climb counts. Each one earns 50 chalk.</p></div>`; };
const projIds = lim => Object.entries(S.best).filter(([id, b]) => b[1] <= lim && promptOf(B, +id)).sort((a, b) => a[1][1] - b[1][1] || (a[1][2] < b[1][2] ? -1 : 1)).map(x => +x[0]);
function projectCard(full) {
  const miss = projIds(0), jug = projIds(1).filter(id => S.best[id][1] === 1);
  return `<div class="card"><h2>${full ? 'Moves to go back for' : 'Projects'}</h2>${miss.length + jug.length ? `<p>${miss.length ? `${plural(miss.length, 'prompt')} threw you off.` : 'Nothing has thrown you off.'} ${jug.length ? `${plural(jug.length, 'prompt')} only ever gave you a jug.` : ''}</p><div class="btns">${miss.length ? btn('Retry the falls', 'proj:0', 'small') : ''}${jug.length ? btn('Find something rarer', 'proj:1', 'small') : ''}</div><p class="hint">Up to seven at a time, no clock.</p>` : '<p>Prompts you miss, or only find a jug for, turn up here so you can come back and beat them.</p>'}</div>`;
}
function rewards(g) {
  const l = [`<li><b>+${g.chalk} chalk</b></li>`, ...(g.tg.length ? [`<li>${plural(g.tg.length, 'target')} hit</li>`] : []), ...(g.tr.length ? [`<li>${g.tr.length > 1 ? 'Trophies' : 'Trophy'}: <b>${g.tr.map(t => t[1]).join(', ')}</b></li>`] : []), ...(g.lvl ? [`<li>You’re now a <b>${g.lvl.toLowerCase()}</b></li>`] : []), ...(g.unl.length ? [`<li>New kit: <b>${g.unl.join(', ')}</b></li>`] : [])];
  return `<div class="card rew"><h2>In the bag</h2><ul>${l.join('')}</ul>${g.unl.length ? btn('Open your locker', 'go:locker', 'small') : ''}</div>`;
}
// ---- the locker: arrows level with each part of the climber. Body, hair and styles are free; colours, shoes and hats unlock with chalk.
let rack = 'style', trying = null; // trying: what the climber in the mirror has on, which can include kit that's still locked
const RACK = { // [part, label, how far down the body: 0 is the top of the head, 1 the feet, does the flat drawing show it]
  style: [['hat', 'Headwear', -.03, 1], ['hair', 'Hair', .08, 1], ['face', 'Face', .19], ['cut', 'Top', .33], ['print', 'Pattern', .47], ['fit', 'Legs', .68], ['build', 'Shape', .93]],
  colour: [['hairc', 'Hair', .06, 1], ['skin', 'Skin', .19, 1], ['top', 'Top', .37, 1], ['legs', 'Legs', .66, 1], ['shoes', 'Shoes', .95, 1]] };
const rackRows = () => RACK[rack].filter(x => !flat() || x[3]), HAIRC = ['Ink', 'Brown', 'Copper', 'Blonde', 'Silver', 'Pink', 'Green'];
const kit = (k, i = trying[k]) => { const o = LOOK[k][i] || LOOK[k][0], col = k === 'skin' || k === 'hairc' ? o : Array.isArray(o) && k !== 'hat' ? o[1] : ''; return { n: k === 'skin' ? 'Tone ' + (i + 1) : k === 'hairc' ? HAIRC[i] : Array.isArray(o) ? o[0] : o, col, need: Array.isArray(o) ? o[2] : 0 }; };
function showFit(k) {
  const shut = [];
  for (const [id, t] of rackRows()) { const o = kit(id), lock = o.need > S.chalk, w = id === 'hairc' && trying.hair === 6 ? 'Hijab' : t, [a, b] = $$(`.pair[data-k=${id}] button`); a.setAttribute('aria-label', `Previous ${w.toLowerCase()}`); $('small', a).textContent = w; b.setAttribute('aria-label', `Next ${w.toLowerCase()}, now ${o.n}${lock ? ', locked' : ''}`); $('small', b).innerHTML = (o.col ? `<i style="background:${o.col}"></i>` : '') + o.n; b.className = lock ? 'lock' : ''; if (id === k) say(`${w}: ${o.n}${lock ? `. Locked until ${o.need.toLocaleString('en-GB')} chalk` : ''}`); }
  for (const id of ['hat', 'top', 'legs', 'shoes']) if (kit(id).need > S.chalk) shut.push([id, kit(id)]);
  const s = shut.find(x => x[0] === k) || shut[0], what = { hat: '', top: ' top', legs: ' legs', shoes: ' shoes' };
  $('#fitnote').innerHTML = s ? `Just trying on. <b>${s[1].n}${what[s[0]]}</b> unlocks at ${s[1].need.toLocaleString('en-GB')} chalk. You have ${S.chalk.toLocaleString('en-GB')}.` : `You have <b>${S.chalk.toLocaleString('en-GB')} chalk</b>. Climb to earn more. It unlocks kit and is never spent.`;
  if (flat()) $('#gap svg').innerHTML = climber({ c: [60, 62], h: [[34, 118], [86, 118]], f: [[50, 176], [70, 176]] }, trying); else if (gym) dressGym();
}
const keepFit = () => { for (const k in LOOK) if (kit(k).need <= S.chalk) S.look[k] = trying[k]; save(); };
const floorArt = () => `<div class="floor">${btn(`<svg viewBox="0 0 390 110" aria-hidden="true"><pattern id="dogp" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2" cy="2" r="1.3" fill="#8a4f1f"/></pattern><g id="dog" stroke="#1b1440" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M158,62q-20,3 -26,-9q-2,-6 5,-5q8,7 22,2Z" fill="#e8a85c" class="tail"/><path d="M150,68q-5,-29 28,-31q24,-2 40,4q16,8 14,27Z" fill="#e8a85c"/><path d="M152,67q0,-9 5,-15q30,18 72,4q3,5 3,11Z" fill="url(#dogp)" stroke="none"/><path d="M160,68q2,-15 18,-15q15,1 16,15Z" fill="#e8a85c"/><path d="M206,68q0,-7 8,-7h22q7,0 7,7Z" fill="#fff3e0"/><path d="M222,55q-3,-25 20,-26q20,0 24,15q12,1 12,11q-1,11 -14,11h-26q-14,0 -16,-11Z" fill="#e8a85c"/><path d="M262,45q16,-1 16,10q-1,11 -14,11h-12q-3,-17 10,-21Z" fill="#fff3e0"/><path d="M230,32q-13,3 -11,24q9,5 15,-6q4,-10 2,-17Z" fill="#b8743a"/><path d="M244,48q4,4 9,0M262,59q5,2 9,-1" fill="none"/><ellipse cx="274" cy="49" rx="4.4" ry="3.6" fill="#1b1440"/></g><path d="M284,30h9l-9,10h9M298,14h12l-12,13h12" fill="none" stroke="#1b1440" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`, 'egg:dog', 'dog', 'aria-label="A dog asleep on the crash mat"')}</div>`;

// ---- week summary: the last full Monday to Sunday ----
function week() {
  const t = today(), dow = (new Date(t + 'T12:00:00Z').getUTCDay() + 6) % 7, from = addDays(t, -dow - 7), D = dayRecs().filter(r => r.d >= from && r.d < addDays(from, 7)); if (D.length < 2) return null;
  const mv = D.flatMap(r => r.res), top = mv.filter(x => x.t).sort((a, b) => b.t - a.t || a.s - b.s)[0], b = D.reduce((a, r) => (r.score / r.max > a.score / a.max ? r : a));
  return { label: `${niceDay(from)} to ${niceDay(addDays(from, 6))}`, n: D.length, pts: D.reduce((a, r) => a + r.score, 0), best: recGrade(b), tiers: [0, 1, 2, 3, 4, 5].map(k => mv.filter(x => x.t === k).length), top };
}
const weekList = W => `<ul class="wk"><li><b>${W.n}</b> of 7 routes climbed</li><li><b>${W.pts.toLocaleString('en-GB')}</b> points</li><li><b>${W.best}</b> hardest route</li><li><b>${W.tiers[5]}</b> ${W.tiers[5] === 1 ? 'mono' : 'monos'} and <b>${W.tiers[4]}</b> ${W.tiers[4] === 1 ? 'crimp' : 'crimps'}</li>${W.top ? `<li>Best hold: <b>${esc(W.top.n)}</b></li>` : ''}</ul>`;

// ---- leaderboard ----
const boardJoin = d => { const r = S.days[d]; if (S.lb && S.lb.on) return `<div class="card"><div class="mini-board" id="mb"><p>You’re on the leaderboard as <b>${esc(S.lb.name)}</b>.</p></div>${cur.s === 'board' ? '' : btn('See the leaderboard', 'go:board', 'small')}</div>`; return `<div class="card"><h2>Put it on the board</h2>${r && !r.late ? `<p>Pick a name, or leave it blank and we’ll give you one. Please don’t use your real name.</p><form id="jf" class="inline"><label class="sr" for="nm">Leaderboard name</label><input id="nm" maxlength="18" autocomplete="off" placeholder="Like Crimpy Gecko"><button class="small">Join</button></form><p id="jm" role="status"></p>` : `<p>Finish today’s route first, then you can add your score.</p>${btn('Climb today’s route', 'daily', 'small')}`}</div>`; };
async function join(d, name) {
  const r = S.days[d]; if (!r || r.late) return null;
  if (!S.lb) S.lb = { key: uuid(), name: '', on: 0 };
  const v = await call('/join', { d, key: S.lb.key, name: name || S.lb.name || '', a: r.res.map(x => (x.t ? [x.n, x.ai ? 1 : 0, x.g] : null)) });
  if (v && v.name) { S.lb.name = v.name; S.lb.on = 1; save(); } return v;
}
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16)));
async function loadBoard(d) {
  const e = $('#bd') || $('#mb'); if (!e) return; const v = await call('/board', { d, key: (S.lb && S.lb.key) || '' }); if (!e.isConnected) return;
  if (!v || !v.top) { e.innerHTML = '<p>The leaderboard isn’t answering. Try again in a minute.</p>'; return; }
  if (e.id === 'mb') { if (v.me) e.innerHTML = `<p>You’re <b>${ordinal(v.me.rank)}</b> of ${v.n} as <b>${esc(v.me.name)}</b>.</p>`; return; }
  e.innerHTML = v.top.length ? `<ol class="board">${v.top.map(p => `<li class="${v.me && p.id === v.me.id ? 'me' : ''}"><b>${p.rank}</b><span>${esc(p.name)}</span><em>${p.score}</em>${v.me && p.id === v.me.id ? '' : btn('Compare', `cmp:${d}:${p.id}`, 'link', `aria-label="Compare with ${esc(p.name)}"`)}</li>`).join('')}</ol>${v.me && !v.top.some(p => p.id === v.me.id) ? `<p>You’re <b>${ordinal(v.me.rank)}</b> of ${v.n} with ${v.me.score}.</p>` : `<p class="hint">${plural(v.n, 'climber')} on the board.</p>`}` : '<p>Nobody has put their name up yet. First on the board?</p>';
}
const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
async function compare(d, id) {
  const mine = S.days[d]; if (!mine) return dialog('Climb it first', '<p>You can compare answers once you’ve finished this route yourself.</p>');
  const v = await call('/compare', { d, id: +id, key: (S.lb && S.lb.key) || '' });
  if (!v || !v.a) return dialog('Can’t compare yet', `<p>${v && v.e === 'join' ? 'Put your own score on the board first, then you can see everyone’s holds.' : 'The leaderboard isn’t answering. Try again in a minute.'}</p>`);
  dialog(`You and ${esc(v.name)}`, `<table class="vs"><thead><tr><th scope="col">Move</th><th scope="col">You</th><th scope="col">${esc(v.name)}</th></tr></thead><tbody>${mine.res.map((x, i) => `<tr><th scope="row">${i + 1}</th><td>${holdIcon(x.t, 28)} ${x.t ? esc(x.n) : 'No hold'}</td><td>${holdIcon(v.a[i] ? v.a[i][1] : 0, 28)} ${v.a[i] ? esc(v.a[i][0]) : 'No hold'}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total</th><td>${mine.score}</td><td>${v.score}</td></tr></tfoot></table>${btn('Report this name', 'badname:' + id, 'link')}`);
}

// ---- dialogs ----
let dlgOk = null, dlgFrom = null;
function dialog(title, html, ok, okText = 'OK', cancel) {
  const d = $('#dlg'); dlgOk = ok || null; dlgFrom = document.activeElement; d.innerHTML = `<h2 id="dlg-h" tabindex="-1">${title}</h2><div class="dbody">${html}</div><div class="btns">${btn(okText, 'dlg-ok', 'big' + (okText.startsWith('Delete') ? ' danger' : ''))}${cancel ? btn(cancel, 'dlg-no', 'big alt') : ''}</div>`;
  if (!d.open) d.showModal(); d.scrollTop = 0; $('#dlg-h').focus();
}
$('#dlg').addEventListener('close', () => { dlgOk = null; if (dlgFrom && dlgFrom.isConnected) dlgFrom.focus({ preventScroll: true }); });
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') e.target.close(); });
const howDialog = begin => dialog('Before you leave the ground', `<p>You’ll get seven prompts, 25 seconds each. Any right answer is a hold, but <b>the obvious one is only worth 10</b>. Think of something other climbers won’t.</p><ul class="scale">${[1, 2, 3, 4, 5].map(t => `<li>${holdIcon(t, 44)}<b>${TIERS[t].p}</b><small>${TIERS[t].n}</small></li>`).join('')}</ul><p>The rarer it is, the smaller the hold and the bigger the score. Wrong guesses are free. Keep trying until the clock runs out.</p>`, begin, 'Start climbing', 'Not yet');

// ---- clock ----
let lastSec = 0;
function tick() {
  const r = run(), e = $('#secs'); if (!r || !e || busy || !asking(r)) return; const ms = r.dl - Date.now(), s = Math.max(0, Math.ceil(ms / 1000));
  if (s !== lastSec) { lastSec = s; e.textContent = s + 's'; e.classList.toggle('low', s <= 5); if (s === 10 || s === 5) say(s + ' seconds'); if (s <= 5 && s > 0) sfx.tick(); }
  const g = $('#grip'); if (g) { const f = Math.max(0, Math.min(1, ms / (r.secs * 1000))); g.style.transform = `scaleX(${f})`; g.className = f < .22 ? 'low' : ''; }
  if (ms <= 0) { clearInterval(timer); submit($('#guess') ? $('#guess').value : draftGet(), true); }
}
const tell = (t, c = '') => { const m = $('#msg'); if (m) { m.textContent = ''; m.className = c; setTimeout(() => { m.textContent = t; }, 30); } };

// ---- movement: the climber goes from move a to move b ----
function animate(svg, R, tiers, s, w, h, a, b) {
  const g = $('.climber', svg); if (!g || a >= b) return; const each = b - a > 1 ? 620 : 900, P = []; for (let i = a; i <= b; i++) P.push(poseAt(i, R.spots, tiers, s, w, h)); const t0 = performance.now(), holds = $$('.h', svg);
  if (b - a > 1) holds.forEach(x => x.classList.add('wait')); else if (tiers[b]) holds[b].classList.add('bolt');
  let shown = 0;
  const f = now => {
    if (!g.isConnected || document.hidden && b - a === 1) return; const q = Math.max(0, Math.min(b - a, (now - t0) / each)), k = Math.min(b - a - 1, Math.floor(q));
    if (b - a > 1) while (shown <= k && shown < holds.length) { holds[shown].classList.remove('wait'); holds[shown].classList.add('bolt'); shown++; }
    g.innerHTML = climber(between(P[k], P[k + 1], q - k), S.look); if (q < b - a) anim = requestAnimationFrame(f);
  };
  anim = requestAnimationFrame(f);
}
// On the home wall the climber stops to chalk up now and then.
let idleT = 0;
function idle(on) {
  clearTimeout(idleT); if (!on || calm()) return;
  idleT = setTimeout(() => { if (cur.s !== 'home' || document.hidden || calm() || scrollY > 300) return idle(on); chalkUp(() => idle(on)); }, 6500);
}
function chalkUp(done) {
  if (gym) { if (!calm()) gym.chalk(); return done && done(); }
  const g = $('.hero .climber'); if (!g || calm() || S.days[today()]) return done && done(); const t0 = performance.now(), bag = [HERO_POSE.hip[0] + 8, HERO_POSE.hip[1] + 6], H = HERO_POSE.h[1];
  const f = now => { if (!g.isConnected) return; const t = (now - t0) / 1900, k = t < .3 ? ease(t / .3) : t < .65 ? 1 : 1 - ease((t - .65) / .35), j = t > .3 && t < .65 ? Math.sin(t * 60) * 3 : 0;
    g.innerHTML = climber({ ...HERO_POSE, h: [HERO_POSE.h[0], [H[0] + (bag[0] - H[0]) * k + j, H[1] + (bag[1] - H[1]) * k]] }, S.look) + (t > .35 && t < 1 ? `<g fill="#fff" opacity="${f1((1 - t) * 1.2)}">${[0, 1, 2, 3, 4].map(i => `<circle cx="${f1(bag[0] - 8 + i * 6)}" cy="${f1(bag[1] - (t - .35) * (30 + i * 9))}" r="${4 + (i * 3) % 5}"/>`).join('')}</g>` : '');
    if (t < 1) anim = requestAnimationFrame(f); else { g.innerHTML = climber(HERO_POSE, S.look); done && done(); } };
  anim = requestAnimationFrame(f);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(anim); clearTimeout(idleT); } else { if (cur.s === 'home') render(); else if (cur.s === 'play' && run() && asking(run())) tick(); wake(); } });

// ---- secrets on the home wall ----
const FACTS = ['Climbing made its Olympic debut at Tokyo 2020, which was held in 2021.', 'Lynn Hill was the first person to free climb the Nose on El Capitan, in 1993.', 'John Gill, a mathematician and gymnast, brought gymnasts’ chalk to climbing in the 1950s.', 'Adam Ondra’s 2017 route Silence was the first ever graded 9c.', 'Beth Rodden made the first ascent of the Yosemite crack Meltdown in 2008.', 'Wolfgang Güllich trained for Action Directe on the first campus board.'];
const EGG = {
  spin: ['A yellow jug', () => { if (gym && !calm()) gym.jug(); const h = $('.hero .h'); if (h) { h.classList.remove('spin'); void h.getBoundingClientRect(); h.classList.add('spin'); } return 'Spinner! Somebody tell the setter.'; }], chalk: ['The climber', () => { if (!gym) sfx.chalk(); chalkUp(); return 'Chalk: 1% friction, 99% stalling.'; }],
  nut: ['A shiny T-nut', () => 'You found the cross-threaded T-nut. Every wall has one. Nobody ever fixes it.'], note: ['A note taped to the wall', () => FACTS[(S.seen.fact = ((S.seen.fact || 0) + 1) % FACTS.length)]], dog: ['', () => { const d = $('.floor .dog'); d.classList.remove('wag'); void d.offsetWidth; d.classList.add('wag'); tone(420, 0, .12, 'square', .06, 200); return 'Good dog. Terrible spotter.'; }],
};
const eggButtons = () => ['nut', 'note'].map(k => `<button type="button" class="egg e-${k}" data-act="egg:${k}" aria-label="${EGG[k][0]}">${k === 'nut' ? '<i></i>' : k === 'note' ? '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M4,8L34,4L38,38L7,42Z" fill="#fff"/><path d="M11,17l19,-3M12,24l19,-3M13,31l11,-2" stroke="#7fb4cc" stroke-width="2.6"/><path d="M13,3l13,-2l1,8l-13,2Z" fill="#f0438f"/></svg>' : ''}</button>`).join('');
function egg(k) { toast(EGG[k][1]()); if (!S.eggs.includes(k)) { S.eggs.push(k); const w = checkTrophies(); if (w.length) setTimeout(() => toast(`Trophy: ${w[0][1]}!`), 2200); } save(); }

// ---- sharing ----
const site = () => (/^http/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, '') : 'https://crimpossible.example/');
const shareText = r => `Crimpossible ${r.day ? '#' + r.n : r.m === 'project' ? 'projects' : 'boulders'}: ${recGrade(r)}, ${r.score} points\n${r.res.map(x => TIERS[x.t].e).join('')}\n${site()}${r.day ? `?beat=${r.n}-${r.score}` : ''}`;
async function share(text) {
  S.c.shares++; save(); if (last && last.rec.m === 'daily') ping({ d: last.rec.day, e: 'share' });
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) return await navigator.share({ text }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('Copied. Paste it anywhere.'); } catch (e) { dialog('Copy your result', `<textarea readonly rows="4" aria-label="Your result">${esc(text)}</textarea>`); $('#dlg textarea').select(); }
}
const pic = (svg, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`)); });
async function picture(big, small, lines, res, seed, name) {
  try {
    await Promise.all([document.fonts.load('80px Bagel'), document.fonts.load('600 40px Figtree')]);
    const c = document.createElement('canvas'), W = 1080, H = 1350, x = c.getContext('2d'), tiers = res.map(r => r.t); c.width = W; c.height = H;
    if (gym) { gym.wear(S.look); gym.load(tiers.length, tiers, seed); gym.snap(x, W, H, 'route', { x: 430, y: 50, w: 560, h: 1130 }); worn = ''; showGym(); }
    else { x.drawImage(await pic(`<svg viewBox="0 0 ${W} ${H}"><defs><pattern id="t" width="90" height="90" patternUnits="userSpaceOnUse"><circle cx="45" cy="45" r="6" fill="#7fb4cc"/></pattern></defs>${wallBg(W, H)}<rect width="${W}" height="${H}" fill="url(#t)"/></svg>`, W, H), 0, 0); x.drawImage(await pic(routeSvg({ w: 390, h: 620, tiers, seed, s: 1.12, hs: 1.1, climberAt: tiers.length - 1, look: S.look, bg: false, top: 90, bottom: 60 }).svg, 640, 1020), 450, 150, 640, 1020); }
    // each line of words sits in its own caption box, like a comic
    let y = 56; const say = (t, font, size, px = 26) => { x.font = font; const w = x.measureText(t).width, h = size * (size < 40 ? 1.52 : 1.34); x.fillStyle = '#fff'; x.fillRect(50, y, w + px * 2, h); x.strokeStyle = x.fillStyle = '#1b1440'; x.lineWidth = 7; x.strokeRect(50, y, w + px * 2, h); x.fillText(t, 50 + px, y + size * (size < 40 ? 1.1 : .97)); y += h - 7; };
    say('Crimpossible', '58px Bagel', 58); say(big, '180px Bagel', 180, 34); say(small, '54px Bagel', 54); y += 26; lines.forEach(l => say(l, '700 36px Figtree', 36, 20));
    x.fillStyle = '#fff'; x.fillRect(0, H - 124, W, 124); x.fillStyle = '#1b1440'; x.fillRect(0, H - 124, W, 7); x.font = '44px Bagel'; x.fillText('Find the hold nobody else grabs.', 56, H - 44);
    const blobf = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blobf], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches) try { return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
    download(blobf, name); toast('Picture saved.');
  } catch (e) { toast('This browser couldn’t make the picture.'); }
}
const download = (b, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

// ---------------- what buttons do ----------------
const boulderIds = (topics, n) => { // unseen first, then the longest rested
  const l = B.prompts.filter(p => !topics.length || topics.includes(p.t)).map(p => [S.best[p.id] ? S.best[p.id][2] : '', Math.random(), p.id]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1])), D = daily(), skip = D && !S.days[today()] ? D.ids : []; // never spoil a Daily that hasn't been climbed
  return l.filter(x => !skip.includes(x[2])).slice(0, n).map(x => x[2]);
};
let installEvt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
const acts = {
  go: s => go(s), daily: startDaily, resume: () => resume('other'), next, skip: () => { if (!busy) land(0, null, ''); },
  day: d => { last = { rec: { ...S.days[d] }, got: null }; go('result'); }, rec: at => { last = { rec: all().find(r => r.at === +at), got: null }; go('result'); },
  arch: d => { const D = daily(d); start('archive', { day: d, n: D.n, ids: D.ids }); }, older: n => { go('archive', +n, true); },
  proj: k => { const ids = (+k ? projIds(1).filter(id => S.best[id][1] === 1) : projIds(0)).slice(0, N); if (ids.length) start('project', { ids, secs: 0 }); },
  work: () => { const ids = last.rec.res.filter(x => x.t < 2 && promptOf(B, x.id)).map(x => x.id); if (ids.length) start('project', { ids, secs: 0 }); },
  board: d => go('board', d), cmp: (d, id) => compare(d, id), badname: async id => { await call('/badname', { id: +id }); $('#dlg').close(); toast('Thanks. We’ll look at that name.'); },
  share: () => share(shareText(last.rec)), picture: () => { const r = last.rec; picture(recGrade(r), plural(r.score, 'point'), [r.day ? `Route ${r.n}` : 'Bouldering', ...[5, 4, 3, 2, 1].map(t => [t, r.res.filter(x => x.t === t).length]).filter(x => x[1]).map(([t, n]) => plural(n, TIERS[t].n.toLowerCase()))], r.res, r.n || 3, `crimpossible-${r.n || 'boulders'}.png`); },
  weekpic: () => { const W = week(); picture(W.best, `${W.pts.toLocaleString('en-GB')} points`, ['My week on the wall', `${W.n} of 7 routes`, plural(W.tiers[5], 'mono'), plural(W.tiers[4], 'crimp'), plural(W.tiers[3], 'sloper')], [1, 2, 3, 4, 5].map(t => ({ t })), 7, 'crimpossible-week.png'); },
  rack: k => { rack = k; const on = trying; screens.locker(); trying = on; showFit(); place(); $(`[data-act="rack:${k}"]`).focus({ preventScroll: true }); }, turn: () => { if (gym) { gym.turn(Math.PI); if (!moving()) gym.still(); } },
  wear: (k, d) => { const n = LOOK[k].length; trying[k] = (trying[k] + +d + n) % n; keepFit(); showFit(k); },
  surprise: () => { for (const k in LOOK) { const l = LOOK[k].map((_, i) => i).filter(i => kit(k, i).need <= S.chalk); trying[k] = l[Math.floor(Math.random() * l.length)]; } keepFit(); showFit(); say(`New climber: ${['hair', 'cut', 'fit'].map(k => kit(k).n.toLowerCase()).join(', ')}.`); },
  report: () => { const r = run(), p = prompt(r), l = [...new Set([...r.rej.map(x => x[0]), r.res[r.i].t ? '' : r.res[r.i].g].filter(Boolean))]; dialog('Which one should have counted?', `<p>${esc(p.q)}</p><div class="chips col">${l.map((a, i) => `<label><input type="radio" name="rep" value="${i}" ${i ? '' : 'checked'}><span>${esc(a)}</span></label>`).join('')}</div>`, async () => { const a = l[+$('#dlg [name=rep]:checked').value]; const v = await call('/report', { id: p.id, a }); toast(v && v.ok ? 'Thanks. We’ll take a look.' : 'Couldn’t send that. Try again later.'); }, 'Send', 'Cancel'); },
  rename: () => dialog('Change your name', '<p>Up to 18 letters or numbers. Leave it blank for a random one. Please don’t use your real name.</p><label class="sr" for="nn">New name</label><input id="nn" maxlength="18" autocomplete="off"><p id="nnm" role="status"></p>', async () => { const v = await call('/rename', { key: S.lb.key, name: $('#nn').value.trim() }); if (v && v.name) { S.lb.name = v.name; save(); render(); toast(`You’re now ${v.name}.`); } else { $('#nnm').textContent = v && v.e ? v.e : 'The leaderboard isn’t answering.'; return false; } }, 'Change', 'Cancel'),
  unjoin: () => dialog('Leave the leaderboard?', '<p>Your name and scores come off the board now. You can join again any time.</p>', async () => { const v = await call('/leave', { key: S.lb.key }); if (!v || !v.ok) { toast('Couldn’t reach the leaderboard. Try again later.'); return; } S.lb = null; save(); render(); }, 'Leave', 'Stay'),
  backup: () => { download(new Blob([JSON.stringify(S)], { type: 'application/json' }), `crimpossible-${today()}.json`); toast('Copy saved to your downloads.'); },
  install: async () => { if (installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); } },
  wipe: () => dialog('Delete everything?', `<p>Your ${plural(dayRecs().length, 'route')}, streak, chalk and kit will be gone for good.${S.lb ? ' Your leaderboard name goes too.' : ''}</p>`, async () => { if (S.lb) { const v = await call('/leave', { key: S.lb.key }); if (!v || !v.ok) { toast('Couldn’t reach the leaderboard to remove your name, so nothing was deleted. Try again later.'); return; } } S = blank(); try { store.removeItem(KEY); store.removeItem(KEY + '.draft'); store.removeItem(KEY + '.broken'); } catch (e) {} last = null; go('home'); toast('All gone. Fresh start.'); }, 'Delete it all', 'Keep it'),
  egg: k => egg(k), 'dlg-no': () => $('#dlg').close(), 'dlg-ok': async () => { const r = dlgOk ? await dlgOk() : null; if (r === false) return; $('#dlg').close(); const g = $('#guess'); if (g) g.focus({ preventScroll: true }); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const [k, ...a] = b.dataset.act.split(':'); if (Object.hasOwn(acts, k)) acts[k](...a); });
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'f') submit($('#guess').value, false);
  if (f.id === 'pf') { const v = new FormData(f), t = v.getAll('t'), n = +v.get('n'), secs = +v.get('s'); S.seen.pr = { t, n, secs }; const ids = boulderIds(t, n); start('boulder', { ids, secs }); }
  if (f.id === 'jf') { const b = $('button', f); b.disabled = true; join(today(), $('#nm').value.trim()).then(v => { b.disabled = false; if (v && v.name) { toast(`You’re on the board as ${v.name}.`); render(); } else $('#jm').textContent = v && v.e ? v.e : 'The leaderboard isn’t answering. Try again in a minute.'; }); }
});
document.addEventListener('input', e => { if (e.target.id === 'guess') draftSet(e.target.value); });
document.addEventListener('change', e => {
  const t = e.target; if (t.dataset.set) { S.set[t.dataset.set] = t.checked ? 1 : 0; save(); document.body.classList.toggle('rm', calm()); if (t.dataset.set === 'snd') sfx.clack(4); if (t.dataset.set === 'flat') { dropGym(); if (!t.checked) loadGym(); } }
  if (t.id === 'restore' && t.files[0]) t.files[0].text().then(x => { let o; try { o = JSON.parse(x); } catch (_) {} if (!isSave(o)) return dialog('That isn’t a Crimpossible copy', '<p>Choose the file you saved from this page. It’s called crimpossible, then a date.</p>'); dialog('Load this copy?', `<p>It has ${plural(Object.keys(o.days).length, 'route')} in it. It replaces everything saved in this browser.</p>`, () => { for (const k in o.days) if (!/^\d{4}-\d\d-\d\d$/.test(k)) delete o.days[k]; try { store.setItem(KEY, JSON.stringify(o).replace(/[<>]/g, '')); } catch (_) {} S = read(); last = null; go('home'); toast('Progress loaded.'); }, 'Load it', 'Cancel'); t.value = ''; });
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); const [k, a] = e.target.dataset.act.split(':'); acts[k](a); } if (e.key === 'Escape' && !$('#dlg').open && !['home', 'play'].includes(cur.s)) go('home'); });
// Another tab saved: take its progress, unless a climb is on in this one.
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; if (cur.s === 'play') { const mine = run(), o = read(), theirs = o.open[slot]; if (!mine || (theirs && theirs.res.length === mine.res.length && theirs.i === mine.i)) return; clearInterval(timer); S = o; go('home', null, true); toast('This climb carried on in another tab.'); } else { S = read(); render(); } });
setInterval(() => { $$('.cd').forEach(e => { e.textContent = countdown(); }); if (cur.s === 'home' && render.day && render.day !== today()) render(); render.day = today(); }, 15000);

tidy(); try { history.replaceState({ s: 'home', a: null }, ''); } catch (e) {}
render(); if (!flat()) setTimeout(loadGym, 30); document.fonts.ready.then(place);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
