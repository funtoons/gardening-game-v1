// Emberleaf Garden — growth.js
// One job: the daily growth tick. A crop grows only while its soil holds
// water; fertiliser adds 60%; the season sets the pace; frost slows
// everything; two dry days wilt the plant and it is lost.

import { cropById, seasonFactor, isRipe } from './crops.js';
import { seasonOf } from './seasons.js';

export function growPlot(state, plot) {
  if (!plot.crop || plot.wilted) return;
  const crop = cropById(plot.crop);
  if (!crop) return;
  if (plot.water <= 0) return; // no water, no growth
  const season = seasonOf(state.day).name;
  let rate = seasonFactor(crop, season) / crop.growDays;
  if (plot.fert) rate *= 1.6;
  if (state.weather === 'frost') rate *= 0.5;
  if (plot.pest) rate *= 0.5;
  plot.progress = Math.min(1, plot.progress + rate);
}

export function growAll(state) {
  for (const p of state.plots) growPlot(state, p);
}

// Wilting pass after drying. Returns wilted plot indexes.
export function wiltCheck(state) {
  const lost = [];
  for (let i = 0; i < state.plots.length; i++) {
    const p = state.plots[i];
    if (p.crop && p.dryDays >= 2 && !p.wilted) {
      p.wilted = true;
      lost.push(i);
    }
  }
  return lost;
}

// Clear a wilted plant (trowel). Returns the crop id that was lost.
export function clearWilted(state, i) {
  const p = state.plots[i];
  if (!p || !p.wilted) return null;
  const id = p.crop;
  p.crop = null;
  p.progress = 0;
  p.wilted = false;
  p.dryDays = 0;
  p.fert = false;
  return id;
}

export function ripeList(state) {
  const out = [];
  state.plots.forEach((p, i) => {
    if (isRipe(p)) out.push(i);
  });
  return out;
}
