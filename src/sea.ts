import * as THREE from 'three';
import { b, M } from './types';
import { N } from './world';
import { world, baseMat, reduceMotion } from './render';

/* ---------- the islands in their sea ----------
   Each garden is the middle of an island. Around it lies a sandy beach that slopes into shallow water,
   then the open sea. A wooden pier runs out from the front of the island, and a boat waits beside it.
   All positions here are in this child's garden cells, like the voxels: her garden covers 0..N on x and z.
   Friends' islands sit at other offsets in the same sea (see islands.ts). */

export const WATER = -.45;                 // the height of the calm sea
const BEACH_OUT = 9;                       // how far the sand reaches out under the water
const DRY = 3.1;                           // how far out the sand is dry enough to walk on
export const PIER = { x0: N / 2 - 1, x1: N / 2 + 1, z0: N, z1: N + 11 };
export const DOCK = { x: N / 2 + 2.4, z: N + 8.6, a: 0 };   // where the boat is moored, its bow out to sea
export const STEP = { x: N / 2 + .45, z: N + 8.6 };          // the spot on the pier beside the boat
// the other side of the pier, where a visiting friend moors her boat and steps ashore
export const GUEST = { x: N / 2 - 2.4, z: N + 8.6, a: 0 };
export const GUEST_STEP = { x: N / 2 - .45, z: N + 8.6 };

// the islands in the sea, by where their garden starts; this child's own island is always at 0, 0
export let isles: { x: number; z: number }[] = [{ x: 0, z: 0 }];
// how far apart the islands lie, the widest way: 0 for an island alone
export const isleSpan = () => { let a = 0; for (const p of isles) for (const q of isles) a = Math.max(a, Math.abs(p.x - q.x), Math.abs(p.z - q.z)); return a; };

// how far a spot is from the edge of a garden (0 inside it)
export const shoreDist = (x: number, z: number) => Math.hypot(Math.max(-x, 0, x - N), Math.max(-z, 0, z - N));
// the height of the sand at that distance: a gentle dry beach, then a steeper slope under the water
const sandH = (d: number) => d <= 0 ? 0 : d <= 3 ? -.06 - .1 * d : -.36 - .25 * (d - 3);
export const onPier = (x: number, z: number) => x >= PIER.x0 && x <= PIER.x1 && z >= PIER.z0 && z <= PIER.z1;
// where she can walk outside her garden: the dry sand and the pier of her own island
export const onLand = (x: number, z: number) => shoreDist(x, z) <= DRY || onPier(x, z);
// the height of the ground under her feet outside the garden
export const groundAt = (x: number, z: number) => onPier(x, z) ? 0 : sandH(shoreDist(x, z));

/* ---------- waves: the same small swell in the water shader and for the boat ---------- */
let T = 0;
const SWELL = 'float swell(vec2 p, float t) { return .07 * sin(.35 * p.x + 1.1 * t) + .05 * sin(.27 * p.y - .8 * t + 1.3) + .03 * sin(.6 * (p.x + p.y) + 1.7 * t); }';
export function wave(x: number, z: number) {
  const lx = x - N / 2, lz = z - N / 2;
  return .07 * Math.sin(.35 * lx + 1.1 * T) + .05 * Math.sin(.27 * lz - .8 * T + 1.3) + .03 * Math.sin(.6 * (lx + lz) + 1.7 * T);
}

const box = (w: number, h: number, d: number, c: number, x: number, y0: number, z: number) => b(w, h, d, c, x, y0 + .5, z);

/* ---------- water: gentle waves, turquoise over the sand, deep blue further out, foam along each shore ----------
   The patch of waves follows the view, so a sea with several islands costs no more than one. */
const SIZE = 240, SEG = 100, CELL = SIZE / SEG;
const DEEP = [.015, .17, .5];   // the open sea, in linear colour; the flat far sea uses it too, so no seam shows
const uTime = { value: 0 }, uOrigin = { value: new THREE.Vector2() };
const uIsl = { value: [0, 1, 2, 3].map(() => new THREE.Vector2(9999, 9999)) }, uCount = { value: 1 };
const water = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG).rotateX(-Math.PI / 2),
  new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, flatShading: true, shininess: 70, specular: 0x9fdcff }));
(water.material as THREE.MeshPhongMaterial).onBeforeCompile = sh => {
  Object.assign(sh.uniforms, { uTime, uOrigin, uIsl, uCount });
  sh.vertexShader = 'uniform float uTime;\nuniform vec2 uOrigin;\nuniform vec2 uIsl[4];\nuniform int uCount;\nvarying float vD;\nvarying vec2 vGp;\n' + SWELL + '\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    vec2 gp = transformed.xz + uOrigin;            // garden cells
    vGp = gp;
    // the swell fades out towards the edge of the patch, where it meets the flat far sea
    transformed.y += swell(gp - vec2(${N / 2}.0), uTime) * (1.0 - smoothstep(${SIZE / 2 - 30}.0, ${SIZE / 2 - 6}.0, max(abs(transformed.x), abs(transformed.z))));
    vD = 999.0;
    for (int i = 0; i < 4; i++) {
      if (i >= uCount) break;
      vec2 q = gp - uIsl[i];
      vD = min(vD, length(max(max(-q, vec2(0.0)), q - vec2(${N}.0))));
    }`);
  sh.fragmentShader = 'uniform float uTime;\nvarying float vD;\nvarying vec2 vGp;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    // three bands of colour: bright turquoise over the sand, a clear blue-green, then the deep blue of the open sea
    float shallow = 1.0 - smoothstep(3.0, 9.0, vD), mid = 1.0 - smoothstep(6.0, 18.0, vD);
    diffuseColor.rgb = mix(mix(vec3(${DEEP}), vec3(.012, .36, .62), mid), vec3(.04, .78, .72), shallow);
    // light dancing on the sand under shallow water: a net of thin bright lines that drifts slowly
    vec2 cp = vGp * 1.1;
    float c1 = sin(cp.x * 1.3 + uTime * .9 + 1.5 * sin(cp.y * .9 + uTime * .6));
    float c2 = sin(cp.y * 1.2 - uTime * .7 + 1.5 * sin(cp.x * .8 - uTime * .5));
    float caustic = (1.0 - smoothstep(0.0, .3, abs(c1 + c2))) * shallow * .35;
    diffuseColor.rgb += vec3(.55, .95, .9) * caustic;
    // foam along the shore with a ragged edge, and a thin wave line that rolls in towards it and fades
    float edge = 3.45 + .18 * sin(uTime * 1.3) + .14 * sin(vGp.x * 1.7 + uTime) * sin(vGp.y * 1.3 - uTime * .8);
    float foam = (1.0 - smoothstep(0.0, .4, abs(vD - edge))) * .85;
    float roll = fract(uTime * .1);
    foam = max(foam, (1.0 - smoothstep(0.0, .16, abs(vD - (edge + 2.6 - roll * 2.4)))) * roll * (1.0 - roll) * 2.4);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), foam);
    diffuseColor.a = max(mix(.94, .62, shallow), foam);`);
};
water.renderOrder = 1; world.add(water);
// the open sea beyond the patch of waves, flat out to the horizon, and the sea floor seen dimly through it
const far = new THREE.Mesh(new THREE.RingGeometry(SIZE / 2 - 8, 1000, 64, 1), new THREE.MeshLambertMaterial({ color: new THREE.Color().setRGB(DEEP[0], DEEP[1], DEEP[2]) }));
far.rotation.x = -Math.PI / 2; world.add(far);
const bed = new THREE.Mesh(new THREE.PlaneGeometry(SIZE + 40, SIZE + 40), new THREE.MeshLambertMaterial({ color: 0x1d5f96 }));
bed.rotation.x = -Math.PI / 2; world.add(bed);

/* ---------- one island's beach, pier, flag and moored boat ---------- */
const WOOD = 0xb98250, WOOD2 = 0xa8743f, DARKWOOD = 0x7a5232;
let sandGeo: THREE.BufferGeometry | null = null, pierGeo: THREE.BufferGeometry | null = null;
function makeSand() {
  const S = N + 2 * BEACH_OUT, g = new THREE.PlaneGeometry(S, S, S, S);
  g.rotateX(-Math.PI / 2); g.translate(N / 2, 0, N / 2);
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), d = shoreDist(x, z);
    p.setY(i, d <= 0 ? -.07 : sandH(d));
    const j = ((Math.round(x) * 7 + Math.round(z) * 13) % 5) * .012;
    c.set(d < 2.2 ? 0xf3e1a9 : d < 3.4 ? 0xdcc187 : 0xe8d49d).offsetHSL(0, 0, j - .024);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  g.userData.shared = true; return g;
}
function makePier() {
  const parts: THREE.BufferGeometry[] = [], cx = N / 2;
  for (let z = PIER.z0 + .25, i = 0; z < PIER.z1; z += .5, i++) parts.push(box(2.1, .12, .44, i % 2 ? WOOD : WOOD2, cx, -.12, z));
  parts.push(box(.16, .16, PIER.z1 - PIER.z0, DARKWOOD, cx - .85, -.28, (PIER.z0 + PIER.z1) / 2), box(.16, .16, PIER.z1 - PIER.z0, DARKWOOD, cx + .85, -.28, (PIER.z0 + PIER.z1) / 2));
  for (let z = PIER.z0 + 2; z <= PIER.z1; z += 2.5) parts.push(box(.24, 3.25, .24, DARKWOOD, cx - 1.02, -3, z), box(.24, 3.25, .24, DARKWOOD, cx + 1.02, -3, z));
  // posts at the far end to tie the boats to
  parts.push(box(.3, .4, .3, DARKWOOD, cx + .82, 0, PIER.z1 - .35), box(.3, .4, .3, DARKWOOD, cx - .82, 0, PIER.z1 - .35));
  // the flagpole stands on the sand beside the start of the pier
  const fy = groundAt(cx - 1.6, N + 1.2);
  parts.push(box(.12, 4.2, .12, 0xf4f1ea, cx - 1.6, fy, N + 1.2), box(.26, .1, .26, 0xffc22e, cx - 1.6, fy + 4.2, N + 1.2));
  const g = M(parts); g.userData.shared = true; return g;
}
const FLAG_AT = { x: N / 2 - 1.6, z: N + 1.2 };
const FLAG_UP = groundAt(FLAG_AT.x, FLAG_AT.z) + 3.25, FLAG_DOWN = groundAt(FLAG_AT.x, FLAG_AT.z) + .9;
const flagGeo = (color: number) => M([box(1.3, .8, .05, color, .65, 0, 0), box(.36, .36, .07, 0xffffff, .65, .22, 0)]);

let signGeo: THREE.BufferGeometry | null = null;
function makeSign() {
  const x = N / 2 - 1.02, z = GUEST.z;
  const g = M([box(.14, 1.25, .14, 0xf4f1ea, x, 0, z), box(.08, .55, .9, 0xe2475f, x - .02, .9, z), box(.1, .12, .62, 0xffffff, x - .03, 1.11, z)]);
  g.userData.shared = true; return g;
}
export interface Scenery { group: THREE.Group; flag: THREE.Mesh; boat: THREE.Mesh; sign: THREE.Mesh; color: number }
// everything around a garden except the garden itself; added to the given group, which sits where the garden starts
export function islandScenery(group: THREE.Group, color: number): Scenery {
  const sand = new THREE.Mesh(sandGeo || (sandGeo = makeSand()), new THREE.MeshLambertMaterial({ vertexColors: true }));
  sand.receiveShadow = true;
  const pier = new THREE.Mesh(pierGeo || (pierGeo = makePier()), baseMat); pier.castShadow = pier.receiveShadow = true;
  const flag = new THREE.Mesh(flagGeo(color), baseMat); flag.castShadow = true; flag.position.set(FLAG_AT.x, FLAG_UP, FLAG_AT.z);
  const boat = keepDry(new THREE.Mesh(boatGeo(color), baseMat)); boat.castShadow = true;
  boat.position.set(DOCK.x, WATER + .05, DOCK.z); boat.rotation.y = DOCK.a;
  // "not receiving visitors now": a red board on a post at the guest berth
  const sign = new THREE.Mesh(signGeo || (signGeo = makeSign()), baseMat); sign.visible = false; sign.castShadow = true;
  group.add(sand, pier, flag, boat, sign);
  return { group, flag, boat, sign, color };
}
// a new colour for an island's flag and sail
export function paintIsland(s: Scenery, color: number) {
  if (s.color === color) return;
  s.color = color;
  s.flag.geometry.dispose(); s.flag.geometry = flagGeo(color);
  s.boat.geometry.dispose(); s.boat.geometry = boatGeo(color);
}
// the flag is up while the island's owner is here, and down while she is away
export const raiseFlag = (s: Scenery, up: boolean) => { s.flag.userData.up = up; };
const sceneries: Scenery[] = [];
export function waveFlags(list: Scenery[]) { sceneries.length = 0; sceneries.push(...list); }

/* ---------- a little sailing boat, facing +z, its sail in the island's colour ----------
   A rounded hull that rises to a pointed bow, a curved sail with a white band, and a life ring on the stern.
   Its size is the same as the old boxy boat: the girl stands on the floor at y -.06, just ahead of the mast. */
const HULL = 0x5e3b20, TRIM = 0xffffff, INSIDE = 0xa86f3e, BOARD = 0x8f5a31, BOARD2 = 0x7c4c29;
// a smooth sheet through a grid of points, rows by columns, coloured per row; flip turns it to face the other way
function sheet(pts: number[][][], color: (row: number) => number, flip = false): THREE.BufferGeometry {
  const C = pts[0].length, pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color();
  pts.forEach((row, i) => { c.setHex(color(i)); row.forEach(p => { pos.push(p[0], p[1], p[2]); col.push(c.r, c.g, c.b); }); });
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < C - 1; j++) {
    const a = i * C + j, b = a + 1, d = a + C, e = d + 1;
    if (flip) idx.push(a, b, d, b, e, d); else idx.push(a, d, b, b, d, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g.toNonIndexed();
}
// a ready three.js shape in one colour, or coloured face by face from the middle of each face
function tinted(geo: THREE.BufferGeometry, color: number | ((x: number, y: number, z: number) => number)) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i += 3) {
    c.setHex(typeof color === 'number' ? color : color((p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3));
    for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (i + k) * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
// the hull along its length, t from the stern (0) to the bow (1): half its width, the height of its rim, the depth of its keel
const Z0 = -1.42, Z1 = 2.15, zAt = (t: number) => Z0 + (Z1 - Z0) * t;
const hullW = (t: number) => t < .35 ? .6 + .12 * Math.sin(t / .35 * Math.PI / 2) : .72 * (1 - ((t - .35) / .65) ** 2);
const hullTop = (t: number) => .3 + .22 * t ** 3;
const hullBot = (t: number) => -.32 + .2 * t ** 2.5;
// a cross-section is a rounded U: a from 0 (rim on +x) through the keel (a = pi/2) to the rim on -x; k shrinks it for the inside
function hullPt(t: number, a: number, k: number, lift: number) {
  const c = Math.cos(a), s = Math.abs(Math.sin(a)), top = hullTop(t), bot = hullBot(t) + lift;
  return [Math.sign(c) * Math.abs(c) ** .6 * hullW(t) * k, top - (top - bot) * s ** .8, zAt(t)];
}
// half the width of the inside at height y, a fraction t along the hull
function insideW(t: number, y: number) {
  const top = hullTop(t), bot = hullBot(t) + .07, r = Math.min(1, Math.max(0, (top - y) / (top - bot)));
  return Math.sqrt(1 - r ** 2.5) ** .6 * hullW(t) * .86;
}
export function boatGeo(sail: number) {
  const p: THREE.BufferGeometry[] = [], S = 18, A = 14;
  const ts = Array.from({ length: S + 1 }, (_, i) => i / S), as = Array.from({ length: A + 1 }, (_, j) => Math.PI * j / A);
  // the hull, outside and in; a white band runs just under the rim
  p.push(sheet(ts.map(t => as.map(a => hullPt(t, a, 1, 0))), () => HULL));
  p.push(sheet(ts.map(t => [.06, .16].map(a => hullPt(t, a, 1, 0))), () => TRIM));
  p.push(sheet(ts.map(t => [Math.PI - .16, Math.PI - .06].map(a => hullPt(t, a, 1, 0))), () => TRIM));
  p.push(sheet(ts.map(t => as.map(a => hullPt(t, a, .86, .07))), () => INSIDE, true));
  // the rim: a rounded white lip joining outside and inside on each side
  for (const side of [1, -1]) p.push(sheet(ts.map(t => {
    const o = hullPt(t, 0, 1, 0), n = hullPt(t, 0, .86, .07);
    return [[o[0] * side, o[1], o[2]], [(o[0] + n[0]) / 2 * side, o[1] + .035, o[2]], [n[0] * side, n[1], n[2]]];
  }), () => TRIM, side > 0));
  // the stern: a flat wall filling the U, painted outside and brown wood inside
  const ring = as.map(a => hullPt(0, a, 1, 0)), mid = [0, hullTop(0), Z0];
  p.push(sheet([ring, ring.map(() => mid)], () => HULL, true));
  p.push(sheet([ring.map(q => [q[0], q[1], q[2] + .02]), ring.map(() => [0, mid[1], Z0 + .02])], () => INSIDE));
  // floorboards just inside the hull, then the seat at the stern
  const fl = Array.from({ length: 13 }, (_, i) => .03 + i * (.85 / 12));
  p.push(sheet(fl.map(t => { const w = insideW(t, -.06) - .01; return [[-w, -.06, zAt(t)], [0, -.06, zAt(t)], [w, -.06, zAt(t)]]; }), i => i % 2 ? BOARD : BOARD2, true));
  const sw = insideW((-1.05 - Z0) / (Z1 - Z0), .06) - .02;
  p.push(box(sw * 2, .08, .4, WOOD, 0, -.02, -1.05));
  // the mast with a yellow knob, and the boom; the whole rig stands RIG further back
  const r0 = p.length, RIG = -.3;
  p.push(tinted(new THREE.CylinderGeometry(.05, .06, 3.1, 8).translate(0, 1.45, .45), WOOD));
  p.push(tinted(new THREE.SphereGeometry(.08, 8, 6).translate(0, 3.02, .45), 0xffc22e));
  p.push(tinted(new THREE.CylinderGeometry(.035, .035, 1.8, 6).rotateX(Math.PI / 2).translate(0, .45, -.45), WOOD));
  // the sail: a gentle curve filled by the wind, with a white band low across it, seen from both sides
  const ss = [0, .14, .14, .22, .22, .36, .5, .64, .78, .9, 1], us = Array.from({ length: 9 }, (_, j) => j / 8);
  const sailPts = ss.map(s => us.map(u => { const ch = 1.62 * (1 - s) + .02; return [.16 * Math.sin(Math.PI * u) * Math.sqrt(1 - s), .52 + 2.38 * s, .4 - ch * u]; }));
  const band = (i: number) => i === 2 || i === 3 ? TRIM : sail;
  p.push(sheet(sailPts, band), sheet(sailPts, band, true));
  // a pennant at the top of the mast
  p.push(sheet([[[0, 2.96, .4], [0, 2.82, .4]], [[0, 2.9, .05], [0, 2.9, .05]]], () => 0xffc22e), sheet([[[0, 2.96, .4], [0, 2.82, .4]], [[0, 2.9, .05], [0, 2.9, .05]]], () => 0xffc22e, true));
  p.slice(r0).forEach(g => g.translate(0, 0, RIG));
  // a red and white life ring on the stern
  p.push(tinted(new THREE.TorusGeometry(.15, .045, 6, 16).translate(0, .06, Z0 - .05), (x, y) => (Math.atan2(y - .06, x) + Math.PI) / (Math.PI / 2) % 2 < 1 ? 0xe8453c : TRIM));
  return M(p);
}
// the boat's floor sits only just above the calm sea, so a wave would be drawn over it inside the hull.
// An unseen lid across the top of the hull, drawn after the boat and before the sea, keeps the sea out of the boat
const lidGeo = sheet(Array.from({ length: 19 }, (_, i) => i / 18).map(t => [-1, 1].map(s => [s * hullW(t) * .86, hullTop(t), zAt(t)])), () => 0);
lidGeo.userData.shared = true;
const lidMat = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
export function keepDry(hull: THREE.Mesh) {
  const lid = new THREE.Mesh(lidGeo, lidMat); lid.renderOrder = .5;   // after the boat and the girl in it (0), before the sea (1)
  hull.add(lid); return hull;
}

/* ---------- this child's own island ---------- */
const ownGroup = new THREE.Group(); world.add(ownGroup);
export const own = islandScenery(ownGroup, 0xff6fa5);
own.flag.userData.up = true;
// berth: where the boat ties up when she steps off: her own pier, or the guest side of a friend's while she visits
export const boat = { x: DOCK.x, z: DOCK.z, a: DOCK.a, v: 0, y: WATER, docking: false, mesh: own.boat, berth: DOCK as { x: number; z: number; a: number } };
// while she visits, the island on screen is her friend's: its owner's boat waits at her own side of the pier
export const hostBoat = keepDry(new THREE.Mesh(boatGeo(0xff6fa5), baseMat));
hostBoat.castShadow = true; hostBoat.visible = false; hostBoat.position.set(DOCK.x, WATER + .05, DOCK.z); ownGroup.add(hostBoat);

// where the islands are, as offsets of their gardens from this child's garden (her own first)
export function setIsles(list: { x: number; z: number }[]) {
  isles = list.length ? list : [{ x: 0, z: 0 }];
  uCount.value = Math.min(4, isles.length);
  isles.slice(0, 4).forEach((o, i) => uIsl.value[i].set(o.x, o.z));
}

/* ---------- sailing ---------- */
const MAX = 5.2, TURN = 1.7;
const wrap = (a: number) => ((a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
// open water: deep enough near every island, clear of every pier, and not too far from them all
// The sea is one open rectangle around all the islands, with room to sail round the outside of each.
// (Circles around each island left a gap between two islands placed diagonally: a wall no one could see.)
const SEA_MARGIN = 40;
function waterOK(x: number, z: number) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const o of isles) {
    const lx = x - o.x, lz = z - o.z;
    if (shoreDist(lx, lz) < 5.3) return false;
    if (lx >= PIER.x0 - .9 && lx <= PIER.x1 + .9 && lz >= PIER.z0 && lz <= PIER.z1 + .9) return false;
    x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x + N); z0 = Math.min(z0, o.z); z1 = Math.max(z1, o.z + N);
  }
  return x >= x0 - SEA_MARGIN && x <= x1 + SEA_MARGIN && z >= z0 - SEA_MARGIN && z <= z1 + SEA_MARGIN;
}
// the boat fits here when its middle, bow and stern are all in open water
const boatFree = (x: number, z: number, a: number) => waterOK(x, z) && waterOK(x + Math.sin(a) * 1.7, z + Math.cos(a) * 1.7) && waterOK(x - Math.sin(a) * 1.4, z - Math.cos(a) * 1.4);

// steer towards a point (or let the boat glide to a stop); returns false when it bumped the shore
/* ---------- finding the way ----------
   A tap on an island means "take me to its pier": her own berth on the island here, the guest side
   of a friend's. And when an island (or a pier) stands between the boat and where it is going, the boat
   heads for the nearest corner around it first, as a child steering would. */
function segHits(ax: number, az: number, bx: number, bz: number, x0: number, z0: number, x1: number, z1: number) {
  let t0 = 0, t1 = 1; const dx = bx - ax, dz = bz - az;
  for (const [p, q] of [[-dx, ax - x0], [dx, x1 - ax], [-dz, az - z0], [dz, z1 - az]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return true;
}
// what stands in the sea: each island with its beach (drawn a little inside where the boat may go, so a
// boat beside it is not counted as "in" it), and each pier; with the corners to sail round them by
function obstacles() {
  const out: { r: number[]; cs: number[][] }[] = [];
  for (const o of isles) {
    out.push({ r: [o.x - 5, o.z - 5, o.x + N + 5, o.z + N + 5], cs: [[o.x - 10, o.z - 10], [o.x + N + 10, o.z - 10], [o.x - 10, o.z + N + 16], [o.x + N + 10, o.z + N + 16]] });
    out.push({ r: [o.x + PIER.x0 - .9, o.z + PIER.z0, o.x + PIER.x1 + .9, o.z + PIER.z1 + .9], cs: [[o.x + PIER.x0 - 3.5, o.z + PIER.z1 + 4], [o.x + PIER.x1 + 3.5, o.z + PIER.z1 + 4]] });
  }
  return out;
}
// returns where to head now, and whether that is the goal itself (only there does the boat slow down)
function route(tx: number, tz: number, depth = 0): [number, number, boolean] {
  if (depth === 0) for (let i = 0; i < isles.length; i++) {
    const o = isles[i], lx = tx - o.x, lz = tz - o.z;
    if (shoreDist(lx, lz) < 6 || (lx > PIER.x0 - 2 && lx < PIER.x1 + 2 && lz > PIER.z0 && lz < PIER.z1 + 2)) {
      const B = i === 0 ? boat.berth : GUEST; tx = o.x + B.x; tz = o.z + B.z; break;
    }
  }
  if (depth > 4) return [tx, tz, depth === 0];
  for (const ob of obstacles()) {
    const [x0, z0, x1, z1] = ob.r;
    if (!segHits(boat.x, boat.z, tx, tz, x0, z0, x1, z1)) continue;
    // round it by a corner the boat is not already at, preferring one from which the goal can be seen,
    // and taking the shortest way; then find the way to that corner the same way
    // (never the goal itself: when the goal is already a corner, the way to it goes round by another one)
    const cs = ob.cs.filter(c => Math.hypot(c[0] - boat.x, c[1] - boat.z) > 2.5 && Math.hypot(c[0] - tx, c[1] - tz) > 1);
    const seeing = cs.filter(c => !segHits(c[0], c[1], tx, tz, x0, z0, x1, z1));
    let c = cs[0], cd = Infinity;
    for (const k of seeing.length ? seeing : cs) { const d = Math.hypot(k[0] - boat.x, k[1] - boat.z) + Math.hypot(tx - k[0], tz - k[1]); if (d < cd) { cd = d; c = k; } }
    if (!c) return [tx, tz, depth === 0];
    return route(c[0], c[1], depth + 1);
  }
  return [tx, tz, depth === 0];
}

export function steer(dt: number, tx: number | null, tz: number) {
  boat.docking = false;
  let want = 0;
  if (tx != null) {
    const r = route(tx, tz); tx = r[0]; tz = r[1];
    const dx = tx - boat.x, dz = tz - boat.z, d = Math.hypot(dx, dz);
    if (d > 1.2) {
      const df = wrap(Math.atan2(dx, dz) - boat.a), na = boat.a + Math.sign(df) * Math.min(Math.abs(df), TURN * dt);
      if (boatFree(boat.x, boat.z, na)) boat.a = na;
      want = MAX * (r[2] ? Math.min(1, d / 6) : 1) * Math.max(.25, Math.cos(df));
    }
  }
  boat.v += (want - boat.v) * Math.min(1, dt * (want > boat.v ? 1.2 : .8));
  if (boat.v < .01) return true;
  const nx = boat.x + Math.sin(boat.a) * boat.v * dt, nz = boat.z + Math.cos(boat.a) * boat.v * dt;
  if (boatFree(nx, nz, boat.a)) { boat.x = nx; boat.z = nz; return true; }
  // slide along the shore instead of stopping dead
  if (boatFree(nx, boat.z, boat.a)) { boat.x = nx; boat.v *= .92; return true; }
  if (boatFree(boat.x, nz, boat.a)) { boat.z = nz; boat.v *= .92; return true; }
  boat.v = 0; return false;
}
// close enough to her pier to step off; generous, since the boat cannot always turn into its berth
export const nearDock = () => Math.hypot(boat.x - boat.berth.x, boat.z - boat.berth.z) < 5.5;

// cx, cz: the middle of the view, in garden cells
export function updateSea(dt: number, now: number, cx: number, cz: number) {
  if (!reduceMotion) { T += dt; uTime.value = T; }
  // the waves follow the view in whole steps of their own grid, so they never seem to slide
  water.position.set(Math.round(cx / CELL) * CELL, WATER, Math.round(cz / CELL) * CELL);
  uOrigin.value.set(water.position.x, water.position.z);
  far.position.set(water.position.x, WATER - .01, water.position.z);
  bed.position.set(water.position.x, -3, water.position.z);
  for (const s of sceneries) {
    const want = s.flag.userData.up === false ? FLAG_DOWN : FLAG_UP;
    s.flag.position.y += (want - s.flag.position.y) * Math.min(1, dt * 1.5);
    s.flag.rotation.y = reduceMotion ? 0 : Math.sin(now * .002 + s.group.position.x) * .25;
  }
  if (boat.docking) {
    const k = Math.min(1, dt * 3);
    const B = boat.berth;
    boat.x += (B.x - boat.x) * k; boat.z += (B.z - boat.z) * k; boat.a += wrap(B.a - boat.a) * k; boat.v = 0;
  }
  // her boat rides the swell, rocking a little with its slope
  const s = Math.sin(boat.a), c = Math.cos(boat.a);
  boat.y = WATER + wave(boat.x, boat.z) + .05;
  boat.mesh.position.set(boat.x, boat.y, boat.z);
  boat.mesh.rotation.set((wave(boat.x - s, boat.z - c) - wave(boat.x + s, boat.z + c)) * .35, boat.a, (wave(boat.x + c * .6, boat.z - s * .6) - wave(boat.x - c * .6, boat.z + s * .6)) * .4, 'YXZ');
}
waveFlags([own]);

// for tests from the console
export const routeFor = (x: number, z: number, tx: number, tz: number) => { const bx = boat.x, bz = boat.z; boat.x = x; boat.z = z; const r = route(tx, tz); boat.x = bx; boat.z = bz; return r; };
