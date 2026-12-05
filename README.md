# Delivery Rush 3D

An arcade delivery driving game in a low-poly island city, built with Three.js, HTML, CSS and JavaScript.

## Play

**Double-click `index.html`.** No server or install is needed: the game ships pre-built in `dist/game.js` and loads nothing from the internet.

`npm start` serves it at <http://localhost:5173>. To host it yourself, upload `index.html`, `css/`, `dist/` and `assets/`.

## Publish to CrazyGames

The upload build, cover images, preview videos and form text are in [`publishing/crazygames/`](publishing/crazygames/). Start with [SUBMISSION.md](publishing/crazygames/SUBMISSION.md).

## Browser support

Current Chrome, Edge, Firefox and Safari on desktop, phones and tablets. The game uses WebGL 2 where available and falls back to WebGL 1 on older hardware. `npm run test:compat` checks Chromium, Firefox and WebKit (Safari's engine) across 18 screen sizes; real phones still need a hands-on check.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Accelerate / brake & reverse | W / S or ↑ / ↓ | Gas / Brake |
| Steer | A / D or ← / → | Slider, steering wheel or tilt (choose in Settings) |
| Drift | Space | Drift |
| Nitro | Shift | Bolt button |
| Horn | H | Horn |
| Camera | C | Settings |
| Back to road | R | Pause menu |
| Pause / mute | P or Esc / M | Pause button |

On a phone or tablet, the first Play asks how to steer (slider, steering wheel or tilt). Change it any time from the pause menu or Settings → Phone controls, which also has auto accelerate, button sizes and a left-handed layout.

## The game

- Drive into a beam to collect a parcel, then head for the green beam: the arrow points straight at it and the mini-map shows the road route.
- Standard, Express (pays more, be quick) and Fragile (pays more, don't crash) orders.
- Pickups and deliveries add time. Back-to-back deliveries build a combo worth up to 2.5×.
- When the clock hits zero, one overtime per shift gives 30 more seconds.
- Golden parcels turn up every 40–60 seconds: 2.5× pay and extra time, but only if grabbed within 30 seconds.
- Near misses and drifting refill nitro.
- Jump ramps in the parks and the central plaza: big air pays a small bonus and tops up nitro.
- New players start driving immediately in an easier first shift with hints; phones default to auto accelerate.
- A daily login bonus with a 7-day streak and three daily missions, listed right on the home screen. The first time someone opens the game, the daily rewards window greets them; *Collect $100 & drive* pays the bonus and starts their first shift.
- A leaderboard (trophy button): your five best shifts ranked against ten fictional city couriers, arcade high-score style, with "#7 in the city. Next: beat Lulu Lightfoot" on the results screen; plus your online race record (races, wins, win rate, best race). The **World** tab is a live worldwide top 50 kept in Firebase (see below); the City and Online tabs are stored with the save.
- **CrazyGames leaderboard**: every finished shift's earnings are sent with `CrazyGames.SDK.user.submitScore`, encrypted with AES-GCM as their docs require. CrazyGames shows the leaderboard on the game page. To switch it on, enable leaderboards for the game in the Developer Portal, copy the encryption key from its *Leaderboard* tab into `LEADERBOARD_KEY` in `src/platform.js`, and run `npm run package`. With the key empty, nothing is sent.
- Six vehicles, five upgrade tracks, paint colours and driver levels.
- 25 hidden stars, a Free Drive mode, and day, sunset and night shifts.
- **2 Players** (computers): split-screen race on one keyboard or with game controllers. Three minutes, shared parcels, most money wins. Player 1: WASD, Space drift, Left Shift nitro. Player 2: arrow keys, Enter drift, Right Shift nitro.
- **Online**: one player taps *Create a room* and shares the 5-letter code (or the invite link); up to 3 friends tap *Join* and type it. The host starts a 3-minute race: everyone drives in the same city for the same 5 parcels, and the host's game decides who got each parcel, keeps the clock and the scores. Player names are picked from a built-in word list, so there is no free text chat or naming to moderate.

  Rooms run on **Firebase** (Realtime Database, free Spark plan) while it has room for them, and fall back to **player-hosted** rooms when Firebase is unreachable or busy. The lobby shows which one a room is using ("Online server" or "Player-hosted"). The free plan allows 100 live connections, so the game keeps Firebase rooms under 80 players at once and only connects while someone is in a room; the World leaderboard uses plain web requests that do not take a connection.

  Player-hosted play is peer-to-peer (WebRTC through [PeerJS](https://peerjs.com/)). The free public PeerJS broker only introduces the players; the game traffic then goes directly between browsers. For a launch you control, run your own `peerjs-server` and put its address in `BROKER` in `src/net.js`. A few strict networks (some offices and mobile carriers) block direct connections; those players would need a TURN server added to the same settings.
- Progress is saved in the browser, or through the CrazyGames Data module on CrazyGames.

## Develop

```bash
npm install
npm run dev          # rebuild on save
npm run build        # minified bundle in dist/
npm test             # play through the game in headless Edge or Chrome
npm run test:portal  # CrazyGames SDK events and iframe sizes
npm run test:compat  # Chromium, Firefox and WebKit (first: npx playwright install firefox webkit)
npm run test:audio   # every sound is audible and nothing clips
npm run test:touch   # wheel, tilt and other touch options on phone and tablet sizes
npm run test:split   # two-player split screen
npm run test:online  # online rooms with two real browsers (needs internet)
npm run test:cloud   # the same, forced onto Firebase
npm run test:direct  # the same, forced onto player-hosted
node tools/test-world.js  # World leaderboard: posts one score to the live database, then deletes it
npm run test:ramps   # every ramp launches and lands cleanly
npm run test:engagement  # first-visit start, daily bonus, challenges, garage dot
npm run test:board   # leaderboard
npm run package      # CrazyGames upload folder and zip
npm run media        # cover images and preview videos
```

Edit files in `src/`, not `dist/`. Set `BROWSER_PATH` if the tests cannot find a browser. Adding `?debug` to the page URL exposes `window.__game` for inspection.

| File | Contents |
| --- | --- |
| `src/main.js` | Game states, main loop, rewards |
| `src/config.js` | Vehicles, upgrades and tuning values |
| `src/city.js`, `src/geo.js`, `src/props.js` | City generation, mesh merging, knockable props |
| `src/player.js` | Vehicle physics and collisions |
| `src/traffic.js` | AI cars, traffic lights, pedestrians |
| `src/missions.js` | Orders, timer, combos, stars |
| `src/guide.js`, `src/minimap.js` | Destination arrow and GPS map |
| `src/models.js` | Vehicle and pedestrian models |
| `src/camera.js`, `src/environment.js`, `src/effects.js` | Cameras, lighting and sky, particles |
| `src/ui.js`, `src/input.js` | Menus, HUD and controls |
| `src/audio.js`, `src/save.js` | Synthesised sound and music, saved progress |
| `src/versus.js` | Two-player split screen |
| `src/online.js` | Online rooms: lobby, host-refereed race, remote cars |
| `src/cloud.js` | Firebase: sign-in, World leaderboard, Firebase-hosted rooms |
| `src/net.js` | Peer-to-peer connections (PeerJS), room codes, heartbeats |
| `src/ramps.js` | Jump ramps |
| `src/daily.js` | Daily bonus and challenges |
| `src/leaderboard.js` | World, City and Online leaderboards |
| `src/platform.js` | Optional CrazyGames SDK adapter |

## Credits

[Three.js](https://threejs.org) (MIT). Lilita One and Fira Sans fonts (SIL Open Font License, see the licence files in `assets/fonts/`). Models, textures and sounds are generated by the game's own code.

## Firebase

Project `delivery-rush-ee1b8`, Realtime Database in the US, Anonymous sign-in enabled. Players sign in anonymously (no account or personal data). The database rules allow each player to write only their own score, only to improve it, only up to $20,000 and at most once every 5 seconds, and only the room host can control a room. The web API key in `src/cloud.js` is meant to be public; the rules are what protect the data. Tests run with `?debug` never post to the World leaderboard.
