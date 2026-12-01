// Emberleaf Garden — shop.js
// One job: the seed shop catalogue and its prices. The shop sells all
// twelve seeds plus fertiliser and a scarecrow; prices are fixed so the
// economy is deterministic, and in-season seeds carry a SEASON badge.

import { CROP_LIST } from './crops.js';
import { FERTILIZER_COST } from './config.js';

export function shopSeeds(day, seasonName) {
  return CROP_LIST.map((c) => ({
    ...c,
    inSeason: c.seasons.includes(seasonName),
  }));
}

export function shopGoods() {
  return [
    { id: 'fertilizer', name: 'Fertiliser', price: FERTILIZER_COST, blurb: '+60% growth on one planting.', kind: 'tool' },
    { id: 'scarecrow', name: 'Scarecrow', price: 80, blurb: 'Halves aphid visits this season.', kind: 'tool' },
  ];
}

export function buySeed(state, cropId, qty) {
  const crop = CROP_LIST.find((c) => c.id === cropId);
  if (!crop || qty <= 0) return { ok: false, why: 'No such seed.' };
  const cost = crop.seedPrice * qty;
  if (state.coins < cost) return { ok: false, why: 'Not enough coins.' };
  state.coins -= cost;
  state.seeds[cropId] = (state.seeds[cropId] || 0) + qty;
  return { ok: true, cost };
}

export function buyGood(state, goodId) {
  if (goodId === 'fertilizer') {
    if (state.coins < FERTILIZER_COST) return { ok: false, why: 'Not enough coins.' };
    state.coins -= FERTILIZER_COST;
    state.fertilizer += 1;
    return { ok: true, cost: FERTILIZER_COST };
  }
  if (goodId === 'scarecrow') {
    if (state.scarecrow) return { ok: false, why: 'You already own a scarecrow.' };
    if (state.coins < 80) return { ok: false, why: 'Not enough coins.' };
    state.coins -= 80;
    state.scarecrow = true;
    return { ok: true, cost: 80 };
  }
  return { ok: false, why: 'No such item.' };
}
