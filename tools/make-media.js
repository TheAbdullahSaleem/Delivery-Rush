// Renders the CrazyGames store media straight from the game:
//   three cover images and two silent preview videos.
// Usage: npm run media            (everything)
//        npm run media -- covers  (images only)
import puppeteer from 'puppeteer-core';
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const root = resolve('.');
const out = join(root, 'publishing', 'crazygames');
mkdirSync(out, { recursive: true });
const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
const url = `${pathToFileURL(join(root, 'index.html')).href}?debug`;
const only = process.argv[2];
const frames = process.env.FRAMES || tmpdir();

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  protocolTimeout: 600000,
  args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files'],
});

async function openGame(width, height, scale = 1) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error(e.message));
  await page.setViewport({ width, height, deviceScaleFactor: scale });
  await page.goto(url);
  await page.waitForFunction('window.__game && document.getElementById("loading").classList.contains("done")');
  await page.evaluate(() => document.fonts.ready);
  return page;
}

// ---------------------------------------------------------------- Covers
const COVERS = [
  // size, camera distance/height/angle, where the car sits in frame, title placement
  { name: 'cover-landscape-1920x1080', w: 1920, h: 1080, dist: 13, high: 3.4, angle: -1.25, fov: 44, shift: [-0.2, -0.06], logo: 'left:90px;top:120px;transform:scale(2.05);transform-origin:top left' },
  { name: 'cover-portrait-800x1200', w: 800, h: 1200, dist: 15, high: 5, angle: -1.1, fov: 52, shift: [0, -0.17], logo: 'left:50%;top:60px;transform:translateX(-50%) scale(1.32);transform-origin:top center' },
  { name: 'cover-square-800x800', w: 800, h: 800, dist: 14, high: 4, angle: -1.15, fov: 50, shift: [0, -0.17], logo: 'left:50%;top:28px;transform:translateX(-50%) scale(1.02);transform-origin:top center' },
];

async function cover(spec) {
  const page = await openGame(spec.w, spec.h);
  await page.evaluate((c) => {
    const g = __game;
    const { player, scene, rig, renderer, particles } = g;
    g.freeze(true);
    g.save.data.settings.time = 'day';
    g.environment.apply('day');

    // Stage a red pickup flying off a park ramp, parcels spilling out of the back
    const V = { id: 'pickup', length: 4.8, width: 2.25, engine: 1 };
    player.setVehicle(V, { cargo: 3 }, 0xff4a3d);
    const ramp = g.ramps.list[0];
    const heading = Math.atan2(ramp.dx, ramp.dz);
    const x = ramp.x + ramp.dx * 12.5;
    const z = ramp.z + ramp.dz * 12.5;
    const sx = -ramp.dz; // sideways
    const sz = ramp.dx;
    player.place(x, z, heading);
    player.setParcels(3);
    player.model.root.position.y = 3.2;
    player.model.body.rotation.set(-0.2, 0, 0.06);
    for (const w of player.model.wheels) {
      w.pivot.position.y -= 0.14; // wheels hang down in the air
      if (w.front) w.pivot.rotation.y = 0.18;
    }
    const parcel = player.model.parcels[0];
    for (const [back, side, up, rx, ry, rz, s] of [
      [3.6, 1.6, 5.4, 0.6, 0.5, 0.4, 0.95], [5.4, -1.8, 4.6, -0.5, 1.1, 0.8, 0.85],
      [7.2, 0.6, 3.6, 1.1, 0.2, -0.7, 0.8], [2.4, -2.9, 6.1, 0.3, -0.6, 0.9, 0.7],
    ]) {
      const box = parcel.clone();
      box.visible = true;
      box.position.set(x - ramp.dx * back + sx * side, up, z - ramp.dz * back + sz * side);
      box.rotation.set(rx, ry, rz);
      box.scale.setScalar(s * 1.15);
      scene.add(box);
    }
    g.traffic.cars.forEach((car) => (car.model.root.visible = false));
    // Dust kicked up off the lip of the ramp
    const lipX = ramp.x + ramp.dx * 7.5;
    const lipZ = ramp.z + ramp.dz * 7.5;
    for (let i = 0; i < 40; i++) {
      particles.smoke(lipX + (Math.random() - 0.5) * 3, 1.6 + Math.random(), lipZ + (Math.random() - 0.5) * 3, 0xf4f0e6, 1.1);
      particles.update(0.012, c.h * 2);
    }
    for (const t of g.missions.tokens) t.mesh.visible = false;

    const camera = rig.camera;
    const a = player.heading + c.angle;
    // A low camera looking up makes the jump feel big
    camera.position.set(x + Math.sin(a) * c.dist, c.high * 0.55, z + Math.cos(a) * c.dist);
    camera.aspect = c.w / c.h;
    camera.fov = c.fov;
    camera.lookAt(x, 3.4, z);
    camera.setViewOffset(c.w, c.h, c.shift[0] * c.w, c.shift[1] * c.h, c.w, c.h);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(2); // supersampled for crisp edges
    renderer.setSize(c.w, c.h, false);
    g.environment.update(2, player, camera);
    renderer.render(scene, camera);

    // Only the art and the title belong on a cover
    for (const id of ['menu', 'hud', 'touch', 'loading', 'vignette']) document.getElementById(id).style.display = 'none';
    document.getElementById('game').style.filter = 'saturate(1.16) contrast(1.04)';
    const lines = document.getElementById('speedlines');
    lines.style.opacity = 0.45;
    const logo = document.querySelector('#menu > .logo').cloneNode(true);
    logo.setAttribute('style', `position:fixed;z-index:99;margin:0;align-items:${c.w > c.h ? 'flex-start' : 'center'};${c.logo}`);
    // Fixed type sizes so every cover scales from the same lockup
    logo.querySelector('.mark').style.cssText = 'width:116px;height:80px';
    logo.querySelector('span').style.fontSize = '72px';
    logo.querySelector('strong').style.fontSize = '140px';
    document.body.append(logo);
  }, spec);
  await new Promise((r) => setTimeout(r, 400));
  const file = join(out, `${spec.name}.png`);
  await page.screenshot({ path: file });
  console.log('cover', spec.name, `${Math.round(statSync(file).size / 1024)} KB`);
  await page.close();
}

// ---------------------------------------------------------------- Videos
const FPS = 30;
const SECONDS = 18;

/** Installs a seeded autopilot so a recording can be repeated exactly. */
const autopilot = () => {
  const held = {};
  const send = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code }));
  const key = (code, down) => {
    if (Boolean(held[code]) === down) return;
    held[code] = down;
    send(down ? 'keydown' : 'keyup', code);
  };
  let stuck = 0;
  window.__drive = (dt) => {
    const { player, route } = __game;
    if (!route) return;
    let aim = route[route.length - 1];
    let left = 10;
    for (let i = 2; i < route.length; i++) {
      const [ax, az] = route[i - 1];
      const [bx, bz] = route[i];
      const len = Math.hypot(bx - ax, bz - az);
      if (len >= left) {
        aim = [ax + ((bx - ax) * left) / len, az + ((bz - az) * left) / len];
        break;
      }
      left -= len;
    }
    const d = Math.atan2(aim[0] - player.x, aim[1] - player.z) - player.heading;
    const turn = Math.atan2(Math.sin(d), Math.cos(d));
    const sharp = Math.abs(turn) > 0.35;
    const limit = sharp ? 10 : 22;
    key('KeyA', turn > 0.07);
    key('KeyD', turn < -0.07);
    key('KeyW', player.forwardSpeed < limit);
    key('KeyS', player.forwardSpeed > limit + 5);
    key('ShiftLeft', Math.abs(turn) < 0.1 && player.forwardSpeed > 11);
    stuck = player.speed < 1.5 ? stuck + dt : 0;
    if (stuck > 1.2) {
      send('keydown', 'KeyR');
      send('keyup', 'KeyR');
      stuck = 0;
    }
  };
};

/** Start a shift and line up a short pickup and drop-off, so the clip shows a delivery. */
const startStaged = (page) => page.evaluate(() => {
  let a = 7;
  Math.random = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const g = __game;
  g.freeze(true);
  g.save.data.settings.time = 'day';
  g.save.data.stats.shifts = 5; // no first-time hints
  g.save.data.tokens = [];
  document.querySelector('[data-action="start"]').click();
  for (let i = 0; i < 200; i++) g.step(1 / 60);
  document.getElementById('toast').style.display = 'none';
  document.getElementById('countdown').style.display = 'none';

  const { player, missions, city, traffic, rig } = g;
  const road = -90;
  traffic.setDensity(12);
  traffic.clearAround(road, -100, 70);
  player.place(road - 3.4, -176, 0);
  rig.snap(player, 0);
  const onRoad = (from, to) => city.addresses.find((p) => Math.abs(p.x - road) < 4 && p.z > from && p.z < to);
  const pickup = onRoad(-140, -100);
  const drop = onRoad(-80, -40);
  const job = missions.state.jobs[0];
  Object.assign(job, { pickup, drop, distance: Math.abs(drop.z - pickup.z), type: 'standard', pay: 64 });
  missions.state.jobs.length = 1;
  missions.refresh();
  g.step(1 / 60);
});

// The encoder runs in its own browser: switching tabs would blur the game,
// and the game rightly pauses itself when it loses focus.
let encoderBrowser = null;

async function createEncoder(width, height) {
  encoderBrowser ??= await puppeteer.launch({
    executablePath: browserPath, headless: true, protocolTimeout: 600000,
    args: ['--edge-skip-compat-layer-relaunch', '--enable-gpu', '--allow-file-access-from-files'],
  });
  const page = await encoderBrowser.newPage();
  const shell = join(tmpdir(), 'dr-encoder.html');
  const muxer = readFileSync(join(root, 'node_modules/mp4-muxer/build/mp4-muxer.js'), 'utf8');
  writeFileSync(shell, '<!doctype html><title>encoder</title>');
  await page.goto(pathToFileURL(shell).href);
  await page.addScriptTag({ content: muxer });
  await page.evaluate(({ width: w, height: h, fps }) => {
    const target = new Mp4Muxer.ArrayBufferTarget();
    const mux = new Mp4Muxer.Muxer({ target, video: { codec: 'avc', width: w, height: h }, fastStart: 'in-memory' });
    const encoder = new VideoEncoder({
      output: (chunk, meta) => mux.addVideoChunk(chunk, meta),
      error: (e) => console.error(e.message),
    });
    encoder.configure({ codec: 'avc1.640028', width: w, height: h, bitrate: 9_000_000, framerate: fps });
    let n = 0;
    window.add = async (data) => {
      const blob = await (await fetch(`data:image/jpeg;base64,${data}`)).blob();
      const bitmap = await createImageBitmap(blob);
      const frame = new VideoFrame(bitmap, { timestamp: (n * 1e6) / fps, duration: 1e6 / fps });
      encoder.encode(frame, { keyFrame: n % (fps * 2) === 0 });
      frame.close();
      bitmap.close();
      n++;
      while (encoder.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 5));
    };
    window.finish = async () => {
      await encoder.flush();
      mux.finalize();
      const url = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(new Blob([target.buffer]));
      });
      return url.slice(url.indexOf(',') + 1);
    };
  }, { width, height, fps: FPS });
  return page;
}

async function video(name, cssWidth, cssHeight, scale, coverFile) {
  const width = cssWidth * scale;
  const height = cssHeight * scale;
  // The first half second is the static cover, so the transition is seamless
  const still = await openGame(width, height);
  await still.evaluate((src) => new Promise((done) => {
    document.body.innerHTML = '';
    document.body.style.cssText = 'margin:0;background:#1d2733';
    const img = new Image();
    img.onload = done;
    img.style.cssText = 'width:100vw;height:100vh;object-fit:cover';
    img.src = src;
    document.body.append(img);
  }), `data:image/png;base64,${readFileSync(coverFile).toString('base64')}`);
  const coverFrame = await still.screenshot({ type: 'jpeg', quality: 93, encoding: 'base64' });
  await still.close();
  const game = await openGame(cssWidth, cssHeight, scale);
  const encoder = await createEncoder(width, height);
  await game.evaluate(autopilot);
  await startStaged(game);
  await game.evaluate(() => {
    __game.renderer.setPixelRatio(window.devicePixelRatio);
    __game.renderer.setSize(window.innerWidth, window.innerHeight, false);
  });

  for (let i = 0; i < FPS / 2; i++) await encoder.evaluate((d) => window.add(d), coverFrame);

  for (let f = 0; f < FPS * SECONDS - FPS / 2; f++) {
    const mode = await game.evaluate((dt) => {
      window.__drive(dt);
      __game.step(dt);
      // Keep CSS and coin animations in step with video time, not wall time
      for (const animation of document.getAnimations()) {
        animation.pause();
        animation.currentTime = (Number(animation.currentTime) || 0) + dt * 1000;
        if (animation.currentTime >= animation.effect.getComputedTiming().endTime &&
            animation.effect.getComputedTiming().iterations !== Infinity) animation.finish();
      }
      return __game.mode;
    }, 1 / FPS);
    if (mode !== 'playing') throw new Error(`${name}: the game left play (${mode}) at frame ${f}`);
    const shot = await game.screenshot({ type: 'jpeg', quality: 90, encoding: 'base64' });
    await encoder.evaluate((d) => window.add(d), shot);
    // A few stills to look over without needing a video player
    if ([75, 180, 360].includes(f)) writeFileSync(join(frames, `${name}-${f}.jpg`), Buffer.from(shot, 'base64'));
    if (f % 90 === 0) process.stdout.write('.');
  }
  const state = await game.evaluate(() => ({
    deliveries: __game.missions.state.deliveries, earnings: __game.missions.state.earnings,
  }));
  const file = join(out, `${name}.mp4`);
  writeFileSync(file, Buffer.from(await encoder.evaluate(() => window.finish()), 'base64'));

  // Read it back to make sure it plays with the expected size and length
  const check = await encoder.evaluate((src) => new Promise((done) => {
    const v = document.createElement('video');
    v.onloadedmetadata = () => done({ w: v.videoWidth, h: v.videoHeight, seconds: v.duration });
    v.onerror = () => done({ error: v.error?.message });
    v.src = src;
  }), pathToFileURL(file).href);
  console.log(`\nvideo ${name}`, JSON.stringify(check), `${(statSync(file).size / 1e6).toFixed(1)} MB`, JSON.stringify(state));
  if (!state.deliveries) throw new Error(`${name}: no delivery happened in the clip`);
  await game.close();
  await encoder.close();
}

/** Plays the staged route without recording: a quick check of what the clip will show. */
async function dryRun() {
  const game = await openGame(1280, 720);
  await game.evaluate(autopilot);
  await startStaged(game);
  const events = await game.evaluate((frames, dt) => {
    const seen = [];
    let carried = 0;
    let delivered = 0;
    for (let f = 0; f < frames; f++) {
      window.__drive(dt);
      __game.step(dt);
      const s = __game.missions.state;
      if (s.deliveries > delivered) seen.push(`delivery at ${(f * dt).toFixed(1)}s`);
      else if (s.carried.length > carried) seen.push(`pickup at ${(f * dt).toFixed(1)}s`);
      carried = s.carried.length;
      delivered = s.deliveries;
    }
    return seen;
  }, FPS * SECONDS - FPS / 2, 1 / FPS);
  console.log('staged run:', events.join(', ') || 'nothing happened');
  await game.close();
}

if (only === 'dry') await dryRun();
else {
  if (only !== 'videos') for (const spec of COVERS) await cover(spec);
  if (only !== 'covers') {
    await video('preview-landscape-1920x1080', 1280, 720, 1.5, join(out, 'cover-landscape-1920x1080.png'));
    await video('preview-portrait-1080x1620', 540, 810, 2, join(out, 'cover-portrait-800x1200.png'));
  }
}
await encoderBrowser?.close();
await browser.close();
