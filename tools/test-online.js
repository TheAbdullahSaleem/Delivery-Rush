// Online rooms with two real browsers over the PeerJS broker: npm run test:online
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-online');
mkdirSync(shots, { recursive: true });
const url = `${process.env.GAME_URL || pathToFileURL('index.html').href}?debug`;

let failures = 0;
const check = (ok, name, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const browsers = [];

// One browser, one private context per player (like two separate people)
let shared = null;
async function open(label) {
  if (!shared) {
    shared = await puppeteer.launch({
      executablePath: browserPath,
      headless: true,
      userDataDir: mkdtempSync(join(tmpdir(), 'delivery-rush-online-')),
      args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--ignore-gpu-blocklist',
        '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'],
    });
    browsers.push(shared);
  }
  const context = await shared.createBrowserContext();
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${label}: ${m.text()}`));
  // Two full games share one test machine: keep each light (Low graphics, small window)
  await page.evaluateOnNewDocument(() => {
    try {
      if (!localStorage.getItem('deliveryRush3D.v1')) localStorage.setItem('deliveryRush3D.v1', JSON.stringify({ settings: { quality: 'low' } }));
    } catch {
      // no storage yet
    }
  });
  await page.setViewport({ width: 960, height: 540 });
  await page.goto(url, { timeout: 120000 });
  await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"', { timeout: 120000 });
  page.g = (expr) => page.evaluate(expr);
  page.until = (expr, timeout = 20000) => page.waitForFunction(expr, { timeout }).then(() => true, () => false);
  page.tap = async (selector) => {
    await sleep(350);
    await page.click(selector);
    await sleep(80);
  };
  return page;
}

try {
  const host = await open('host');
  const guest = await open('guest');

  // ---- Lobby --------------------------------------------------------------------
  check(await host.g('getComputedStyle(document.querySelector(".online-btn")).display') !== 'none', 'menu shows the Online button');
  await host.tap('#menu [data-action="online"]');
  check(await host.g('__game.mode') === 'lobby' && await host.g('document.getElementById("online").classList.contains("show")'), 'Online opens the lobby');
  check(/^\w+ \w+ \d\d$/.test(await host.g('document.getElementById("on-name").textContent')), 'player gets a ready-made name');
  // ROOM_MODE=cloud (Firebase) or direct (player-hosted); unset lets the game choose
  const MODE = process.argv.includes('--cloud') ? 'cloud' : process.argv.includes('--direct') ? 'direct' : process.env.ROOM_MODE;
  if (MODE) await host.g(`window.__roomMode = '${MODE}'`);
  await host.tap('#online [data-action="on-create"]');
  const made = await host.until('/^[A-Z0-9]{5}$/.test(document.getElementById("on-code").textContent) && !document.getElementById("on-room-view").hidden', 45000);
  if (!made) console.log('  status:', await host.g('document.getElementById("on-status").textContent'));
  const code = await host.g('document.getElementById("on-code").textContent');
  check(made, 'host creates a room with a code', code);
  check(await host.g('document.getElementById("on-begin").disabled'), 'start waits for a second player');
  const transport = await host.g('__game.online.transport');
  check(!MODE || transport === MODE, `room runs on ${MODE || 'the automatic choice'}`, `${transport}, shown as "${await host.g('document.getElementById("on-mode").textContent')}"`);

  await guest.tap('#menu [data-action="online"]');
  await guest.type('#on-code-input', 'ZZZZ9');
  await guest.tap('#online [data-action="on-join"]');
  check(await guest.until('document.getElementById("on-status").classList.contains("error")'), 'a wrong code shows an error',
    await guest.g('document.getElementById("on-status").textContent'));
  await guest.g('document.getElementById("on-code-input").value = ""');
  await guest.type('#on-code-input', code.toLowerCase());
  await guest.tap('#online [data-action="on-join"]');
  check(await guest.until('document.querySelectorAll("#on-players li:not(.empty)").length === 2', 45000), 'guest joins by code and sees both players',
    await guest.g('document.getElementById("on-status").textContent'));
  check(await guest.g('__game.online.transport') === transport, 'guest finds the room on the same service', await guest.g('__game.online.transport'));
  check(await host.until('document.querySelectorAll("#on-players li:not(.empty)").length === 2 && !document.getElementById("on-begin").disabled'), 'host sees the guest and can start');
  check(await guest.g('getComputedStyle(document.getElementById("on-begin")).display === "none" && getComputedStyle(document.getElementById("on-wait")).display !== "none"'), 'guest waits for the host');
  await host.screenshot({ path: join(shots, 'lobby-host.png') });

  // ---- Race -----------------------------------------------------------------------
  await host.tap('#on-begin');
  check(await host.until('__game.mode === "online"', 5000) && await guest.until('__game.mode === "online"', 5000), 'both start the race');
  check(await guest.g('document.body.classList.contains("online") && getComputedStyle(document.getElementById("online-hud")).display !== "none"'), 'race HUD shows');
  check(await guest.g('__game.online.state.jobs.length') === 5, 'five parcels on the map');
  const hostJobs = await host.g('JSON.stringify(__game.online.state.jobs)');
  check(await guest.g('JSON.stringify(__game.online.state.jobs)') === hostJobs, 'both see the same parcels');
  check(await host.until('__game.online.phase === "race"', 6000) && await guest.until('__game.online.phase === "race"', 6000), 'countdown ends in GO');
  check(await guest.g('Math.abs(__game.online.state.timeLeft - 180) < 4'), 'three-minute race');

  // The guest drives; the host sees the car move, close to where it really is
  // Like a real internet connection: about 60 ms each way plus jitter (both directions = ~120 ms+)
  if (process.env.LAG !== '0') for (const p of [host, guest]) await p.g('window.__netLag = { ms: 60, jitter: 25 }');
  await guest.g('__game.player.place(-93.4, -150, 0)'); // a long straight road
  await guest.keyboard.down('KeyW');
  await sleep(3000);
  const gaps = [];
  for (let i = 0; i < 6; i++) {
    const real = await guest.g('({ x: __game.player.x, z: __game.player.z, vx: __game.player.vx, vz: __game.player.vz, t: Date.now() })');
    const shown = await host.g('(() => { const r = __game.online.remotes()[0]; return { x: r.cx, z: r.cz, t: Date.now() }; })()');
    // Compare at the same moment: move the real position on by the time between the two reads
    const dt = (shown.t - real.t) / 1000;
    const ex = shown.x - (real.x + real.vx * dt);
    const ez = shown.z - (real.z + real.vz * dt);
    const v = Math.hypot(real.vx, real.vz) || 1;
    if (process.env.TRACE) console.log(`  gap ${Math.hypot(ex, ez).toFixed(2)} m, along ${((ex * real.vx + ez * real.vz) / v).toFixed(2)} m`);
    gaps.push(Math.hypot(ex, ez));
    await sleep(150);
  }
  const speed = await guest.g('Math.round(__game.player.speed * 4.2)');
  gaps.sort((a, b) => a - b);
  const typical = gaps[Math.floor(gaps.length / 2)];
  check(typical < 4, 'a moving car shows close to where it really is', `typical gap ${typical.toFixed(1)} m at ${speed} km/h`);
  await guest.keyboard.up('KeyW');
  for (const p of [host, guest]) await p.g('window.__netLag = null');
  await guest.keyboard.down('Space');
  await sleep(2500);
  await guest.keyboard.up('Space');
  const guestPos = await guest.g('({ x: __game.player.x, z: __game.player.z })');
  const seen = await host.g('(() => { const r = __game.online.remotes()[0]; return { x: r.cx, z: r.cz }; })()');
  check(Math.hypot(seen.x - guestPos.x, seen.z - guestPos.z) < 3, 'host sees the guest car where it is',
    `${seen.x?.toFixed(1)},${seen.z?.toFixed(1)} vs ${guestPos.x.toFixed(1)},${guestPos.z.toFixed(1)}`);

  // Guest picks up a parcel (host referees it)
  const job = await guest.g('(() => { const j = __game.online.state.jobs[0]; const a = __game.city.addresses[j.p]; return { id: j.id, x: a.x, z: a.z, d: j.d }; })()');
  const pickStart = Date.now();
  await guest.g(`__game.player.place(${job.x}, ${job.z}, 0)`);
  check(await guest.until(`(__game.online.state.players.find((p) => p.id === __game.online.state.me) || {}).carried?.id === ${job.id}`, 5000), 'guest picks up a parcel');
  const seenMs = Date.now() - pickStart;
  check(seenMs < 800, 'the guest sees the pickup straight away', `${seenMs} ms`);
  check(await host.until(`__game.online.state.players.some((p) => p.id !== 'host' && p.carried?.id === ${job.id})`, 6000), 'host records the pickup');
  const pickMs = Date.now() - pickStart;
  check(pickMs < (transport === 'cloud' ? 3500 : 1500), 'and confirms it quickly', `${pickMs} ms`);
  check(await host.until(`__game.online.state.jobs.length === 5 && !__game.online.state.jobs.some((j) => j.id === ${job.id})`, 3000), 'a new parcel replaces it for everyone');
  check(await guest.until('__game.online.state.jobs.length === 5'), 'guest sees the refilled parcels');

  // Guest delivers it
  const drop = await guest.g(`__game.city.addresses[${job.d}]`);
  await guest.g(`__game.player.place(${drop.x}, ${drop.z}, 0)`);
  check(await guest.until('(__game.online.state.players.find((p) => p.id === __game.online.state.me) || {}).deliveries === 1', 5000), 'guest delivers and scores');
  check(await host.until("__game.online.state.players.some((p) => p.id !== 'host' && p.money > 0)", 3000), 'host sees the guest score');
  check(await host.until('document.querySelectorAll("#on-board li").length === 2 && !document.querySelector("#on-board li.me b:first-child").textContent.includes("1")', 3000), 'leaderboard puts the guest first');

  // Host cheating guard: a "take" from far away is ignored
  const far = await host.g('(() => { const j = __game.online.state.jobs[0]; return j.id; })()');
  await host.g('__game.player.place(0, 0, 0)');
  await sleep(600);
  check(await host.g(`__game.online.state.jobs.some((j) => j.id === ${far})`), 'parcels are only taken at the pickup');

  // Escape opens the race menu; the race keeps running
  await host.keyboard.press('Escape');
  await sleep(200);
  check(await host.g('document.getElementById("online-menu").classList.contains("show")'), 'Escape opens the race menu');
  const t1 = await guest.g('__game.online.state.timeLeft');
  await sleep(1200);
  const t2 = await guest.g('__game.online.state.timeLeft');
  check(t2 < t1 - 0.5, 'the race keeps going while it is open', `${t1} -> ${t2}`);
  await host.tap('#online-menu [data-action="close-modal"]');
  check(await host.g('__game.mode === "online" && !document.getElementById("online-menu").classList.contains("show")'), 'back to the race');
  await guest.screenshot({ path: join(shots, 'race-guest.png') });

  // A host in a background tab gets no animation frames: the race must go on
  await host.g('__game.freeze(true)');
  const h1 = await host.g('__game.online.state.timeLeft');
  const g1 = await guest.g('__game.online.state.players.find((p) => p.id === "host").money');
  await sleep(2500);
  const h2 = await host.g('__game.online.state.timeLeft');
  check(h2 < h1 - 1.5, 'race clock keeps running when the host tab is in the background', `${h1.toFixed(1)} -> ${h2.toFixed(1)}`);
  // The guest can still score while the host is in the background
  const job2 = await guest.g('(() => { const j = __game.online.state.jobs[0]; const a = __game.city.addresses[j.p]; return { id: j.id, x: a.x, z: a.z }; })()');
  await guest.g(`__game.player.place(${job2.x}, ${job2.z}, 0)`);
  check(await guest.until(`(__game.online.state.players.find((p) => p.id === __game.online.state.me) || {}).carried?.id === ${job2.id}`, 5000), 'guests can pick up while the host tab is hidden',
    await guest.g(`JSON.stringify({ me: __game.online.state.me, mine: __game.online.state.players.find((p) => p.id === __game.online.state.me), job: ${job2.id}, jobs: __game.online.state.jobs.map((j) => j.id), p: [__game.player.x, __game.player.z], phase: __game.online.phase, mode: __game.mode })`)
    + ' host: ' + await host.g('JSON.stringify(__game.online.state.players.filter((p) => p.id !== "host").map((p) => [p.x, p.z, p.carried]))'));
  await host.g('__game.freeze(false)');
  void g1;

  // ---- Results ----------------------------------------------------------------------
  await host.g('__game.online.finish()');
  check(await host.until('__game.mode === "onresults"', 3000) && await guest.until('__game.mode === "onresults"', 5000), 'race ends for everyone');
  check(await guest.g('document.getElementById("on-winner").textContent') === 'You win!', 'guest wins with more money');
  check(await guest.g('document.querySelectorAll("#on-ranking li").length') === 2, 'results list both players');
  check(await guest.g('JSON.stringify(__game.save.data.board.online)') === '{"races":1,"wins":1,"best":62}' || await guest.g('__game.save.data.board.online.wins') === 1, 'win goes on the online leaderboard');
  check(await host.g('__game.save.data.board.online.races === 1 && __game.save.data.board.online.wins === 0'), 'loss counted for the host');
  const visible = (id) => `getComputedStyle(document.getElementById("${id}")).display !== "none"`;
  check(await guest.g(`!(${visible('on-again')}) && ${visible('on-again-wait')}`), 'only the host restarts');
  check(await host.g(`${visible('on-again')} && !(${visible('on-again-wait')})`), 'host sees Race again');
  await guest.screenshot({ path: join(shots, 'results-guest.png') });

  await host.tap('#on-again');
  check(await guest.until('__game.mode === "online" && __game.online.state.players.every((p) => p.money === 0)', 5000), 'host starts another race, scores reset');

  // ---- Leaving -------------------------------------------------------------------------
  await guest.g('__game.online.finish && document.querySelector("#online-menu [data-action=on-leave]").click()');
  check(await guest.until('__game.mode === "menu"', 3000), 'guest leaves to the menu');
  check(await host.until('__game.mode === "onresults"', 8000), 'race ends when the host is left alone',
    await host.g('JSON.stringify({ mode: __game.mode, phase: __game.online.phase, n: __game.online.state.players.length })'));
  await host.tap('#online-results [data-action="on-leave"]');
  check(await host.g('__game.mode') === 'menu' && await host.g('!document.body.classList.contains("online")'), 'host back to the menu');

  // Host closing the room sends guests back to the lobby with a message
  await host.tap('#menu [data-action="online"]');
  await host.tap('#online [data-action="on-create"]');
  await host.until('!document.getElementById("on-room-view").hidden');
  const code2 = await host.g('document.getElementById("on-code").textContent');
  await guest.goto(`${url}&room=${code2}`, { timeout: 120000 });
  await guest.waitForFunction('window.__game');
  check(await guest.until('__game.mode === "lobby" && document.querySelectorAll("#on-players li:not(.empty)").length === 2'), 'an invite link joins the room directly',
    await guest.g('JSON.stringify({ mode: __game.mode, status: document.getElementById("on-status").textContent, n: document.querySelectorAll("#on-players li:not(.empty)").length, href: location.search })'));
  await host.tap('#online [data-action="on-leave"]');
  check(await guest.until('__game.mode === "lobby" && document.getElementById("on-status").textContent.includes("closed")', 8000), 'guests hear when the host closes the room');

  check(errors.length === 0, 'no page errors', errors.slice(0, 3).join(' | '));
} catch (error) {
  failures++;
  console.log('FAIL  crashed', error.message);
} finally {
  for (const b of browsers) await b.close().catch(() => {});
}
console.log(failures ? `\n${failures} failed` : '\nall online checks passed');
process.exit(failures ? 1 : 0);
