// Emberleaf Garden — layout.js
// One job: every hit rectangle in the game, in one place. The render
// modules draw at these coordinates and input.js tests clicks against
// them, so a button can never look clickable where it is not.

import { GARDEN_X, GARDEN_Y, PLOT_W, PLOT_H, PLOT_GAP, COLS, ROWS } from './config.js';

export const TOP_BUTTONS = [
  { id: 'shop', label: 'SHOP', x: 1004, y: 10, w: 68, h: 38 },
  { id: 'jobs', label: 'JOBS', x: 1078, y: 10, w: 68, h: 38 },
  { id: 'save', label: 'SAVE', x: 1152, y: 10, w: 60, h: 38 },
  { id: 'sound', label: '♪', x: 1218, y: 10, w: 46, h: 38 },
];

export const END_DAY_BUTTON = { id: 'endday', label: 'END DAY ▶', x: 748, y: 660, w: 156, h: 44 };
export const SELL_ALL_BUTTON = { id: 'sellall', label: 'SELL ALL', x: 1096, y: 596, w: 156, h: 34 };

export const TOOL_GRID = { x: 934, y: 92, cols: 2, w: 160, h: 44, gap: 8 };
export const SEED_GRID = { x: 934, y: 300, cols: 2, w: 160, h: 30, gap: 6 };

export const MODAL = { x: 250, y: 86, w: 780, h: 548 };
export const MODAL_CLOSE = { x: 974, y: 100, w: 40, h: 32 };

export function plotRect(i) {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  return {
    x: GARDEN_X + col * (PLOT_W + PLOT_GAP),
    y: GARDEN_Y + row * (PLOT_H + PLOT_GAP),
    w: PLOT_W,
    h: PLOT_H,
  };
}

export function plotAt(x, y) {
  for (let i = 0; i < COLS * ROWS; i++) {
    const r = plotRect(i);
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return i;
  }
  return -1;
}

export function pointIn(r, x, y) {
  return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
}

export function toolButtonAt(x, y, toolCount) {
  const g = TOOL_GRID;
  for (let i = 0; i < toolCount; i++) {
    const col = i % g.cols;
    const row = Math.floor(i / g.cols);
    const r = { x: g.x + col * (g.w + g.gap), y: g.y + row * (g.h + g.gap), w: g.w, h: g.h };
    if (pointIn(r, x, y)) return i;
  }
  return -1;
}

export function seedButtonAt(x, y, seedCount) {
  const g = SEED_GRID;
  for (let i = 0; i < seedCount; i++) {
    const col = i % g.cols;
    const row = Math.floor(i / g.cols);
    const r = { x: g.x + col * (g.w + g.gap), y: g.y + row * (g.h + g.gap), w: g.w, h: g.h };
    if (pointIn(r, x, y)) return i;
  }
  return -1;
}

export function topButtonAt(x, y) {
  for (const b of TOP_BUTTONS) if (pointIn(b, x, y)) return b.id;
  return null;
}
