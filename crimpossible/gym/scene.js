// The climbing gym in 3D, drawn like a printed comic: ink outlines, flat colour, dots for shadow. tools/build-gym.cjs packs this folder into ../gym.js, which game.js loads as GYM.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeSim, add, sub, norm, mix, lerp, clamp, ease } from './sim.mjs';
import { makeFigure, stand, anyLook } from './figure.js';
const COL = [0, 0xf6c21c, 0xff7a2b, 0x1fb898, 0xf0428f, 0x5c2bdf], INK = 0x1c1340, EDGE = 1.32, WALL = '#a9dcf0', HALL = 0xffe9c9, POW = [.5, .55, .65, .75, .95, 1.4], OFF = [[0, 0, 0], [0, -.08, .15], [0, -.05, .15], [0, .03, .05], [0, -.03, .06], [0, -.04, .06]], GRIPS = ['relax', 'jug', 'pinch', 'sloper', 'crimp', 'mono'];
const wallZ = (x, y) => { const k = y - 3.3; return k < -.4 ? 0 : k > .4 ? k * .17 : .17 * (k + .4) * (k + .4) / 1.6; };
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, R = (a, b) => a + rnd() * (b - a);
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t; };

const TOP = 15.5, MOVES = 10; // the wall's height, and the longest route
export function makeScene(cv, look, on = {}) {
  sd = 7; const gl = new T.WebGLRenderer({ canvas: cv, antialias: true }), full = Math.min(devicePixelRatio || 1, 2); let dpr = full; gl.setPixelRatio(dpr); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(33, 1, .5, 60); sc.background = new T.Color(HALL); sc.fog = new T.Fog(HALL, 17, 44);
  // ---------- the print: flat colour, with ink dots that grow where the light falls away
  const uDot = { value: 4.6 * dpr }, mats = [];
  function mat(color, o = {}) {
    const { map, ...x } = o, m = new T.MeshLambertMaterial({ color, ...(map && { map }), ...x }); m.onBeforeCompile = s => {
      s.uniforms.uDot = uDot; s.fragmentShader = 'uniform float uDot;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `
        float lum = dot(outgoingLight, vec3(.333)) / max(.02, dot(diffuseColor.rgb, vec3(.333)));
        vec2 g = mat2(.7071, -.7071, .7071, .7071) * gl_FragCoord.xy / uDot; float d = length(fract(g) - .5);
        float ink = clamp((.86 - lum) * 1.25, 0., .74); float k = smoothstep(ink + .07, ink - .07, d);
        vec3 sh = diffuseColor.rgb * vec3(.42, .36, .62); outgoingLight = mix(diffuseColor.rgb, sh, k) + totalEmissiveRadiance;
        #include <opaque_fragment>`);
    }; mats.push(m); return m;
  }
  const lines = {}; function line(w, map) { if (!map && lines[w]) return lines[w]; const m = new T.MeshBasicMaterial({ color: map ? 0xffffff : INK, side: T.BackSide, ...(map && { map, alphaTest: .5 }) }); m.onBeforeCompile = s => { s.uniforms.uW = { value: w }; s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * uW;').replace('void main', 'uniform float uW;\nvoid main'); if (map) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = vec3(.0116, .0065, .0513);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'line' + !!map; if (!map) lines[w] = m; mats.push(m); return m; }
  const kit = { mat, line };
  const mesh = (geo, m, p, par = sc, o = {}) => { const x = new T.Mesh(geo, m); if (p) x.position.set(...p); x.castShadow = o.cast !== false; x.receiveShadow = true; if (o.line !== false) x.add(new T.Mesh(geo, line(.02))); par.add(x); return x; };
  const ball = (r, d = 20) => new T.SphereGeometry(r, d, Math.round(d * .75)), box = (a, b, c) => new T.BoxGeometry(a, b, c), pill = (r, l) => new T.CapsuleGeometry(r, l, 5, 12);
  const hemi = new T.HemisphereLight(0xffffff, 0xffffff, 1.35), sun = new T.DirectionalLight(0xffffff, 2.5); Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 24 }); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sc.add(hemi, sun, sun.target);
  // ---------- the wall
  const seam = 1.65, wallMap = canvas(512, 512, (g, w) => {
    g.fillStyle = WALL; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(28,19,64,.13)'; g.lineWidth = R(3, 7); g.lineCap = 'round'; const x = R(40, w - 60), y = R(40, w - 40); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(8, 34), y + R(-14, 14)); g.stroke(); }
    for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) { const x = (a + .5) * w / 6, y = (b + .5) * w / 6; g.fillStyle = 'rgba(28,19,64,.42)'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x, y + 5, 3, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(28,19,64,.3)'; g.lineWidth = 5; g.strokeRect(0, 0, w, w); for (const [x, y] of [[18, 18], [w - 18, 18], [18, w - 18], [w - 18, w - 18]]) { g.fillStyle = 'rgba(28,19,64,.45)'; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); }
  }); wallMap.colorSpace = T.SRGBColorSpace;
  const grit = canvas(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < .8 ? 'rgba(28,19,64,.32)' : 'rgba(28,19,64,.6)'; g.beginPath(); g.arc(R(0, w), R(0, w), R(.8, 2.3), 0, 7); g.fill(); } }); grit.colorSpace = T.SRGBColorSpace;
  const NX = 46, NY = 84, X0 = -14, Y0 = -.6, Y1 = TOP, wg = new T.PlaneGeometry(1, 1, NX, NY), wp = wg.attributes.position, wu = wg.attributes.uv;
  for (let i = 0; i < wp.count; i++) { const x = lerp(X0, EDGE, Math.pow(wp.getX(i) + .5, .5)), y = lerp(Y0, Y1, wp.getY(i) + .5); wp.setXYZ(i, x, y, wallZ(x, y)); wu.setXY(i, (x - EDGE) / seam, y / seam); } wg.computeVertexNormals(); const wz = Float32Array.from({ length: wp.count }, (_, i) => wp.getZ(i));
  mesh(wg, mat(0xffffff, { map: wallMap, side: T.DoubleSide }), null, sc, { line: false });
  const ply = mat(0xf0c88f); const edge = new T.Group(); sc.add(edge); for (let j = 0; j < 32; j++) { const y = Y0 + j * .5 + .25, e = mesh(box(.09, .52, .3), ply, [EDGE + .03, y, wallZ(0, y) - .12], edge, { line: false }); e.rotation.x = y > 3.5 ? Math.atan(.17) : 0; } { const pts = []; for (let y = Y0; y < Y1; y += .3) pts.push(new T.Vector3(EDGE + .08, y, wallZ(0, y) + .04)); mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, .025, 5), new T.MeshBasicMaterial({ color: INK }), null, sc, { line: false }); }
  const shapes = {
    1: q => [[new T.SphereGeometry(.34, q + 4, q / 2 | 0, 0, 6.3, 1.5, 1.65), [1.16, 1.2, .86], [0, .06, .14], [.42, 0, 0]], [new T.TorusGeometry(.33, .062, q / 2.3 | 0, q + 8), [1.16, .86, 1], [0, .06, .14], [-1.15, 0, 0]]],
    2: q => { const g = ball(.3, q), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .3; p.setXYZ(i, p.getX(i) * (.52 + .3 * y * y), p.getY(i) * 1.45, p.getZ(i) * (.95 + .1 * y)); } g.computeVertexNormals(); return [[g, [1, 1, 1], [0, 0, .12]]]; },
    3: q => [[ball(.4, q), [1.12, .8, .62], [0, 0, .06]]],
    4: q => { const g = ball(.34, q), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * 1.3, y > 0 ? y * .28 : y * .55, p.getZ(i) * (y > 0 ? .85 : .6)); } g.computeVertexNormals(); return [[g, [1, 1, 1], [0, 0, .05]]]; },
    5: q => [[ball(.31, q), [1, 1, .7], [0, 0, .04]], [new T.TorusGeometry(.115, .055, 12, 24), [1, 1, 1], [0, 0, .24]]],
  };
  const parts = {}; function holdMesh(t, par, color = COL[t], small) { const g = new T.Group(); for (const [geo, s, p, r] of (parts[small ? 's' + t : t] ||= shapes[t](small ? 14 : 28))) { const m = mesh(geo, small || (parts['m' + t] ||= mat(color, { map: grit })), p, g); m.scale.set(...s); if (r) m.rotation.set(...r); } const dk = (parts.dk ||= mat(INK)); if (t === 5) mesh(new T.CircleGeometry(.095, 20), dk, [0, 0, .262], g, { line: false, cast: false }); else { const b = mesh(new T.CylinderGeometry(.05, .05, .03, 14), dk, t === 1 ? [0, -.13, .42] : t === 4 ? [0, -.05, .24] : t === 2 ? [0, 0, .4] : [0, .02, .31], g, { line: false, cast: false }); b.rotation.x = 1.57; } if (t === 1) { const c = mesh(new T.CircleGeometry(.31, 28), parts.in1 ||= mat(0xb07a10), [0, .05, .14], g, { line: false, cast: false }); c.scale.set(1.16, .86, 1); c.rotation.x = -1.15; } par.add(g); return g; }
  // everything that never moves is joined up by material, so a phone draws a few big things instead of hundreds of small ones
  const join = g => { g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), by = new Map(); g.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid + o.castShadow, e = by.get(k) || by.set(k, { m: o.material, c: o.castShadow, r: o.receiveShadow, l: [] }).get(k), q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.applyMatrix4(inv.clone().multiply(o.matrixWorld)); e.l.push(q); }); g.clear(); for (const e of by.values()) { const m = new T.Mesh(mergeGeometries(e.l), e.m); m.castShadow = e.c; m.receiveShadow = e.r; g.add(m); e.l.forEach(q => q.dispose()); } return g; };
  const birch = mat(0xf3d1a0), decor = new T.Group(), VOL = [[-1.95, 2.35, .75, .4], [-3.5, 6.6, 1.05, 1.2], [-4.3, 3.9, 1.1, 2], [-2.1, 9.4, .8, 2.2], [-6.6, 2.4, 1.2, .3], [-5.6, 9.2, 1.3, .9], [-3.1, 12, 1, .2], [-9, 5.6, 1.4, 1.7]]; sc.add(decor);
  const ton = mat(0x8cc8e2, { map: grit }); for (let j = 0; j < 11; j++) for (let i = 0; i < 10; i++) { const x = -1.42 - i * 1.22 + (j % 2) * -.5 + R(-.16, .16), y = 1 + j * 1.3 + R(-.25, .25); if (rnd() < .22 || VOL.some(v => Math.hypot(v[0] - x, v[1] - y) < v[2] * .95 + .3)) { rnd(); rnd(); continue; } const h = holdMesh(1 + Math.floor(rnd() * 4), decor, 0, ton); h.position.set(x, y, wallZ(x, y)); h.scale.setScalar(R(.75, 1.05)); h.rotation.z = R(-.8, .8); } for (const y of [1.05, 4.6, 8.3, 11.6]) { const h = holdMesh(4, decor, 0, ton); h.position.set(.98, y, wallZ(0, y)); h.scale.setScalar(.75); h.rotation.z = R(-.8, .8); }
  join(decor); join(edge);
  for (const [x, y, r, a] of VOL) { const g = new T.ConeGeometry(r, r * .55, 3).toNonIndexed(); g.computeVertexNormals(); const m = mesh(g, birch, [x, y, wallZ(x, y) + r * .25], sc, { line: false }); m.add(new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ color: INK }))); m.rotation.set(1.57, a, 0); }
  const holds = Array.from({ length: MOVES }, () => { const g = new T.Group(); sc.add(g); const nut = mesh(new T.TorusGeometry(.1, .02, 8, 24), new T.MeshBasicMaterial({ color: INK, transparent: true, opacity: .55 }), [0, 0, .02], g, { line: false, cast: false }); return { g, nut, t: 0, h: null }; });
  const flying = new T.Group(); sc.add(flying); let flyT = 0;
  const starT = canvas(256, 256, g => { g.translate(128, 128); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 28; i++) { const r = i % 2 ? 58 : 96 + (i * 37 % 28), a = i / 28 * 6.283; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); });
  const star = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: starT, transparent: true, depthWrite: false, opacity: 0 })); sc.add(star);
  // ---------- chalk
  const N = 320, P = Array.from({ length: N }, () => ({ p: [0, -99, 0], v: [0, 0, 0], a: 2, l: 1, s: 0, g: 0, c: [1, 1, 1] })); let pi = 0;
  const pg = new T.BufferGeometry(), pa = new T.BufferAttribute(new Float32Array(N * 3), 3), pb = new T.BufferAttribute(new Float32Array(N * 4), 4), pc = new T.BufferAttribute(new Float32Array(N * 3), 3); pg.setAttribute('position', pa); pg.setAttribute('b', pb); pg.setAttribute('c', pc);
  const uH = { value: 800 }, dust = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uH }, vertexShader: 'attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=b.x*uH*1.69/-m.z; }', fragmentShader: `varying vec4 vb; varying vec3 vc; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); if(d>.5||vb.y<.02) discard; float w=.5-fwidth(d)*2.5; gl_FragColor=vec4(mix(vc,vec3(.11,.075,.25),vb.z*smoothstep(w-.02,w,d)),1.);\n#include <colorspace_fragment>\n }` })); dust.frustumCulled = false; sc.add(dust);
  const c0 = new T.Color(); const puff = (p, n, sp, size, color = 0xffffff, up = .4, life = .9, dir = [0, 0, .6]) => { for (let i = 0; i < n; i++) { const o = P[pi++ % N], a = Math.random() * 6.283, k = Math.sqrt(Math.random()) * sp; o.p = [...p]; o.v = [Math.cos(a) * k + dir[0], Math.sin(a) * k + up + dir[1], Math.random() * dir[2] * sp]; o.a = 0; o.l = life * (.6 + Math.random() * .8); o.s = size * (.5 + Math.random()); o.g = .5; c0.set(color); o.c = [c0.r, c0.g, c0.b]; } };
  const mote = () => { const o = P[pi++ % N]; o.p = [R(-2.5, 3), cam.position.y + R(-3, 3), R(1, 4)]; o.v = [R(-.05, .05), R(-.04, .05), 0]; o.a = 0; o.l = R(4, 8); o.s = R(.012, .03); o.g = 0; o.c = [1, 1, 1]; };
  // ---------- the gym behind
  const hall = new T.Group(); sc.add(hall); const far = o => ({ line: false, cast: false, ...o });
  mesh(new T.PlaneGeometry(60, 30), mat(HALL), [4, 9, -11], hall, far()); const fl = mesh(new T.PlaneGeometry(60, 40), mat(0x5c2bdf), [0, 0, 7], hall, far()); fl.rotation.x = -1.57;
  const winM = new T.MeshBasicMaterial({ color: 0xffffff, fog: false }), frame = mat(0xe08a4a); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { mesh(new T.PlaneGeometry(1.5, 1.7), winM, [2.6 + i * 3.6, 4.6 + j * 2.1, -10.9], hall, far()); mesh(box(1.7, .1, .12), frame, [2.6 + i * 3.6, 3.7 + j * 2.1, -10.85], hall, far()); mesh(box(.08, 1.8, .12), frame, [2.6 + i * 3.6, 4.6 + j * 2.1, -10.85], hall, far()); }
  const fw = new T.Group(); fw.position.set(5.4, 7.6, -7.2); fw.rotation.set(.1, -.42, 0); hall.add(fw); const fwb = new T.Group(); fw.add(fwb); mesh(box(4.4, 17, .6), mat(0xf58d6c), null, fwb, far()); for (let i = 0; i < 60; i++) { const h = mesh(ball(R(.09, .18), 10), parts['m' + (1 + i % 5)] ||= mat(COL[1 + i % 5], { map: grit }), [R(-2, 2), R(-7.5, 8), .34], fwb, far()); h.scale.z = .6; }
  const rail = mat(0x5c2bdf), slab = mat(0xffffff), FLOOR = [2.81, 7.41]; for (const f of FLOOR) { mesh(box(9, .22, 2), slab, [5.9, f - .11, -3.6], hall, { cast: false }); mesh(pill(.045, 8.6), rail, [5.9, f + 1.01, -2.72], hall, { cast: false }).rotation.z = 1.57; for (let i = 0; i < 18; i++) mesh(new T.CylinderGeometry(.018, .018, 1.1, 6), rail, [1.55 + i * .5, f + .49, -2.72], hall, far()); }
  for (let i = 0; i < 3; i++) { const x = 1.95 + i * 2.6; mesh(new T.CylinderGeometry(.012, .012, 4, 5), frame, [x, 14.1, -2.4], hall, far()); mesh(new T.ConeGeometry(.42, .34, 20, 1, true), mat(COL[1 + i * 2], { side: T.DoubleSide }), [x, 12.1, -2.4], hall, far()); mesh(ball(.14), new T.MeshBasicMaterial({ color: 0xfff6d8 }), [x, 11.95, -2.4], hall, far()); }
  { const st = new T.Group(); for (const o of [...hall.children]) if (o !== fw) st.add(o); hall.add(st); join(st); join(fwb); }
  // everyone in the gym is dressed from the same wardrobe. Each has a few poses, drawn once and swapped like comic frames.
  const folk = [], M = { ink: mat(INK) }, climbJ = a => ({ H: [0, 1.5, .46], C: [a * .04, 2.24, .5], hs: [1, a * .12, 0], ss: [1, -a * .16, 0], hands: [-1, 1].map(s => ({ p: [s * .42, 2.95 + s * a * .3, .16], held: 1, grip: 'jug' })), feet: [-1, 1].map(s => ({ p: [s * .42, .62 - s * a * .22, .1], dir: [s * .5, -.1, -1] })), look: norm([.2, .6, -.6]), face: {} });
  function person(x, y, z, kind, par = hall, seed = folk.length + 3) {
    let r = 0; const rr = () => { const x = Math.sin(++r * 127.1 + seed * 311.7) * 43758.5; return x - Math.floor(x); }, lk = anyLook(rr); lk.hat = rr() < .55 ? 0 : 1 + Math.floor(rr() * 3); if (lk.cut === 1) lk.cut = 0; const f = makeFigure(kit, lk, true), g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(.74); par.add(g);
    const js = kind === 'climb' ? [climbJ(1), climbJ(-1)] : kind === 'walk' ? [stand('down', 0), stand('down', 2)] : [stand(kind, seed), stand('up', seed, { a: .07 }), stand('up', seed + 1, { a: -.07 })]; if (kind === 'walk') js.forEach((j, i) => { const w = i ? 1 : -1; j.feet[0].p[2] += w * .24; j.feet[1].p[2] -= w * .24; j.hands[0].p = [-.4, 1.2, w * -.3]; j.hands[1].p = [.4, 1.2, w * .3]; });
    const pose = js.map(j => { f.update({ ...j, face: { mouth: seed % 3 ? 'calm' : 'grin' } }); const m = f.bake(); m.castShadow = y < 1 && kind !== 'climb'; g.add(m); return m; }); f.root.removeFromParent(); folk.push({ g, pose, kind, ph: seed * 1.7, x, y }); }
  // built one at a time (see more), so a phone never stops to dress the whole gym at once
  const todo = [[1.95, FLOOR[0], -3.1, 'rail'], [2.72, FLOOR[0], -3.2, 'rail'], [2.5, 0, -1.2, 'belay'], [3.5, 0, .1, 'hip'], [-1.15, -1.9, .3, 'climb', fw], [.6, .4, .3, 'climb', fw], [3.6, FLOOR[0], -3.1, 'rail'], [2.05, FLOOR[1], -3.1, 'rail'], [3, FLOOR[1], -3.2, 'rail'], [-1.2, 4, .3, 'climb', fw], [5, 0, -4, 'walk'], [3, 0, -5.5, 'walk'], [4.6, FLOOR[0], -3.2, 'rail'], [6.2, FLOOR[0], -3.1, 'rail'], [4.3, FLOOR[1], -3.1, 'rail']], more = () => { if (todo.length) person(...todo.shift()); return todo.length; };
  const dog = new T.Group(); dog.position.set(2.28, 2.83, -2.98); hall.add(dog); const dm = mat(0xe8a85c), dw = mat(0xfff3e0); mesh(pill(.13, .26), dm, [.12, .28, -.1], dog).rotation.set(1.0, 0, 0); [-.07, .07].forEach(s => mesh(pill(.04, .2), dw, [.12 + s, .13, .02], dog)); const dh = new T.Group(); dh.position.set(.12, .5, .06); dog.add(dh); mesh(ball(.13, 16), dm, null, dh); mesh(ball(.08, 14), dw, [0, -.035, .1], dh); mesh(ball(.028, 10), M.ink, [0, -.01, .175], dh, { line: false }); [-1, 1].forEach(s => { mesh(ball(.018, 8), M.ink, [s * .052, .035, .118], dh, { line: false, cast: false }); const e = mesh(pill(.036, .08), mat(0xb8743a), [s * .115, .03, -.01], dh); e.rotation.z = s * .35; }); const dt = new T.Group(); dt.position.set(.12, .24, -.28); dog.add(dt); mesh(pill(.03, .2), dm, [0, .12, 0], dt);
  // ---------- the climber
  const sim = makeSim(wallZ, {
    hit: (k, t, pw, p) => { const q = add(p, [0, 0, .12]); puff(q, 14 + pw * 16, 1.4 + pw * 1.5, .1 + pw * .05, 0xffffff, .5, .8); puff(q, 6 + pw * 8, 2 + pw * 1.6, .05, COL[t], .4, .7); },
    grab: (k, t, pw, p) => puff(p, 8 + pw * 10, .7 + pw * .6, .1, 0xffffff, .3, 1), step: p => puff(p, 3, .4, .05, 0xffffff, .1, .5), miss: (k, p) => puff(p, 16, 1.2, .08, 0xffffff, -.6, 1), chalk: p => { puff(p, 7, .5, .11, 0xffffff, .5, 1.1); on.chalk && on.chalk(); },
  });
  let me = null, dress = false, spin = 0, spun = 0, clock = 0; const seats = [.0, .0];
  function climbing() {
    const s = sim, t = s.t, H = s.hip.p, C = s.chest.p, d = sub(s.hand[1].p, s.hand[0].p), fy = s.foot[1].p[1] - s.foot[0].p[1], tilt = clamp((C[0] - H[0]) * .5, -.4, .4), { yaw, pit } = s, c = Math.sqrt(1 - pit * pit);
    const mouth = s.dangle > .4 ? 'oh' : s.tremble > .3 ? 'grit' : s.pump || s.smile > .6 ? 'grin' : s.fly && s.fly.t >= 4 ? 'oh' : 'calm';
    return { H, C, hs: norm([1, clamp(fy * .16, -.22, .22), 0]), ss: norm([1, clamp(d[1] * .2, -.3, .3) - tilt * .4, clamp(d[1] * .16, -.26, .26) + Math.tan(s.twist)]), arch: .035 + s.dangle * .03, bag: s.bag.p[0], look: [Math.sin(yaw) * c, pit, -Math.cos(yaw) * c], hair: s.hair.map(o => o.p), face: { blink: s.blink, mouth, brow: s.flash + s.dangle - s.tremble * .6, gx: s.lookTo === 'cam' ? 1 : clamp(Math.sin(t * .8) * .5, -1, 1), gy: 0 },
      hands: s.hand.map((h, k) => { const held = h.k !== null && !h.tw, sg = k ? 1 : -1; return { p: held ? add(h.p, OFF[s.tiers[h.k]] || OFF[0]) : h.p, held, grip: held ? GRIPS[s.tiers[h.k]] || 'jug' : s.pump && h.k === null ? 'fist' : h.tw ? 'sloper' : s.dangle > .3 ? 'relax' : 'crimp', dir: !held && !h.tw && s.dangle < .3 ? [sg * .1, 1, -.1] : null }; }),
      feet: s.foot.map((f, k) => { const sg = k ? 1 : -1, h = clamp(s.dangle * 1.5); return { p: add(f.p, [0, -.02, h > .5 ? 0 : -.07]), dir: mix([sg * .55, -.08, -1], [sg * .1, -.95, -.45], h), pole: [sg * 1.1, .4, .3] }; }) };
  }
  let cheerF = 0;
  function figure() {
    const s = sim, t = s.t; if (dress) { me.root.position.set(0, 0, 1.75); me.root.rotation.y = Math.PI + spin; const J = stand('hip', clock, { blink: s.blink, mouth: clock - cheerF < 1.1 ? 'grin' : 'calm', brow: clock - cheerF < 1.1 ? .6 : 0, look: [Math.sin(clock * .5) * .16 + clamp(Math.sin(spin), -.6, .6) * .9 * clamp(Math.cos(spin) * 2), .02, -1] }); me.update(J); }
    else { me.root.position.set(0, 0, 0); me.root.rotation.y = 0; me.update(climbing()); s.hairRoot = me.hairRoot; }
    holds.forEach((o, k) => { const ty = s.tiers[k] || 0, v = s.holds[k]; if (k >= s.spots.length) return; if (o.t !== ty) { if (o.h) o.g.remove(o.h); o.h = ty ? holdMesh(ty, o.g) : null; o.t = ty; } o.nut.visible = !ty; if (o.h && v) { const z = v.size.p[0]; o.h.scale.set(z * 1.05, z * 1.05, 2 - z); o.h.rotation.set(Math.sin(t * 34 + k) * v.wob * .14, Math.cos(t * 29 + k) * v.wob * .12, v.spin.p[0] + s.spots[k][2] * .017); } });
    if (s.fly) { const f = s.fly; if (flyT !== f.t) { flying.clear(); holdMesh(f.t, flying); flyT = f.t; } const u = clamp((t - f.t0) / f.dur), e = u * u * (2 - u) * .4 + u * .6; flying.visible = t > f.t0; const p = mix(f.from, f.to, e); p[1] += Math.sin(u * 3.14) * 1.1; flying.position.set(...p); flying.rotation.set((1 - u) * 5, (1 - u) * 3, (1 - u) * 9); if (Math.random() < .5) puff(p, 1, .1, .06, COL[f.t], 0, .4, [0, 0, 0]); } else { flying.visible = false; flyT = 0; }
    // the wall takes the hit: a ripple runs out through the panels
    const hit = s.lastHit, age = hit ? t - hit.at : 9; if (age < 1.1) { const am = .13 * POW[hit.t] * Math.exp(-age * 4); for (let i = 0; i < wp.count; i++) { const r = Math.hypot(wp.getX(i) - hit.p[0], wp.getY(i) - hit.p[1]); if (r < 4) wp.setZ(i, wz[i] - am * Math.exp(-r * .7) * Math.cos(r * 3.4 - age * 17) * clamp(age * 7 - r + 1)); } wp.needsUpdate = true; wg.computeVertexNormals(); ripple = true; } else if (ripple) { for (let i = 0; i < wp.count; i++) wp.setZ(i, wz[i]); wp.needsUpdate = true; wg.computeVertexNormals(); ripple = false; }
    star.visible = age < .43; if (star.visible) { star.position.set(hit.p[0], hit.p[1], hit.p[2] + .05); star.rotation.set(hit.p[1] > 3.3 ? .168 : 0, 0, hit.at); star.material.opacity = 1; star.material.color.set(COL[hit.t]); star.scale.setScalar(1.5 * (.75 + .45 * POW[hit.t]) * (age < .1 ? .6 + age * 4.5 : 1.08)); }
    for (const f of folk) { const c = f.kind === 'climb' || f.kind === 'walk' ? 0 : Math.max(0, s.cheer - .25), w = clock * 1.2 + f.ph; let n = 0; if (f.kind === 'climb') { n = Math.floor(w * .45) % 2; f.g.position.y = f.y + .16 * Math.sin(w * .5); } else if (f.kind === 'walk') { n = Math.floor(w * 1.7) % 2; f.g.position.x = f.x + Math.sin(w * .12) * 4; f.g.rotation.y = Math.cos(w * .12) > 0 ? -1.57 : 1.57; f.g.position.y = Math.abs(Math.sin(w * 1.7 * 3.14)) * .03; } else { n = c > .02 ? 1 + Math.floor(clock * 7 + f.ph) % 2 : 0; f.g.position.y = f.y + Math.abs(Math.sin(clock * 9 + f.ph)) * c * .2; f.g.rotation.set(0, Math.PI + .5 + Math.sin(w * .4) * .16, Math.sin(w * .7) * .025); } f.pose.forEach((p, i) => { p.visible = i === n; }); }
    { const lo = me && C0()[1] > FLOOR[1] + .5; dog.position.y = (lo ? FLOOR[1] : FLOOR[0]) + .02 + Math.abs(Math.sin(clock * 11)) * Math.max(0, s.dog - .3) * .16; } dt.rotation.z = Math.sin(clock * (7 + s.dog * 12)) * (.35 + s.dog * .5); dt.rotation.x = -.6; dh.lookAt(C0()[0], C0()[1], 3); dh.rotateZ(Math.sin(clock * .8) * .14);
  }
  const C0 = () => (view === 'dress' ? [0, 2, 0] : sim.chest.p); let ripple = false, W = 0, Hh = 0, moteT = 0, gap = null;
  function size(w = cv.clientWidth, h = cv.clientHeight) { if ((w === W && h === Hh) || !w || !h) return; W = w; Hh = h; gl.setSize(w, h, false); cam.aspect = w / h; uH.value = h * dpr; }
  // Each view says what to look at and how much of it must fit. gap is the part of the picture the page leaves clear: the camera shifts so the view sits in the middle of it.
  const off = [-.22, .015, 1], VIEW = {
    home: () => ({ at: [sim.cam.p[0] + .2, sim.cam.p[1] - .35, 0], h: 3.7, w: 2.7, dir: off }),
    icon: () => ({ at: [sim.cam.p[0] - .02, sim.cam.p[1] + .42, 0], h: 2.1, w: 1.9, dir: off }), // the app icon: head, shoulders and the hold
    climb: () => ({ at: [sim.cam.p[0] + .1, sim.cam.p[1] - .3, 0], h: 4, w: 2.7, dir: off }),
    route: () => { const n = sim.spots.length, lo = 1.4, hi = Math.max(sim.spots[n - 1][1] + 1.2, 6); return { at: [.1, (lo + hi) / 2, .2], h: hi - lo, w: 3, dir: off }; },
    dress: () => ({ at: [0, 1.47, 1.75], h: 3.25, w: 1.18, dir: [-.05, .02, 1] }) };
  let view = 'home'; const eye = new T.Vector3();
  let posing = false; function draw(dtR) {
    if (!posing) size(); const s = sim, t = s.t, tan = Math.tan(cam.fov * Math.PI / 360), v = VIEW[view](), g = gap || { x: 0, y: 0, w: W, h: Hh }, tall = Math.max(v.h * Hh / g.h, v.w * Hh / g.w) * (view === 'climb' ? 1 - s.zoom * .12 : 1), D = tall / (2 * tan), mv = dress ? 0 : 1;
    const sh = s.shake * .05 * mv, jx = (Math.sin(t * 71) + Math.sin(t * 113)) * sh, jy = (Math.cos(t * 83) + Math.sin(t * 97)) * sh, x = v.at[0] + jx, y = v.at[1] + jy;
    cam.position.set(x + v.dir[0] * D + Math.sin(t * .23) * .2 * mv, y + v.dir[1] * D + Math.sin(t * .31) * .1 * mv, v.at[2] + D); cam.lookAt(x, y, v.at[2]); cam.rotation.z += s.kick.p[0] * .012 * mv; cam.setViewOffset(W, Hh, W / 2 - g.x - g.w / 2, Hh / 2 - g.y - g.h / 2, W, Hh); sc.fog.near = D + 6; sc.fog.far = D + 33; cam.far = D + 40; cam.updateProjectionMatrix();
    const cy = dress ? 1.4 : v.at[1], dim = dress ? 0 : s.dim, reach = clamp(tall / 2 + .8, 4.2, 9), sc2 = sun.shadow.camera; if (Math.abs(sc2.top - reach) > .4) { sc2.left = sc2.bottom = -reach; sc2.right = sc2.top = reach; sc2.updateProjectionMatrix(); }
    hemi.intensity = 1.35 * (1 - dim * .25); sun.intensity = 2.5 * (1 - dim * .2); sun.position.set(-4.5, cy + 7, dress ? 9.5 : 7.5); sun.target.position.set(0, cy - .3, dress ? 1 : 0); sc.fog.color.set(HALL).multiplyScalar(1 - dim * .5); sc.background.copy(sc.fog.color);
    moteT -= dtR; if (moteT < 0) { mote(); moteT = .3; }
    P.forEach((o, i) => { if (o.a > 1) { pb.setXYZW(i, 0, 0, 0, 0); return; } const d = dtR * s.slow; o.a += d / o.l; if (o.g) { o.v = o.v.map(v => v * Math.exp(-d * 2.6)); o.v[1] -= o.g * d; } o.p = add(o.p, o.v, d); const u = clamp(o.a); pa.setXYZ(i, ...o.p); pb.setXYZW(i, o.g ? o.s * (u < .2 ? u * 5 : 1) * (1 - Math.max(0, u - .4) / .6) : o.s, o.g ? 1 - u + .03 : Math.sin(u * 3.14) * .8, o.g ? 1 : 0, i); pc.setXYZ(i, ...o.c); }); pa.needsUpdate = pb.needsUpdate = pc.needsUpdate = true;
    gl.render(sc, cam);
  }
  const quality = q => { dpr = q; gl.setPixelRatio(dpr); uDot.value = 4.6 * dpr; uH.value = Hh * dpr; };
  const still = () => { figure(); draw(0); }, api = { sim, still, more, fig: () => me, ready: () => (gl.compileAsync ? gl.compileAsync(sc, cam) : Promise.resolve()),
    // a route with its results so far. The climber is already in place, at rest
    load(n, tiers, seed) { sim.load(n, tiers, seed); holds.forEach((o, k) => { const p = sim.spots[k]; o.g.visible = !!p; if (p) { o.g.position.set(p[0], p[1], wallZ(p[0], p[1])); o.g.rotation.x = p[1] > 3.3 ? .168 : 0; } }); P.forEach(o => { o.a = 2; }); if (me && !dress) for (let i = 0; i < 48; i++) { sim.step(1 / 60); if (i % 8 === 0) figure(); } },
    look(v, g) { view = v; gap = g; const d = v === 'dress'; if (d !== dress) { dress = d; spin = d ? .35 : 0; cheerF = -9; } },
    wear(l) { const old = me; me = makeFigure(kit, l); sc.add(me.root); if (old) old.dispose(); if (dress && old) cheerF = clock; },
    tick(real) { sim.step(dress ? 0 : real); clock += real; if (dress) { sim.blink = Math.max(0, sim.blink - real * 7); if (clock > spun) { sim.blink = 1; spun = clock + 2 + Math.random() * 3; } } figure(); draw(real); },
    turn(a) { spin += a; }, chalk: () => sim.chalk(), jug() { if (sim.holds[0]) sim.holds[0].spin.v[0] = 60; },
    // where something is in the picture, in page pixels from its top left corner
    where(p) { eye.set(...(p === 'climber' ? add(sim.chest.p, [0, -.35, 0]) : Array.isArray(p) ? p : sim.at(p))).project(cam); return [(eye.x + 1) / 2 * W, (1 - eye.y) / 2 * Hh]; },
    // slower phones get a softer picture before anything else
    softer() { if (dpr <= 1) return false; quality(Math.max(1, dpr * .72)); return true; },
    // one picture at a set size, drawn straight on to another canvas
    snap(ctx, w, h, v, g) { const was = [W, Hh, view, gap, dpr, dress]; quality(1); uDot.value = h / 180; posing = true; dress = v === 'dress'; view = v; gap = g; size(w, h); while (more()); figure(); draw(0); ctx.drawImage(cv, 0, 0, w, h); [, , view, gap, , dress] = was; posing = false; quality(was[4]); W = 0; size(was[0], was[1]); if (was[0]) still(); },
    info: () => ({ ...gl.info.render, ...gl.info.memory }), dispose() { gl.dispose(); gl.forceContextLoss(); } };
  api.wear(look); return api;
}
