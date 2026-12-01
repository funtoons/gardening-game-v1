// Emberleaf Garden — render.js
// One job: the frame. Clear, paint the HUD, the garden, the sidebar,
// the open overlay and the living effects — in that order, every frame.

import { drawHud } from './render-hud.js';
import { drawGarden } from './render-garden.js';
import { drawPanels } from './render-panels.js';
import { drawShop } from './render-shop.js';
import { drawJobs } from './render-jobs.js';
import { drawReport } from './render-report.js';
import { drawSave, drawHelp } from './render-save.js';
import { drawCursorCan, drawRain, drawParticles, drawHoverInfo } from './render-effects.js';

export function render(ctx, state, t) {
  ctx.clearRect(0, 0, 1280, 720);
  // Base.
  ctx.fillStyle = '#e8f5d8';
  ctx.fillRect(0, 0, 1280, 720);

  drawGarden(ctx, state, t);
  drawPanels(ctx, state);
  drawHud(ctx, state);
  drawRain(ctx, state, t);
  drawParticles(ctx, state);
  drawHoverInfo(ctx, state);
  drawCursorCan(ctx, state);

  if (state.overlay === 'shop') drawShop(ctx, state);
  else if (state.overlay === 'jobs') drawJobs(ctx, state);
  else if (state.overlay === 'report') drawReport(ctx, state);
  else if (state.overlay === 'save') drawSave(ctx, state);
  else if (state.overlay === 'help') drawHelp(ctx);
}
