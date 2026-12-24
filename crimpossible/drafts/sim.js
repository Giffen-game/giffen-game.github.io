// Draft only, not part of the game. The body, timing and reactions shared by all three looks. Units: the climber is about 2.7 tall.
export const V = (x = 0, y = 0, z = 0) => [x, y, z];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), len = a => Math.hypot(...a), dist = (a, b) => len(sub(a, b));
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const norm = a => { const l = len(a) || 1; return a.map(v => v / l); };
export const TIER = [null, ['Jug', 10], ['Pinch', 25], ['Sloper', 45], ['Crimp', 70], ['Mono', 100]];
const POWER = [.55, .6, .75, .8, 1, 1.35];
export const SPOTS = [[-.62, 1.25, -8], [.55, 2.05, 14], [-.66, 2.95, -14], [.6, 3.85, 9], [-.5, 4.8, -6], [.62, 5.75, 12], [-.2, 6.65, -4]];
const ARM = 1.04;
// wallZ(x, y): how far the wall sticks out there. on: callbacks {hit, grab, step, miss}
export function makeSim(wallZ, on = {}) {
  const s = { t: 0, on };
  const at = k => [SPOTS[k][0], SPOTS[k][1], wallZ(SPOTS[k][0], SPOTS[k][1])], q = [];
  const later = (d, f) => q.push([s.t + d, f]);
  const spring = (o, to, k, c, dt) => { for (let i = 0; i < o.p.length; i++) { o.v[i] += ((to[i] - o.p[i]) * k - o.v[i] * c) * dt; o.p[i] += o.v[i] * dt; } };
  const S1 = v => ({ p: [v], v: [0] });
  // where a body holding on after move i wants to be
  function pose(i) {
    const hs = [null, null]; for (let k = i; k >= 0 && !(hs[0] && hs[1]); k--) if (s.tiers[k] && !hs[k % 2] && i - k < 4) hs[k % 2] = k;
    const pt = k => { const p = at(k); return [p[0], p[1] + .13, p[2] + .33]; }, ref = hs.filter(k => k !== null).map(pt), u = ref.length > 1 ? mix(ref[0], ref[1], .5) : ref[0] || [0, 2, .3];
    let c = [u[0] * .7, u[1] - .8, 0]; c[2] = wallZ(c[0], c[1]) + .66;
    const newest = Math.max(...hs.map(k => (k === null ? -1 : k))), g = newest >= 0 ? pt(newest) : null;
    if (g) { const sh = [c[0] + (newest % 2 ? .3 : -.3), c[1] + .12, c[2]], d = dist(g, sh); if (d > .9) c = add(c, sub(g, sh), 1 - .9 / d); }
    const hand = [0, 1].map(k => { const p = hs[k] === null ? null : pt(hs[k]), sh = [c[0] + (k ? .3 : -.3), c[1] + .12, c[2]]; if (p && dist(p, sh) < ARM + .04) return { p, k: hs[k] }; const x = c[0] + (k ? .72 : -.72), y = c[1] + .5; return { p: [x, y, wallZ(x, y) + .12], k: null }; });
    const hip = [c[0] * .7, c[1] - .74, 0]; hip[2] = wallZ(hip[0], hip[1]) + .52;
    const foot = [0, 1].map(k => { let b = [hip[0] + (k ? .46 : -.46), hip[1] - .86 - (k === i % 2 ? .1 : -.06), 0], bd = .5; b[1] = Math.max(b[1], .12); b[2] = wallZ(b[0], b[1]) + .16; for (let j = 0; j < i; j++) if (s.tiers[j] && j % 2 === k && hs[k] !== j) { const h = at(j), d = Math.hypot(h[0] - b[0], h[1] + .12 - b[1]); if (d < bd) { bd = d; b = [h[0], h[1] + .16, h[2] + .26]; } } return b; });
    return { c, hip, hand, foot };
  }
  s.reset = () => {
    s.i = 2; s.tiers = [1, 3, 2]; s.holds = s.tiers.map(() => ({ wob: 0, spin: S1(0), size: S1(1) })); q.length = 0; s.fly = null; s.shake = 0; s.kick = S1(0); s.slow = 1; s.slowTo = 1; s.dim = 0; s.dimTo = 0; s.zoom = 0; s.zoomTo = 0; s.cheer = 0; s.dog = 0; s.tremble = 0; s.smile = 0; s.pump = 0; s.dangle = 0; s.flash = 0; s.flashT = 1; s.busy = false; s.glow = 0; s.lastHit = null;
    const P = pose(2); s.P = P; s.chest = { p: [...P.c], v: V() }; s.hip = { p: [...P.hip], v: V() }; s.hand = P.hand.map(h => ({ p: [...h.p], k: h.k, tw: null })); s.foot = P.foot.map(f => ({ p: [...f], tw: null })); s.hair = Array.from({ length: 5 }, (_, i) => ({ p: add(P.c, [0, .3 - i * .12, .4]), o: add(P.c, [0, .3 - i * .12, .4]) }));
    s.look = [...at(3)]; s.lookTo = at(3); s.lookHold = 0; s.blink = 0; s.blinkAt = s.t + 2; s.cam = { p: [.2, P.c[1] + .5, 0], v: V() }; s.bag = S1(0);
  };
  const move = (o, to, dur, lift, done) => { o.tw = { a: [...o.p], b: to, t0: s.t, dur, lift, done }; };
  const cheer = n => { s.cheer = Math.max(s.cheer, n); };
  s.answer = (t, onLand) => {
    if (s.busy) return false; if (s.i >= SPOTS.length - 1) { s.reset(); on.reset && on.reset(); }
    s.busy = true; const k = s.i + 1, side = k % 2, spot = at(k), pw = POWER[t]; s.lookTo = spot; s.lookHold = s.t + 2.2;
    if (t) {
      s.fly = { k, t, t0: s.t + .1, dur: t === 5 ? .62 : .46, from: [spot[0] + (side ? 2.4 : -2.4) * .7, spot[1] - 2.6, 9], to: spot }; if (t >= 4) s.dimTo = t === 5 ? 1 : .45;
      const T = .1 + s.fly.dur;
      later(T, () => { s.fly = null; s.tiers[k] = t; s.holds[k] = { wob: 0, spin: { p: [t === 5 ? -7 : -3.2], v: [0] }, size: { p: [1.45], v: [-4] } }; s.shake = pw; s.kick.v[0] -= 2.6 * pw; s.flash = 1; s.flashT = t; s.lastHit = { p: spot, at: s.t, t }; s.holds.forEach((h, j) => { if (j !== k) h.wob = .5 * pw; }); s.dog = 1; if (t === 5) { s.slow = .3; later(.16, () => { s.slowTo = 1; }); s.zoomTo = 1; } else if (t === 4) s.zoomTo = .5; on.hit && on.hit(k, t, pw, spot); onLand && onLand(); });
      later(T + .22, () => {
        s.i = k; const P = pose(k); s.P = P; move(s.hand[side], P.hand[side].p, .3, .4, () => { s.hand[side].k = k; s.chest.v = add(s.chest.v, [side ? .7 : -.7, 1.1, .5], pw); s.holds[k].size.v[0] -= 2.4; s.glow = pw; cheer(pw); if (t === 4) s.tremble = 1; if (t >= 3) s.smile = 1; on.grab && on.grab(k, t, pw, P.hand[side].p); });
        const o = 1 - side; if (dist(P.hand[o].p, s.hand[o].p) > .05) later(.34, () => move(s.hand[o], P.hand[o].p, .24, .25, () => { s.hand[o].k = P.hand[o].k; }));
        [side ? 0 : 1, side].forEach((f, j) => later(.36 + j * .26, () => move(s.foot[f], P.foot[f], .26, .3, () => on.step && on.step(P.foot[f]))));
      });
      if (t === 3) later(T + .95, () => { const h = s.hand[side], a = [...h.p]; move(h, add(a, [0, -.17, .03]), .4, 0, () => move(h, a, .16, .14, () => { s.chest.v[1] += .8; on.grab && on.grab(k, 1, .5, a); })); s.dog = .6; }); // a sloper slides, then sticks
      if (t === 5) later(T + 1.05, () => { const o = 1 - side, h = s.hand[o], back = [...s.P.hand[o].p]; s.lookTo = 'cam'; s.lookHold = s.t + 1.9; move(h, add(s.P.c, [o ? .55 : -.55, 1.05, .55]), .28, .2, () => { s.pump = 1; later(1.15, () => { s.pump = 0; move(h, back, .3, .3, () => { h.k = s.P.hand[o].k; }); }); }); });
      if (t === 4 || t === 3) later(T + 1.35, () => { s.lookTo = 'cam'; s.lookHold = s.t + 1; });
      later(T + 1.5, () => { s.dimTo = 0; s.zoomTo = 0; }); later(T + (t === 5 ? 2.3 : 1.25), () => { s.busy = false; });
    } else {
      const h = s.hand[side], keep = s.P.hand[side], tgt = [spot[0], Math.min(spot[1] - .05, s.chest.p[1] + 1.02), spot[2] + .1];
      later(.12, () => move(h, tgt, .26, .3, () => {
        s.shake = .5; s.kick.v[0] -= 1.4; s.dog = .8; s.tiers[k] = 0; s.holds[k] = { wob: 0, spin: S1(0), size: S1(1) }; on.miss && on.miss(k, tgt); onLand && onLand();
        s.dangle = 1; s.lookTo = V(s.chest.p[0], -2, 3); s.lookHold = s.t + .9; s.chest.v = add(s.chest.v, [side ? -2.6 : 2.6, -4.2, 3]); s.hip.v = add(s.hip.v, [side ? 3 : -3, -2.4, 3.4]);
        move(h, add(s.P.c, [side ? .8 : -.8, -.35, .5]), .3, .2, () => {});
        later(.75, () => { s.dangle = 0; s.i = k; const P = pose(k); s.P = P; move(h, P.hand[side].p, .3, .3, () => { h.k = P.hand[side].k; on.grab && on.grab(k, 1, .4, h.p); }); const o = 1 - side; if (dist(P.hand[o].p, s.hand[o].p) > .05) move(s.hand[o], P.hand[o].p, .3, .2); [0, 1].forEach(f => later(.1 + f * .16, () => move(s.foot[f], P.foot[f], .26, .3, () => on.step && on.step(P.foot[f])))); });
      })); later(1.9, () => { s.busy = false; });
    }
    return true;
  };
  s.step = real => {
    s.slow = lerp(s.slow, s.slowTo, 1 - Math.exp(-real * 5)); const dt = real * s.slow; s.t += dt; const t = s.t;
    for (let i = 0; i < q.length; i++) if (q[i][0] <= t) { const f = q[i][1]; q.splice(i--, 1); f(); }
    const near = (k, to, r) => { s[k] = lerp(s[k], to, 1 - Math.exp(-dt * r)); };
    near('shake', 0, 6); near('dim', s.dimTo, 7); near('zoom', s.zoomTo, 4); near('cheer', 0, 1.1); near('dog', 0, .8); near('tremble', 0, .9); near('smile', s.t < s.lookHold && s.lookTo === 'cam' ? 1 : .15, 3); near('flash', 0, 6); near('glow', 0, 3);
    spring(s.kick, [0], 420, 11, dt); for (const h of s.holds) { h.wob *= Math.exp(-dt * 5); spring(h.spin, [0], 150, 15, dt); spring(h.size, [1], 320, 17, dt); }
    for (const o of [...s.hand, ...s.foot]) if (o.tw) { const w = o.tw, k = (t - w.t0) / w.dur, e = ease(k); o.p = mix(w.a, w.b, e); o.p[2] += Math.sin(Math.PI * clamp(k)) * w.lift; if (k >= 1) { o.p = [...w.b]; o.tw = null; w.done && w.done(); } }
    const br = Math.sin(t * 2.1), tr = s.tremble * .012, c = add(s.P.c, [Math.sin(t * .7) * .035, br * .014 - s.dangle * .16, s.dangle * .25]), hp = add(s.P.hip, [Math.sin(t * .7 - .8) * .06, br * .008 - s.dangle * .12, s.dangle * .35]);
    if (tr) { c[0] += Math.sin(t * 61) * tr; c[1] += Math.sin(t * 73) * tr; } if (s.pump) { const j = Math.sin(t * 15) * .1; s.hand[1 - s.i % 2].p[1] += j * dt * 14; c[1] += .05; }
    spring(s.chest, c, 62, 9, dt); spring(s.hip, hp, 44, 6.2, dt); spring(s.bag, [-s.hip.v[0] * .28 + Math.sin(t * .9) * .05], 70, 5, dt);
    for (const h of s.hand) { const sh = s.chest.p, d = dist(h.p, sh); if (d > 1.32) { s.chest.p = add(s.chest.p, sub(h.p, sh), (1 - 1.32 / d) * .5); } }
    if (s.dangle > 0) s.foot.forEach((f, k) => { const g = add(s.hip.p, [(k ? .2 : -.2) + Math.sin(t * 9 + k * 2) * .13, -1.13, .3 + Math.cos(t * 8 + k) * .12]); f.p = mix(f.p, g, 1 - Math.exp(-dt * 11)); });
    if (t > s.lookHold) { const n = Math.min(s.i + 1, SPOTS.length - 1), r = Math.random(); s.lookTo = r < .55 ? at(n) : r < .7 ? 'cam' : r < .85 ? [s.chest.p[0] + 1.6, s.chest.p[1] + .6, 1] : at(Math.max(0, s.i)); s.lookHold = t + 1.4 + Math.random() * 2; }
    const L = s.lookTo === 'cam' ? [s.chest.p[0] - 1.3, s.chest.p[1] + .9, 6] : s.lookTo; s.look = mix(s.look, L, 1 - Math.exp(-dt * 7));
    if (t > s.blinkAt) { s.blink = 1; s.blinkAt = t + 1.6 + Math.random() * 3; } s.blink = Math.max(0, s.blink - dt * 7);
    const f = s.fly, foc = [s.chest.p[0] * .3 + .12, s.P.c[1] + .55, 0]; if (f) foc[1] += .25; spring(s.cam, foc, 14, 6.6, dt);
    if (s.hairRoot) { const g = s.hair; g[0].p = [...s.hairRoot]; for (let i = 1; i < g.length; i++) { const h = g[i], v = sub(h.p, h.o); h.o = [...h.p]; h.p = add(add(h.p, v, .93), [Math.sin(t * 1.3 + i) * .02, -9, 0], dt * dt); const d = sub(h.p, g[i - 1].p), l = len(d) || 1; h.p = add(g[i - 1].p, d, .125 / l); } }
    return dt;
  };
  s.at = at; s.reset(); return s;
}
// Two-bone reach in 3D. pole = roughly where the elbow or knee points.
export function reach(a, b, l1, l2, pole) {
  let d = sub(b, a), D = len(d); const m = clamp(D, .05, l1 + l2 - .004); const u = norm(d); b = add(a, u, m); const c = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - c * c)), k = pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2], n = norm(add(pole, u, -k)); return { mid: add(add(a, u, c), n, h), end: b };
}
