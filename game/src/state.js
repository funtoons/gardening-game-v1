// Emberleaf Garden — state.js
// One job: create, reset and describe the whole game state. Every other
// module reads or mutates this one plain object; nothing here draws.

import { PLOT_COUNT, START_COINS } from './config.js';
import { CROP_LIST } from './crops.js';

export function emptyPlot() {
  return {
    crop: null,      // crop id or null
    progress: 0,     // 0..1 growth
    water: 30,       // 0..100 soil moisture
    fert: false,     // fertilised this planting
    weed: false,
    pest: false,
    dryDays: 0,      // consecutive days ended at 0 water
    wilted: false,
  };
}

export function newGame(seed) {
  const plots = [];
  for (let i = 0; i < PLOT_COUNT; i++) plots.push(emptyPlot());
  const seeds = {};
  const harvest = {};
  for (const c of CROP_LIST) {
    seeds[c.id] = 0;
    harvest[c.id] = 0;
  }
  seeds.starcarrot = 4;
  seeds.sproutbean = 3;
  seeds.rainlettuce = 3;
  return {
    seed,
    day: 1,
    coins: START_COINS,
    stars: 0,
    plots,
    seeds,
    harvest,
    tool: 'can',
    selectedSeed: 'starcarrot',
    fertilizer: 2,
    jobsDone: [],
    jobsClaimed: [],
    weather: 'sunny',
    log: ['Welcome to Emberleaf Garden! Plant seeds, water daily, harvest and sell.'],
    stats: { planted: 0, watered: 0, harvested: 0, earned: 0, sold: 0, weedsCleared: 0, pestsCleared: 0, daysPlayed: 0, wiltedLost: 0 },
    report: null,
    overlay: null,
    shopTab: 'seeds',
    saveSlots: [null, null, null],
    message: '',
    messageAt: 0,
    muted: false,
    particles: [],
    floaters: [],
    cursor: { x: -1, y: -1, inside: false },
    hoverPlot: -1,
    selectedPlot: -1,
    animT: 0,
  };
}

export function countPlanted(state) {
  return state.plots.filter((p) => p.crop).length;
}

export function countRipe(state) {
  return state.plots.filter((p) => p.crop && p.progress >= 1).length;
}

export function countWeeds(state) {
  return state.plots.filter((p) => p.weed).length;
}

export function countPests(state) {
  return state.plots.filter((p) => p.pest).length;
}

export function totalSeeds(state) {
  return Object.values(state.seeds).reduce((a, b) => a + b, 0);
}

export function totalHarvest(state) {
  return Object.values(state.harvest).reduce((a, b) => a + b, 0);
}

export function harvestValue(state, crops) {
  let v = 0;
  for (const c of crops) v += (state.harvest[c.id] || 0) * c.sellPrice;
  return v;
}
