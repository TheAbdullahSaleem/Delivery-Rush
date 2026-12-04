// New-player start, daily bonus, daily challenges and garage nudges.
// npm run test:engagement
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
const shots = process.env.SHOTS || join(tmpdir(), 'delivery-rush-engagement');
mkdirSync(shots, { recursive: true });
const base = pathToFileURL('index.html').href;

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

async function open({ width = 1366, height = 768, touch = false, save = null, query = '?debug&autostart' } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  if (save) {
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
  }
  await page.setViewport({ width, height, hasTouch: touch, isMobile: touch });
  await page.goto(base + query);
  await page.waitForFunction('window.__game && getComputedStyle(document.getElementById("loading")).visibility === "hidden"');
  return { page, context, g: (expr) => page.evaluate(expr) };
}
const today = Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5);
const veteran = (extra = {}) => ({
  money: 300, xp: 500, stats: { deliveries: 12, shifts: 3 }, ...extra,
});

// ---- A brand-new player collects the day-one bonus and is driving within seconds ----
{
  const { page, context, g } = await open();
  check(await g('document.getElementById("daily").classList.contains("show")'), 'first visit opens the daily rewards');
  check(await g('document.getElementById("daily-go").textContent') === 'Collect $100 & drive', 'with a Collect & drive button',
    await g('document.getElementById("daily-go").textContent'));
  check(await g('__game.save.data.money') === 0, 'nothing paid until it is collected');
  await sleep(300);
  await page.screenshot({ path: join(shots, 'first-visit-daily.png') });
  await page.click('#daily-go');
  await sleep(200);
  check(await g('__game.save.data.money') === 100, 'collecting pays the day-one $100');
  check(await g('__game.mode') === 'playing', 'and drops the new player straight into a shift');
  check(await g('__game.missions.state.timeLeft') >= 115, 'first shift has extra time', String(await g('__game.missions.state.timeLeft')));
  const first = await g('(() => { const s = __game.missions.state, p = __game.player; return Math.min(...s.jobs.map((j) => Math.abs(j.pickup.x - p.x) + Math.abs(j.pickup.z - p.z))); })()');
  check(first < 80, 'first parcel is close by', `${Math.round(first)} m`);
  check((await g('document.getElementById("toast").textContent')).includes('first parcel'), 'a first-time hint explains what to do');
  await g('__game.advance(3.3)');
  await sleep(300);
  await page.screenshot({ path: join(shots, 'first-visit.png') });
  check(!(await g('document.getElementById("daily").classList.contains("show")')), 'the daily window is gone while driving');
  await context.close();
}
{
  const { context, g } = await open({ query: '?debug' });
  check(await g('__game.mode') === 'menu', 'tests and tools can still open on the menu (?debug)');
  await context.close();
}
{
  const { context, g } = await open({ save: veteran({ daily: { day: today, streak: 1 } }) });
  check(await g('__game.mode') === 'menu', 'returning players see the menu');
  await context.close();
}

// ---- Daily bonus ---------------------------------------------------------------
{
  const { page, context, g } = await open({ save: veteran({ daily: { day: today - 1, streak: 2 } }) });
  check(await g('document.getElementById("daily").classList.contains("show")'), 'coming back the next day shows the daily bonus');
  check(await g('__game.save.data.daily.streak') === 3, 'the streak grows', String(await g('__game.save.data.daily.streak')));
  check((await g('document.getElementById("daily-bonus").textContent')).includes('$200'), 'the window shows the day 3 bonus');
  check(await g('document.getElementById("daily-go").textContent') === 'Collect $200', 'returning players get a Collect button');
  await sleep(400);
  await page.screenshot({ path: join(shots, 'daily-bonus.png') });
  await page.click('#daily-go');
  check(await g('__game.save.data.money') === 500, 'day 3 pays $200', `$${await g('__game.save.data.money')}`);
  check(!(await g('document.getElementById("daily").classList.contains("show")')), 'it closes');
  check(await g('__game.mode') === 'menu', 'and they stay on the menu');
  await context.close();
}
{
  const { page, context, g } = await open({ save: veteran({ daily: { day: today - 5, streak: 6 } }) });
  await page.keyboard.press('Escape');
  check(await g('__game.save.data.daily.streak') === 1 && await g('__game.save.data.money') === 400, 'missing days restarts the streak at day 1 ($100), Escape collects too');
  await context.close();
}
{
  const { context, g } = await open({ save: veteran({ daily: { day: today, streak: 4 } }) });
  check(await g('__game.save.data.money') === 300 && !(await g('document.getElementById("daily").classList.contains("show")')), 'no second bonus on the same day');
  await context.close();
}

// ---- Daily challenges --------------------------------------------------------------
{
  const { page, context, g } = await open({ save: veteran({ daily: { day: today, streak: 2 } }) });
  const list = await g('__game.daily.challenges()');
  check(list.length === 3 && new Set(list.map((c) => c.id)).size === 3, 'three different challenges today', list.map((c) => c.text).join(' / '));
  check(await g('document.querySelectorAll(".daily-card .challenges li").length') === 3, 'the menu lists them');
  await page.screenshot({ path: join(shots, 'menu-daily.png') });
  // Complete one through real play events
  const pick = list.find((c) => ['deliveries', 'combo', 'shift', 'express', 'near', 'air', 'star'].includes(c.id));
  const money = await g('__game.save.data.money');
  const done = await g(`(() => {
    const d = __game.daily;
    const c = d.challenges().find((x) => x.id === '${pick.id}');
    return d.progress(c.id, c.target, 'max').length;
  })()`);
  check(done === 1 && (await g('__game.daily.challenges()')).find((c) => c.id === pick.id).done, `"${pick.text}" can be completed`);
  check(await g('__game.daily.progress("' + pick.id + '", 99, "max").length') === 0, 'a challenge pays only once');
  check(await g('__game.save.data.money') === money, 'progress alone does not pay; the game pays on completion', '');
  await context.close();
}
{
  // In play: deliveries count and the reward is paid
  const challenge = { id: 'deliveries', target: 1, progress: 0, done: false };
  const { context, g } = await open({
    save: veteran({ daily: { day: today, streak: 2, challengeDay: today, challenges: [challenge, { id: 'near', target: 4, progress: 0, done: false }, { id: 'air', target: 2, progress: 0, done: false }] } }),
  });
  await g(`(() => { document.querySelector('#menu [data-action="start"]').click(); })()`);
  await g('__game.advance(3.3)');
  const before = await g('__game.save.data.money');
  await g(`(() => {
    const s = __game.missions.state;
    __game.player.place(s.jobs[0].pickup.x, s.jobs[0].pickup.z, 0); __game.advance(0.7);
    __game.player.place(s.carried[0].job.drop.x, s.carried[0].job.drop.z, 0); __game.advance(0.7);
  })()`);
  const after = await g('__game.save.data.money');
  const earned = await g('__game.missions.state.earnings');
  check(after - before >= earned + 150, 'finishing a challenge in play pays its reward', `+$${after - before}, delivery $${earned}`);
  check((await g('document.getElementById("toast").textContent')).includes('Daily challenge complete'), 'and says so');

  // Golden parcels: appear after the first delivery, pay big, and expire if ignored
  await g('__game.missions.state.goldTimer = 0.05; __game.advance(0.2)');
  const gold = await g('(() => { const j = __game.missions.state.jobs.find((x) => x.type === "gold"); return j ? { pay: j.pay, distance: j.distance, expires: j.expires } : null; })()');
  check(gold && gold.expires > 25, 'a golden parcel appears', JSON.stringify(gold));
  check(gold && gold.pay >= Math.round((22 + gold.distance * 0.24) * 2.4), 'it pays about 2.5×', gold && `$${gold.pay}`);
  check((await g('document.getElementById("toast").textContent')).includes('Golden parcel'), 'the player is told where it is');
  check(await g('__game.target && __game.target.job.type === "gold"'), 'the arrow heads for it');
  const timeBefore = await g('__game.missions.state.timeLeft');
  const goldPaid = await g(`(() => {
    const s = __game.missions.state;
    const j = s.jobs.find((x) => x.type === 'gold');
    const before = s.earnings;
    __game.player.place(j.pickup.x, j.pickup.z, 0); __game.advance(0.7);
    __game.player.place(j.drop.x, j.drop.z, 0); __game.advance(0.7);
    return s.earnings - before;
  })()`);
  check(goldPaid >= gold.pay, 'delivering it pays out', `$${goldPaid}`);
  check(await g('__game.missions.state.timeLeft') > timeBefore + 8, 'and adds extra time');
  await g('__game.missions.state.goldTimer = 0.05; __game.advance(0.2)');
  await g('__game.missions.state.jobs.find((x) => x.type === "gold").expires = 0.05; __game.advance(0.2)');
  check(await g('!__game.missions.state.jobs.some((x) => x.type === "gold") && __game.missions.state.jobs.length === 3'), 'an ignored golden parcel disappears and is replaced');
  await context.close();
}

// ---- Overtime ---------------------------------------------------------------------------
{
  const { page, context, g } = await open({ save: veteran({ daily: { day: today, streak: 1 } }) });
  await g('document.querySelector("#menu [data-action=start]").click()');
  await g('__game.advance(3.3); __game.missions.state.timeLeft = 1; __game.advance(1.5)');
  check(await g('__game.mode === "overtime" && document.getElementById("overtime").classList.contains("show")'), 'time up offers overtime');
  const frozen = await g('__game.missions.state.timeLeft');
  await g('__game.advance(2)');
  check(await g('__game.missions.state.timeLeft') === frozen, 'the game waits while the player decides');
  await page.screenshot({ path: join(shots, 'overtime.png') });
  await page.click('#overtime [data-action="overtime-yes"]');
  check(await g('__game.mode === "playing" && __game.missions.state.timeLeft >= 29'), 'Keep going adds 30 seconds');
  await g('__game.missions.state.timeLeft = 1; __game.advance(1.5)');
  check(await g('__game.mode') === 'results', 'overtime is offered once per shift');
  await sleep(300);
  await page.click('#results [data-action="again"]');
  await g('__game.advance(3.3); __game.missions.state.timeLeft = 1; __game.advance(1.5)');
  check(await g('__game.mode') === 'overtime', 'each new shift gets its own overtime');
  await page.click('#overtime [data-action="overtime-no"]');
  check(await g('__game.mode') === 'results', 'Finish shift goes to the results');
  await context.close();
}

// ---- Garage nudge ---------------------------------------------------------------------
{
  const { context, g } = await open({ save: veteran({ money: 20, daily: { day: today, streak: 1 } }) });
  check(!(await g('document.querySelector("#menu [data-action=garage]").classList.contains("notify")')), 'no garage dot when nothing is affordable');
  await context.close();
}
{
  const { context, g } = await open({ save: veteran({ money: 900, daily: { day: today, streak: 1 } }) });
  check(await g('document.querySelector("#menu [data-action=garage]").classList.contains("notify")'), 'garage dot appears when an upgrade is affordable');
  await context.close();
}

// ---- Daily rewards and missions are listed on the home screen ----------------------
for (const [w, h, touch] of [[1366, 768, false], [1024, 768, true], [390, 844, true], [844, 390, true], [568, 320, true]]) {
  const { page, context, g } = await open({ width: w, height: h, touch, save: veteran({ daily: { day: today, streak: 3 } }) });
  const card = await g(`(() => {
    const c = document.querySelector('.daily-card');
    const r = c.getBoundingClientRect();
    return {
      shown: getComputedStyle(c).display !== 'none' && r.width > 0 && r.bottom <= innerHeight && r.right <= innerWidth,
      days: c.querySelectorAll('.daily-days i').length, got: c.querySelectorAll('.daily-days i.got').length,
      missions: c.querySelectorAll('.challenges li').length, buttons: c.querySelectorAll('button').length,
    };
  })()`);
  check(card.shown && card.days === 7 && card.got === 3 && card.missions === 3 && card.buttons === 0,
    `home ${w}x${h} lists 7 daily rewards and 3 missions, no buttons`, JSON.stringify(card));
  if (w === 390) await page.screenshot({ path: join(shots, 'home-390x844.png') });
  await context.close();
}
{
  // The results screen links to it too
  const { page, context, g } = await open({ save: veteran({ daily: { day: today, streak: 2 } }) });
  await g('document.querySelector("#menu [data-action=start]").click()');
  await g('__game.advance(3.3)');
  await page.keyboard.press('Escape');
  await sleep(300);
  await page.click('#pause [data-action="end"]');
  await sleep(400);
  await page.click('#r-daily');
  await sleep(300);
  check(await g('document.getElementById("daily").classList.contains("show")'), 'the results screen opens the daily window');
  await context.close();
}
{
  // The day-one bonus is paid once: not again at the menu after the first shift
  const { page, context, g } = await open();
  await page.click('#daily-go');
  await g('__game.advance(3.3)');
  await page.keyboard.press('Escape');
  await sleep(300);
  await page.click('#pause [data-action="end"]');
  await sleep(400);
  const before = await g('__game.save.data.money');
  await page.click('#results [data-action="menu"]');
  await sleep(400);
  check(!(await g('document.getElementById("daily").classList.contains("show")')), 'no second daily popup after the first shift');
  check(await g('__game.save.data.money') === before, 'the day-one bonus is paid only once');
  await context.close();
}

// ---- Layout on phones -------------------------------------------------------------------
for (const [w, h] of [[390, 844], [320, 568], [844, 390], [568, 320], [1366, 768], [907, 510]]) {
  const { page, context, g } = await open({ width: w, height: h, touch: w < 1000, save: veteran({ daily: { day: today - 1, streak: 1 } }) });
  await sleep(400);
  const problems = await g(`(() => {
    const out = [];
    const d = document.querySelector('#daily .dialog');
    if (d.scrollHeight - d.clientHeight > 1) out.push('daily window needs scrolling');
    const btn = document.querySelector('#daily .btn.primary').getBoundingClientRect();
    const hit = document.elementFromPoint(btn.left + btn.width / 2, btn.top + btn.height / 2);
    if (!hit || !hit.closest('#daily .btn.primary')) out.push('daily button unreachable');
    return out;
  })()`);
  check(!problems.length, `daily window fits ${w}x${h}`, problems.join(', '));
  if (w === 390) await page.screenshot({ path: join(shots, 'daily-390x844.png') });
  await page.keyboard.press('Escape');
  await sleep(300);
  const menu = await g(`(() => {
    const list = ['.menu-top', '#menu > .logo', '.menu-buttons', '.records', '.daily-card'].map((s) => [s, document.querySelector(s)])
      .filter(([, e]) => e.getClientRects().length && getComputedStyle(e).display !== 'none').map(([s, e]) => [s, e.getBoundingClientRect()]);
    const out = [];
    list.forEach(([n, a], i) => {
      if (a.right > innerWidth + 1 || a.bottom > innerHeight + 1) out.push(n + ' off screen');
      list.slice(i + 1).forEach(([m, b]) => {
        if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) out.push(n + ' x ' + m);
      });
    });
    const m = document.getElementById('menu');
    if (m.scrollHeight - m.clientHeight > 1) out.push('menu needs scrolling');
    return out;
  })()`);
  check(!menu.length, `menu with daily info fits ${w}x${h}`, menu.join(', '));
  await context.close();
}

check(!errors.length, 'no script errors', errors.slice(0, 4).join(' | '));
await browser.close();
console.log(`\n${failures ? `${failures} check(s) failed` : 'All engagement checks passed'}. Screenshots: ${shots}`);
process.exit(failures ? 1 : 0);
