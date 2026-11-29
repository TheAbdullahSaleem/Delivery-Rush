// All sound is synthesised with the Web Audio API, so there are no asset downloads.
import { clamp } from './util.js';

const NOTE = (n) => 440 * 2 ** ((n - 69) / 12);

export function createAudio() {
  let ctx = null;
  let master, sfxBus, musicBus, noise, engine, skid, boostNoise;
  const volume = { sfx: 0.8, music: 0.45 };
  let muted = false;
  let siteMuted = false;
  let musicTimer = 0;
  let step = 0;
  let nextNote = 0;
  let intensity = 0;

  const gainNode = (value, out) => {
    const g = ctx.createGain();
    g.gain.value = value;
    g.connect(out);
    return g;
  };

  const loopNoise = (type, frequency, q) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = gainNode(0, sfxBus);
    src.connect(filter).connect(gain);
    src.start();
    return { gain, filter };
  };

  /** One enveloped oscillator note. */
  const tone = (freq, { at = 0, dur = 0.2, type = 'triangle', gain = 0.25, slide = 0, bus = sfxBus } = {}) => {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus);
    o.start(t);
    o.stop(t + dur + 0.05);
  };

  const burst = ({ at = 0, dur = 0.3, frequency = 900, type = 'lowpass', gain = 0.5, bus = sfxBus } = {}) => {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(g).connect(bus);
    src.start(t, Math.random());
    src.stop(t + dur + 0.05);
  };

  // --- Procedural soundtrack: four-chord loop ---------------------------
  const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  const MELODY = [0, -1, 2, 1, -1, 0, 2, -1, 1, 2, -1, 0, 1, -1, 2, 1];

  const schedule = () => {
    if (!ctx || ctx.state !== 'running') return;
    const beat = 60 / (108 + intensity * 24) / 4;
    if (nextNote < ctx.currentTime) nextNote = ctx.currentTime + 0.05;
    while (nextNote < ctx.currentTime + 0.25) {
      const at = nextNote - ctx.currentTime;
      const chord = CHORDS[Math.floor(step / 16) % 4];
      const s = step % 16;
      if (volume.music > 0 && !muted && !siteMuted) {
        if (s % 4 === 0) tone(110, { at, dur: 0.14, type: 'sine', gain: 0.5, slide: 0.4, bus: musicBus });
        if (s % 8 === 4) burst({ at, dur: 0.12, frequency: 1800, type: 'highpass', gain: 0.22, bus: musicBus });
        if (s % 2 === 1) burst({ at, dur: 0.035, frequency: 7000, type: 'highpass', gain: 0.13, bus: musicBus });
        if ([0, 3, 6, 8, 11, 14].includes(s)) {
          tone(NOTE(chord[0] - 12), { at, dur: beat * 1.8, type: 'triangle', gain: 0.36, bus: musicBus });
        }
        if (s === 2 || s === 10) {
          for (const n of chord) tone(NOTE(n), { at, dur: beat * 3, type: 'square', gain: 0.045, bus: musicBus });
        }
        const m = MELODY[s];
        if (m >= 0 && Math.floor(step / 64) % 2 === 1) {
          tone(NOTE(chord[m] + 12), { at, dur: beat * 1.5, type: 'sine', gain: 0.14, bus: musicBus });
        }
      }
      step++;
      nextNote += beat;
    }
  };

  const unlock = () => {
    if (ctx) {
      if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const compressor = ctx.createDynamicsCompressor();
    compressor.connect(ctx.destination);
    master = gainNode(muted || siteMuted ? 0 : 1, compressor);
    sfxBus = gainNode(volume.sfx, master);
    musicBus = gainNode(volume.music * 0.55, master);

    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // Engine: two detuned oscillators through a low-pass filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500;
    const gain = gainNode(0, sfxBus);
    filter.connect(gain);
    const oscs = [['sawtooth', 1], ['square', 0.5]].map(([type, ratio]) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = 50 * ratio;
      o.connect(filter);
      o.start();
      return { o, ratio };
    });
    engine = { oscs, filter, gain };
    skid = loopNoise('bandpass', 1900, 5);
    boostNoise = loopNoise('lowpass', 700, 1);
    musicTimer = window.setInterval(schedule, 60);
  };

  const set = (param, value, rate = 0.05) => param.setTargetAtTime(value, ctx.currentTime, rate);

  return {
    unlock,

    setVolumes(sfx, music) {
      volume.sfx = sfx;
      volume.music = music;
      if (!ctx) return;
      set(sfxBus.gain, sfx);
      set(musicBus.gain, music * 0.55);
    },

    toggleMute() {
      muted = !muted;
      if (ctx) set(master.gain, muted || siteMuted ? 0 : 1);
      return muted;
    },

    setPlatformMute(value) {
      siteMuted = value;
      if (ctx) set(master.gain, muted || siteMuted ? 0 : 1);
    },

    setIntensity(v) {
      intensity = v;
    },

    suspend() {
      ctx?.suspend();
    },
    resume() {
      if (ctx?.state === 'suspended') ctx.resume();
    },
    dispose() {
      clearInterval(musicTimer);
      ctx?.close();
    },

    /** Continuous engine, skid and boost sounds. `on` is false outside gameplay. */
    drive(on, { speed = 0, top = 25, throttle = 0, drift = 0, boosting = false, pitch = 1 } = {}) {
      if (!ctx) return;
      const ratio = clamp(Math.abs(speed) / top, 0, 1.4);
      const gears = 4;
      const g = Math.min(gears - 1, Math.floor(ratio * gears));
      const rev = ratio * gears - g;
      const freq = (48 + rev * 46 + g * 14) * pitch;
      for (const { o, ratio: r } of engine.oscs) set(o.frequency, freq * r, 0.06);
      set(engine.filter.frequency, 260 + rev * 500 + throttle * 450 + (pitch > 1.5 ? 600 : 0), 0.08);
      set(engine.gain.gain, on ? 0.055 + throttle * 0.045 + ratio * 0.02 : 0, 0.08);
      set(skid.gain.gain, on ? clamp(drift, 0, 1) * 0.2 : 0);
      set(boostNoise.gain.gain, on && boosting ? 0.35 : 0);
    },

    click: () => tone(620, { dur: 0.07, type: 'square', gain: 0.09, slide: 1.5 }),
    hover: () => tone(900, { dur: 0.035, gain: 0.05 }),
    denied: () => tone(180, { dur: 0.2, type: 'square', gain: 0.12, slide: 0.7 }),
    pickup() {
      [72, 76, 79].forEach((n, i) => tone(NOTE(n), { at: i * 0.06, dur: 0.18, gain: 0.28 }));
      burst({ dur: 0.08, frequency: 3000, type: 'highpass', gain: 0.2 });
    },
    deliver(combo) {
      const up = Math.min(combo - 1, 7);
      [72, 76, 79, 84].forEach((n, i) => tone(NOTE(n + up), { at: i * 0.075, dur: 0.3, type: 'square', gain: 0.13 }));
      [88, 91, 96].forEach((n, i) => tone(NOTE(n + up), { at: 0.35 + i * 0.05, dur: 0.22, type: 'sine', gain: 0.2 }));
    },
    coin() {
      tone(NOTE(88), { dur: 0.08, type: 'square', gain: 0.1 });
      tone(NOTE(95), { at: 0.07, dur: 0.25, type: 'square', gain: 0.1 });
    },
    star() {
      [79, 83, 86, 91, 95].forEach((n, i) => tone(NOTE(n), { at: i * 0.05, dur: 0.25, type: 'sine', gain: 0.25 }));
    },
    nearMiss: () => {
      burst({ dur: 0.28, frequency: 1400, type: 'bandpass', gain: 0.45 });
      tone(NOTE(84), { at: 0.05, dur: 0.12, gain: 0.15 });
    },
    crash(strength) {
      const g = clamp(strength / 22, 0.15, 1);
      burst({ dur: 0.22 + g * 0.25, frequency: 500 + g * 900, gain: 0.85 * g });
      tone(90, { dur: 0.22, type: 'sine', gain: 0.55 * g, slide: 0.4 });
    },
    thud: () => {
      burst({ dur: 0.12, frequency: 600, gain: 0.35 });
      tone(160, { dur: 0.1, type: 'square', gain: 0.1, slide: 0.5 });
    },
    horn(level = 1) {
      tone(370, { dur: 0.35, type: 'square', gain: 0.13 * level });
      tone(466, { dur: 0.35, type: 'square', gain: 0.13 * level });
    },
    countdown: (go) => tone(go ? 880 : 440, { dur: go ? 0.45 : 0.18, type: 'square', gain: 0.18 }),
    tick: () => tone(1100, { dur: 0.09, type: 'square', gain: 0.13 }),
    comboLost: () => tone(330, { dur: 0.3, type: 'triangle', gain: 0.2, slide: 0.5 }),
    gameOver() {
      [72, 67, 64, 60].forEach((n, i) => tone(NOTE(n), { at: i * 0.18, dur: 0.4, type: 'square', gain: 0.13 }));
    },
    levelUp() {
      [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => tone(NOTE(n), { at: i * 0.07, dur: 0.35, gain: 0.25 }));
    },
  };
}
