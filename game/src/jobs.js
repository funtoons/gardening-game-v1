// Emberleaf Garden — jobs.js
// One job: the campaign. Twelve jobs with star goals and coin rewards,
// from "plant your first seed" to "master all four seasons". A job is
// done when its check passes; claiming it pays the reward and a star.

export const JOBS = [
  { id: 'j1', name: 'First Sprout', goal: 'Plant 5 seeds', reward: 30, check: (s) => s.stats.planted >= 5 },
  { id: 'j2', name: 'Watering Rounds', goal: 'Water plots 20 times', reward: 40, check: (s) => s.stats.watered >= 20 },
  { id: 'j3', name: 'First Harvest', goal: 'Harvest 8 crops', reward: 50, check: (s) => s.stats.harvested >= 8 },
  { id: 'j4', name: 'Market Day', goal: 'Sell crops worth 150 coins', reward: 60, check: (s) => s.stats.earned >= 150 },
  { id: 'j5', name: 'Pumpkin King', goal: 'Harvest a Gold Pumpkin', reward: 90, check: (s) => (s.harvest.goldpumpkin || 0) + (s.stats.soldPumpkin || 0) >= 1 },
  { id: 'j6', name: 'Weed Patrol', goal: 'Clear 5 weeds', reward: 40, check: (s) => s.stats.weedsCleared >= 5 },
  { id: 'j7', name: 'Summer Bounty', goal: 'Harvest 15 crops in Summer', reward: 100, check: (s) => s.stats.harvestedSummer >= 15 },
  { id: 'j8', name: 'Full Basket', goal: 'Hold 10 harvested crops at once', reward: 70, check: (s) => Object.values(s.harvest).reduce((a, b) => a + b, 0) >= 10 },
  { id: 'j9', name: 'Rich Soil', goal: 'Earn 500 coins in total', reward: 120, check: (s) => s.stats.earned >= 500 },
  { id: 'j10', name: 'Four-Season Gardener', goal: 'Harvest in all 4 seasons', reward: 150, check: (s) => (s.stats.seasonsHarvested || []).length >= 4 },
  { id: 'j11', name: 'Pest Buster', goal: 'Clear 4 aphid attacks', reward: 60, check: (s) => s.stats.pestsCleared >= 4 },
  { id: 'j12', name: 'Garden Legend', goal: 'Harvest 40 crops in total', reward: 200, check: (s) => s.stats.harvested >= 40 },
];

export function jobById(id) {
  return JOBS.find((j) => j.id === id) || null;
}

// Which jobs are newly completed (not yet in jobsDone).
export function newlyDoneJobs(state) {
  return JOBS.filter((j) => !state.jobsDone.includes(j.id) && j.check(state));
}

export function markJobsDone(state) {
  const fresh = newlyDoneJobs(state);
  for (const j of fresh) state.jobsDone.push(j.id);
  return fresh;
}

export function claimJob(state, id) {
  const job = jobById(id);
  if (!job) return 0;
  if (!state.jobsDone.includes(id)) return 0;
  if (state.jobsClaimed.includes(id)) return 0;
  state.jobsClaimed.push(id);
  state.coins += job.reward;
  state.stars += 1;
  return job.reward;
}

export function jobsProgress(state) {
  return { done: state.jobsDone.length, claimed: state.jobsClaimed.length, total: JOBS.length };
}
