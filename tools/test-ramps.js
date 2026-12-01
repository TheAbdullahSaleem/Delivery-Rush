// Jump ramps: every ramp launches, lands cleanly, and behaves as a wall from behind.
// npm run test:ramps
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-ramps');
mkdirSync(shots, { recursive: true });

let failures = 0;
const check = (ok, name, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--ignore-gpu-blocklist'],
});
const errors = [];
const page = await browser.newPage();
page.on('pageerror', (e) => errors.push(e.message));
await page.setViewport({ width: 1366, height: 768 });
await page.goto(`${pathToFileURL('index.html').href}?debug`);
await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"');
const g = (expr) => page.evaluate(expr);

check(await g('__game.ramps.list.length') === 10, 'ten ramps in the parks and the plaza');

/** Drive straight at a ramp with the given speed and record the flight, physics only. */
const jump = (index, speed, reverse = false) => g(`(() => {
  const { player, city, ramps } = __game;
  const r = ramps.list[${index}];
  const reverse = ${reverse};
  // Start 14 m before the low edge, or 10 m beyond the lip when testing from behind
  const sx = reverse ? r.x + r.dx * 17.5 : r.x - r.dx * 14;
  const sz = reverse ? r.z + r.dz * 17.5 : r.z - r.dz * 14;
  const dir = reverse ? -1 : 1;
  player.place(sx, sz, Math.atan2(r.dx * dir, r.dz * dir));
  player.vx = r.dx * dir * ${speed};
  player.vz = r.dz * dir * ${speed};
  const input = { throttle: 1, brake: 0, steer: 0, handbrake: false, boost: false };
  let maxH = 0, took = false, landed = false, inside = 0, air = 0, nan = false;
  for (let i = 0; i < 400; i++) {
    player.step(1 / 120, input);
    if (player.air) { took = true; air += 1 / 120; }
    if (took && !player.air) landed = true;
    maxH = Math.max(maxH, player.height);
    if (!player.air && city.colliders.blocked(player.x, player.z, 0.2)) inside++;
    if (!Number.isFinite(player.x + player.z + player.height)) nan = true;
  }
  const travelled = (player.x - sx) * r.dx * dir + (player.z - sz) * r.dz * dir;
  return { took, landed, maxH: +maxH.toFixed(2), air: +air.toFixed(2), inside, nan, travelled: +travelled.toFixed(1), h: +player.height.toFixed(2) };
})()`);

await g('__game.freeze(true)');
for (let i = 0; i < 10; i++) {
  const r = await jump(i, 18);
  check(r.took && r.landed && r.maxH > 2.3 && r.air > 0.5 && !r.inside && !r.nan && r.h < 0.3,
    `ramp ${i + 1}: starter car jumps and lands cleanly`, JSON.stringify(r));
}
const fast = await jump(0, 27);
const slow = await jump(0, 18);
check(fast.air > slow.air, 'faster cars fly further', `${slow.air}s vs ${fast.air}s`);
const creep = await jump(0, 2);
check(!creep.nan && creep.h < 0.3, 'rolling slowly over a ramp is safe', JSON.stringify(creep));
for (const i of [0, 4, 8]) {
  const back = await jump(i, 14, true);
  check(!back.took && back.maxH < 1, `ramp ${i + 1}: from behind it is a wall, not a launch pad`, JSON.stringify(back));
}

// Flat-ground driving is untouched
const flat = await g(`(() => {
  const { player } = __game;
  player.place(-93.4, -60, 0);
  const input = { throttle: 1, brake: 0, steer: 0, handbrake: false, boost: false };
  let air = false;
  for (let i = 0; i < 600; i++) { player.step(1 / 120, input); if (player.air || player.onRamp) air = true; }
  return { air, speed: player.speed, h: player.height };
})()`);
check(!flat.air && flat.speed > 15, 'normal roads never trigger jumps', JSON.stringify(flat));
await g('__game.freeze(false)');

// ---- In a real shift: reward, sound and the visuals -------------------------------
await page.click('#menu [data-action="start"]');
await g('__game.advance(3.3)');
const reward = await g(`(() => {
  const { player, ramps, missions } = __game;
  const r = ramps.list[2];
  player.place(r.x - r.dx * 18, r.z - r.dz * 18, Math.atan2(r.dx, r.dz));
  player.vx = r.dx * 18; player.vz = r.dz * 18;
  const before = missions.state.earnings;
  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyW' }));
  let seen = false;
  for (let i = 0; i < 160 && !seen; i++) {
    __game.advance(1 / 60);
    if (player.air && player.height > 2.2) seen = true;
  }
  return { before, seen };
})()`);
await sleep(100);
await page.screenshot({ path: join(shots, 'jump-midair.png') });
await g('__game.advance(2); window.dispatchEvent(new KeyboardEvent("keyup", { code: "KeyW" }))');
const after = await g('({ earned: __game.missions.state.earnings, popup: [...document.querySelectorAll(".popup b")].map((e) => e.textContent).join() })');
check(reward.seen, 'a full shift: the car takes off from the ramp');
check(after.earned > reward.before, 'big air pays a small bonus', `$${after.earned - reward.before}`);
await g(`(() => { const r = __game.ramps.list[6]; __game.player.place(r.x - r.dx * 12, r.z - r.dz * 9, Math.atan2(r.dx, r.dz) + 0.6); __game.advance(0.8); })()`);
await sleep(200);
await page.screenshot({ path: join(shots, 'plaza-ramp.png') });

check(!errors.length, 'no script errors', errors.slice(0, 3).join(' | '));
await browser.close();
console.log(`\n${failures ? `${failures} check(s) failed` : 'All ramp checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
