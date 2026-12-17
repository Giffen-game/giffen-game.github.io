# Setting up the Giffen AI answer checker

The checker is **built but switched off**. The live game does not use it until two things happen: you set it up (the steps below, about 30 minutes), and you tell Claude to switch it on.

You enter every key yourself, in the Anthropic and Cloudflare websites. **Never paste a key into a chat, an email or the repository.**

You will need:
- an email address,
- a bank card for Anthropic (prepaid credit; nothing is charged beyond what you load),
- a password manager, or somewhere safe to keep two long random keys.

Menu names on these sites change from time to time. If a button has a slightly different name, look for the closest match.

---

## Part A: Anthropic (the AI)

1. Go to **https://platform.claude.com** and click **Sign up**. This is the developer site; it is a separate account from claude.ai. Confirm your email.
2. When asked, create an **organisation**. Any name will do, e.g. "Giffen".
3. In the left menu, open **Settings → Billing**. Click **Buy credits** (or **Add funds**) and buy the smallest amount offered, e.g. $5. Leave **auto-reload OFF**, so you can never be charged more than you loaded.
4. Still in **Settings**, open **Limits**. Find **Spend limit** (monthly) and set it to **$2** (the Console only takes whole dollars). Save.
   - The game has its own daily cap as well (Part D), so normal use costs far less: typically under 50p a month.
5. Open **Settings → API keys** and click **Create key**.
   - Name it `giffen-checker`.
   - Copy the key, which starts with `sk-ant-`. **Keep this browser tab open**: you paste the key in step 14 and can't view it again afterwards. If you lose it, delete it and create a new one.

## Part B: Cloudflare (the small server that holds the key)

6. Go to **https://dash.cloudflare.com/sign-up**, create a free account and confirm your email. You don't need a domain, and you don't need to choose a paid plan.
7. In the left menu, click **Storage & databases → KV** (it may be under **Workers & Pages → KV**). Click **Create** (or **Create namespace**), type `giffen-verdicts` and click **Add** (or **Create**).
8. In the left menu, click **Workers & Pages**, then **Create** (or **Create application**), then **Create Worker** (or **Start with Hello World!**).
9. Name it `giffen-checker` and click **Deploy**.
   - Your Worker now has an address like `https://giffen-checker.YOURNAME.workers.dev`. Note it down; this address is not secret.
10. Click **Edit code**. In the editor, select all the code in the file on the left (`worker.js`) and delete it.
11. Open this file in the repository: https://github.com/Giffen-game/giffen-game.github.io/blob/claude/ai-checker/worker/ai-checker.js
    - Click the **Copy raw file** button (two overlapping squares), paste into the Cloudflare editor, then click **Deploy** (top right).
12. Go back to the Worker's page by clicking its name at the top, then open **Settings → Bindings** (on older layouts: **Settings → Variables → KV Namespace Bindings**). Click **Add binding**, choose **KV namespace**, and fill in:
    - **Variable name:** `VERDICTS` (capitals, exactly).
    - **KV namespace:** `giffen-verdicts`.

    Click **Add binding** (or **Deploy**).
13. Open **Settings → Variables and Secrets** and click **Add**.
14. Add the Anthropic key from step 5:
    - **Type:** **Secret**.
    - **Variable name:** `ANTHROPIC_API_KEY`.
    - **Value:** paste the `sk-ant-…` key.

    Click **Deploy**.
15. Click **Add** again to create your admin key, used for reading the log of accepted answers. In your password manager, generate a random password of at least 24 characters and save it as "Giffen admin key". Then add:
    - **Type:** **Secret**.
    - **Variable name:** `ADMIN_KEY`.
    - **Value:** that password.

    Click **Deploy**.
16. Check the Worker is running: open `https://giffen-checker.YOURNAME.workers.dev/check` in your browser.
    - You should see `{"error":"forbidden"}`. That is correct: it only answers the Giffen site.

## Part C: Switching it on (Claude does this when you say so)

17. Tell Claude: "Switch the AI checker on. My Worker address is https://giffen-checker.YOURNAME.workers.dev". Only give the address, never a key.
    - Claude puts the address in `index.html` (`AI_URL`) together with `bank.json`, the answer list the Worker trusts, and runs the tests. Nothing goes live until you say "merge".
    - Optional gentle start: ask Claude to switch it on for Practice only first (`AI_MODES`), and add the Daily later.

## Part D: Day-to-day controls

18. **Emergency off switch** (takes effect within a minute; nothing else changes). In Cloudflare, open the Worker, then **Settings → Variables and Secrets → Add**:
    - **Type:** **Text**.
    - **Name:** `KILL`.
    - **Value:** `1`.

    Click **Deploy**. The game goes straight back to exactly how it behaves today. To switch the checker back on, delete `KILL` and deploy.
19. **Daily cap** (optional). The Worker stops calling the AI after 220 checks a day, which keeps even the worst case under the $2 monthly API limit. To change it, add a **Text** variable `DAILY_CAP` with a number. Lower is cheaper.
20. **Spend**: check **platform.claude.com → Usage** now and then. The $2 spend limit is the hard stop.
21. **Reviewing accepted answers.** Ask Claude to "fetch the checker log". Claude will ask you to run one command yourself, so your admin key never appears in the chat:

    ```bash
    curl -H "Authorization: Bearer YOUR_ADMIN_KEY" https://giffen-checker.YOURNAME.workers.dev/log
    ```

    Paste the result (it contains no keys) back to Claude, and Claude proposes which answers to add to the official list, for your OK.

## If something goes wrong

- **The game says “Answer checker unavailable” for unlisted answers.** Listed answers still work, and failed checks preserve the player’s allowance. Check that `KILL` isn't set, that you haven't hit the daily cap, and that your Anthropic credit hasn't run out.
- **You think a key has leaked.** Delete it in platform.claude.com (API keys) and create a new one. Then in Cloudflare, edit the `ANTHROPIC_API_KEY` secret and deploy.
- **Free-plan limits.** Cloudflare's free plan allows 100,000 requests and 1,000 storage writes a day. The checker uses at most 2 writes per AI call (220 calls = 440 writes). If the write limit is ever hit, the checker steps aside until midnight UTC and the game works exactly as today.

## Daily completion counts (V5.1)

1. Workers & Pages → Analytics Engine → create a dataset named `giffen_dailies` (or let the binding create it).
2. Worker `giffen-checker` → Settings → Bindings → Add → Analytics Engine: variable name `STATS`, dataset `giffen_dailies`.
3. Settings → Variables and secrets: add a plain variable `CF_ACCOUNT_ID` = your account ID (shown on the Workers overview page).
4. My Profile → API Tokens → Create token → custom: permission Account → Account Analytics → Read, for this account only. Add it to the Worker as a **secret** named `CF_API_TOKEN` (never paste it in chat).
5. Redeploy `worker/ai-checker.js` from the branch, then merge.

Read the counts: `curl -H "Authorization: Bearer YOUR_ADMIN_KEY" https://giffen-checker.giffen-game.workers.dev/stats`. Analytics Engine keeps 3 months; counts are best effort (anyone can send a date, rate-limited per IP), and new data can take a minute to appear.

## Stats page (V5.2)

Open https://giffen-game.github.io/stats.html and enter your ADMIN_KEY. It stays in that tab only. Visitor numbers use the same CF_API_TOKEN (Account Analytics: Read). If the page says Cloudflare refused the visitor query, edit that token so it has Account → Account Analytics → Read for the account that owns the Web Analytics site giffen-game.github.io. Five wrong keys lock the page out for 15 minutes.

## Stats page tabs (V5.17)

The page now has five tabs: Overview, Players, Prompts, Answers and Leaderboard, with a period picker (7, 30 or 90 days). To fill them, after you say "merge":

1. Redeploy `worker/ai-checker.js` to `giffen-checker` (same bindings and secrets as now). This adds the richer counts, the visitor sources and lets the page read the new-answer log.
2. Redeploy the leaderboard from `worker/leaderboard` with `npx wrangler deploy`. Its `wrangler.jsonc` now adds an Analytics Engine binding `STATS` to the same dataset `giffen_dailies`, so past boards are counted.

Nothing new is stored about players: the game sends the date, score, the seven tiers and a streak length, with no id and no answers. Most new numbers start from the day V5.17 goes live.

## Exact stats counts (V5.34)

Analytics Engine keeps a sample, so small numbers on the stats page were off. V5.34 adds exact counts in a small D1 database. After you say "merge":

1. Workers & Pages → D1 → Create database, name it `giffen_stats` (free plan is plenty: about 9 writes per finished Daily).
2. Worker `giffen-checker` → Settings → Bindings → Add → D1 database: variable name `DB`, database `giffen_stats`. Keep the existing `STATS` and `VERDICTS` bindings.
3. Redeploy `worker/ai-checker.js` to `giffen-checker` (same bindings and secrets as now). The tables are created by the Worker itself.
4. Redeploy the leaderboard from `worker/leaderboard` with `npx wrangler deploy`, so board entries are counted exactly too.

Exact counts start the day after the binding is added; the stats page says from which day. Earlier days stay as Cloudflare's sample. Nothing new is stored about players.

On the stats page, "Don’t count this device" stops that browser's plays and visits being counted (use it on each phone or computer you play on).
