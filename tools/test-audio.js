// Measures the game's actual sound output: everything must be audible and
// nothing may clip. npm run test:audio
import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ['--edge-skip-compat-layer-relaunch', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

// Tap whatever is connected to the speakers
await page.evaluateOnNewDocument(() => {
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (target, ...rest) {
    if (target === this.context.destination) {
      window.tap = this.context.createAnalyser();
      window.tap.fftSize = 2048;
      window.audioContext = this.context;
      connect.call(this, window.tap);
    }
    return connect.call(this, target, ...rest);
  };
  window.measure = (ms) => new Promise((resolve) => {
    const data = new Float32Array(window.tap.fftSize);
    let peak = 0;
    let sum = 0;
    let n = 0;
    const timer = setInterval(() => {
      window.tap.getFloatTimeDomainData(data);
      for (const v of data) {
        peak = Math.max(peak, Math.abs(v));
        sum += v * v;
        n++;
      }
    }, 20);
    setTimeout(() => {
      clearInterval(timer);
      resolve({ peak, rms: Math.sqrt(sum / n) });
    }, ms);
  });
});
await page.goto(`${pathToFileURL('index.html').href}?debug`);
await page.waitForFunction('window.__game');

let failures = 0;
const report = (name, { peak, rms }, min = 0.02) => {
  const ok = peak >= min && peak <= 0.98;
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(28)} peak ${peak.toFixed(3)}  rms ${rms.toFixed(3)}`);
};
const run = (code, ms) => page.evaluate(`(async () => { const a = __game.audio; ${code}; return measure(${ms}); })()`);

await page.evaluate(() => {
  __game.freeze(true);
  __game.audio.unlock();
});
await page.waitForFunction('window.audioContext && window.audioContext.state === "running"', { timeout: 15000 });

report('menu music', await run("a.setVolumes(0.8, 0.45); a.setScene('menu')", 7000));
report('driving music', await run("a.setScene('drive')", 9000));
await run('a.setVolumes(0.8, 0)', 1500);
for (const [name, code] of [
  ['engine idling', 'a.drive(true, { speed: 0, top: 18 })'],
  ['engine at speed', 'a.drive(true, { speed: 17, top: 18, throttle: 1 })'],
  ['drift and nitro', 'a.drive(true, { speed: 15, top: 18, throttle: 1, drift: 1, boosting: true })'],
  ['electric motor', 'a.drive(true, { speed: 20, top: 28, throttle: 1, pitch: 2.1 })'],
]) report(name, await run(code, 900));
await run('a.drive(false)', 1200);
for (const [name, code] of [
  ['button click', 'a.click()'], ['pickup', 'a.pickup()'], ['delivery', 'a.deliver(1)'], ['delivery, big combo', 'a.deliver(8)'],
  ['coin', 'a.coin()'], ['star', 'a.star()'], ['near miss', 'a.nearMiss()'], ['hard crash', 'a.crash(18)'], ['thud', 'a.thud()'],
  ['horn', 'a.horn()'], ['countdown go', 'a.countdown(true)'], ['clock tick', 'a.tick()'], ['combo lost', 'a.comboLost()'],
  ['time up', 'a.gameOver()'], ['level up', 'a.levelUp()'],
]) {
  report(name, await run(code, 900));
  await run('void 0', 500);
}
report('everything at once', await run(
  "a.setVolumes(1, 1); a.setScene('drive'); a.drive(true, { speed: 18, top: 18, throttle: 1, drift: 1, boosting: true }); a.deliver(8); a.crash(20); a.levelUp(); a.horn()",
  2000));
const quiet = await run('a.drive(false); a.setMuted(true); await new Promise((r) => setTimeout(r, 800))', 700);
console.log(`${quiet.peak < 0.005 ? 'PASS' : 'FAIL'}  mute silences everything      peak ${quiet.peak.toFixed(4)}`);
if (quiet.peak >= 0.005) failures++;
console.log(`${errors.length ? 'FAIL' : 'PASS'}  no script errors ${errors.join(' | ')}`);
failures += errors.length;
await browser.close();
console.log(failures ? `${failures} problem(s)` : 'All sound checks passed');
process.exit(failures ? 1 : 0);
