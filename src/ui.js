// DOM layer: screens, HUD, garage, results and pop-up feedback.
import {
  VEHICLES, UPGRADES, PAINTS, JOB_TYPES, TOKEN_COUNT, COMBO_WINDOW,
  vehicleStats, upgradeCost, xpForLevel, levelFromXp, comboMultiplier,
} from './config.js';
import { save } from './save.js';
import { money, clock, clamp } from './util.js';

const $ = (id) => document.getElementById(id);
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;

export function createUI() {
  const screens = [...document.querySelectorAll('.screen')];
  const cache = new Map();
  /** Only touch the DOM when a value actually changes. */
  const set = (id, value, prop = 'textContent') => {
    const key = id + prop;
    if (cache.get(key) === value) return;
    cache.set(key, value);
    if (prop === 'width') $(id).style.width = value;
    else $(id)[prop] = value;
  };
  let toastTimer = 0;
  let ordersKey = '';

  const ui = {
    /** Show exactly the listed screens. */
    show(...ids) {
      for (const s of screens) s.classList.toggle('show', ids.includes(s.id));
      const top = ids[ids.length - 1];
      document.activeElement?.blur?.();
      if (top && matchMedia('(pointer: fine)').matches) {
        // Focus the main button so the menus work from the keyboard
        setTimeout(() => $(top).querySelector('.btn.primary')?.focus({ preventScroll: true }), 60);
      }
    },
    isShown: (id) => $(id).classList.contains('show'),
    setDriving(on) {
      $('hud').classList.toggle('show', on);
      document.body.classList.toggle('driving', on);
    },

    refreshCareer() {
      const d = save.data;
      const level = levelFromXp(d.xp);
      const from = xpForLevel(level);
      const to = xpForLevel(level + 1);
      const fill = (name, fn) => document.querySelectorAll(`[data-bind="${name}"]`).forEach(fn);
      fill('level', (e) => (e.textContent = level));
      fill('bank', (e) => (e.textContent = money(d.money)));
      fill('xpbar', (e) => (e.style.width = `${((d.xp - from) / (to - from)) * 100}%`));
      fill('xptext', (e) => (e.textContent = `${(to - d.xp).toLocaleString('en-US')} XP to level ${level + 1}`));
      fill('best', (e) => (e.textContent = money(d.stats.bestEarnings)));
      fill('totaldeliveries', (e) => (e.textContent = d.stats.deliveries));
      fill('startotal', (e) => (e.textContent = `${d.tokens.length}/${TOKEN_COUNT}`));
    },

    renderGarage(viewId) {
      const d = save.data;
      const level = levelFromXp(d.xp);
      const v = VEHICLES.find((x) => x.id === viewId);
      const owned = d.owned.includes(v.id);
      const up = d.upgrades[v.id];

      $('vehicle-tabs').innerHTML = VEHICLES.map((x) => {
        const has = d.owned.includes(x.id);
        const status = d.selected === x.id ? 'Your ride' : has ? 'Owned' : level < x.level ? `Level ${x.level}` : money(x.price);
        return `<button class="tab ${x.id === v.id ? 'active' : ''} ${has ? 'owned' : ''}" data-action="view-vehicle" data-id="${x.id}">${x.name}<small>${status}</small></button>`;
      }).join('');

      $('v-name').textContent = v.name;
      $('v-blurb').textContent = v.blurb;
      const s = vehicleStats(v, up);
      const bars = [
        ['Top speed', s.speed / 51], ['Acceleration', s.accel / 38], ['Handling', (s.turn - 1.5) / 2.3],
        ['Toughness', s.armor / 4.2], ['Nitro', s.boostTime / 5.6], [`Cargo × ${s.cargo}`, s.cargo / 5],
      ];
      $('v-stats').innerHTML = bars.map(([name, value]) =>
        `<div class="stat"><span>${name}</span><div class="bar"><i style="width:${clamp(value, 0.06, 1) * 100}%"></i></div></div>`).join('');

      $('v-paint').innerHTML = PAINTS.map((c, i) =>
        `<button class="swatch ${d.paint[v.id] === i ? 'active' : ''}" style="background:${hex(c)}" data-action="paint" data-id="${i}" aria-label="Paint colour ${i + 1}"></button>`).join('');

      $('v-upgrades').innerHTML = !owned
        ? '<p class="hint">Buy it first, then you can upgrade it.</p>'
        : UPGRADES.map((u) => {
            const lv = up[u.id];
            const maxed = lv >= u.max;
            const cost = maxed ? 0 : upgradeCost(v, u, lv);
            const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('');
            return `<div class="upgrade"><div class="grow"><b>${u.name}</b><div class="hint">${u.desc}</div><div class="pips">${pips}</div></div>
              <button class="btn small ${!maxed && d.money >= cost ? 'primary' : ''}" data-action="upgrade" data-id="${u.id}" ${maxed || d.money < cost ? 'disabled' : ''}>${maxed ? 'MAX' : money(cost)}</button></div>`;
          }).join('');

      const action = $('v-action');
      action.disabled = false;
      if (d.selected === v.id) {
        action.textContent = 'Your ride';
        action.disabled = true;
      } else if (owned) action.textContent = 'Drive this one';
      else if (level < v.level) {
        action.textContent = `Needs level ${v.level}`;
        action.disabled = true;
      } else {
        action.textContent = `Buy for ${money(v.price)}`;
        action.disabled = d.money < v.price;
      }
      this.refreshCareer();
    },

    // ---------------- HUD ----------------
    resetHud(freeRoam) {
      cache.clear();
      ordersKey = '';
      $('orders').innerHTML = '';
      $('popups').innerHTML = '';
      $('toast').classList.remove('show');
      $('countdown').textContent = '';
      $('combo').classList.remove('show');
      $('hud-timer').classList.remove('low', 'gain');
      $('hud-timer').style.display = freeRoam ? 'none' : '';
    },

    hud(state, player, target) {
      set('hud-money', money(state.earnings));
      set('hud-count', `${state.deliveries} delivered, ${state.carried.length} of ${state.capacity} on board`);
      if (!state.freeRoam) {
        set('hud-time', clock(state.timeLeft));
        $('hud-timer').classList.toggle('low', state.active && state.timeLeft < 11);
      }
      set('hud-speed', String(Math.round(player.speed * 4.2)));
      set('nitro-bar', `${Math.round(player.boost * 100)}%`, 'width');

      const showCombo = state.combo > 0 && state.comboTime > 0;
      $('combo').classList.toggle('show', showCombo);
      if (showCombo) {
        const next = comboMultiplier(state.combo + 1);
        set('combo-text', `Combo ${state.combo}, next pays ×${next.toFixed(1)}`);
        set('combo-bar', `${(state.comboTime / COMBO_WINDOW) * 100}%`, 'width');
      }

      $('target').classList.toggle('hidden', !target);
      if (target) {
        set('target-label', `${target.drop ? 'Deliver to' : 'Pick up at'} ${target.spot.name}`);
        set('target-dist', `${Math.round(target.distance)} m`);
      }

      const key = state.carried.map((c) => c.job.id).join();
      if (key !== ordersKey) {
        ordersKey = key;
        $('orders').innerHTML = state.carried.map((c) => {
          const t = JOB_TYPES[c.job.type];
          return `<div class="order" style="border-color:${t.css}" data-job="${c.job.id}">
            <div class="row"><span>${c.job.drop.name}</span><b class="gold">${money(c.job.pay)}</b></div>
            <small></small><div class="bar"><i></i></div></div>`;
        }).join('');
      }
      const cards = $('orders').children;
      state.carried.forEach((c, i) => {
        const card = cards[i];
        if (!card) return;
        const left = c.par - c.age;
        const tag = `${JOB_TYPES[c.job.type].label}, ${left > 0 ? `tip for ${Math.ceil(left)}s` : 'no tip'}, ${Math.round(c.condition * 100)}% ok`;
        const small = card.querySelector('small');
        if (small.textContent !== tag) small.textContent = tag;
        const bar = card.querySelector('i');
        bar.style.width = `${c.condition * 100}%`;
        bar.style.background = c.condition > 0.6 ? 'var(--green)' : c.condition > 0.3 ? 'var(--gold)' : 'var(--red)';
      });
    },

    popup(title, subtitle = '', small = false) {
      const el = document.createElement('div');
      el.className = `popup${small ? ' small' : ''}`;
      const b = document.createElement('b');
      b.textContent = title;
      const span = document.createElement('span');
      span.textContent = subtitle;
      el.append(b, span);
      const host = $('popups');
      // A newer message replaces an older one of the same size
      host.querySelectorAll(small ? '.popup.small' : '.popup:not(.small)').forEach((n) => n.remove());
      host.append(el);
      el.addEventListener('animationend', () => el.remove());
    },

    toast(text, seconds = 2.8) {
      const el = $('toast');
      el.textContent = text;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), seconds * 1000);
    },

    countdown(text) {
      const el = $('countdown');
      el.textContent = text;
      el.classList.remove('tick');
      if (text) {
        void el.offsetWidth; // restart the animation
        el.classList.add('tick');
      }
    },

    bumpMoney() {
      const el = $('hud-money').parentElement;
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    },

    hurt() {
      const el = $('vignette');
      el.classList.remove('hurt');
      void el.offsetWidth;
      el.classList.add('hurt');
    },

    speedLines(amount) {
      const value = amount.toFixed(1);
      if (cache.get('lines') === value) return;
      cache.set('lines', value);
      $('speedlines').style.opacity = value;
    },

    // ---------------- Results ----------------
    results(state, { isBest, levelBefore, ended }) {
      const level = levelFromXp(save.data.xp);
      $('r-title').textContent = state.freeRoam ? 'Nice drive' : ended ? 'Clocked out' : "Time's up";
      const rating = state.deliveries >= 12 ? 3 : state.deliveries >= 7 ? 2 : state.deliveries >= 3 ? 1 : 0;
      $('r-rating').innerHTML = [0, 1, 2]
        .map((i) => `<i class="${i < rating ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.22}s">★</i>`).join('');
      $('r-rating').title = 'Stars at 3, 7 and 12 deliveries';
      $('r-best').classList.toggle('show', isBest);
      $('r-deliveries').textContent = state.deliveries;
      $('r-combo').textContent = state.bestCombo;
      $('r-near').textContent = state.nearMisses;
      $('r-stars').textContent = state.stars;
      const unlocked = VEHICLES.filter((v) => v.level > levelBefore && v.level <= level).map((v) => v.name);
      const nextStar = [3, 7, 12][rating];
      $('r-unlock').textContent = unlocked.length
        ? `You levelled up. New in the garage: ${unlocked.join(', ')}.`
        : level > levelBefore ? 'You levelled up.'
        : nextStar ? `${nextStar} deliveries in one shift gets you ${rating + 1} star${rating ? 's' : ''}.` : 'Three stars. Great shift.';
      this.refreshCareer();

      // Count the earnings up
      const el = $('r-earn');
      const start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / 900, 0, 1);
        el.textContent = money(state.earnings * (1 - (1 - t) ** 3));
        if (t < 1) requestAnimationFrame(step);
      };
      el.textContent = money(0);
      requestAnimationFrame(step);
    },

    loaded() {
      $('loading').classList.add('done');
    },

    fail(message) {
      $('loading-text').textContent = message;
      document.querySelector('.loader')?.remove();
    },
  };
  return ui;
}
