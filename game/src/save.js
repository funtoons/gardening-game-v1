// Emberleaf Garden — save.js
// One job: save slots. Three slots in localStorage; a save holds the day,
// coins, plots, seeds, harvest, jobs and stats — never the session's
// random seed stream, which is rebuilt from the stored seed.

import { SAVE_KEY } from './config.js';

export function snapshot(state) {
  return {
    v: 1,
    seed: state.seed,
    day: state.day,
    coins: state.coins,
    stars: state.stars,
    plots: state.plots,
    seeds: state.seeds,
    harvest: state.harvest,
    fertilizer: state.fertilizer,
    scarecrow: !!state.scarecrow,
    jobsDone: state.jobsDone,
    jobsClaimed: state.jobsClaimed,
    stats: state.stats,
    weather: state.weather,
  };
}

export function saveToSlot(state, slot) {
  try {
    const all = loadAllSlots();
    all[slot] = snapshot(state);
    localStorage.setItem(SAVE_KEY, JSON.stringify(all));
    return true;
  } catch (e) {
    return false;
  }
}

export function loadAllSlots() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return [null, null, null];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [null, null, null];
    while (parsed.length < 3) parsed.push(null);
    return parsed.slice(0, 3);
  } catch (e) {
    return [null, null, null];
  }
}

export function loadSlot(slot) {
  const all = loadAllSlots();
  return all[slot] || null;
}

// Apply a snapshot onto a live state object (keeps UI fields intact).
export function applySnapshot(state, snap) {
  state.seed = snap.seed;
  state.day = snap.day;
  state.coins = snap.coins;
  state.stars = snap.stars;
  state.plots = snap.plots;
  state.seeds = snap.seeds;
  state.harvest = snap.harvest;
  state.fertilizer = snap.fertilizer || 0;
  state.scarecrow = !!snap.scarecrow;
  state.jobsDone = snap.jobsDone || [];
  state.jobsClaimed = snap.jobsClaimed || [];
  state.stats = snap.stats;
  state.weather = snap.weather || 'sunny';
  state.report = null;
  state.overlay = null;
}

export function slotLabel(snap) {
  if (!snap) return 'Empty slot';
  return `Day ${snap.day} · ${snap.coins} coins · ${snap.plots.filter((p) => p.crop).length} crops growing`;
}
