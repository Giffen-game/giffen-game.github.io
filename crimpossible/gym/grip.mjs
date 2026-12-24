// How hands and feet meet the wall. Only sums: the movement (sim.mjs) and the drawing (figure.js) both use them, so what's drawn is what was worked out.
export const V = (x = 0, y = 0, z = 0) => [x, y, z];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), len = a => Math.hypot(...a), dist = (a, b) => len(sub(a, b)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const norm = a => { const l = len(a) || 1; return a.map(v => v / l); }, orth = (a, t) => norm(add(a, t, -dot(a, t))), at3 = (o, x, y, z, p, k = 1) => add(add(add(o, x, p[0] * k), y, p[1] * k), z, p[2] * k);

// ---------- the hand. Its own space: the wrist is 0, fingers point up y, the back of the hand faces z, the thumb is on the -x side
export const HAND = 1.16; // its size against the body
const BONE = [.05, .036, .024], REACH = [.94, 1.06, 1, .8]; // finger bones, and how long each finger is
// each grip: four fingers (index first) of [knuckle, middle joint, end joint] bends, how far they fan out, then the thumb: [out, round, across, joint, tip]
const g = (f, fan, th) => [...(f.length === 4 ? f.flat() : [f, f, f, f].flat()), fan, ...th];
export const GRIP = {
  relax: g([[.25, .4, .25], [.3, .5, .3], [.36, .58, .35], [.42, .66, .4]], .04, [.5, 0, .45, .3, .25]),
  open: g([.1, .3, .15], .12, [.95, 0, .3, .15, .1]), // ready to catch something
  flat: g([.02, .06, .02], .16, [1.05, 0, .06, .05, .02]), // a palm against the wall
  jug: g([.62, .8, .55], .03, [.35, 0, .75, .5, .45]), // fingers right over the lip and down inside
  pinch: g([[.48, .2, .12], [.6, .32, .12], [.72, .44, .12], [.84, .56, .12]], 0, [.44, .43, .82, .69, .02]), // fingers down one side, thumb pressing back from the other
  sloper: g([[.2, .2, .16], [.22, .2, .16], [.22, .2, .16], [.2, .2, .16]], .17, [1.0, 0, .28, .1, .1]), // nothing to pull on, so all the skin goes on
  crimp: g([[.42, 1.62, -.3], [.36, 1.68, -.32], [.38, 1.66, -.32], [.52, 1.5, -.25]], .015, [-.5, .5, 1.0, .5, .35]), // fingertips on the edge, middle joints high, thumb locked over the first finger
  mono: g([[1.35, 1.65, .9], [.5, 1.05, .25], [1.4, 1.65, .9], [1.45, 1.6, .9]], .01, [-.2, .3, 1.15, .75, .6]), // one finger in, the rest out of the way
  fist: g([1.45, 1.65, 1], .01, [-.1, .2, 1.2, .8, .7]),
};
// every bone as {a: where it starts, t: which way it goes, x: the axis it bends round, l: length, r: thickness}
export function bones(j) {
  const out = []; for (let i = 0; i < 4; i++) { const s = (i - 1.5) * -j[12], cs = Math.cos(s), sn = Math.sin(s); let a = [(i - 1.5) * .029, .112 - Math.abs(i - 1.3) * .006, 0], w = 0; for (let n = 0; n < 3; n++) { w += j[i * 3 + n]; const t = [-sn * Math.cos(w), cs * Math.cos(w), -Math.sin(w)], l = BONE[n] * REACH[i]; out.push({ a, t, x: [cs, sn, 0], l, r: .0168 * (1 - n * .09), n, f: i }); a = add(a, t, l); } }
  const [z, y, x, b0, b1] = j.slice(13), cz = Math.cos(z), sz = Math.sin(z), turn = v => { const q = [v[0] * Math.cos(y) + v[2] * Math.sin(y), v[1], v[2] * Math.cos(y) - v[0] * Math.sin(y)]; return [q[0] * cz - q[1] * sz, q[0] * sz + q[1] * cz, q[2]]; }; let a = [-.046, .022, -.012], w = x;
  [.05, .036].forEach((l, n) => { w += [b0, b1][n]; const t = turn([0, Math.cos(w), -Math.sin(w)]); out.push({ a, t, x: turn([1, 0, 0]), l, r: .02 * (1 - n * .09), n: n + 1, f: 4 }); a = add(a, t, l); }); return out;
}
export const tip = (j, i) => { const b = bones(j).filter(b => b.f === i).pop(); return add(b.a, b.t, b.l); };

// ---------- each kind of hold: how a right hand takes it. y: the way the fingers point, z: the way the back of the hand faces, part: the bit of the hand that has to arrive, at: where on the hold (the hold's middle is 0, z comes out of the wall)
export const NAMES = ['relax', 'jug', 'pinch', 'sloper', 'crimp', 'mono'];
const PALM = [0, .07, -.03], TAKE = [null,
  { y: [0, .78, -.62], z: [0, .62, .78], part: [0, .118, -.017], at: [0, .012, .452] }, // knuckles on the front of the lip
  { y: [.738, .62, -.265], z: [.301, .048, .952], part: [0, 0, 0], at: [-.013, -.092, .438] }, // across the front, squeezing from both sides
  { y: [0, .78, -.62], z: [0, .62, .78], part: PALM, at: [0, .2, .262] }, // palm on the front of the dome, wrist low
  { y: [0, .98, -.2], z: [0, .2, .98], part: 1, at: [0, .092, .255] },
  { y: [0, .97, -.24], z: [0, .24, .97], part: 1, at: [0, -.022, .15] },
];
// toes on a hold. n: the way the rubber's back faces (straight up on a good edge, tipped out on a slope)
const STAND = [null, { p: [0, .012, .39], n: [0, 1, .04] }, { p: [0, .345, .26], n: [0, .8, .6] }, { p: [0, .292, .18], n: [0, .84, .54] }, { p: [0, .088, .245], n: [0, 1, .1] }, { p: [0, -.052, .25], n: [0, 1, 0], out: .12 }]; // 5: a toe in the pocket
// a hold sits on the wall turned a little (a) and, on the steep part, tipped (b)
const seat = (h, v) => { const c = Math.cos(h.a), s = Math.sin(h.a), x = v[0] * c - v[1] * s, y = v[0] * s + v[1] * c, C = Math.cos(h.b), S = Math.sin(h.b); return [x, y * C - v[2] * S, y * S + v[2] * C]; }, grown = v => [v[0] * 1.05, v[1] * 1.05, v[2]];
// h: {p, a, b, t}. sg: -1 left, 1 right. off: sideways, to share a hold with the other hand
export function take(h, sg, off = 0) {
  const G = GRIP[NAMES[h.t]], T = TAKE[h.t], flip = v => [v[0] * sg, v[1], v[2]], y = norm(T.y), z = orth(T.z, y), x = cross(y, z), part = typeof T.part === 'number' ? tip(G, T.part) : T.part, w = at3(grown(T.at), x, y, z, part, -HAND);
  return { w: add(h.p, seat(h, add(flip(w), [off, 0, 0]))), y: seat(h, flip(y)), z: seat(h, flip(z)), g: G };
}
export function stand(h, sg) { const T = STAND[h.t], n = norm(T.n); return { p: add(h.p, seat(h, grown(T.p))), n: seat(h, n), f: seat(h, orth([sg * (T.out ?? .5), 0, -1], n)), flex: 0 }; }
// rubber flat on bare wall, toes up, heel low. sl: how much the wall leans out
export const smear = (x, y, z, sl, sg) => { const n = norm([0, -sl, 1]); return { p: [x, y, z + .004], n, f: orth([sg * .32, 1, sl], n), flex: .8 }; };
export const flatFoot = (x, z, sg) => ({ p: [x, .012, z], n: [0, 1, 0], f: norm([sg * .28, 0, -1]), flex: 0 });
// a foot in the air. e: how far the toes point up (less than 0 is down)
export const airFoot = (p, sg, e, out = .2) => { const f = norm([sg * out, Math.sin(e), -Math.cos(e)]); return { p, f, n: orth([0, Math.cos(e), Math.sin(e)], f), flex: 0 }; };
// the back of the shoe hinges at the ball of the foot, away from the wall by flex. Gives [the way the foot points, the top of the foot, the ankle]
export const ankle = (f, flex = f.flex) => { const c = Math.cos(flex), s = Math.sin(flex), r = add(f.f.map(v => v * c), f.n, -s), u = add(f.n.map(v => v * c), f.f, s); return [r, u, add(add(add(f.p, f.f, -.07), r, -.09), u, .093)]; };

// ---------- where arms and legs join the body. up: along the spine, ax: across the shoulders or hips, left to right
export const ARM = [.56, .55], LEG = [.63, .62], SPINE = .74;
// a shoulder isn't fixed: it rides up and forward as the hand goes high and far
export function shoulder(C, up, ax, sg, to, w = 1) { const b = add(add(C, up, .135), ax, sg * .232 * w), v = sub(to, b), D = len(v) || 1, d = v.map(x => x / D), hi = clamp(dot(d, up)), far = clamp((D - .75) / .4); return add(add(add(b, up, .065 * hi + .05 * hi * far), ax, -sg * .035 * hi), d, .05 * far); }
export const hipJoint = (H, up, ax, sg, w = 1) => add(add(H, ax, sg * .112 * w), up, -.08);
// Two-bone reach in 3D. pole = roughly where the elbow or knee points.
export function reach(a, b, l1, l2, pole) {
  const d = sub(b, a), m = clamp(len(d), .05, l1 + l2 - .004), u = norm(d), c = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - c * c)); return { mid: add(add(a, u, c), orth(pole, u), h), end: add(a, u, m) };
}
