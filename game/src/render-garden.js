// Emberleaf Garden — render-garden.js
// One job: paint the garden itself — grass, the 24 plots with their soil
// moisture, the plants at their stages, weeds, aphids, wilted crops,
// the pond, the scarecrow and the message log strip.

import { GARDEN_X, GARDEN_Y, PLOT_W, PLOT_H, PLOT_GAP, COLS, ROWS, SEASON_BG } from './config.js';
import { cropById, stageOf, isRipe } from './crops.js';
import { seasonOf } from './seasons.js';
import { moistureColor } from './soil.js';
import { drawPlant } from './render-plants.js';
import { plotRect } from './layout.js';
import { DECOR, fenceFlowers } from './decor.js';
import { countPlanted } from './state.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawGarden(ctx, state, t) {
  const season = seasonOf(state.day);
  // Grass.
  ctx.fillStyle = SEASON_BG[state.day ? season.index : 0];
  ctx.fillRect(0, 58, 924, 590);
  // Fence flowers along the top of the garden.
  const flowers = fenceFlowers(state.seed);
  for (const f of flowers) {
    ctx.fillStyle = f.color;
    ctx.beginPath(); ctx.arc(f.x, 68, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(f.x, 68, 1.6, 0, Math.PI * 2); ctx.fill();
  }

  // Plots.
  for (let i = 0; i < COLS * ROWS; i++) {
    const p = state.plots[i];
    const r = plotRect(i);
    // Soil.
    ctx.fillStyle = moistureColor(p.water);
    roundRect(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60, 40, 20, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Soil furrows.
    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 1;
    for (let f = 1; f <= 2; f++) {
      ctx.beginPath();
      ctx.moveTo(r.x + 8, r.y + (r.h / 3) * f);
      ctx.lineTo(r.x + r.w - 8, r.y + (r.h / 3) * f);
      ctx.stroke();
    }
    // Fertiliser sparkle.
    if (p.fert) {
      ctx.fillStyle = '#ffd94d';
      ctx.font = '14px sans-serif';
      ctx.fillText('✦', r.x + r.w - 20, r.y + 18);
    }
    // Plant.
    if (p.crop) {
      const crop = cropById(p.crop);
      const stage = stageOf(p);
      drawPlant(ctx, crop, stage, r.x + r.w / 2, r.y + r.h - 26, 70, p.wilted, p.pest, t);
      if (p.wilted) {
        ctx.fillStyle = 'rgba(120, 90, 60, 0.85)';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WILTED', r.x + r.w / 2, r.y + 20);
        ctx.textAlign = 'left';
      } else if (isRipe(p)) {
        ctx.fillStyle = '#1b5e20';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★ RIPE ★', r.x + r.w / 2, r.y + 20);
        ctx.textAlign = 'left';
      }
      // Growth + water bars.
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(r.x + 8, r.y + r.h - 14, r.w - 16, 5);
      ctx.fillStyle = '#8fd14f';
      ctx.fillRect(r.x + 8, r.y + r.h - 14, (r.w - 16) * p.progress, 5);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(r.x + 8, r.y + r.h - 7, r.w - 16, 3);
      ctx.fillStyle = '#4db2ff';
      ctx.fillRect(r.x + 8, r.y + r.h - 7, (r.w - 16) * (p.water / 100), 3);
    }
    // Weeds.
    if (p.weed) {
      ctx.strokeStyle = '#2e7d32';
      ctx.lineWidth = 2;
      for (let w = 0; w < 3; w++) {
        const wx = r.x + 18 + w * 16;
        ctx.beginPath();
        ctx.moveTo(wx, r.y + r.h - 24);
        ctx.lineTo(wx - 4, r.y + r.h - 44);
        ctx.moveTo(wx, r.y + r.h - 24);
        ctx.lineTo(wx + 5, r.y + r.h - 42);
        ctx.stroke();
      }
      ctx.fillStyle = '#1b5e20';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('WEEDS', r.x + 8, r.y + 18);
    }
    if (p.pest && p.crop) {
      ctx.fillStyle = '#7a1f1f';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('APHIDS!', r.x + 8, r.y + 18);
    }
    // Hover + selected ring.
    if (state.hoverPlot === i) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      roundRect(ctx, r.x - 2, r.y - 2, r.w + 4, r.h + 4, 12);
      ctx.stroke();
    }
    if (state.selectedPlot === i) {
      ctx.strokeStyle = '#ffd94d';
      ctx.lineWidth = 3;
      roundRect(ctx, r.x - 2, r.y - 2, r.w + 4, r.h + 4, 12);
      ctx.stroke();
    }
  }

  // Decor strip under the beds.
  const pond = DECOR.pond;
  ctx.fillStyle = '#7fb3e0';
  roundRect(ctx, pond.x, pond.y, pond.w, pond.h, 30);
  ctx.fill();
  ctx.fillStyle = '#a8d4f0';
  ctx.beginPath(); ctx.ellipse(pond.x + 70, pond.y + 26, 46, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(pond.x + 130, pond.y + 44, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2d6a4f';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('🦆 Duck Pond', pond.x + 14, pond.y + 32);

  const sc = DECOR.scarecrow;
  ctx.fillStyle = state.scarecrow ? '#8a6d3b' : 'rgba(138,109,59,0.4)';
  ctx.fillRect(sc.x + 34, sc.y + 8, 6, 52);
  ctx.fillStyle = state.scarecrow ? '#e07b39' : 'rgba(224,123,57,0.4)';
  ctx.beginPath(); ctx.arc(sc.x + 37, sc.y + 12, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a7fd6';
  ctx.fillRect(sc.x + 12, sc.y + 26, 50, 16);
  ctx.fillStyle = '#2d2d2d';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText(state.scarecrow ? 'Scarecrow ✓' : 'Scarecrow · 80c', sc.x - 16, sc.y + 62);

  // Garden stats line.
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText(
    `${countPlanted(state)} / 24 plots planted · ${state.plots.filter((p) => p.crop && p.progress >= 1).length} ripe · ${state.plots.filter((p) => p.weed).length} weedy · ${state.plots.filter((p) => p.pest).length} aphids`,
    240, 606,
  );

  // Message log strip.
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  roundRect(ctx, 240, 616, 560, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#3d3d3d';
  ctx.font = '13px sans-serif';
  const msg = state.message || state.log[state.log.length - 1] || '';
  ctx.fillText(msg.slice(0, 72), 250, 634);
}
