// Leaderboards. "City" is a classic arcade high-score table: your best shifts
// ranked against the city's made-up star couriers, so there is always someone
// to beat next. "Online" keeps your record from online races.
import { money } from './util.js';
import { cloud } from './cloud.js';

/** The city's couriers: fictional characters with fixed scores to chase. */
export const RIVALS = [
  { name: 'Rita Rocket', money: 3600 },
  { name: 'Big Sal', money: 2900 },
  { name: 'Nina Two-Wheels', money: 2300 },
  { name: 'Captain Cargo', money: 1800 },
  { name: 'Dez the Dasher', money: 1400 },
  { name: 'Lulu Lightfoot', money: 1050 },
  { name: 'Marco Miles', money: 780 },
  { name: 'Old Pete', money: 560 },
  { name: 'Zoe Zoom', money: 380 },
  { name: 'Benny Brakes', money: 220 },
];
const KEEP = 5; // your best shifts kept on the board

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const $ = (id) => document.getElementById(id);

export function createLeaderboard(save, vehicleName, playerName) {
  const mine = () => save.data.board.shifts;
  let latest = null; // the entry from the shift that just ended
  let world = null; // last worldwide list fetched
  let worldAt = 0;
  let worldLoading = null;
  let shownTab = 'city';

  function renderWorld() {
    const list = $('board-world-list');
    const hint = $('board-world-hint');
    if (!world) {
      hint.textContent = worldLoading ? 'Loading the world leaderboard…' : "Couldn't load the world leaderboard. Check your connection.";
      list.innerHTML = '';
      return;
    }
    const me = cloud.uid;
    const myBest = save.data.board.worldBest;
    const place = world.findIndex((r) => r.uid === me) + 1;
    hint.textContent = !world.length ? 'No scores yet. Finish a shift to be the first!'
      : place ? `You're #${place} in the world!`
        : myBest ? `Your best is ${money(myBest)}. Beat ${money(world[world.length - 1].money)} to make the top ${world.length}.`
          : 'Best shifts from players everywhere. Finish a shift to join in!';
    list.innerHTML = world.map((r, i) => `
      <li class="${r.uid === me ? 'you new' : ''}"><b>${i + 1}</b><span>${escape(r.name)}${r.uid === me ? ' <small>(you)</small>' : ''}
        <small>${r.deliveries} delivered</small></span><b>${money(r.money)}</b></li>`).join('');
  }

  function loadWorld(force = false) {
    if (worldLoading || (!force && world && Date.now() - worldAt < 30000)) return worldLoading;
    worldLoading = cloud.topScores(50)
      .then((list) => {
        world = list;
        worldAt = Date.now();
      })
      .catch(() => {
        if (!world) world = null;
      })
      .finally(() => {
        worldLoading = null;
        if (shownTab === 'world') renderWorld();
      });
    return worldLoading;
  }

  /** Everyone on the city board, best first. You win ties against the rivals. */
  const table = () => [
    ...RIVALS.map((r) => ({ ...r, you: false })),
    ...mine().map((s) => ({ ...s, you: true })),
  ].sort((a, b) => b.money - a.money || Number(b.you) - Number(a.you));

  return {
    table,

    /** Add a finished shift. Returns its place on the board and who is next to beat. */
    record({ earnings, deliveries }, vehicle) {
      latest = null;
      if (!(earnings > 0)) return null;
      const entry = { money: Math.round(earnings), deliveries, vehicle, at: Date.now() };
      const list = [...mine(), entry].sort((a, b) => b.money - a.money).slice(0, KEEP);
      save.data.board.shifts = list;
      save.write();
      if (!list.includes(entry)) return null;
      latest = entry;
      const all = table();
      const place = all.findIndex((r) => r.you && r.at === entry.at) + 1;
      const next = all.slice(0, place - 1).reverse().find((r) => !r.you) || null;
      return { place, next, top: place === 1 };
    },

    /** Post a shift to the world leaderboard when it beats this player's best there. */
    async submitWorld({ earnings, deliveries }, vehicle) {
      // Automated test pages never post to the real leaderboard unless asked to
      if (/[?&]debug/.test(location.search) && !window.__worldTest) return false;
      const best = save.data.board.worldBest || 0;
      if (!(earnings > best)) return false;
      try {
        const ok = await cloud.submitScore({ name: playerName(), money: earnings, deliveries, vehicle });
        if (ok) {
          save.data.board.worldBest = Math.round(earnings);
          save.write();
          loadWorld(true);
        }
        return ok;
      } catch {
        return false; // offline: tried again after the next better shift
      }
    },

    /** Online race over: count it. */
    recordOnline(won, earned) {
      const o = save.data.board.online;
      o.races++;
      if (won) o.wins++;
      o.best = Math.max(o.best, Math.round(earned));
      save.write();
    },

    render(tab = 'city') {
      shownTab = tab;
      document.querySelectorAll('#board [data-action="board-tab"]').forEach((b) => b.classList.toggle('on', b.dataset.id === tab));
      $('board-city').hidden = tab !== 'city';
      $('board-online').hidden = tab !== 'online';
      $('board-world').hidden = tab !== 'world';
      if (tab === 'world') {
        loadWorld();
        renderWorld();
      }
      $('board-list').innerHTML = table().map((r, i) => `
        <li class="${r.you ? 'you' : ''}${r === latest || (r.you && latest && r.at === latest.at) ? ' new' : ''}">
          <b>${i + 1}</b><span>${r.you ? `You <small>${escape(vehicleName(r.vehicle))} · ${r.deliveries} delivered</small>` : escape(r.name)}</span>
          <b>${money(r.money)}</b></li>`).join('');
      // Show where you stand, even on a short phone screen
      const list = $('board-list');
      const row = list.querySelector('li.new') || list.querySelector('li.you');
      list.scrollTop = row ? Math.max(0, row.offsetTop - list.offsetTop - list.clientHeight / 2 + row.offsetHeight / 2) : 0;
      const o = save.data.board.online;
      $('board-races').textContent = o.races;
      $('board-wins').textContent = o.wins;
      $('board-rate').textContent = o.races ? `${Math.round((o.wins / o.races) * 100)}%` : '–';
      $('board-obest').textContent = money(o.best);
    },

    /** One line for the results screen. */
    describe(result) {
      if (!result) return '';
      if (result.top) return `#1 in the city! You beat every courier in town.`;
      return `#${result.place} in the city. Next: beat ${result.next.name} (${money(result.next.money)})`;
    },
  };
}
