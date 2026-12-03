# Giffen regression suite

    node tests/regression.js

Uses the preinstalled Playwright and Chromium; no npm install needed. It loads the **real** `index.html` (and, for the history checks, real earlier git commits) in headless Chromium. It adds one export line, `window.__G = {...getters...}`, just before the script block's closing `}`, so the tests can call the game's own functions. No game logic is copied.

- `cases.js`: the brief's regression cases, plus the concept pairs that must stay distinct.
- `harness.js`: loader (fake clock, time zone, seeded localStorage, any git revision).
- `regression.js`: covers answer recognition (brief cases, a full-bank self-match sweep, a distinct-concept sweep, historical revisions), scoring and event ceilings, daily selection, London rollover and DST, the in-app rollover, the streak across midnight, a full Daily driven through the UI (refresh-resume, timeout draft, late edit, list rejection), share text, archive, save migration (from the oldest commit via `scarcity-v1` and from V4.1), repairSave, recovery, and day-by-day reproduction of every deployed commit's daily set.
- Output: a summary on stdout plus `tests/last-run.json`. Exits 1 if anything fails.

The history checks need full git history (`git fetch --depth=200 origin main`).
