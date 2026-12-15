// Tiny WebAudio sound kit — every noise is synthesised, nothing is loaded.
let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setSoundEnabled(on) {
  enabled = on;
  if (on) ensureContext();
}

export function playClick() {
  tone(660, 0, 0.07, 'triangle', 0.08);
}

// A rising two-note chime; pitch climbs with the player's streak.
export function playFound(streak = 0) {
  const base = 587 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.335, 0.07, 0.22, 'sine', 0.18);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.1);
}

export function playMistake() {
  tone(196, 0, 0.2, 'square', 0.05);
  tone(147, 0.05, 0.26, 'square', 0.045);
}

export function playHint() {
  tone(880, 0, 0.14, 'sine', 0.1);
  tone(1175, 0.1, 0.2, 'sine', 0.1);
}

export function playTick() {
  tone(1046, 0, 0.05, 'triangle', 0.06);
}

export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.15));
  tone(1319, 0.68, 0.55, 'sine', 0.14);
}

export function playLose() {
  [392, 370, 349, 311].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.12));
}
