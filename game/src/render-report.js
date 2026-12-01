// Emberleaf Garden — render-report.js
// One job: the end-of-day report overlay. What grew, what dried, what
// wilted and why — with a FIX line for every failure, so a wilted crop
// teaches instead of just punishing.

import { MODAL, MODAL_CLOSE } from './layout.js';
import { drawClose } from './render-shop.js';
import { ledgerLines } from './stats.js';

export function reportContinueRect() {
  return { x: MODAL.x + MODAL.w / 2 - 90, y: MODAL.y + MODAL.h - 58, w: 180, h: 40 };
}

export function drawReport(ctx, state) {
  const rep = state.report;
  if (!rep) return;
  ctx.fillStyle = 'rgba(20, 30, 15, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#fff8e6';
  ctx.beginPath();
  ctx.roundRect(MODAL.x, MODAL.y, MODAL.w, MODAL.h, 14);
  ctx.fill();
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(`🌙 DAY ${rep.dayEnded} COMPLETE`, MODAL.x + 16, MODAL.y + 38);
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '15px sans-serif';
  ctx.fillText(`Tomorrow: ${rep.weatherTomorrow}  ·  ${state.coins} coins  ·  ★ ${state.stars} stars`, MODAL.x + 340, MODAL.y + 36);

  let y = MODAL.y + 72;
  ctx.fillStyle = '#2d2d2d';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`Grew: ${rep.grown} crops watered and growing  ·  Dry plots: ${rep.dryPlots}  ·  Wilted: ${rep.wilted}`, MODAL.x + 16, y);
  y += 30;

  const events = rep.events.slice(0, 6);
  for (const e of events) {
    const icon = e.kind === 'wilt' ? '🥀' : e.kind === 'weed' ? '🌿' : e.kind === 'pest' ? '🐛' : e.kind === 'job' ? '🏆' : e.kind === 'rain' ? '☂' : '★';
    ctx.fillStyle = e.kind === 'wilt' ? '#7a1f1f' : '#2d2d2d';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`${icon} ${e.text}`, MODAL.x + 16, y);
    y += 20;
    if (e.fix) {
      ctx.fillStyle = '#2e7d32';
      ctx.font = '13px sans-serif';
      ctx.fillText(`   ${e.fix}`, MODAL.x + 16, y);
      y += 20;
    }
    y += 4;
  }
  if (rep.events.length > 6) {
    ctx.fillStyle = '#7a7a7a';
    ctx.font = '13px sans-serif';
    ctx.fillText(`…and ${rep.events.length - 6} more events`, MODAL.x + 16, y);
    y += 24;
  }

  // Ledger.
  y += 8;
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('LEDGER — your garden so far', MODAL.x + 16, y);
  y += 22;
  ctx.font = '13px sans-serif';
  const lines = ledgerLines(state);
  for (let i = 0; i < lines.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const lx = MODAL.x + 16 + col * 380;
    const ly = y + row * 20;
    ctx.fillStyle = '#7a7a7a';
    ctx.fillText(lines[i].label, lx, ly);
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(lines[i].value, lx + 200, ly);
    ctx.font = '13px sans-serif';
  }

  const btn = reportContinueRect();
  ctx.fillStyle = '#2e7d32';
  ctx.beginPath();
  ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 8);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('START DAY ' + state.day + ' ▶', btn.x + btn.w / 2, btn.y + 27);
  ctx.textAlign = 'left';
  drawClose(ctx);
}
