// Emberleaf Garden — main.js
// One job: boot the game. Parse ?seed= and ?shot=, build the state,
// wire mouse and keyboard, and run the frame loop. In shot mode the
// game renders one fixed frame so screenshots are pixel-deterministic.

import { VIEW_W, VIEW_H } from './config.js';
import { newGame } from './state.js';
import { weatherForDay } from './weather.js';
import { render } from './render.js';
import { handleClick, handleKey } from './input.js';
import { updateParticles } from './particles.js';
import { applyShot } from './shots.js';
import { plotAt } from './layout.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const seed = parseInt(params.get('seed') || '1', 10) || 1;
const shot = parseInt(params.get('shot') || '0', 10) || 0;

const state = newGame(seed);
state.weather = weatherForDay(seed, state.day);
if (shot >= 1 && shot <= 4) applyShot(state, shot);

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}

function toGameCoords(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((e.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = toGameCoords(e);
  state.cursor = { x: p.x, y: p.y, inside: true };
  state.hoverPlot = plotAt(p.x, p.y);
});

canvas.addEventListener('mouseleave', () => {
  state.cursor.inside = false;
  state.hoverPlot = -1;
});

canvas.addEventListener('click', (e) => {
  const p = toGameCoords(e);
  handleClick(state, p.x, p.y);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'h' || e.key === 'H') {
    if (!state.overlay) state.overlay = 'help';
    else if (state.overlay === 'help') state.overlay = null;
    return;
  }
  handleKey(state, e.key);
  if (e.key === ' ') e.preventDefault();
});

window.addEventListener('resize', fitCanvas);
fitCanvas();

if (shot >= 1 && shot <= 4) {
  // One fixed frame: deterministic pixels for the screenshot.
  render(ctx, state, 0);
  document.title = `Emberleaf Garden — shot ${shot}`;
  window.__shotReady = true;
} else {
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.animT = now;
    updateParticles(state, dt);
    render(ctx, state, now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
