// End-to-end test in a real (headless) browser: npm test
// Set BROWSER_PATH if Edge/Chrome is not in a standard location, SHOTS for the screenshot folder.
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!browserPath) throw new Error('No browser found; set BROWSER_PATH');

const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-shots');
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
  args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
});
const errors = [];
const page = await browser.newPage();
page.on('console', (m) => {
  if (['error', 'warn'].includes(m.type()) && !m.text().includes('GPU stall')) errors.push(m.text());
});
page.on('pageerror', (e) => errors.push(e.stack || e.message));
page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
await page.setViewport({ width: 1366, height: 768 });

const g = (expr) => page.evaluate(expr);
const shot = async (name) => {
  await sleep(500);
  await page.screenshot({ path: join(shots, `${name}.png`) });
};
const click = async (selector) => {
  await page.waitForSelector(selector, { visible: true });
  await sleep(380); // let screen transitions finish
  await page.click(selector);
  await sleep(80);
};
const shown = (id) => g(`document.getElementById('${id}').classList.contains('show')`);
const ready = () => page.waitForFunction(
  'window.__game && document.getElementById("loading").classList.contains("done")', { timeout: 30000 });

await page.goto(url);
await ready();
check(await g('__game.mode') === 'menu' && await shown('menu'), 'loads into the main menu');
await sleep(2500);
await shot('01-menu');

// ---- Menus ----
await click('#menu [data-action="howto"]');
check(await shown('howto'), 'How to Play opens');
await shot('02-howto');
await click('#howto [data-action="close-modal"]');
check(!(await shown('howto')), 'How to Play closes');
await click('#menu [data-action="settings"]');
await shot('03-settings');
await page.select('#s-quality', 'low');
await page.select('#s-quality', 'high');
await page.select('#s-time', 'night');
check(await g('__game.environment.preset') === 'night', 'time-of-day setting applies');
await page.select('#s-time', 'auto');
await page.keyboard.press('Escape');
check(!(await shown('settings')) && await g('__game.save.data.settings.quality') === 'high', 'settings close and persist');

// ---- World integrity: every stop and star reachable by car ----
const world = await g(`(() => {
  const { city } = __game;
  const R = 1.15, E = 223;
  const n = 2 * E + 1;
  const free = new Uint8Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = -E + i, z = -E + j;
    free[i * n + j] = Math.abs(x) < E - R && Math.abs(z) < E - R && !city.colliders.blocked(x, z, R) ? 1 : 0;
  }
  const idx = (x, z) => Math.round(x + E) * n + Math.round(z + E);
  const seen = new Uint8Array(n * n);
  const stack = [idx(city.spawn.x, city.spawn.z)];
  seen[stack[0]] = 1;
  while (stack.length) {
    const c = stack.pop();
    for (const d of [1, -1, n, -n]) {
      const m = c + d;
      if (m >= 0 && m < n * n && free[m] && !seen[m]) { seen[m] = 1; stack.push(m); }
    }
  }
  const reach = (x, z, r) => {
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++)
      if (dx * dx + dz * dz <= r * r && seen[idx(x + dx, z + dz)]) return true;
    return false;
  };
  return {
    addresses: city.addresses.length,
    badAddresses: city.addresses.filter((a) => !reach(a.x, a.z, 4)).map((a) => a.name),
    tokens: city.tokenSpots.length,
    badTokens: city.tokenSpots.filter(([x, z]) => !reach(x, z, 2)),
    spawnClear: !city.colliders.blocked(city.spawn.x, city.spawn.z, 2.5),
  };
})()`);
check(world.addresses > 60 && !world.badAddresses.length, `all ${world.addresses} delivery points reachable`, world.badAddresses.join(', '));
check(world.tokens === 25 && !world.badTokens.length, `all ${world.tokens} stars reachable`, JSON.stringify(world.badTokens));
check(world.spawnClear, 'spawn point is clear');

// ---- Driving with the keyboard ----
await click('#menu [data-action="start"]');
check(await g('__game.mode') === 'playing' && await g('__game.countdown') > 0, 'shift starts with a countdown');
await page.keyboard.down('KeyW');
await g('__game.advance(1)');
check(await g('__game.player.speed') < 0.1, 'car is held during countdown');
await g('__game.advance(2.3)');
// Start from a long straight road so the result does not depend on timing
await g('__game.player.place(-93.4, -60, 0); __game.advance(0.8)');
const driven = await g('({ speed: __game.player.speed, z: __game.player.z })');
check(driven.speed > 6 && driven.z > -58, 'W accelerates the car', JSON.stringify(driven));
await g('__game.player.place(-93.4, -60, 0); __game.player.vz = 14');
const h0 = await g('__game.player.heading');
await page.keyboard.down('KeyD');
await g('__game.advance(0.4)');
await page.keyboard.up('KeyD');
check(await g('__game.player.heading') < h0 - 0.3, 'D steers right');
await g('__game.player.place(-93.4, -60, 0); __game.player.vz = 18');
await page.keyboard.down('Space');
await page.keyboard.down('KeyA');
await g('__game.advance(0.4)');
check(await g('Math.abs(__game.player.lateralSpeed)') > 2, 'handbrake drifts');
await page.keyboard.up('Space');
await page.keyboard.up('KeyA');
await page.keyboard.up('KeyW');
await g('__game.player.place(-93.4, 0, 0)');
await page.keyboard.down('ArrowDown');
await g('__game.advance(1)');
check(await g('__game.player.forwardSpeed') < -3, 'Down arrow reverses');
await page.keyboard.up('ArrowDown');

await g('__game.player.place(-93.4, -60, 0); __game.player.boost = 1');
await page.keyboard.down('ShiftLeft');
await page.keyboard.down('KeyW');
await g('__game.advance(1)');
check(await g('__game.player.boost') < 0.8, 'Shift spends nitro');
await page.keyboard.up('ShiftLeft');
await page.keyboard.up('KeyW');

// ---- Collisions: ram the city at top speed ----
const ram = await g(`(() => {
  const { player, city } = __game;
  const input = { throttle: 1, brake: 0, steer: 0, handbrake: false, boost: true };
  let inside = 0, hits = 0, runs = 0;
  for (let k = 0; k < 160; k++) {
    player.place(-195 + (k % 13) * 31.7, -170 + (k % 11) * 33.3, (k * 0.7) % 6.28);
    player.boost = 1;
    if (city.colliders.blocked(player.x, player.z, 2.4)) continue;
    runs++;
    for (let i = 0; i < 360; i++) {
      if (player.step(1 / 120, input)) hits++;
      if (city.colliders.blocked(player.x, player.z, 0.2)) inside++;
      if (Math.abs(player.x) > 223 || Math.abs(player.z) > 223 || !Number.isFinite(player.x)) inside++;
    }
  }
  return { inside, hits, runs };
})()`);
check(ram.runs > 40 && ram.hits > 20 && ram.inside === 0, 'no tunnelling through walls', JSON.stringify(ram));

// ---- The arrow aims straight at the destination, wherever the car faces ----
const aim = await g(`(() => {
  let worst = 0;
  for (const [x, z, h] of [[-93.4, -60, 0], [26.6, 90, 2], [146.6, -150, -2.5]]) {
    __game.player.place(x, z, h);
    __game.advance(0.8);
    const { spot } = __game.target;
    const d = Math.atan2(spot.x - __game.player.x, spot.z - __game.player.z) - __game.guide.heading;
    worst = Math.max(worst, Math.abs(Math.atan2(Math.sin(d), Math.cos(d))));
  }
  return worst;
})()`);
check(aim < 0.05, 'arrow points directly at the destination', `${aim.toFixed(3)} rad off`);
const top = await g('__game.player.stats.speed');
check(top < 19, 'starter car has the slower top speed', `${Math.round(top * 4.2)} km/h`);

// ---- Delivery loop ----
await g('__game.player.place(0, 150, 1.57)');
const goTo = (where) => g(`(() => {
  const s = __game.missions.state;
  const spot = ${where};
  __game.player.place(spot.x, spot.z, 0);
  __game.advance(0.7);
})()`);
await goTo('s.jobs[0].pickup');
check(await g('__game.missions.state.carried.length') === 1, 'driving into a pickup collects the parcel');
check(await g('__game.player.model.parcels[0].visible'), 'parcel appears on the vehicle');
await g('__game.player.place(0, 150, 1.57); __game.advance(1)');
await shot('04-gameplay-carrying');
const before = await g('({ m: __game.save.data.money, t: __game.missions.state.timeLeft })');
await goTo('s.carried[0].job.drop');
const after = await g('({ m: __game.save.data.money, t: __game.missions.state.timeLeft, n: __game.missions.state.deliveries })');
check(after.n === 1 && after.m > before.m, 'delivery pays money', `$${after.m}`);
check(after.t > before.t + 4, 'delivery adds time');
await shot('05-delivered');
await goTo('s.jobs[0].pickup');
await goTo('s.carried[0].job.drop');
check(await g('__game.missions.state.combo') === 2, 'quick second delivery builds a combo');

await g(`(() => { const t = __game.missions.tokens.find((t) => t.mesh.visible); __game.player.place(t.x, t.z, 0); __game.advance(0.2); })()`);
check(await g('__game.save.data.tokens.length') >= 1, 'collecting a star is recorded');

// ---- Pause ----
await page.keyboard.press('Escape');
check(await g('__game.mode') === 'paused' && await shown('pause'), 'Escape pauses');
const frozen = await g('__game.missions.state.timeLeft');
await g('__game.advance(2)');
check(await g('__game.missions.state.timeLeft') === frozen, 'timer freezes while paused');
await shot('06-pause');
await page.keyboard.press('KeyP');
check(await g('__game.mode') === 'playing', 'P resumes');
await click('#pause-btn');
check(await g('__game.mode') === 'paused', 'pause button works');
await click('#pause [data-action="unstick"]');
check(await g('__game.mode') === 'playing', 'reset-to-road resumes the shift');
await page.keyboard.press('KeyC');
await g('__game.advance(1.5)');
await shot('07-high-camera');
await page.keyboard.press('KeyC');
await g('__game.advance(1.5)');
await shot('08-top-camera');
await page.keyboard.press('KeyC');
await page.keyboard.press('KeyH');
await page.keyboard.press('KeyM');
await page.keyboard.press('KeyM');

// ---- Time up ----
await g('__game.missions.state.timeLeft = 9.5; __game.advance(10)');
check(await g('__game.mode') === 'overtime' && await shown('overtime'), 'clock running out offers overtime');
await click('#overtime [data-action="overtime-yes"]');
check(await g('__game.mode === "playing" && __game.missions.state.timeLeft > 25 && __game.missions.state.active'), 'overtime adds 30 seconds and the shift goes on');
await g('__game.missions.state.timeLeft = 2; __game.advance(3)');
check(await g('__game.mode') === 'results' && await shown('results'), 'the second time the clock runs out, the shift ends');
check(await g('__game.save.data.stats.shifts') === 1 && await g('__game.save.data.stats.bestEarnings') > 0, 'shift stats saved');
await sleep(1400);
await shot('09-results');
await click('#results [data-action="again"]');
check(await g('__game.mode') === 'playing' && await g('__game.missions.state.earnings') === 0, 'Drive Again starts fresh');
await page.keyboard.press('Escape');
await click('#pause [data-action="restart"]');
check(await g('__game.mode') === 'playing' && await g('__game.countdown') > 0, 'Restart Shift works');
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
check(await g('__game.mode') === 'results', 'End Shift goes to results');
await click('#results [data-action="menu"]');
check(await g('__game.mode') === 'menu', 'results → main menu');

// ---- Free drive ----
await click('#menu [data-action="freeroam"]');
await g('__game.advance(100)');
check(await g('__game.mode') === 'playing', 'free drive has no time limit');
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
await click('#results [data-action="garage"]');

// ---- Garage, purchases and persistence ----
check(await g('__game.mode') === 'garage', 'garage opens');
await g('__game.save.data.xp = 0; __game.save.data.money = 0');
await click('.tab[data-id="pickup"]');
check(await g('document.getElementById("v-action").disabled'), 'locked vehicle cannot be bought');
await g('__game.save.data.money = 30000; __game.save.data.xp = 12000; __game.save.write()');
await click('.tab[data-id="pickup"]');
await click('#v-action');
check(await g('__game.save.data.selected === "pickup" && __game.save.data.owned.includes("pickup")'), 'vehicle can be bought and selected');
const speed0 = await g('__game.player.stats.speed');
await click('[data-action="upgrade"][data-id="engine"]');
check(await g('__game.player.stats.speed') > speed0, 'engine upgrade raises top speed');
await click('[data-action="upgrade"][data-id="cargo"]');
check(await g('__game.player.stats.cargo') === 3, 'cargo upgrade adds a slot');
await click('.swatch[data-id="4"]');
check(await g('__game.save.data.paint.pickup') === 4, 'paint colour changes');
await sleep(900);
await shot('10-garage');
for (const id of ['scooter', 'truck', 'gt', 'comet']) {
  await click(`.tab[data-id="${id}"]`);
  await click('#v-action');
  await sleep(900);
  await shot(`11-garage-${id}`);
}
check(await g('__game.save.data.owned.length') === 6, 'all six vehicles unlock');
await click('.tab[data-id="truck"]');
await click('#v-action');

const snapshot = `(() => {
  const d = structuredClone(__game.save.data);
  d.owned.sort();
  d.stats.distance = Math.round(d.stats.distance);
  return JSON.stringify(d);
})()`;
const saved = await g(snapshot);
await page.reload();
await ready();
const reloaded = await g(snapshot);
check(reloaded === saved, 'progress survives a reload', reloaded === saved ? '' : `${saved} != ${reloaded}`);

// Multi-parcel run with the truck, at night
await g('__game.save.data.settings.time = "night"; __game.save.write()');
await click('#menu [data-action="start"]');
await g('__game.advance(3.2)');
for (let i = 0; i < 3; i++) await goTo('s.jobs[0].pickup');
check(await g('__game.missions.state.carried.length') === 3, 'truck carries three orders');
await g('__game.player.place(-33.4, 100, 3.14159); __game.advance(1.2)');
await shot('12-night');
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
await click('#results [data-action="menu"]');
await sleep(1500);
await shot('13-menu-night');
await g('__game.save.data.settings.time = "sunset"; __game.save.data.selected = "gt"');
await click('#menu [data-action="start"]');
await g('__game.advance(3.2); __game.player.place(26.6, -100, 0); __game.advance(0.8)');
await shot('14-sunset');

// ---- Balance: an autopilot plays a whole shift through the keyboard controls ----
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
await click('#results [data-action="menu"]');
await g('__game.save.data.selected = "hatch"');
await click('#menu [data-action="start"]');
const errorsBeforeAuto = errors.length;
const auto = await g(`(() => {
  const game = __game;
  const held = {};
  const send = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code }));
  const key = (code, down) => {
    if (held[code] === down) return;
    held[code] = down;
    send(down ? 'keydown' : 'keyup', code);
  };
  let t = 0, stuck = 0, resets = 0;
  while (game.mode === 'playing' && t < 240) {
    const { player, route } = game;
    if (route && game.countdown <= 0) {
      let aim = route[route.length - 1], left = 9;
      for (let i = 2; i < route.length; i++) {
        const [ax, az] = route[i - 1], [bx, bz] = route[i];
        const len = Math.hypot(bx - ax, bz - az);
        if (len >= left) { aim = [ax + (bx - ax) * left / len, az + (bz - az) * left / len]; break; }
        left -= len;
      }
      const d = Math.atan2(aim[0] - player.x, aim[1] - player.z) - player.heading;
      const turn = Math.atan2(Math.sin(d), Math.cos(d));
      const limit = Math.abs(turn) > 0.35 ? 9 : 16;
      key('KeyA', turn > 0.08);
      key('KeyD', turn < -0.08);
      key('KeyW', player.forwardSpeed < limit);
      key('KeyS', player.forwardSpeed > limit + 4);
      stuck = player.speed < 1.5 ? stuck + 0.1 : 0;
      if (stuck > 2.5) { send('keydown', 'KeyR'); send('keyup', 'KeyR'); stuck = 0; resets++; }
    }
    game.advance(0.1);
    t += 0.1;
  }
  for (const code of ['KeyA', 'KeyD', 'KeyW', 'KeyS']) key(code, false);
  const s = game.missions.state;
  return { seconds: Math.round(t), deliveries: s.deliveries, earnings: s.earnings, combo: s.bestCombo, resets };
})()`);
console.log('INFO  messages before/after autopilot', errorsBeforeAuto, errors.length);
console.log('INFO  autopilot shift', JSON.stringify(auto));
check(auto.deliveries >= 3, 'a shift is winnable by simply following the GPS', `${auto.deliveries} deliveries`);
if (await g('__game.mode') === 'overtime') await click('#overtime [data-action="overtime-no"]');
if (await g('__game.mode') === 'playing') {
  await page.keyboard.press('Escape');
  await click('#pause [data-action="end"]');
}
await click('#results [data-action="menu"]');
await g('__game.save.data.settings.time = "day"');
await click('#menu [data-action="start"]');
await g('__game.advance(3.2); __game.player.place(26.6, -45, 0); __game.player.vz = 20; __game.advance(0.6)');
await shot('20-day-driving');

// Performance sample
const perf = await page.evaluate(() => new Promise((resolve) => {
  let n = 0;
  const start = performance.now();
  const tick = () => {
    if (++n < 90) requestAnimationFrame(tick);
    else {
      const gl = __game.renderer.getContext();
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      resolve({
        fps: Math.round((n * 1000) / (performance.now() - start)),
        calls: __game.renderer.info.render.calls,
        triangles: __game.renderer.info.render.triangles,
        gpu: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown',
      });
    }
  };
  requestAnimationFrame(tick);
}));
console.log('INFO  performance', JSON.stringify(perf));
check(perf.calls < 600, 'draw calls stay reasonable', `${perf.calls}`);

// Reset progress
await page.keyboard.press('Escape');
await click('#pause [data-action="end"]');
await click('#results [data-action="menu"]');
await click('#menu [data-action="settings"]');
await click('#s-reset');
await click('#confirm [data-action="confirm-yes"]');
check(await g('__game.save.data.money === 0 && __game.save.data.owned.length === 1'), 'reset progress works');

// Corrupt storage must not break the game
await g('localStorage.setItem("deliveryRush3D.v1", "{not json"); window.addEventListener("pagehide", () => localStorage.setItem("deliveryRush3D.v1", "{not json"))');
await page.reload();
await ready();
check(await g('__game.mode') === 'menu', 'recovers from corrupt save data');

// ---- Mobile, touch ----
const cdp = await page.createCDPSession();
for (const [name, width, height] of [['portrait', 390, 844], ['landscape', 844, 390]]) {
  await page.setViewport({ width, height, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await page.reload();
  await ready();
  await sleep(1800);
  await shot(`15-${name}-menu`);
  await page.tap('#menu [data-action="garage"]');
  await sleep(1500);
  await shot(`16-${name}-garage`);
  await page.tap('[data-action="garage-back"]');
  await sleep(500);
  await page.tap('#menu [data-action="start"]');
  await sleep(400);
  if (await g('document.getElementById("controls").classList.contains("show")')) {
    await page.tap('#controls-done');
    await sleep(300);
  }
  await g('__game.advance(3.2); __game.player.place(-93.4, -60, 0)');
  const gas = await (await page.$('[data-touch="gas"]')).boundingBox();
  const pad = await (await page.$('#steer-pad')).boundingBox();
  const start = await g('__game.player.heading');
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [
      { x: gas.x + gas.width / 2, y: gas.y + gas.height / 2, id: 1 },
      { x: pad.x + pad.width * 0.9, y: pad.y + pad.height / 2, id: 2 },
    ],
  });
  await sleep(60);
  await g('__game.advance(0.45)');
  const result = await g('({ speed: __game.player.speed, heading: __game.player.heading })');
  check(result.speed > 3 && result.heading < start - 0.15, `${name}: multi-touch gas + steer`, JSON.stringify(result));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await g('__game.player.place(0, 150, 1.57)');
  await goTo('s.jobs[0].pickup');
  await g('__game.player.place(0, 150, 1.57); __game.advance(0.8)');
  await shot(`17-${name}-play`);
  const overlap = await g(`(() => {
    const box = (s) => document.querySelector(s).getBoundingClientRect();
    const ids = ['.hud-tl', '.hud-tc', '.hud-tr', '.hud-br', '.touch-left', '.touch-right'];
    const out = [];
    ids.forEach((a, i) => ids.slice(i + 1).forEach((b) => {
      const p = box(a), q = box(b);
      if (p.left < q.right && p.right > q.left && p.top < q.bottom && p.bottom > q.top) out.push(a + ' x ' + b);
    }));
    return out;
  })()`);
  check(!overlap.length, `${name}: HUD panels do not overlap`, overlap.join(', '));
  await page.tap('#pause-btn');
  await sleep(500);
  check(await g('__game.mode') === 'paused', `${name}: touch pause`);
  await shot(`18-${name}-pause`);
  await page.tap('#pause [data-action="end"]');
  await sleep(1600);
  await shot(`19-${name}-results`);
  const fits = await g("(() => { const d = document.querySelector('#results .dialog'); return d.scrollHeight - d.clientHeight; })()");
  check(fits <= 1, `${name}: results fit without scrolling`, `${fits}px over`);
}

check(!errors.length, 'no console errors or warnings', errors.slice(0, 6).join(' | '));
await browser.close();
console.log(`\n${failures ? `${failures} check(s) failed` : 'All checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
