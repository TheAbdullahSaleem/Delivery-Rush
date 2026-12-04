// DOM layer: screens, HUD, garage, results and pop-up feedback.
import {
  VEHICLES, UPGRADES, PAINTS, JOB_TYPES, TOKEN_COUNT, COMBO_WINDOW,
  vehicleStats, upgradeCost, xpForLevel, levelFromXp, comboMultiplier,
} from './config.js';
import { save } from './save.js';
import { money, clock, clamp } from './util.js';

const $ = (id) => document.getElementById(id);
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
const icon = (name, extra = '') => `<svg class="i ${extra}"><use href="#i-${name}"/></svg>`;
/** Deliveries needed for one, two and three stars. */
const STAR_GOALS = [3, 7, 12];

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
      // A dot on the Garage buttons whenever something there is affordable
      const vehicle = VEHICLES.find((v) => v.id === d.selected);
      const upgrade = vehicle && d.owned.includes(vehicle.id) && UPGRADES.some((u) => {
        const lv = d.upgrades[vehicle.id][u.id];
        return lv < u.max && d.money >= upgradeCost(vehicle, u, lv);
      });
      const car = VEHICLES.some((v) => !d.owned.includes(v.id) && level >= v.level && d.money >= v.price);
      document.querySelectorAll('[data-action="garage"]').forEach((b) => b.classList.toggle('notify', Boolean(upgrade || car)));
    },

    /** The streak, today's challenges and tomorrow's bonus, wherever they are shown. */
    renderDaily(daily) {
      const list = daily.challenges();
      const done = list.filter((c) => c.done).length;
      const html = list.map((c) => `<li class="${c.done ? 'done' : ''}">
          <div class="row between"><span>${c.done ? '✓ ' : ''}${c.text}</span><b>${money(c.reward)}</b></div>
          <div class="bar"><i style="width:${(c.progress / c.target) * 100}%"></i></div></li>`).join('');
      document.querySelectorAll('[data-bind="challenges"]').forEach((e) => (e.innerHTML = html));
      document.querySelectorAll('[data-bind="streak"]').forEach((e) => (e.textContent = `Day ${Math.max(1, daily.streak)}`));
      document.querySelectorAll('[data-bind="challenge-count"]').forEach((e) => (e.textContent = `${done}/3`));
      document.querySelectorAll('[data-bind="tomorrow"]').forEach((e) => (e.textContent = money(daily.tomorrow)));
      const day = Math.max(1, daily.streak);
      const week = Math.floor((day - 1) / 7) * 7; // after a week, show the next one
      const days = [1, 2, 3, 4, 5, 6, 7].map((k) => {
        const n = week + k;
        const state = n < day || (n === day && daily.collected) ? 'got' : n === day ? 'today' : '';
        return `<i class="${state}"><small>Day ${n}</small>${money(daily.bonusFor(n))}</i>`;
      }).join('');
      document.querySelectorAll('[data-bind="days"]').forEach((e) => (e.innerHTML = days));
      $('r-daily').textContent = `Daily challenges ${done}/3 · come back tomorrow for ${money(daily.tomorrow)}`;
      const box = $('daily-bonus');
      if (!box.dataset.fresh) {
        box.classList.add('quiet');
        box.innerHTML = `<b>Day ${Math.max(1, daily.streak)} streak</b><span>Today's bonus is collected. Come back tomorrow for ${money(daily.tomorrow)}!</span>`;
        box.hidden = false;
      }
    },

    /** Opening the window by hand shows the streak, not a fresh payout. */
    clearBonus() {
      delete $('daily-bonus').dataset.fresh;
    },

    /** Today's login bonus, shown at the top of the daily window. */
    showBonus(bonus) {
      const el = $('daily-bonus');
      el.dataset.fresh = '1';
      el.classList.remove('quiet');
      el.innerHTML = `<b>+${money(bonus.amount)}</b><span>Your day ${bonus.streak} bonus is ready! Come back tomorrow for ${money(bonus.tomorrow)}.</span>`;
      el.hidden = false;
    },

    renderGarage(viewId) {
      const d = save.data;
      const level = levelFromXp(d.xp);
      const v = VEHICLES.find((x) => x.id === viewId);
      const owned = d.owned.includes(v.id);
      const up = d.upgrades[v.id];

      $('vehicle-tabs').innerHTML = VEHICLES.map((x) => {
        const has = d.owned.includes(x.id);
        const status = d.selected === x.id ? `${icon('check')}Driving` : has ? 'Owned' : level < x.level ? `${icon('lock')}Level ${x.level}` : money(x.price);
        return `<button class="tab ${x.id === v.id ? 'active' : ''} ${has ? 'owned' : ''}" data-action="view-vehicle" data-id="${x.id}">${x.name}<small>${status}</small></button>`;
      }).join('');

      $('v-name').textContent = v.name;
      $('v-blurb').textContent = v.blurb;
      const s = vehicleStats(v, up);
      const bars = [
        ['Top speed', s.speed / 37], ['Acceleration', s.accel / 29], ['Handling', (s.turn - 1.5) / 2.3],
        ['Toughness', s.armor / 4.2], ['Nitro', s.boostTime / 5.6], [`Cargo × ${s.cargo}`, s.cargo / 5],
      ];
      $('v-stats').innerHTML = bars.map(([name, value]) =>
        `<div class="stat"><span>${name}</span><div class="bar"><i style="width:${clamp(value, 0.06, 1) * 100}%"></i></div></div>`).join('');

      $('v-paint').innerHTML = PAINTS.map((c, i) =>
        `<button class="swatch ${d.paint[v.id] === i ? 'active' : ''}" style="background:${hex(c)}" data-action="paint" data-id="${i}" aria-label="Paint colour ${i + 1}"></button>`).join('');

      $('v-upgrades').innerHTML = !owned
        ? '<p class="hint">Buy this vehicle to upgrade it.</p>'
        : UPGRADES.map((u) => {
            const lv = up[u.id];
            const maxed = lv >= u.max;
            const cost = maxed ? 0 : upgradeCost(v, u, lv);
            const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('');
            return `<div class="upgrade"><div class="grow"><b>${u.name}</b><div class="hint">${u.desc}</div><div class="pips">${pips}</div></div>
              <button class="btn ${!maxed && d.money >= cost ? 'primary' : ''}" data-action="upgrade" data-id="${u.id}" ${maxed || d.money < cost ? 'disabled' : ''}>${maxed ? 'Max' : money(cost)}</button></div>`;
          }).join('');

      const action = $('v-action');
      action.disabled = false;
      if (d.selected === v.id) {
        action.textContent = 'Selected';
        action.disabled = true;
      } else if (owned) action.textContent = 'Select';
      else if (level < v.level) {
        action.textContent = `Level ${v.level} needed`;
        action.disabled = true;
      } else {
        action.textContent = `Buy ${money(v.price)}`;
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
      $('goal').style.display = freeRoam ? 'none' : '';
      $('coins').innerHTML = '';
    },

    hud(state, player, target) {
      set('hud-money', money(state.earnings));
      // Star goal: how many earned and how far to the next one
      const earned = STAR_GOALS.filter((n) => state.deliveries >= n).length;
      if (cache.get('stars') !== earned) {
        cache.set('stars', earned);
        $('goal').querySelectorAll('.i').forEach((el, i) => el.classList.toggle('on', i < earned));
      }
      set('hud-count', earned < 3 ? `${state.deliveries}/${STAR_GOALS[earned]}` : String(state.deliveries));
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
        set('combo-text', `Combo ${state.combo} · ×${next.toFixed(1)}`);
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
          return `<div class="order" data-job="${c.job.id}"><svg class="i" style="color:${t.css}"><use href="#i-box"/></svg>
            <div class="grow"><div class="row"><span>${c.job.drop.name}</span><b>${money(c.job.pay)}</b></div>
            <small></small><div class="bar"><i></i></div></div></div>`;
        }).join('');
      }
      const cards = $('orders').children;
      state.carried.forEach((c, i) => {
        const card = cards[i];
        if (!card) return;
        const left = c.par - c.age;
        const tag = `${JOB_TYPES[c.job.type].label} · ${left > 0 ? `tip ${Math.ceil(left)}s` : 'no tip'} · ${Math.round(c.condition * 100)}%`;
        const small = card.querySelector('small');
        if (small.textContent !== tag) small.textContent = tag;
        const bar = card.querySelector('.bar > i');
        bar.style.width = `${c.condition * 100}%`;
        bar.style.background = c.condition > 0.6 ? '#8fe394' : c.condition > 0.3 ? 'var(--yellow)' : 'var(--red)';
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

    setSound(muted) {
      document.body.classList.toggle('muted', muted);
    },

    keyHint(on) {
      $('keyhint').classList.toggle('show', on);
    },

    /** Coins burst from the middle of the screen and fly into the money counter. */
    coins(count) {
      const host = $('coins');
      const goal = $('hud-money').getBoundingClientRect();
      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.innerHTML = '<svg class="coin"><use href="#i-coin"/></svg>';
        const coin = el.firstChild;
        host.append(coin);
        const x = window.innerWidth / 2 + (Math.random() - 0.5) * 160;
        const y = window.innerHeight * 0.45 + (Math.random() - 0.5) * 100;
        const flight = coin.animate(
          [
            { transform: `translate(${window.innerWidth / 2}px, ${window.innerHeight * 0.55}px) scale(0.4)` },
            { transform: `translate(${x}px, ${y}px) scale(1.15)`, offset: 0.35 },
            { transform: `translate(${goal.left}px, ${goal.top}px) scale(0.7)` },
          ],
          { duration: 650 + i * 45, easing: 'cubic-bezier(0.4, 0, 0.7, 1)', fill: 'both' },
        );
        flight.onfinish = () => coin.remove();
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
      $('r-title').textContent = state.freeRoam ? 'Drive over' : ended ? 'Shift over' : "Time's up!";
      const rating = STAR_GOALS.filter((n) => state.deliveries >= n).length;
      $('r-rating').innerHTML = [0, 1, 2]
        .map((i) => `<svg class="i ${i < rating ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.22}s"><use href="#i-star"/></svg>`).join('');
      $('r-rating').title = 'Stars at 3, 7 and 12 deliveries';
      $('r-best').classList.toggle('show', isBest);
      $('r-deliveries').textContent = state.deliveries;
      $('r-combo').textContent = state.bestCombo;
      $('r-near').textContent = state.nearMisses;
      $('r-stars').textContent = state.stars;
      const unlocked = VEHICLES.filter((v) => v.level > levelBefore && v.level <= level).map((v) => v.name);
      const nextStar = STAR_GOALS[rating];
      $('r-unlock').textContent = unlocked.length
        ? `Level up! New in the garage: ${unlocked.join(', ')}`
        : level > levelBefore ? 'Level up!'
        : nextStar ? `Make ${nextStar} deliveries for ${rating + 1} star${rating ? 's' : ''}` : 'Three-star shift!';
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
