// Emberleaf Garden — pests.js
// One job: weeds and aphids. Weeds sprout on empty plots and choke
// neighbours; aphids land on growing crops and halve their growth.
// Both are cleared with the trowel — free, but it costs a click.

import { rngForDay, chance, intRange } from './random.js';

export function spawnPestsAndWeeds(state) {
  const rng = rngForDay(state.seed, state.day * 7 + 3);
  const events = [];
  // Weeds: 1-2 empty plots per day, more in Spring.
  const weedChance = state.day % 30 < 15 ? 0.5 : 0.3;
  if (chance(rng, weedChance)) {
    const empties = state.plots.map((p, i) => (p.crop ? -1 : i)).filter((i) => i >= 0 && !state.plots[i].weed);
    if (empties.length) {
      const i = empties[intRange(rng, 0, empties.length - 1)];
      state.plots[i].weed = true;
      events.push({ kind: 'weed', plot: i });
    }
  }
  // Aphids: land on a random growing crop.
  if (chance(rng, 0.35)) {
    const growing = state.plots.map((p, i) => (p.crop && !p.wilted && p.progress < 1 ? i : -1)).filter((i) => i >= 0 && !state.plots[i].pest);
    if (growing.length) {
      const i = growing[intRange(rng, 0, growing.length - 1)];
      state.plots[i].pest = true;
      events.push({ kind: 'pest', plot: i });
    }
  }
  return events;
}

export function clearPestOrWeed(state, i) {
  const p = state.plots[i];
  if (!p) return null;
  if (p.pest) {
    p.pest = false;
    state.stats.pestsCleared++;
    return 'pest';
  }
  if (p.weed) {
    p.weed = false;
    state.stats.weedsCleared++;
    return 'weed';
  }
  return null;
}

export function pestLabel(plot) {
  if (plot.pest) return 'APHIDS! Growth halved.';
  if (plot.weed) return 'Weeds choke this plot.';
  return '';
}
