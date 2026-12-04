// Optional CrazyGames SDK (v3) adapter. Without the SDK script, or away from
// CrazyGames, every method is a harmless no-op and saves use localStorage.

let sdk = null;
let playing = false;

/**
 * CrazyGames leaderboard encryption key (base64, 32 bytes). Copy it from the
 * Developer Portal's Leaderboard tab once leaderboards are enabled for the
 * game. Left empty, scores are simply not sent.
 */
const LEADERBOARD_KEY = '';

/** AES-GCM, as the CrazyGames docs describe: base64(12-byte IV + ciphertext). */
async function encryptScore(score, key) {
  const raw = Uint8Array.from(atob(key), (c) => c.charCodeAt(0));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const algorithm = { name: 'AES-GCM', iv };
  const cryptoKey = await crypto.subtle.importKey('raw', raw, algorithm, false, ['encrypt']);
  const data = new TextEncoder().encode(score.toString());
  const sealed = new Uint8Array(await crypto.subtle.encrypt(algorithm, cryptoKey, data));
  const combined = new Uint8Array(iv.length + sealed.length);
  combined.set(iv);
  combined.set(sealed, iv.length);
  let text = '';
  for (const byte of combined) text += String.fromCharCode(byte);
  return btoa(text);
}

const safely = (fn, fallback) => {
  if (!sdk) return fallback;
  try {
    return fn(sdk);
  } catch (error) {
    console.info('CrazyGames SDK call skipped:', error?.message ?? error);
    return fallback;
  }
};

export const platform = {
  async init() {
    const candidate = window.CrazyGames?.SDK;
    if (!candidate) return;
    try {
      // Never let a slow or blocked SDK keep the game on its loading screen
      await Promise.race([
        candidate.init(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('init timed out')), 4000)),
      ]);
      if (candidate.environment !== 'disabled') sdk = candidate;
    } catch (error) {
      console.info('CrazyGames SDK unavailable:', error?.message ?? error);
    }
  },

  get active() {
    return Boolean(sdk);
  },

  loadingStart: () => safely((s) => s.game.loadingStart()),
  loadingStop: () => safely((s) => s.game.loadingStop()),

  /** Report gameplay start / stop, only when the state really changes. */
  setPlaying(value) {
    if (value === playing) return;
    playing = value;
    safely((s) => (value ? s.game.gameplayStart() : s.game.gameplayStop()));
  },

  happytime: () => safely((s) => s.game.happytime()),

  /** Post a finished shift's earnings to the CrazyGames leaderboard. */
  async submitScore(score, key = LEADERBOARD_KEY) {
    if (!sdk || !key || typeof sdk.user?.submitScore !== 'function' || !window.crypto?.subtle) return false;
    try {
      const encryptedScore = await encryptScore(score, key);
      await sdk.user.submitScore({ encryptedScore, score });
      return true;
    } catch (error) {
      console.info('Leaderboard score not sent:', error?.message ?? error);
      return false;
    }
  },

  /** A CrazyGames link that drops a friend straight into the room. */
  inviteLink: (room) => safely((s) => s.game.inviteLink({ roomId: room }), null),
  /** The room a player was invited to, if they arrived through an invite link. */
  invitedRoom: () => safely((s) => s.game.getInviteParam('roomId'), null),

  /** Calls back with the site's "mute audio" setting now and when it changes. */
  watchMute(callback) {
    safely((s) => {
      callback(Boolean(s.game.settings?.muteAudio));
      s.game.addSettingsChangeListener((settings) => callback(Boolean(settings?.muteAudio)));
    });
  },

  /** "desktop", "tablet" or "mobile" when the site can tell us. */
  get device() {
    return safely((s) => s.user.systemInfo?.device?.type, null);
  },

  getItem(key) {
    const remote = safely((s) => s.data.getItem(key), undefined);
    // Fall back when the Data module is switched off or holds nothing yet
    return remote ?? localStorage.getItem(key);
  },

  setItem(key, value) {
    safely((s) => s.data.setItem(key, value));
    localStorage.setItem(key, value);
  },
};
