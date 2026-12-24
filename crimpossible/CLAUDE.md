# Crimpossible: instructions for Claude

A free daily climbing game, the sister of Giffen. Noah owns it and can't code: the way of working in Giffen's `CLAUDE.md` (branch, tests, screenshots at 390 and 1280 px, preview file, wait for "merge", plain English, never handle keys, draft-only marketing) applies here too.

It's a game, not a lesson: no Class mode, no study material. Look: a bright climbing gym drawn like a printed comic. Noah chose this "Print" style: use it for all new art. That means ink outlines, flat colour, printed dots for shadow, a starburst on each hit, and people with real proportions, drawn faces and textured clothes (folds, seams, stitching), never blobs and never photo-real. No pixel art (that's Giffen and Krillion). Scores are hold types: Jug 10, Pinch 25, Sloper 45, Crimp 70, Mono 100. No daily twists: Noah had them removed, so every Daily scores the same way.

## Files

- `bank/*.txt`: the prompts and answers, by topic. The format is explained at the top of `tools/build.cjs`. **Edit these, never `bank.js` or `bank.json`.**
- `schedule.json`: the exact list of Dailies. Made by `tools/build.cjs`. Commit it. Days up to tomorrow never change.
- `engine.js`: tiers, grades, London dates and the answer matcher. Shared by the game, the tests and the Worker.
- `art.js` (holds, wall, the jointed climber), `glossary.js`, `game.js` (screens, rounds, saves), `styles.css`, `config.js` (the Worker's address).
- `worker/src.mjs` + `worker/names.js` → `worker/worker.js` (the file Noah pastes into Cloudflare). One Worker, one D1 database.
- `stats.html`: Noah's page. `stats.html#demo` shows it with made-up numbers.
- `drafts/`: the 3D Print look and the customisable climber, being agreed with Noah. Not part of the game yet, so remove or build it in before any release. `sh build.sh <folder with three and esbuild installed>` makes the preview.
- `preview/`: git-ignored single-file previews.

## After a change

1. `node tools/build.cjs` if the bank changed; `node tools/build-worker.cjs` if `engine.js` or `worker/` changed; always `node tools/build-pages.cjs` (pages, icons, previews).
2. `node tests/engine.test.cjs`, `node --no-warnings tests/worker.test.mjs`, `node tests/game.test.cjs` (needs the previews built).
3. For a release: the same new version in `VERSION` (`game.js`) and `CACHE` (`sw.js`), and a `CHANGELOG.md` entry.

## Rules that must hold

- A served Daily never changes, and saved results stand on their own (name, tier and points are stored), so bank edits are safe any day. Don't delete a prompt the schedule has used.
- Saves are only ever extended (`blank()` in `game.js` fills in new parts). Never reset them.
- A check that couldn't happen (limit reached, no connection) is never shown as a wrong answer.
- AI verdicts are kept by prompt and answer, not by list, so changing answers doesn't wipe them. Changing a prompt's wording does.
- Animation stops with reduced motion, in hidden tabs and while a move's clock is running.
- No answer rewards being thin or losing weight. Many players are under 18.
- Kit and trophies come from playing only. Nothing is for sale.
- Launch day: `node tools/build.cjs --start YYYY-MM-DD` sets Daily #1. Never use `--start` after launch.
