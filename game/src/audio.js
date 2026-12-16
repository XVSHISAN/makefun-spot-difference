// Tiny WebAudio sound kit: every sound is synthesised, no audio files.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const c = ac();
  if (!c || muted) return;
  const t = c.currentTime + at;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

// A bright two-note chime, rising a little with each find in a row.
export function foundSound(streak) {
  const base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}
export function wrongSound() {
  tone(196, 0, 0.18, 'square', 0.05);
  tone(185, 0.09, 0.22, 'square', 0.05);
}
export function hintSound() {
  tone(880, 0, 0.16, 'triangle', 0.12);
  tone(1174, 0.1, 0.24, 'triangle', 0.12);
}
export function clickSound() { tone(520, 0, 0.07, 'triangle', 0.08); }
export function winSound() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
  tone(1318, 0.82, 0.7, 'sine', 0.14);
}
