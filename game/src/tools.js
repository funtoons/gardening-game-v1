// Emberleaf Garden — tools.js
// One job: the toolbelt. Six tools, each with one clear job, a hotkey
// and a hint line. The watering can is the hero — it stays in hand in
// the cover screenshot, dripping over a thirsty plot.

export const TOOLS = [
  { id: 'can', name: 'Watering Can', key: '1', icon: '💧', hint: 'Click a plot to water it (+45 moisture).' },
  { id: 'seed', name: 'Plant Seeds', key: '2', icon: '🌱', hint: 'Click an empty plot to plant the selected seed.' },
  { id: 'basket', name: 'Harvest Basket', key: '3', icon: '🧺', hint: 'Click a ripe crop to harvest it into your basket.' },
  { id: 'trowel', name: 'Trowel', key: '4', icon: '⛏', hint: 'Click a weed, aphids or a wilted plant to clear it.' },
  { id: 'fert', name: 'Fertiliser', key: '5', icon: '✨', hint: 'Click a planted plot to feed it (+60% growth).' },
  { id: 'inspect', name: 'Inspect', key: '6', icon: '🔍', hint: 'Click any plot to read its crop, water and growth.' },
];

export function toolById(id) {
  return TOOLS.find((t) => t.id === id) || TOOLS[0];
}

export function toolByKey(key) {
  return TOOLS.find((t) => t.key === key) || null;
}
