// Tiny WebAudio feedback: a soft chime for an accepted word, a low buzz for
// a wrong guess, and a rising tone when the tide deepens. No audio files.

let audioContext = null;

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(frequency, seconds, type, gainValue, delay = 0) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(gainValue, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds);
}

export function playAccept() {
  tone(660, 0.12, 'sine', 0.12);
  tone(880, 0.16, 'sine', 0.1, 0.07);
}

export function playReject() {
  tone(160, 0.18, 'sawtooth', 0.06);
}

export function playTideShift() {
  tone(440, 0.14, 'triangle', 0.1);
  tone(587, 0.14, 'triangle', 0.1, 0.1);
  tone(880, 0.2, 'triangle', 0.1, 0.2);
}

export function playFinish() {
  tone(523, 0.16, 'sine', 0.12);
  tone(659, 0.16, 'sine', 0.12, 0.12);
  tone(784, 0.24, 'sine', 0.12, 0.24);
}
