// All sound and music is synthesised with the Web Audio API: nothing to download.
import { clamp } from './util.js';

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const MUSIC_LEVEL = 0.9;

// ---- Soundtrack: one chord per bar, sixteen steps to a bar ----------------
const VERSE = [
  { root: 48, notes: [64, 67, 71, 72] }, // Cmaj7
  { root: 45, notes: [64, 67, 69, 72] }, // Am7
  { root: 41, notes: [64, 65, 69, 72] }, // Fmaj7
  { root: 43, notes: [62, 64, 67, 71] }, // G6
];
const BRIDGE = [
  { root: 41, notes: [65, 69, 72, 76] }, // Fmaj7
  { root: 40, notes: [64, 67, 71, 74] }, // Em7
  { root: 50, notes: [62, 65, 69, 72] }, // Dm7
  { root: 43, notes: [62, 65, 67, 71] }, // G7
];
/** Two-bar melodies as [step, midi note, length in steps]. */
const HOOK = [
  [0, 76, 2], [3, 79, 2], [6, 81, 3], [10, 79, 2], [12, 76, 2], [14, 74, 2],
  [16, 72, 3], [20, 74, 2], [22, 76, 6],
];
const ANSWER = [
  [0, 81, 2], [2, 79, 2], [4, 76, 3], [8, 79, 3], [12, 81, 2], [14, 84, 2],
  [16, 79, 4], [22, 76, 2], [24, 74, 3], [28, 72, 4],
];
/** Bass line: step -> semitones above the chord root. */
const BASS = { 0: 0, 3: 0, 6: 12, 8: 7, 10: 0, 14: 7 };

export function createAudio() {
  let ctx = null;
  let nodes = null; // the mixing graph, built on the first user gesture
  let timer = 0;
  const volume = { sfx: 0.8, music: 0.45 };
  let muted = false;
  let siteMuted = false;
  let scene = 'menu'; // menu | drive | paused
  let intensity = 0;
  let step = 0;
  let nextStep = 0;
  let boosting = false;

  // ---------------------------------------------------------- Building blocks
  const gainNode = (value, out) => {
    const g = ctx.createGain();
    g.gain.value = value;
    g.connect(out);
    return g;
  };

  const filterNode = (type, frequency, q, out) => {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = frequency;
    f.Q.value = q;
    if (out) f.connect(out);
    return f;
  };

  const set = (param, value, rate = 0.05) => param.setTargetAtTime(value, ctx.currentTime, rate);

  /** Percussive envelope: quick rise, exponential fall. */
  const envelope = (param, at, peak, attack, decay) => {
    param.setValueAtTime(0.0001, at);
    param.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + attack);
    param.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  };

  /** One oscillator note. `at` is seconds from now, `to` slides the pitch. */
  function tone(freq, { at = 0, attack = 0.004, decay = 0.2, type = 'sine', gain = 0.2, to = 0, out, echo = 0 } = {}) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    envelope(g.gain, t, gain, attack, decay);
    o.connect(g);
    g.connect(out || nodes.sfx);
    if (echo) g.connect(gainNode(echo, out === nodes.music ? nodes.musicEcho : nodes.sfxEcho));
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  }

  /** A burst of filtered noise; `to` sweeps the filter. */
  function hiss({ at = 0, attack = 0.002, decay = 0.2, type = 'lowpass', freq = 1000, to = 0, q = 0.8, gain = 0.3, out } = {}) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const source = ctx.createBufferSource();
    source.buffer = nodes.noise;
    const filter = filterNode(type, freq, q);
    filter.frequency.setValueAtTime(freq, t);
    if (to) filter.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    const g = ctx.createGain();
    envelope(g.gain, t, gain, attack, decay);
    source.connect(filter);
    filter.connect(g);
    g.connect(out || nodes.sfx);
    source.start(t, Math.random() * 1.2);
    source.stop(t + attack + decay + 0.05);
  }

  /** A struck bar: wooden with a high partial, glassy with a low inharmonic one. */
  function mallet(midi, { at = 0, gain = 0.2, decay = 0.4, partial = 4, out, echo = 0 } = {}) {
    const f = hz(midi);
    tone(f, { at, decay, gain, out, echo });
    tone(f * partial, { at, decay: decay * 0.22, gain: gain * 0.2, out });
  }

  const bell = (midi, options = {}) => mallet(midi, { partial: 2.76, ...options });

  // ---------------------------------------------------------- Music
  const kick = (at) => tone(150, { at, to: 44, decay: 0.2, gain: 0.6, out: nodes.music });

  function snare(at, gain = 0.22) {
    hiss({ at, type: 'bandpass', freq: 1900, q: 0.7, decay: 0.15, gain, out: nodes.music });
    tone(196, { at, type: 'triangle', decay: 0.08, gain: gain * 0.6, out: nodes.music });
  }

  const hat = (at, gain, decay = 0.035) => hiss({ at, type: 'highpass', freq: 7800, decay, gain, out: nodes.music });

  function bass(midi, at, length, gain) {
    tone(hz(midi), { at, type: 'triangle', attack: 0.01, decay: length, gain, out: nodes.music });
    // A quiet octave above keeps the line audible on small speakers
    tone(hz(midi + 12), { at, attack: 0.01, decay: length * 0.6, gain: gain * 0.22, out: nodes.music });
  }

  /** Slow, wide chord used under the menus. */
  function pad(notes, at, length) {
    const t = ctx.currentTime + at;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.032, t + length * 0.3);
    g.gain.setValueAtTime(0.032, t + length * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length * 1.15);
    g.connect(filterNode('lowpass', 1100, 0.5, nodes.music));
    for (const n of notes) {
      for (const detune of [-7, 7]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = hz(n - 12);
        o.detune.value = detune;
        o.connect(g);
        o.start(t);
        o.stop(t + length * 1.2);
      }
    }
  }

  function playStep(index, at, length) {
    const bar = Math.floor(index / 16);
    const s = index % 16;
    const section = Math.floor(bar / 8) % 4; // intro, hook, answer, hook
    const chord = (section === 2 ? BRIDGE : VERSE)[bar % 4];
    const driving = scene !== 'menu';
    const out = nodes.music;

    if (driving) {
      if (s === 0 || s === 8 || (s === 11 && bar % 2)) kick(at);
      if (s === 4 || s === 12) snare(at);
      if (bar % 8 === 7 && s > 12) snare(at, 0.12); // fill into the next section
      if (s % 2 === 0) hat(at, s % 4 === 2 ? 0.085 : 0.04);
      else if (intensity) hat(at, 0.05);
      if (s === 14 && bar % 4 === 3) hat(at, 0.06, 0.2);
      if (s in BASS) bass(chord.root + BASS[s], at, length * 2.2, 0.27);
      if (s === 2 || s === 7 || s === 10 || s === 15) {
        for (const n of chord.notes) tone(hz(n), { at, type: 'triangle', decay: length * 1.6, gain: 0.04, out });
      }
    } else {
      if (s === 0) pad(chord.notes, at, length * 16);
      if (s === 0 || s === 10) bass(chord.root, at, length * 5, 0.18);
      if (s === 4 || s === 12) hat(at, 0.03);
      if (s % 4 === 2) mallet(chord.notes[(s >> 2) % 4], { at, gain: 0.06, decay: 0.3, out, echo: 0.25 });
    }

    if (section === 0) return;
    for (const [when, note, steps] of section === 2 ? ANSWER : HOOK) {
      if (when === index % 32) {
        mallet(note, { at, gain: driving ? 0.15 : 0.1, decay: length * steps * 1.4 + 0.12, out, echo: 0.3 });
      }
    }
  }

  /** Queue the next few steps slightly ahead of time. */
  function schedule() {
    if (!ctx || ctx.state !== 'running') return;
    const length = 60 / (intensity ? 116 : 104) / 4;
    if (nextStep < ctx.currentTime) nextStep = ctx.currentTime + 0.05;
    while (nextStep < ctx.currentTime + 0.3) {
      if (volume.music > 0 && !muted && !siteMuted) {
        const swing = step % 2 ? length * 0.12 : 0;
        playStep(step, nextStep - ctx.currentTime + swing, length);
      }
      step = (step + 1) % 512;
      nextStep += length;
    }
  }

  /** Briefly lower the music so a big effect can be heard. */
  function duck(depth = 0.4, hold = 0.4) {
    if (!ctx) return;
    const g = nodes.duck.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setTargetAtTime(depth, ctx.currentTime, 0.03);
    g.setTargetAtTime(scene === 'paused' ? 0.35 : 1, ctx.currentTime + hold, 0.35);
  }

  // ---------------------------------------------------------- Graph
  function echoUnit(out, time) {
    const delay = ctx.createDelay(1);
    delay.delayTime.value = time;
    const damp = filterNode('lowpass', 2400, 0.5, out);
    delay.connect(damp);
    damp.connect(gainNode(0.3, delay));
    return delay;
  }

  function noiseLoop(bands) {
    const source = ctx.createBufferSource();
    source.buffer = nodes.noise;
    source.loop = true;
    const output = gainNode(0, nodes.sfx);
    for (const [type, frequency, q] of bands) source.connect(filterNode(type, frequency, q, output));
    source.start();
    return output.gain;
  }

  /** Three oscillators through soft clipping and a low-pass, with an idle throb. */
  function buildEngine() {
    const output = gainNode(0, nodes.sfx);
    const throb = gainNode(1, output);
    const lowpass = filterNode('lowpass', 500, 0.9, throb);
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(257);
    for (let i = 0; i < curve.length; i++) curve[i] = Math.tanh((i / 128 - 1) * 2.2);
    shaper.curve = curve;
    shaper.connect(lowpass);
    const voices = [['sawtooth', 1, 0.5], ['square', 0.5, 0.3], ['triangle', 2.01, 0.28]].map(([type, ratio, level]) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = 45 * ratio;
      o.connect(gainNode(level, shaper));
      o.start();
      return { o, type, ratio };
    });
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 11;
    const depth = gainNode(0.2, throb.gain);
    lfo.connect(depth);
    lfo.start();
    return { output, lowpass, voices, lfo, depth };
  }

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 18;
    limiter.ratio.value = 6;
    limiter.attack.value = 0.004;
    limiter.release.value = 0.22;
    limiter.connect(ctx.destination);

    const master = gainNode(muted || siteMuted ? 0 : 1, limiter);
    const sfx = gainNode(volume.sfx, master);
    const duckBus = gainNode(1, master);
    const music = gainNode(volume.music * MUSIC_LEVEL, duckBus);
    const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    nodes = { master, sfx, music, duck: duckBus, noise };
    nodes.sfxEcho = echoUnit(sfx, 0.16);
    nodes.musicEcho = echoUnit(music, 0.43);
    nodes.engine = buildEngine();
    nodes.wind = noiseLoop([['bandpass', 650, 0.7]]);
    nodes.skid = noiseLoop([['bandpass', 2100, 9], ['bandpass', 3300, 12]]);
    nodes.boost = noiseLoop([['lowpass', 900, 1.2]]);
    timer = window.setInterval(schedule, 60);
  }

  function unlock() {
    try {
      if (!ctx) build();
      else if (ctx.state !== 'running' && !document.hidden) ctx.resume()?.catch?.(() => {});
    } catch (error) {
      console.info('Sound unavailable:', error.message);
      ctx = null;
    }
  }

  const applyMute = () => {
    if (ctx) set(nodes.master.gain, muted || siteMuted ? 0 : 1, 0.03);
  };

  // ---------------------------------------------------------- Public API
  return {
    unlock,

    setVolumes(sfx, music) {
      volume.sfx = sfx;
      volume.music = music;
      if (!ctx) return;
      set(nodes.sfx.gain, sfx);
      set(nodes.music.gain, music * MUSIC_LEVEL);
    },

    setMuted(value) {
      muted = value;
      applyMute();
    },

    setPlatformMute(value) {
      siteMuted = value;
      applyMute();
    },

    /** Menus get the calm arrangement, driving gets the full band. */
    setScene(next) {
      if (next === scene) return;
      if (next === 'drive' && scene !== 'paused') step = 0; // build up from the intro
      scene = next;
      if (ctx) set(nodes.duck.gain, scene === 'paused' ? 0.35 : 1, 0.15);
    },

    setIntensity(value) {
      intensity = value;
    },

    suspend() {
      ctx?.suspend();
    },
    resume() {
      if (ctx?.state === 'suspended') ctx.resume();
    },
    dispose() {
      clearInterval(timer);
      ctx?.close();
    },

    /** Continuous engine, wind, skid and nitro sound. `on` is false outside gameplay. */
    drive(on, { speed = 0, top = 25, throttle = 0, drift = 0, boosting: boost = false, pitch = 1 } = {}) {
      if (!ctx) return;
      const ratio = clamp(Math.abs(speed) / top, 0, 1.35);
      const electric = pitch > 1.9;
      const gear = Math.min(3, Math.floor(ratio * 4));
      const rev = ratio * 4 - gear;
      const freq = electric ? 130 + ratio * 420 : (44 + rev * 40 + gear * 12) * pitch;
      const { engine } = nodes;
      for (const voice of engine.voices) {
        const type = electric ? 'sine' : voice.type;
        if (voice.o.type !== type) voice.o.type = type;
        set(voice.o.frequency, freq * voice.ratio, 0.07);
      }
      set(engine.lfo.frequency, freq / 4, 0.1);
      set(engine.depth.gain, electric ? 0 : 0.2 * (1 - Math.min(1, ratio)) + 0.04, 0.1);
      set(engine.lowpass.frequency, electric ? 2600 : 240 + rev * 380 + throttle * 520 + ratio * 260, 0.08);
      const level = electric ? 0.017 + ratio * 0.023 : 0.028 + throttle * 0.024 + ratio * 0.012;
      set(engine.output.gain, on ? level : 0, 0.09);
      set(nodes.wind, on ? ratio * ratio * 0.075 : 0, 0.2);
      set(nodes.skid, on ? clamp(drift, 0, 1) * 0.28 : 0, 0.04);
      set(nodes.boost, on && boost ? 0.24 : 0, 0.06);
      if (on && boost && !boosting) {
        hiss({ type: 'bandpass', freq: 300, to: 3200, q: 0.9, attack: 0.08, decay: 0.45, gain: 0.32 });
        tone(90, { to: 260, type: 'sawtooth', attack: 0.05, decay: 0.4, gain: 0.07 });
      }
      boosting = on && boost;
    },

    click() {
      hiss({ type: 'highpass', freq: 3200, decay: 0.02, gain: 0.12 });
      tone(520, { to: 780, type: 'triangle', decay: 0.06, gain: 0.2 });
    },
    hover: () => tone(1250, { decay: 0.03, gain: 0.04 }),
    denied() {
      tone(233, { type: 'triangle', decay: 0.13, gain: 0.25 });
      tone(175, { at: 0.11, type: 'triangle', decay: 0.2, gain: 0.25 });
    },
    pickup() {
      tone(280, { to: 920, decay: 0.09, gain: 0.3 });
      mallet(72, { at: 0.07, gain: 0.24, decay: 0.25 });
      mallet(79, { at: 0.15, gain: 0.24, decay: 0.4, echo: 0.25 });
    },
    deliver(combo) {
      // Climbs a step with each link in the combo
      const up = Math.min(Math.max(0, combo - 1), 7);
      duck(0.35, 0.6);
      hiss({ type: 'highpass', freq: 6000, decay: 0.14, gain: 0.2 });
      tone(196, { type: 'triangle', decay: 0.18, gain: 0.25 });
      [72, 76, 79, 84].forEach((n, i) => mallet(n + up, { at: i * 0.065, gain: 0.2, decay: 0.35, echo: 0.3 }));
      bell(91 + up, { at: 0.3, gain: 0.17, decay: 0.5 });
      bell(96 + up, { at: 0.37, gain: 0.15, decay: 0.7, echo: 0.35 });
    },
    coin() {
      bell(88, { gain: 0.2, decay: 0.18 });
      bell(95, { at: 0.07, gain: 0.2, decay: 0.4 });
    },
    star() {
      duck(0.4, 0.7);
      [76, 79, 83, 86, 91].forEach((n, i) => bell(n, { at: i * 0.06, gain: 0.19, decay: 0.45, echo: 0.45 }));
      hiss({ at: 0.25, type: 'highpass', freq: 8000, attack: 0.1, decay: 0.5, gain: 0.09 });
    },
    nearMiss() {
      hiss({ type: 'bandpass', freq: 450, to: 3600, q: 1.6, attack: 0.1, decay: 0.22, gain: 0.55 });
      bell(93, { at: 0.08, gain: 0.11, decay: 0.2 });
    },
    crash(strength) {
      const g = clamp(strength / 16, 0.15, 1);
      tone(135, { to: 36, decay: 0.28, gain: 0.7 * g });
      hiss({ freq: 2600, to: 260, decay: 0.2 + g * 0.18, gain: 0.65 * g });
      if (g < 0.45) return;
      duck(0.5, 0.25);
      for (const f of [523, 787, 1187]) {
        tone(f * (0.92 + Math.random() * 0.16), { type: 'square', decay: 0.09 + Math.random() * 0.1, gain: 0.05 * g });
      }
      hiss({ at: 0.04, type: 'highpass', freq: 4200, decay: 0.35, gain: 0.18 * g });
    },
    thud() {
      tone(155, { to: 70, type: 'triangle', decay: 0.12, gain: 0.32 });
      hiss({ freq: 900, decay: 0.08, gain: 0.28 });
    },
    horn(level = 1) {
      if (!ctx) return;
      const t = ctx.currentTime;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.13 * level, t + 0.02);
      g.gain.setValueAtTime(0.13 * level, t + 0.28);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
      g.connect(filterNode('lowpass', 1900, 0.7, nodes.sfx));
      for (const f of [370, 371.5, 466, 468]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.connect(g);
        o.start(t);
        o.stop(t + 0.42);
      }
    },
    countdown(go) {
      if (go) [79, 84, 88].forEach((n) => bell(n, { gain: 0.18, decay: 0.6, echo: 0.3 }));
      else tone(523, { type: 'triangle', decay: 0.2, gain: 0.3 });
    },
    tick: () => tone(1500, { to: 1050, type: 'triangle', decay: 0.06, gain: 0.24 }),
    comboLost() {
      tone(440, { type: 'triangle', decay: 0.16, gain: 0.2 });
      tone(311, { at: 0.13, type: 'triangle', decay: 0.3, gain: 0.2 });
    },
    gameOver() {
      duck(0.2, 1.4);
      [76, 72, 69, 64].forEach((n, i) => mallet(n, { at: i * 0.17, gain: 0.24, decay: 0.5, echo: 0.3 }));
      for (const n of [48, 55, 60]) tone(hz(n), { at: 0.68, type: 'triangle', attack: 0.03, decay: 0.9, gain: 0.13 });
    },
    levelUp() {
      duck(0.25, 1.2);
      [60, 64, 67, 72, 76, 79].forEach((n, i) => mallet(n, { at: i * 0.065, gain: 0.2, decay: 0.3 }));
      for (const n of [72, 76, 79, 84]) bell(n, { at: 0.42, gain: 0.11, decay: 0.9, echo: 0.35 });
    },
  };
}
