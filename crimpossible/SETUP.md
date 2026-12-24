# Putting Crimpossible live: Noah's steps

The game works without steps 2 to 5; they switch on the AI checker, leaderboard and stats. Ask Claude to do anything marked **Claude**. Never paste a key into a chat.

## 1. Give the game its own address

It shouldn't sit inside giffen-game.github.io, because two games on one address share offline storage and could get in each other's way.

1. While signed in to your usual GitHub account, make a free **organisation** (the + menu, then New organization). Its name becomes the web address, so `crimpossible` gives crimpossible.github.io. GitHub allows one free personal account each, so use an organisation, not a second account.
2. In it, make a public repository named exactly `<organisation name>.github.io`, with a README so it isn't empty.
3. Give Claude access to it: install the Claude GitHub App on the organisation from https://github.com/apps/claude/installations/select_target
4. Start a new Claude session with that repository selected (or tell **Claude** its name) and **Claude** moves the files there.
5. In that repository: Settings, then Pages. Under "Branch" choose `main` and `/ (root)`, then Save.
6. After a few minutes the page shows the game's address. Copy it.

## 2. Make the database

1. In the Cloudflare dashboard, open **Storage & databases**, then **D1 SQL database**, then **Create**.
2. Name it `crimpossible` and create it. You don't need to add anything to it.

## 3. Make the Worker

1. Open **Workers & Pages**, then **Create**, then start from the "Hello World" Worker. Name it `crimpossible` and deploy it.
2. Press **Edit code**. Delete everything there, paste in the whole of `worker/worker.js`, and press **Deploy**.
3. Open the Worker's **Settings**, then **Bindings**, then add a **D1 database**. Variable name `DB`, database `crimpossible`.
4. In **Settings**, **Variables and secrets**, add:
   - `SITE` (type Text): the game's address from step 1, ending in `/`
   - `DAILY_CAP` (Text): `600`. This is the most AI checks in a day.
   - `ANTHROPIC_API_KEY` (type **Secret**): a new key from the Anthropic Console, made just for this game
   - `ADMIN_KEY` (type **Secret**): a long password you make up, at least 12 characters. It opens your stats page.
5. Set a monthly spending limit in the Anthropic Console too.

## 4. Check it

Open the Worker's address in your browser. It should say `"ok":1` and show `true` four times. A `false` names the thing that's missing.

## 5. Connect the game

Tell **Claude** the Worker's address (it isn't secret). Claude puts it in `config.js`, sets launch day, and sends you a last preview.

Your stats page is the game's address followed by `stats.html`.

## If something goes wrong

- **Turn the AI off at once:** add a variable `KILL` with the value `1`. The game keeps working from its own list.
- **Checks have stopped:** the day's `DAILY_CAP` is probably used up. Practice stops at 70% so the Daily always has some left. It starts again at midnight, London time.
