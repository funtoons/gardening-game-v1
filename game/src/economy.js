// Emberleaf Garden — economy.js
// One job: coins in, coins out. Harvesting fills the basket; selling the
// basket pays each crop's sell price; the ledger remembers every coin so
// the end-of-day report can show exactly where the money went.

import { cropById } from './crops.js';
import { seasonOf } from './seasons.js';

export function harvestPlot(state, i) {
  const p = state.plots[i];
  if (!p || !p.crop || p.progress < 1 || p.wilted) return null;
  const crop = cropById(p.crop);
  state.harvest[p.crop] = (state.harvest[p.crop] || 0) + 1;
  state.stats.harvested++;
  if (p.crop === 'goldpumpkin') state.stats.soldPumpkin = (state.stats.soldPumpkin || 0) + 1;
  const season = seasonOf(state.day).name;
  if (season === 'Summer') state.stats.harvestedSummer = (state.stats.harvestedSummer || 0) + 1;
  const seasons = state.stats.seasonsHarvested || [];
  if (!seasons.includes(season)) {
    seasons.push(season);
    state.stats.seasonsHarvested = seasons;
  }
  p.crop = null;
  p.progress = 0;
  p.fert = false;
  p.dryDays = 0;
  return crop;
}

export function sellAll(state, crops) {
  let total = 0;
  let count = 0;
  for (const c of crops) {
    const n = state.harvest[c.id] || 0;
    if (n > 0) {
      total += n * c.sellPrice;
      count += n;
      state.harvest[c.id] = 0;
    }
  }
  if (count > 0) {
    state.coins += total;
    state.stats.earned += total;
    state.stats.sold += count;
  }
  return { total, count };
}

export function sellOne(state, cropId) {
  const crop = cropById(cropId);
  if (!crop) return 0;
  if ((state.harvest[cropId] || 0) <= 0) return 0;
  state.harvest[cropId]--;
  state.coins += crop.sellPrice;
  state.stats.earned += crop.sellPrice;
  state.stats.sold++;
  return crop.sellPrice;
}
