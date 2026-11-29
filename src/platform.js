// Optional CrazyGames SDK (v3) adapter. Without the SDK script, or away from
// CrazyGames, every method is a harmless no-op and saves use localStorage.

let sdk = null;
let playing = false;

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
