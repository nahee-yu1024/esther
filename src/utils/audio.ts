/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a cute bubble pop sound (for paw pad clicking "팡팡!")
 */
export function playPop() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(320, t);
  osc.frequency.exponentialRampToValueAtTime(750, t + 0.08);

  gain.gain.setValueAtTime(0.08, t);
  gain.gain.linearRampToValueAtTime(0.001, t + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + 0.08);
}

/**
 * Play a happy virtual kitten meow!
 */
export function playMeow() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  
  // High element (miau)
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = "triangle";
  osc1.frequency.setValueAtTime(650, t);
  // Sweet swoop
  osc1.frequency.exponentialRampToValueAtTime(800, t + 0.1);
  osc1.frequency.exponentialRampToValueAtTime(550, t + 0.28);

  osc2.type = "sine";
  osc2.frequency.setValueAtTime(1300, t); // harmonic octave
  osc2.frequency.exponentialRampToValueAtTime(1600, t + 0.1);
  osc2.frequency.exponentialRampToValueAtTime(1100, t + 0.28);

  gain.gain.setValueAtTime(0.05, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + 0.3);
  osc2.stop(t + 0.3);
}

/**
 * Play an interactive purring sound (low comfort flutter)
 */
export function playPurr() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 0.5;
  const t = ctx.currentTime;
  
  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const mainGain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(68, t); // Low rumble frequency

  // LFO modulates amplitude to create flutter
  lfo.frequency.setValueAtTime(25, t); // 25 flutters per second
  lfoGain.gain.setValueAtTime(20, t);  // mod depth

  // Pass oscillator through lowpass filter to make it cozy and muffly
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(130, t);

  mainGain.gain.setValueAtTime(0.08, t);
  mainGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

  osc.connect(filter);
  filter.connect(mainGain);
  mainGain.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + duration);
}

/**
 * Play dry scratch or snip sound for nails
 */
export function playScratch() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const bufferSize = ctx.sampleRate * 0.1; // 100ms
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1200, t);
  filter.Q.setValueAtTime(3, t);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.04, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(t);
  noise.stop(t + 0.1);
}
