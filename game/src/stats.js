// Emberleaf Garden — stats.js
// One job: the ledger. Every number the end-of-day report and the jobs
// board quote comes from here, so the report can never invent a figure.

export function ledgerLines(state) {
  const s = state.stats;
  return [
    { label: 'Days played', value: String(s.daysPlayed) },
    { label: 'Seeds planted', value: String(s.planted) },
    { label: 'Plots watered', value: String(s.watered) },
    { label: 'Crops harvested', value: String(s.harvested) },
    { label: 'Crops sold', value: String(s.sold) },
    { label: 'Coins earned (sales)', value: String(s.earned) },
    { label: 'Weeds cleared', value: String(s.weedsCleared) },
    { label: 'Aphids cleared', value: String(s.pestsCleared) },
    { label: 'Crops lost to wilt', value: String(s.wiltedLost) },
  ];
}

export function seasonHarvestSummary(state) {
  const seasons = state.stats.seasonsHarvested || [];
  return seasons.length === 0 ? 'No harvest yet' : `Harvested in: ${seasons.join(', ')}`;
}
