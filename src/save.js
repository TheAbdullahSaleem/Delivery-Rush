import { VEHICLES, UPGRADES, PAINTS, TOKEN_COUNT } from './config.js';
import { platform } from './platform.js';
import { CHALLENGE_IDS } from './daily.js';

const KEY = 'deliveryRush3D.v1';

const blankUpgrades = () => Object.fromEntries(UPGRADES.map((u) => [u.id, 0]));

function defaults() {
  return {
    money: 0,
    xp: 0,
    owned: ['hatch'],
    selected: 'hatch',
    upgrades: Object.fromEntries(VEHICLES.map((v) => [v.id, blankUpgrades()])),
    paint: Object.fromEntries(VEHICLES.map((v, i) => [v.id, i % PAINTS.length])),
    tokens: [],
    onlineName: '',
    board: { shifts: [], online: { races: 0, wins: 0, best: 0 }, worldBest: 0 },
    daily: { day: -1, streak: 0, challengeDay: -1, challenges: [], deferred: false },
    stats: { deliveries: 0, shifts: 0, bestEarnings: 0, bestCombo: 0, bestDeliveries: 0, distance: 0 },
    settings: { sfx: 0.8, music: 0.45, quality: 'auto', time: 'auto', camera: 0, shake: true, muted: false,
      steer: 'slider', touchSize: 'normal', autoGas: null, swap: false, controlsChosen: false },
  };
}

const num = (v, fallback, min = 0, max = 1e12) =>
  Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;

/** Merge stored data over the defaults, discarding anything malformed. */
function sanitize(raw) {
  const d = defaults();
  if (!raw || typeof raw !== 'object') return d;
  d.money = Math.floor(num(raw.money, 0));
  d.xp = Math.floor(num(raw.xp, 0));
  if (Array.isArray(raw.owned)) {
    d.owned = VEHICLES.map((v) => v.id).filter((id) => id === 'hatch' || raw.owned.includes(id));
  }
  if (d.owned.includes(raw.selected)) d.selected = raw.selected;
  for (const v of VEHICLES) {
    for (const u of UPGRADES) {
      d.upgrades[v.id][u.id] = Math.floor(num(raw.upgrades?.[v.id]?.[u.id], 0, 0, u.max));
    }
    d.paint[v.id] = Math.floor(num(raw.paint?.[v.id], d.paint[v.id], 0, PAINTS.length - 1));
  }
  if (Array.isArray(raw.tokens)) {
    d.tokens = [...new Set(raw.tokens.filter((t) => Number.isInteger(t) && t >= 0 && t < TOKEN_COUNT))];
  }
  for (const k of Object.keys(d.stats)) d.stats[k] = num(raw.stats?.[k], 0);
  const s = raw.settings || {};
  d.settings.sfx = num(s.sfx, d.settings.sfx, 0, 1);
  d.settings.music = num(s.music, d.settings.music, 0, 1);
  if (['auto', 'low', 'medium', 'high'].includes(s.quality)) d.settings.quality = s.quality;
  if (['auto', 'day', 'sunset', 'night'].includes(s.time)) d.settings.time = s.time;
  d.settings.camera = Math.floor(num(s.camera, 0, 0, 2));
  if (typeof s.shake === 'boolean') d.settings.shake = s.shake;
  if (typeof s.muted === 'boolean') d.settings.muted = s.muted;
  if (typeof raw.onlineName === 'string') d.onlineName = raw.onlineName.slice(0, 40);
  const board = raw.board || {};
  if (Array.isArray(board.shifts)) {
    d.board.shifts = board.shifts
      .filter((e) => e && Number.isFinite(e.money) && e.money > 0)
      .map((e) => ({
        money: Math.round(num(e.money, 0)), deliveries: Math.floor(num(e.deliveries, 0, 0, 1e4)),
        vehicle: VEHICLES.some((v) => v.id === e.vehicle) ? e.vehicle : 'hatch', at: num(e.at, 0, 0, 1e15),
      }))
      .sort((a, b) => b.money - a.money)
      .slice(0, 5);
  } else if (d.stats.bestEarnings > 0) {
    // Players from before the leaderboard start with their best shift on it
    d.board.shifts = [{ money: Math.round(d.stats.bestEarnings), deliveries: d.stats.bestDeliveries, vehicle: d.selected, at: 1 }];
  }
  for (const k of ['races', 'wins', 'best']) d.board.online[k] = Math.floor(num(board.online?.[k], 0));
  d.board.worldBest = Math.floor(num(board.worldBest, 0, 0, 1e6));
  if (['slider', 'wheel', 'tilt'].includes(s.steer)) d.settings.steer = s.steer;
  if (['small', 'normal', 'large'].includes(s.touchSize)) d.settings.touchSize = s.touchSize;
  if (typeof s.autoGas === 'boolean') d.settings.autoGas = s.autoGas;
  if (typeof s.swap === 'boolean') d.settings.swap = s.swap;
  if (typeof s.controlsChosen === 'boolean') d.settings.controlsChosen = s.controlsChosen;
  const daily = raw.daily || {};
  d.daily.day = Math.floor(num(daily.day, -1, -1));
  d.daily.streak = Math.floor(num(daily.streak, 0, 0, 10000));
  d.daily.challengeDay = Math.floor(num(daily.challengeDay, -1, -1));
  d.daily.deferred = daily.deferred === true;
  if (Array.isArray(daily.challenges)) {
    d.daily.challenges = daily.challenges
      .filter((c) => c && CHALLENGE_IDS.includes(c.id) && Number.isFinite(c.target) && c.target > 0)
      .slice(0, 3)
      .map((c) => ({ id: c.id, target: c.target, progress: num(c.progress, 0, 0, c.target), done: c.done === true }));
  }
  return d;
}

function load() {
  try {
    return sanitize(JSON.parse(platform.getItem(KEY)));
  } catch {
    return defaults();
  }
}

export const save = {
  data: defaults(),

  /** Read stored progress (call once the platform is ready). */
  reload() {
    this.data = load();
  },

  write() {
    try {
      platform.setItem(KEY, JSON.stringify(this.data));
    } catch {
      // Storage can be unavailable (private mode, quota). The game still runs.
    }
  },

  reset() {
    const { settings } = this.data;
    this.data = defaults();
    this.data.settings = settings;
    this.write();
  },
};
