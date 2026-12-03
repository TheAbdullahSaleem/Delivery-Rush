// Touch control options: slider, steering wheel, tilt, auto accelerate,
// button sizes and swapped sides. npm run test:touch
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
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-touch');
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

async function open(width, height, touch, settings = null) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  if (settings) {
    await page.evaluateOnNewDocument((s) => {
      try {
        localStorage.setItem('deliveryRush3D.v1', JSON.stringify({ settings: s }));
      } catch {
        // about:blank before navigation has no storage
      }
    }, settings);
  }
  await page.setViewport({ width, height, hasTouch: touch, isMobile: touch, isLandscape: width > height, deviceScaleFactor: 1 });
  await page.goto(url);
  await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"');
  return { page, context, cdp: await page.createCDPSession() };
}
const g = (page, expr) => page.evaluate(expr);
const tap = async (page, selector) => {
  await sleep(300);
  // A mouse click on desktop: a touch there would rightly switch on the touch controls
  if (page.viewport().hasTouch) await page.tap(selector);
  else await page.click(selector);
  await sleep(80);
};
const centre = async (page, selector) => {
  const b = await (await page.$(selector)).boundingBox();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2, r: b.width / 2 };
};
/** Start a shift and get past the countdown on a straight road. */
const drive = async (page) => {
  await tap(page, '#menu [data-action="start"]');
  await g(page, '__game.advance(3.3); __game.player.place(-93.4, -60, 0); __game.advance(0.05)');
};
const touches = (cdp, type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });

// ---- Desktop must be unchanged ------------------------------------------------
{
  const { page, context } = await open(1366, 768, false, { autoGas: true, steer: 'wheel' });
  await tap(page, '#menu [data-action="settings"]');
  check(await g(page, 'getComputedStyle(document.querySelector(".touch-only-btn")).display') === 'none', 'desktop: phone-only buttons stay hidden');
  await tap(page, '#settings [data-action="close-modal"]');
  await drive(page);
  await g(page, '__game.advance(1)');
  check(await g(page, '__game.player.speed') < 0.5, 'desktop: auto accelerate never applies to the keyboard');
  await page.keyboard.down('KeyW');
  await g(page, '__game.advance(0.8)');
  await page.keyboard.up('KeyW');
  check(await g(page, '__game.player.speed') > 4, 'desktop: keyboard still drives');
  await context.close();
}

// ---- Phones go straight to driving; controls can be changed from the pause menu ----
{
  const { page, context, cdp } = await open(844, 390, true);
  await tap(page, '#menu [data-action="start"]');
  check(await g(page, '__game.mode === "playing" && !document.getElementById("controls").classList.contains("show")'),
    'phone: Play goes straight to driving, no picker in the way');
  check(await g(page, '__game.save.data.settings.autoGas === null'), 'auto accelerate is on by default for phones');
  await tap(page, '#pause-btn');
  await tap(page, '#pause [data-action="controls"]');
  check(await g(page, 'document.querySelector(".steer-card.active").dataset.id') === 'slider', 'slider is picked by default');
  check(await g(page, 'document.getElementById("s-autogas").checked'), 'the picker shows auto accelerate as on');
  await page.screenshot({ path: join(shots, 'picker-844x390.png') });
  await tap(page, '.steer-card[data-id="wheel"]');
  check(await g(page, 'document.body.classList.contains("ctl-wheel")'), 'choosing the wheel applies straight away');
  await tap(page, '#controls-done');
  await tap(page, '#pause [data-action="resume"]');
  check(await g(page, '__game.mode') === 'playing', 'back to driving');
  await g(page, '__game.advance(3.3); __game.player.place(-93.4, -60, 0); __game.advance(0.05)');

  // Auto accelerate: no pedals touched, the car still goes
  await g(page, '__game.advance(1.2)');
  const cruising = await g(page, '__game.player.forwardSpeed');
  check(cruising > 5, 'auto accelerate drives without touching gas', cruising.toFixed(1));
  const brake = await centre(page, '[data-touch="brake"]');
  await touches(cdp, 'touchStart', [{ x: brake.x, y: brake.y, id: 1 }]);
  await sleep(50);
  await g(page, '__game.advance(0.6)');
  check(await g(page, '__game.player.forwardSpeed') < cruising - 2, 'holding brake overrides auto accelerate');
  await touches(cdp, 'touchEnd', []);

  // Wheel: grab the top and drag it round to the right
  const w = await centre(page, '#steer-wheel');
  const h0 = await g(page, '__game.player.heading');
  await touches(cdp, 'touchStart', [{ x: w.x, y: w.y - w.r * 0.8, id: 2 }]);
  for (let a = 0.15; a <= 1.2; a += 0.15) {
    await touches(cdp, 'touchMove', [{ x: w.x + Math.sin(a) * w.r * 0.8, y: w.y - Math.cos(a) * w.r * 0.8, id: 2 }]);
  }
  await sleep(50);
  const turned = await g(page, 'document.querySelector("#steer-wheel svg").style.transform');
  await g(page, '__game.advance(0.5)');
  check(await g(page, '__game.player.heading') < h0 - 0.2, 'dragging the wheel clockwise steers right', turned);
  await page.screenshot({ path: join(shots, 'wheel-844x390.png') });
  await touches(cdp, 'touchEnd', []);
  await sleep(300);
  check(await g(page, '__game.input?.() ?? true') && /rotate\(0rad\)/.test(await g(page, 'document.querySelector("#steer-wheel svg").style.transform')), 'wheel springs back to centre');

  // Wheel the other way, while also holding nitro (multi-touch)
  await g(page, '__game.player.place(-93.4, -60, 0); __game.player.boost = 1');
  const boost = await centre(page, '[data-touch="boost"]');
  const h1 = await g(page, '__game.player.heading');
  await touches(cdp, 'touchStart', [{ x: w.x, y: w.y - w.r * 0.8, id: 3 }, { x: boost.x, y: boost.y, id: 4 }]);
  for (let a = -0.15; a >= -1.2; a -= 0.15) {
    await touches(cdp, 'touchMove', [{ x: w.x + Math.sin(a) * w.r * 0.8, y: w.y - Math.cos(a) * w.r * 0.8, id: 3 }, { x: boost.x, y: boost.y, id: 4 }]);
  }
  await g(page, '__game.advance(0.5)');
  check(await g(page, '__game.player.heading') > h1 + 0.2 && await g(page, '__game.player.boost') < 0.95, 'wheel left plus nitro together');
  await touches(cdp, 'touchEnd', []);

  // The pause menu has a controls button on phones, and the picker no longer blocks Play
  await tap(page, '#pause-btn');
  check(await g(page, 'getComputedStyle(document.querySelector("#pause .touch-only-btn")).display') !== 'none', 'pause menu has a controls button');
  await tap(page, '#pause [data-action="controls"]');
  check(await g(page, 'document.getElementById("controls").classList.contains("show")'), 'it opens the picker mid-shift');
  await tap(page, '.steer-card[data-id="slider"]');
  await tap(page, '#controls-done');
  check(await g(page, '!document.body.classList.contains("ctl-wheel") && __game.mode === "paused"'), 'switching back to the slider works');
  await tap(page, '#pause [data-action="end"]');
  await tap(page, '#results [data-action="menu"]');
  await tap(page, '#menu [data-action="start"]');
  check(await g(page, '__game.mode') === 'playing', 'second Play goes straight to driving');
  await context.close();
}

// ---- Settings shows a Phone controls button on every device ----------------------
{
  const { page, context } = await open(1366, 768, false);
  await tap(page, '#menu [data-action="settings"]');
  await tap(page, '#settings [data-action="controls"]');
  check(await g(page, 'document.getElementById("controls").classList.contains("show")'), 'desktop: Settings opens the phone controls');
  await tap(page, '#controls-done');
  await tap(page, '#settings [data-action="close-modal"]');
  await tap(page, '#menu [data-action="start"]');
  check(await g(page, '__game.mode') === 'playing', 'desktop: Play never shows the picker');
  await context.close();
}

// ---- Tilt steering ------------------------------------------------------------
{
  // Pedals by hand here, so the car's speed is the test's own and only steering varies
  const { page, context } = await open(844, 390, true, { controlsChosen: true, autoGas: false });
  const tilt = (beta, gamma = 0) => page.evaluate((b, c) => {
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: b, gamma: c }));
  }, beta, gamma);
  await tap(page, '#menu [data-action="settings"]');
  await tap(page, '#settings [data-action="controls"]');
  await tap(page, '.steer-card[data-id="tilt"]');
  for (let i = 0; i < 4; i++) {
    await tilt(6);
    await sleep(100);
  }
  await sleep(1500);
  check(await g(page, '__game.save.data.settings.steer') === 'tilt', 'tilt stays on when the sensor reports');
  await tap(page, '#controls-done');
  await tap(page, '#settings [data-action="close-modal"]');
  await tap(page, '#menu [data-action="start"]');
  await tilt(6); // how the player is holding the phone at GO becomes straight ahead
  await g(page, '__game.advance(3.3); __game.player.place(-93.4, -60, 0); __game.player.vz = 12');
  const h0 = await g(page, '__game.player.heading');
  await g(page, '__game.advance(0.6)');
  check(Math.abs(await g(page, '__game.player.heading') - h0) < 0.05, 'holding the phone as at the start drives straight');
  await tilt(30);
  await g(page, '__game.player.vz = 12; __game.advance(0.6)');
  check(await g(page, '__game.player.heading') < h0 - 0.2, 'tilting right steers right');
  await tilt(-20);
  const h1 = await g(page, '__game.player.heading');
  await g(page, '__game.advance(0.6)');
  check(await g(page, '__game.player.heading') > h1 + 0.2, 'tilting left steers left');
  await page.screenshot({ path: join(shots, 'tilt-844x390.png') });
  await context.close();
}
{
  // No sensor (desktop browsers, or a site that blocks it): fall back to the wheel
  const { page, context } = await open(844, 390, true);
  await tap(page, '#menu [data-action="settings"]');
  await tap(page, '#settings [data-action="controls"]');
  await tap(page, '.steer-card[data-id="tilt"]');
  await sleep(1800);
  check(await g(page, '__game.save.data.settings.steer') === 'wheel' && await g(page, 'document.body.classList.contains("ctl-wheel")'),
    'without a tilt sensor it switches to the wheel');
  check((await g(page, 'document.getElementById("toast").textContent')).includes('steering wheel'), 'and tells the player why');
  check(await g(page, 'document.querySelector(".steer-card.active").dataset.id') === 'wheel', 'the picker shows the wheel as chosen');
  await context.close();
}

// ---- Layout of every option on phones and tablets -------------------------------
const DEVICES = [[320, 568], [360, 640], [390, 844], [430, 932], [568, 320], [667, 375], [932, 430], [768, 1024], [1024, 768]];
const OPTIONS = [
  { steer: 'wheel' }, { steer: 'tilt' }, { steer: 'wheel', swap: true }, { steer: 'slider', swap: true },
  { steer: 'wheel', touchSize: 'large' }, { steer: 'slider', touchSize: 'large' }, { steer: 'wheel', touchSize: 'small' },
];
for (const [width, height] of DEVICES) {
  for (const option of OPTIONS) {
    const label = `${width}x${height} ${JSON.stringify(option)}`;
    const { page, context } = await open(width, height, true, { ...option, controlsChosen: true });
    try {
      await drive(page);
      await g(page, `(() => {
        const s = __game.missions.state;
        __game.player.place(s.jobs[0].pickup.x, s.jobs[0].pickup.z, 0);
        __game.advance(0.6);
        document.getElementById('toast').classList.remove('show');
      })()`);
      await sleep(250);
      const problems = await page.evaluate(() => {
        const list = ['.hud-tl', '.hud-tc .timer', '#target', '.hud-tr .btn', '.map-frame', '.hud-br', '.touch-left', '.touch-right'];
        const boxes = list.map((s) => [s, document.querySelector(s)])
          .filter(([, e]) => e && e.getClientRects().length)
          .map(([s, e]) => [s, e.getBoundingClientRect()]);
        const out = [];
        boxes.forEach(([name, a], i) => {
          if (a.left < -1 || a.top < -1 || a.right > innerWidth + 1 || a.bottom > innerHeight + 1) out.push(`${name} off screen`);
          boxes.slice(i + 1).forEach(([other, b]) => {
            if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) out.push(`${name} x ${other}`);
          });
        });
        for (const e of document.querySelectorAll('.touch-btn, #steer-wheel, #steer-pad')) {
          if (!e.getClientRects().length) continue;
          const r = e.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          if (!hit || (hit !== e && !e.contains(hit))) out.push(`${e.id || e.textContent.trim() || e.className} covered`);
        }
        return out;
      });
      check(!problems.length, `layout ${label}`, problems.join(', '));
      if (!problems.length && width === 390 && option.steer === 'wheel' && !option.swap && !option.touchSize) {
        await page.screenshot({ path: join(shots, 'wheel-390x844.png') });
      }
      if (problems.length) await page.screenshot({ path: join(shots, `problem-${width}x${height}-${Object.values(option).join('-')}.png`) });
    } catch (error) {
      check(false, label, error.message.split('\n')[0]);
    }
    await context.close();
  }
}

for (const [width, height] of DEVICES) {
  const { page, context } = await open(width, height, true);
  await tap(page, '#menu [data-action="settings"]');
  await tap(page, '#settings [data-action="controls"]');
  await sleep(300);
  const problems = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('#controls .steer-card, #controls-done')) {
      const r = e.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (!hit || !e.contains(hit)) out.push(`${e.textContent.trim().slice(0, 12)} unreachable`);
    }
    return out;
  });
  check(!problems.length, `picker fits ${width}x${height}`, problems.join(', '));
  await context.close();
}

check(!errors.length, 'no script errors', errors.slice(0, 4).join(' | '));
await browser.close();
console.log(`\n${failures ? `${failures} check(s) failed` : 'All touch control checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
