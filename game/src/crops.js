// Emberleaf Garden — crops.js
// One job: the crop catalogue. Twelve original crops, each with its own
// schedule (days to ripe), season affinity, prices and drawing identity.
// A crop pays off on a different schedule than the others — that choice
// (plant fast now vs wait for the season's reward) is the game's core.

export const CROPS = {
  sproutbean: {
    id: 'sproutbean', name: 'Sproutbean', short: 'Bean',
    growDays: 2, stages: 4, seedPrice: 5, sellPrice: 14,
    seasons: ['Spring'], color: '#5da83c', fruit: '#8fd14f', shape: 'pod',
    blurb: 'Ready in 2 days. Spring favourite.',
  },
  rainlettuce: {
    id: 'rainlettuce', name: 'Rain Lettuce', short: 'Lettuce',
    growDays: 2, stages: 4, seedPrice: 6, sellPrice: 15,
    seasons: ['Spring', 'Autumn'], color: '#3f9e4d', fruit: '#a8e063', shape: 'leaf',
    blurb: 'Loves rain. Quick, modest coin.',
  },
  dewberry: {
    id: 'dewberry', name: 'Dewberry', short: 'Berry',
    growDays: 3, stages: 5, seedPrice: 9, sellPrice: 24,
    seasons: ['Spring'], color: '#7a4fa3', fruit: '#b678e0', shape: 'berry',
    blurb: 'Sweet clusters. Bees visit it.',
  },
  starcarrot: {
    id: 'starcarrot', name: 'Star Carrot', short: 'Carrot',
    growDays: 3, stages: 5, seedPrice: 8, sellPrice: 22,
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'], color: '#e07b2e', fruit: '#ff9a3d', shape: 'root',
    blurb: 'Grows in every season. The reliable one.',
  },
  sunpetal: {
    id: 'sunpetal', name: 'Sunpetal', short: 'Sunpetal',
    growDays: 3, stages: 5, seedPrice: 12, sellPrice: 30,
    seasons: ['Summer'], color: '#e8a100', fruit: '#ffd94d', shape: 'flower',
    blurb: 'Turns to face the sun. Summer star.',
  },
  skytomato: {
    id: 'skytomato', name: 'Sky Tomato', short: 'Tomato',
    growDays: 4, stages: 5, seedPrice: 14, sellPrice: 38,
    seasons: ['Summer'], color: '#c93a2e', fruit: '#ff5a4d', shape: 'round',
    blurb: 'Heavy vines, heavy coin. Thirsty.',
  },
  emberpepper: {
    id: 'emberpepper', name: 'Ember Pepper', short: 'Pepper',
    growDays: 4, stages: 5, seedPrice: 16, sellPrice: 44,
    seasons: ['Summer', 'Autumn'], color: '#d94f1e', fruit: '#ff7a2f', shape: 'pod',
    blurb: 'Spicy and proud. Late-summer gold.',
  },
  cloudcorn: {
    id: 'cloudcorn', name: 'Cloud Corn', short: 'Corn',
    growDays: 5, stages: 5, seedPrice: 18, sellPrice: 52,
    seasons: ['Summer'], color: '#e0b93c', fruit: '#ffe066', shape: 'tall',
    blurb: 'Tallest crop in the garden. Slow, rich.',
  },
  moonmelon: {
    id: 'moonmelon', name: 'Moonmelon', short: 'Melon',
    growDays: 5, stages: 5, seedPrice: 20, sellPrice: 58,
    seasons: ['Summer'], color: '#3f8f5f', fruit: '#9fe08a', shape: 'round',
    blurb: 'Pale green moons. Worth the wait.',
  },
  frostberry: {
    id: 'frostberry', name: 'Frostberry', short: 'Frostberry',
    growDays: 4, stages: 5, seedPrice: 15, sellPrice: 42,
    seasons: ['Autumn', 'Winter'], color: '#5a7fd6', fruit: '#a8c8ff', shape: 'berry',
    blurb: 'Sweetens after the first frost.',
  },
  goldpumpkin: {
    id: 'goldpumpkin', name: 'Gold Pumpkin', short: 'Pumpkin',
    growDays: 6, stages: 5, seedPrice: 24, sellPrice: 78,
    seasons: ['Autumn'], color: '#e07b12', fruit: '#ffb347', shape: 'round',
    blurb: 'The autumn jackpot. Six slow days.',
  },
  ironturnip: {
    id: 'ironturnip', name: 'Iron Turnip', short: 'Turnip',
    growDays: 5, stages: 5, seedPrice: 13, sellPrice: 36,
    seasons: ['Winter'], color: '#8a7f8d', fruit: '#e8e0f0', shape: 'root',
    blurb: 'Grows through snow. Winter workhorse.',
  },
};

export const CROP_LIST = Object.values(CROPS);

export function cropById(id) {
  return CROPS[id] || null;
}

// Growth speed multiplier for a crop in a season: 1.0 in season,
// 0.55 out of season, 0.3 in Winter for non-winter crops.
export function seasonFactor(crop, seasonName) {
  if (crop.seasons.includes(seasonName)) return 1.0;
  if (seasonName === 'Winter') return 0.3;
  return 0.55;
}

export function stageOf(plot) {
  if (!plot.crop) return -1;
  const crop = CROPS[plot.crop];
  return Math.min(crop.stages - 1, Math.floor(plot.progress * crop.stages));
}

export function isRipe(plot) {
  return !!plot.crop && plot.progress >= 1;
}

export function cropLabel(crop) {
  return crop.name;
}
