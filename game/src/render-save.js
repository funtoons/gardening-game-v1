// Emberleaf Garden — render-save.js
// One job: the save/load overlay (three slots) and the help overlay
// (how to play). Both are simple lists drawn over the dimmed garden.

import { MODAL, MODAL_CLOSE } from './layout.js';
import { loadAllSlots, slotLabel } from './save.js';
import { drawClose } from './render-shop.js';
import { TOOLS } from './tools.js';

export function drawSave(ctx, state) {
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
  ctx.fillText('💾 SAVE / LOAD', MODAL.x + 16, MODAL.y + 38);
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '15px sans-serif';
  ctx.fillText('Three saved gardens. Saves live in this browser.', MODAL.x + 16, MODAL.y + 66);

  const slots = loadAllSlots();
  for (let slot = 0; slot < 3; slot++) {
    const y = 220 + slot * 86;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.roundRect(300, y, 340, 64, 8);
    ctx.fill();
    ctx.strokeStyle = '#d8cbb0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`Slot ${slot + 1}`, 316, y + 26);
    ctx.fillStyle = '#7a7a7a';
    ctx.font = '13px sans-serif';
    ctx.fillText(slotLabel(slots[slot]), 316, y + 48);
    ctx.fillStyle = '#2e7d32';
    ctx.beginPath();
    ctx.roundRect(300, y, 340, 64, 8);
    ctx.stroke();
    // The save button IS the slot card (left); load is the right button.
    ctx.fillStyle = '#2e7d32';
    ctx.beginPath();
    ctx.roundRect(660, y, 120, 64, 8);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(slots[slot] ? 'LOAD' : '—', 720, y + 39);
    ctx.textAlign = 'left';
  }
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '13px sans-serif';
  ctx.fillText('Click a slot card to SAVE here · click LOAD to resume that garden.', MODAL.x + 16, 500);
  drawClose(ctx);
}

export function drawHelp(ctx) {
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
  ctx.fillText('🌻 HOW TO PLAY', MODAL.x + 16, MODAL.y + 38);
  const lines = [
    '1. Pick a seed from the seed shelf, then click an empty plot to plant it.',
    '2. Water every day with the watering can — two dry days wilt a crop.',
    '3. Crops grow through 4–5 stages. In-season crops grow twice as fast.',
    '4. Harvest ripe crops with the basket, then SELL ALL for coins.',
    '5. Buy more seeds in the SHOP. Rain waters everything for free.',
    '6. Clear weeds and aphids with the trowel. Fertilise for +60% growth.',
    '7. Finish the 12 campaign JOBS to earn stars. END DAY to advance.',
    '8. Seasons change every 30 days. Winter slows most crops.',
  ];
  ctx.fillStyle = '#2d2d2d';
  ctx.font = '15px sans-serif';
  lines.forEach((l, i) => ctx.fillText(l, MODAL.x + 16, MODAL.y + 80 + i * 30));
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '13px sans-serif';
  ctx.fillText('Keys: 1–6 tools · Space ends the day · Esc closes panels · H opens this help.', MODAL.x + 16, MODAL.y + 340);
  ctx.fillText('Tools: ' + TOOLS.map((t) => `${t.key}=${t.name}`).join(' · '), MODAL.x + 16, MODAL.y + 366);
  drawClose(ctx);
}
