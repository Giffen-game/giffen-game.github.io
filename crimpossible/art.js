// Crimpossible art: holds, the wall, and a climber whose hands and feet reach the holds. Everything is drawn as SVG text.
'use strict';
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const f1 = v => Math.round(v * 10) / 10;
function blob(rx, ry, seed, n, j) {
  const r = rnd(seed), p = []; r(); let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, k = 1 - j / 2 + r() * j; p.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k]); }
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]; if (!i) d = 'M' + b.map(f1); d += `C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${c.map(f1)}`; }
  return d + 'Z';
}
let clip = 0;
const HOLD = [null, [34, 24], [15, 31], [33, 19], [23, 8], [13, 13]];
// t = tier 1 to 5; 0 draws the empty bolt hole of a missed move
function hold(t, x, y, s = 1, rot = 0, seed = 7) {
  if (!t) return `<g transform="translate(${f1(x)} ${f1(y)})"><circle r="${13 * s}" fill="none" stroke="#3d7f9c" stroke-width="${2.4 * s}" stroke-dasharray="${5 * s} ${5 * s}"/><circle r="${3 * s}" fill="#3d7f9c"/></g>`;
  const { hex, dark, light } = TIERS[t], w = HOLD[t][0] * s, h = HOLD[t][1] * s, b = blob(w, h, seed, t === 4 ? 8 : 9, .2), id = 'c' + clip++, by = t === 1 ? h * .42 : 0;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})"><clipPath id="${id}"><path d="${b}"/></clipPath><pattern id="${id}p" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2" cy="2" r="1.35" fill="${dark}"/></pattern><path d="${b}" fill="${hex}"/>` +
    `<g clip-path="url(#${id})"><path d="${b}" transform="translate(${f1(-w * .12)} ${f1(-h * .16)})" fill="none" stroke="${light}" stroke-width="${2.6 * s}" opacity=".75"/><path d="M${f1(-w * 1.2)},${f1(h * .62)}Q0,${f1(h * .95)} ${f1(w * 1.2)},${f1(h * .35)}V${h * 2}H${f1(-w * 1.2)}Z" transform="translate(0 ${f1(-h * .5)})" fill="url(#${id}p)"/></g><path d="${b}" fill="none" stroke="#1b1440" stroke-width="${f1(1.4 + 1.1 * s)}" stroke-linejoin="round"/>` +
    (t === 1 ? `<path d="M${f1(-w * .62)},${f1(-h * .12)}Q0,${f1(-h * .75)} ${f1(w * .62)},${f1(-h * .12)}Q0,${f1(h * .22)} ${f1(-w * .62)},${f1(-h * .12)}Z" fill="${dark}"/>` : '') +
    (t === 5 ? `<circle r="${f1(w * .42)}" fill="${dark}"/>` : `<circle cy="${f1(by)}" r="${f1(Math.min(3.4 * s, h * .36))}" fill="${dark}"/><circle cy="${f1(by)}" r="${f1(Math.min(1.5 * s, h * .16))}" fill="${light}"/>`) + '</g>';
}
const holdIcon = (t, size = 34) => { const s = t === 1 || t === 3 ? .5 : t === 2 ? .5 : t === 4 ? .72 : t === 5 ? 1.05 : .8; return `<svg class="hi" width="${size}" height="${size}" viewBox="-20 -20 40 40" aria-hidden="true">${hold(t, 0, 0, s, t === 2 ? 14 : -6, 5 + t)}</svg>`; };
// Where the moves of a route go: left and right in turn, climbing from the bottom to the top. Same day, same line.
function routeSpots(n, w, h, seed, top = 60, bottom = 70) {
  const r = rnd(seed * 7919 + 13), cx = w / 2, gap = n > 1 ? (h - top - bottom) / (n - 1) : 0; r(); r();
  return Array.from({ length: n }, (_, i) => [f1(cx + (i % 2 ? 1 : -1) * (26 + r() * Math.min(48, w * .13)) + (r() - .5) * 20), f1(h - bottom - i * gap + (r() - .5) * gap * .25), Math.round((r() - .5) * 50), 2 + Math.floor(r() * 40)]);
}
const wallBg = (w, h) => `<rect width="${w}" height="${h}" fill="#bfe3f2"/><path d="M0,0H${w * .38}L${w * .64},${h * .4}L${w * .15},${h}H0Z" fill="#aed8eb"/><path d="M${w},${h * .14}L${w * .64},${h * .4}L${w * .77},${h}H${w}Z" fill="#cdebf6"/>`;

// ---- climber ----
const LOOK = {
  skin: ['#f6d2b5', '#e3a77c', '#c07a4d', '#8a4b2c', '#5a301d'], hairc: ['#1b1440', '#5a2e16', '#b4552a', '#e9b949', '#c9cdd6', '#f0438f', '#19b89a'],
  hair: ['Short', 'Ponytail', 'Bun', 'Curls', 'Long', 'Buzz cut', 'Hijab'],
  // only the 3D climber shows these five. New choices go on the end of a list, so saved climbers keep their look
  build: ['Shape 1', 'Shape 2', 'Shape 3', 'Shape 4'], face: ['Plain', 'Freckles', 'Beard', 'Glasses'], cut: ['T-shirt', 'Vest', 'Long sleeve', 'Hoodie'], print: ['Plain', 'Stripes', 'Block', 'Peak'], fit: ['Trousers', 'Shorts', 'Leggings', 'Joggers'],
  // unlockable: [name, colour, chalk needed]
  top: [['Tomato', '#ff4b3a', 0], ['Navy', '#2c3f8f', 0], ['Chalk', '#f5f3ec', 300], ['Moss', '#4d7a35', 700], ['Lilac', '#b69cff', 1200], ['Marigold', '#f7a61e', 2000], ['Hot pink', '#f0438f', 3500], ['Teal', '#0f8f83', 6000], ['Midnight', '#1b1440', 9000], ['Gold', '#d9a400', 20000]],
  legs: [['Ink', '#1b1440', 0], ['Denim', '#3f6db3', 0], ['Khaki', '#a08555', 500], ['Berry', '#8a0c49', 1600], ['Forest', '#04604f', 3000], ['Sherbet', '#ff9a5c', 7500]],
  shoes: [['Yellow', '#f7c51e', 0], ['Red', '#e2372a', 400], ['Mint', '#6fe0c5', 1500], ['White', '#ffffff', 4500], ['Violet', '#7f55ff', 12000]],
  hat: [['Nothing', '', 0], ['Beanie', '#f7c51e', 250], ['Cap', '#e2372a', 1000], ['Bandana', '#19b89a', 2500], ['Helmet', '#ffffff', 5000], ['Party hat', '#f0438f', 15000]],
};
const LOOK0 = { skin: 3, hairc: 0, hair: 1, top: 0, legs: 1, shoes: 0, hat: 0, build: 0, face: 0, cut: 0, print: 3, fit: 0 };
const ARM = [30, 34], LEG = [33, 36];
function limb(a, t, [l1, l2], bend) { // two-bone reach: a = shoulder or hip, t = hold
  let dx = t[0] - a[0], dy = t[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = Math.min(d, l1 + l2 - .5), k = m / d; dx *= k; dy *= k; d = m;
  const q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), o = Math.sqrt(Math.max(0, l1 * l1 - q * q)) * bend, end = [a[0] + dx, a[1] + dy];
  return { end, d: `M${f1(a[0])},${f1(a[1])}L${f1(a[0] + dx * q / d - dy * o / d)},${f1(a[1] + dy * q / d + dx * o / d)}L${f1(end[0])},${f1(end[1])}` };
}
// pose = {c: chest, h: [left hand, right hand], f: [left foot, right foot]}, in units where the climber is about 150 tall
function climber(pose, look = LOOK0) {
  const [x, y] = pose.c, hip = pose.hip || [x + (pose.lean || 0), y + 36], L = k => LOOK[k][look[k]] || LOOK[k][0], skin = L('skin'), hc = L('hairc'), top = L('top')[1], legs = L('legs')[1], shoe = L('shoes')[1];
  const al = limb([x - 9, y], pose.h[0], ARM, -1), ar = limb([x + 9, y], pose.h[1], ARM, 1), ll = limb([hip[0] - 6, hip[1] + 2], pose.f[0], LEG, 1), lr = limb([hip[0] + 6, hip[1] + 2], pose.f[1], LEG, -1);
  const hx = x + 1, hy = y - 27, hair = look.hair, hijab = hair === 6;
  const H = hijab ? `<path d="M${hx - 16},${hy + 3}a16,17 0 1 1 32,0q2,14 -3,22h-26q-5,-8 -3,-22Z" fill="${hc}"/>`
    : `<circle cx="${hx}" cy="${hy}" r="14" fill="${skin}"/>` + [
      `<path d="M${hx - 15},${hy + 2}a15,15.5 0 1 1 30,0q-15,8 -30,0Z" fill="${hc}"/>`,
      `<path d="M${hx - 15},${hy + 2}a15,15.5 0 1 1 30,0q-15,7 -30,0Z" fill="${hc}"/><path d="M${hx + 1},${hy - 4}q14,4 9,26" stroke="${hc}" stroke-width="8"/>`,
      `<path d="M${hx - 15},${hy + 2}a15,15.5 0 1 1 30,0q-15,7 -30,0Z" fill="${hc}"/><circle cx="${hx}" cy="${hy - 17}" r="7.5" fill="${hc}"/>`,
      `<g fill="${hc}"><circle cx="${hx - 10}" cy="${hy - 2}" r="9"/><circle cx="${hx + 10}" cy="${hy - 2}" r="9"/><circle cx="${hx - 5}" cy="${hy - 11}" r="9"/><circle cx="${hx + 6}" cy="${hy - 11}" r="9"/><circle cx="${hx}" cy="${hy}" r="10"/></g>`,
      `<path d="M${hx - 15},${hy + 2}a15,15.5 0 1 1 30,0l1,22q-16,7 -32,0Z" fill="${hc}"/>`,
      `<path d="M${hx - 14.5},${hy}a14.5,15 0 1 1 29,0q-14,5 -29,0Z" fill="${hc}" opacity=".75"/>`][hair];
  const hatc = L('hat')[1], hat = ['', `<path d="M${hx - 16},${hy - 3}a16,16 0 0 1 32,0Z" fill="${hatc}"/><path d="M${hx - 16},${hy - 3}h32" stroke="#a86f00" stroke-width="5"/><circle cx="${hx}" cy="${hy - 20}" r="4.5" fill="#a86f00"/>`,
    `<path d="M${hx - 16},${hy - 3}a16,16 0 0 1 32,0Z" fill="${hatc}"/><path d="M${hx - 5},${hy - 3}a5,5 0 0 1 10,0" fill="${skin}"/>`, `<path d="M${hx - 16},${hy - 1}a16,16 0 0 1 32,0q-16,5 -32,0Z" fill="${hatc}"/><path d="M${hx},${hy + 1}l-7,12M${hx},${hy + 1}l6,11" stroke="${hatc}" stroke-width="5"/>`,
    `<path d="M${hx - 18},${hy + 1}a18,18.5 0 0 1 36,0q-18,6 -36,0Z" fill="${hatc}"/><path d="M${hx - 6},${hy - 13}v9M${hx + 6},${hy - 13}v9" stroke="#8fa5b1" stroke-width="3"/>`,
    `<path d="M${hx - 10},${hy - 11}L${hx},${hy - 38}L${hx + 10},${hy - 11}Z" fill="${hatc}"/><circle cx="${hx}" cy="${hy - 38}" r="4" fill="#f7c51e"/>`][look.hat] || '';
  const foot = (p, s) => `<path d="M${f1(p[0] - 5 + s * 2)},${f1(p[1])}h10" stroke="${shoe}" stroke-width="10"/>`;
  return `<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${ll.d}" stroke="${legs}" stroke-width="14"/><path d="${lr.d}" stroke="${legs}" stroke-width="14"/>${foot(ll.end, -1)}${foot(lr.end, 1)}` +
    `<path d="${al.d}" stroke="${skin}" stroke-width="11"/><path d="${ar.d}" stroke="${skin}" stroke-width="11"/><path d="M${f1(x)},${f1(y - 1)}L${f1(hip[0])},${f1(hip[1] - 2)}" stroke="${top}" stroke-width="30"/>` +
    `<path d="M${f1(hip[0] - 15)},${f1(hip[1] - 2)}h30v5q0,11 -15,11q-15,0 -15,-11Z" fill="${legs}"/><path d="M${f1(hip[0] - 14)},${f1(hip[1] - 2)}h28" stroke="#8fa5b1" stroke-width="4"/><path d="M${f1(hip[0] - 4)},${f1(hip[1] - 1)}h15l1.5,13q0,5 -5,5h-8q-5,0 -5,-5Z" fill="#19b89a"/><path d="M${f1(hip[0] - 4)},${f1(hip[1])}h15" stroke="#fff" stroke-width="4"/><g>${H}${hat}</g></g>`;
}
// The climber after move i on a route: hands on the last two holds they caught, feet on lower holds or smearing. spots and tiers are parallel; -1 is on the ground.
function poseAt(i, spots, tiers, s, w, h) {
  const at = k => [spots[k][0] / s, spots[k][1] / s], W = w / s / 2, G = h / s;
  if (i < 0) return { c: [W, G - 112], hip: [W, G - 76], h: [[W - 27, G - 66], [W + 27, G - 66]], f: [[W - 10, G - 9], [W + 12, G - 9]] };
  const miss = !tiers[i], hs = [null, null];
  for (let k = i; k >= 0 && !(hs[0] && hs[1]); k--) if (tiers[k] && !hs[k % 2]) hs[k % 2] = i - k < 3 ? at(k) : null;
  const ref = hs.filter(Boolean), P = at(i), up = ref.length ? [ref.reduce((a, b) => a + b[0], 0) / ref.length, ref.reduce((a, b) => a + b[1], 0) / ref.length] : [W, P[1] + 30];
  let c = [up[0] * .75 + W * .25, Math.min(up[1] + (miss ? 58 : 46), G - 112)];
  const grip = hs[i % 2] || ref[0]; // never let go of the newest hold: pull the body in until the arm reaches
  if (grip) { const a = [c[0] + (grip === hs[0] ? -9 : 9), c[1]], d = Math.hypot(grip[0] - a[0], grip[1] - a[1]); if (d > 60) c = mix(c, [c[0] + grip[0] - a[0], c[1] + grip[1] - a[1]], 1 - 60 / d); }
  const hip = [c[0] + (miss ? 7 : (W - c[0]) * .1), c[1] + 36];
  const h2 = hs.map((q, k) => q && Math.hypot(q[0] - c[0], q[1] - c[1]) < 78 ? q : miss ? [c[0] + (k ? 34 : -34), c[1] + 44] : [c[0] + (k ? 40 : -40), c[1] - 40]);
  const f = [-1, 1].map((sd, k) => { let best = [hip[0] + sd * (miss ? 12 : 27), Math.min(hip[1] + (miss ? 66 : 52), G - 9)], bd = 22; for (let j = 0; j < i; j++) if (tiers[j] && j % 2 === k) { const q = at(j), d = Math.hypot(q[0] - best[0], q[1] - best[1]); if (d < bd && Math.hypot(q[0] - hip[0], q[1] - hip[1]) < 66) { bd = d; best = [q[0], q[1] - 6]; } } return best; });
  return { c, hip, h: h2, f };
}
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], ease = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const between = (a, b, t) => { const hand = ease(t / .5), body = ease((t - .15) / .6), foot = ease((t - .45) / .55); return { c: mix(a.c, b.c, body), hip: mix(a.hip, b.hip, body), h: a.h.map((p, i) => mix(p, b.h[i], hand)), f: a.f.map((p, i) => mix(p, b.f[i], foot)) }; };
// A wall with a route on it. tiers: numbers, or null for moves still to come.
function routeSvg({ w, h, tiers, seed, s = 1, hs = 1, climberAt = null, look, bg = true, top, bottom, label, cls = '' }) {
  seed = +seed || 3;
  const spots = routeSpots(tiers.length, w, h, seed, top, bottom), got = tiers.map(t => t || 0), line = spots.filter((_, i) => tiers[i]).map(p => p[0] + ',' + p[1]).join('L');
  return { spots, got, svg: `<svg class="${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} preserveAspectRatio="xMidYMax meet">${bg ? wallBg(w, h) : ''}${line ? `<path d="M${line}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/>` : ''}` +
    spots.map((p, i) => `<g class="h" data-i="${i}">${hold(tiers[i] || 0, p[0], p[1], tiers[i] ? hs : hs * .9, tiers[i] === 2 ? p[2] : p[2] / 3, p[3])}</g>`).join('') +
    `<g class="climber" transform="scale(${s})">${climberAt === null ? '' : climber(poseAt(climberAt, spots, got, s, w, h), look)}</g></svg>` };
}
if (typeof module !== 'undefined') module.exports = { hold, blob, climber, routeSvg, LOOK, LOOK0 };
