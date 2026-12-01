// Emberleaf Garden — soil.js
// One job: soil moisture. Water carries between days: a watered plot
// stays damp, a dry plot stalls growth, and two dry days wilt a crop.

import { WATER_DRY_PER_DAY } from './config.js';
import { weatherInfo } from './weather.js';

export function waterPlot(state, i, amount) {
  const p = state.plots[i];
  if (!p) return false;
  p.water = Math.min(100, p.water + amount);
  p.dryDays = 0;
  state.stats.watered++;
  return true;
}

// End-of-day drying. Returns the list of plots that ended the day dry.
export function dryAllPlots(state) {
  const weather = weatherInfo(state.weather);
  const dryNow = [];
  for (let i = 0; i < state.plots.length; i++) {
    const p = state.plots[i];
    if (weather.waters) {
      p.water = 100;
      p.dryDays = 0;
      continue;
    }
    p.water = Math.max(0, p.water - WATER_DRY_PER_DAY * weather.dry);
    if (p.crop && p.water <= 0) {
      p.dryDays++;
      dryNow.push(i);
    } else if (!p.crop) {
      p.dryDays = 0;
    }
  }
  return dryNow;
}

export function moistureLabel(water) {
  if (water >= 70) return 'Soaked';
  if (water >= 40) return 'Damp';
  if (water > 0) return 'Dry';
  return 'Parched';
}

export function moistureColor(water) {
  if (water >= 70) return '#3d6b2f';
  if (water >= 40) return '#6b8f3e';
  if (water > 0) return '#a8874f';
  return '#c9a06a';
}
