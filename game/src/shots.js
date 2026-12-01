// Emberleaf Garden — shots.js
// One job: the four screenshot scenes. Each one builds a fixed, fully
// played garden from the game's own state — no hand-drawn mockups.
// ?shot=1 cover · ?shot=2 shop · ?shot=3 day report · ?shot=4 jobs board.
// Every scene is deterministic: same seed, same state, same pixels.

import { cropById } from './crops.js';

function plant(state, i, cropId, progress, water, extra) {
  const p = state.plots[i];
  p.crop = cropId;
  p.progress = progress;
  p.water = water;
  p.fert = !!(extra && extra.fert);
  p.weed = !!(extra && extra.weed);
  p.pest = !!(extra && extra.pest);
  p.wilted = !!(extra && extra.wilted);
  p.dryDays = p.wilted ? 2 : 0;
}

function coverGarden(state) {
  // Summer, day 14 — every stage of growth visible at once.
  state.day = 44;
  state.coins = 1240;
  state.stars = 5;
  state.weather = 'sunny';
  state.tool = 'can';
  state.selectedSeed = 'sunpetal';
  state.fertilizer = 3;
  state.seeds = {
    sproutbean: 6, rainlettuce: 4, dewberry: 5, starcarrot: 8,
    sunpetal: 7, skytomato: 5, emberpepper: 4, cloudcorn: 3,
    moonmelon: 2, frostberry: 3, goldpumpkin: 2, ironturnip: 4,
  };
  state.harvest = {
    sproutbean: 3, rainlettuce: 0, dewberry: 2, starcarrot: 6,
    sunpetal: 4, skytomato: 0, emberpepper: 1, cloudcorn: 0,
    moonmelon: 0, frostberry: 0, goldpumpkin: 0, ironturnip: 0,
  };
  state.jobsDone = ['j1', 'j2', 'j3'];
  state.jobsClaimed = ['j1', 'j2'];
  state.stats = {
    planted: 34, watered: 61, harvested: 16, earned: 342, sold: 14,
    weedsCleared: 5, pestsCleared: 2, daysPlayed: 43, wiltedLost: 1,
    harvestedSummer: 9, seasonsHarvested: ['Spring', 'Summer'],
  };
  // Row 1: early stages.
  plant(state, 0, 'sproutbean', 0.08, 82);
  plant(state, 1, 'rainlettuce', 0.3, 64);
  plant(state, 2, 'dewberry', 0.55, 71);
  plant(state, 3, 'starcarrot', 0.78, 58);
  plant(state, 4, 'sunpetal', 1.0, 66);
  plant(state, 5, 'skytomato', 0.42, 35, { fert: true });
  // Row 2: mixed, one weedy plot, one with aphids.
  plant(state, 6, 'emberpepper', 0.62, 74);
  plant(state, 7, 'cloudcorn', 0.88, 81);
  plant(state, 8, 'moonmelon', 0.5, 69);
  plant(state, 9, 'starcarrot', 1.0, 52);
  plant(state, 10, 'sunpetal', 0.24, 18, { pest: true });
  plant(state, 11, 'goldpumpkin', 0.34, 77, { fert: true });
  // Row 3: ripe row + a wilted lesson.
  plant(state, 12, 'skytomato', 1.0, 60);
  plant(state, 13, 'frostberry', 0.7, 66);
  plant(state, 14, 'emberpepper', 1.0, 70);
  plant(state, 15, 'starcarrot', 0.12, 45);
  plant(state, 16, 'sproutbean', 1.0, 63);
  plant(state, 17, 'skytomato', 0.66, 0, { wilted: true });
  // Row 4: young plantings + one weedy empty plot.
  plant(state, 18, 'rainlettuce', 0.18, 88);
  plant(state, 19, 'dewberry', 0.44, 73);
  plant(state, 20, 'cloudcorn', 0.58, 68);
  plant(state, 21, 'moonmelon', 0.92, 75);
  plant(state, 22, 'goldpumpkin', 0.2, 70);
  state.plots[23].weed = true;
  state.plots[23].water = 40;
  state.message = 'Summer Day 14 — 5 crops ripe! Water the thirsty plots, then harvest.';
  state.log = [
    'Planted Sunpetal in plot 5.',
    'Harvested Star Carrot! Garden gold!',
    'JOB DONE: First Harvest — claim 50 coins in Jobs!',
    'Summer Day 14 — 5 crops ripe! Water the thirsty plots, then harvest.',
  ];
  // Watering can in hand over a thirsty plot (plot 10, low water).
  state.cursor = { x: 20 + 4 * 152 + 71, y: 74 + 1 * 122 + 56, inside: true };
  state.hoverPlot = 10;
}

export function applyShot(state, n) {
  coverGarden(state);
  if (n === 1) {
    state.overlay = null;
  } else if (n === 2) {
    state.overlay = 'shop';
  } else if (n === 3) {
    state.overlay = 'report';
    state.report = {
      dayEnded: 43,
      grown: 18,
      dryPlots: 3,
      wilted: 1,
      weatherTomorrow: 'rain',
      events: [
        { kind: 'ripe', text: '5 crops ripe and ready to harvest.', fix: '' },
        { kind: 'wilt', text: 'Sky Tomato in plot 18 WILTED — 0% water for 2 days.', fix: 'FIX: water every day, or plant Rain Lettuce in wet seasons.' },
        { kind: 'weed', text: 'Weeds sprouted in plot 24.', fix: 'FIX: clear them with the trowel.' },
        { kind: 'pest', text: 'Aphids landed on plot 11! Growth halved.', fix: 'FIX: clear them with the trowel.' },
        { kind: 'job', text: 'JOB DONE: First Harvest — claim 50 coins in Jobs!', fix: '' },
        { kind: 'rain', text: 'Rain watered every plot for free.', fix: '' },
      ],
    };
  } else if (n === 4) {
    state.overlay = 'jobs';
  }
  // Deterministic: no animation time, no stray particles.
  state.animT = 0;
  state.particles = [];
  state.floaters = [];
}
