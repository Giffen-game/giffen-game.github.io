#!/usr/bin/env node
// Everything for one posting day from an already-played Daily: node tools/tiktok-day.js YYYY-MM-DD [--played N]
// Runs the one-prompt post (default pick) and Guess the tier, then prints the checklist.
'use strict';
const { execFileSync } = require('child_process'), path = require('path');
const [DATE, ...rest] = process.argv.slice(2), run = a => execFileSync(process.execPath, a, { cwd: path.resolve(__dirname, '..'), stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim().split('\n').pop();
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE || '')) { console.error('usage: node tools/tiktok-day.js YYYY-MM-DD [--played N]'); process.exit(2); }
try {
  const a = run(['tools/tiktok-prompt.js', DATE, ...rest]);
  const c = run(['tools/tiktok-guess.js', DATE]);
  console.log([a, c].join('\n') + '\nPost: one-prompt at ~4pm, Guess the tier ~7pm. Wrong answers only Mon/Wed/Fri (tools/tiktok-wrong.js). Pin pinned.txt as the first comment. Reply to comments with tools/tiktok-reply.js.');
} catch (e) { process.exit(1); }
