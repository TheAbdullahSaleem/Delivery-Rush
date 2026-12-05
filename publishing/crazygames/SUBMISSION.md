# CrazyGames Basic Launch submission

Everything the submission form asks for. Upload at <https://developer.crazygames.com>.

## Files

| Form field | File |
| --- | --- |
| Game files | everything inside `build/` (or `delivery-rush-3d.zip`) |
| Landscape cover (1920×1080) | `cover-landscape-1920x1080.png` |
| Portrait cover (800×1200) | `cover-portrait-800x1200.png` |
| Square cover (800×800) | `cover-square-800x800.png` |
| Landscape preview video | `preview-landscape-1920x1080.mp4` |
| Portrait preview video | `preview-portrait-1080x1620.mp4` |

Upload the contents of `build/`, so that `index.html` is at the top level.

## Settings to choose

- **Engine:** HTML5
- **CrazyGames SDK:** yes (v3, basic events; no ads)
- **Progress save:** turn this **on**. The game saves through the SDK Data module, which is disabled otherwise.
- **Orientation:** landscape and portrait
- **Mobile support:** yes (touch controls). See the note below before ticking it.
- **Multiplayer:** yes. Online rooms for 2-4 players (create a room, friends join with a 5-letter code or a CrazyGames invite link) and 2-player split screen on one computer. Online rooms run on Firebase Realtime Database when it has capacity, otherwise peer-to-peer (WebRTC/PeerJS). Players sign in anonymously; there is no chat, and player names come from a fixed word list. A worldwide leaderboard is also kept in Firebase.
- **Category:** Driving
- **Suggested tags:** driving, car, delivery, 3D, low poly, arcade, 2 player

## Title

Delivery Rush 3D

## Short description

Grab parcels, race across a low-poly island city and drop them off before the clock runs out.

## Full description

You're the newest courier on the island. Pick up parcels from shops, offices and parks, follow the arrow and the mini-map, and get them to the door before time runs out. Deliver back to back to build a combo worth up to 2.5× pay. Express orders pay more if you're quick, fragile ones pay more if you don't crash, and golden parcels pay big if you can grab them in time.

Come back every day for a growing login bonus and three fresh daily challenges, and climb the city leaderboard past ten rival couriers. Spend your earnings on six vehicles, from a nimble scooter to a three-parcel truck, upgrade engines, handling, suspension, nitro and cargo space, and pick your paint. Launch off ramps in the parks and plaza, find all 25 hidden stars, take a relaxed free drive with no timer, or race up to three friends online in your own room, or split-screen on the same keyboard. Shifts run through day, sunset and night.

## Controls

**Keyboard**

- W / A / S / D or arrow keys: drive and steer
- Space: drift
- Shift: nitro
- H: horn
- C: change camera
- R: back to the road
- P or Esc: pause
- M: mute

**Online:** tap Online, then Create a room and share the code, or type a friend's code and tap Join. The host starts the race.

**2 Players (split screen):** Player 1 uses W / A / S / D, Space to drift and Left Shift for nitro. Player 2 uses the arrow keys, Enter to drift and Right Shift for nitro. Game controllers also work.

**Touch:** steer with a slider, a steering wheel or by tilting the phone; gas, brake, drift and nitro on the right. Players choose their steering on the first Play, and can change it, turn on auto accelerate, resize the buttons or swap sides from the pause menu or Settings.

## Before you press submit

- [ ] Play a few shifts by hand with sound on. The audio levels have been measured but not judged by ear.
- [ ] Open the upload's preview in Chrome and in Edge, in normal and fullscreen.
- [ ] If you tick mobile support, try it on a real phone first. Phones and Safari have only been tested by emulation.
- [ ] Watch both preview videos once from start to finish.
- [ ] Search CrazyGames for the name "Delivery Rush" to make sure it doesn't clash with an existing title.
- [ ] Answer any AI-use question in the form truthfully: the code, art and audio were produced with AI assistance.
- [ ] Confirm current requirements at <https://docs.crazygames.com/requirements/intro/>.

## Rebuilding

```bash
npm run package       # build/ and the zip
npm run test:portal   # SDK events and every CrazyGames iframe size
npm run media         # covers and videos (takes several minutes)
```

## Leaderboard (CrazyGames)

The game submits each finished shift's earnings with `SDK.user.submitScore` (AES-GCM encrypted). It is off until the encryption key from the Developer Portal's *Leaderboard* tab is pasted into `LEADERBOARD_KEY` in `src/platform.js` and the zip is rebuilt with `npm run package`. Suggested setup: higher is better, minimum 0, maximum 100000.
