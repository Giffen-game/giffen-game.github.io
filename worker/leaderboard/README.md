# Daily leaderboard

Run Wrangler from this directory. Its local build packages the schedule and scoring rules from the current game, with the committed answer bank. When changing daily rules, regenerate rules.mjs with `node ../../tools/build-leaderboard-rules.cjs` and keep bank.json in sync.

For local testing, start `wrangler dev --local --port 18787` with fresh local storage. From the repository root run `node tests/leaderboard.mjs`, then `node tests/leaderboard-browser.cjs`. The browser test uses those four seeded local entries. Run `node tests/leaderboard-checker.mjs` for the checker's cache-only confirmation route and `node tests/regression.js` for the game.

For an approved release, update the existing checker with worker/ai-checker.js, preserving its current bindings and secrets. Deploy the leaderboard Worker using wrangler.jsonc in the same account. Confirm the service binding, public endpoint and CORS origin match leaderboard.js and the Pages origin before releasing the frontend. The leaderboard does not call the model.

Each London date has its own SQLite Durable Object. Players may disable verification before starting. Enrolled browsers send salted hashes of settled results; comparing or posting sends the seven canonical outcomes. The service checks the ordered commitments and recalculates the event-adjusted score. Previously completed, unenrolled rounds cannot be claimed retroactively. These checks support a casual, device-based board; a browser key does not establish a unique human identity.

Only posted scores enter the ranking. Ties share rank, with the earliest entry filling the final visible slot. Joining is idempotent per day and browser key. An alarm deletes that day's storage after the board closes. For nickname moderation, an operator with authorized access to the day's Durable Object can remove the offending entry from the entries table by id.
