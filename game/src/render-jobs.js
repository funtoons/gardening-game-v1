// Emberleaf Garden — render-jobs.js
// One job: the campaign board overlay. All twelve jobs with their goal,
// reward, done tick and CLAIM button — the proof that this is a game
// with goals beyond free play, not just a sandbox.

import { MODAL, MODAL_CLOSE } from './layout.js';
import { JOBS } from './jobs.js';
import { drawClose } from './render-shop.js';

const ROW_H = 36;
const ROW_Y0 = MODAL.y + 66;

export function jobRowRects() {
  return JOBS.map((j, i) => ({
    id: j.id,
    rect: { x: MODAL.x + 16, y: ROW_Y0 + i * ROW_H, w: MODAL.w - 32, h: ROW_H - 4 },
    claimRect: { x: MODAL.x + MODAL.w - 116, y: ROW_Y0 + i * ROW_H + 2, w: 92, h: 28 },
  }));
}

export function drawJobs(ctx, state) {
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
  ctx.fillText('🏆 CAMPAIGN — 12 JOBS', MODAL.x + 16, MODAL.y + 38);
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '15px sans-serif';
  ctx.fillText(`${state.jobsDone.length} done · ${state.jobsClaimed.length} claimed · ★ ${state.stars} stars`, MODAL.x + 340, MODAL.y + 36);

  const rows = jobRowRects();
  JOBS.forEach((j, i) => {
    const r = rows[i].rect;
    const done = state.jobsDone.includes(j.id);
    const claimed = state.jobsClaimed.includes(j.id);
    ctx.fillStyle = claimed ? '#e8f5d8' : done ? '#fff3c4' : '#fff';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 6);
    ctx.fill();
    ctx.strokeStyle = '#d8cbb0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = done ? '#2e7d32' : '#7a7a7a';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(done ? '✓' : '○', r.x + 10, r.y + 22);
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(j.name, r.x + 34, r.y + 21);
    ctx.fillStyle = '#7a7a7a';
    ctx.font = '13px sans-serif';
    ctx.fillText(j.goal, r.x + 232, r.y + 21);
    ctx.fillStyle = '#b8860b';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`+${j.reward}c ★1`, r.x + 480, r.y + 21);
    const cr = rows[i].claimRect;
    if (done && !claimed) {
      ctx.fillStyle = '#e07b39';
      ctx.beginPath();
      ctx.roundRect(cr.x, cr.y, cr.w, cr.h, 6);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CLAIM', cr.x + cr.w / 2, cr.y + 19);
      ctx.textAlign = 'left';
    } else if (claimed) {
      ctx.fillStyle = '#2e7d32';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('CLAIMED', cr.x + 12, cr.y + 19);
    }
  });

  ctx.fillStyle = '#7a7a7a';
  ctx.font = '13px sans-serif';
  ctx.fillText('Finish all 12 jobs to become a Garden Legend. Stars show in the top bar.', MODAL.x + 16, MODAL.y + MODAL.h - 18);
  drawClose(ctx);
}
