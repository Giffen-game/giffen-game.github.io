# Changelog
## V5.28: result screen tidy-up (design only; scoring, matching, schedule and bank unchanged)
- Desktop: the expanded "Listed answers" now spans the whole result panel, so each tier reads as one row with its answers on one or two lines. Before, it sat in the right-hand column of the two-column desktop result (about 300 px), with the label taking a third of that, so answers wrapped every two or three words.
- Tier badges in the answer list show their icons again. The 9.5em label column was too narrow for icon plus name, so the icon was squeezed to nothing (all tiers except Free good).
- Order: result and Next first, then the answer list, then rejected guesses with their Report buttons. The appeal note is shorter and smaller: "Reports go to your Portfolio; today's score stays as it is."
- Tests: new group "Result screen (V5.28)" (answer list width, tier icons, order, at 1280 px and 390 px).
- GAME_VERSION 5.28, `?v=5.28`, service-worker cache `giffen-static-v5-28-20261214`.
## V5.27: more fixes from the 14 Dec audit (trophies, Margin call and teaching notes change; scoring, matching, schedule and bank answers unchanged)
- Trophies: an answer the checker matched to a listed answer now counts like any other (Giffen hunter, Perfect information, Bull market, High-frequency trader and the rest). A brand-new answer the checker accepts still scores but doesn't count; the Trophy vault says so.
- Daily refresh: the text in the answer box is kept when the page is closed or reloaded, and comes back with the original deadline, so the final guess can still use it. (Practice already did this.)
- Wrapped: when your best answer this week is from today's Daily, its wording is hidden ("Hidden until today's Daily closes") on the card and in the share text; tier and topic still show. The card says "This week so far" and "Top topic" is now "Most points" with how many answers. The Portfolio's weekly report says "Last seven days" and "Best topic" is now "Highest average" with how many answers.
- Teaching notes: after a miss, one analyst's note now sits above Next and explains one of the rarer answers it suggests, where one has a note. New notes for perfect competition (Q25, including that only the firm faces a horizontal demand curve), public goods (Q12, including why policing and parks are quasi-public) and market failure (Q8).
- Topics: after a Daily, a "Practise <topic>" button starts a Practice round in the topic you've seen least. Your topic choices are left as they were. The Daily schedule is unchanged.
- Margin call is now two buttons: "Margin call: missed" (a recent miss, or mostly misses) and "Find rarer answers" (always right recently, but only with common answers). Each shows how many prompts qualify, and the result says how many were drawn ("7 of 12").
- Tests: 7 more checks in "Audit fixes (V5.26)". The checker test now expects High-frequency trader from a fast checker match (it expected none), plus a new check that a brand-new checker answer earns none.
- GAME_VERSION 5.27, `?v=5.27`, service-worker cache `giffen-static-v5-27-20261214`.
## V5.26: fixes from the 14 Dec product audit (matching: "not <answer>" no longer scores; scoring, saves, schedule and bank unchanged)
- Matching: a guess that denies a listed answer ("not language barriers", "not missing markets") no longer scores as that answer. All 146 such cases from the audit are now turned away, except "not smoking" and "not littering" on Q348, which are real answers there. Listed negative answers still score ("no barriers to entry", "not enough supply", "not raising prices in a crisis"), and every one of the 8,007 listed answers still matches its own tier.
- Results: "Rarer answers you could have given" and "wrong way: needs …" now show what those answers would pay under today's event (QE shows 110, not 100). The Price List keeps base points.
- Reports: a reported answer now says "Saved on this device" with an "Email this answer" link, instead of "Reported" (nothing is sent automatically). A final answer the checker couldn't verify in time is kept as a 0-point row ("not checked in time") so it can still be reported; the score is unchanged.
- Results: the answer list is now "Listed answers", and an answer the checker accepted is shown above it as "Accepted by checker" instead of being missing.
- Home: the leaderboard tick box sits above Play and says what it means: "List my score under a random name. If I finish in the top 10, verified finishers can see my accepted answers. Untick to play privately (no comparing)."
- Privacy note: now lists what the anonymous Daily stats send (date; on finishing, score, tiers and streak; start, share and unfinished counts), that the checker also gets a spelling-corrected copy, that the leaderboard shows the top 10 (was "top three"), and that leaving the leaderboard doesn't turn off the stats.
- Practice topic buttons count only prompts that can be drawn (they included 53 retired ones). In-round hint after "Too many checks" is "Try another answer now" (was "Wait a minute").
- The answer box is linked to the prompt for screen readers. The footer's version now reads V5.26 before the script runs (it said V5.19).
- New regression group "Audit fixes (V5.26)" (8 checks, with the audit's 146 cases in tests/audit-negation-cases.csv). The final-guess outage check now expects the kept 0-point row (it previously expected none).
- GAME_VERSION 5.26, `?v=5.26`, service-worker cache `giffen-static-v5-26-20261214`.
## V5.25: everyone's on the leaderboard, with economics names, and it shows the top 10 (leaderboard only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- Finishing a verified Daily now puts your score on today's leaderboard automatically, under a random economics name such as "Elastic Bull", "Hawkish Economist" or "Giffen Firm" (30 adjectives × 30 nouns, all through the nickname filter; if every pair were taken, a noun and four digits). The end-of-Daily box says where you placed and under what name, and offers "Use this name" for your own nickname or "Keep <name>". You can swap the generated name for your own once a day. Unticking "Put this Daily on the leaderboard" before playing still keeps you off it.
- The board shows the top 10: the podium for places 1 to 3, then places 4 to 10 as a list, each selectable to compare answers. Your own line now shows your name too.
- Leaderboard Worker: `join` takes no name to get a generated one; a later `join` with a name renames a generated entry once (new `named` column, added to live boards automatically). Needs a redeploy of the leaderboard Worker.
- Tests: unit (every generated name is clean and fits, the fallback, one rename, top 10), the local Worker test (a generated entry and a rename), the browser test (automatic entry, the list, a rename) and the end-of-Daily test (automatic entry, keep or rename) are updated. How to play wording updated.
- GAME_VERSION 5.25, `?v=5.25`, service-worker cache `giffen-static-v5-25-20261214`.
## V5.24: your day as a full-screen price chart after each answer (design only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- Replaces the V5.12 answer lift. After each answer the whole screen becomes the round's price chart (GIFX · YOUR DAY, or PRACTICE): each answer adds three candles from the previous close to the new one, the scale zooms out as the total climbs, and prompts 1 to 7 along the bottom light up in their tier colours. The screen takes the tier's colour, a tag beside the newest candle says what it earned ("VEBLEN +70", "NO TRADE", "OUT OF TIME") and a ticker runs along the bottom with the new close.
- Veblen and Giffen goods bring ticker tape; a Giffen good puts up a brass "ALL-TIME HIGH" board; a zero dips red and flatlines. About 1.6 s for most answers, 2.4 s for Veblen and Giffen.
- A tap, Enter or Space skips it; a tap on the chart only skips (it never presses the hidden button underneath). Trophy banners still wait for it; Back and hiding the tab end it. It isn't shown with reduced motion (system or in-game setting), when a result is shown again, or for an appealed prompt. The small chart in the prompt panel is unchanged and still updates.
- On desktop the chart sits in a centred column on a full-screen terminal background.
- Smooth hand-offs: the big chart grows out of the small chart in the prompt panel and shrinks back into it when it ends or is skipped (0.38 s each way), so the two read as one chart; the next prompt and answer box ease in (0.25 s, never fully hidden) instead of snapping. A full-screen tap-catcher sits under the growing chart, so an early tap can't press anything hidden. The old full-screen colour flash on Veblen and Giffen answers is gone: the chart's tier glow replaces it.
- Regression group "Answer lift" is now "Answer chart" (the same six checks, pointed at the new chart) plus six new checks: it covers the phone screen and names the prompt, a tap only skips it, it shrinks back into the panel's chart and is then removed, the next prompt eases in, and reduced motion shows none.
- GAME_VERSION 5.24, `?v=5.24`, service-worker cache `giffen-static-v5-24-20261214`.
## V5.23: easier-to-tap past answers, matching tier wording (static pages only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- Past answers list: each day is now one whole-row link (date and market event), at least 44 px tall, instead of a short date link about 20 px tall. The previous/next day links on each answers page get the same height.
- How to play: the five tier descriptions now use the game's own Price List words (the most obvious, common, less common, rare and the most obscure answers) instead of different phrasing.
- Two new regression checks in "Static pages (V5.22)". GAME_VERSION 5.23, `?v=5.23`, service-worker cache `giffen-static-v5-23-20261214`.
## V5.22: search pages (gameplay, scoring, matching, saves, schedule and bank unchanged)
- New static page /how-to-play/ (about 440 words): the daily seven prompts, the five tiers and their points, the timer, market events, Practice and the leaderboard, with Play links. Linked from the home footer and the How to play dialog.
- New answers archive: /answers/ lists every finished Daily, and /answers/YYYY-MM-DD/ shows that day's seven prompts and all accepted answers by tier, with the day's market event. Built by `node tools/build-seo-pages.mjs` from the game's own schedule (worker/leaderboard/rules.mjs) and bank.json. It only ever writes days that are over in London, never today or later, so the leaderboard can't be spoiled.
- sitemap.xml now lists the home page, how to play, the answers index and every answers page, with real lastmod dates. A GitHub Action (.github/workflows/daily-pages.yml) reruns the script at 00:20 UTC each night and commits yesterday's page and the new sitemap to main.
- New llms.txt (a plain-English summary for AI search) and a styled 404.html that links back to the game.
- New regression group "Static pages (V5.22)" (7 checks): no answers page for today or later, each page matches the game's Daily, unique titles, sitemap coverage, how-to-play links, 404 and llms.txt. GAME_VERSION 5.22, `?v=5.22`, service-worker cache `giffen-static-v5-22-20261214`. The new pages aren't in the service-worker cache: they're plain pages, always fetched fresh.
## V5.21: stats page, prompt results you can trust (stats only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- The Prompts table gains a Results column: how many finished Dailies each row is based on. When a day has fewer than 10, a warning says one player can swing a whole row, so an early "100% no score" isn't mistaken for a trend.
- Checked: the game reports each prompt's result in the right order (14 Dec Daily replayed in a test browser) and the stats page reads it correctly. The live figures behind the reported "Hardest, 100% no score" on 14 Dec weren't inspected, since they need the admin key.
- The checker Worker now returns its stats rows newest day first, so if Cloudflare's SQL API ever caps the rows it returns, the oldest days drop off rather than today's. Takes effect when the checker Worker is redeployed.
- Two new regression checks in "Stats page tabs (V5.17)" and one in the Worker test. GAME_VERSION 5.21, `?v=5.21`, service-worker cache `giffen-static-v5-21-20261214`.

## V5.20: practice from the top of the home screen (design only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- The home screen's top card gains a Practice round button (Resume practice round when one is half-finished). Before the Daily it is a link under Play today's round; once the Daily is done it becomes the main button and "See today's trades" moves to a link. Previously practice was about two screens of scrolling down on a phone.
- With no topics ticked it opens the Practice tab and shows the "Tick at least one topic" hint rather than doing nothing. The Training floor tab is unchanged.
- New regression group "Practice shortcut (V5.20)" (4 checks). tests/first-player.cjs now names the Training floor button by id, since two buttons share its label. Regression 1086/1088 (2 known frozen-schedule items), worker 98/98, leaderboard unit, local Wrangler and browser, first-player and score-invite pass.
- GAME_VERSION 5.20, `?v=5.20`, service-worker cache `giffen-static-v5-20-20261214`.

## V5.19 (review branch) — answer bank audit, stages 1–3
- Stages 1 and 2 affect revision 6 only. Consolidate 168 redundant entries into 153 surviving groups, remove 12 ineligible groups and revise six answer labels. The AUDIT519 manifest in index.html records each survivor first, then absorbed labels, points and any replacement or excluded wording.
- Stage 3 applies 487 increases, 94 lower-tier reductions and 105 comparator-backed reductions. Keep the 597 withheld scores unchanged. Apply the reviewed batches with Q0 R&D at 25, Q246 farm machinery at 10 and Q174 donating to Wikipedia at 45.
- Exclude ranked lists from rarity changes. Q156 retains all 25 ONS rank tiers, including the Netherlands at 10 and Belgium at 25. The headless audit checks ranked lists in the game and bank.json.
- Merge Q27 interdependence at 25 and Q101 perfect competition, Q245 volunteering and Q334 diversification at 10. Remove Q370 transmission delays and its variants. Rename Q321 net interest margin to net interest income at 100, retaining NIM and the old name as aliases.
- Revision 6 contains 8,872 groups. Practice and Margin Call use it on release. Daily begins using it on 1 January 2027. No schedule, historical bank, stored result, reward threshold or AI Luxury award changes.
- tools/build-bank.js exports the revision-specific exclusions for the AI checker. Rebuild bank.json and worker/leaderboard/rules.mjs together. Preserve the existing December spacing checks even though two fail on the V5.18 baseline.
- Run node tests/audit519.cjs for headless logic checks and node tests/simulate519.mjs for the scheduled 2027 sensitivity test. These supplement the full browser suite. With uniform sampling, 25.31% of simulated games have at least three Giffens. All 365 Daily maxima match V5.18.
- Follow up separately on replacement ideas for Q368, Q377 and Q420 and duplicate groups in Q349. Stage 3 adds no new answer groups.
- If release slips to 1 January or later, move these edits to a new dated revision before release.

## V5.18: AI checker review batch 5 (verdicts from 7 to 10 Dec)
- Bank revision 6 (Practice now, Daily from 1 Jan 2027; frozen Daily schedule and saved results unchanged). New: Food shortages (Luxury), Urban poverty (Normal) and Urban sprawl (Luxury) on q424; Tariffs and Inheritance tax (Luxury, q145); Minimum wage rises (Luxury, q376); Higher reserve requirements (Veblen, q133); Smell of baking bread (Veblen, q19); Owala and Stanley bottles (Veblen, q88); Diversification (Luxury, q298); Reserve ratio (Luxury, q323); Peat (Giffen good, q62; Veblen, q239); Deindustrialisation (Luxury, q146); Cutting the minimum wage (Veblen, q134); Linda Yueh (Veblen, q442); Designer shoes (Normal, q90); Political instability (Veblen, q84); Eutrophication (Veblen) and Landfill (Luxury) on q265; Christmas goods and Natural gas (Normal), Pumpkins and Hot drinks (Luxury) on q253; Piece-rate pay and Efficiency wages (Luxury, q203); Menu of contracts (self-selection) (Veblen, q339); Consumer protection (Veblen, q423); Limited export markets (Veblen, q244); High interest rates (Luxury, q388); Nigeria (Veblen, q193); Divorce of ownership from control (Normal, q296); Consumer sovereignty (Luxury, q262); Water (Veblen), Germanium (Giffen good), Cocoa beans (Normal) and Salt (Luxury) on q239; Credit rating agency failures (Veblen, q77); Estate agents (Normal, q238); Venture capital (Giffen good), Gambling and Tobacco (Veblen) on q91; Natural disasters (Veblen, q135); Toys (Normal, q240).
- Listed spellings for 65 more rewordings (e.g. "wealth hoarding" → Unequal distribution, "passenger duties" → Specific tax, "higher surplus" → Better choices). Kept in B5_NEW and B5_ALIAS, merged into V6_NEW and V6_ALIAS.
- Ruled out in every revision (never sent; Worker says "wrong" over stored verdicts via bank.json): "land value tax" (q42), "portugal" (q193), "venezuela" (q81), "claimant count", "employment" and "exchange rate" (q391), "perfect knowledge" and "mutual interdependence" (q202), "natural disaster", "war", "high costs of production", "people unwilling to work" and "brain drain" (q84), "debenture" (q300), and 15 more (AI_BLOCK). "Bulk deals" (q360), left out in V5.4, is now ruled out too. No Worker redeploy needed.
- Stats page: the "New answers the AI accepted" list hides answers logged up to the last review (REVIEWED_TO in stats.html, 10 Dec 22:55 UTC) and says how many it hid.
- New regression group "V5.18 answers (bank revision 6)" (248 checks), 30 more ruled-out checks, a rev-5-unchanged check and a stats-page check. Service-worker cache `giffen-static-v5-18-20261210`.

## V5.17: a tabbed stats page with much more to see (stats only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- stats.html is split into five tabs (Overview, Players, Prompts, Answers, Leaderboard) with a period picker (7, 30 or 90 days). Tabs work with arrow keys and the address remembers the open tab. The tab bar stays at the top on wider screens.
- Overview: finished and started Dailies, the share of visits that ended in a finished Daily, and the change on the previous period; a day-by-day table (folded away) with starts and shares.
- Players: where visits come from (TikTok, Instagram, Google, no referrer…), phone or computer, countries, how many finishers are on a streak, Share taps, and each event's average finishes, visits and score.
- Prompts: for any Daily, each prompt's average points, share with no score and share of Veblen or Giffen answers, with the hardest flagged; that Daily's score spread; and where unfinished Dailies stopped.
- Answers: AI checks per day (and today so far) and the new answers the AI accepted that aren't in the bank, with their prompts.
- Leaderboard: today's board as before, plus past boards (players, top and average score), kept for 3 months.
- The game's anonymous finish message now also carries the score, the seven tiers and the streak length; it also sends "Daily started", "Share tapped" (once a day) and, on a later visit, "left unfinished after n answers". No id and no answers are sent.
- Workers: the checker stores and returns the new counts, adds visitor sources, devices and countries, counts AI checks by day and lets the page read the answer log; the leaderboard counts each new entry. Both need redeploying (see SETUP-AI-CHECKER.md).
- New regression group "Stats page tabs (V5.17)" (11 checks); "Visitor stats" gains start, share and left-unfinished checks and its finish check now expects {d, s, t, k}; the stats-page table check now expects the new columns; worker tests for the new pings, rows, sources and log access; leaderboard unit test for the entry count. Regression 736/738 (2 known frozen-schedule items), worker 98/98, leaderboard unit, local Wrangler and browser, first-player and score-invite pass.
- GAME_VERSION 5.17, `?v=5.17`, service-worker cache `giffen-static-v5-17-20261210`.

## V5.16: two more easter eggs, the tea stall and the gold bars (design only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- Tea stall (street): a proper stall at the left of the street (a TEA sign, a red and cream striped awning, the vendor behind a green counter with an urn and cups, the chalk price on the front; the first pigeon moved along the railing to make room). Three people queue beside it. Each tap adds 20p and one of them walks off: demand for tea is price-elastic, the opposite of the potato sack beside it. Once nobody is left, the next tap brings the price back to £1.20 and the queue returns. The potato queue now stops a clear gap short of the tea queue; anyone who doesn't fit is shown as a "+N" tag over the last person (about 7 fit on a phone, 30 on desktop). The printing press's pennies survive the tea price reset (it goes back to £1.20 plus 1p per press), and the press never changes either queue: a general rise in prices isn't a relative one.
- Gold bars (vault): a 3-2-1 stack of bars on a wooden pallet with a contact shadow, standing on the vault floor under the nearest vault door, clear of the gold painted in the background. A tap shows a short note in turn: Britain left the gold standard on 21 September 1931; Britain went back on gold in 1925 at the pre-war rate, with Churchill as Chancellor; Keynes (1923) "In truth, the gold standard is already a barbarous relic." The printing press gets the same floor shadow.
- Both are buttons with plain labels ("Tea stall", "Gold bars"), reachable by keyboard, announced to screen readers, home screen only, reset on reload. With reduced motion nobody walks off and the bars don't glint; the prices, queue and notes still change.
- Regression group "Street and vault" now 7 checks (new: tea and gold eggs; both added to the in-a-round and reduced-motion checks). Regression 716/718 (2 known frozen-schedule items), worker 92/92, leaderboard unit, local Wrangler and browser, first-player and score-invite pass.
- GAME_VERSION 5.16, `?v=5.16`, service-worker cache `giffen-static-v5-16-20261210`.

## V5.15: pixel prompts, a wider result on desktop, an open menu on phones (design only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- Prompts are set in Pixelify Sans, a pixel font with proper lowercase (SIL Open Font License, `fonts/OFL.txt`; 8 KB Latin file `fonts/pixelify-sans-400.woff2`, preloaded and cached offline). The rest of the text keeps its V4.7 fonts.
- Desktop (900 px and wider): the result splits into two columns. The lift, score and Next button stay on the left; rarer answers, the analyst's note, the accepted-answer list and the feedback link move into the space on the right. Phones keep one column.
- Phones (600 px and narrower): the solid box around the menu is gone. Each tab is its own brass-edged button over the scenery, and only the open page keeps a framed, solid back so its text stays easy to read.
- Home: the Daily card has no box of its own; it hangs straight on the dark embankment wall (its header bar keeps its back; the small grey text measures about 5.4:1 against the wall's brightest stones). On desktop its headline sits at the top.
- Home, 700 px and wider: a brass-framed "Market prices" board under the headline lists the five goods and their base points in their tier colours (filled from `TIERS`), so the wall under the headline isn't empty and new players see how scoring works before they play. Hidden on phones, where the card is one column.
- Phones: the Price list and Trophies pages also drop their box, because each is made of solid cards; their title keeps its own solid label. The round, the result and the text-heavy pages (Practice, Archive, Portfolio, City, Settings) keep solid framed backs.
- The V4.7 font check now leaves out the prompt, and a new check confirms the prompt uses Pixelify Sans. Regression 715/717 (2 known frozen-schedule items), worker 92/92, leaderboard unit, local Wrangler and browser, first-player and score-invite pass.
- GAME_VERSION 5.15, `?v=5.15`, service-worker cache `giffen-static-v5-15-20261210` with the font.

## V5.14: a living street, and three easter eggs (design only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- Home page scenery: the Daily card now sits on the embankment wall; below it a full-width street strip shows the embankment (pigeons on the railing, passers-by, a black cab, a tea board, a potato stall and a red phone box); below the footer a window looks into the vault and its printing press. The exchange's quote boards scroll on the home page. New art from `tools/draw-world.py`: `strip.png`, `wall.png`, `floor1-3.png` (`floor.png` unchanged).
- Animation runs at about 7 frames a second on two small canvases, only on the home screen, in a visible tab and while on screen; it stops during a round and with reduced motion (system or Settings). Quote boards are a CSS frame swap every 1.5 s, home only.
- Easter eggs (buttons with plain labels, reachable by keyboard, results announced to screen readers; state resets on reload):
  - Sack of potatoes: each click raises the price 10p and the queue gets longer (a Giffen good).
  - Printing press: banknotes flutter out and every price on the street (potato tag, tea board) rises 1p.
  - Telephone box: rings now and then (a small shake, and a quiet ring only with sound on); click for a quote: Keynes 1923 and 1936, Friedman 1963, Adam Smith 1776, Solow 1987.
- Nothing covers buttons or text, nothing shifts layout, nothing runs during a round. New regression group "Street and vault" (animates on home, eggs work without layout shift, nothing moves or rings in a round, reduced motion keeps it still). Regression 714/716 (2 known frozen-schedule items), worker 92/92, leaderboard unit, local Wrangler and browser, first-player and score-invite pass.
- GAME_VERSION 5.14, `?v=5.14`, service-worker cache `giffen-static-v5-14-20261210` with the new art.

## V5.13: clearer answer-checker failures
- Checker failures now say why, briefly: "Too many checks on this network. Wait a minute." (HTTP 429, many players on one Wi-Fi), "Can’t reach the answer checker. Your network may block it." (offline, or a school filter or blocker stopping workers.dev), "Answer checker timed out. Try again." and "Answer checker unavailable. Try another answer." All keep the player's check allowance and record no rejection. Final-guess failures of the new kinds are kept in saves.
- Checker Worker: raise RATE_PER_MIN from the default 12 to 60 in the dashboard (no code change), so a class on one Wi-Fi isn't throttled. DAILY_CAP is 300 (set in the dashboard in V5.10).
- Regression 708/710 (2 known frozen-schedule items), two new AI-checker checks. Service-worker cache `giffen-static-v5-13-20261210`.

## V5.12 follow-up (review fixes)
- Leaving a round with Back while the answer lift plays now ends it, so a later Enter isn't swallowed and a held-back trophy banner still shows (the lift stops in `leaveRound()` before the round is replaced).
- New regression group "Answer lift": Enter only skips, trophy banners wait, Back ends it, the next prompt gets its full clock. Regression 706/708 (2 known frozen-schedule items).
- Removed dead lines in `tools/draw-world.py` (art output byte-identical) and duplicated CSS rules.

## V5.12: one pixel world, answer lift, leaderboard podium (design only; gameplay, scoring, matching, saves, schedule and bank unchanged)
- The skyline (unchanged) now carries on down the page as one pixel cutaway at the skyline's own scale: the embankment street under the river (parapet, lamps, phone box, road, pipes), then storeys of the exchange (quote boards, pilasters, panelling; repeats as the page grows), then the vault at the bottom behind the footer. Drawn by `tools/draw-world.py` into five small PNGs in `art/` (about 5 KB in all), shown with `image-rendering: pixelated`.
- Panels, the result card, dialogs and the footer are brass-bound, riveted boards (`art/frame.png` as a border image) on a nearly opaque board colour, with wooden nameplate headers. ChatGPT's V5.10 art (room scenes, bell, ticker machine, training desk, stopwatch) and `tools/draw-interiors.py` are removed.
- Answer lift: after a prompt ends, the answer rides a lift up the exchange's five tier floors (Free, Normal, Luxury, Veblen, Giffen) and stops at its tier; the floor lights in the tier colour and coins spill out, more for rarer tiers (Giffen also bursts). 0 points: the lift creeps up, judders and drops back. About 1.5 s at Giffen, less below. It starts after the clock has stopped, so it never uses timer time; any tap, click, Enter or Space skips it (Enter and Space only skip, so a double Enter can't jump past the result); reduced motion shows the last frame. Trophy banners wait for it to stop. A wrong-way guess drops a small red candle beside the answer box without pausing anything.
- Leaderboard: the top three stand on a pixel podium (1st in the middle and raised, gold, silver and bronze medals from `art/medals.png`); rows stay in rank order for screen readers, and selecting one still opens "You vs [nickname]". The "Add my score" button text is dark again (it was grey on amber).
- Leaderboard Worker: `sameKey()` trims both keys (a key pasted into the dashboard can carry a stray space or line break); already live, now in the repo and covered by `tests/leaderboard-unit.mjs`.
- `node tools/build-preview.cjs` builds `preview/giffen-preview.html`, a single-file local preview with a sample leaderboard (git-ignored, never published). GAME_VERSION 5.12, `?v=5.12` file versions, service-worker cache `giffen-static-v5-12-20261210` with the new art. Regression 700/702 (2 known frozen-schedule items), worker 92/92, leaderboard unit, local Wrangler and browser tests, first-player and score-invite pass.

## V5.11: leaderboard upkeep, list guesses, tidier footer
- Leaderboard Worker reads the live `bank.json` (cached two minutes, falls back to its bundled copy), so answer-bank changes no longer need a leaderboard redeploy. Schedule or scoring changes still do.
- Nicknames: larger filter that reads digits as letters and ignores separators and repeated letters ("sh1t", "F_u_u_c_k"), without catching Scunthorpe, Essex, Tycoon or Pakistan. stats.html lists today's board and can remove an entry; that browser can't post again that day. Needs `ADMIN_KEY` on the leaderboard Worker (same value as the checker). Five wrong keys lock the owner tools for 15 minutes.
- A guess with three or more comma, semicolon or line-separated parts that matches nothing is turned away as "One answer at a time" before the answer checker, so it no longer uses a check. Listed answers are unaffected (none has three such parts). The Daily-flow regression check accepts only "One answer at a time" again.
- Leaderboard opt-in: checkbox and label on one line, label reads "Let this Daily count for the leaderboard". Footer version now comes from GAME_VERSION (it said V5.1); privacy details sit in a "Privacy and answers" section. `styles.css`, `question-bank.js` and `leaderboard.js` load with `?v=` so a new page never runs with an old cached file. Service-worker cache `giffen-static-v5-11-20261210`.
- Tests: `tests/leaderboard-unit.mjs` (nicknames, live bank and fallback, owner list/remove, no rejoin, lockout; no Wrangler needed). Regression 700/702 (2 known frozen-schedule items), worker 92/92, leaderboard local and browser tests pass.

## V5.10 additions (7–9 Dec 2026, made with ChatGPT; GAME_VERSION was not bumped)
- Checker failures: "timed out", "unavailable" and "check limit reached" messages; only a real verdict uses a check or says "Incorrect answer" (a452803).
- Moved the game stylesheet to `styles.css` and the dated prompt batches and explanations to `question-bank.js`. The offline cache includes both files (ec927db).
- Opt-in Daily leaderboard: top three, "You vs [nickname]" comparisons after a verified Daily, separate `giffen-leaderboard` Worker (6ec4117); invite to post on the results screen (45a431d).
- Pixel-art interiors, leaderboard podium and comparisons (a7a95bc); desktop ticker tape on the Daily card (1a981fd) and Practice desk art (8c627d3).
- First-player fixes from Adam's feedback: asymmetric information, adverse selection, moral hazard, deflation/disinflation/inflation and real/nominal kept apart; rev 6 adds Deflation (q130), Reducing asymmetric information (q262), Adverse selection (q325); clearer event rules; tiers in How to Play with tappable badges; leave and resume Practice (2f86c93).

## V5.10: prompt wording audit
- 26 prompts reworded in bank revision 6 (Practice now, Daily from 1 Jan 2027) in the A-level specs' own language, same meaning and same answer lists: 228, 246, 254, 256, 264, 266, 275, 289, 297, 309, 319, 323, 330, 336, 344, 345, 349, 351, 353, 360, 362, 368, 372, 391, 398, 435 (V6_WORDING). Freeze exception for displayed wording only (answers, tiers, keys and the schedule stay frozen): rev 5 carries the new text too, so the AI checker always gets it, and the switch happens at London midnight: Dailies dated before 9 Dec 2026 (WORDING_FROM) keep the text they were played with (435 on 5 Dec, 368 and 391 on 8 Dec); the first reworded Daily is 228 on 12 Dec. Revisions 35 and 4 keep their text.
- Off-spec prompts removed from Practice and from the Daily from 1 Jan: 355 (testing a nudge), 285 and 286 (franchising). Done with a copy of the not-yet-served 1 Jan epoch that also retires them (same seeds), so December is unchanged; January onwards is redrawn. epochFor now picks the latest start date. Service-worker cache `giffen-static-v5-10-20261207`.

## V5.9: AI checker review batch 4
- Bank revision 6 (Practice now, Daily from 1 Jan 2027; frozen Daily schedule and saved results unchanged). New: Cigarettes and snus (Veblen, q88), Asset price crash (Luxury, q221), Product differentiation (Normal, q107), Wearing warmer clothes (Normal, q268), Institution building (Veblen, q184), Uneven industrial structure (Luxury, q437), Video games (Luxury, q89), Weapons incl. "guns" (Luxury, q240).
- 41 listed spellings across 28 prompts (e.g. "black box on cars" → Telematics, "cars"/"car"/"automobile" → Used cars, "lack of finance" → Reduced credit availability, "outsourcing pollution" → Carbon leakage).
- q156 (UK main trading partner) is now objective in rev 6: exactly the UK's top 25 partners by total trade (goods + services, exports + imports) from ONS "UK total trade: all countries, seasonally adjusted", April to June 2026 edition (released 24 Jul 2026), 2025Q3–2026Q2, tiered by rank (1–3 Free good, 4–8 Normal, 9–14 Luxury, 15–20 Veblen, 21–25 Giffen). Luxembourg, Denmark and South Africa join; Saudi Arabia (26th) drops out. The AI checker is not asked on this prompt in rev 6, so any other country is wrong. Source and date sit in a comment by V6_RANKED for a yearly refresh. Rev 5 (Dailies before 1 Jan) unchanged.
- Ruled out in every revision (so also on Dailies before 1 Jan): "unskilled labour" (q60), "import overseas workers" (q134), "MC cuts ATC at minimum" (q25), "principal agent problem" (q270), "low capital output ratio" (q415), "vibrators" (q240). Service-worker cache `giffen-static-v5-9-20261207`.

## V5.8: Your Giffen Wrapped
- New card in the Portfolio tab ("Your Giffen Wrapped" button in the Weekly market report): this player's own Monday–Sunday week (London dates) from the Dailies saved on this device. Shows total score, Dailies done out of 7, best answer (name, tier, topic, points), rarest tier, Giffen goods found, fastest scoring answer, top topic, streak, rank and building. Labelled "my own week, saved on this device", with the site link on the card so screenshots carry it.
- Answers and topics only, never prompt text. Share button: the phone's share sheet, otherwise copy (with a select-to-copy box if the clipboard is blocked). Empty week says so and hides Share. Practice and archive rounds are not counted.
- Regression checks: week boundaries, totals, best/rarest/fastest, no prompt text on the card or in the share text, Share copies, Portfolio button, empty week, icons visible and card fits 320 and 360 px. Service-worker cache `giffen-static-v5-8-20261206`.

## V5.7: top-bar career line fits phone screens
- The career line ("Senior governor 12145/20000  Streak 3") no longer runs off the right edge on phone-width screens: rank, points and streak wrap as whole pieces. Desktop unchanged. Regression check at 320 and 360 px. Service-worker cache `giffen-static-v5-7-20261206`.

## V5.6: AI checker review batch 3
- Bank revision 6 (Practice now, Daily from 1 Jan 2027; frozen Daily schedule and saved results unchanged). New: Batteries and Semiconductor chips at Luxury (45) on derived demand (q271), International competitiveness incl. "decrease cost of production" at Luxury (q435), Child Trust Fund at Giffen good (100) (q144).
- Listed spellings (the AI had to judge or got them wrong): "gucci bag" → Designer clothes (q16), "collusion" → Monopolies and "welfare loss" → Market failure (q85), "staggered release" → Limited release (q349), "wifi" → Broadband (q26), "returns" / "expected rate of return" → Profits (q35), "draining rivers" → Drainage (q249), "loss of firms" → Small business closures (q69).
- Ruled out (never sent; Worker says "wrong" over stored verdicts via bank.json): "cinema" and "ice cream" (q16, YED above 1), "butter", "coffins" and "phone cover" (q271; phone cover had been matched to Packaging), "bhutan" (q81, planned economy). No Worker redeploy needed. Service-worker cache `giffen-static-v5-6-20261205`.

## V5.5: Search favicon and site name (SEO only, no gameplay change)
- Favicons as crawlable files at stable URLs, made pixel-exact from the game's potato icon: `/favicon.ico` (16, 32, 48), `/favicon-48x48.png`, `/favicon-96x96.png`, `/favicon-192x192.png`, `/apple-touch-icon.png` (180). index.html and stats.html link them with sizes; the inline data-URI icons are gone (search engines cannot fetch them). `/favicon.png` stays for old links.
- Site name: WebSite JSON-LD is now its own block (name "Giffen", url https://giffen-game.github.io/), VideoGame in a second block; `application-name` and `apple-mobile-web-app-title` set to Giffen (og:site_name already Giffen).
- robots.txt already allows the icons. The service worker precaches them. Service-worker cache `giffen-static-v5-5-20261205`.

## V5.4: AI checker review batch 2
- Bank revision 6 (Practice now, Daily from 1 Jan 2027; saved results never re-scored). New at Luxury (45): Weight-loss drugs (q16), Bubble burst / asset price crash (q131), Microfinance incl. "microloan market" (q231), Yachts (q82). New at Free good (10): Immigration (q126), ULEZ / low emission zones (q260). Listed spellings: "semiconductor foundry" → Semiconductor fabrication equipment (q271), "use as medium of exchange" → Daily purchases, the transactions motive (q319).
- Ruled out (never sent; Worker says "wrong" over stored verdicts): "unable to implement monetary policy" (q85), "less competition" (q111), "ovens" (q14), "barter" (q257), "fca" (q154; it had been matched to the FAO).
- Worker: acronyms match only when they unambiguously stand for the listed answer; the five cases above are worked examples and mocked tests. Same request, reply and caching.
- Rare gemstones (Luxury) on the Veblen prompt q90, with aquamarine, sapphires, emeralds and rubies as spellings. "Bulk deals" on q360 left out (doesn't reduce choice overload).
- Redeploy `worker/ai-checker.js` before merging. Service-worker cache `giffen-static-v5-4-20261204`.

## V5.3: AI checker review 2 ("new" was too generous)
- Ruled out (never sent; the Worker answers "wrong" over any stored KV verdict, every revision): "efficient resource allocation" and "sustainable growth" on q86, "banking" on q271, "exchange fees" on q403, "building infrastructure" on q409.
- Bank revision 6 (Practice now, Daily from 1 Jan 2027; revisions 35, 4, 5 and saved results unchanged): "review bombing" listed as Review manipulation (q358), "herd trading" as Stock market bubbles (q179), new answer Larger consumer base at tier 1 (Free good) on q426.
- Worker instructions: "new" only for a specific, A-level-accurate answer to this exact prompt that isn't a rewording, example or narrower case of a listed answer; vague, generic, cost-not-risk, inverse, misconception or loosely related is "wrong"; when in doubt, "wrong". Every reviewed case is a worked example and a mocked unit test. Same request, reply, caching and limits.
- Redeploy `worker/ai-checker.js` before merging. Service-worker cache `giffen-static-v5-3-20261204`.

## V5.2: owner stats page (site extra; the game itself is unchanged)
- `stats.html` (noindex, `Disallow` in robots.txt, not in the sitemap, the game or the service-worker cache): enter ADMIN_KEY once per tab (sessionStorage only, sent only in the Authorization header) to see Daily completions and Cloudflare Web Analytics visits and page views for the last 30 London days, as two charts and a table.
- Worker: `GET /traffic` (Web Analytics through the GraphQL API with the existing CF_API_TOKEN, summed into London days); `/stats` and `/traffic` answer CORS for the site only; 5 wrong keys from one address lock every admin endpoint for 15 minutes (in memory, no KV). Redeploy `worker/ai-checker.js` before merging.

## V5.1: visitor stats
- Cloudflare Web Analytics (cookieless) beacon before `</body>`. The service worker already leaves cross-origin requests alone, so offline play is unaffected (the beacon just doesn't load).
- Anonymous count of completed Dailies: once per device per Daily the game POSTs `{"d": London date}` (plain text, no preflight) to the Worker's `/done`; marked sent only when accepted, retried on a later visit otherwise (today's and yesterday's Daily). Nothing else: no id, score, answers or stored IP.
- Worker: `/done` writes one Workers Analytics Engine data point (free plan, no KV writes, so the verdict cache keeps its 1,000 a day); `GET /stats` (Bearer ADMIN_KEY) returns completions per day for the last 92 days via the Analytics Engine SQL API. Setup in SETUP-AI-CHECKER.md, "Daily completion counts".
- Footer privacy line now names Cloudflare Web Analytics and the completion count. Service-worker cache `giffen-static-v5-1-20261204`.

## V5.0: text in the box at 0 is a final guess
- When the clock hits 0 with text in the answer box, it is judged like any other guess: local list, spelling correction, then the AI checker (clock already stopped; the 3-checks-per-prompt limit doesn't apply to it). It scores normally with a response time of the full limit; "Out of time" only if the box is empty or the guess is wrong (a wrong one is kept as a rejected guess).
- Practice and Margin Call at once; Daily and Archive from 5 Dec 2026 (`FINAL_FROM`). Before that, as V4.9: only a listed answer scores at 0. Saved results are never re-scored.
- No Worker change (bank.json differs only in its version stamp). Service-worker cache `giffen-static-v5-0-20261204`.

## V4.9: AI checker review
- An AI "new" verdict (correct but unlisted) now pays the Luxury tier (45 points), not Free good (10): Practice and Margin Call at once, Daily and Archive from 5 Dec 2026 (`AI_LUX_FROM`, the first London midnight after release). Saved results keep their tier; still flagged for review; no trophies.
- Typos never change a verdict: before any AI call the guess is spelling-corrected against the bank's words ("securoty" → "security"), tried on the local list, then sent as `c` with the original `a`. The Worker judges and caches the corrected text.
- Worker instructions: rewordings and examples of a listed answer are "match", never "new" (worked examples: "incentive skilled workers" → Attract better workers; "no maternity leave" → Exploitation of workers). The model also sees what the player typed.
- Ruled-out answers: "playgrounds" on the common-access prompts (224, 98) is never sent, and bank.json's `no` list makes the Worker answer "wrong" even over a stored verdict.
- Bank revision 6 (Practice now, Daily from 1 Jan 2027): Crude oil (Luxury) and Police equipment/batons (Free good) on q271; Parks on q12; Incentives on q362; listed spellings "incentive skilled workers" (q121) and "no maternity leave" (q85).
- Redeploy `worker/ai-checker.js` before merging (it still accepts V4.8 requests). Service-worker cache `giffen-static-v4-9-20261204`.

## V4.8: P1 batch (bank revision 6, new Daily rotation from 1 Jan 2027)
- Share text no longer names a prompt: the challenge line gives the topic ("I named a Giffen good in Macro and policy").
- Bank revision 6 (Practice at once, Daily from 1 Jan 2027; revisions 35, 4 and 5 and every saved result unchanged, proved by tests):
  - now accepted: "regular sugary cola", "sugary cola", "full sugar cola", "fizzy drinks" (q10); "fresh iar", "fresh ari", "sunlite" (q1); "microscope and slides" (q61); two swapped neighbouring letters count as one typo.
  - split at the same tier: tax avoidance / tax evasion (q13, q137, q190, q422); interbank lending (asset) / interbank borrowing (liability, now "Borrowing from other banks") on q160; geographical / occupational immobility on q2.
  - two q168 aliases that could never match removed.
  - 53 long-named answers that paid 10 re-rated by rarity (25 → Normal, 14 → Luxury, 12 → Veblen, 2 → Giffen); 47 that are the textbook idea in more words stay at 10. Flagged, not changed: q26 "UK online search advertising" (near-monopoly, not oligopoly), q272 "Shortage of rental housing" (a symptom, not a cause).
- Daily rotation from 1 Jan 2027 (new SCHEDULE epoch): 1 Economic problem, 2 Markets, 2 Macro, 2 wildcards, each drawn from the quarter of its topic that has waited longest. From Feb 2027 the shortest repeat is 21 days (typical 32); the January switchover is at least 15. Every date to 31 Dec 2026 is identical to V4.7; events and Giffen numbers never change.
- Screen readers hear "10 seconds left" and "5 seconds left" (polite), not every second.
- Results: trophy banner sits clear of the closing score; the "Bank revision · Response times" line is gone. Ticker pauses during a prompt. How to play says your first accepted answer locks in.
- Removed ~75 KB of unused embedded Fira Sans fonts (no visual change: the same fonts render, checked by test).
- robots.txt, sitemap lastmod, VideoGame structured data.
- Worker accepts revision 6 (`REVS`); bank.json rebuilt. Redeploy `worker/ai-checker.js` before 1 Jan 2027 (until then Practice falls back to the local list only). Service-worker cache `giffen-static-v4-8-20261203`.

## V4.7: faster AI checks
- The game waits up to 3 s for the checker (was 2 s).
- Worker: parsed bank kept between calls, bank.json cached at the edge, KV read in parallel with the bank load, identical answers share one model call. A check that runs past 2.5 s still finishes in the background and stores its verdict for the next player. Same request and reply format, so V4.6 tabs keep working. Redeploy `worker/ai-checker.js` in Cloudflare.
- Service-worker cache `giffen-static-v4-7-20261203`.

## V4.6: AI answer checker switched on (Daily, Archive, Practice, Margin Call)
- Hybrid checker: guesses the local matcher rejects can be sent to a Cloudflare Worker (`worker/ai-checker.js`) that asks Claude Haiku 5.5 for match / new / wrong / wrong_direction. Off until `AI_URL` is set; setup in `SETUP-AI-CHECKER.md`, design in `docs/BRIEF.md` section 16.
- While checking: "Checking…", clock paused, pause left out of response times; at most 3 checks per prompt; any failure behaves exactly as before.
- No trophies from AI verdicts (Contrarian included). Saves gain `ai` (accepted by the checker) and `aw` (checker wrong-way) fields, which validation and repair accept.
- Footer privacy sentence changes automatically when the checker is on. `AI_MODES` allows a Practice-only start.
- `bank.json` (generated by `tools/build-bank.js`, kept in sync by a test) is the only answer list the Worker trusts.
- `AI_URL` = https://giffen-checker.giffen-game.workers.dev/check. Worker daily cap 220 (the API spend limit is $2/month). Service-worker cache `giffen-static-v4-6-20261203`.

## V4.5 (P0 fixes)
- Daily schedule frozen in dated "epochs": every past and future Daily is identical to V4.4, and editing the bank can no longer reshuffle scheduled dates. New or retired prompts reach the Daily only through a new epoch with a future start date (`tests/make-epoch.js`).
- An open Giffen tab reloads itself at London midnight (home screen, or when a round is started), so nobody plays a new day on old code.
- Answers with a purpose clause ("raise interest rates to reduce aggregate demand", "cut income tax to increase incentives to work") now score instead of showing "Right idea, wrong direction" or "Not on the list". A purpose that contradicts the prompt ("…to increase inflation") still doesn't score, and no correct answer earns Contrarian.
- Opposites no longer score as each other: inflation/deflation, surplus/deficit, appreciation/depreciation, revaluation/devaluation, expansionary/contractionary, employment/unemployment, equality/inequality (e.g. "inflation" as a sign of recession, "deflation" as a UK macro objective).
- A Daily started before midnight and finished just after it now counts toward that day's streak. Past streaks can only go up.
- Service-worker cache renamed to `giffen-static-v4-20261203`.
