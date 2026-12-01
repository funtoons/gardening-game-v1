// Emberleaf Garden — audio.js
// One job: tiny synthesised sounds via WebAudio. No audio files, no
// network. Every sound is a few oscillators; muted state is respected.

let ctx = null;

function audioCtx() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch (e) {
    ctx = null;
  }
  return ctx;
}

function tone(freq, dur, type, vol, when) {
  const ac = audioCtx();
  if (!ac || vol <= 0) return;
  const t0 = ac.currentTime + (when || 0);
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g);
  g.connect(ac.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

export function playSound(state, name) {
  if (state.muted) return;
  if (name === 'plant') { tone(520, 0.09, 'triangle', 0.12); tone(780, 0.1, 'sine', 0.08, 0.05); }
  else if (name === 'water') { tone(300, 0.16, 'sine', 0.1); tone(240, 0.2, 'sine', 0.08, 0.08); }
  else if (name === 'harvest') { tone(660, 0.1, 'triangle', 0.12); tone(880, 0.12, 'triangle', 0.12, 0.07); tone(1320, 0.14, 'sine', 0.08, 0.14); }
  else if (name === 'coin') { tone(988, 0.09, 'square', 0.05); tone(1319, 0.16, 'square', 0.05, 0.07); }
  else if (name === 'error') { tone(160, 0.15, 'sawtooth', 0.06); }
  else if (name === 'day') { tone(392, 0.12, 'triangle', 0.1); tone(523, 0.12, 'triangle', 0.1, 0.1); tone(659, 0.2, 'triangle', 0.1, 0.2); }
  else if (name === 'job') { tone(523, 0.1, 'triangle', 0.1); tone(659, 0.1, 'triangle', 0.1, 0.08); tone(784, 0.18, 'triangle', 0.1, 0.16); }
  else if (name === 'click') { tone(700, 0.05, 'sine', 0.06); }
}

export function ensureAudio() {
  const ac = audioCtx();
  if (ac && ac.state === 'suspended') ac.resume();
}
