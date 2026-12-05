// Leaderboard: city ranking, results line, online record, old saves. npm run test:board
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
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-board');
mkdirSync(shots, { recursive: true });
const base = `${pathToFileURL('index.html').href}?debug`;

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
const today = Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5);

async function open(save, { width = 1366, height = 768, touch = false } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.evaluateOnNewDocument((data) => {
    try {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('deliveryRush3D.v1', JSON.stringify(data));
        sessionStorage.setItem('seeded', '1');
      }
    } catch {
      // about:blank has no storage
    }
  }, save);
  await page.setViewport({ width, height, hasTouch: touch, isMobile: touch });
  await page.goto(base);
  await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"');
  return { page, context, g: (expr) => page.evaluate(expr) };
}
const veteran = (extra = {}) => ({
  money: 300, xp: 500, stats: { deliveries: 12, shifts: 3 }, daily: { day: today, streak: 1 }, ...extra,
});
const shown = (id) => `getComputedStyle(document.getElementById("${id}")).display !== "none"`;

try {
  // ---- The board from the menu ----------------------------------------------------
  {
    const { page, context, g } = await open(veteran());
    await sleep(300);
    await page.click('#menu [data-action="board"]');
    check(await g('document.getElementById("board").classList.contains("show")'), 'trophy button opens the leaderboard');
    check(await g(`${shown('board-world')} && document.querySelector("#board [data-id=world]").classList.contains("on")`), 'it opens on the World tab');
    check(await g('document.querySelectorAll("#board [data-action=board-tab]").length') === 3, 'World, City couriers and Online tabs');
    await page.click('#board [data-id="city"]');
    check(await g('document.querySelectorAll("#board-list li").length') === 10, 'ten city couriers to beat');
    check(await g('!document.querySelector("#board-list li.you")'), 'no shifts yet, so you are not on it');
    await page.click('#board [data-id="online"]');
    check(await g(`${shown('board-online')} && !(${shown('board-city')})`), 'Online tab switches view');
    check(await g('document.querySelector("#board [data-id=online]").classList.contains("on") && !document.querySelector("#board [data-id=city]").classList.contains("on")'), 'the open tab is highlighted');
    check(await g('document.getElementById("board-races").textContent') === '0', 'online record starts empty');
    await page.click('#board [data-action="close-modal"]');
    check(await g('__game.mode === "menu" && !document.getElementById("board").classList.contains("show")'), 'closes back to the menu');

    // ---- A shift lands on the board ---------------------------------------------------
    await g('document.querySelector("#menu [data-action=start]").click()');
    await g('__game.advance(3.3); __game.missions.state.earnings = 900; __game.missions.state.deliveries = 6; __game.missions.state.timeLeft = 1; __game.advance(1.5)');
    await page.click('#overtime [data-action="overtime-no"]');
    check(await g('__game.mode') === 'results', 'shift ends');
    const line = await g('document.getElementById("r-rank").textContent');
    check(await g(shown('r-rank')) && line.startsWith('#7 in the city') && line.includes('Lulu Lightfoot'), 'results show your place and who to beat next', line);
    await sleep(300);
    await page.screenshot({ path: join(shots, 'results.png') });
    await page.click('#r-rank');
    check(await g('document.getElementById("board").classList.contains("show")'), 'the line opens the leaderboard');
    const you = await g('(() => { const li = document.querySelector("#board-list li.you"); return li && { rank: li.querySelector("b").textContent, text: li.textContent, isNew: li.classList.contains("new") }; })()');
    check(you && you.rank === '7' && you.text.includes('$900') && you.isNew, 'your shift is on the board at #7', JSON.stringify(you));
    check(await g('document.querySelectorAll("#board-list li").length') === 11, 'rivals stay on the board');
    await page.screenshot({ path: join(shots, 'board.png') });
    await page.click('#board [data-action="close-modal"]');
    check(await g('__game.mode === "results"'), 'closing returns to the results');

    // A top score
    await page.click('#results [data-action="again"]');
    await g('__game.advance(3.3); __game.missions.state.earnings = 5000; __game.missions.state.timeLeft = 1; __game.advance(1.5)');
    await page.click('#overtime [data-action="overtime-no"]');
    check((await g('document.getElementById("r-rank").textContent')).startsWith('#1 in the city'), 'beating everyone says #1');
    check(await g('__game.save.data.board.shifts.length') === 2, 'shifts are saved');

    // Free drive never counts
    await g('__game.board.record({ earnings: 0, deliveries: 0 }, "hatch")');
    check(await g('__game.save.data.board.shifts.length') === 2, 'empty shifts are not recorded');

    // Online record
    await g('__game.board.recordOnline(true, 240); __game.board.recordOnline(false, 120)');
    await g('document.querySelector("[data-action=board]").click()');
    await g('document.querySelector("#board [data-id=online]").click()');
    const o = await g('["board-races", "board-wins", "board-rate", "board-obest"].map((id) => document.getElementById(id).textContent).join(" ")');
    check(o === '2 1 50% $240', 'online tab counts races and wins', o);
    await context.close();
  }

  // ---- Players from before the leaderboard keep their best ---------------------------------
  {
    const { context, g } = await open(veteran({ stats: { deliveries: 40, shifts: 9, bestEarnings: 1500, bestDeliveries: 9 } }));
    check(await g('__game.save.data.board.shifts.length === 1 && __game.save.data.board.shifts[0].money === 1500'), 'old best shift appears on the board');
    await context.close();
  }

  // ---- Phone ---------------------------------------------------------------------------------
  {
    const { page, context, g } = await open(veteran({ board: { shifts: [{ money: 700, deliveries: 4, vehicle: 'hatch', at: 5 }] } }), { width: 844, height: 390, touch: true });
    await g('document.querySelector("#menu [data-action=board]").click()');
    await sleep(400);
    const fits = await g('(() => { const r = document.querySelector("#board .dialog").getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()');
    check(fits, 'leaderboard fits a landscape phone');
    check(await g('(() => { const l = document.getElementById("board-list"); const r = l.querySelector("li.you").getBoundingClientRect(); const b = l.getBoundingClientRect(); return r.top >= b.top - 1 && r.bottom <= b.bottom + 1; })()'), 'your row is scrolled into view');
    await page.screenshot({ path: join(shots, 'board-phone.png') });
    await context.close();
  }

  check(errors.length === 0, 'no page errors', errors.slice(0, 3).join(' | '));
} catch (error) {
  failures++;
  console.log('FAIL  crashed', error.message);
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} failed` : '\nall leaderboard checks passed');
process.exit(failures ? 1 : 0);
