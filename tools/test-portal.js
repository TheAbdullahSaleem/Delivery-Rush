// CrazyGames checks: the SDK hooks (against a stand-in SDK) and the iframe
// sizes the site uses. Runs against the packaged build: npm run test:portal
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
const build = 'publishing/crazygames/build/index.html';
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-portal');
mkdirSync(shots, { recursive: true });

let failures = 0;
const check = (ok, name, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

check(readFileSync(build, 'utf8').includes('sdk.crazygames.com/crazygames-sdk-v3.js'), 'build loads the CrazyGames SDK');

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--ignore-gpu-blocklist'],
});

/** Opens the build with the real SDK blocked and a recording stand-in installed. */
async function open({ sdk = true, muteAudio = false, environment = 'crazygames' } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setRequestInterception(true);
  page.on('request', (r) => (r.url().includes('sdk.crazygames.com')
    ? r.respond({ status: 200, contentType: 'text/javascript', body: '' })
    : r.continue()));
  if (sdk) {
    await page.evaluateOnNewDocument((mute, env) => {
      const log = (window.sdkLog = []);
      const store = new Map();
      const record = (name) => () => log.push(name);
      window.CrazyGames = {
        SDK: {
          environment: env,
          init: async () => log.push('init'),
          game: {
            loadingStart: record('loadingStart'), loadingStop: record('loadingStop'),
            gameplayStart: record('gameplayStart'), gameplayStop: record('gameplayStop'),
            happytime: record('happytime'), settings: { muteAudio: mute },
            addSettingsChangeListener: record('listen'),
          },
          data: {
            getItem: (k) => store.get(k) ?? null,
            setItem: (k, v) => { store.set(k, v); log.push('save'); },
          },
          user: { systemInfo: { device: { type: 'desktop' } }, submitScore: async (entry) => { log.push('submitScore'); window.submitted = entry; } },
        },
      };
    }, muteAudio, environment);
  }
  await page.setViewport({ width: 1216, height: 684 });
  await page.goto(`${pathToFileURL(build).href}?debug`);
  await page.waitForFunction('window.__game && document.getElementById("loading").classList.contains("done")', { timeout: 30000 });
  return { page, context, errors };
}

const click = async (page, selector) => {
  await sleep(350);
  await page.click(selector);
  await sleep(80);
};

{
  const { page, context, errors } = await open({ muteAudio: true });
  const log = () => page.evaluate(() => window.sdkLog);
  const gameplay = async () => (await log()).filter((x) => x.startsWith('gameplay'));
  check((await log()).join().startsWith('init,loadingStart'), 'SDK initialises before loading');
  check((await log()).includes('loadingStop'), 'loading stop is reported');
  check((await gameplay()).length === 0, 'menu is not reported as gameplay');
  await click(page, '#menu [data-action="start"]');
  check((await gameplay()).join() === 'gameplayStart', 'gameplay start on Play');
  await page.keyboard.press('KeyP');
  check((await gameplay()).at(-1) === 'gameplayStop', 'gameplay stop on pause');
  await page.keyboard.press('KeyP');
  check((await gameplay()).at(-1) === 'gameplayStart', 'gameplay start on resume');
  await page.keyboard.press('KeyP');
  await click(page, '#pause [data-action="end"]');
  check((await gameplay()).join() === 'gameplayStart,gameplayStop,gameplayStart,gameplayStop', 'no duplicate gameplay events');
  check((await log()).includes('save'), 'progress is saved through the Data module');
  check((await log()).includes('listen'), 'listens for the site mute setting');
  check(!(await log()).includes('submitScore'), 'no leaderboard key set: no scores sent');

  // CrazyGames leaderboard: scores go out encrypted (AES-GCM) next to the plain value
  const sent = await page.evaluate(async () => {
    const key = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, i) => i * 7 % 256)));
    const ok = await __game.platform.submitScore(1234, key);
    const raw = Uint8Array.from(atob(window.submitted.encryptedScore), (c) => c.charCodeAt(0));
    const k = await crypto.subtle.importKey('raw', Uint8Array.from(atob(key), (c) => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, k, raw.slice(12));
    return { ok, score: window.submitted.score, decrypted: new TextDecoder().decode(plain) };
  });
  check(sent.ok && sent.score === 1234 && sent.decrypted === '1234', 'leaderboard score is submitted encrypted', JSON.stringify(sent));
  check(!errors.length, 'no errors with the SDK', errors.join(' | '));
  await context.close();
}

for (const [label, options] of [['SDK missing (blocked)', { sdk: false }], ['SDK disabled off-site', { environment: 'disabled' }]]) {
  const { page, context, errors } = await open(options);
  await click(page, '#menu [data-action="start"]');
  check(await page.evaluate(() => __game.mode) === 'playing' && !errors.length, `game works with ${label}`, errors.join(' | '));
  await context.close();
}

// ---- Every iframe size listed in the CrazyGames technical requirements ----
const SIZES = [
  [907, 510], [1216, 684], [1077, 606], [821, 462], [1366, 768], [1920, 1080], [1536, 864], [1280, 720],
  [800, 450], [1080, 607],
];
const layout = (page, selectors) => page.evaluate((list) => {
  const boxes = list.map((s) => [s, document.querySelector(s)?.getBoundingClientRect()])
    .filter(([, b]) => b && b.width);
  const problems = [];
  boxes.forEach(([name, a], i) => {
    if (a.left < -1 || a.top < -1 || a.right > innerWidth + 1 || a.bottom > innerHeight + 1) problems.push(`${name} off screen`);
    boxes.slice(i + 1).forEach(([other, b]) => {
      if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) problems.push(`${name} x ${other}`);
    });
  });
  return problems;
}, selectors);

const { page, context, errors } = await open();
for (const [w, h] of SIZES) {
  await page.setViewport({ width: w, height: h });
  await page.evaluate(() => { if (__game.mode !== 'menu') document.querySelector('#results [data-action="menu"]').click(); });
  await sleep(500);
  const menu = await layout(page, ['.menu-top', '#menu > .logo', '.menu-buttons', '.records']);
  await page.screenshot({ path: join(shots, `menu-${w}x${h}.png`) });
  await click(page, '#menu [data-action="start"]');
  await page.evaluate(() => {
    const s = __game.missions.state;
    __game.advance(3.2);
    __game.player.place(s.jobs[0].pickup.x, s.jobs[0].pickup.z, 0);
    __game.advance(0.5);
  });
  await sleep(300);
  const hud = await layout(page, ['.hud-tl', '.hud-tc', '.hud-tr', '.hud-br', '#keyhint']);
  await page.screenshot({ path: join(shots, `play-${w}x${h}.png`) });
  await page.keyboard.press('KeyP');
  await click(page, '#pause [data-action="end"]');
  await sleep(500);
  const over = await page.evaluate(() => {
    const d = document.querySelector('#results .dialog');
    return d.scrollHeight - d.clientHeight;
  });
  if (over > 1) hud.push(`results need ${over}px of scrolling`);
  check(!menu.length && !hud.length, `layout fits at ${w}x${h}`, [...menu, ...hud].join(', '));
}
check(!errors.length, 'no errors while resizing', errors.join(' | '));
await context.close();

await browser.close();
console.log(`\n${failures ? `${failures} check(s) failed` : 'All portal checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
