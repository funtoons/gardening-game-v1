// Emberleaf Garden — render-effects.js
// One job: the living layer. The watering can that follows the mouse
// (in hand, dripping), rain streaks on wet days, water drops, sparkles
// and floating "+1" texts. Cosmetic only — the sim never reads it.

import { plotRect } from './layout.js';

export function drawCursorCan(ctx, state) {
  if (!state.cursor.inside || state.tool !== 'can') return;
  const { x, y } = state.cursor;
  ctx.save();
  ctx.translate(x, y);
  // Can body.
  ctx.fillStyle = '#4db2ff';
  ctx.beginPath();
  ctx.roundRect(-16, -8, 34, 22, 6);
  ctx.fill();
  ctx.strokeStyle = '#2b6cb0';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Spout.
  ctx.strokeStyle = '#2b6cb0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(18, 2);
  ctx.lineTo(30, 10);
  ctx.stroke();
  // Handle.
  ctx.beginPath();
  ctx.arc(-18, 3, 9, Math.PI / 2, Math.PI * 1.5);
  ctx.stroke();
  // Drips.
  const t = state.animT;
  for (let i = 0; i < 3; i++) {
    const dy = ((t / 14 + i * 9) % 26);
    ctx.fillStyle = `rgba(77, 178, 255, ${1 - dy / 26})`;
    ctx.beginPath();
    ctx.arc(30 + i * 2, 12 + dy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = '#2d2d2d';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('Watering Can', x + 34, y - 12);
}

export function drawRain(ctx, state, t) {
  if (state.weather !== 'rain' && state.weather !== 'storm') return;
  ctx.strokeStyle = 'rgba(120, 170, 220, 0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 40; i++) {
    const x = (i * 37 + (t / 12) * (1 + (i % 3) * 0.3)) % 1280;
    const y = (i * 53 + t / 6) % 720;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + 14);
    ctx.stroke();
  }
}

export function drawParticles(ctx, state) {
  for (const p of state.particles) {
    const a = Math.max(0, p.life / p.max);
    if (p.kind === 'drop') {
      ctx.fillStyle = `rgba(77, 178, 255, ${a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = p.color || '#ffd94d';
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  for (const f of state.floaters) {
    const a = Math.max(0, f.life / f.max);
    ctx.globalAlpha = a;
    ctx.fillStyle = f.color;
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(f.text, f.x, f.y);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
}

export function drawHoverInfo(ctx, state) {
  if (state.hoverPlot < 0 || state.tool === 'can') return;
  const r = plotRect(state.hoverPlot);
  const p = state.plots[state.hoverPlot];
  let text = `Plot ${state.hoverPlot + 1}: empty`;
  if (p.crop) {
    text = `Plot ${state.hoverPlot + 1}: ${p.crop} ${Math.round(p.progress * 100)}% · water ${Math.round(p.water)}%`;
  }
  ctx.fillStyle = 'rgba(20, 30, 15, 0.85)';
  const w = ctx.measureText(text).width + 16;
  ctx.beginPath();
  ctx.roundRect(r.x, r.y - 24, w, 20, 5);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '12px sans-serif';
  ctx.fillText(text, r.x + 8, r.y - 10);
}
