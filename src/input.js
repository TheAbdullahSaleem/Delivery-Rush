import { clamp } from './util.js';

const KEYS = {
  up: ['KeyW', 'ArrowUp'],
  down: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  handbrake: ['Space'],
  boost: ['ShiftLeft', 'ShiftRight'],
};

/** Pointer capture is a nicety; some browsers throw if the touch already ended. */
const capture = (element, id) => {
  try {
    element.setPointerCapture?.(id);
  } catch {
    // ignore
  }
};

/** Merges keyboard and touch state into one set of driving controls. */
export function createInput(handlers) {
  const held = new Set();
  const touch = { gas: false, brake: false, drift: false, boost: false, horn: false, steer: 0 };
  const any = (name) => KEYS[name].some((code) => held.has(code));

  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
      if (e.code !== 'Escape') return;
    }
    const scrollKey = e.code === 'Space' || e.code.startsWith('Arrow');
    // Space still needs to activate a focused menu button
    if (scrollKey && (handlers.isDriving() || !(e.target instanceof HTMLButtonElement))) e.preventDefault();
    held.add(e.code);
    if (!e.repeat) handlers.press(e.code, e);
  });
  window.addEventListener('keyup', (e) => {
    held.delete(e.code);
    // Prevent Space from "clicking" whichever button still has focus.
    if (e.code === 'Space' && handlers.isDriving()) e.preventDefault();
  });

  const releaseAll = () => {
    held.clear();
    for (const k of ['gas', 'brake', 'drift', 'boost', 'horn']) touch[k] = false;
    touch.steer = 0;
    document.querySelectorAll('.touch-btn.on').forEach((b) => b.classList.remove('on'));
    const knob = document.getElementById('steer-knob');
    if (knob) knob.style.transform = '';
    wheelPointer = null;
    turnWheel(0, true);
  };
  window.addEventListener('blur', releaseAll);
  window.addEventListener('wheel', (e) => {
    if (!e.target.closest?.('.garage-scroll, .scroll, .dialog, #menu')) e.preventDefault();
  }, { passive: false });

  // --- Touch buttons (each tracks its own pointers so multi-touch works) ---
  for (const btn of document.querySelectorAll('[data-touch]')) {
    const name = btn.dataset.touch;
    const pointers = new Set();
    const update = () => {
      touch[name] = pointers.size > 0;
      btn.classList.toggle('on', touch[name]);
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      capture(btn, e.pointerId);
      pointers.add(e.pointerId);
      update();
      if (name === 'horn') handlers.press('KeyH', e);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      btn.addEventListener(type, (e) => {
        pointers.delete(e.pointerId);
        update();
      });
    }
  }

  // --- Analog steering pad ---
  const pad = document.getElementById('steer-pad');
  const knob = document.getElementById('steer-knob');
  let steerPointer = null;
  const steerTo = (e) => {
    const r = pad.getBoundingClientRect();
    const x = clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 0.34), -1, 1);
    touch.steer = Math.abs(x) < 0.08 ? 0 : x;
    knob.style.transform = `translateX(${x * r.width * 0.3}px)`;
  };
  pad.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    steerPointer = e.pointerId;
    capture(pad, e.pointerId);
    steerTo(e);
  });
  pad.addEventListener('pointermove', (e) => {
    if (e.pointerId === steerPointer) steerTo(e);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    pad.addEventListener(type, (e) => {
      if (e.pointerId !== steerPointer) return;
      steerPointer = null;
      touch.steer = 0;
      knob.style.transform = '';
    });
  }

  // --- Steering wheel: drag around it like a real wheel ---
  const wheel = document.getElementById('steer-wheel');
  const wheelArt = wheel.firstElementChild;
  let wheelPointer = null;
  let wheelAngle = 0;
  let lastAngle = 0;
  const LOCK = 2.1; // radians either way, a little over a third of a turn
  const angleOf = (e) => {
    const r = wheel.getBoundingClientRect();
    // Measured from straight up, clockwise positive
    return Math.atan2(e.clientX - (r.left + r.width / 2), (r.top + r.height / 2) - e.clientY);
  };
  function turnWheel(angle, spring = false) {
    wheelAngle = clamp(angle, -LOCK, LOCK);
    const steer = clamp(wheelAngle / 1.5, -1, 1);
    if (mode === 'wheel') touch.steer = Math.abs(steer) < 0.04 ? 0 : steer;
    wheelArt.style.transition = spring ? 'transform 0.18s ease-out' : 'none';
    wheelArt.style.transform = `rotate(${wheelAngle}rad)`;
  }
  wheel.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    wheelPointer = e.pointerId;
    capture(wheel, e.pointerId);
    lastAngle = angleOf(e);
  });
  wheel.addEventListener('pointermove', (e) => {
    if (e.pointerId !== wheelPointer) return;
    const now = angleOf(e);
    let delta = now - lastAngle;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    lastAngle = now;
    turnWheel(wheelAngle + delta);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    wheel.addEventListener(type, (e) => {
      if (e.pointerId !== wheelPointer) return;
      wheelPointer = null;
      turnWheel(0, true); // springs back to centre
    });
  }

  // --- Tilt steering from the device's orientation sensor ---
  let tiltRaw = 0;
  let tiltZero = 0;
  let tiltSeen = false;
  let tiltListening = false;
  const onTilt = (e) => {
    if (e.beta == null && e.gamma == null) return;
    const turned = (((screen.orientation?.angle ?? window.orientation ?? 0) % 360) + 360) % 360;
    // Held sideways the phone turns like a wheel around its long edge (beta);
    // upright, it leans left and right (gamma)
    tiltRaw = turned === 90 ? e.beta : turned === 270 ? -e.beta : e.gamma;
    tiltSeen = true;
  };
  const tiltSteer = () => {
    const t = tiltRaw - tiltZero;
    if (Math.abs(t) < 3) return 0;
    return clamp((t - Math.sign(t) * 3) / 24, -1, 1);
  };
  const calibrate = () => {
    tiltZero = clamp(tiltRaw, -40, 40);
  };
  document.getElementById('tilt-center').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    calibrate();
  });

  let mode = 'slider';
  let autoGas = false;

  return {
    releaseAll,
    calibrate,

    setOptions(options) {
      mode = options.mode;
      autoGas = options.autoGas;
      touch.steer = 0;
    },

    /**
     * Starts listening to the tilt sensor. Must be called from a tap or click,
     * because iPhones ask permission. Resolves false if no readings arrive.
     */
    enableTilt() {
      const ask = window.DeviceOrientationEvent?.requestPermission;
      const permission = typeof ask === 'function'
        ? ask.call(window.DeviceOrientationEvent).then((r) => r === 'granted', () => false)
        : Promise.resolve(true);
      return permission.then((granted) => {
        if (!granted) return false;
        if (!tiltListening) window.addEventListener('deviceorientation', onTilt);
        tiltListening = true;
        if (tiltSeen) return true;
        return new Promise((done) => setTimeout(() => done(tiltSeen), 1200));
      });
    },

    read() {
      const steerKeys = (any('right') ? 1 : 0) - (any('left') ? 1 : 0);
      const steerTouch = mode === 'tilt' ? tiltSteer() : touch.steer;
      // Auto accelerate only applies to the on-screen controls
      const cruise = autoGas && document.body.classList.contains('touch') && !touch.brake && !any('down');
      return {
        throttle: any('up') || touch.gas || cruise ? 1 : 0,
        brake: any('down') || touch.brake ? 1 : 0,
        steer: clamp(steerKeys + steerTouch, -1, 1), // +1 = right
        handbrake: any('handbrake') || touch.drift,
        boost: any('boost') || touch.boost,
      };
    },
  };
}
