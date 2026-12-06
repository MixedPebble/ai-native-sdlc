#!/usr/bin/env node
// Deterministic band check. Feed it a JSON array of numbers (oldest first, the
// last one is the newest reading), e.g. from your CI API or metrics store:
//   node monitor.js values.json
// Prints the tier breached (0-3) and exits 0. Your scheduler then decides:
//   tier >= 2: claude -p "/ai-native-sdlc:diagnose <metric> breached tier N: <details>"
// No model runs here; detection must stay testable and predictable.
'use strict';
const fs = require('fs');

const values = JSON.parse(fs.readFileSync(process.argv[2] || 0, 'utf8')).map(Number);
if (values.length < 10) {
  console.log(JSON.stringify({ tier: 0, reason: 'not enough history' }));
  process.exit(0);
}

const history = values.slice(0, -1);
const latest = values[values.length - 1];
const mean = history.reduce((a, b) => a + b, 0) / history.length;
const sd = Math.sqrt(history.reduce((a, b) => a + (b - mean) ** 2, 0) / history.length) || 1e-9;
const z = (latest - mean) / sd;

const DRIFT_RUN = 7;
const drift = values.slice(-DRIFT_RUN).every((v) => v > mean);

let tier = z >= 3 ? 3 : z >= 2 ? 2 : z >= 1 ? 1 : 0;
if (drift && tier < 2) tier = 2;

console.log(JSON.stringify({ tier, latest, mean: +mean.toFixed(4), sd: +sd.toFixed(4), z: +z.toFixed(2), drift }));
