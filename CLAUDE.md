# Giffen: instructions for Claude

Read this first in every session. It covers any kind of job on Giffen: design, game features, code fixes, the answer bank, and marketing on TikTok and Instagram.

## The project and the owner

- **Giffen** (https://giffen-game.github.io/) is a free daily economics game: seven open-ended prompts, 25 seconds each, and the less obvious your right answer, the more it scores. The tagline is "Name the answer nobody else thinks of." It has a pixel-art City of London look and a trading-floor theme (prices, trades, closing price).
- **Players:** mostly UK A-level Economics students, many arriving from TikTok on their phones. They're often under 18.
- **The owner, Noah,** is a UK A-level Economics student. **He can't code.** You build, test and check everything yourself. Explain things in plain English with no jargon, short and clear, and tell him honestly what you didn't test.
- **Background:** `docs/BRIEF.md` describes the game in depth: gameplay, scoring, the Daily schedule, events and the AI checker. `CHANGELOG.md` lists every release, newest first. Where these and the code disagree, the code wins.

## How every job runs

Steps 1 and 3 to 7 are for jobs that change the repository. For anything else (a question, a caption, a script, ideas), just give Noah the answer or the draft: no tests, screenshots or preview. Step 2 always applies. For a change players can't see (these instructions, `docs/`), skip the screenshots and preview, and run only the tests that cover what changed.

Finish the whole job before replying. If a small detail is unclear, choose the sensible option, carry on, and say what you chose at the end. Stop and ask first only for a big or unclear idea (step 8), a protected area, or anything risky or hard to undo.

1. **Start from the latest main.** Another session may have pushed since the last one. Work on a new branch, or the branch your session names.
2. **Never merge to main, deploy, or post anything until Noah replies "merge".** This also applies to Cloudflare Workers, the leaderboard and any social-media account.
3. Build the change. Mobile first (390 px), then desktop (1280 px).
4. Run the full test list below and fix anything that fails.
5. **Look at your own screenshots** at 390 px and 1280 px for every screen you changed, and fix anything that looks off before showing him.
6. **Send Noah:**
   - a fresh local preview file (`node tools/build-preview.cjs` writes `preview/giffen-preview.html`, a single self-contained file that opens straight from a download; send it as a file);
   - screenshots;
   - a short, plain list of what changed;
   - anything you skipped or couldn't test.

   Then wait.
7. **When he says "merge":**
   - Fetch main. If main has new commits, merge them into the branch first; never force-push main.
   - Fast-forward main (`git push origin HEAD:main`).
   - Check that the live site serves the new version: curl `https://giffen-game.github.io/sw.js` for the new cache name and the page for the new `GAME_VERSION`. GitHub Pages takes a few minutes.
8. **For a big or unclear idea,** brainstorm options, or make mock-ups on the real page, and let him choose before you build.

## Protected areas: change only when Noah explicitly asks for that exact change

- Gameplay rules, scoring and tiers, answer matching, saves, the Daily schedule and events, and the answer bank.
- **The Daily schedule for any date that has already been served or scheduled must never change.** The history checks in `tests/regression.js` replay every deployed version day by day.
- **Players' saved progress must always survive an update.** Saves migrate; they're never reset.
- **Don't change the city skyline art.**
- A "design only" job means none of the above changes.

## Release checklist (every release)

- `GAME_VERSION` in `index.html`.
- The `?v=` versions on `styles.css`, `leaderboard.js` and `question-bank.js` in `index.html`.
- `sw.js`: a new `CACHE` name (`giffen-static-vX-Y-YYYYMMDD`), with every new file added to `ASSETS`.
- `node tools/build-bank.js`: updates `bank.json`, including its version field.
- `node tools/build-leaderboard-rules.cjs`: updates `worker/leaderboard/rules.mjs`. The game version is in it too.
- A `CHANGELOG.md` entry at the top, in the same style as the others.
- Keep `docs/BRIEF.md` in step when gameplay or the bank changes.

## Answer-bank updates: one batch a week

- **Answer-bank changes go out in one batch a week,** not in dribs and drabs. Changing a prompt's answers changes its hash, which wipes every saved AI verdict for that prompt, so players' answers have to be checked (and counted against `DAILY_CAP`) again. If Noah asks for a bank change mid-week, tell him this and offer to hold it for the batch. A wrong score or wrong economics that can't wait is the exception.
- **Each batch also adds the rewordings the AI accepted that match an answer already listed** (the "match" verdicts in the checker's `/log`), as wordings of that answer at its existing tier. The game then recognises them itself and no AI check is spent. The stats page lists only "new" answers, so the matches have to be fetched from `/log` (SETUP-AI-CHECKER.md, step 21).
- Rule on each one first: a wrong "match" is ruled out, not added. Noah still approves every batch.

## Tests (run them all for every change to the game, its Workers or its public pages)

- `node tests/regression.js`: the full game suite, about 90 s. **Expected: only the 2 known frozen-schedule items open** (`tests/known-failures.json`), 0 FAIL. History checks need full git history (`git fetch --depth=200 origin main`).
- `node tests/worker.test.mjs`: AI answer checker Worker, mocked.
- `node tests/leaderboard-unit.mjs`, `node tests/first-player.cjs`, `node tests/score-invite.cjs`, `node tests/classroom-page.cjs`, `node tests/leaderboard-checker.mjs`.
- **Wrangler leaderboard tests.** Start a local server from `worker/leaderboard` with fresh storage, for example:

  ```
  WRANGLER_SEND_METRICS=false npx wrangler dev --local --port 18787 --ip 127.0.0.1 --persist-to <empty temp dir>
  ```

  Run it in the background, wait for "Ready on", then from the repo root:

  ```
  GIFFEN_BOARD_PORT=18787 node tests/leaderboard.mjs
  GIFFEN_BOARD_PORT=18787 node tests/leaderboard-browser.cjs
  ```

  Stop the server afterwards. Blocked Wrangler telemetry hosts are harmless.
- When you add a feature, add a regression check for it, in the group it belongs to.
- If a check's expectation legitimately changes because Noah asked for the change, update the check and say so. Never weaken a check to get green.
- `tests/harness.js` exposes game internals as `window.__G` through its `NAMES` list; add a name there if a test needs it.

## Where things are

- `index.html`: the whole game in one classic script block. Landmarks:
  - `TIERS` and `TOPICS` near the top;
  - `dailyIds` and the epochs (the schedule);
  - `EVENTS`, `CAREER`;
  - `reveal()` (the result screen) and `lift()` (the answer-lift animation);
  - the `V5.14 street and vault` block (`FX`, the ambient animation and the easter eggs);
  - `AI_URL` (the answer checker).
- `styles.css`: older rules first, then version-labelled blocks appended at the end (`/* V5.15 ... */`). Add new rules at the end in a labelled block.
- `question-bank.js` (the prompts and answers) → `bank.json` via `tools/build-bank.js`.
- `art/*.png` are generated by `python3 tools/draw-world.py`. Edit the script, never the PNGs by hand.
- `fonts/`: Pixelify Sans, used for the prompts (OFL licence in `fonts/OFL.txt`).
- `worker/ai-checker.js` is the AI answer checker; `worker/leaderboard/` is the Daily leaderboard (see its README). Both are Cloudflare Workers that Noah deploys from his own dashboard. `SETUP-AI-CHECKER.md` has his step-by-step guide. **Never ask for, handle or commit API keys or secrets.**
- `stats.html`: the owner's tools page for the leaderboard.
- `preview/` is git-ignored. Previews never go live.

## Design rules

- Pixel art throughout:
  - `image-rendering: pixelated`, with small images scaled up;
  - `--s` is one art pixel (3 px on phones, 4 px from 900 px wide);
  - `--f` is one frame pixel;
  - panels use the brass `art/frame.png` border-image.
- Fonts:
  - `--px` (Bourse, capitals only) for headings and buttons;
  - Pixelify Sans for the prompt;
  - `--tx` (monospace) for body text.
- Tier colours come from `TIERS[k].hex`; reuse them, don't copy them.
- **Accessibility is not optional:**
  - text contrast of at least 4.5:1, measured against the actual background;
  - everything reachable by keyboard;
  - plain `aria-label`s;
  - screen-reader announcements for visual-only changes;
  - visible focus.
- **Motion:**
  - every animation stops with reduced motion: the system setting, or the in-game Settings option, which sets `body.v4-reduced`, and `RM` in JS;
  - it also stops during a round (`body[data-screen=play]`) and in hidden tabs;
  - keep animation slow, small and light on phones.
- **Easter eggs** live on the home screen's street and in the vault:
  - they're clickable buttons with labels that don't spoil the joke;
  - they never shift layout or cover buttons or text;
  - nothing runs during a round;
  - any economics fact or quote must be accurate and correctly attributed (person and year).
- Background art is busy. Keep text-heavy panels on solid backs; only calm areas like the embankment wall can go without a box.

## Marketing (TikTok, Instagram and others)

- **Draft only. Never post, log in or message anyone on Noah's behalf.** Give him ready-to-use captions, scripts, shot lists or images, and he posts them himself.
- **Audience:** UK sixth-formers (16 to 18) on phones. Use UK English and a friendly, witty tone that fits the game's trading-floor humour. Don't use pressure tactics, fake urgency, or anything aimed at getting money from young people. Follow the ASA/CAP rules on clear, non-misleading claims.
- **Facts must be true:**
  - Giffen is free, with no sign-up.
  - It's fan-made and **not affiliated with any exam board**.
  - Tiers are hand-curated estimates of how rare an answer is, **not** live player data. Never claim "only 3% of players said…".
  - Economics content must be correct.
  - Quotes must be real and attributed.
- **Good hooks come from the game itself:**
  - the daily seven prompts and events (Flash trading etc.);
  - surprising 100-point answers;
  - the tier names (Free / Normal / Luxury / Veblen / Giffen good);
  - streaks and the leaderboard podium;
  - "Your Giffen Wrapped";
  - the easter eggs.

  Don't post today's prompts or answers before the Daily closes; that spoils it.
- The link is `https://giffen-game.github.io/`. `og.png` is the link-preview image.
- Never impersonate a real person, brand or exam board, and don't use others' logos or copyrighted clips.
- **Keep TikToks uncluttered** (videos and slideshows). A full game screen is too much for someone scrolling past:
  - show one thing at a time: the prompt, then the answer, then the score;
  - zoom in on that part of the game instead of showing the whole screen, and save the full skyline for a quick shot or the last slide;
  - one short line of big, plain text on a calm background;
  - keep the pixel-art look, but don't fill the frame with it;
  - keep important text away from the bottom and right edge, where TikTok puts its caption and buttons.
- **Keep TikTok captions short:** one or two short lines plus a few hashtags, especially on slideshows, where a long caption crowds the images. Put the detail on the slides.
- **Before suggesting a trend,** check that it's current rather than relying on memory; trends move fast.

## Writing for Noah

- Lead with the answer or the result.
- Short paragraphs or lists, with no code or jargon unless he asks.
- Say plainly what was tested, what wasn't, and any risk.
- When you need a decision, end with one clear question in its own paragraph.
