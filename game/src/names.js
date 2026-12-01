// Emberleaf Garden — names.js
// One job: the words. Garden tips, harvest cheers and the rotating
// flavour line in the bottom bar. No gameplay numbers live here.

export const TIPS = [
  'Tip: water every day — two dry days wilt a crop.',
  'Tip: in-season crops grow twice as fast as off-season ones.',
  'Tip: rain waters every plot for free. Enjoy the day off!',
  'Tip: fertiliser adds +60% growth to one planting.',
  'Tip: Gold Pumpkins take 6 days but pay 78 coins.',
  'Tip: Star Carrots grow in every season — the safe bet.',
  'Tip: sell a full basket at once for a tidy payday.',
  'Tip: aphids halve growth. Clear them with the trowel.',
  'Tip: finish jobs to earn stars. 12 jobs, 12 stars.',
  'Tip: Winter slows most crops — Iron Turnips love it.',
];

export const HARVEST_CHEERS = [
  'Fresh from the soil!',
  'Into the basket!',
  'Garden gold!',
  'Crisp and ready!',
];

export function tipForDay(day) {
  return TIPS[(day - 1) % TIPS.length];
}

export function cheerFor(count) {
  return HARVEST_CHEERS[count % HARVEST_CHEERS.length];
}
