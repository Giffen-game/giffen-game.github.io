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
- `gym/`: the 3D gym in the Print look. `grip.mjs` is how each hand takes each kind of hold and how a foot stands or smears, `sim.mjs` is how the climber moves (no drawing in either), `figure.js` builds a person from `LOOK`, `scene.js` is the wall, room, camera and printing. `tools/build-gym.cjs` packs it with three.js into `gym.js`, which the game loads after the page has appeared. Never edit `gym.js`.
- The gym is one canvas behind the page. Each screen that shows it leaves a `#gap`, and `place()` in `game.js` points the camera there. The flat drawings in `art.js` are the backup (no 3D, a slow phone, or "Simple pictures" in Settings), so every screen must work both ways.
- `preview/`: git-ignored single-file previews.

## After a change

1. `node tools/build-gym.cjs` if `gym/` changed; `node tools/build.cjs` if the bank changed; `node tools/build-worker.cjs` if `engine.js` or `worker/` changed; always `node tools/build-pages.cjs` (pages, icons, previews).
2. `node tests/engine.test.cjs`, `node --no-warnings tests/worker.test.mjs`, `node tests/game.test.cjs` (flat drawings) and `node tests/gym.test.cjs` (3D gym) (both need the previews built).
3. For a release: the same new version in `VERSION` (`game.js`) and `CACHE` (`sw.js`), and a `CHANGELOG.md` entry.

## Rules that must hold

- A served Daily never changes, and saved results stand on their own (name, tier and points are stored), so bank edits are safe any day. Don't delete a prompt the schedule has used.
- Saves are only ever extended (`blank()` in `game.js` fills in new parts). Never reset them.
- A check that couldn't happen (limit reached, no connection) is never shown as a wrong answer.
- AI verdicts are kept by prompt and answer, not by list, so changing answers doesn't wipe them. Changing a prompt's wording does.
- Animation stops with reduced motion, in hidden tabs and while a move's clock is running.
- The climber's head never turns further than a real neck can, about 70 degrees from the chest. Noah asked for this.
- The climber moves like a real one. Noah asked for this. A move goes: sag, push with the legs, high foot, hips in, reach, catch, settle, then the other foot. Each hold has its own grip. A hand or foot that's on something never slides off it or floats: the body gives way instead. Feet stand on real holds where there's one in reach, and smear on bare wall where there isn't. `tests/gym.test.cjs` measures all of this, so a new hold shape or pose has to pass it.
- The locker is one screen with no scrolling: the climber in the middle, arrows level with each part. Noah asked for this too.
- No answer rewards being thin or losing weight. Many players are under 18.
- Kit and trophies come from playing only. Nothing is for sale.
- Launch day: `node tools/build.cjs --start YYYY-MM-DD` sets Daily #1. Never use `--start` after launch.
