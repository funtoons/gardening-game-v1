// Emberleaf Garden — particles.js
// One job: water drops, sparkles and floating "+coins" text. Purely
// cosmetic; the simulation never reads them, so they cannot change a game.

export function spawnWaterDrops(state, x, y) {
  for (let i = 0; i < 10; i++) {
    state.particles.push({
      kind: 'drop',
      x: x + (Math.random() - 0.5) * 60,
      y: y - 10 - Math.random() * 20,
      vx: (Math.random() - 0.5) * 30,
      vy: 60 + Math.random() * 60,
      life: 0.6,
      max: 0.6,
      size: 2 + Math.random() * 2.5,
    });
  }
}

export function spawnSparkles(state, x, y, color) {
  for (let i = 0; i < 12; i++) {
    state.particles.push({
      kind: 'spark',
      x: x + (Math.random() - 0.5) * 70,
      y: y + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 24,
      vy: -20 - Math.random() * 30,
      life: 0.8,
      max: 0.8,
      size: 2 + Math.random() * 3,
      color: color || '#ffd94d',
    });
  }
}

export function spawnFloater(state, x, y, text, color) {
  state.floaters.push({ x, y, text, color: color || '#2e7d32', life: 1.2, max: 1.2 });
}

export function updateParticles(state, dt) {
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.kind === 'drop') p.vy += 120 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const f of state.floaters) {
    f.life -= dt;
    f.y -= 28 * dt;
  }
  state.floaters = state.floaters.filter((f) => f.life > 0);
}
