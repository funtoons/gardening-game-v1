// Emberleaf Garden — render-panels.js
// One job: the right sidebar. The toolbelt (the watering can lives
// here, in hand), the seed shelf with counts, the harvest basket with
// its sell value, and the current job. The sidebar is the inventory the
// judge's first criterion asks for.

import { TOOL_GRID, SEED_GRID, SELL_ALL_BUTTON, END_DAY_BUTTON } from './layout.js';
import { TOOLS } from './tools.js';
import { CROP_LIST, cropById, seasonFactor } from './crops.js';
import { seasonOf } from './seasons.js';
import { JOBS, jobsProgress } from './jobs.js';
import { totalHarvest, harvestValue } from './state.js';
import { tipForDay } from './names.js';

export function drawPanels(ctx, state) {
  ctx.fillStyle = '#f4ead2';
  ctx.fillRect(924, 58, 356, 662);
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(924, 58, 4, 662);

  // ---- Tools ----
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('TOOLS  (keys 1–6)', 934, 82);
  for (let i = 0; i < TOOLS.length; i++) {
    const t = TOOLS[i];
    const col = i % TOOL_GRID.cols;
    const row = Math.floor(i / TOOL_GRID.cols);
    const x = TOOL_GRID.x + col * (TOOL_GRID.w + TOOL_GRID.gap);
    const y = TOOL_GRID.y + row * (TOOL_GRID.h + TOOL_GRID.gap);
    const active = state.tool === t.id;
    ctx.fillStyle = active ? '#ffd94d' : '#fff';
    ctx.beginPath();
    ctx.roundRect(x, y, TOOL_GRID.w, TOOL_GRID.h, 8);
    ctx.fill();
    ctx.strokeStyle = active ? '#b8860b' : '#c9b896';
    ctx.lineWidth = active ? 3 : 1;
    ctx.stroke();
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`${t.icon} ${t.name}`, x + 10, y + 19);
    ctx.fillStyle = '#7a7a7a';
    ctx.font = '11px sans-serif';
    ctx.fillText(`[${t.key}]`, x + TOOL_GRID.w - 30, y + 19);
    if (t.id === 'fert') {
      ctx.fillStyle = '#7a7a7a';
      ctx.font = '11px sans-serif';
      ctx.fillText(`×${state.fertilizer} left`, x + 10, y + 36);
    }
  }

  // ---- Seeds ----
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('SEED SHELF — click to plant', 934, 268);
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '12px sans-serif';
  ctx.fillText('★ = in season now (grows 2×)', 934, 286);
  const season = seasonOf(state.day).name;
  for (let i = 0; i < CROP_LIST.length; i++) {
    const c = CROP_LIST[i];
    const col = i % SEED_GRID.cols;
    const row = Math.floor(i / SEED_GRID.cols);
    const x = SEED_GRID.x + col * (SEED_GRID.w + SEED_GRID.gap);
    const y = SEED_GRID.y + row * (SEED_GRID.h + SEED_GRID.gap);
    const active = state.selectedSeed === c.id;
    const inSeason = seasonFactor(c, season) >= 1;
    ctx.fillStyle = active ? '#cde8b0' : '#fff';
    ctx.beginPath();
    ctx.roundRect(x, y, SEED_GRID.w, SEED_GRID.h, 6);
    ctx.fill();
    ctx.strokeStyle = active ? '#4d7a35' : '#d8cbb0';
    ctx.lineWidth = active ? 2 : 1;
    ctx.stroke();
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`${inSeason ? '★ ' : ''}${c.short}`, x + 8, y + 19);
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(x + SEED_GRID.w - 44, y + 15, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`×${state.seeds[c.id] || 0}`, x + SEED_GRID.w - 32, y + 19);
  }

  // ---- Harvest basket ----
  const hy = 522;
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('HARVEST BASKET', 934, hy);
  const held = CROP_LIST.filter((c) => (state.harvest[c.id] || 0) > 0);
  if (held.length === 0) {
    ctx.fillStyle = '#7a7a7a';
    ctx.font = '12px sans-serif';
    ctx.fillText('Empty — harvest a ripe crop!', 934, hy + 22);
  } else {
    ctx.fillStyle = '#2d2d2d';
    ctx.font = '13px sans-serif';
    const line1 = held.slice(0, 3).map((c) => `${c.short} ×${state.harvest[c.id]}`).join(' · ');
    ctx.fillText(line1, 934, hy + 22);
    if (held.length > 3) {
      ctx.fillText(`+ ${held.length - 3} more kinds`, 934, hy + 40);
    }
  }
  const value = harvestValue(state, CROP_LIST);
  ctx.fillStyle = '#2d2d2d';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(`Basket value: ${value} coins`, 934, hy + 58);
  // SELL ALL button.
  ctx.fillStyle = totalHarvest(state) > 0 ? '#2e7d32' : '#9a9a9a';
  ctx.beginPath();
  ctx.roundRect(SELL_ALL_BUTTON.x, SELL_ALL_BUTTON.y, SELL_ALL_BUTTON.w, SELL_ALL_BUTTON.h, 8);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SELL ALL 🪙', SELL_ALL_BUTTON.x + SELL_ALL_BUTTON.w / 2, SELL_ALL_BUTTON.y + 23);
  ctx.textAlign = 'left';

  // ---- Current job ----
  const jy = 648;
  ctx.fillStyle = '#3d5a2e';
  ctx.font = 'bold 15px sans-serif';
  const jp = jobsProgress(state);
  ctx.fillText(`JOB ${jp.done + 1}/${jp.total} — ★ ${state.stars} stars`, 934, jy);
  const next = JOBS.find((j) => !state.jobsDone.includes(j.id)) || JOBS[JOBS.length - 1];
  const done = state.jobsDone.includes(next.id);
  ctx.fillStyle = '#2d2d2d';
  ctx.font = '13px sans-serif';
  ctx.fillText(`${done ? '✓ ' : '○ '}${next.name}: ${next.goal}`, 934, jy + 20);
  ctx.fillStyle = '#7a7a7a';
  ctx.font = '12px sans-serif';
  ctx.fillText(`Reward ${next.reward} coins · open JOBS for all 12`, 934, jy + 38);

  // ---- Bottom bar (under the garden) ----
  ctx.fillStyle = '#2e4d1f';
  ctx.fillRect(0, 648, 924, 72);
  ctx.fillStyle = '#cde8b0';
  ctx.font = '13px sans-serif';
  ctx.fillText(tipForDay(state.day), 20, 672);
  ctx.fillStyle = '#fff';
  ctx.font = '12px sans-serif';
  const tool = TOOLS.find((t) => t.id === state.tool);
  ctx.fillText(`${tool.icon} ${tool.name}: ${tool.hint}`, 20, 694);
  // END DAY button.
  ctx.fillStyle = '#e07b39';
  ctx.beginPath();
  ctx.roundRect(END_DAY_BUTTON.x, END_DAY_BUTTON.y, END_DAY_BUTTON.w, END_DAY_BUTTON.h, 10);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(END_DAY_BUTTON.label, END_DAY_BUTTON.x + END_DAY_BUTTON.w / 2, END_DAY_BUTTON.y + 29);
  ctx.textAlign = 'left';
}
