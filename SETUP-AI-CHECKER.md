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
19. **Daily cap** (optional). The Worker stops calling the AI after 220 checks a day unless you add a **Text** variable `DAILY_CAP` with another number (see “Daily cap (V5.42)” below). It resets at midnight, London time. Practice and Margin Call stop at 70% of it. Lower is cheaper.
20. **Spend**: check **platform.claude.com → Usage** now and then. The $2 spend limit is the hard stop.
21. **Reviewing accepted answers.** Ask Claude to "fetch the checker log". Claude will ask you to run one command yourself, so your admin key never appears in the chat:

    ```bash
    curl -H "Authorization: Bearer YOUR_ADMIN_KEY" https://giffen-checker.YOURNAME.workers.dev/log
    ```

    Paste the result (it contains no keys) back to Claude, and Claude proposes which answers to add to the official list, for your OK.

## If something goes wrong

- **The game says “Answer checker unavailable” for unlisted answers.** Listed answers still work, and failed checks preserve the player’s allowance. Check that `KILL` isn't set, that you haven't hit the daily cap, and that your Anthropic credit hasn't run out.
- **You think a key has leaked.** Delete it in platform.claude.com (API keys) and create a new one. Then in Cloudflare, edit the `ANTHROPIC_API_KEY` secret and deploy.
- **Free-plan limits.** Cloudflare's free plan allows 100,000 requests and 1,000 storage writes a day. From V5.42 the checker uses 1 write per AI call, for the saved verdict (2 if the D1 database is down). If the write limit is ever hit, the checker steps aside until midnight UTC and the game works exactly as today.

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

The page now has five tabs (V5.36 adds a sixth, Google; see "Google search (V5.37)" below): Overview, Players, Prompts, Answers and Leaderboard, with a period picker (7, 30 or 90 days). To fill them, after you say "merge":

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

## Daily cap (V5.42)

The day's AI checks are now counted in the D1 database `giffen_stats` (binding `DB`), not in KV. Each check makes one KV write instead of two, so the cap can go higher on the free plan. There is nothing to run in D1: the table already exists.

1. After the merge, redeploy `worker/ai-checker.js` to `giffen-checker` (same bindings, variables and secrets as now). It carries on from the checks already used that day.
2. Leave `DAILY_CAP` at 480 for the rest of that day, because the old version has already used two KV writes for each earlier check.
3. The next day, set `DAILY_CAP` to **900**. That leaves about 100 of the 1,000 daily KV writes spare. Don't go above 950.

The $2 monthly Anthropic spend limit still applies: if it is reached, the checker stops until the next month. 900 checks every day costs about $1.40 a month at the typical price, but more if many checks miss the AI's own cache, so look at **platform.claude.com → Usage** in the first week.

`DAILY_CAP` lives only in the dashboard. The checker has no `wrangler` config, so nothing in the repository overwrites it.

## Google search (V5.37)

The stats page has a **Google** tab: what people searched on Google before they found Giffen, how often Giffen was shown in the results, how often it was clicked, and its average position. The numbers come from Google Search Console.

V5.36 used a Google "service account", but Search Console wouldn't accept it as a user ("email not found"). From V5.37 the checker Worker reads Search Console **as you**: you sign in to Google once, allow read-only access to Search Console, and save the result (a "refresh token") in Cloudflare. Nobody needs adding to Search Console. About 20 minutes, all in your own accounts.

**Never paste the client secret or the refresh token into a chat, an email or the repository.** They only go into Google's own pages and Cloudflare.

Use the Google account that **owns** `https://giffen-game.github.io/` in Search Console for every step.

1. **console.cloud.google.com**, project `giffen-stats` (the one you made for V5.36). Check that **Google Search Console API** is still enabled (search for it; it should say "API enabled").
2. Menu → **Google Auth Platform** (on some screens: **APIs & Services → OAuth consent screen**). If asked, click **Get started**:
   - **App name:** `Giffen stats`. **User support email** and **contact email:** your own.
   - **Audience:** **External**.
   - Finish and **Create**.

   Then open **Audience** and click **Publish app → Confirm**, so it says **In production**. (While an app is in "Testing", Google cancels its sign-ins after 7 days and the tab stops working.) You don't need to send it for verification; it's only for you.
3. **Clients → Create client**:
   - **Application type:** **Web application**. **Name:** `giffen-stats-worker`.
   - **Authorized redirect URIs → Add URI:** `https://developers.google.com/oauthplayground`
   - **Create**. A box shows the **Client ID** and **Client secret**. Leave it open, or download the JSON, for the next steps.
4. Open **developers.google.com/oauthplayground** (Google's own tool for this). Click the **gear icon** (top right):
   - Tick **Use your own OAuth credentials** and paste the **Client ID** and **Client secret** from step 3.
   - Leave **Access type** on **Offline**. Close the settings box.
5. On the left, in the box under the list (**Input your own scopes**), type exactly:
   `https://www.googleapis.com/auth/webmasters.readonly`

   Click **Authorize APIs**. Sign in with the Google account that owns the Search Console property.
6. Google says **"Google hasn't verified this app"**. That's expected: it's your own app. Click **Advanced → Go to Giffen stats (unsafe)**, then **Continue** to allow "View Search Console data for your verified sites".
7. Back in the playground, click **Exchange authorization code for tokens**. Copy the **Refresh token** (it usually starts with `1//`). Ignore the access token; it expires within the hour.
8. Cloudflare → Workers & Pages → `giffen-checker` → **Settings → Variables and Secrets**. Add three, each with **Type: Secret**:
   - `GSC_CLIENT_ID`: the Client ID from step 3.
   - `GSC_CLIENT_SECRET`: the Client secret from step 3.
   - `GSC_REFRESH_TOKEN`: the refresh token from step 7.

   Also **delete the old `GSC_KEY`** secret; it isn't used any more. Click **Deploy**.
9. Tidy up the V5.36 service account: in Google Cloud → **IAM & Admin → Service accounts**, delete `giffen-stats@giffen-stats.iam.gserviceaccount.com`. Delete the downloaded `.json` key file from V5.36, and the client JSON from step 3 if you downloaded it.
10. After you say "merge", redeploy `worker/ai-checker.js` to `giffen-checker` (same bindings and secrets as now, plus the three new ones).

Open the stats page's Google tab. Until the steps are done, it says "Not set up yet". If it shows a message from Google:
- **"Google refused the saved sign-in … invalid_grant"**: the refresh token has expired or was revoked. Redo steps 4 to 7 and replace `GSC_REFRESH_TOKEN`. If this happens again after about a week, the app is still in Testing: redo step 2's **Publish app**. Google also cancels a refresh token that hasn't been used for 6 months, or when you remove the app's access at **myaccount.google.com → Security → Third-party connections**.
- **"invalid_client"**: `GSC_CLIENT_ID` or `GSC_CLIENT_SECRET` doesn't match step 3. Paste them again.
- **"does not have sufficient permission"**: the token was made with a Google account that doesn't own the property. Redo steps 5 to 7 signed in as the owner.
- **"has not been used in project … or it is disabled"**: step 1. Enable the API and wait a few minutes.

To stop it at any time, delete `GSC_REFRESH_TOKEN` in Cloudflare, or remove "Giffen stats" at **myaccount.google.com → Security → Third-party connections**. It can only read Search Console; it can't change anything in your Google account.

Google's numbers are 2 to 3 days behind and use US Pacific days. Searches made by only a few people are left out by Google, so the list of searches adds up to less than the totals. A new site often shows small numbers for its first weeks.
