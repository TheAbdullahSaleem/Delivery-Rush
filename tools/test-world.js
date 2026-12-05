// World leaderboard on the real Firebase project: npm run test:world
// Posts one score, checks it shows in the World tab, then deletes it again.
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
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-world');
mkdirSync(shots, { recursive: true });
const url = `${process.env.GAME_URL || pathToFileURL('index.html').href}?debug`;

let failures = 0;
const check = (ok, name, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const today = Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5);
const browser = await puppeteer.launch({
  executablePath: browserPath, headless: true,
  args: ['--edge-skip-compat-layer-relaunch'],
});
const errors = [];
let page;
try {
  const context = await browser.createBrowserContext();
  page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.evaluateOnNewDocument((day) => {
    try {
      if (!localStorage.getItem('deliveryRush3D.v1')) {
        localStorage.setItem('deliveryRush3D.v1', JSON.stringify({
          money: 300, xp: 500, stats: { deliveries: 12, shifts: 3 }, daily: { day, streak: 1 }, settings: { quality: 'low' },
        }));
      }
    } catch {
      // no storage yet
    }
  }, today);
  await page.setViewport({ width: 1280, height: 720 });
  await page.goto(url, { timeout: 120000 });
  await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"', { timeout: 120000 });
  const g = (e) => page.evaluate(e);

  // Test pages never post unless asked
  await g('document.querySelector("#menu [data-action=start]").click()');
  await g('__game.advance(3.3); __game.missions.state.earnings = 777; __game.missions.state.timeLeft = 1; __game.advance(1.5)');
  await page.click('#overtime [data-action="overtime-no"]');
  await new Promise((r) => setTimeout(r, 1500));
  check(await g('__game.save.data.board.worldBest') === 0, 'test pages do not post to the real leaderboard');

  // A real post
  const score = 1000 + Math.floor(Math.random() * 900);
  const posted = await page.evaluate(async (money) => {
    window.__worldTest = true;
    return __game.board.submitWorld({ earnings: money, deliveries: 9 }, 'hatch');
  }, score);
  check(posted === true, 'a better shift is posted to Firebase', `$${score}`);
  check(await g('__game.save.data.board.worldBest') === score, 'and remembered as this player\'s world best');
  const lower = await g('__game.board.submitWorld({ earnings: 50, deliveries: 1 }, "hatch")');
  check(lower === false, 'a worse shift is not posted');

  // The World tab shows it
  await g('document.querySelector("#results [data-action=menu]").click()');
  await new Promise((r) => setTimeout(r, 500));
  await page.click('#menu [data-action="board"]');
  check(await g('document.querySelector("#board [data-id=world]").classList.contains("on") && !document.getElementById("board-world").hidden'), 'the leaderboard opens on the World tab');
  const shown = await page.waitForFunction(`[...document.querySelectorAll("#board-world-list li.you")].some((li) => li.textContent.includes("${score.toLocaleString('en-US')}"))`, { timeout: 20000 }).then(() => true, () => false);
  check(shown, 'your score appears in the world list, marked as you',
    await g('document.getElementById("board-world-hint").textContent'));
  check((await g('document.getElementById("board-world-hint").textContent')).includes('in the world'), 'and your world rank is shown');
  await page.screenshot({ path: join(shots, 'world.png') });

  // The database refuses impossible scores
  const cheat = await g('__game.cloud.submitScore({ name: "Turbo Courier 10", money: 999999, deliveries: 9 })');
  check(cheat === false, 'the database rejects an impossible score');

  check(!errors.length, 'no page errors', errors.slice(0, 3).join(' | '));
} catch (error) {
  failures++;
  console.log('FAIL  crashed', error.message);
} finally {
  // Leave the real leaderboard as we found it
  const removed = await page?.evaluate(() => __game.cloud.removeScore()).catch(() => false);
  check(removed === true, 'test score removed again');
  await browser.close();
}
console.log(failures ? `\n${failures} failed` : '\nall world leaderboard checks passed');
process.exit(failures ? 1 : 0);
