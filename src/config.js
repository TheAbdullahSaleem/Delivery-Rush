// Central tuning values. Distances are in world units (~metres), times in seconds.

export const BLOCKS = 7;
export const CELL = 60;
export const ROAD = 14;
export const HALF = (BLOCKS * CELL) / 2;
export const SIDEWALK = 4;
export const CURB_H = 0.16;
export const LANE = 3.4;
export const WORLD_EDGE = HALF + ROAD / 2 + 7; // barrier position

export const roadCoord = (i) => -HALF + i * CELL;

// R residential, P park, C shops, D downtown, Z plaza, W warehouse depot
export const CITY_MAP = [
  'RRCCCRR',
  'RPCDCPR',
  'CCDDDCC',
  'CDDZDDC',
  'CCDDDCC',
  'RPCWCPR',
  'RRCCCRR',
];

export const VEHICLES = [
  {
    id: 'hatch', name: 'Zippy Hatch', blurb: 'The trusty first ride. Nimble enough, forgiving enough.',
    level: 1, price: 0, speed: 18, accel: 10.5, turn: 2.35, grip: 9, armor: 1.0, cargo: 1,
    length: 4.0, width: 2.1, boost: 1.0, engine: 1.0,
  },
  {
    id: 'scooter', name: 'Dash Scooter', blurb: 'Tiny, twitchy and quick off the line. Handle crashes with care.',
    level: 2, price: 400, speed: 20.2, accel: 15.8, turn: 3.0, grip: 10, armor: 0.65, cargo: 1,
    length: 2.4, width: 1.0, boost: 1.0, engine: 1.7,
  },
  {
    id: 'pickup', name: 'Haul Pickup', blurb: 'Carry two orders at once and shrug off fender benders.',
    level: 3, price: 1200, speed: 20.9, accel: 12, turn: 2.3, grip: 8.5, armor: 1.45, cargo: 2,
    length: 4.8, width: 2.25, boost: 1.1, engine: 0.85,
  },
  {
    id: 'truck', name: 'Big Mover', blurb: 'Three orders in the back. Heavy, steady, nearly unbreakable.',
    level: 4, price: 2800, speed: 20.2, accel: 10.1, turn: 2.1, grip: 9.5, armor: 2.1, cargo: 3,
    length: 5.8, width: 2.4, boost: 1.2, engine: 0.7,
  },
  {
    id: 'gt', name: 'Velocity GT', blurb: 'A courier with a racing licence. Very fast, very drifty.',
    level: 5, price: 5000, speed: 26.6, accel: 16.5, turn: 2.6, grip: 7.5, armor: 1.0, cargo: 2,
    length: 4.4, width: 2.2, boost: 1.25, engine: 1.25,
  },
  {
    id: 'comet', name: 'Comet EV', blurb: 'Next-generation electric hauler. The best of everything.',
    level: 7, price: 9000, speed: 28.8, accel: 19.5, turn: 2.75, grip: 10, armor: 1.5, cargo: 3,
    length: 4.6, width: 2.25, boost: 1.4, engine: 2.1,
  },
];

export const PAINTS = [0xff5a4e, 0xffb21e, 0x2fbf71, 0x1fa8e0, 0x7a5cff, 0xff6fb5, 0xf2f4f8, 0x2b3042];

export const UPGRADES = [
  { id: 'engine', name: 'Engine', desc: 'Higher top speed and sharper acceleration', max: 5, base: 180 },
  { id: 'handling', name: 'Handling', desc: 'Tighter turning and more tyre grip', max: 5, base: 150 },
  { id: 'armor', name: 'Suspension', desc: 'Packages take less damage in crashes', max: 5, base: 130 },
  { id: 'boost', name: 'Nitro', desc: 'Longer boost that recharges faster', max: 5, base: 160 },
  { id: 'cargo', name: 'Cargo Rack', desc: 'Carry one more order per level', max: 2, base: 700 },
];

export function upgradeCost(vehicle, upgrade, level) {
  const tier = 1 + VEHICLES.indexOf(vehicle) * 0.3;
  return Math.round((upgrade.base * (level + 1) * tier) / 10) * 10;
}

export function vehicleStats(vehicle, up) {
  return {
    speed: vehicle.speed * (1 + 0.055 * up.engine),
    accel: vehicle.accel * (1 + 0.09 * up.engine),
    turn: vehicle.turn * (1 + 0.05 * up.handling),
    grip: vehicle.grip * (1 + 0.08 * up.handling),
    armor: vehicle.armor * (1 + 0.2 * up.armor),
    boostTime: 2.2 * vehicle.boost * (1 + 0.16 * up.boost),
    boostRegen: 0.035 * (1 + 0.22 * up.boost),
    cargo: vehicle.cargo + up.cargo,
  };
}

/** Total XP required to reach a driver level (level 1 = 0). */
export const xpForLevel = (level) => 200 * (level - 1) * level;

export function levelFromXp(xp) {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  return level;
}

export const JOB_TYPES = {
  standard: { label: 'Standard', color: 0xffb21e, css: '#ffb21e', pay: 1.0, damage: 1.0 },
  express: { label: 'Express', color: 0xff4fa3, css: '#ff4fa3', pay: 1.55, damage: 1.0 },
  fragile: { label: 'Fragile', color: 0x35d6ff, css: '#35d6ff', pay: 1.45, damage: 2.2 },
  gold: { label: 'Golden', color: 0xfff066, css: '#ffe14d', pay: 2.5, damage: 1.0 },
};
export const OVERTIME_SECONDS = 30;

export const TOKEN_VALUE = 50;
export const TOKEN_COUNT = 25;
export const TOKEN_BONUS = 1500;
export const SHIFT_TIME = 90;
export const COMBO_WINDOW = 45;
export const PICKUP_BONUS = 6;
export const comboMultiplier = (combo) => Math.min(2.5, 1 + 0.2 * Math.max(0, combo - 1));
