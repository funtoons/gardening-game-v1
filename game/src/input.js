// Emberleaf Garden — input.js
// One job: mouse and keyboard. Clicks are routed to plots, the toolbelt,
// the seed shelf, the top buttons, or the open overlay; keys 1–6 pick
// tools, Space ends the day, Esc closes overlays.

import { plotAt, topButtonAt, toolButtonAt, seedButtonAt, pointIn, END_DAY_BUTTON, SELL_ALL_BUTTON, MODAL_CLOSE } from './layout.js';
import { TOOLS, toolByKey } from './tools.js';
import { CROP_LIST } from './crops.js';
import { applyTool, say } from './actions.js';
import { endDay } from './sim.js';
import { sellAll } from './economy.js';
import { buySeed, buyGood } from './shop.js';
import { claimJob, jobById } from './jobs.js';
import { saveToSlot, loadSlot, applySnapshot } from './save.js';
import { playSound, ensureAudio } from './audio.js';
import { shopRowRects, shopBuyRects } from './render-shop.js';
import { jobRowRects } from './render-jobs.js';
import { reportContinueRect } from './render-report.js';

export function handleKey(state, key) {
  ensureAudio();
  if (key === 'Escape') {
    if (state.overlay) { state.overlay = null; playSound(state, 'click'); }
    return;
  }
  if (state.overlay) return;
  const tool = toolByKey(key);
  if (tool) { state.tool = tool.id; playSound(state, 'click'); say(state, `${tool.name} selected. ${tool.hint}`); return; }
  if (key === ' ' || key === 'Enter') {
    endDay(state);
    playSound(state, 'day');
  }
}

export function handleClick(state, x, y) {
  ensureAudio();
  if (state.overlay === 'shop') return clickShop(state, x, y);
  if (state.overlay === 'jobs') return clickJobs(state, x, y);
  if (state.overlay === 'report') return clickReport(state, x, y);
  if (state.overlay === 'save') return clickSave(state, x, y);
  if (state.overlay === 'help') {
    if (pointIn(MODAL_CLOSE, x, y)) { state.overlay = null; playSound(state, 'click'); }
    return;
  }

  const top = topButtonAt(x, y);
  if (top === 'shop') { state.overlay = 'shop'; playSound(state, 'click'); return; }
  if (top === 'jobs') { state.overlay = 'jobs'; playSound(state, 'click'); return; }
  if (top === 'save') { state.overlay = 'save'; playSound(state, 'click'); return; }
  if (top === 'sound') { state.muted = !state.muted; say(state, state.muted ? 'Sound off.' : 'Sound on.'); return; }

  if (pointIn(END_DAY_BUTTON, x, y)) { endDay(state); playSound(state, 'day'); return; }
  if (pointIn(SELL_ALL_BUTTON, x, y)) {
    const res = sellAll(state, CROP_LIST);
    if (res.count > 0) { playSound(state, 'coin'); say(state, `Sold ${res.count} crops for ${res.total} coins!`); }
    else { say(state, 'Basket is empty — harvest something first.'); playSound(state, 'error'); }
    return;
  }

  const toolIdx = toolButtonAt(x, y, TOOLS.length);
  if (toolIdx >= 0) {
    state.tool = TOOLS[toolIdx].id;
    playSound(state, 'click');
    say(state, `${TOOLS[toolIdx].name} selected. ${TOOLS[toolIdx].hint}`);
    return;
  }

  const seedIdx = seedButtonAt(x, y, CROP_LIST.length);
  if (seedIdx >= 0) {
    state.selectedSeed = CROP_LIST[seedIdx].id;
    state.tool = 'seed';
    playSound(state, 'click');
    say(state, `${CROP_LIST[seedIdx].name} seeds selected. Click an empty plot to plant.`);
    return;
  }

  const plot = plotAt(x, y);
  if (plot >= 0) {
    applyTool(state, plot);
  }
}

function clickShop(state, x, y) {
  if (pointIn(MODAL_CLOSE, x, y)) { state.overlay = null; playSound(state, 'click'); return; }
  const rows = shopRowRects();
  for (const row of rows) {
    for (const b of shopBuyRects(row)) {
      if (pointIn(b.rect, x, y)) {
        if (row.kind === 'seed') {
          const res = buySeed(state, row.id, b.qty);
          if (res.ok) { playSound(state, 'coin'); say(state, `Bought ${b.qty}× ${row.name} seeds for ${res.cost} coins.`); }
          else { playSound(state, 'error'); say(state, res.why); }
        } else {
          const res = buyGood(state, row.id);
          if (res.ok) { playSound(state, 'coin'); say(state, `Bought ${row.name} for ${res.cost} coins.`); }
          else { playSound(state, 'error'); say(state, res.why); }
        }
        return;
      }
    }
  }
}

function clickJobs(state, x, y) {
  if (pointIn(MODAL_CLOSE, x, y)) { state.overlay = null; playSound(state, 'click'); return; }
  const rows = jobRowRects();
  for (const row of rows) {
    if (row.claimRect && pointIn(row.claimRect, x, y)) {
      const reward = claimJob(state, row.id);
      if (reward > 0) { playSound(state, 'job'); say(state, `Job "${jobById(row.id).name}" claimed: +${reward} coins, +1 star!`); }
      return;
    }
  }
}

function clickReport(state, x, y) {
  if (pointIn(reportContinueRect(), x, y) || pointIn(MODAL_CLOSE, x, y)) {
    state.overlay = null;
    state.report = null;
    playSound(state, 'click');
  }
}

function clickSave(state, x, y) {
  if (pointIn(MODAL_CLOSE, x, y)) { state.overlay = null; playSound(state, 'click'); return; }
  for (let slot = 0; slot < 3; slot++) {
    const saveRect = { x: 300, y: 220 + slot * 86, w: 340, h: 64 };
    const loadRect = { x: 660, y: 220 + slot * 86, w: 120, h: 64 };
    if (pointIn(saveRect, x, y)) {
      if (saveToSlot(state, slot)) { playSound(state, 'coin'); say(state, `Saved to slot ${slot + 1}.`); }
      else say(state, 'Save failed — browser storage unavailable.');
      state.overlay = null;
      return;
    }
    if (pointIn(loadRect, x, y)) {
      const snap = loadSlot(slot);
      if (snap) { applySnapshot(state, snap); playSound(state, 'day'); say(state, `Loaded slot ${slot + 1} (Day ${snap.day}).`); }
      else { say(state, `Slot ${slot + 1} is empty.`); playSound(state, 'error'); }
      state.overlay = null;
      return;
    }
  }
}
