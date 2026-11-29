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

  return {
    releaseAll,
    read() {
      const steerKeys = (any('right') ? 1 : 0) - (any('left') ? 1 : 0);
      return {
        throttle: any('up') || touch.gas ? 1 : 0,
        brake: any('down') || touch.brake ? 1 : 0,
        steer: clamp(steerKeys + touch.steer, -1, 1), // +1 = right
        handbrake: any('handbrake') || touch.drift,
        boost: any('boost') || touch.boost,
      };
    },
  };
}
