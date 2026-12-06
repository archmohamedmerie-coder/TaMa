import { saveNow, saveLock } from './save';
import { say } from './ui';

/* ---------- new versions reach every device by themselves ----------
   Each published build carries its own id, and writes the same id to version.json beside the game.
   A phone keeps the game open in the background for days, so the game asks now and then whether a newer
   build is out. When there is one, it saves the garden and reloads, at a calm moment: never during a visit
   to a friend's island, and only when nobody has touched the screen for a little while. */

declare const __BUILD__: string;
const BUILD = __BUILD__;                         // empty while developing: no checks then
const EVERY = 5 * 60_000, CALM = 20_000, RETRY = 15 * 60_000;
const TRIED = 'makabi-update-tried', ARRIVED = 'makabi-update-arrived';

let newer = '', lastTouch = Date.now(), checking = false;

async function check() {
  if (!BUILD || checking) return;
  checking = true;
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) { const v = String((await r.json()).v || ''); if (v && v !== BUILD) newer = v; }
  } catch (e) { console.warn('update check failed', e); }
  checking = false;
  maybeReload();
}

function maybeReload() {
  if (!newer || saveLock.on || document.hidden || Date.now() - lastTouch < CALM) return;
  // the host may still hand out the old page for a few minutes: do not reload again and again for the same build
  try {
    const t = JSON.parse(sessionStorage.getItem(TRIED) || 'null');
    if (t && t.v === newer && Date.now() - t.at < RETRY) return;
    sessionStorage.setItem(TRIED, JSON.stringify({ v: newer, at: Date.now() }));
    sessionStorage.setItem(ARRIVED, '1');
  } catch (e) { console.warn('session storage unavailable', e); }
  saveNow();
  const u = new URL(location.href); u.searchParams.set('v', newer);   // a new address, so no stored copy of the page is used
  location.replace(u.toString());
}

export function initUpdates() {
  try {
    if (sessionStorage.getItem(ARRIVED)) { sessionStorage.removeItem(ARRIVED); setTimeout(() => say('وصلت أشياء جديدة!', 3500), 1500); }
  } catch (e) { console.warn('session storage unavailable', e); }
  if (!BUILD) return;
  addEventListener('pointerdown', () => { lastTouch = Date.now(); }, { capture: true, passive: true });
  // back to the game after a while away: the calmest moment, she has not started anything yet
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { lastTouch = 0; check(); } });
  setInterval(() => { if (!document.hidden) { if (newer) maybeReload(); else check(); } }, EVERY);
  setInterval(maybeReload, CALM);
  check();
}
