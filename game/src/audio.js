// Tiny WebAudio chimes, synthesized — no audio files to ship.
let ctx = null;

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + at);
  osc.stop(ctx.currentTime + at + dur + 0.05);
}

export function unlockAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}

export function chimeFound(combo) {
  const base = 660 + Math.min(combo, 8) * 60;
  tone(base, 0, 0.22);
  tone(base * 1.5, 0.09, 0.3);
}

export function buzzWrong() {
  tone(150, 0, 0.25, 'square', 0.07);
}

export function chimeHint() {
  tone(990, 0, 0.18);
  tone(1320, 0.12, 0.24);
}

export function fanfare() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.14, 0.4));
}
