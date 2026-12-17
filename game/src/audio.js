// Tiny WebAudio sound effects, made from oscillators only: no audio files, no
// network. The context is created on the first user gesture; silent when the
// browser will not give one (screenshot runs never call it).
let context = null;

export function ensureAudio() {
  if (context) return context;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    context = new AudioContext();
  } catch {
    context = null;
  }
  return context;
}

function tone(freq, start, duration, type, volume) {
  if (!context) return;
  try {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, context.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + start + duration);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(context.currentTime + start);
    osc.stop(context.currentTime + start + duration);
  } catch {
    // Sound is decoration: a failure never stops the game.
  }
}

/** A bright two-note chime when a difference is found. */
export function playFound() {
  tone(880, 0, 0.12, 'sine', 0.18);
  tone(1318, 0.09, 0.18, 'sine', 0.16);
}

/** A low buzz when a click finds nothing. */
export function playMiss() {
  tone(140, 0, 0.18, 'sawtooth', 0.08);
}

/** A short rising arpeggio when a level is cleared. */
export function playLevelClear() {
  tone(523, 0, 0.12, 'triangle', 0.16);
  tone(659, 0.1, 0.12, 'triangle', 0.16);
  tone(784, 0.2, 0.2, 'triangle', 0.16);
}

/** A soft tick when a hint is spent. */
export function playHint() {
  tone(1046, 0, 0.1, 'sine', 0.12);
}
