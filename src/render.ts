import * as THREE from 'three';
import { TYPES, isBlock, isFlower, fenceGeo, M } from './types';
import { N, K, inB, voxels, unK, view, cellsOf } from './world';
import { state } from './save';

export const reduceMotion = !!window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- the light of day and of night ---------- */
// sky and ground: the colours the hemisphere light gives from above and below; sun: the warm key light; fog: the haze at the horizon
const DAY = { sky: 0xd8efff, ground: 0xa89a6e, hemi: 1.5, sun: 0xffe3b8, sunI: 3.0, fog: 0xbfe4fb, exposure: 1.0 };
const NIGHT = { sky: 0x8fa0ff, ground: 0x30305a, hemi: .6, sun: 0xa9b8ff, sunI: .75, fog: 0x2c3170, exposure: 1.1 };

/* ---------- renderer & scene ---------- */
export const canvas = document.getElementById('c') as HTMLCanvasElement;
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// film-like colour: bright light rolls off softly instead of turning flat, and the shades keep their depth
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = DAY.exposure;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(42, 1, .2, 900);
// a light haze far out to sea, so the water melts into the sky instead of ending at a hard edge
const fog = new THREE.Fog(DAY.fog, 80, 300); scene.fog = fog;
export function fitFog(dist: number) { fog.near = dist * 2.4 + 50; fog.far = dist * 6 + 260; }
const hemi = new THREE.HemisphereLight(DAY.sky, DAY.ground, DAY.hemi); scene.add(hemi);
const sun = new THREE.DirectionalLight(DAY.sun, DAY.sunI);
sun.position.set(20, 26, 7); sun.castShadow = true;
const touch = !!window.matchMedia && matchMedia('(pointer:coarse)').matches;
sun.shadow.mapSize.set(touch ? 1024 : 2048, touch ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 90 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = .03;
scene.add(sun);

export const world = new THREE.Group(); world.position.set(-N / 2, 0, -N / 2); scene.add(world);

// the ground of a garden: checked grass on a block of earth. The beach, the sea and the pier are drawn in sea.ts.
let grassMat: THREE.Material | null = null;
export function groundMeshes(): THREE.Object3D[] {
  if (!grassMat) {
    // each cell a slightly different green, the checks kept faint so the grid still shows, and tufts of lighter and darker blades
    const P = 8, cv = document.createElement('canvas'); cv.width = cv.height = N * P; const cx = cv.getContext('2d')!;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let x = 0; x < N; x++) for (let z = 0; z < N; z++) {
      const l = 44 + ((x + z) % 2) * 2.5 + rnd() * 3, h = 98 + rnd() * 10;
      cx.fillStyle = `hsl(${h},46%,${l}%)`; cx.fillRect(x * P, z * P, P, P);
    }
    for (let i = 0; i < N * N * 5; i++) {
      const lit = rnd() < .5;
      cx.fillStyle = lit ? `hsla(${86 + rnd() * 14},55%,${54 + rnd() * 8}%,.55)` : `hsla(${110 + rnd() * 12},45%,${34 + rnd() * 6}%,.45)`;
      cx.fillRect(Math.floor(rnd() * N * P), Math.floor(rnd() * N * P), 1, 1 + Math.floor(rnd() * 2));
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    grassMat = new THREE.MeshLambertMaterial({ map: tex });
  }
  const top = new THREE.Mesh(new THREE.PlaneGeometry(N, N), grassMat);
  top.rotation.x = -Math.PI / 2; top.position.set(N / 2, 0, N / 2); top.receiveShadow = true;
  const dirt = new THREE.Mesh(new THREE.BoxGeometry(N, 1.2, N), new THREE.MeshLambertMaterial({ color: 0x9a6b3f }));
  dirt.position.set(N / 2, -.61, N / 2);
  return [top, dirt];
}
world.add(...groundMeshes());

// clouds: soft puffs of round balls with a flat bottom, white on top and a little blue in their shade
const clouds: THREE.Mesh[] = [];
// a faint glow of their own keeps them white in the day light; at night it goes out
const cloudMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffffff, emissiveIntensity: .55 });
(function () {
  const BASE = -.35, TOP = new THREE.Color(0xffffff), SHADE = new THREE.Color(0xc9d8ee);
  // three cloud shapes, each a list of balls: x, y, z, radius
  const SHAPES = [
    [[0, .6, 0, 2.2], [2.2, .2, .3, 1.6], [-2.2, .1, -.2, 1.5], [1, .2, -1.2, 1.4], [-.8, .3, 1.1, 1.4], [3.6, -.2, 0, 1], [-3.5, -.2, .2, .9]],
    [[0, .4, 0, 1.8], [1.8, .7, .2, 1.5], [-1.6, .1, 0, 1.3], [3.1, 0, -.2, 1], [.4, 0, 1.1, 1.2]],
    [[0, .8, 0, 2], [-1.9, .4, .4, 1.5], [1.9, .3, -.3, 1.4], [-3.3, -.1, 0, 1], [3.2, -.1, .3, .9], [0, .1, -1.3, 1.3], [0, .1, 1.3, 1.3]],
  ].map(balls => {
    const pos: number[] = [], nor: number[] = [], col: number[] = [], c = new THREE.Color();
    for (const [bx, by, bz, r] of balls) {
      const g = new THREE.IcosahedronGeometry(r, 2), p = g.attributes.position, n = g.attributes.normal;
      for (let i = 0; i < p.count; i++) {
        let y = by + p.getY(i), ny = n.getY(i), nx = n.getX(i), nz = n.getZ(i);
        if (y < BASE) { y = BASE; nx = nz = 0; ny = -1; }   // cut flat underneath
        pos.push(bx + p.getX(i), y, bz + p.getZ(i)); nor.push(nx, ny, nz);
        c.copy(SHADE).lerp(TOP, THREE.MathUtils.smoothstep(y, BASE, 1.6)); col.push(c.r, c.g, c.b);
      }
      g.dispose();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return geo;
  });
  // spread all round the sky, so there are clouds whichever way the camera turns
  for (let i = 0; i < 11; i++) {
    const m = new THREE.Mesh(SHAPES[i % 3], cloudMat), a = i * 2.4, d = 46 + ((i * 7) % 5) * 6, s = 1.5 + ((i * 5) % 4) * .35;
    m.position.set(Math.cos(a) * d, 21 + ((i * 3) % 5) * 2.2, Math.sin(a) * d);
    m.scale.set(s, s * .8, s); m.rotation.y = a * 1.7;
    scene.add(m); clouds.push(m);
  }
})();

/* ---------- materials, geometry, instanced meshes ---------- */
export const baseMat = new THREE.MeshLambertMaterial({ vertexColors: true });
const glowMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffb648, emissiveIntensity: 0 });
const glassMat = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .4, depthWrite: false, emissive: 0xffd98a, emissiveIntensity: 0 });
/* ---------- soft shade where cubes meet ---------- */
// A cube darkens a little in the corners where it meets other cubes or the ground, as in real light.
// Which of the 26 cells around a cube are filled is worked out on the CPU only when a cube or wall
// comes or goes, packed into three numbers (one per layer of 9 cells); the graphics card does the shading.
const AO_STEP = .13;   // how much darker a corner grows for each neighbour that crowds it (at most 3)
const aoMat = new THREE.MeshLambertMaterial({ vertexColors: true });
aoMat.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 aoBits;
float aoOcc(vec3 d) {
  float layer = d.y < -.5 ? aoBits.x : d.y > .5 ? aoBits.z : aoBits.y;
  return mod(floor(layer / exp2(d.x + 1. + (d.z + 1.) * 3.)), 2.);
}
float aoCorner(vec3 n, vec3 u, vec3 v) {
  float a = aoOcc(n + u), b = aoOcc(n + v), c = aoOcc(n + u + v);
  return 1. - (a * b > .5 ? 3. : a + b + c) * ${AO_STEP.toFixed(3)};
}`).replace('#include <color_vertex>', `#include <color_vertex>
  {
    mat3 r = mat3(instanceMatrix); float sc = max(length(r[0]), 1e-4);
    vec3 wn = r * normal, an = abs(wn), wp = r * position / sc, n, u, v; float pu, pv;
    if (an.y >= an.x && an.y >= an.z) { n = vec3(0., sign(wn.y), 0.); u = vec3(1., 0., 0.); v = vec3(0., 0., 1.); pu = wp.x; pv = wp.z; }
    else if (an.x >= an.z) { n = vec3(sign(wn.x), 0., 0.); u = vec3(0., 1., 0.); v = vec3(0., 0., 1.); pu = wp.y; pv = wp.z; }
    else { n = vec3(0., 0., sign(wn.z)); u = vec3(1., 0., 0.); v = vec3(0., 1., 0.); pu = wp.x; pv = wp.y; }
    float fu = clamp(pu + .5, 0., 1.), fv = clamp(pv + .5, 0., 1.);
    vColor.xyz *= mix(mix(aoCorner(n, -u, -v), aoCorner(n, u, -v), fu), mix(aoCorner(n, -u, v), aoCorner(n, u, v), fu), fv);
  }`);
};
// the ground counts as filled, so every cube standing on it gets a soft line at its foot
const occupied = (x: number, y: number, z: number) => {
  if (y < 0) return true;
  const v = inB(x, y, z) ? voxels.get(K(x, y, z)) : undefined;
  return !!v && isBlock(v.t);
};
const AO = new Map<number, number[]>();   // cell -> its three packed layers; emptied when a cube or wall changes
function aoOf(k: number): number[] {
  let a = AO.get(k); if (a) return a;
  const [x, y, z] = unK(k); a = [0, 0, 0];
  for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++)
    if ((dx || dy || dz) && occupied(x + dx, y + dy, z + dz)) a[dy + 1] += 1 << (dx + 1 + (dz + 1) * 3);
  AO.set(k, a); return a;
}
// the same shade worked out on the CPU, for a friend's island that is merged into plain meshes:
// cell (x, y, z), normal n and a point p measured from the middle of the cell
function aoShade(has: (x: number, y: number, z: number) => boolean, x: number, y: number, z: number, n: number[], p: number[]): number {
  const an = n.map(Math.abs), a = an[1] >= an[0] && an[1] >= an[2] ? 1 : an[0] >= an[2] ? 0 : 2;
  const [iu, iv] = a === 1 ? [0, 2] : a === 0 ? [1, 2] : [0, 1], sn = Math.sign(n[a]);
  const cell = (su: number, sv: number) => { const d = [0, 0, 0]; d[a] = sn; d[iu] = su; d[iv] = sv; return has(x + d[0], y + d[1], z + d[2]); };
  const at = (su: number, sv: number) => {
    const b1 = cell(su, 0), b2 = cell(0, sv), c = cell(su, sv);
    return 1 - (b1 && b2 ? 3 : +b1 + +b2 + +c) * AO_STEP;
  };
  const fu = Math.min(1, Math.max(0, p[iu] + .5)), fv = Math.min(1, Math.max(0, p[iv] + .5));
  const lerp = (q: number, r: number, f: number) => q + (r - q) * f;
  return lerp(lerp(at(-1, -1), at(1, -1), fu), lerp(at(-1, 1), at(1, 1), fu), fv);
}
export const GEO: Record<string, THREE.BufferGeometry> = {};
const MESH: Record<string, THREE.InstancedMesh> = {};
Object.keys(TYPES).forEach(t => GEO[t] = TYPES[t].geo());

const dummy = new THREE.Object3D(), tint = new THREE.Color();
// A painted piece is drawn from two geometries: the paintable parts in grey shades
// (tinted per instance with the chosen colour) and the parts that keep their own colour.
const SPLIT: Record<string, { paint: THREE.BufferGeometry; keep: THREE.BufferGeometry | null }> = {};
function splitPaint(t: string) {
  const g = GEO[t], keep = (TYPES[t].keep || []).map(h => new THREE.Color(h));
  const pos = g.attributes.position.array, nor = g.attributes.normal.array, col = g.attributes.color.array;
  const A = { p: [] as number[], n: [] as number[], c: [] as number[] }, B = { p: [] as number[], n: [] as number[], c: [] as number[] };
  let maxL = 0;
  for (let i = 0; i < g.attributes.position.count; i++) {
    const r = col[i * 3], gr = col[i * 3 + 1], bl = col[i * 3 + 2];
    const kept = keep.some(k => Math.abs(k.r - r) < 1e-4 && Math.abs(k.g - gr) < 1e-4 && Math.abs(k.b - bl) < 1e-4);
    const o = kept ? B : A;
    o.p.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); o.n.push(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]);
    if (kept) o.c.push(r, gr, bl);
    else { const l = .2126 * r + .7152 * gr + .0722 * bl; maxL = Math.max(maxL, l); o.c.push(l, l, l); }
  }
  for (let i = 0; i < A.c.length; i++) A.c[i] /= maxL || 1;
  const make = (o: typeof A) => {
    const q = new THREE.BufferGeometry();
    q.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
    q.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3));
    q.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3));
    return q;
  };
  return { paint: make(A), keep: B.p.length ? make(B) : null };
}
/* ---------- redrawing ---------- */
// The cells of every kind of piece, gathered once and reused until the world next changes.
// 'f:' + type lists the cells where that floor lies under another piece.
let index: Map<string, number[]> | null = null;
function byType(t: string): number[] {
  if (!index) {
    const m = index = new Map<string, number[]>();
    const add = (key: string, k: number) => { const l = m.get(key); if (l) l.push(k); else m.set(key, [k]); };
    voxels.forEach((v, k) => { if (v.of == null) add(v.t, k); if (v.f) add('f:' + v.f, k); });
  }
  return index.get(t) || [];
}
// redraw every kind of piece that changed
export function flushDirty(dirty: Set<string>) {
  const now = performance.now();
  // a cube or wall that came or went changes the shade on every cube around it
  let blocks = false; dirty.forEach(t => { if (TYPES[t] && isBlock(t)) blocks = true; });
  if (blocks) { AO.clear(); for (const t in TYPES) if (TYPES[t].cat === 'cube') dirty.add(t); }
  // pieces still growing in are redrawn each frame until they reach full size
  pops.forEach((t0, k) => { const v = voxels.get(k); if (!v || now - t0 > POP_MS) pops.delete(k); if (v) dirty.add(v.t); });
  if (!dirty.size) return;
  index = null;
  dirty.forEach(t => rebuild(t)); dirty.clear();
}
// newly placed pieces pop in: they grow from 60% to full size with a little overshoot
const POP_MS = 220, pops = new Map<number, number>();
export function pop(keys: number[]) { if (reduceMotion) return; const now = performance.now(); keys.forEach(k => pops.set(k, now)); }
function popScale(k: number) {
  const t0 = pops.get(k); if (t0 == null) return 1;
  const t = Math.min(1, (performance.now() - t0) / POP_MS) - 1;
  return .6 + .4 * (1 + 2.70158 * t * t * t + 1.70158 * t * t);
}
// where the middle of a piece is drawn: its cell, its own offset, or the finger carrying it
const spot = { x: 0, y: 0, z: 0 };
function place(k: number, c: number[], v: { o?: [number, number] }) {
  const d = view.drag;
  if (d && d.k === k) { spot.x = d.x; spot.y = d.y; spot.z = d.z; }
  else { spot.x = c[0] + .5 + (v.o ? v.o[0] : 0); spot.y = c[1]; spot.z = c[2] + .5 + (v.o ? v.o[1] : 0); }
  return spot;
}
// The point a piece grows from when its size changes, in its own space: the floor under it,
// the ceiling for a hanging light, and the wall behind it for a piece that hangs on a wall.
const PIVOT: Record<string, number[]> = {};
function pivot(t: string): number[] {
  if (PIVOT[t]) return PIVOT[t];
  const T = TYPES[t]; let p = [0, -.5, 0];
  if (T.hang) p = [0, .5, 0];
  else if (T.thin) { const g = GEO[t]; if (!g.boundingBox) g.computeBoundingBox(); p = [0, (g.boundingBox!.min.y + g.boundingBox!.max.y) / 2, -.5]; }
  return PIVOT[t] = p;
}
// the middle of a piece's cell box when it is drawn at size s, turned by angle a
function sized(q: { x: number; y: number; z: number }, t: string, s: number, a: number) {
  const p = pivot(t), k = 1 - s;
  dummy.position.set(q.x + p[2] * Math.sin(a) * k, q.y + .5 + p[1] * k, q.z + p[2] * Math.cos(a) * k);
}
function fill(key: string, geo: THREE.BufferGeometry, t: string, list: number[], painted: boolean, mat?: THREE.Material, floor?: boolean, fixed?: boolean) {
  let m = MESH[key];
  const ao = TYPES[t].cat === 'cube' && !mat && !floor && !TYPES[t].glow;
  if (!m || m.userData.cap < list.length) {
    if (m) { world.remove(m); m.dispose(); if (m.userData.ao) m.geometry.dispose(); }
    const cap = Math.max(64, Math.pow(2, Math.ceil(Math.log2(list.length + 1))));
    // a shaded cube mesh keeps its own copy of the shape, to carry the shade of each cube
    const g = ao ? geo.clone() : geo;
    if (ao) g.setAttribute('aoBits', new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3));
    m = new THREE.InstancedMesh(g, ao ? aoMat : mat || (TYPES[t].glow ? glowMat : baseMat), cap);
    m.userData.cap = cap; m.userData.ao = ao; m.frustumCulled = false; m.castShadow = !TYPES[t].flat && mat !== glassMat; m.receiveShadow = true;
    world.add(m); MESH[key] = m;
  }
  list.forEach((k, i) => {
    const c = unK(k), v = voxels.get(k)!;
    // a floor under a piece keeps its own direction and is never hidden with the piece; a new piece grows up from the floor
    const z = view.sizing && view.sizing.k === k ? view.sizing.s : v.s || 1;
    const s = floor ? 1 : view.hidden.has(k) ? 0 : popScale(k) * z;
    if (floor) dummy.position.set(c[0] + .5, c[1] + .5, c[2] + .5);
    else sized(place(k, c, v), t, s, fixed ? 0 : (v.r || 0) * Math.PI / 4);
    dummy.rotation.set(0, floor || fixed ? 0 : (v.r || 0) * Math.PI / 4, 0); dummy.scale.setScalar(s); dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix);
    const j = isBlock(t) ? .95 + ((c[0] * 7 + c[1] * 13 + c[2] * 29) % 10) / 100 : 1;
    m.setColorAt(i, painted || (fixed && v.c != null) ? tint.setHex(v.c!).multiplyScalar(j) : tint.setRGB(j, j, j));
    if (ao) (m.geometry.attributes.aoBits as THREE.BufferAttribute).set(aoOf(k), i * 3);
  });
  if (ao) m.geometry.attributes.aoBits.needsUpdate = true;
  m.visible = !(view.hideRoofs && !!TYPES[t].roof);
  m.userData.keys = list;
  m.count = list.length; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
}
// show or hide every roof piece
export function applyRoofs() {
  for (const key in MESH) MESH[key].visible = !(view.hideRoofs && !!TYPES[key.split(/[#@]/)[0]].roof);
}
// Fences reach towards neighbouring fences, gates and walls, so a run needs no turning by hand.
// One mesh per combination of sides joined; a fence on its own stays a straight piece.
const FENCE: Record<number, THREE.BufferGeometry> = {};
function rebuildFence() {
  const groups: number[][] = []; for (let i = 0; i < 16; i++) groups.push([]);
  const joins = (x: number, y: number, z: number) => { const v = inB(x, y, z) ? voxels.get(K(x, y, z)) : undefined; return !!v && (v.t === 'fence' || v.t === 'gate' || isBlock(v.t)); };
  byType('fence').forEach(k => {
    const v = voxels.get(k)!, c = unK(k);
    const mask = (joins(c[0] + 1, c[1], c[2]) ? 1 : 0) | (joins(c[0] - 1, c[1], c[2]) ? 2 : 0) | (joins(c[0], c[1], c[2] + 1) ? 4 : 0) | (joins(c[0], c[1], c[2] - 1) ? 8 : 0);
    groups[mask || (v.r & 2 ? 12 : 3)].push(k);
  });
  for (let m = 1; m < 16; m++) if (groups[m].length || MESH['fence@' + m]) fill('fence@' + m, FENCE[m] || (FENCE[m] = fenceGeo(m)), 'fence', groups[m], false, undefined, false, true);
}
function rebuildBase(t: string) {
  if (t === 'fence') { rebuildFence(); return; }
  const plain: number[] = [], painted: number[] = [], under = byType('f:' + t);   // under: a floor lying beneath another piece
  byType(t).forEach(k => (voxels.get(k)!.c == null ? plain : painted).push(k));
  if (under.length || MESH[t + '#u']) fill(t + '#u', GEO[t], t, under, false, undefined, true);
  fill(t, GEO[t], t, plain, false);
  if (painted.length || MESH[t + '#p']) {
    const s = SPLIT[t] || (SPLIT[t] = splitPaint(t));
    fill(t + '#p', s.paint, t, painted, true);
    if (s.keep) fill(t + '#k', s.keep, t, painted, false);
  }
}

/* ---------- the chosen piece: a yellow frame around it, so it stands apart from its neighbours ---------- */
const selGroup = new THREE.Group();
{
  const box = new THREE.BoxGeometry(1, 1, 1);
  selGroup.add(new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: 0xffc22e, transparent: true, opacity: .2, depthWrite: false })),
    new THREE.LineSegments(new THREE.EdgesGeometry(box), new THREE.LineBasicMaterial({ color: 0xff9a1e })));
  selGroup.visible = false; world.add(selGroup);
}
// frame the piece anchored at k (or nothing); returns false when there is no such piece
export function showSelection(k: number | null): boolean {
  const v = k == null ? undefined : voxels.get(k);
  if (k == null || !v || v.of != null) { selGroup.visible = false; return false; }
  const g = GEO[v.t]; if (!g.boundingBox) g.computeBoundingBox();
  const bb = g.boundingBox!, z = view.sizing && view.sizing.k === k ? view.sizing.s : v.s || 1, q = place(k, unK(k), v);
  sized(q, v.t, z, (v.r || 0) * Math.PI / 4); selGroup.position.copy(dummy.position); selGroup.rotation.y = (v.r || 0) * Math.PI / 4; selGroup.scale.setScalar(z);
  for (const c of selGroup.children) {
    c.position.set((bb.min.x + bb.max.x) / 2, (bb.min.y + bb.max.y) / 2, (bb.min.z + bb.max.z) / 2);
    c.scale.set(bb.max.x - bb.min.x + .1, bb.max.y - bb.min.y + .1, bb.max.z - bb.min.z + .1);
  }
  selGroup.visible = true; return true;
}
// cell highlight under the pointer
export const ghost = new THREE.Mesh(new THREE.BoxGeometry(1.03, 1.03, 1.03), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .38, depthWrite: false }));
ghost.visible = false; world.add(ghost);

/* ---------- living garden: butterflies, lantern lights ---------- */
const flies: THREE.Group[] = [];
const flyGeo = new THREE.PlaneGeometry(.2, .26); flyGeo.translate(.1, 0, 0);
const FLY_COLORS = [0xff8a3d, 0xffd23f, 0xff6fa5, 0x8f6bff, 0x4fc3f7];
function makeFly(i: number) {
  const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: FLY_COLORS[i % 5], side: THREE.DoubleSide });
  const a = new THREE.Mesh(flyGeo, mat), c = new THREE.Mesh(flyGeo, mat); c.scale.x = -1;
  g.add(a, c); g.userData = { a, c, target: new THREE.Vector3(), phase: i * 1.7 };
  g.position.set(N / 2 + (i % 3) - 1, 2 + i * .2, N / 2); world.add(g); return g;
}
let flowerCells: [number, number, number][] = [];
function newTarget(f: THREE.Group) {
  if (flowerCells.length) { const c = flowerCells[Math.floor(Math.random() * flowerCells.length)]; f.userData.target.set(c[0] + .5, c[1] + .9 + Math.random() * .8, c[2] + .5); }
  else f.userData.target.set(Math.random() * N, 2, Math.random() * N);
}
const lampLights: THREE.PointLight[] = [];
for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffc56b, 0, 7, 1.6); world.add(l); lampLights.push(l); }
// the point the lamps are chosen around; main.ts keeps it at the camera target
export const lightAt = new THREE.Vector3();
// how high above its cell's floor a standing lamp gives its light: just under its top
function lampTop(t: string, s: number) { const g = GEO[t]; if (!g.boundingBox) g.computeBoundingBox(); return (g.boundingBox!.max.y + .5) * s - .15; }
export function updateLife() {
  flowerCells = []; const lamps: number[][] = [];   // x, y, z and how far above the cell the light sits
  voxels.forEach((v, k) => { if (isFlower(v.t)) flowerCells.push(unK(k)); else if (TYPES[v.t].glow && v.of == null) { const c = unK(k); lamps.push([c[0] + (v.o ? v.o[0] : 0), c[1], c[2] + (v.o ? v.o[1] : 0), TYPES[v.t].hang ? .3 : lampTop(v.t, v.s || 1)]); } });
  // only four lights are lit: those nearest the middle of the view
  const cx = lightAt.x + N / 2, cz = lightAt.z + N / 2, far = (c: number[]) => (c[0] - cx) ** 2 + (c[2] - cz) ** 2;
  lamps.sort((a, b) => far(a) - far(b));
  const want = Math.min(9, Math.floor(flowerCells.length / 2));
  while (flies.length < want) { const f = makeFly(flies.length); newTarget(f); flies.push(f); }
  while (flies.length > want) { world.remove(flies.pop()!); }
  lampLights.forEach((l, i) => { const c = lamps[i]; if (c && state.night) { l.position.set(c[0] + .5, c[1] + c[3], c[2] + .5); l.intensity = 14; } else l.intensity = 0; });
}
export function applyNight() {
  document.body.classList.toggle('night', state.night);
  const L = state.night ? NIGHT : DAY;
  hemi.intensity = L.hemi; hemi.color.set(L.sky); hemi.groundColor.set(L.ground);
  sun.intensity = L.sunI; sun.color.set(L.sun);
  fog.color.set(L.fog); renderer.toneMappingExposure = L.exposure;
  glowMat.emissiveIntensity = state.night ? .9 : 0;
  cloudMat.emissiveIntensity = state.night ? 0 : .55;
  // windows glow warm at night
  glassMat.emissiveIntensity = state.night ? .85 : 0; glassMat.opacity = state.night ? .75 : .4;
  updateLife();
}

// clouds drifting and butterflies flying; skipped when the user prefers reduced motion
function animals(now: number) {
  for (const key in MESH) {
    const t = key.split(/[#@]/)[0], m = MESH[key]; if (!TYPES[t].alive || !m.count) continue;
    const keys: number[] = m.userData.keys;
    for (let i = 0; i < m.count; i++) {
      const k = keys[i], c = unK(k), v = voxels.get(k); if (!v || view.hidden.has(k) || pops.has(k)) continue;
      const ph = (k * 37) % 100;
      // a slow look around, and now and then a small hop
      const hop = Math.pow(Math.max(0, Math.sin(now * .0021 + ph)), 14) * .14;
      const z = view.sizing && view.sizing.k === k ? view.sizing.s : v.s || 1;
      const q = place(k, c, v); dummy.position.set(q.x, q.y + .5 * z + hop * z, q.z);
      dummy.rotation.set(0, (v.r || 0) * Math.PI / 4 + Math.sin(now * .0009 + ph) * .3, 0); dummy.scale.setScalar(z); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }
}
export function animate(dt: number, now: number) {
  animals(now);
  clouds.forEach(c => { c.position.x += dt * .6; if (c.position.x > 80) c.position.x = -80; });
  flies.forEach(f => {
    const u = f.userData, to = u.target.clone().sub(f.position), d = to.length();
    if (d < .25) newTarget(f); else { to.multiplyScalar(Math.min(1, dt * 1.3 / d)); f.position.add(to); f.rotation.y = Math.atan2(-to.z, to.x); }
    f.position.y += Math.sin(now * .004 + u.phase) * .004;
    const w = Math.sin(now * .02 + u.phase) * .9; u.a.rotation.z = w; u.c.rotation.z = -w;
  });
}

export function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = view.fp ? 74 : w < h ? 52 : 42; camera.updateProjectionMatrix();
}

const roomGhost = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .35, depthWrite: false }));
roomGhost.visible = false; world.add(roomGhost);
export function setRoomPreview(r: { x0: number; z0: number; x1: number; z1: number; h: number } | null) {
  roomGhost.visible = !!r; if (!r) return;
  const w = r.x1 - r.x0 + 1, d = r.z1 - r.z0 + 1;
  roomGhost.scale.set(w + .04, r.h, d + .04);
  roomGhost.position.set(r.x0 + w / 2, r.h / 2, r.z0 + d / 2);
  // too small to be a room: show it in red
  roomGhost.material.color.set(w < 2 || d < 2 ? 0xff4d6d : 0xffffff);
}

/* ---------- glass panes and door leaves ---------- */
const XGEO: Record<string, THREE.BufferGeometry> = {};
const xgeo = (key: string, make: () => THREE.BufferGeometry) => XGEO[key] || (XGEO[key] = make());
// the extra parts of a type, so the palette thumbnails can show them too
export function extras(t: string) {
  const T = TYPES[t], out: { geo: THREE.BufferGeometry; mat: THREE.Material }[] = [];
  if (T.glass) out.push({ geo: xgeo(t + '#g', T.glass), mat: glassMat });
  T.leaves?.forEach((l, i) => out.push({ geo: xgeo(t + '#l' + i, l.geo), mat: l.glass ? glassMat : baseMat }));
  return out;
}
interface Door { t: string; k: number; idx: number; open: number; shown: number; x: number; y: number; z: number; r: number; cx: number; cz: number }
let doors: Door[] = [];
export function rebuild(t: string) {
  rebuildBase(t);
  const T = TYPES[t]; if (!T.glass && !T.leaves) return;
  const all = byType(t);
  if (T.glass) fill(t + '#g', xgeo(t + '#g', T.glass), t, all, false, glassMat);
  if (!T.leaves) return;
  T.leaves.forEach((l, i) => fill(t + '#l' + i, xgeo(t + '#l' + i, l.geo), t, all, false, l.glass ? glassMat : baseMat));
  // the leaves were just redrawn closed; remember how far each door was open so it swings back
  const was = new Map(doors.filter(d => d.t === t).map(d => [d.k, d.open]));
  doors = doors.filter(d => d.t !== t).concat(all.map((k, idx) => {
    const c = unK(k), v = voxels.get(k)!, cells = cellsOf(c[0], c[1], c[2], t, v.r);
    let cx = 0, cz = 0; cells.forEach(p => { cx += p[0] + .5; cz += p[2] + .5; });
    return { t, k, idx, open: was.get(k) || 0, shown: 0, x: c[0], y: c[1], z: c[2], r: v.r, cx: cx / cells.length, cz: cz / cells.length };
  }));
}
const mA = new THREE.Matrix4(), mB = new THREE.Matrix4();
// doors open while the girl is close, and close behind her
export function updateDoors(dt: number, hx: number, hy: number, hz: number) {
  for (const d of doors) {
    const near = Math.abs(hy - d.y) < 1.6 && Math.hypot(hx - d.cx, hz - d.cz) < 1.7;
    d.open += ((near ? 1 : 0) - d.open) * Math.min(1, dt * 7);
    if (Math.abs(d.open - d.shown) < .002) continue;
    d.shown = d.open;
    TYPES[d.t].leaves!.forEach((l, i) => {
      const m = MESH[d.t + '#l' + i]; if (!m) return;
      mA.makeRotationY(d.r * Math.PI / 4).setPosition(d.x + .5, d.y + .5, d.z + .5);
      if (l.top != null) {
        const top = -.5 + l.top;
        mA.multiply(mB.makeTranslation(0, top, 0)).multiply(mB.makeScale(1, 1 - d.open * .92, 1)).multiply(mB.makeTranslation(0, -top, 0));
      } else if (l.hinge) {
        mA.multiply(mB.makeTranslation(l.hinge[0], 0, l.hinge[1])).multiply(mB.makeRotationY((l.dir || 1) * d.open * 1.45)).multiply(mB.makeTranslation(-l.hinge[0], 0, -l.hinge[1]));
      }
      m.setMatrixAt(d.idx, mA); m.instanceMatrix.needsUpdate = true;
    });
  }
}

/* ---------- faint boxes in place of walls faded for the view inside ---------- */
const GHOSTS = 600;
const wallGhost = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .16, depthWrite: false }), GHOSTS);
wallGhost.count = 0; wallGhost.frustumCulled = false; world.add(wallGhost);
export function setGhostCells(keys: number[]) {
  const n = Math.min(GHOSTS, keys.length);
  for (let i = 0; i < n; i++) { const c = unK(keys[i]); dummy.position.set(c[0] + .5, c[1] + .5, c[2] + .5); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); wallGhost.setMatrixAt(i, dummy.matrix); }
  wallGhost.count = n; wallGhost.instanceMatrix.needsUpdate = true;
}

/* ---------- a friend's island, drawn from its saved copy ----------
   Everything is merged into a few meshes that are built once per copy: nothing on it moves or opens.
   entries are save entries [x, y, z, type, turn, colour?, offset x?, offset z?, size?]; floors are [x, y, z, type]. */
type SavedEntry = [number, number, number, string, number, (number | null)?, number?, number?, number?];
export function staticIsland(entries: SavedEntry[], floors: [number, number, number, string][]): THREE.Group {
  const out = new THREE.Group();
  const groups = new Map<THREE.Material, THREE.BufferGeometry[]>();
  // shade: the cell of a cube, whose corners darken where it meets other cubes
  const add = (mat: THREE.Material, g: THREE.BufferGeometry, m: THREE.Matrix4, color: THREE.Color | null, j: number, shade?: number[]) => {
    const q = g.clone(); q.applyMatrix4(m);
    const c = q.attributes.color as THREE.BufferAttribute, P = q.attributes.position, Nr = q.attributes.normal;
    if (c) for (let i = 0; i < c.count; i++) {
      const s = shade ? aoShade(solidAt, shade[0], shade[1], shade[2], [Nr.getX(i), Nr.getY(i), Nr.getZ(i)],
        [P.getX(i) - shade[0] - .5, P.getY(i) - shade[1] - .5, P.getZ(i) - shade[2] - .5]) * j : j;
      c.setXYZ(i, c.getX(i) * (color ? color.r : 1) * s, c.getY(i) * (color ? color.g : 1) * s, c.getZ(i) * (color ? color.b : 1) * s);
    }
    const l = groups.get(mat); if (l) l.push(q); else groups.set(mat, [q]);
  };
  // fences join their neighbours, as in the garden itself
  const at = new Map<string, string>(); entries.forEach(e => { if (TYPES[e[3]]) at.set(e[0] + ',' + e[1] + ',' + e[2], e[3]); });
  const solidAt = (x: number, y: number, z: number) => { if (y < 0) return true; const t = at.get(x + ',' + y + ',' + z); return !!t && isBlock(t); };
  const joins = (x: number, y: number, z: number) => { const t = at.get(x + ',' + y + ',' + z); return !!t && (t === 'fence' || t === 'gate' || isBlock(t)); };
  const m = new THREE.Matrix4(), col = new THREE.Color();
  for (const e of entries) {
    const [x, y, z, t, r] = e, T = TYPES[t]; if (!T || !GEO[t]) continue;
    const c = e[5] ?? null, o: [number, number] | undefined = e[6] || e[7] ? [e[6] || 0, e[7] || 0] : undefined, s = e[8] || 1;
    const j = isBlock(t) ? .95 + ((x * 7 + y * 13 + z * 29) % 10) / 100 : 1;
    let geo = GEO[t], fixed = false;
    if (t === 'fence') {
      const mask = (joins(x + 1, y, z) ? 1 : 0) | (joins(x - 1, y, z) ? 2 : 0) | (joins(x, y, z + 1) ? 4 : 0) | (joins(x, y, z - 1) ? 8 : 0);
      const k = mask || ((r || 0) & 2 ? 12 : 3); geo = FENCE[k] || (FENCE[k] = fenceGeo(k)); fixed = true;
    }
    const a = fixed ? 0 : (r || 0) * Math.PI / 4;
    sized({ x: x + .5 + (o ? o[0] : 0), y, z: z + .5 + (o ? o[1] : 0) }, t, s, a);
    dummy.rotation.set(0, a, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); m.copy(dummy.matrix);
    const mat = T.glow ? glowMat : baseMat, shade = T.cat === 'cube' && !T.glow ? [x, y, z] : undefined;
    if (c != null && !fixed) {
      const sp = SPLIT[t] || (SPLIT[t] = splitPaint(t));
      add(mat, sp.paint, m, col.setHex(c), j, shade);
      if (sp.keep) add(mat, sp.keep, m, null, 1, shade);
    } else add(mat, geo, m, fixed && c != null ? col.setHex(c) : null, j, shade);
    if (T.glass) add(glassMat, xgeo(t + '#g', T.glass), m, null, 1);
    T.leaves?.forEach((l, i) => add(l.glass ? glassMat : baseMat, xgeo(t + '#l' + i, l.geo), m, null, 1));
  }
  for (const f of floors) {
    if (!TYPES[f[3]]) continue;
    dummy.position.set(f[0] + .5, f[1] + .5, f[2] + .5); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix();
    add(baseMat, GEO[f[3]], dummy.matrix, null, 1);
  }
  groups.forEach((list, mat) => {
    // merge in batches, so no single mesh grows too large for a phone
    for (let i = 0; i < list.length; i += 1500) {
      const mesh = new THREE.Mesh(M(list.slice(i, i + 1500)), mat);
      mesh.castShadow = mat !== glassMat; mesh.receiveShadow = true; out.add(mesh);
    }
  });
  return out;
}

/* ---------- quality that adapts to the device ---------- */
// Called when frames are running slow. First step: fewer pixels. Second step: no shadows. Returns false when nothing is left to give up.
let qualityStep = 0;
export function lowerQuality(): boolean {
  if (qualityStep === 0) { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25)); resize(); }
  else if (qualityStep === 1) {
    renderer.shadowMap.enabled = false; sun.castShadow = false;
    scene.traverse(o => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) m.needsUpdate = true; });
  } else return false;
  qualityStep++;
  return true;
}
