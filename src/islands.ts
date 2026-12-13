import * as THREE from 'three';
import { N } from './world';
import { world, groundMeshes, staticIsland } from './render';
import { islandScenery, paintIsland, raiseFlag, waveFlags, setIsles, own, hostBoat, boatGeo, type Scenery } from './sea';
import { fam, COLORS } from './net';

/* ---------- the friends' islands around this child's own ----------
   Each member of the family has a place in the archipelago (slot 0 to 3). This child's own island is always
   drawn where it is; the others are placed around it by the difference of their places. A friend's island is
   drawn from the last copy it sent: live while she is here (her flag up), as she left it while she is away. */

const GAP = 96;   // from one garden to the next: about ten to fifteen seconds of sailing between beaches
const SLOT = [[0, 0], [GAP, 0], [0, GAP], [GAP, GAP]];

interface Isle { id: string; group: THREE.Group; scenery: Scenery; pieces: THREE.Group | null; label: THREE.Sprite; text: string; timer: number }
const isles = new Map<string, Isle>();
const snaps = new Map<string, any>();      // the latest copy of each friend's island

/* ---------- a name floating above the flag ---------- */
export function nameSprite(): THREE.Sprite {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, toneMapped: false, fog: false }));
  s.scale.set(6.4, 1.6, 1); s.position.set(N / 2 - 1.6, 5.8, N + 1.2); s.renderOrder = 5; s.userData.cv = cv;
  return s;
}
export function writeName(s: THREE.Sprite, text: string, color: number, away: boolean) {
  const cv = s.userData.cv as HTMLCanvasElement, c = cv.getContext('2d')!;
  c.clearRect(0, 0, 512, 128);
  c.font = '800 62px "Baloo Bhaijaan 2", system-ui, sans-serif';
  const w = Math.min(500, c.measureText(text).width + 110);
  c.fillStyle = away ? 'rgba(255,255,255,.7)' : '#fff';
  c.beginPath(); c.roundRect(256 - w / 2, 14, w, 100, 50); c.fill();
  c.fillStyle = '#' + color.toString(16).padStart(6, '0');
  c.beginPath(); c.arc(256 + w / 2 - 44, 64, 20, 0, Math.PI * 2); c.fill();
  c.fillStyle = away ? '#8a80a8' : '#2b2140'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl';
  c.fillText(text, 256 - 18, 68, w - 100);
  (s.material.map as THREE.Texture).needsUpdate = true;
}
const ownLabel = nameSprite(); ownLabel.visible = false; own.group.add(ownLabel);

/* ---------- which island is "here" ----------
   The island drawn live in the middle of the world, where she can walk, open doors and build, is her own,
   except while she visits a friend: then it is the friend's, and her own is drawn from its copy like any other.
   Everything else is placed around "here". */
export const here = { id: '' };                       // '' while she is at home
const baseId = () => here.id || fam.me;
const slotOf = (id: string) => fam.members.find(m => m.id === id)?.slot ?? 0;
// a friend's island changed while she stands on it: visit.ts redraws the world
export const islandHooks = { hostChanged: (_data: any) => {} };
// her own island's copy, drawn while she is away visiting (null when she comes home)
export function setOwnCopy(data: any | null) {
  if (data) snaps.set(fam.me, data); else snaps.delete(fam.me);
  const i = isles.get(fam.me); if (i) rebuild(i);
}
export const copyOf = (id: string) => snaps.get(id);
let hostColor = -1;

/* ---------- keeping the islands in step with the family ---------- */
export function syncIslands() {
  const member = fam.status === 'member';
  const meSlot = slotOf(baseId());
  const others = member ? fam.members.filter(m => m.id !== baseId() && m.slot != null && SLOT[m.slot]) : [];
  for (const [id, isle] of isles) if (!others.some(m => m.id === id)) { drop(isle); isles.delete(id); if (id !== fam.me && id !== here.id) snaps.delete(id); }
  for (const m of others) {
    let isle = isles.get(m.id);
    if (!isle) {
      const group = new THREE.Group(); group.add(...groundMeshes());
      isle = { id: m.id, group, scenery: islandScenery(group, COLORS[m.color]), pieces: null, label: nameSprite(), text: '', timer: 0 };
      group.add(isle.label); world.add(group); isles.set(m.id, isle);
      if (snaps.has(m.id)) rebuild(isle);
    }
    isle.group.position.set(SLOT[m.slot][0] - SLOT[meSlot][0], 0, SLOT[m.slot][1] - SLOT[meSlot][1]);
    paintIsland(isle.scenery, COLORS[m.color] ?? COLORS[0]);
    raiseFlag(isle.scenery, m.online);
    isle.scenery.sign.visible = !!m.closed;
    // her own island while she visits: her boat is with her at the friend's pier
    if (m.id === fam.me) isle.scenery.boat.visible = false;
    const key = m.name + '|' + m.color + '|' + m.online;
    if (isle.text !== key) { isle.text = key; writeName(isle.label, m.name, COLORS[m.color] ?? COLORS[0], !m.online); }
  }
  // the island here wears its owner's colour and name: hers at home, her friend's while she visits
  const host = here.id ? fam.members.find(m => m.id === here.id) : undefined;
  const hc = host ? host.color : fam.color, hn = host ? host.name : fam.name;
  paintIsland(own, COLORS[hc] ?? COLORS[0]);
  ownLabel.visible = member;
  if (member) writeName(ownLabel, hn, COLORS[hc] ?? COLORS[0], false);
  own.sign.visible = !!fam.members.find(m => m.id === baseId())?.closed;
  if (host && hostColor === -1) hostBoat.visible = true;   // her friend's boat at its side of the pier, until it is seen sailing
  if (host && hostColor !== host.color) { hostColor = host.color; hostBoat.geometry.dispose(); hostBoat.geometry = boatGeo(COLORS[host.color] ?? COLORS[0]); }
  if (!host) { hostColor = -1; hostBoat.visible = false; }
  setIsles([{ x: 0, z: 0 }, ...[...isles.values()].map(i => ({ x: i.group.position.x, z: i.group.position.z }))]);
  waveFlags([own, ...[...isles.values()].map(i => i.scenery)]);
}

export function islandArrived(id: string, data: any) {
  if (!data || !Array.isArray(data.voxels)) return;
  if (id === fam.me) return;                  // her own copy, echoed back: she has the real thing
  snaps.set(id, data);
  if (id === here.id) { islandHooks.hostChanged(data); return; }
  const isle = isles.get(id); if (!isle) return;
  // a friend building quickly sends many copies; draw only the latest
  clearTimeout(isle.timer); isle.timer = window.setTimeout(() => rebuild(isle), 300);
}
function rebuild(isle: Isle) {
  const d = snaps.get(isle.id); if (!d || !isles.has(isle.id)) return;
  if (isle.pieces) { isle.group.remove(isle.pieces); disposeAll(isle.pieces); isle.pieces = null; }
  try { isle.pieces = staticIsland(d.voxels, Array.isArray(d.floors) ? d.floors : []); isle.group.add(isle.pieces); } catch { /* a broken copy draws nothing */ }
}
function drop(isle: Isle) { clearTimeout(isle.timer); world.remove(isle.group); disposeAll(isle.group); }
function disposeAll(o: THREE.Object3D) {
  o.traverse(x => {
    const m = x as THREE.Mesh;
    // the beach and pier shapes are shared by every island and stay; what was built for this island goes
    if (m.isMesh && !m.geometry.userData.shared) m.geometry.dispose();
    if ((x as THREE.Sprite).isSprite) { const s = x as THREE.Sprite; s.material.map?.dispose(); s.material.dispose(); }
  });
}

// where a family member's garden starts, seen from this child's garden (null if not in the family)
export function offsetOf(id: string): [number, number] | null {
  const meSlot = slotOf(baseId()), m = fam.members.find(x => x.id === id);
  if (!m || m.slot == null || !SLOT[m.slot]) return null;
  return [SLOT[m.slot][0] - SLOT[meSlot][0], SLOT[m.slot][1] - SLOT[meSlot][1]];
}
// where this child's garden starts in the archipelago, so positions can be shared in one frame for everyone
// (while she visits, "here" is her friend's garden, so this is that garden's place)
export const myPlace = (): [number, number] => { const s = SLOT[slotOf(baseId())] || SLOT[0]; return [s[0], s[1]]; };
// a friend's boat is shown at her pier, or hidden there while she sails it
export function setMoored(id: string, shown: boolean) {
  if (id === here.id && here.id) { hostBoat.visible = shown; return; }
  const i = isles.get(id); if (i) i.scenery.boat.visible = shown && id !== fam.me;
}
