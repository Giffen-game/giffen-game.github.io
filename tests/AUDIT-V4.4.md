# Giffen V4.4 audit (3 Dec 2026)

**Source:** `index.html` at commit `4a8de0e` (GAME_VERSION 4.4, BANK_REV 5). Nothing in the game has been changed.
**Evidence:** `node tests/regression.js` (189 checks: 169 pass, 20 fail; full output in `tests/last-run.txt`), Playwright play-throughs at 1366×800 and at 390px (iPhone 13 profile, 4× CPU throttle, 1.6 Mbps), axe-core 4 scans, and an offline service-worker check on localhost.

Line numbers refer to `index.html` unless stated otherwise.
**Save risk** means the risk to existing saved scores, streaks and history.
**Effort:** S = under an hour, M = a few hours, L = a day or more.

## Where the brief no longer matches V4.4

These are not bugs; the code is the authority.
- The bank has 443 rows and 387 active prompts, with 56 retired (line 2248). The brief says 442 rows, 436 active and 6 retired. There are 29,371 active answer keys, against the brief's 24,842.
- q230 (market concentration) is now retired. It is still used by past dailies, and its cases pass.
- The "intentional refusal" for interbank loans (brief §15) does not exist in V4.4 or in V4.1. See P1-8.
- Batch `2026-12-05` ("Name an economist", line 1101) becomes eligible from 6 Dec.

---

## P0: bugs to fix first

### P0-1. Correct anti-inflation answers are marked "Right idea, wrong direction" (regression since V4.1)
- **Evidence:** on q133 ("Name a policy to reduce inflation"):
  - "raise interest rates to reduce aggregate demand" returns WAY;
  - "higher interest rates to cut aggregate demand" and "increase interest rates to reduce consumer spending" also return WAY;
  - "raise interest rates to cut spending" returns WAY.
  - All of these were accepted by V4.1 (`fd71677`). The brief lists the first one as a required pass.
  - A WAY verdict also wrongly awards the Contrarian trophy (`guess()`, line 2734).
- **Fix:** in the directional parser (`v4Match`, line 1947, and the V4.3 additions), treat a trailing purpose clause ("to reduce/cut/lower X") as the goal, not as the instrument's direction. Add the four strings above, plus the reverse "cut interest rates to reduce inflation" (which must stay rejected), to `cases.js`.
- **Save risk:** none. No stored score is recomputed. Only future guesses change, restoring V4.1 behaviour. **Effort:** S–M.

### P0-2. Wrong answers score on two macro prompts (also present in V4.1)
- **Evidence:** on q130 ("a sign that an economy is in recession"), typing **"inflation"** is accepted as *Falling inflation* for **70 points**. Meanwhile "rising inflation" and "high inflation" correctly return WAY. On q39 ("a macroeconomic objective of the UK government"), **"deflation"** is accepted as *Low and stable inflation*. These are the "distinct concepts" failures in the suite.
- **Fix:** require a falling-direction word for q130's group, and add "deflation" as a disallowed modifier for q39 via `qaGuard` or a question-specific rule. Add both as regression cases.
- **Save risk:** none if applied going forward. Don't rescore old results. **Effort:** S.

### P0-3. Every deploy reshuffles all future Dailies, so stale tabs and installed apps get a different puzzle
- **Evidence:** the history test loads every deployed commit.
  - The set for each already-played day (1–3 Dec) is reproduced correctly by every version that served it: 20/20 pass.
  - But every version produces a different set from V4.4 on **all 28 days from 4 to 31 Dec**. V4.3 was live from 17:27 to 17:43 today.
  - Cause: `dailyIds` (line 2256) walks seeded cycles over the whole topic pool (`cycle`, line 2254). Any change to `RETIRED` or to a batch re-seeds every future day.
  - The service worker is network-first, so a fresh page load is fine. But a tab, or an installed app kept in memory, runs the old code past midnight: `rollDay` (line 2561) has no reload. That player gets a different Daily #4, saved to their ledger, and their share grid won't match everyone else's.
  - Today shipped four versions, so anyone with a tab still open from earlier today is affected tonight. Nothing can fix those already-open tabs; the fix protects future deploys.
- **Fix:**
  - (a) On London rollover, and on `visibilitychange` after more than 1 hour, fetch `/index.html` with `cache:'no-store'`. Compare its `GAME_VERSION`, and if it is newer, reload while on the home screen. Never reload mid-prompt.
  - (b) Introduce dated "selection epochs": a prompt addition or retirement only changes the pool from an epoch date at least 2 days after the deploy, so dates already served by the live code are never re-seeded.
  - Keep the history test as the guard.
- **Save risk:** none. Past days are already pinned and tested. **Effort:** M.

### P0-4. Finishing a Daily just after midnight wipes the streak, and the share says "Streak: 0"
- **Evidence:** in the suite, a game started at 23:59:00 with about 12 s per prompt gives `completed:'2026-12-04'`. `streaks()` (line 2912) only counts a day when `completed===k`, so the result is `{current:0, days:[]}`. The share text then reads "Streak: 0".
  - The brief says the completion date exists to *protect* streaks. It only does that when the last prompt settles before midnight; settled before midnight passes.
  - A day's record can only be created on that day (`start` calls `rollDay`), so finishing late is not an exploit.
- **Fix:** count day *k* when `completed ≤ shiftKey(k,1)`, or use the record's start time.
- **Save risk:** recomputing can only *raise* a past streak, never lower it, and may unlock Compound interest or Long position. Scores are unaffected. **Effort:** S.

## P1: high-value improvements

### P1-5. The share text names one of today's prompts (spoiler)
- **Evidence:** `challenge()` (line 2860) adds, for example, "I named a Free good on 'a factor that shifts long-run aggregate supply'". The suite fails "no prompt text from today's set". Brief §11 says the share is spoiler-free and doesn't list this line. It would be posted to r/dailygames before others have played.
- **Fix:** use the topic instead ("…a Giffen good in Macro and policy"), or keep only "Can you beat N?". Your call.
- **Save risk:** none. **Effort:** S.

### P1-6. Rarity inversions: obscure answers pay 10
- **Evidence:** 87 tier-1 groups have names of four or more words. Examples:
  - q12 *Public seismic early-warning data*, *National tsunami-alert service*
  - q26 *UK online search advertising*
  - q63 *Sunflower oil and sunflower meal*
  - q46 *High import content of exports*
  - q8 *Network externalities not fully internalised*
  - q18 *Wood smoke from domestic solid-fuel burning*

  These look like expansion rows placed at tier 1, and they break the core "rare pays more" promise. The full list comes from `inv.js`, which I can add to the suite.
- **Fix:** re-tier in a **new bank revision 6** with a future effective date (`bankVersionFor`, line 2167). Revision 5 data and past dailies stay untouched.
- **Save risk:** none if revisioned. Rescoring revision 5 in place would alter history, so don't. **Effort:** M.

### P1-7. Valid answers rejected (gaps that already existed in V4.1)
- **Evidence:**
  - Demerit goods: "regular sugary cola", "sugary cola", "full sugar cola" and "fizzy drinks" are rejected, but "coca cola" is accepted.
  - Free goods: the transpositions "fresh iar" and "fresh ari" are rejected, as is "sunlite".
  - Complements: "microscope and slides" (the brief's own example) is rejected.
  - Anti-inflation: "raise rates to reduce demand" is rejected.
- **Fix:** add these as aliases or groups at the matching tier. Add transposition-aware (Damerau) edits to `qaTypo` (line 1519), but only for words of at least 4 letters. Re-run the self-match and distinct-concept sweeps to catch false positives.
- **Save risk:** none going forward. Ideally add them under revision 6 if you want past days frozen exactly. **Effort:** M.

### P1-8. Concepts the brief says must stay distinct are merged
- **Evidence:**
  - Tax avoidance and tax evasion share one group on q13, q137, q190 and q422.
  - On q2, "geographical immobility" counts as *Inflexibility*, whose key is "occupational immobility".
  - On q160, "interbank borrowing" (a liability) counts as *Interbank loans* (an asset). The tier is the same, but the wrong name is shown and saved.
  - 60 further cases where both terms of a pair fall into one deliberately generic group are listed under "For human review" in `last-run.txt`. Those need your economic judgement.
- **Fix:** split the groups in revision 6, keeping the old slots mapped (`legacy`/`slots`) so saved results still render.
- **Save risk:** none with slot mapping. **Effort:** M.

### P1-9. The Daily repeats prompts often, and the answer list is shown on reveal
- **Evidence:**
  - In steady state (2027), the minimum gap is 8 days and the median is 22–26 days. Basics has only 33 active prompts for 2 slots a day, so each basics prompt returns roughly every 16 days.
  - In the launch window the gaps are 2–4 days: #12 on 1→3 Dec, #85 on 4→7 Dec, #83 on 3→7 Dec.
  - Because every reveal shows all accepted answers, repeats reward memory over thinking.
- **Fix:** from a future epoch date, either change the allocation (for example 1 basics, 2 markets, 2 macro, 2 wild) or add basics prompts. Can ship together with P0-3(b).
- **Save risk:** none, because it is date-gated. **Effort:** M.

### P1-10. The timer is silent for screen-reader users
- **Evidence:** `#pSecs` has `aria-live="off"` (line 454) and `#pTimer` is `aria-hidden`. There is no announcement before time runs out.
- **Fix:** add a polite live region that speaks "10 seconds left" and "5 seconds left" only.
- **Save risk:** none. **Effort:** S.

### P1-11. SEO basics
- **Evidence:**
  - `/robots.txt` returns 404, and the sitemap has no `lastmod` and isn't referenced from a robots file.
  - The JSON-LD (line 27) is only `WebSite`.
  - The h1 (line 424) is the tagline, with no "economics game" wording.
  - Prompts render from JS. Google renders JS, but the page has very little static text.
  - Title, description, canonical, Open Graph and Twitter tags are good.
- **Fix:**
  - Add `robots.txt` (`User-agent: *` / `Allow: /` / `Sitemap: https://giffen-game.github.io/sitemap.xml`).
  - Add `lastmod` to the sitemap.
  - Add a second JSON-LD block of type `VideoGame` (genre "Puzzle, Educational", `isAccessibleForFree`, `inLanguage` en-GB, a zero-price offer, a `gamePlatform` such as "Web browser").
  - Add a short static, crawlable "How to play / FAQ" block, the existing intro copy plus three or four Q&As, so it doesn't feel like revision material.
  - Submit the sitemap in Search Console (your step).
- **Save risk:** none. **Effort:** S.

## P2: polish

12. **A trophy toast covers the closing score.** The "Market crash" banner sits over the score flap on the results screen (screenshot `mobile-05-results.png`). Delay toasts until the flap finishes, or anchor them at the bottom. S, no save risk.
13. **Developer jargon on the results screen:** "Bank revision 35 · Response times recorded from V4." (line 2975). Move it into the footer or a details element. S.
14. **Animation during timed prompts.** The ticker tape and floating hand keep moving on the play screen, and only reduced-motion stops them (line 367). Pause `.tape` when `body[data-screen=play]`. S.
15. **Dead font weight.** Three embedded Fira Sans WOFFs (lines 42–44, about 75 KB) are never used, because `--tx` is redefined to a monospace stack (line 372). Remove them. S, no visual change (I'll screenshot before and after to prove it).
16. **Accessibility from axe** (one serious, two moderate):
    - `#soundBtn`'s `aria-label="Sound effects"` hides its visible text "Sound off" (label-content-name-mismatch). Drop the aria-label and keep `aria-pressed`.
    - `#mkt` sits outside any landmark.
    - The results screen has no h1.
    - `input:focus-visible{outline:none}` relies on a border colour change only.

    S.
17. **Service worker** (you asked whether `sw.js` cache-busts):
    - Yes for page loads. It is network-first for `/` and the listed assets, the cache is overwritten on each successful fetch, and the offline reload works (tested).
    - The constant cache name `giffen-static-v3-20261203` is harmless.
    - Two gaps remain. Navigation uses `fetch(req)`, which can return GitHub Pages' HTTP-cached copy for up to about 10 minutes; use `fetch(req,{cache:'no-cache'})`. And open tabs and installed apps never pick up updates (P0-3a).

    S.
18. **Performance.** The file is 1.12 MB, about 400 KB gzipped.
    - Throttled mobile (uncompressed local server): load 6.4 s, first contentful paint 0.95 s, one 145 ms long task, total blocking time 95 ms, 50–90 ms per guess, about 250 ms per tab switch.
    - Desktop: load 0.2 s, about 20 ms per guess.
    - Acceptable now. Beyond P2-15, lazy-fetching the historical banks is possible but touches save compatibility, so I don't recommend it yet. L.
19. **Two curated keys can never match** (q168): "present bias rather than later" and "thinking optimism bias". The guard and wrapper strip or block them. Remove or fix the aliases. S.
20. **Onboarding copy.** The intro never says the *first* accepted answer locks in. One line would fix that: "Your first accepted answer locks in, so try a rare one first." S.
21. **Economic accuracy items for review:**
    - q144: *Working tax credit* closed in April 2025 and *Student maintenance grant* is abolished in England. Fine as historical UK benefits, but you may want them annotated.
    - q12: *Public broadcasting* (tier 4) is contestable as a public good, because licence-fee and iPlayer access are excludable.
    - q16: *Gadgets* (tier 5) is vague.

    S.
22. **Client-side limits (documented, no fix without a backend):**
    - A Daily can be replayed after clearing storage or in a private window.
    - Moving the device clock forward previews tomorrow's set.
    - Neither affects anyone else's score, so I'd leave them.

## What passed

- Scoring tiers, all seven events and their ceilings, and per-prompt maxima: 18/18.
- London rollover across time zones and both DST changes, `nextMidnight`, and the in-app rollover: 19/19.
- Full Daily driven through the UI: refresh-resume keeps the timer and guesses, an unsubmitted draft is evaluated at timeout, a late guess is ignored, lists are rejected, score equals the sum equals lifetime points, a finished Daily isn't replayable, and archive awards nothing.
- Saves migrate intact from the oldest commit via `scarcity-v1` and from V4.1: lifetime points, daily score, answer slots, names, tiers, history and trophies.
- `repairSave` is a no-op on healthy saves and keeps good data around a damaged record. Corrupt JSON goes to `giffen-recovery-v4`.
- Revision 35 and 4 banks still resolve every canonical name at its own tier.
- No console errors in any run.
