// Split-screen two-player mode: npm run test:split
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
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-split');
mkdirSync(shots, { recursive: true });
const url = `${pathToFileURL('index.html').href}?debug`;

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
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.setViewport({ width: 1366, height: 768 });
await page.goto(url);
await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"');
const g = (expr) => page.evaluate(expr);
const click = async (selector) => {
  await sleep(350);
  await page.click(selector);
  await sleep(80);
};
const shown = (id) => g(`document.getElementById('${id}').classList.contains('show')`);

// ---- Starting a match ----------------------------------------------------------
check(await g('getComputedStyle(document.querySelector(".split-btn")).display') !== 'none', 'menu shows 2 Players on desktop');
await click('#menu [data-action="versus"]');
check(await g('__game.mode') === 'versus' && await g('document.body.classList.contains("versus")'), 'split screen starts');
check(await g('__game.versus.players.length === 2 && __game.versus.players[0] !== __game.versus.players[1]'), 'two separate cars');
check(await g('__game.versus.state.jobs.length') === 4, 'four parcels waiting');
check(await g('__game.versus.state.timeLeft') === 180, 'three-minute match');
await g('__game.advance(1)');
check(await g('__game.versus.players.every((p) => p.speed < 0.1)'), 'cars hold still during the countdown');
await g('__game.advance(2.4)');
await sleep(300);
await page.screenshot({ path: join(shots, 'split-1366x768.png') });

// ---- Each player has their own keys ------------------------------------------------
const at = () => g('__game.versus.players.map((p) => ({ x: p.x, z: p.z, h: p.heading, s: p.speed }))');
await g(`(() => { const [a, b] = __game.versus.players; a.place(-93.4, -60, 0); b.place(-33.4, -60, 0); })()`);
await page.keyboard.down('KeyW');
await g('__game.advance(1)');
await page.keyboard.up('KeyW');
let [p1, p2] = await at();
check(p1.s > 5 && p2.s < 0.5, 'W drives only player 1', `${p1.s.toFixed(1)} / ${p2.s.toFixed(1)}`);
await g(`(() => { const [a, b] = __game.versus.players; a.place(-93.4, -60, 0); b.place(-33.4, -60, 0); })()`);
await page.keyboard.down('ArrowUp');
await g('__game.advance(1)');
await page.keyboard.up('ArrowUp');
[p1, p2] = await at();
check(p2.s > 5 && p1.s < 0.5, 'Up arrow drives only player 2', `${p1.s.toFixed(1)} / ${p2.s.toFixed(1)}`);
await g(`(() => { const [a, b] = __game.versus.players; a.place(-93.4, -60, 0); b.place(-33.4, -60, 0); a.vz = 14; b.vz = 14; })()`);
await page.keyboard.down('KeyD');
await page.keyboard.down('ArrowLeft');
await g('__game.advance(0.5)');
await page.keyboard.up('KeyD');
await page.keyboard.up('ArrowLeft');
[p1, p2] = await at();
check(p1.h < -0.2 && p2.h > 0.2, 'both steer at once, in their own directions', `${p1.h.toFixed(2)} / ${p2.h.toFixed(2)}`);
await g(`(() => { const [a, b] = __game.versus.players; a.place(-93.4, -60, 0); b.place(-33.4, -60, 0); a.boost = b.boost = 1; })()`);
await page.keyboard.down('ArrowUp');
await page.keyboard.down('ShiftRight');
await g('__game.advance(0.8)');
await page.keyboard.up('ShiftRight');
await page.keyboard.up('ArrowUp');
check(await g('__game.versus.players[1].boost < 0.8 && __game.versus.players[0].boost === 1'), 'Right Shift is player 2\'s nitro only');

// ---- A game controller drives player 2 -----------------------------------------
await g(`(() => {
  const [a, b] = __game.versus.players; a.place(-93.4, -60, 0); b.place(-33.4, -60, 0);
  const button = (v) => ({ pressed: v > 0.5, value: v });
  const buttons = Array.from({ length: 17 }, () => button(0));
  buttons[7] = button(1); // right trigger
  window.__pad = { connected: true, axes: [0.9, 0, 0, 0], buttons };
  navigator.getGamepads = () => [window.__pad];
})()`);
await g('__game.advance(1)');
[p1, p2] = await at();
check(p2.s > 4 && p2.h < -0.2 && p1.s < 0.5, 'one controller drives player 2', `${p2.s.toFixed(1)} km/u, heading ${p2.h.toFixed(2)}`);
await g('window.__pad.connected = false');

// ---- Shared parcels ---------------------------------------------------------------
const take = await g(`(() => {
  const v = __game.versus;
  const [a, b] = v.players;
  const job = v.state.jobs[0];
  a.place(job.pickup.x, job.pickup.z, 0);
  b.place(-33.4, 150, 0);
  __game.advance(0.3);
  const got = v.state.racers[0].carried === job;
  const gone = !v.state.jobs.includes(job);
  b.place(job.pickup.x, job.pickup.z, 0);
  a.place(job.drop.x + 40, job.drop.z + 40, 0);
  __game.advance(0.3);
  return { got, gone, refilled: v.state.jobs.length, stolen: v.state.racers[1].carried === job };
})()`);
check(take.got && take.gone && !take.stolen, 'first car to a parcel takes it; the other cannot', JSON.stringify(take));
check(take.refilled === 4, 'a new parcel replaces it');
const pay = await g(`(() => {
  const v = __game.versus;
  const [a] = v.players;
  const { drop } = v.state.racers[0].carried;
  a.place(drop.x, drop.z, 0);
  __game.advance(0.8);
  return v.state.racers.map((r) => r.money);
})()`);
check(pay[0] > 0, 'player 1 is paid for their delivery', `$${pay[0]}`);
check(await g('document.getElementById("vs-money-0").textContent') === `$${pay[0]}`, 'their half of the screen shows it');

// ---- Cars bump instead of passing through each other --------------------------
const bumped = await g(`(() => {
  const [a, b] = __game.versus.players;
  a.place(-93.4, -60, 0); b.place(-93.4, -54, Math.PI);
  a.vz = 12; b.vz = -12;
  __game.advance(0.6);
  return { gap: Math.hypot(a.x - b.x, a.z - b.z), avz: a.vz };
})()`);
check(bumped.gap > 3.5, 'cars collide and bounce apart', JSON.stringify(bumped));

// ---- Pause, back to road, restart ---------------------------------------------------
await page.keyboard.press('Escape');
check(await g('__game.mode') === 'paused' && await shown('pause'), 'Escape pauses the match');
const frozen = await g('__game.versus.state.timeLeft');
await g('__game.advance(1)');
check(await g('__game.versus.state.timeLeft') === frozen, 'match clock stops while paused');
await page.screenshot({ path: join(shots, 'split-paused.png') });
await click('#pause [data-action="unstick"]');
check(await g('__game.mode') === 'versus', 'Back to road resumes the match');
await page.keyboard.press('KeyP');
await click('#pause [data-action="restart"]');
check(await g('__game.mode === "versus" && __game.versus.state.timeLeft === 180 && __game.versus.state.racers.every((r) => r.money === 0)'), 'Restart starts a fresh match');

// ---- Finishing ---------------------------------------------------------------------
await g(`(() => { __game.advance(3.3); const v = __game.versus; v.state.racers[1].money = 250; })()`);
await g(`(() => { const v = __game.versus; const s = v.state; s.racers[1].money = 250; })()`);
await g('__game.versus.state.racers[1].money = 250; __game.advance(0.1)');
await g(`(() => {
  // Run the clock out quickly
  for (let i = 0; i < 200 && __game.mode === 'versus'; i++) __game.advance(1);
})()`);
check(await g('__game.mode') === 'vsresults' && await shown('vs-results'), 'match ends at 0:00 with results');
const winner = await g('document.getElementById("vs-winner").textContent');
check(/Player 2 wins!|Player 1 wins!|draw/.test(winner), 'a winner is announced', winner);
await sleep(500);
await page.screenshot({ path: join(shots, 'split-results.png') });
const bank = await g('__game.save.data.money');
check(bank === 0, 'split screen leaves saved money alone', `$${bank}`);
await click('#vs-results [data-action="vs-again"]');
check(await g('__game.mode') === 'versus', 'Rematch starts another match');
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
await click('#vs-results [data-action="menu"]');
check(await g('__game.mode') === 'menu' && !(await g('document.body.classList.contains("versus")')), 'Menu leaves split screen');

// ---- Single player is untouched afterwards ----------------------------------------
await click('#menu [data-action="start"]');
await g('__game.advance(3.3); __game.player.place(-93.4, -60, 0)');
await page.keyboard.down('ArrowUp');
await g('__game.advance(0.8)');
await page.keyboard.up('ArrowUp');
check(await g('__game.mode === "playing" && __game.player.speed > 4'), 'single player still drives with the arrow keys');
check(await g('!__game.versus.players[1].model.root.visible'), 'player 2\'s car is gone in single player');
check(await g('__game.renderer.getScissorTest() === false'), 'full-screen drawing is restored');
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
await click('#results [data-action="menu"]');

// ---- Tall windows stack the views ------------------------------------------------------
await page.setViewport({ width: 800, height: 1000 });
await click('#menu [data-action="versus"]');
await g('__game.advance(3.5)');
await sleep(300);
check(await g('document.body.classList.contains("vs-tall")'), 'tall window stacks the two views');
const overlap = await g(`(() => {
  const out = [];
  for (const i of [0, 1]) {
    const items = ['.vs-top', '.vs-target', '.vs-map', '.vs-speed'].map((s) => document.querySelector('#vs-panel-' + i + ' ' + s))
      .filter((e) => e.getClientRects().length).map((e) => [e.className, e.getBoundingClientRect()]);
    const panel = document.getElementById('vs-panel-' + i).getBoundingClientRect();
    items.forEach(([n, a], k) => {
      if (a.left < panel.left - 1 || a.right > panel.right + 1 || a.top < panel.top - 1 || a.bottom > panel.bottom + 1) out.push(n + ' outside its half');
      items.slice(k + 1).forEach(([m, b]) => {
        if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) out.push(n + ' x ' + m);
      });
    });
  }
  return out;
})()`);
check(!overlap.length, 'each half\'s HUD fits without overlaps', overlap.join(', '));
await page.screenshot({ path: join(shots, 'split-800x1000.png') });
for (const [w, h] of [[1920, 1080], [1280, 720], [1024, 768], [907, 510]]) {
  await page.setViewport({ width: w, height: h });
  await sleep(300);
  await g('__game.advance(0.2)');
  const problems = await g(`(() => {
    const out = [];
    for (const i of [0, 1]) {
      const els = ['.vs-top', '.vs-target', '.vs-map', '.vs-speed'].map((s) => document.querySelector('#vs-panel-' + i + ' ' + s)).filter((e) => e.getClientRects().length);
      const rects = els.map((e) => [e.className, e.getBoundingClientRect()]);
      rects.forEach(([n, a], k) => rects.slice(k + 1).forEach(([m, b]) => {
        if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) out.push(n + ' x ' + m);
      }));
    }
    const t = document.getElementById('vs-timer').getBoundingClientRect();
    for (const e of document.querySelectorAll('.vs-top, .vs-map, .vs-speed, .vs-target')) {
      if (!e.getClientRects().length) continue;
      const b = e.getBoundingClientRect();
      if (t.left < b.right && t.right > b.left && t.top < b.bottom && t.bottom > b.top) out.push('timer x ' + e.className);
    }
    return out;
  })()`);
  check(!problems.length, `layout fits at ${w}x${h}`, problems.join(', '));
}

// ---- Frame rate ------------------------------------------------------------------------
await page.setViewport({ width: 1366, height: 768 });
await sleep(500);
const fps = await page.evaluate(() => new Promise((done) => {
  let n = 0;
  const start = performance.now();
  const tick = () => (++n < 120 ? requestAnimationFrame(tick) : done(Math.round((n * 1000) / (performance.now() - start))));
  requestAnimationFrame(tick);
}));
console.log(`INFO  split-screen frame rate at 1366x768: ${fps} fps`);
check(fps >= 30, 'split screen stays playable', `${fps} fps`);

// ---- Touch screens don't offer it ---------------------------------------------------
const phone = await browser.newPage();
await phone.setViewport({ width: 844, height: 390, hasTouch: true, isMobile: true });
await phone.goto(url);
await phone.waitForFunction('window.__game');
check(await phone.evaluate(() => getComputedStyle(document.querySelector('.split-btn')).display) === 'none', 'phones do not show 2 Players');

check(!errors.length, 'no script errors', errors.slice(0, 4).join(' | '));
await browser.close();
console.log(`\n${failures ? `${failures} check(s) failed` : 'All split-screen checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
