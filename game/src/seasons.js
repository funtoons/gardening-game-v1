// Emberleaf Garden — seasons.js
// One job: the season calendar. Four seasons of 30 days each, a year of
// 120 days, and the helpers that turn an absolute day into a season,
// a day-in-season, and a calendar strip the HUD can draw.

import { DAYS_PER_SEASON, SEASON_NAMES, SEASON_COLORS } from './config.js';

export function seasonOf(day) {
  const idx = Math.floor((day - 1) / DAYS_PER_SEASON) % 4;
  return { index: idx, name: SEASON_NAMES[idx], color: SEASON_COLORS[idx] };
}

export function dayInSeason(day) {
  return ((day - 1) % DAYS_PER_SEASON) + 1;
}

export function yearOf(day) {
  return Math.floor((day - 1) / (DAYS_PER_SEASON * 4)) + 1;
}

export function seasonDayLabel(day) {
  const s = seasonOf(day);
  return `${s.name} ${dayInSeason(day)}`;
}

export function fullDateLabel(day) {
  return `Year ${yearOf(day)} · ${seasonDayLabel(day)}`;
}

// The 30 day-dots of the current season: which are past, today, future.
export function seasonDots(day) {
  const cur = dayInSeason(day);
  const dots = [];
  for (let d = 1; d <= DAYS_PER_SEASON; d++) {
    dots.push({ day: d, state: d < cur ? 'past' : d === cur ? 'today' : 'future' });
  }
  return dots;
}

// Which crops are in season right now (for the shop's SEASON badge).
export function inSeasonCrops(day, cropList) {
  const name = seasonOf(day).name;
  return cropList.filter((c) => c.seasons.includes(name));
}
