// The climber's body: where it wants to be, how it gets there, and when things happen. No drawing here. Units: the climber is about 2.7 tall.
// A move goes the way a real one does: sag on straight arms, push with the legs, high foot, hips in, reach, catch, let the weight down, then tidy the other foot.
import { V, add, sub, len, dist, dot, mix, lerp, clamp, ease, norm, orth, GRIP, take, stand, smear, flatFoot, airFoot, ankle, shoulder, hipJoint, reach, ARM, LEG, SPINE } from './grip.mjs';
const POWER = [.55, .6, .75, .8, 1, 1.35];
// Where a route's moves go: left and right in turn. The same day always gives the same line.
export function spotsFor(n, seed) { let r = seed * 7919 + 13; const rr = () => (r = (r * 16807) % 2147483647) / 2147483647; rr(); return Array.from({ length: n }, (_, i) => [(i % 2 ? 1 : -1) * (.42 + rr() * .24), 2.6 + i * .9 + (rr() - .5) * .16, Math.round((rr() - .5) * 28)]); }
const NECK = 1.2; // the furthest a head turns from the chest, about 69 degrees
const ARMS = ARM[0] + ARM[1] - .025, LEGS = LEG[0] + LEG[1] - .02; // as straight as they go
// wallZ(x, y): how far the wall sticks out there. on: callbacks {hit, grab, step, miss}
export function makeSim(wallZ, on = {}) {
  const s = { t: 0, on, spots: [] };
  const at = k => [s.spots[k][0], s.spots[k][1], wallZ(s.spots[k][0], s.spots[k][1])], q = [];
  const later = (d, f) => q.push([s.t + d, f]);
  const spring = (o, to, k, c, dt) => { for (let i = 0; i < o.p.length; i++) { o.v[i] += ((to[i] - o.p[i]) * k - o.v[i] * c) * dt; o.p[i] += o.v[i] * dt; } };
  const S1 = v => ({ p: [v], v: [0] });
  // ---------- things to hold on to and stand on
  const hold = (k, t = s.tiers[k]) => ({ p: at(k), a: s.spots[k][2] * .017, b: s.spots[k][1] > 3.3 ? .168 : 0, t }), lean = (x, y) => (wallZ(x, y + .05) - wallZ(x, y - .05)) * 10;
  const palm = (x, y, sg) => { const l = lean(x, y); return { w: [x, y, wallZ(x, y) + .055], y: norm([-sg * .12, 1, l]), z: norm([0, -l, 1]), g: GRIP.flat, k: null }; };
  const onHold = (k, sg) => ({ ...stand(hold(k), sg), pole: [sg * 1.1, .55, .1], on: 'hold' }), onWall = (x, y, sg) => ({ ...smear(x, y, wallZ(x, y), lean(x, y), sg), pole: [sg * .8, .3, .5], on: 'wall' }), onMat = (x, z, sg) => ({ ...flatFoot(x, z, sg), pole: [sg * .3, 0, -1], on: 'mat' }), inAir = (p, sg, e) => ({ ...airFoot(p, sg, e), pole: [sg * .45, .1, -.8], on: null });
  // the axes the drawing uses, so arms and legs are measured from the same joints
  const frame = (C, H, hand, foot, yaw, twist) => { const up = norm(sub(C, H)), d = hand[1].w[1] - hand[0].w[1], fy = foot[1].p[1] - foot[0].p[1], hs = norm([1, clamp(fy * .16, -.22, .22), Math.tan(yaw)]), ss = norm([1, clamp(d * .2, -.3, .3) - clamp(up[0], -.4, .4) * .3, Math.tan(twist)]); return { up, hs, ss, ah: orth(hs, up), s1: orth(mix(hs, ss, .8), up) }; };
  // Hands and feet stay where they're put: the body gives way, never the grip. hw, fw: how firmly each one pulls
  function hang(C, H, hand, foot, yaw, twist, hw, fw, n) {
    for (; n--;) {
      const F = frame(C, H, hand, foot, yaw, twist), tug = (o, q, D, L, k) => { for (let i = 0; i < 3; i++) o[i] += q[i] * (1 - L / D) * k; };
      foot.forEach((f, k) => { if (!fw[k]) return; const q = sub(ankle(f)[2], hipJoint(H, F.up, F.ah, k ? 1 : -1)), D = len(q); if (D > LEGS + .04 && foot === s.foot) { fw[k] = 0; cut(f); } else if (D > LEGS) tug(H, q, D, LEGS, .6 * fw[k]); else if (D < .36) tug(H, q, D, .36, .5 * fw[k]); });
      hand.forEach((h, k) => { if (!hw[k]) return; const q = sub(h.w, shoulder(C, F.up, F.s1, k ? 1 : -1, h.w)), D = len(q); if (D > ARMS) { tug(C, q, D, ARMS, hw[k]); tug(H, q, D, ARMS, .5 * hw[k]); } else if (D < .3) tug(C, q, D, .3, .5 * hw[k]); });
      const v = sub(C, H), L = len(v), e = (L - SPINE) / L; for (let i = 0; i < 3; i++) { C[i] -= v[i] * e * .3; H[i] += v[i] * e * .7; }
      C[2] = Math.max(C[2], wallZ(C[0], C[1]) + .4); H[2] = Math.max(H[2], wallZ(H[0], H[1]) + .3);
    }
  }
  // where a body at rest after move i wants to be: one long arm, hips low, one foot on a hold and the other pressed on the wall
  function pose(i) {
    const hs = [null, null]; for (let k = i; k >= 0 && i - k < 4; k--) if (s.tiers[k] && hs[k % 2] === null) hs[k % 2] = k;
    if (i < 2 && hs[0] === null && hs[1] === null) return { c: [0, 2.13, .6], hip: [0, 1.4, .56], yaw: 0, hand: [{ w: [-.45, 1.32, .52], y: norm([-.06, -1, -.12]), z: norm([-1, 0, .35]), g: GRIP.relax, k: null }, palm(.42, 2.2, 1)], foot: [onMat(-.19, .5, -1), onMat(.21, .42, 1)] }; // still on the mat, reading the route
    const n = Math.max(...hs.map(k => k ?? -1)), sg = n % 2 ? 1 : -1, low = Math.max(s.spots[i][1] - 2.1, 1.88), xs = hs.filter(k => k !== null).map(k => at(k)[0]), x = xs.reduce((a, b) => a + b, 0) / xs.length * (xs.length > 1 ? .5 : .62) || 0, c = [x, low, 0];
    if (n >= 0) { const W = take(hold(n), sg).w, dx = W[0] - x - sg * .2; c[1] = Math.max(low, W[1] - Math.sqrt(1 - Math.min(.6, dx * dx)) - .26); }
    c[2] = wallZ(c[0], c[1]) + .5; const hip = [c[0] * .7, c[1] - .73, 0]; hip[2] = wallZ(hip[0], hip[1]) + .4;
    const near = (g, sg) => g.w[1] > c[1] - .05 && dist(g.w, [c[0] + sg * .23, c[1] + .2, c[2]]) < ARMS - .02, own = [-1, 1].map((sg, k) => { const g = hs[k] !== null && take(hold(hs[k]), sg); return g && (hs[k] === i || near(g, sg)) ? { ...g, k: hs[k] } : null; });
    // a hand with nothing of its own shares the other one's hold if there's room (not on a pinch or a pocket) and it's overhead, or presses on the wall for balance
    const hand = own.map((g, k) => { const sg = k ? 1 : -1, o = own[1 - k], h = o && hold(o.k), wide = h && [0, .17, 0, .2, .2, 0][h.t]; return g || (wide && o.w[1] > c[1] + .8 ? { ...take(h, sg, sg * wide), k: o.k } : palm(c[0] + sg * .46, c[1] + .34, sg)); });
    if (hand[0].k !== null && hand[0].k === hand[1].k) { const k = hand[0].k % 2, h = hold(hand[0].k), sg = k ? 1 : -1; hand[k] = { ...take(h, sg, sg * [0, .17, 0, .2, .2][h.t]), k: hand[0].k }; } // budge up
    const foot = [-1, 1].map((sg, k) => {
      const hj = hipJoint(hip, [0, 1, 0], [1, 0, 0], sg); let best = null, bd = 9;
      for (let j = Math.max(0, i - 5); j < i; j++) if (s.tiers[j] && !hand.some(h => h.k === j)) { const f = onHold(j, sg), a = ankle(f)[2], d = dist(a, hj); if (d < LEGS - .03 && a[1] < hj[1] - .2 && (a[0] - hip[0]) * sg > .05 && Math.abs(d - .7) < bd) { bd = Math.abs(d - .7); best = f; } }
      if (best) return best; const x = hip[0] + sg * .36; let y = Math.max(.3, hip[1] - (k === n % 2 ? .98 : .88)); for (let j = 0; j <= i; j++) if (s.tiers[j] && Math.abs(at(j)[0] - x) < .5 && Math.abs(at(j)[1] - y) < .5) y = at(j)[1] + .5; // bare wall only, never where a hold is
      return onWall(x, y, sg);
    });
    foot.forEach(f => { if (f.on === 'hold') hip[0] += (f.p[0] - hip[0]) * .22; }); const yaw = -sg * .16; hang(c, hip, hand, foot, yaw, yaw * .5, [1, 1], [1, 1], 14); return { c, hip, yaw, hand, foot };
  }
  // stretched out for the next one: hips tight to the wall, the reaching side turned in, weight over the standing foot
  function long(k, W, foot, low) { const sg = k % 2 ? 1 : -1, x = W[0] * .34, dx = W[0] - x - sg * .2, c = [x, Math.max(low, W[1] - Math.sqrt(.92 - Math.min(.5, dx * dx)) - .26), 0], hip = [lerp(x, foot.p[0], .3), c[1] - .74, 0]; c[2] = wallZ(c[0], c[1]) + .43; hip[2] = wallZ(hip[0], hip[1]) + .31; return { c, hip, yaw: -sg * .42 }; }
  // put the climber straight at the end of a route's results so far
  s.load = (n, tiers, seed) => {
    s.spots = spotsFor(n, seed); s.i = tiers.length - 1; s.tiers = [...tiers]; s.holds = s.tiers.map(() => ({ wob: 0, spin: S1(0), size: S1(1) })); q.length = 0; s.fly = null; s.shake = 0; s.kick = S1(0); s.slow = 1; s.slowTo = 1; s.dim = 0; s.dimTo = 0; s.zoom = 0; s.zoomTo = 0; s.cheer = 0; s.dog = 0; s.tremble = 0; s.smile = 0; s.pump = 0; s.dangle = 0; s.flash = 0; s.flashT = 1; s.busy = false; s.glow = 0; s.lastHit = null;
    const P = pose(s.i); s.P = s.go = P; s.view = P.c; s.chest = { p: [...P.c], v: V() }; s.hip = { p: [...P.hip], v: V() }; s.hand = P.hand.map(h => ({ ...h, tw: null })); s.foot = P.foot.map(f => ({ ...f, tw: null })); s.turn = P.yaw; s.shakeAt = s.t + 6 + Math.random() * 5; s.firm = 0; s.hair = Array.from({ length: 5 }, (_, i) => ({ p: add(P.c, [0, .3 - i * .12, .4]), o: add(P.c, [0, .3 - i * .12, .4]) }));
    s.lookTo = at(Math.min(s.i + 1, n - 1)); s.lookHold = s.t + 2; [s.yaw, s.pit] = aim(); s.twist = P.yaw * .5; s.blink = 0; s.blinkAt = s.t + 2; s.cam = { p: [.2, P.c[1], 0], v: V() }; s.bag = S1(0);
  };
  // Which way the head should face, as [left or right, up or down]. 0 is straight at the wall. Kept as an angle that stops at the shoulder, never a point to spin round to: a target behind the climber used to send the head the long way round.
  const aim = () => {
    const L = s.lookTo; if (L === 'cam') return [-1.5, .06]; if (L === 'crowd') return [1.4, -.05]; if (L === 'down') return [-.45, -.6];
    const d = norm(sub(L, add(s.chest.p, [0, .55, 0]))); return [clamp(Math.atan2(d[0], Math.max(.3, -d[2])), -NECK, NECK), clamp(d[1], -.55, .5)];
  };
  // hands open as they leave, stay open on the way, and close as they arrive
  const move = (h, b, dur, o = {}) => { h.tw = { a: { w: [...h.w], y: h.y, z: h.z, g: h.g }, b, t0: s.t, dur, out: .2, over: .06, ...o }; h.k = h.off = null; };
  const step = (f, b, dur = .28, o = {}) => { const hit = () => { f.on = b.on; on.step && b.on && on.step(b.p); }, go = (b, dur, o) => { f.tw = { a: { p: [...f.p], n: f.n, f: f.f, flex: f.flex, pole: f.pole }, b, t0: s.t, dur, lift: .16, ...o }; }; f.on = null; f.off = 0; b.on === 'wall' ? go({ ...b, p: add(b.p, [0, .04, 0]) }, dur, { ...o, done: () => { hit(); go(b, .16, { lift: 0 }); } }) : go(b, dur, { done: hit, ...o }); }; // a smear slips a touch before the rubber bites
  const cut = f => { f.tw = null; f.on = null; f.off = 1; }; // off the wall and hanging from the hip
  const cheer = n => { s.cheer = Math.max(s.cheer, n); };
  const fist = o => { const sg = o ? 1 : -1; return { w: add(s.P.c, [sg * .5, .92, .42]), y: norm([sg * .1, 1, 0]), z: [0, 0, 1], g: GRIP.fist }; };
  // hanging off one arm with the feet off, turned open like a barn door
  const swing = (h, o, yaw) => { const sg = o ? 1 : -1, c = [h.w[0] - sg * .16, h.w[1] - 1.24, 0]; c[2] = wallZ(c[0], c[1]) + .6; s.dangle = 1; s.foot.forEach(cut); s.go = { c, hip: add(c, [-sg * .12, -.72, .16]), yaw }; };
  s.answer = (t, onLand) => {
    if (s.busy || s.i >= s.spots.length - 1) return false;
    s.busy = true; const k = s.i + 1, side = k % 2, o = 1 - side, sg = side ? 1 : -1, spot = at(k), pw = POWER[t], h = s.hand[side], h2 = s.hand[o], rest = s.P, T = t ? (t === 5 ? .72 : .56) : .5; s.lookTo = spot; s.lookHold = s.t + 2.2;
    s.tiers[k] = t; const Q = pose(k); s.tiers.length = k; s.view = Q.c; // the picture starts up the wall with the climber, so the new hold is in view when it lands
    const W = t ? take(hold(k, t), sg) : palm(spot[0], Math.min(spot[1] - .1, rest.c[1] + 1.6), sg), stood = Q.foot[o], up = long(k, W.w, stood, rest.c[1] + .06), mat = rest.foot[0].on === 'mat', far = h2.k === null ? h.k !== null : h2.w[1] < up.c[1] - .2 || dist(h2.w, add(up.c, [-sg * .23, .2, 0])) > ARMS; // far: too far to hold on with the other hand, so it's a jump
    // sag, then push. The hips go first and the foot comes up under them
    s.go = { c: add(rest.c, [0, -.07, .05]), hip: add(rest.hip, [-sg * .05, -.09, .06]), yaw: rest.yaw }; s.firm = 1;
    later(.13, () => { s.go = { c: mix(rest.c, up.c, far ? .12 : .42), hip: mix(rest.hip, up.hip, far ? .16 : .6), yaw: up.yaw * .6 }; });
    if (stood.on !== 'mat' && !far) later(mat ? .3 : .2, () => step(s.foot[o], stood, .3));
    const lunge = () => { s.go = up; if (far) move(h2, Q.hand[o], .34, { done: () => { h2.k = Q.hand[o].k; } }); };
    if (t) {
      s.fly = { k, t, t0: s.t + .1, dur: T - .1, from: [spot[0] + (side ? 2.4 : -2.4) * .7, spot[1] - 2.6, 9], to: spot }; if (t >= 4) s.dimTo = t === 5 ? 1 : .45;
      later(T, () => { s.fly = null; s.tiers[k] = t; s.holds[k] = { wob: 0, spin: { p: [t === 5 ? -7 : -3.2], v: [0] }, size: { p: [1.45], v: [-4] } }; s.shake = pw; s.kick.v[0] -= 2.6 * pw; s.flash = 1; s.flashT = t; s.lastHit = { p: spot, at: s.t, t }; s.holds.forEach((h, j) => { if (j !== k) h.wob = .5 * pw; }); s.dog = 1; if (t === 5) { s.slow = .3; later(.16, () => { s.slowTo = 1; }); s.zoomTo = 1; } else if (t === 4) s.zoomTo = .5; on.hit && on.hit(k, t, pw, spot); onLand && onLand(); });
      later(T + .04, () => {
        s.i = k; s.P = Q; lunge();
        move(h, W, .32, { done: () => {
          h.k = k; s.go = Q; s.firm = 0; s.chest.v = add(s.chest.v, [sg * .3, -.5, .25], pw); s.hip.v = add(s.hip.v, [sg * .7, -.5, .5], pw); s.holds[k].size.v[0] -= 2.4; s.glow = pw; cheer(pw); if (t === 4) s.tremble = 1; on.grab && on.grab(k, t, pw, W.w);
          if (t === 5) { swing(h, side, sg * .3); s.hip.v = add(s.hip.v, [sg * 2.4, -.4, 3]); later(.62, () => { s.dangle = 0; s.go = Q; step(s.foot[o], stood); later(.2, () => step(s.foot[side], Q.foot[side])); }); } // a jump: the feet cut loose, swing and come back
          else { far && step(s.foot[o], stood, .24); later(far ? .2 : .08, () => step(s.foot[side], Q.foot[side])); }
          if (!far && dist(Q.hand[o].w, h2.w) > .04) later(.2, () => move(h2, Q.hand[o], .28, { done: () => { h2.k = Q.hand[o].k; } }));
        } });
        // the back foot pushes till the leg is straight, then trails out to the side for balance
        later(.16, () => { cut(s.foot[side]); far && cut(s.foot[o]); });
      });
      if (t === 3) later(T + .95, () => { const a = { w: [...h.w], y: h.y, z: h.z, g: h.g }, lo = { ...a, w: add(a.w, [0, -.13, .05]) }; move(h, lo, .4, { slide: 1, done: () => move(h, a, .16, { slide: 1, out: .05, done: () => { h.k = k; s.chest.v[1] += .8; on.grab && on.grab(k, 1, .5, a.w); } }) }); s.dog = .6; }); // a sloper slides, then sticks
      if (t === 5) later(T + 1.25, () => { const back = Q.hand[o]; s.lookTo = 'cam'; s.lookHold = s.t + 1.7; move(h2, fist(o), .3, { free: 1, done: () => { s.pump = 1; later(.75, () => { s.pump = 0; move(h2, back, .32, { done: () => { h2.k = back.k; } }); }); } }); });
      if (t === 4 || t === 3) later(T + 1.45, () => { s.lookTo = 'cam'; s.lookHold = s.t + 1; });
      later(T + 1.5, () => { s.dimTo = 0; s.zoomTo = 0; }); later(T + (t === 5 ? 2.75 : 1.6), () => { s.busy = false; });
    } else {
      // nothing there: a slap on bare wall, the fingers drag, and off it comes
      later(T - .26, () => { lunge(); move(h, W, .26, { over: .02, done: () => {
        s.shake = .5; s.kick.v[0] -= 1.4; s.dog = .8; s.tiers[k] = 0; s.holds[k] = { wob: 0, spin: S1(0), size: S1(1) }; s.i = k; s.P = Q; s.firm = 0; on.miss && on.miss(k, W.w); onLand && onLand();
        s.lookTo = 'down'; s.lookHold = s.t + .9; const held = h2.k !== null; move(h, { ...W, w: add(W.w, [0, -.22, .01]) }, .13, { slide: 1, done: () => {
          h.off = held ? [sg * .62, -.5, .5] : [sg * .6, .02, .28];
          if (held) { swing(h2, o, sg * .75); s.chest.v = add(s.chest.v, [sg * .6, -2.2, 1.6]); s.hip.v = add(s.hip.v, [sg * 2, -1.6, 2.6]); } else { s.go = { ...s.go, c: add(rest.c, [0, -.1, .16]), hip: add(rest.hip, [0, -.12, .1]) }; } } });
        later(held ? .85 : .5, () => { s.dangle = 0; s.go = Q; move(h, Q.hand[side], .3, { done: () => { h.k = Q.hand[side].k; on.grab && on.grab(k, 1, .4, h.w); } }); if (dist(Q.hand[o].w, h2.w) > .04) later(.3, () => move(h2, Q.hand[o], .28, { done: () => { h2.k = Q.hand[o].k; } })); [o, side].forEach((f, j) => { if (dist(s.foot[f].p, Q.foot[f].p) > .03 || !s.foot[f].on) later(.06 + j * .2, () => step(s.foot[f], Q.foot[f])); }); });
      } }); }); later(2.1, () => { s.busy = false; });
    }
    return true;
  };
  // the end of a route: one fist up, looking back at everyone
  s.top = () => { if (s.busy) return; s.busy = true; const o = s.i < 0 ? 1 : 1 - s.i % 2, h = s.hand[o], back = s.P.hand[o]; s.cheer = 1.4; s.dog = 1; s.smile = 1; s.lookTo = 'cam'; s.lookHold = s.t + 2.6; move(h, fist(o), .35, { free: 1, done: () => { s.pump = 1; later(1.8, () => { s.pump = 0; move(h, back, .35, { done: () => { h.k = back.k; s.busy = false; } }); }); } }); };
  // The free hand drops off for a rest: into the chalk bag (dip), or down for a shake to get the blood back
  const loose = dip => {
    if (s.busy) return false; s.busy = true; const o = s.i < 0 ? 1 : 1 - s.i % 2, sg = o ? 1 : -1, h = s.hand[o], back = s.P.hand[o], bag = add(s.hip.p, [sg * .06, .16, .42]), to = dip ? { w: bag, y: norm([-sg * .15, -1, -.1]), z: norm([sg * .3, 0, 1]), g: GRIP.relax } : { w: add(s.hip.p, [sg * .52, .1, .22]), y: norm([sg * .1, -1, .05]), z: norm([sg, 0, .3]), g: GRIP.relax }, n = dip ? 4 : 8;
    s.go = { ...s.P, c: add(s.P.c, [-sg * .05, -.03, .05]) }; move(h, to, .42, { free: 1, out: .25, over: 0, done: () => { for (let i = 0; i < n; i++) later(i * .12, () => { move(h, { ...to, w: add(to.w, dip ? [0, i % 2 ? 0 : -.08, 0] : [i % 2 ? .035 : -.035, i % 2 ? .02 : -.03, 0]), y: norm(add(to.y, [i % 2 ? .3 : -.3, 0, 0], dip ? .3 : 1)) }, .12, { slide: 1, out: 0, over: 0 }); dip && i < 3 && on.chalk && on.chalk(bag); }); later(n * .12 + .06, () => { s.go = s.P; move(h, back, .42, { done: () => { h.k = back.k; s.busy = false; } }); }); } });
    s.lookTo = 'down'; s.lookHold = s.t + .9; return true;
  };
  s.chalk = () => loose(1);
  s.step = real => {
    s.slow = lerp(s.slow, s.slowTo, 1 - Math.exp(-real * 5)); const dt = real * s.slow; s.t += dt; const t = s.t;
    for (let i = 0; i < q.length; i++) if (q[i][0] <= t) { const f = q[i][1]; q.splice(i--, 1); f(); }
    const near = (k, to, r) => { s[k] = lerp(s[k], to, 1 - Math.exp(-dt * r)); };
    near('shake', 0, 6); near('dim', s.dimTo, 7); near('zoom', s.zoomTo, 4); near('cheer', 0, 1.1); near('dog', 0, .8); near('tremble', 0, .9); near('smile', s.t < s.lookHold && s.lookTo === 'cam' ? 1 : .15, 3); near('flash', 0, 6); near('glow', 0, 3);
    spring(s.kick, [0], 420, 11, dt); for (const h of s.holds) { h.wob *= Math.exp(-dt * 5); spring(h.spin, [0], 150, 15, dt); spring(h.size, [1], 320, 17, dt); }
    for (const h of s.hand) if (h.tw) {
      const w = h.tw, u = clamp((t - w.t0) / w.dur), k = Math.sin(Math.PI * u), sg = h === s.hand[1] ? 1 : -1, r = ease(u * 1.2), O = GRIP.open; h.w = add(mix(w.a.w, w.b.w, ease(u)), [0, Math.sin(Math.PI * u ** 1.7) * w.over, k * w.out * (w.slide ? .2 : 1)]);
      const y = mix(w.a.y, w.b.y, r); if (dot(w.a.y, w.b.y) < 0) { y[0] += sg * Math.sin(Math.PI * r) * 1.2; y[2] += Math.sin(Math.PI * r) * .3; } h.y = norm(y); h.z = orth(mix(w.a.z, w.b.z, r), h.y); h.g = w.slide ? mix(w.a.g, w.b.g, u) : u < .3 ? mix(w.a.g, O, u / .3) : u < .72 ? O : mix(O, w.b.g, (u - .72) / .28);
      if (u >= 1) { h.tw = null; Object.assign(h, { w: [...w.b.w], y: w.b.y, z: w.b.z, g: w.b.g }); w.done && w.done(); }
    }
    s.hand.forEach((h, k) => { if (!h.off) return; const sg = k ? 1 : -1, e = 1 - Math.exp(-dt * 9), b = add(s.chest.p, [sg * .23, .15, 0]); h.w = mix(h.w, add(add(s.chest.p, h.off), [Math.sin(t * 9) * .1, Math.cos(t * 7) * .12, 0]), e); h.y = norm(mix(h.y, norm(sub(h.w, b)), e)); h.z = orth(mix(h.z, [sg * .5, .5, .6], e), h.y); h.g = mix(h.g, GRIP.relax, e); }); // a loose arm trails after the body
    for (const f of s.foot) if (f.tw) {
      const w = f.tw, u = clamp((t - w.t0) / w.dur), e = ease(u); f.p = add(mix(w.a.p, w.b.p, e), [0, w.b.on === 'hold' ? Math.sin(Math.PI * u ** 1.6) * .12 : 0, Math.sin(Math.PI * u) * w.lift]); f.n = norm(mix(w.a.n, w.b.n, e)); f.f = orth(mix(w.a.f, w.b.f, e), f.n); f.flex = w.lift ? (u < .65 ? lerp(w.a.flex, .1, clamp(u * 4)) : lerp(.1, w.b.flex, (u - .65) / .35)) : lerp(w.a.flex, w.b.flex, u); f.pole = mix(w.a.pole, w.b.pole, e); // the heel drops last
      if (u >= 1) { f.tw = null; Object.assign(f, { p: [...w.b.p], n: w.b.n, f: w.b.f, flex: w.b.flex }); w.done && w.done(); }
    }
    const br = Math.sin(t * 2.1), tr = s.tremble * .012, sway = s.busy ? .3 : 1, c = add(s.go.c, [Math.sin(t * .7) * .035 * sway, br * .012 * sway, 0]), hp = add(s.go.hip, [Math.sin(t * .7 - .8) * .06 * sway + s.dangle * Math.sin(t * 5) * .1, br * .008 * sway, 0]);
    if (tr) { c[0] += Math.sin(t * 61) * tr; c[1] += Math.sin(t * 73) * tr; } if (s.pump) { const h = s.hand[1 - s.i % 2]; if (!h.tw) h.w[1] += Math.sin(t * 15) * dt * 1.4; c[1] += .05; }
    const K = s.firm > .5 ? 1.9 : 1; spring(s.chest, c, 62 * K, 9.5 * Math.sqrt(K), dt); spring(s.hip, hp, 52 * K, 8 * Math.sqrt(K), dt); spring(s.bag, [-s.hip.v[0] * .28 + Math.sin(t * .9) * .05], 70, 5, dt);
    s.turn += clamp((s.go.yaw - s.turn) * (1 - Math.exp(-dt * 7)), -3 * dt, 3 * dt);
    s.foot.forEach((f, k) => { if (!f.off) return; const sg = k ? 1 : -1, d = s.dangle, g = add(s.hip.p, [sg * (d ? .16 : .4) + d * Math.sin(t * 7 + k * 2) * .13 - s.hip.v[0] * .06, -1.25 + k * .08 * d, .1 + d * Math.cos(t * 6 + k * 2.4) * .16 - s.hip.v[2] * .05]), a = inAir(g, sg, d ? -1 : -.7), e = 1 - Math.exp(-dt * 11); g[1] = Math.max(.07, g[1]); f.p = mix(f.p, g, e); f.p[2] = Math.max(f.p[2], wallZ(f.p[0], f.p[1]) + .09); f.n = norm(mix(f.n, a.n, e)); f.f = orth(mix(f.f, a.f, e), f.n); f.flex *= 1 - e; f.pole = mix(f.pole, a.pole, e); });
    { const C = [...s.chest.p], H = [...s.hip.p]; hang(s.chest.p, s.hip.p, s.hand, s.foot, s.turn, s.twist, s.hand.map(h => (h.tw ? (h.tw.free || h.tw.slide ? 0 : clamp((t - h.tw.t0) / h.tw.dur) ** 3) : h.k !== null ? 1 : 0)), s.foot.map(f => (f.on && !f.tw ? 1 : 0)), 5); s.chest.v = add(s.chest.v, sub(s.chest.p, C), 7); s.hip.v = add(s.hip.v, sub(s.hip.p, H), 7); }
    if (!s.busy && s.i >= 0 && t > s.shakeAt) { s.shakeAt = t + 9 + Math.random() * 7; s.hand.every(h => h.k !== null) && loose(0); }
    if (t > s.lookHold) { const n = Math.min(s.i + 1, s.spots.length - 1), r = Math.random(); s.lookTo = r < .55 ? at(n) : r < .7 ? 'cam' : r < .85 ? 'crowd' : at(Math.max(0, s.i)); s.lookHold = t + 1.4 + Math.random() * 2; }
    // the shoulders turn a little to help, more when a hand is off the wall, and the neck does the rest
    { const [y, p] = aim(), go = (a, b, m) => a + clamp((b - a) * (1 - Math.exp(-dt * 8)), -m * dt, m * dt); s.twist = go(s.twist, clamp(y * (s.pump ? .45 : .2) + s.turn * .55, -.7, .7), 2.5); s.yaw = clamp(go(s.yaw, y, 6), s.twist - NECK, s.twist + NECK); s.pit = go(s.pit, p, 4); }
    if (t > s.blinkAt) { s.blink = 1; s.blinkAt = t + 1.6 + Math.random() * 3; } s.blink = Math.max(0, s.blink - dt * 7);
    const f = s.fly, foc = [s.chest.p[0] * .3 + .12, s.view[1], 0]; if (f) foc[1] += .25; spring(s.cam, foc, 14, 6.6, dt);
    if (s.hairRoot) { const g = s.hair; g[0].p = [...s.hairRoot]; for (let i = 1; i < g.length; i++) { const h = g[i], v = sub(h.p, h.o); h.o = [...h.p]; h.p = add(add(h.p, v, .93), [Math.sin(t * 1.3 + i) * .02, -9, 0], dt * dt); const d = sub(h.p, g[i - 1].p), l = len(d) || 1; h.p = add(g[i - 1].p, d, .125 / l); } }
    return dt;
  };
  // what the drawing needs: every joint, with knees kept off the wall
  s.body = () => {
    const C = s.chest.p, H = s.hip.p, F = frame(C, H, s.hand, s.foot, s.turn, s.twist), cy = Math.cos(s.turn), sy = Math.sin(s.turn);
    return { C, H, hs: F.hs, ss: F.ss, hands: s.hand.map((h, k) => ({ ...h, pole: s.tiers[h.k] === 4 ? [k ? 1.2 : -1.2, -.25, .7] : null })), feet: s.foot.map((f, k) => {
      const a = ankle(f)[2], hj = hipJoint(H, F.up, F.ah, k ? 1 : -1), q = f.pole, pole = [q[0] * cy - q[2] * sy, q[1], q[2] * cy + q[0] * sy]; for (let i = 0; i < 4; i++) { const m = reach(hj, a, ...LEG, pole).mid, gap = m[2] - wallZ(m[0], m[1]) - .18; if (gap < 0) pole[2] -= gap * 3; } return { ...f, pole };
    }) };
  };
  s.at = at; return s;
}
