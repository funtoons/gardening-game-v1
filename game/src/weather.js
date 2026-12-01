// Emberleaf Garden — weather.js
// One job: deterministic daily weather. The weather for a day is rolled
// from the game's seed and the day number, so replays match exactly.
// Rain waters every plot for free; heatwaves dry soil fast; frost
// (Winter) slows growth; storms can flatten one ripe crop.

import { rngForDay, pick } from './random.js';
import { seasonOf } from './seasons.js';

export const WEATHER = {
  sunny: { label: 'Sunny', icon: '☀', dry: 1.0, waters: false, blurb: 'Clear skies. Soil dries as usual.' },
  cloudy: { label: 'Cloudy', icon: '☁', dry: 0.7, waters: false, blurb: 'Soft light. Soil dries slowly.' },
  rain: { label: 'Rain', icon: '☂', dry: 0.0, waters: true, blurb: 'Rain waters every plot for free!' },
  heatwave: { label: 'Heatwave', icon: '♨', dry: 1.8, waters: false, blurb: 'Scorching! Soil dries almost twice as fast.' },
  frost: { label: 'Frost', icon: '❄', dry: 0.5, waters: false, blurb: 'A cold snap. Growth slows today.' },
  storm: { label: 'Storm', icon: '⛈', dry: 0.2, waters: true, blurb: 'Wild rain — waters plots, may flatten a crop.' },
};

export function weatherForDay(seed, day) {
  const rng = rngForDay(seed, day);
  const season = seasonOf(day).name;
  let table;
  if (season === 'Spring') table = ['sunny', 'sunny', 'cloudy', 'rain', 'rain', 'cloudy', 'sunny', 'rain'];
  else if (season === 'Summer') table = ['sunny', 'sunny', 'sunny', 'heatwave', 'cloudy', 'rain', 'sunny', 'storm'];
  else if (season === 'Autumn') table = ['cloudy', 'rain', 'sunny', 'cloudy', 'rain', 'storm', 'sunny', 'cloudy'];
  else table = ['cloudy', 'frost', 'sunny', 'frost', 'cloudy', 'sunny', 'frost', 'cloudy'];
  return pick(rng, table);
}

export function weatherInfo(key) {
  return WEATHER[key] || WEATHER.sunny;
}

// A 5-day forecast for the HUD, rolled from the same seed.
export function forecast(seed, day) {
  const out = [];
  for (let i = 0; i < 5; i++) out.push(weatherForDay(seed, day + i));
  return out;
}
