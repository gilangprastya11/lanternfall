// iPhones mute web sound with the silent switch unless the page counts as media: ask for that, and on phones that
// do not know the setting keep a silent track running, which has the same effect.
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
let track = null;

function silence() {
  const n = 4000;
  const v = new DataView(new ArrayBuffer(44 + n));
  const text = (at, s) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF');
  v.setUint32(4, 36 + n, true);
  text(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true);
  v.setUint32(28, 8000, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  text(36, 'data');
  v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
  const el = new Audio(URL.createObjectURL(new Blob([v], { type: 'audio/wav' })));
  el.loop = true;
  el.setAttribute('playsinline', '');
  return el;
}

/** wanted: the player wants to hear something at all. */
export function askForSound(wanted) {
  try {
    const type = wanted ? 'playback' : 'ambient';
    if (navigator.audioSession && navigator.audioSession.type !== type) navigator.audioSession.type = type;
  } catch {
    /* not supported */
  }
}
export function keepAwake(on) {
  if (!apple || (!on && !track)) return;
  try {
    track ||= silence();
    if (!on) track.pause();
    else if (track.paused) track.play().catch(() => {});
  } catch {
    /* no media element */
  }
}
