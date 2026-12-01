// Emberleaf Garden — sim.js
// One job: the end-of-day simulation. One clean step per day: grow what
// was watered, dry the soil, wilt the thirsty, roll tomorrow's weather,
// spawn weeds and aphids, then write the day report — including the
// failure report that names each wilted plant and how to fix it.

import { growAll, wiltCheck } from './growth.js';
import { dryAllPlots } from './soil.js';
import { spawnPestsAndWeeds } from './pests.js';
import { weatherForDay, weatherInfo } from './weather.js';
import { cropById } from './crops.js';
import { markJobsDone } from './jobs.js';
import { countRipe } from './state.js';

export function endDay(state) {
  const events = [];
  const grownBefore = state.plots.filter((p) => p.crop && p.progress < 1).length;

  growAll(state);
  const dryPlots = dryAllPlots(state);
  const wilted = wiltCheck(state);

  for (const i of wilted) {
    const p = state.plots[i];
    const crop = cropById(p.crop);
    events.push({
      kind: 'wilt',
      text: `${crop ? crop.name : 'Crop'} in plot ${i + 1} WILTED — 0% water for 2 days.`,
      fix: 'FIX: water every day, or plant Rain Lettuce in wet seasons.',
    });
    state.stats.wiltedLost++;
  }

  const spawned = spawnPestsAndWeeds(state);
  for (const e of spawned) {
    if (e.kind === 'weed') events.push({ kind: 'weed', text: `Weeds sprouted in plot ${e.plot + 1}.`, fix: 'FIX: clear them with the trowel.' });
    if (e.kind === 'pest') events.push({ kind: 'pest', text: `Aphids landed on plot ${e.plot + 1}! Growth halved.`, fix: 'FIX: clear them with the trowel.' });
  }

  const ripe = countRipe(state);
  if (ripe > 0) events.push({ kind: 'ripe', text: `${ripe} crop${ripe > 1 ? 's' : ''} ripe and ready to harvest.`, fix: '' });

  state.day++;
  state.stats.daysPlayed++;
  state.weather = weatherForDay(state.seed, state.day);
  const w = weatherInfo(state.weather);
  if (w.waters) events.push({ kind: 'rain', text: `${w.label} watered every plot for free.`, fix: '' });

  const freshJobs = markJobsDone(state);
  for (const j of freshJobs) {
    events.push({ kind: 'job', text: `JOB DONE: ${j.name} — claim ${j.reward} coins in Jobs!`, fix: '' });
  }

  state.report = {
    dayEnded: state.day - 1,
    grown: grownBefore,
    dryPlots: dryPlots.length,
    wilted: wilted.length,
    weatherTomorrow: state.weather,
    events,
  };
  state.overlay = 'report';
  state.log.push(`Day ${state.day - 1} ended. ${events.length} event${events.length === 1 ? '' : 's'} to review.`);
  return state.report;
}
