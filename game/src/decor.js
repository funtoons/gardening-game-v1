// Emberleaf Garden — decor.js
// One job: the garden's fixed decorations — the pond, the scarecrow, the
// fence and the path. Pure drawing data; render-garden.js paints them.

export const DECOR = {
  pond: { x: 20, y: 566, w: 200, h: 66, label: 'Duck Pond' },
  scarecrow: { x: 830, y: 566, w: 80, h: 66, label: 'Scarecrow' },
};

export function hasScarecrow(state) {
  return !!state.scarecrow;
}

// Decorative flowers along the fence, deterministic positions.
export function fenceFlowers(seed) {
  let a = seed >>> 0;
  const next = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const colors = ['#ff6b9d', '#ffd94d', '#b678e0', '#ff8a5c', '#7fd4ff'];
  const out = [];
  for (let i = 0; i < 14; i++) {
    out.push({ x: 30 + next() * 860, color: colors[Math.floor(next() * colors.length)] });
  }
  return out;
}
