// Cross-browser and cross-device checks: npm run test:compat
// Needs the Playwright browsers: npx playwright install firefox webkit
import { chromium, firefox, webkit } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-compat');
mkdirSync(shots, { recursive: true });
const url = `${pathToFileURL('index.html').href}?debug`;
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const chromiumOptions = (args = []) => ({
  ...(existsSync(edge) ? { executablePath: edge } : {}),
  args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', ...args],
});

const ENGINES = [
  ['Chromium', chromium, chromiumOptions()],
  ['Chromium, WebGL 1 only', chromium, chromiumOptions(['--disable-webgl2'])],
  ['Firefox', firefox, { firefoxUserPrefs: { 'webgl.force-enabled': true } }],
  ['WebKit (Safari)', webkit, {}],
];

// width, height, touch
const DEVICES = [
  ['iPhone SE 1st gen', 320, 568, true], ['small Android', 360, 640, true], ['iPhone 8', 375, 667, true],
  ['iPhone 14', 390, 844, true], ['large phone', 430, 932, true], ['phone landscape tiny', 568, 320, true],
  ['phone landscape', 667, 375, true], ['phone landscape wide', 932, 430, true],
  ['iPad portrait', 768, 1024, true], ['iPad Air portrait', 820, 1180, true], ['iPad landscape', 1024, 768, true],
  ['iPad Pro landscape', 1366, 1024, true], ['netbook', 1024, 600, false], ['laptop', 1366, 768, false],
  ['QHD', 2560, 1440, false], ['ultrawide', 3440, 1440, false], ['tall window', 600, 900, false],
  ['short window', 900, 400, false],
];

let failures = 0;
const check = (ok, name, detail = '') => {
  if (!ok) failures++;
  if (!ok || process.env.VERBOSE) console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

/** Overlapping or off-screen panels, and anything scrolled out of reach. */
const audit = (page, groups) => page.evaluate(({ boxes: list, fit, buttons }) => {
  const problems = [];
  const visible = (e) => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const boxes = list.map((s) => [s, document.querySelector(s)])
    .filter(([, e]) => visible(e))
    .map(([s, e]) => [s, e.getBoundingClientRect()]);
  boxes.forEach(([name, a], i) => {
    if (a.width < 2 || a.height < 2) problems.push(`${name} collapsed`);
    if (a.left < -1 || a.top < -1 || a.right > innerWidth + 1 || a.bottom > innerHeight + 1) problems.push(`${name} off screen`);
    boxes.slice(i + 1).forEach(([other, b]) => {
      if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) problems.push(`${name} x ${other}`);
    });
  });
  for (const s of fit || []) {
    const e = document.querySelector(s);
    if (visible(e) && e.scrollHeight - e.clientHeight > 1) problems.push(`${s} clips ${e.scrollHeight - e.clientHeight}px`);
  }
  // Every button must be reachable: on top at its centre and inside the screen
  for (const e of document.querySelectorAll(buttons || 'button:not([data-none])')) {
    if (!visible(e)) continue;
    const r = e.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const hit = document.elementFromPoint(x, y);
    if (!hit || (hit !== e && !e.contains(hit))) {
      problems.push(`button "${(e.textContent || e.getAttribute('aria-label') || e.className).trim().slice(0, 18)}" unreachable`);
    }
  }
  return problems;
}, groups);

const only = process.argv[2];
for (const [engine, type, options] of ENGINES) {
  if (only && !engine.toLowerCase().includes(only.toLowerCase())) continue;
  let browser;
  try {
    browser = await type.launch({ headless: true, ...options });
  } catch (error) {
    check(false, `${engine}: browser launches`, error.message.split('\n')[0]);
    continue;
  }
  const errors = [];
  const before = failures;

  const start = async (width, height, touch) => {
    const context = await browser.newContext({
      viewport: { width, height }, hasTouch: touch, ...(type === firefox ? {} : { isMobile: touch }),
    });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      // With WebGL 2 off, the library logs its failed first attempt before falling back
      const expected = engine.includes('WebGL 1') && m.text().includes('WebGL context could not be created');
      if (m.type() === 'error' && !expected) errors.push(m.text());
    });
    await page.goto(url);
    await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"', null, { timeout: 90000 });
    return { context, page };
  };
  const press = async (page, selector) => {
    await page.waitForTimeout(260);
    await page.click(selector, { timeout: 20000 });
    await page.waitForTimeout(60);
    // A phone's first Play asks how to steer: keep the default and drive
    if (selector.endsWith('[data-action="start"]') && await page.evaluate(() => document.getElementById('controls').classList.contains('show'))) {
      await page.waitForTimeout(260);
      await page.click('#controls-done');
      await page.waitForTimeout(60);
    }
  };

  // ---- Full flow once per engine -------------------------------------------
  try {
    const { context, page } = await start(1280, 720, false);
    check(true, `${engine}: loads`);
    if (engine.includes('WebGL 1')) {
      check(await page.evaluate(() => !__game.renderer.capabilities.isWebGL2), `${engine}: running on WebGL 1`);
    }
    await press(page, '#menu [data-action="start"]');
    await page.keyboard.down('KeyW');
    await page.evaluate(() => __game.advance(4.5));
    await page.keyboard.up('KeyW');
    check(await page.evaluate(() => Math.abs(__game.player.z - __game.city.spawn.z) > 2), `${engine}: keyboard drives`);
    await page.evaluate(() => {
      const s = __game.missions.state;
      __game.player.place(s.jobs[0].pickup.x, s.jobs[0].pickup.z, 0);
      __game.advance(0.8);
      __game.player.place(s.carried[0].job.drop.x, s.carried[0].job.drop.z, 0);
      __game.advance(0.8);
    });
    check(await page.evaluate(() => __game.missions.state.deliveries === 1), `${engine}: delivery works`);
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(shots, `${engine.replace(/\W+/g, '-')}.png`) });
    const drawn = await page.evaluate(() => __game.renderer.info.render.triangles);
    check(drawn > 10000, `${engine}: 3D scene renders`, `${drawn} triangles`);
    await page.keyboard.press('KeyP');
    await press(page, '#pause [data-action="end"]');
    await press(page, '#results [data-action="garage"]');
    await press(page, '.tab[data-id="scooter"]');
    await press(page, '[data-action="garage-back"]');
    // Rapid repeated presses must never wedge the UI
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Escape');
      await page.keyboard.press('KeyP');
    }
    await press(page, '#menu [data-action="settings"]');
    await press(page, '#settings [data-action="close-modal"]');
    // Resizing, including to nothing, as happens when an iframe is hidden
    await press(page, '#menu [data-action="start"]');
    for (const [w, h] of [[400, 700], [1, 1], [900, 400], [1280, 720]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.waitForTimeout(250);
    }
    check(await page.evaluate(() => {
      __game.advance(1);
      return Number.isFinite(__game.rig.camera.position.x) && Number.isFinite(__game.rig.camera.projectionMatrix.elements[0]);
    }), `${engine}: survives resizing`);
    await context.close();
  } catch (error) {
    check(false, `${engine}: game flow`, error.message.split('\n')[0]);
  }

  // ---- Layout on many devices (all sizes in Chromium and WebKit) -----------
  const sizes = type === firefox ? DEVICES.filter((d) => !d[3]) : engine.includes('WebGL 1') ? DEVICES.slice(0, 2) : DEVICES;
  for (const [device, width, height, touch] of sizes) {
    const label = `${engine}: ${device} ${width}x${height}`;
    let context;
    try {
      const opened = await start(width, height, touch);
      context = opened.context;
      const { page } = opened;
      const snap = (screen) => (engine === 'WebKit (Safari)'
        ? page.screenshot({ path: join(shots, `${width}x${height}-${screen}.png`) }) : null);
      const report = async (screen, groups) => {
        await page.waitForTimeout(450);
        const problems = await audit(page, groups);
        check(!problems.length, `${label}: ${screen}`, problems.join(', '));
        await snap(screen);
      };
      await report('menu', { boxes: ['.menu-top', '#menu > .logo', '.menu-buttons', '.records'], fit: ['#menu'], buttons: '#menu button' });
      await press(page, '#menu [data-action="garage"]');
      await report('garage', { boxes: ['.garage-head', '.garage-panel'], buttons: '.garage-head button, .garage-actions button, .tab' });
      await press(page, '[data-action="garage-back"]');
      await press(page, '#menu [data-action="settings"]');
      await report('settings', { boxes: ['#settings .dialog'], buttons: '#settings [data-action="close-modal"]' });
      await press(page, '#settings [data-action="close-modal"]');
      await press(page, '#menu [data-action="howto"]');
      await report('help', { boxes: ['#howto .dialog'], buttons: '#howto [data-action="close-modal"]' });
      await press(page, '#howto [data-action="close-modal"]');
      await press(page, '#menu [data-action="start"]');
      await page.evaluate(() => {
        __game.advance(3.3);
        const s = __game.missions.state;
        __game.player.place(s.jobs[0].pickup.x, s.jobs[0].pickup.z, 0);
        __game.advance(0.6);
        document.getElementById('toast').classList.remove('show');
      });
      await report('driving', {
        boxes: ['.hud-tl', '.hud-tc .timer', '#target', '.hud-tr .btn', '.map-frame', '.hud-br', '#keyhint',
          '#steer-pad', '.touch-left .horn', '.touch-right'],
        buttons: '#pause-btn, .touch-btn',
      });
      await press(page, '#pause-btn');
      await report('pause', { boxes: ['#pause .dialog'], buttons: '#pause button' });
      await press(page, '#pause [data-action="end"]');
      await report('results', { boxes: ['#results .dialog'], fit: ['#results .dialog'], buttons: '#results button' });
    } catch (error) {
      check(false, label, error.message.split('\n')[0]);
    }
    await context?.close();
  }

  check(!errors.length, `${engine}: no script errors`, [...new Set(errors)].slice(0, 4).join(' | '));
  await browser.close();
  console.log(`${engine}: ${failures === before ? 'all checks passed' : `${failures - before} problem(s)`}`);
}

console.log(`\n${failures ? `${failures} check(s) failed` : 'All compatibility checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
