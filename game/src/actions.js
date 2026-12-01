// Emberleaf Garden — actions.js
// One job: what a click does. Planting, watering, harvesting, clearing
// and fertilising — each with its own guard, cost and feedback message.
// Input calls these; the simulation never does.

import { cropById } from './crops.js';
import { waterPlot } from './soil.js';
import { clearWilted } from './growth.js';
import { clearPestOrWeed } from './pests.js';
import { harvestPlot } from './economy.js';
import { playSound } from './audio.js';
import { spawnWaterDrops, spawnSparkles, spawnFloater } from './particles.js';
import { plotRect } from './layout.js';
import { WATER_PER_CAN } from './config.js';
import { cheerFor } from './names.js';

export function say(state, text) {
  state.message = text;
  state.messageAt = state.animT;
  state.log.push(text);
  if (state.log.length > 40) state.log.shift();
}

export function applyTool(state, i) {
  const p = state.plots[i];
  if (!p) return;
  const r = plotRect(i);
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;

  if (state.tool === 'can') {
    waterPlot(state, i, WATER_PER_CAN);
    spawnWaterDrops(state, cx, cy);
    playSound(state, 'water');
    say(state, `Watered plot ${i + 1} (+${WATER_PER_CAN} moisture).`);
  } else if (state.tool === 'seed') {
    if (p.crop) { say(state, `Plot ${i + 1} already has a crop.`); playSound(state, 'error'); return; }
    if (p.weed) { say(state, `Clear the weeds in plot ${i + 1} first.`); playSound(state, 'error'); return; }
    const id = state.selectedSeed;
    if ((state.seeds[id] || 0) <= 0) { say(state, `No ${cropById(id).name} seeds left — buy more in the Shop!`); playSound(state, 'error'); return; }
    state.seeds[id]--;
    p.crop = id;
    p.progress = 0;
    p.water = Math.max(p.water, 25);
    p.fert = false;
    p.dryDays = 0;
    state.stats.planted++;
    spawnSparkles(state, cx, cy, '#8fd14f');
    playSound(state, 'plant');
    say(state, `Planted ${cropById(id).name} in plot ${i + 1}.`);
  } else if (state.tool === 'basket') {
    if (!p.crop || p.progress < 1) { say(state, `Nothing ripe in plot ${i + 1} yet.`); playSound(state, 'error'); return; }
    const crop = harvestPlot(state, i);
    if (crop) {
      spawnSparkles(state, cx, cy, crop.fruit);
      spawnFloater(state, cx, cy - 20, `+1 ${crop.name}`, '#2e7d32');
      playSound(state, 'harvest');
      say(state, `Harvested ${crop.name}! ${cheerFor(state.stats.harvested)}`);
    }
  } else if (state.tool === 'trowel') {
    if (p.wilted) {
      const id = clearWilted(state, i);
      playSound(state, 'click');
      say(state, `Cleared the wilted ${id ? cropById(id).name : 'plant'} from plot ${i + 1}.`);
      return;
    }
    const cleared = clearPestOrWeed(state, i);
    if (cleared === 'pest') { playSound(state, 'click'); say(state, `Aphids cleared from plot ${i + 1}. Growth back to normal.`); }
    else if (cleared === 'weed') { playSound(state, 'click'); say(state, `Weeds cleared from plot ${i + 1}.`); }
    else { say(state, `Plot ${i + 1} is clean already.`); playSound(state, 'error'); }
  } else if (state.tool === 'fert') {
    if (!p.crop) { say(state, `Plant something in plot ${i + 1} first.`); playSound(state, 'error'); return; }
    if (p.fert) { say(state, `Plot ${i + 1} is already fertilised.`); playSound(state, 'error'); return; }
    if (state.fertilizer <= 0) { say(state, 'No fertiliser left — buy more in the Shop!'); playSound(state, 'error'); return; }
    state.fertilizer--;
    p.fert = true;
    spawnSparkles(state, cx, cy, '#ffd94d');
    playSound(state, 'plant');
    say(state, `Fertilised plot ${i + 1} (+60% growth).`);
  } else if (state.tool === 'inspect') {
    state.selectedPlot = i;
    if (!p.crop) say(state, `Plot ${i + 1}: empty soil, ${Math.round(p.water)}% moisture${p.weed ? ', weedy' : ''}.`);
    else {
      const crop = cropById(p.crop);
      say(state, `Plot ${i + 1}: ${crop.name} — stage ${Math.floor(p.progress * crop.stages) + 1}/${crop.stages}, ${Math.round(p.progress * 100)}% grown, ${Math.round(p.water)}% water${p.wilted ? ' — WILTED' : ''}${p.pest ? ' — APHIDS' : ''}.`);
    }
  }
}
