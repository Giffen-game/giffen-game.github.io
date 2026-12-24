// Crimpossible rules: tiers, daily conditions, London dates, the schedule and the answer matcher.
// Pure functions only (no page, no storage). The game loads it as a script; the tests and tools require() it.
'use strict';
const TIERS = [ // hex, dark (text on white), light
  { k: 'fall', n: 'No hold', p: 0, hex: '#8fa5b1', dark: '#46545e', light: '#d5e2e9', e: '⚫', d: 'No answer, or none that counted.' },
  { k: 'jug', n: 'Jug', p: 10, hex: '#f7c51e', dark: '#7a4d00', light: '#ffeb94', e: '🟡', d: 'A big friendly bucket. The answer everybody grabs first.' },
  { k: 'pinch', n: 'Pinch', p: 25, hex: '#ff7a2f', dark: '#9c3600', light: '#ffc49b', e: '🟠', d: 'You have to squeeze a bit. Common, but not the first thing people say.' },
  { k: 'sloper', n: 'Sloper', p: 45, hex: '#19b89a', dark: '#04604f', light: '#96f0dc', e: '🟢', d: 'Nothing to pull on, only friction. Most people slide straight past it.' },
  { k: 'crimp', n: 'Crimp', p: 70, hex: '#f0438f', dark: '#8a0c49', light: '#ffb0d2', e: '🔴', d: 'A fingertip edge. Very few people find it.' },
  { k: 'mono', n: 'Mono', p: 100, hex: '#5b2be0', dark: '#2a0a86', light: '#bba3ff', e: '🟣', d: 'A one-finger pocket. Hardly anybody else is holding on.' },
];
const EVENTS = [
  { id: 'temps', n: 'Send temps', d: 'Cold, dry and sticky. Every right answer scores 10 extra.' },
  { id: 'crux', n: 'Crux at the top', d: 'The last move scores double.' },
  { id: 'warm', n: 'Flash start', d: 'The first move scores double.' },
  { id: 'tiny', n: 'Tiny holds day', d: 'Jugs score 0. Monos score 150.' },
  { id: 'greasy', n: 'Greasy holds', d: 'Too humid to pull hard. No answer scores more than 70.' },
  { id: 'auto', n: 'Auto belay', d: 'You’re well looked after. Every right answer scores at least 25.' },
  { id: 'speed', n: 'Speed wall', d: '20 seconds a move instead of 25.' },
];
const points = (ev, t, i, n) => {
  const p = TIERS[t].p; if (!t) return 0;
  switch (ev) {
    case 'temps': return p + 10;
    case 'crux': return i === n - 1 ? p * 2 : p;
    case 'warm': return i === 0 ? p * 2 : p;
    case 'tiny': return t === 1 ? 0 : t === 5 ? 150 : p;
    case 'greasy': return Math.min(p, 70);
    case 'auto': return Math.max(p, 25);
    default: return p;
  }
};
// The grade of a finished climb: share of the points that were there to be had. Routes get a French grade, boulders a V grade.
const GRADES = [[0, '3', 'VB'], [4, '4', 'V0'], [9, '5a', 'V1'], [15, '5c', 'V2'], [21, '6a', 'V3'], [27, '6a+', 'V4'], [33, '6b', 'V5'], [39, '6c', 'V6'], [45, '7a', 'V7'], [51, '7b', 'V8'], [57, '7c', 'V9'], [63, '8a', 'V10'], [69, '8a+', 'V11'], [75, '8b', 'V12'], [81, '8c', 'V13'], [87, '9a', 'V14'], [92, '9a+', 'V15'], [96, '9b', 'V16'], [99.5, '9c', 'V17']];
const gradeOf = (score, max, v) => { const pc = max ? 100 * score / max : 0; let g = GRADES[0]; for (const x of GRADES) if (pc >= x[0]) g = x; return g[v ? 2 : 1]; };

// ---- London days ----
const LDN = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' });
const dayKey = ms => LDN.format(new Date(ms));
const dayNo = (start, day) => Math.round((Date.parse(day + 'T12:00:00Z') - Date.parse(start + 'T12:00:00Z')) / 864e5) + 1; // 1 = first Daily
const addDays = (day, n) => new Date(Date.parse(day + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
// Milliseconds until the next London midnight (steps by the minute, so clock changes are right).
const toMidnight = ms => { const d = dayKey(ms); let lo = ms, hi = ms + 26 * 36e5; while (hi - lo > 500) { const m = (lo + hi) / 2; if (dayKey(m) === d) lo = m; else hi = m; } return hi - ms; };
// days[i] = [conditions id, seven prompt ids]. Past the end of the list it starts again, so the Daily can never break.
const dailyFor = (B, day) => { const n = dayNo(B.start, day); if (n < 1) return null; const [ev, ids] = B.days[(n - 1) % B.days.length]; return { n, ev, ids }; };

// ---- matcher ----
const NUM = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', fifteen: '15', twenty: '20' };
const SPELL = { colour: 'color', grey: 'gray', centre: 'center', fibre: 'fiber', fibreglass: 'fiberglass', mould: 'mold', tyre: 'tire', karabiner: 'carabiner', carabina: 'carabiner', biner: 'carabiner', krab: 'carabiner', aluminium: 'aluminum', moustache: 'mustache', doughnut: 'donut', metre: 'meter', practise: 'practice', pyjama: 'pajama', trainer: 'trainer', arete: 'arete', arrete: 'arete', fav: 'favourite', mum: 'mom', mums: 'moms' };
const ARTICLE = new Set(['a', 'an', 'the', 'my', 'your', 'his', 'her', 'their', 'our', 'some', 'of']);
// Words that change nothing about an answer. "no", "not", "without" and "never" are never dropped.
const FILLER = new Set(('to in on at with for from by and is are was it its that this them they you i we me be being been get getting got have having has use using do doing go going make making put putting ' +
  'really very quite just maybe probably think like eg example would could can might something thing things type kind sort name climb when if up about own too so').split(' '));
const fold = s => String(s).replace(/[łŁ]/g, 'l').replace(/[øØ]/g, 'o').replace(/ß/g, 'ss').replace(/ı/g, 'i').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const words = s => fold(s).replace(/['’‘`"“”]/g, '').replace(/&/g, ' and ').replace(/\bplus\b/g, '+').replace(/([0-9a-d]) \+/g, '$1+')
  .replace(/[^a-z0-9+.]+/g, ' ').replace(/\.(?!\d)|(?<!\d)\./g, ' ').replace(/(?<![0-9a-d])\+/g, ' ')
  .split(' ').filter(Boolean).map(w => { w = NUM[w] || w; if (SPELL[w]) return SPELL[w]; const one = w.replace(/s$/, ''); return SPELL[one] ? SPELL[one] + 's' : w; });
const stem = w => {
  if (/\d/.test(w) || w.length < 4) return w;
  if (/ies$/.test(w) && w.length > 4) w = w.slice(0, -3) + 'y';
  else if (/(ch|sh|x|ss|zz)es$/.test(w)) w = w.slice(0, -2);
  else if (/s$/.test(w) && !/(ss|us|is)$/.test(w)) w = w.slice(0, -1);
  const m = /^(.*[aeiouy].*)(ing|ed)$/.exec(w);
  if (m && m[1].length > 2) { w = m[1]; if (/([bdfgmnprt])\1$/.test(w)) w = w.slice(0, -1); }
  return w.length > 3 ? w.replace(/e$/, '') : w;
};
const plain = ws => ws.filter(w => !ARTICLE.has(w));
const keyExact = ws => (plain(ws).join('') || ws.join(''));
const keyStem = ws => plain(ws).map(stem).join('');
const bag = (ws, drop) => { const b = plain(ws).map(stem).filter(w => !FILLER.has(w) && !(drop && drop.has(w))); return b.length ? [...new Set(b)].sort().join(' ') : ''; };
// Edits between two strings, counting a swap of neighbouring letters as one; stops counting past max.
function edits(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
      c[j] = v; if (v < low) low = v;
    }
    if (low > max) return max + 1;
    p2 = p; p = c;
  }
  return p[b.length];
}
const slack = n => (n < 5 ? 0 : n < 8 ? 1 : n < 13 ? 2 : 3);

// p = {id, q, f: flags, a: [[name, tier, alias, ...], ...], x: [ruled-out wordings]}. Compiled once, when first played.
function compile(p) {
  if (p.ix) return p.ix;
  const E = new Map(), S = new Map(), L = new Map(), G = new Map(), drop = new Set(plain(words(p.q)).map(stem));
  // A wording two answers share goes to the commoner one, so nobody gets a windfall from an ambiguous word.
  const put = (m, k, i) => { if (k && (!m.has(k) || p.a[i][1] < p.a[m.get(k)][1])) m.set(k, i); };
  p.a.forEach((a, i) => { for (let j = 0; j < a.length; j++) if (j !== 1) put(E, keyExact(words(a[j])), i); });
  p.a.forEach((a, i) => { for (let j = 0; j < a.length; j++) if (j !== 1) { const w = words(a[j]); put(S, keyStem(w), i); put(L, bag(w), i); put(G, bag(w, drop), i); } });
  if (/p/.test(p.f || '')) { // people: a surname is enough, and so is the first name of the best known
    const firsts = new Map(); p.a.forEach(a => { const f = words(a[0])[0]; firsts.set(f, (firsts.get(f) || 0) + 1); });
    const sur = new Map();
    p.a.forEach((a, i) => { const w = words(a[0]); if (w.length < 2) return; const l = w[w.length - 1]; if (l.length > 2) put(sur, l, i); if (a[1] <= 2 && firsts.get(w[0]) === 1) put(sur, w[0], i); });
    for (const [k, i] of sur) if (!E.has(k)) E.set(k, i);
  }
  const X = new Set((p.x || []).map(s => keyStem(words(s))));
  return (p.ix = { E, S, L, G, X, drop });
}
let VOCAB = null; // every word in the bank: a real word is never read as a typo of another real word
const vocab = B => { if (!VOCAB) { VOCAB = new Set(); for (const p of B.prompts) for (const a of p.a) for (let j = 0; j < a.length; j++) if (j !== 1) for (const w of words(a[j])) VOCAB.add(w); } return VOCAB; };
const NEG = /^(no|not|non|never|without|dont|cant|didnt|isnt|wont|doesnt|stop|avoid)$/;

function find(p, ws, B) {
  const ix = compile(p), e = keyExact(ws), s = keyStem(ws);
  if (!e || ix.X.has(s)) return null;
  for (const [m, k] of [[ix.E, e], [ix.S, s], [ix.L, bag(ws)], [ix.G, bag(ws, ix.drop)]]) if (k && m.has(k)) return m.get(k);
  if (!B || /\d/.test(e)) return null;
  const V = vocab(B); if (ws.every(w => V.has(w) || w.length < 3)) return null;
  const neg = ws.some(w => NEG.test(w)), cap = slack(e.length); let best = cap + 1, hit = null, tie = false;
  if (!cap) return null;
  for (const [k, i] of ix.E) {
    if (k[0] !== e[0] && !(k[0] === e[1] && k[1] === e[0])) continue;
    const d = edits(e, k, Math.min(cap, slack(k.length))); if (d > cap || d > slack(k.length)) continue;
    if (d < best) { best = d; hit = i; tie = false; } else if (d === best && i !== hit) tie = true;
  }
  if (hit === null || tie) return null;
  const an = p.a[hit].some((x, j) => j !== 1 && words(x).some(w => NEG.test(w)));
  return neg === an ? hit : null;
}
// What a typed guess is: {hit: answer index} | {multi: true} | {empty: true} | {} (not on the list) | {out: true} (ruled out)
function judge(B, p, text) {
  const ws = words(text);
  if (!plain(ws).length) return { empty: true };
  const ix = compile(p), whole = find(p, ws, B);
  if (ix.X.has(keyStem(ws))) return { out: true };
  const exact = ix.E.has(keyExact(ws)) || ix.S.has(keyStem(ws));
  if (!exact) {
    const parts = String(text).split(/[,;\/\n]|\s(?:or|and|&)\s/i).map(words).filter(w => plain(w).length);
    if (parts.length > 1) { const hits = new Set(parts.map(w => find(p, w, null)).filter(i => i !== null)); if (hits.size > 1 || parts.length > 3) return { multi: true }; }
    if (ws.length > 2 && whole === null) { // several answers typed with no commas
      const seen = new Set(); let i = 0, ok = true;
      while (i < ws.length && ok) { ok = false; for (let j = Math.min(ws.length, i + 5); j > i; j--) { const k = keyExact(ws.slice(i, j)); if (ix.E.has(k)) { seen.add(ix.E.get(k)); i = j; ok = true; break; } } }
      if (ok && seen.size > 2) return { multi: true };
    }
  }
  return whole === null ? {} : { hit: whole };
}
const maxFor = (B, ids, ev) => ids.reduce((s, id, i) => s + Math.max(...[1, 2, 3, 4, 5].filter(t => promptOf(B, id).a.some(a => a[1] === t)).map(t => points(ev, t, i, ids.length))), 0);
const promptOf = (B, id) => (B.byId || (B.byId = new Map(B.prompts.map(p => [p.id, p])))).get(id);
if (typeof module !== 'undefined') module.exports = { TIERS, EVENTS, GRADES, points, gradeOf, dayKey, dayNo, addDays, toMidnight, dailyFor, words, stem, keyExact, keyStem, bag, edits, compile, find, judge, maxFor, promptOf };
