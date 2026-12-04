// Daily login bonus with a streak, and three daily challenges: reasons to come back tomorrow.

export const BONUS = [100, 150, 200, 250, 300, 400, 500];

const POOL = [
  { id: 'deliveries', text: (n) => `Make ${n} deliveries`, targets: [6, 8, 10], reward: 150 },
  { id: 'combo', text: (n) => `Reach a ${n}× combo chain`, targets: [3, 4, 5], reward: 150 },
  { id: 'express', text: (n) => `Deliver ${n} express parcels`, targets: [2, 3], reward: 180 },
  { id: 'air', text: (n) => `Get big air ${n} times`, targets: [2, 3, 4], reward: 160 },
  { id: 'near', text: (n) => `Get ${n} near misses`, targets: [4, 6, 8], reward: 160 },
  { id: 'shift', text: (n) => `Earn $${n} in one shift`, targets: [500, 700, 900], reward: 200 },
  { id: 'star', text: () => 'Find a hidden star', targets: [1], reward: 150 },
];
export const CHALLENGE_IDS = POOL.map((c) => c.id);

/** Days since 1970 in the player's own time zone, so "tomorrow" means after their midnight. */
export function dayNumber(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
}

const bonusFor = (streak) => BONUS[Math.min(Math.max(streak, 1), BONUS.length) - 1];

export function createDaily(save, { allStarsFound = () => false } = {}) {
  const data = () => save.data.daily;

  /** Today's three challenges, picked the same way for everyone on a given day. */
  function challenges() {
    const d = data();
    const today = dayNumber();
    if (d.challengeDay !== today || d.challenges.length !== 3) {
      let seed = today * 2654435761 >>> 0;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const options = POOL.filter((c) => c.id !== 'star' || !allStarsFound());
      const picked = [];
      while (picked.length < 3) {
        const c = options[Math.floor(random() * options.length)];
        if (!picked.some((p) => p.id === c.id)) picked.push(c);
      }
      d.challengeDay = today;
      d.challenges = picked.map((c) => ({
        id: c.id, target: c.targets[Math.floor(random() * c.targets.length)], progress: 0, done: false,
      }));
      save.write();
    }
    return d.challenges.map((c) => {
      const def = POOL.find((p) => p.id === c.id);
      return { ...c, text: def.text(c.target), reward: def.reward };
    });
  }

  return {
    challenges,
    get streak() {
      return data().streak;
    },
    bonusFor,
    /** False while today's bonus waits to be collected. */
    collected: true,
    /** What tomorrow's visit will pay if the streak holds. */
    get tomorrow() {
      return bonusFor(data().streak + 1);
    },

    /**
     * Records today's visit. Returns today's bonus, or null if already collected
     * (or on the very first visit, which starts the streak quietly).
     */
    checkIn(firstVisit, { welcome = true } = {}) {
      const d = data();
      const today = dayNumber();
      if (d.day === today) return null;
      d.streak = d.day === today - 1 ? d.streak + 1 : 1;
      d.day = today;
      save.write();
      // Test pages open quietly; real players always get the window, even on day one
      if (firstVisit && !welcome) return null;
      return { amount: bonusFor(d.streak), streak: d.streak, tomorrow: bonusFor(d.streak + 1) };
    },

    /** The day-one bonus held back on a first visit, paid once. */
    takeDeferred() {
      const d = data();
      if (!d.deferred) return null;
      d.deferred = false;
      save.write();
      return { amount: bonusFor(d.streak), streak: d.streak, tomorrow: bonusFor(d.streak + 1) };
    },

    /** Adds progress ("add") or records a best ("max"). Returns challenges completed just now. */
    progress(id, value = 1, how = 'add') {
      challenges();
      const finished = [];
      for (const c of data().challenges) {
        if (c.id !== id || c.done) continue;
        c.progress = how === 'max' ? Math.max(c.progress, value) : c.progress + value;
        if (c.progress >= c.target) {
          c.progress = c.target;
          c.done = true;
          const def = POOL.find((p) => p.id === id);
          finished.push({ text: def.text(c.target), reward: def.reward });
        }
      }
      if (finished.length || how === 'add') save.write();
      return finished;
    },
  };
}
