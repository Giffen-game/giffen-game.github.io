GIFFEN — COMPLETE PROJECT AND TECHNICAL CONTEXT FOR AN LLM
Reference build: V5.1 game + V5.2 stats page (branch; V5.1 is live on main). V4.8 adds bank revision 6 and a new Daily rotation, both from 1 Jan 2027; see CHANGELOG.md
Prepared: 3 December 2026
Website: https://giffen-game.github.io/
Public repository: https://github.com/Giffen-game/giffen-game.github.io
Main implementation: index.html, styles.css and question-bank.js

READ THIS FIRST

This is a standalone handover for an LLM helping to understand, improve, debug or extend Giffen. It describes the V4.5 source in the repository (docs/BRIEF.md is kept up to date with the code), not merely the original game concept. Treat the code as the final authority if the code and this description differ. V5.33 (GAME_VERSION 5.33, cache giffen-static-v5-33-20261216): Class mode, a teacher-led starter played on the board (home link "Class mode"; #class section; classSetup/classStart/classGuess/classReveal/classEnd). Settings in the URL (?mode=class&n=3|5|7&topic=all|micro|macro&timer=0|60|120|180; bad values fall back to 5/all/0). Prompts are drawn at random from ACTIVE (rev 6, retired left out); Micro = basics, markets, firms, labour, behaviour; Macro = macro, global, finance, develop. The teacher types many answers per prompt: same matcher, spelling fix and checker as Practice, AI_MAX completed checks per prompt, a checker "new" pays Luxury (45), a listed answer counts once; Reveal shows the full list with the class's answers marked; the end shows a class total and Play again. Nothing is written to the save (no stats, life, rank, Dailies, history, trophies, streaks, Wrapped, leaderboard, Daily pings); only a Report on a rejected answer goes to store.appeals (m:'class'). Checks send m:'class'; the checker Worker counts each as an Analytics Engine 'class' row, tags the model call's 'ai' row with blob3 'class' and the stored verdict's metadata with m:'class' (shown on stats.html under AI checks). V5.10 (GAME_VERSION 5.10, service-worker cache giffen-static-v5-10-20261207): prompt wording audit, 26 rewordings (V6_WORDING in rev 6, and in rev 5 by a wording-only freeze exception: Dailies from WORDING_FROM 2026-12-09 show the new text, earlier ones keep theirs via shownQ, and aiSig always signs the rev-5 text) and prompts 355, 285, 286 retired from Practice and from the Daily from 1 Jan via a copy of the 1 Jan epoch. V5.9: AI checker review batch 4 (rev-6 additions and spellings, seven more ruled-out answers; q156 trading partners become the ONS top 25 by total trade, tiered by rank, closed to the checker via V6_RANKED/AI_CLOSED). V5.8: "Your Giffen Wrapped" card (wrappedData/wrappedText/openWrapped, #wrappedDialog), opened from the Portfolio weekly report; the player's own Mon–Sun London week of saved Dailies, answers and topics but never prompt text, with a Share button. V5.7: the top-bar career line wraps on phone-width screens. V5.6: AI checker review batch 3 (rev-6 additions and spellings, six more ruled-out answers). V5.5: SEO only, with crawlable favicons (/favicon.ico, /favicon-48x48.png, -96x96, -192x192, /apple-touch-icon.png) and a standalone WebSite JSON-LD block named "Giffen". V5.4 merged 4 Dec 2026. The AI answer checker (section 16) is switched on; other proposals are separated from implemented functionality.

The creator is a UK A-level Economics student who has built a free, browser-based daily economics game, intended both as an enjoyable general-knowledge challenge and an educational revision resource. The creator values economic correctness, generous recognition of legitimate answers, a strong visual identity, fair daily scoring and preserving returning players' saved progress. The project should not be treated as a generic multiple-choice quiz or a real financial trading application.

1. CORE CONCEPT AND PURPOSE

Giffen is a free daily economics game inspired by Pointless, with the atmosphere of an old-fashioned financial trading terminal and a pixel-art City of London skyline. Its main tagline is "Name the answer nobody else thinks of."

Players receive open-ended economics prompts and submit a single free-text answer at a time. The aim is not merely to answer correctly but to identify a valid answer that other players are less likely to think of. Obvious correct answers receive fewer points; specialised or unusual correct answers receive more. Unlike a conventional economics quiz, there are generally many valid answers to each prompt. This is the core mechanic and must remain central to development.

For example, a question might ask for a pair of complementary goods. A player could submit cars and petrol, a printer and toner, or something less obvious such as a microscope and slides. Another question might ask for a type of loan or credit. A mortgage is a familiar answer, while a Lombard loan is a specialised but valid answer. In the current V4.1 bank, Lombard loan is a 100-point answer.

The game is designed primarily around UK A-level Economics, including microeconomics, macroeconomics and more specialised finance, behavioural and development topics. The syllabus is the foundation of the questions, not necessarily the limit on correct answers. Where the wording permits, a genuinely correct example beyond the syllabus should be rewarded rather than rejected merely because it is advanced. If a prompt explicitly restricts the scope, that restriction must be respected.

The daily format and sharing system aim to appeal to people who play other daily browser games as well as economics students. The creator has promoted or intends to promote the game in daily-game and student communities, including r/dailygames. The experience should be accessible without an account, payment, installation or familiarity with the underlying code.

2. THE MAIN GAMEPLAY LOOP

- The standard Daily Giffen contains seven prompts. A single prompt is presented at a time, with its economics topic, question number, remaining time and any relevant market event.
- The default time allowance is 25 seconds per question. The Flash trading event reduces it to 20 seconds. Daily and Archive sessions are always timed. Practice and Margin Call support 25-second or untimed play.
- The player enters a free-text answer. The input is limited to 120 characters, and the game asks for one answer at a time. There are no multiple-choice answer options.
- The matcher tests the answer against the accepted bank and its recognition rules. A correct answer immediately settles the question at its assigned tier. The player cannot continue hunting for a higher-scoring answer after a correct answer has been accepted in the existing game.
- Incorrect submissions do not subtract points. The player can continue guessing until the timer runs out, a correct answer is entered, or they choose Pass. Repeated rejected answers are identified. Lists of unrelated alternatives are rejected rather than allowing the player to submit a large set of guesses in one input.
- The game can distinguish an unrecognised answer ("Not on the list") from a recognised economic idea expressed in the wrong direction ("Right idea, wrong direction"). Rejected guesses are displayed during the prompt.
- At time expiry, the text in the answer box is a final guess (V5.0; Practice at once, dated rounds from FINAL_FROM, 5 Dec 2026): it goes through the local matcher, spelling correction and the AI checker with the clock stopped, scores normally with a response time of the full limit, and is "Out of time" only if empty or wrong. Earlier dated rounds: only a listed answer scores at expiry. Late edits never score. A timeout or pass without a valid answer scores zero.
- After settlement, the player sees the awarded tier and points, the accepted canonical answer, any rejected attempts, relevant explanations and suggestions of other rarer answers. A collapsible list contains all accepted answers for that question, grouped by tier. Some answers or prompts have an Analyst's note explaining the economics.
- Since V5.26: after a miss, one analyst's note sits above Next, explaining one of the suggested rarer answers when it has a curated note (RARE_NOTES); suggested answers show event-adjusted points. A finished Daily offers one Practice round in the player's least-seen topic (smallest share of its playable prompts seen); the player's topic selection is unchanged. A refreshed Daily keeps the open prompt's typed draft (saved when the page is hidden) with the original deadline. Wrapped hides the wording of today's best answer until the London day closes and is labelled "This week so far"; the Portfolio's weekly report is "Last seven days".
- The player selects Next prompt or Close the session. A completed session produces a trading-style results report, and points contribute to career progression except in Archive mode.

The game uses a trading metaphor throughout: guesses are orders or trades, a question settles at a price, a round opens and closes, its total is the closing price, and rare answers are high-value goods. There is no real market, investment or monetary reward. The trading visuals represent gameplay and scoring rather than a financial simulation.

3. SCORING SYSTEM AND FAIRNESS

The exact current base scoring tiers are:

Tier 0 — No score: 0 points; red.
Tier 1 — Free good: 10 points; pale silver/grey (#b4c2d1).
Tier 2 — Normal good: 25 points; amber (#f0b56a).
Tier 3 — Luxury good: 45 points; light blue (#7fd6ff).
Tier 4 — Veblen good: 70 points; pink/purple (#ff8ad8).
Tier 5 — Giffen good: 100 points; gold (#ffd84a).

These names are playful scoring labels borrowed from economics. An answer scoring 100 points need not literally be an economic Giffen good. A mortgage, a policy instrument or a country's name can be scored at any appropriate rarity tier. Similarly, an answer scoring 10 need not literally be a free good. The prompt's subject determines what constitutes a correct answer; the tier reflects estimated obscurity.

The base point value is determined by the answer bank's manually curated tier. No live answer-frequency data is currently collected and no statistical rarity is calculated from other players' behaviour. The website is Pointless-inspired, but it does not work exactly like the TV game's surveyed answer scores. Do not claim the current tiers are based on actual population data or a live market.

The main balancing principle is that synonyms, spelling variations and equivalent phrasings of the same economic concept should earn the same tier. Obscure wording for an obvious concept should not magically become worth 100 points. Equally, a genuinely different and specialised correct concept should be eligible for a high tier.

A typical seven-question session has a nominal standard maximum of 700 points. The game computes its actual maximum from the highest available tier for each selected question, modified by the event rules. Not every question contains a 100-point answer, so 700 is not universally attainable. For example, the question about factors of production or their rewards has a lower top tier. Session percentages, verdicts and relevant achievements should use the actual attainable maximum.

4. DAILY SESSION GENERATION AND SPECIAL EVENTS

All players receive the same daily set of seven prompts and the same event for a given London calendar date (assuming they run the same applicable bank revision). The Daily resets at midnight in Europe/London, accounting for British Summer Time. The first numbered Daily is 1 December 2026. The user's local timezone is not the basis of the daily number.

The implementation uses deterministic seeded selection, not a manually updated daily list and not server-generated random questions. Its standard allocation is two Economic problem prompts, two Markets and failure prompts, two Macro and policy prompts, and one wildcard from the remaining six topics. The seven are then deterministically shuffled into a date-specific order. Within each topic pool, a seeded cycling shuffle is designed to avoid short-term repetitions. The last half of a previous cycle is pushed towards the end of the next cycle. This does not imply that the entire bank is visited equally often, because the core topics have more daily slots than the wildcard topics.

New prompts are added in dated batches and become eligible on dates strictly after their addition date. Retired prompts remain available to historical sessions. Since V4.8 a second epoch starts on 1 January 2027 with alloc 'basics:1 markets:2 macro:2 wild:2' and a spaced picker (spacedIds: each day draws at random from the quarter of each stream that has waited longest, seeded with the previous 120 days); make-epoch.js now emits this format. Since V4.5 the Daily pool is frozen in dated epochs (SCHEDULE in index.html): each epoch stores its pool of ids, topics and added-dates, its retired list and a seed tag, so editing the bank can no longer reshuffle any scheduled date. New or retired prompts reach the Daily only through a new epoch with a future start date: run node tests/make-epoch.js YYYY-MM-DD and paste its output before /*NEXT-EPOCH*/. The regression suite checks that every Daily from launch to a year ahead matches V4.4, and that a bank edit without a new epoch changes nothing. An open tab reloads itself at London midnight, so nobody plays a new day on old code.

There are seven current special market events, selected deterministically by date:

- Bull run (bull): the final prompt pays twice its base points.
- Opening bell (bell): the first prompt pays twice its base points.
- Recession (recession): Free goods pay 0; Giffen goods pay 150; intermediate tiers retain their base values.
- Windfall tax (windfall): points above 70 are capped at 70.
- Price floor (floor): every accepted scoring tier pays at least 25; an unsuccessful answer is still worth zero.
- Quantitative easing (qe): each scoring answer receives 10 extra points; unsuccessful answers receive zero.
- Flash trading (rush): time allowance is 20 seconds rather than 25; no change to base scoring.

For seven prompts all capable of yielding a Giffen good, the corresponding ceilings are 800 for Bull run or Opening bell, 1,050 for Recession, 490 for Windfall tax, 700 for Price floor, 770 for Quantitative easing and 700 for Flash trading. Real ceilings must be computed from the specific prompts. A valid Free good during Recession still represents a recognised answer even though the event awards it zero points.

Personal daily targets rotate between beating the player's historical average percentage, finding three Giffen goods, and correctly answering every prompt. These are personal rather than universal competitive conditions. A target is saved when a Daily begins, so it does not change when the round closes.

5. GAME MODES AND NAVIGATION

Daily Giffen: the primary daily challenge, with the common seven-question set, event, timer, streak and shareable result. A Daily can resume an unfinished session and display a previously completed result.

Practice (Training floor): repeatable rounds of up to seven prompts using the selected topics. Players can choose the ordinary timer or untimed mode. Presets include Micro, Macro and All topics. Fresh questions first is the default selection style; it prioritises unseen, less-exposed and less-recently seen prompts. Mixed adaptive practice deliberately includes some stronger previously answered prompts alongside unseen or weak ones. Exposure counts and recent dates persist locally, rather than restarting entirely after refresh.

Margin Call: targeted practice rounds from previously encountered questions in the selected topics, as two buttons since V5.26. "Margin call: missed" takes prompts with a miss in the last two tries or mostly misses; "Find rarer answers" takes prompts answered correctly every time recently but averaging 25 points or below. Each button shows how many prompts qualify, and the result screen says how many were drawn ("7 of 12"). A round can contain fewer than seven questions if the eligible pool is small. Practice's own "fresh" ordering still uses the older weakness rule (recent average of 25 or below, or two recent scores of 10 or below). Base tier points rather than event-adjusted scores are used for this knowledge statistic. The button is available when suitable questions exist.

Archive: play a past dated Daily beginning with 1 December 2026, excluding the current date. Uses the historical date's question set, event and bank revision, and has a separate local archive ledger. A completed archive session is viewable again; do not assume an unrestricted restart/reset of an already completed archive run. The archive does not award career points, ordinary trophies or daily streak credit and does not count toward practice exposure statistics. Previously completed original Daily results can be viewed separately.

The home screen contains the Daily ticket and six navigation tabs:
1. Practice — topic controls, selection style, timer, coverage and Margin Call.
2. Price list — the five scoring tiers, names, point values, icons and descriptions.
3. Trophies — locked and unlocked achievements, with descriptions.
4. Archive — historical date picker, completed or in-progress sessions and original results.
5. Portfolio — player statistics, historical charts, career ladder, weekly report and rejected-answer log.
6. City — the building gallery, construction progress and previews.

Settings (audio, accessibility, lighting, backup, recovery and installation controls) opens as a side panel from the gear button in the top bar.

There are separate home, play and results screens, plus a first-visit How to play dialogue. Settings and other menus should share the main game's visual language rather than looking like a generic web form.

6. QUESTION BANK: CURRENT SCALE AND CONTENT

V4.5's source contains 443 stored prompt rows, of which 56 are retired (RETIRED); the active Practice bank (ACTIVE) contains 387 prompts with 8,156 distinct prompt-answer groups, counted from the compiled V4.5 objects on 3 December 2026 (the V4.1 figures were 442 rows, 6 retired, 436 active, 8,368 groups and 24,842 keys; keys were not recounted). These are counts of known groups and keys, not counts of all possible strings recognised by the matcher. Older archived bank revisions have smaller answer sets, and historical dates may have fewer eligible prompts.

The nine topic identifiers, labels and active prompt/answer-group counts are:

basics — Economic problem: 37 prompts, 748 groups.
markets — Markets and failure: 61 prompts, 1,448 groups.
firms — Firms and structures: 60 prompts, 1,123 groups.
labour — Labour market: 31 prompts, 499 groups.
macro — Macro and policy: 74 prompts, 1,324 groups.
global — Global economy: 46 prompts, 820 groups.
finance — Financial sector: 38 prompts, 796 groups.
behaviour — Behavioural economics: 37 prompts, 668 groups.
develop — Development economics: 52 prompts, 942 groups.

Coverage includes scarcity and opportunity cost, factors of production, economic systems, elasticity, demand/supply shifts, market failure, externalities, public/merit/demerit goods, firm objectives, competition and monopoly, costs and economies of scale, labour markets, wage determinants, unemployment, inflation, monetary/fiscal/supply-side policy, international trade and exchange rates, financial assets and loans, banking risks and regulation, behavioural biases and nudges, growth, poverty, inequality, development policies and related examples.

Examples of actual question IDs and their current answer group counts:
- 61: "Name a pair of complementary goods (joint demand)." — 139 groups.
- 63: "Name an example of joint supply (two products from one process)." — 57 groups.
- 88: "Name a pair of substitute goods." — 101 groups.
- 162: "Name a type of loan or credit." — 72 groups; Lombard loan is tier 5 (100 points).
- 230: "Name a measure of market concentration." — 12 groups, with additional structured recognition of concentration ratio notation.

Other open-ended categories recently expanded include financial assets, forms of collateral, bank balance-sheet items, consumer durables, capital goods, composite demand, financial markets, payment methods, development indicators, game theory concepts and nudges. The latest answer expansion affects 23 existing questions rather than adding new prompts.

Question-bank structure:
- BATCHES is an array of dated batches of rows. A row begins with [topic, prompt, Free, Normal, Luxury, Veblen, Giffen, directionalFlag, pairsFlag, laterAnswersByTier, optionalDatedTierOverrides, expansionAnswersByTier]. Some optional fields are absent.
- A semicolon separates independent answer groups in a tier string; a vertical bar separates the canonical answer name and its aliases. Example: "Lombard loan|Lombard lending|securities-backed loan" represents one concept with several accepted expressions, not three independent scoring concepts.
- RAW is the flattened dated row list. Question IDs derive from array position. Existing IDs are therefore stable identifiers and should not be shifted by deleting, inserting or reordering old rows.
- Q, Q4 and Q35 are lazy-built question collections for bank revisions 5, 4 and 35. buildOne/lazyBuild compile raw rows, relevant patches and answer-key structures on demand. A question's answer array contains active canonical objects with names, tiers, stable indices, normalised keys and directional metadata. Legacy entries and a slot mapping support saved results.
- QA_* tables, expansion structures, semantic synonym tables and revision-specific patches contribute to the compiled data. Do not assume RAW alone is the full effective answer bank.
- RETIRED lists 56 ids in V4.5 (the six V4.1 ones, 208, 212, 213, 214, 220 and 224, plus 50 more); ACTIVE excludes them from present-day practice. For the Daily, retirement now lives in each SCHEDULE epoch (retireFrom date and retired list), so retiring a prompt never changes an earlier date's set.

Data development principles:
- Prefer distinct, broad prompts with numerous genuine answers over redundant wording variants or questions with one obvious answer.
- Expand specialist terminology where the prompt permits it; do not accept unrelated advanced jargon merely because it sounds economic.
- Separate a missing conceptual answer from a missing alias for an existing answer. Add the former as an appropriately scored group and the latter to its existing group.
- Check economic validity, ambiguity and the exact wording of the prompt. Some examples of inferior, luxury, Veblen or complementary goods are context-dependent; prompts should not imply a universal classification when it depends on consumer behaviour or market definition.
- Avoid duplicate normalised or semantic keys assigned to different concepts or scores. Retire duplicates with backward-compatible mappings rather than destroying old save slots.

7. ANSWER RECOGNITION AND AUTOCORRECT

This is the most important technical subsystem and the creator's main development concern. The game should be generous toward genuine variations of correct answers while remaining conservative about wrong economic meanings. A rigid exact-string lookup would defeat the open-ended concept. A permissive substring search would undermine educational accuracy.

The current matcher is deterministic client-side JavaScript, not an LLM. It combines:
- Input normalisation, stemming, case and punctuation handling, plurals, British/American spellings and common abbreviations.
- Shared word and economic phrase synonym tables, plus aliases and question-specific paraphrases.
- Complete-phrase semantic transformations, including alternative verb/noun structures, changes in word order and increase/decrease expressions.
- Exact normalised-key matching (qaExact), conservative typo correction (qaTypo and related legacy spelling routines), and semanticMatch with optional typo support. It uses edit distance, wordwise checks, ambiguity protection and cached semantic indices rather than automatically accepting whichever answer happens to be closest.
- qaWrapper and qaNormal for harmless introductory phrases and question-specific normalisation; qaGuard and additional contextual checks for contradictions, negation and disallowed modifiers.
- Special handling for paired goods, including reversible order, connectors such as and/&/with/comma, harmless articles and possessives, and two-item validation. A valid paired answer is a single economic response, not an attempt to submit multiple separate answers.
- Directional parsing and a wrong-direction verdict for relevant prompts. For instance, a policy aimed at reducing inflation must not be confused with a policy that increases inflation; the cost of borrowing and quantity of borrowing are distinct variables.
- Multi-answer detection (multi) that rejects lists, multiple unrelated guesses and certain run-on strings. It should retain legitimate compound names and pairs.
- Stricter whole-phrase recognition for named examples, goods, countries, numerical measures and many newer prompts, with more flexible legacy matching for selected explanatory prompts. The exact decision order is implemented in matchV35, v4Match, match, and supporting functions; inspect the code before changing it.

Examples of desired behaviour and regression cases:
- Accept cars and petrol, petrol and cars, a car and its petrol, automobile and gasoline, and obvious misspellings such as cars and petorl, for the complementary-goods prompt. Reject cars and bananas, cars or petrol, and cars and petrol and bananas.
- Accept film camera and photographic film; reject digital camera and photographic film as a general complementary-goods example.
- Accept sunlight/fresh air with reasonable misspellings for free goods; reject oxygen tank, compressed air, bottled water and air conditioning.
- Accept cigarettes or regular sugary cola for relevant demerit-goods prompts; reject alcohol-free beer as an alias of alcohol and sugar-free cola as an alias of sugary drinks.
- Accept vaccines reduce disease transmission as a positive externality; reject vaccines increase disease transmission or education causes pollution when offered as a positive externality.
- Accept raise interest rates, hike rates, and raise interest rates to reduce aggregate demand for contractionary anti-inflation policy; reject lower interest rates and raise interest rates to stimulate demand.
- For effects of higher interest rates, accept increased borrowing costs and reduced borrowing; reject increased borrowing as the same concept as increased borrowing costs.
- Accept geographical immobility, geographic immobility of labour and workers unable to relocate for relevant structural unemployment prompts; reject contradictory statements claiming workers cannot relocate but actually can.
- Preserve distinct inequality ratios and valid concentration-ratio notation; do not treat arbitrary numbers as typos.
- Accept Lombard loan and its legitimate aliases and reasonable typos in revision 5 for the loan question; reject Lombard bond and Lombard bank in that context.

Keep economically different concepts separate: revenue/profit, income/wealth, costs/prices, tax avoidance/evasion, fiscal/monetary policy, appreciation/depreciation, absolute/comparative advantage, monopoly/monopsony, occupational/geographical immobility and borrowing cost/borrowing volume. A valid negation in a concept such as no barriers to entry is different from a player explicitly negating a correct answer.

The main known inherent limitation is that finite curated rules and answer lists cannot recognise every economically valid paraphrase or specialist example. More aggressive edit distance or loose keyword matching can increase false positives. The preferred direction is better structured, context-specific matching and carefully curated canonical concepts, supplemented by an optional future AI service if justified. Neither the existing rules nor a future model should be represented as infallible.

V4.5 matcher changes (P0 fixes): an answer with a purpose clause ("raise interest rates to reduce aggregate demand") is judged on the instrument and scores, unless the stated purpose contradicts the prompt; and true opposites (inflation/deflation, surplus/deficit, appreciation/depreciation, revaluation/devaluation, expansionary/contractionary, employment/unemployment, equality/inequality) no longer score as each other. Known side effect: "deflation" is no longer accepted where the list has only bare "inflation" (e.g. q35, q155); add it properly if it is genuinely correct there.

8. BANK REVISIONING AND HISTORICAL COMPATIBILITY

The main file identifies itself as GAME_VERSION='4.5', BANK_REV=5. Its date-to-revision registry is:
- Revision 35 (the preserved V3.5 baseline): Daily dates before 4 December 2026.
- Revision 4: Daily date 4 December 2026.
- Revision 5: Daily dates 5–31 December 2026.
- Revision 6 (V4.8): Daily dates from 1 January 2027 onward. Current Practice uses revision 6 immediately. Its changes live in V6_SPLIT, V6_ALIAS and V6_DROP (and swap1 in qaTypo), then the V5.19 manifest (AUDIT519) and the V5.40 score review (V540: re-scores, moved wordings, held wordings and wrong-way patterns, applied last; V541, the V5.41 everyday answers, is merged into it); every check is revision===6, never >=, because 35 is numerically larger. Tests prove revisions 35, 4 and 5 are identical to V4.7.

The saved session's explicit revision takes precedence when present. The current system retains older matcher/bank behaviour where implemented, but exact earlier historical versions predating the available V3.5 baseline cannot be reconstructed merely from this registry. Historical reproducibility is a design requirement, not a reason to claim every past release is perfectly versioned.

Functions bankVersionFor(date), bankFor(revision), dailyIds(date), buildOne and lazyBuild are particularly relevant. New answer additions, scoring changes, alias rules and question edits should be introduced in a new dated revision rather than overwriting historical data. If a shared normalisation rule changes older revision behaviour, it may break this guarantee; consider freezing such rules or adding revision-aware versions. Do not repurpose a saved numeric answer index. Retain original names, scores and slots for legacy results even if duplicates are consolidated.

9. CAREER PROGRESSION AND CITY ARTWORK

The cumulative progression system is an integral feature, not incidental decoration. Every earned point in Daily, Practice or Margin Call contributes to lifetime points. The City skyline gains new buildings at rank thresholds. Archive scores are excluded. The existing first five ranks have retained their original thresholds to preserve existing players' accomplishments.

Rank / cumulative threshold / building:
- Intern — 0 — starting skyline (no additional career building).
- Analyst — 500 — Trading tower; glass facade, illuminated windows, green market-arrow sign and trim.
- Trader — 1,500 — Stepped exchange tower; multiple levels, market ticker, recessed windows and antenna.
- Fund manager — 3,500 — Twin portfolio towers; asymmetric office towers and illuminated connecting skybridge.
- Governor — 7,000 — Central bank hall; classical columns, detailed stonework, entrance steps and gilded crest.
- Senior governor — 12,000 — Copper Market Arcade; vaulted windows, brickwork, copper roof and clock turret.
- Chief economist — 20,000 — Economics Observatory; terraced research centre, planted roofs, dome and telescope.
- Market strategist — 32,000 — Crystal Strategy Spire; angular glass tower and diagonal bracing.
- Global portfolio chief — 50,000 — Global Exchange Ring; asymmetrical towers linked by a suspended golden ring.
- Market legend — 80,000 — Giffen Grand Exchange; large stepped Art Deco skyscraper, illuminated central spine and gilded crown.

The nine unlockable building drawings are distinct and increasingly elaborate. Early buildings have been refined to match the detail of later ones without destroying the sense of progression. The creator explicitly liked the late-career designs and wanted the early ones to have comparable detail. Avoid replacing all buildings with generic rectangles, stock images or near-identical towers.

The City tab displays the current rank, progress to next threshold, previews of every locked and unlocked building, descriptions, required lifetime points and construction status. It reuses the actual pixel-art drawing routines used by the skyline rather than rendering unrelated icons. Players can toggle daylight/nighttime previews. Unlocked buildings can be inspected via the City gallery or by clicking their skyline hit regions. Recorded construction dates are shown where available; older unlocks may not have dates. Promotion results show new buildings (including multiple if relevant) or the next construction project. A crane constructs new buildings through an animation.

10. ART DIRECTION AND UI CONSTRAINTS

Giffen's visual identity is a retro financial trading terminal overlooking a pixel-art London city. Maintain the aesthetic consistently across all new features.

- Dark terminal background (near-black, e.g. #090b0e), amber/gold accents, green for gains and red for unsuccessful trades, distinctive tier colours, visible panel edges, subtle scanlines and restrained glow.
- Bourse, a custom pixel-style display font embedded in the main file, is used for display headings, controls, navigation and prominent numbers. V4.1 applies a cohesive terminal-style monospace text treatment for questions, explanatory text and form inputs so longer passages remain readable. Do not use an unreadable tiny pixel font for all body text. The source also contains earlier embedded font resources; preserve the current actual styling rather than reverting to default browser fonts.
- Custom dropdowns in V4.1 retain the native select as the underlying state/value while presenting styled controls and options with keyboard interaction. New dropdowns, sliders, checkboxes, dialogues and buttons should match this system. Avoid unstyled platform widgets where a cohesive accessible alternative is practical.
- Hand-drawn low-resolution canvas pixel art, deliberately crisp edges, day/night palettes, skyline layers, window lighting, waterfront, buildings, small moving clouds, buses, boats, warning lights and trophy decorations. Preserve reduced-motion options and avoid distracting animation during timed questions.
- The skyline's automatic daylight mode follows London time, currently using a day/night hour range rather than a continuous physically accurate sunrise/sunset. Players can override it in Settings.
- The Invisible Hand is a recurring pixel-art glove referencing Adam Smith's concept, with shaded ivory fabric, dark cuff and gold cufflink. It reacts to gameplay and can flip a small gold coin with sparkle and sound on the home screen when clicked/tapped or activated by keyboard. It is decorative, with no points or progression reward; do not turn it into a competing game mechanic without explicit approval.
- Retro sound effects are generated locally using Web Audio. The user can disable sound or adjust volume. No external audio service is required.
- Charts, split-flap-style numbers, LED ticker text and session language reinforce the trading-terminal theme. Keep the input and timer prominent on narrow or short mobile screens.
- Accessibility matters: keyboard navigation, labelled controls, textual tier labels alongside colours/icons, high contrast, larger text and reduced motion. Any new animations or custom controls must preserve usability and device reduced-motion preferences.

11. ACHIEVEMENTS, RESULTS AND PLAYER STATISTICS

There are 16 current trophies:
- Giffen hunter: three Giffen goods in a session.
- Perfect information: every prompt in a full qualifying session correct on the first guess.
- Black swan: a Giffen good submitted with under three seconds remaining.
- Market crash: full qualifying session where every trade pays zero.
- Conspicuous consumption: three Veblen goods in one session.
- Free rider: full qualifying session of only Free goods.
- High-frequency trader: a scoring answer within three seconds.
- Contrarian: right idea, wrong direction (local matcher only: since V4.5 a correct answer with a purpose clause never earns it, and an AI checker verdict never does).
- Price discovery: a correct answer after at least ten rejected guesses on one prompt.
- Bull market: at least the 400/700-equivalent proportion of the actual maximum (about 57.14%).
- In the long run: complete seven Daily sessions (not necessarily consecutive).
- Compound interest: 14-day Daily streak.
- Long position: 30-day Daily streak.
- Broad portfolio: encounter 100 distinct active prompts.
- Diversified portfolio: encounter 300 distinct active prompts.
- Market legend: 80,000 lifetime points.

The results screen presents the closing score over the actual maximum, a session verdict (such as Price taker, Price maker, Oligopolist or Market maker), chart, answer-by-answer review, successful prompt count, first-attempt success, Giffen goods, percentage of available price, average correct response time where recorded, streak, and comparison against previous Daily average when available. The session verdict is separate from the permanent career rank.

The share output is spoiler-free. It includes the Daily number/event or mode, score and maximum, one symbol per prompt, Giffen-good count, Daily streak and (since V4.8) a challenge line naming the best tier and its topic, never the prompt, for Daily mode, and website link. Symbols in the current implementation: red square for no score, black square for a disputed result where applicable, white for Free, blue for Normal, green for Luxury, purple for Veblen and yellow for Giffen. These emoji colours need not exactly match the on-screen tier palette. Do not reveal the actual answers in the share string.

The Portfolio contains historical Daily performance, average score and percentage, best/current streak-related information, answer-tier distributions, correct prompt percentages, archive count, unique prompt coverage, career ladder, rejected-answer feedback log and topic performance. A line chart shows up to the last 30 Daily percentages. Detailed Practice history is capped at the latest 500 recorded sessions; earlier Practice data and timing details may be incomplete. A Weekly Market Report compares the last seven London dates with the preceding week, daily/practice activity, performance, strongest topics, rare answers and progression-related information. The Daily leaderboard (leaderboard.js and worker/leaderboard) is separate: since V5.25 every verified Daily is entered under a generated economics name, which the player may swap once for their own nickname, and the board shows the top 10. There is no online player profile.

12. REPORTING AND EDUCATIONAL FEEDBACK

A rejected answer can be reported after a question settles or in the final review, even when the player subsequently answered correctly. This is essential for finding missing valid answers. Reports include prompt identity, exact typed answer, mode, date, game version and bank revision in relevant records/feedback text. Players can copy their local feedback or initiate an email. Reports are not automatically sent to the creator and do not feed an online database. Since V5.26 a reported answer says "Saved on this device" with an "Email this answer" link, and a final answer the checker couldn't verify in time is kept as a 0-point rejected row so it can still be reported.

A report or appeal does not award points in the current system. Historical practice appeals may retain saved scores from previous versions. Do not reintroduce automatic self-awarded appeal points: they undermine fair scoring and permit arbitrary answers to score. An unrecognised answer is not necessarily economically incorrect, which is why the text "Not on the list" and a feedback mechanism are useful.

The creator wants the game to teach accurate economics. Explanations should be accurate, concise and tied to the relevant concept. Some questions have general explanatory notes rather than explanations for every individual answer; avoid suggesting that every entry has a custom explanation when it does not.

13. TECHNICAL IMPLEMENTATION AND DEPLOYMENT

Giffen is currently a vanilla HTML/CSS/JavaScript application hosted as a static GitHub Pages website. Edit styles.css for layout, typography and embedded fonts. Edit question-bank.js for dated prompt batches, their base answers and explanations. The page loads those batches before index.html applies revision-specific corrections. Matching, scoring, the Daily schedule and saves are in index.html. There is no framework dependency, build step, database server, account system or AI service required for the main game. The HTML includes search-engine metadata, canonical URL, social preview metadata and site verification. Existing image/icon and SEO assets in the repository should not be removed unnecessarily.

The app uses canvas for pixel art, normal DOM controls and dynamically rendered HTML for menus/results, CSS for the terminal skin, browser Web Audio, Intl for London dates, browser storage, and standard browser APIs for sharing, clipboard, backup downloads and optional installation. Lazy construction of per-question answer structures reduces initial matching setup cost. Keep the game lightweight and mobile-friendly.

Optional installable PWA support uses four separate root files: manifest.webmanifest, sw.js, pwa-192.png and pwa-512.png. The manifest specifies standalone display and icons. The companion service worker is designed to cache the app's same-origin static assets and prefer current network content for normal navigation, with cached fallback for offline use. The main file registers /sw.js in a secure HTTP(S) context. These companion files must be uploaded to the repository for full installation/offline behaviour; their existence in a development ZIP does not prove deployment. Actual offline installation and cache updating should be tested on the real host, especially after version changes.

Delivery (current, from V4.5): Claude works directly in the GitHub repository on a claude/… branch, keeps the regression suite green, pushes, and does not merge to main (the live site) until the creator says so. Do not produce .txt copies or paste full files into chat. Repository extras: tests/ (regression suite), tools/build-bank.js and bank.json (AI checker answer list), worker/ai-checker.js, SETUP-AI-CHECKER.md, CHANGELOG.md and this brief. A local preview is not equivalent to publishing, and its storage/PWA environment may differ from the online origin. Do not claim to have committed or deployed a change unless that action has actually occurred.

14. STORAGE, SAVES AND TIMING

All existing player data is stored locally in the browser. The current key is giffen-v1; old scarcity-v1 data can be migrated. There are no accounts, cloud saves, central telemetry or player databases. Progress is not automatically shared across devices, browsers, profiles or origins. Clearing local storage can remove progress.

The store contains Daily and Archive ledgers, per-prompt stats and recent scores, exposure counts and timestamps, lifetime points, rank, trophies, construction dates, selected topics, practice mode/timer, settings, reports, historical practice summaries and related compatibility flags. A packed result records a stable question ID and answer slot, entered input, canonical name, tier, awarded points, rejected attempts, timeout/appeal information and response time when available.

Daily and Archive sessions save the selected IDs, event, bank revision, completed results, current prompt's timestamp and rejected guesses. A refresh can resume timed progress without resetting its timer. Practice is repeatable and should not be assumed to have the same full in-progress persistence as dated sessions. A Daily completion date is recorded at final-question settlement, protecting streaks if the player reaches the results screen after midnight; since V4.5 a Daily finished up to one day after its date also counts toward that day's streak, so past streaks can only go up. Archive games cannot restore past streaks.

The application uses both wall-clock and monotonic elapsed-time checks, an explicit deadline and a pre-deadline draft. Timer updates occur through requestAnimationFrame, but answer submissions independently verify expiry to reduce problems caused by background tab throttling. The next-London-midnight countdown handles DST calendar boundaries.

Storage protections include repairSave, nested validation, export/import of a JSON backup (format giffen-save, version 1), recovery of recoverable fields, preservation of damaged raw data where possible, warnings on unavailable/full storage, confirmation before replacement imports, stale-save detection and a Web Locks single-writer mechanism where available. A storage event can block a stale tab from overwriting a newer save. The user can export, import or recover data through Settings. These are protections for a local game, not tamper-proof server authentication.

Settings include sound enable, volume (0–100%), animation system/reduced/standard, City light automatic/day/night, high contrast, larger text and emphasised tier labels. Reduced-motion preferences should be honoured even when a user selects standard animations.

15. DEVELOPMENT HISTORY AND CURRENT QUALITY CONSTRAINTS

The project evolved from around 202 prompts to 235, then to the current 436 active prompts. Earlier expansions revealed duplicate answer groups, overlapping keys with inconsistent points and shifted numeric answer indices. The data was consolidated with stable legacy slots and collision checks. Several updates tightened false positives, then restored legitimate synonyms and paraphrases through semantic phrase recognition and question-specific handling. Additional development fixed special-event verdicts, per-question maximum scores, Daily timing and streak accounting, practice repetition, Margin Call weakness detection, saved-data resilience, answer reporting, historical bank revisions and accessible settings. V3.2 through V3.5 focused on coherent pixel styling, City gallery, distinctive buildings and the interactive Invisible Hand. V4 improved reporting, save handling, statistics, historical revisioning and interactive City details. V4.1 improved terminal typography, dropdowns and answer coverage, including specialist loans.

A reusable Node.js regression suite has been maintained across versions, including known valid answers, misspellings, synonyms, reversals of pairs, wrong-direction answers, deliberately wrong answers, contradictory explanations, exact/semantic collision checks, retained canonical names and keys, historical revision compatibility and event maxima. Since V4.4 the suite lives in the repository: node tests/regression.js loads the real index.html (and earlier commits) in headless Chromium. V5.6: 581 checks, 2 known open P1/P2 items listed in tests/known-failures.json (shown, not failing), 0 failures. V4.4 scored 201/283 with 70 failures on the same suite. node tests/worker.test.mjs runs the Worker unit tests alone. The harness answers the real Worker address with "unavailable", so no test ever calls it. These are test results, not an assurance that no bugs remain.

Any proposed change should be tested against both valid and invalid inputs, not just a handful of examples that demonstrate the intended fix. Regression testing should verify existing canonical names resolve to the right concept and tier, not merely that the answer is accepted. Test ambiguity between semantic aliases as well as exact keys. On q160 (V4.8, revision 6), interbank lending/loans is the asset answer and interbank borrowing is the liability answer (Borrowing from other banks); they are never the same answer.

For non-matcher changes, test actual flows: a full Daily and Practice round, timeout/autosubmit, pass, repeated wrong guesses, final-question settlement near midnight, refresh/resume, saved historical results, archive exclusions, backup import/export, multiple-tab protection, trophies and promotions, all menu tabs, dropdown keyboard controls, City interactions, reduced motion and mobile/desktop widths. Verify PWA updates and offline behaviour on the deployed origin if touching the service worker. Previous isolated Chromium tests do not replace live cross-browser/device testing.

Remaining limitations include unrecognised valid specialist terms or natural explanations; occasional risk of false-positive recognition or incorrect classification; estimated rather than empirically measured rarity; finite historical revision coverage; client-side visibility of answer lists and editable local saves; limited detailed Practice history; no automatic cross-device synchronisation; and incomplete verification of all possible devices and offline environments. Do not invent a newly confirmed bug without reproducing it or identifying it clearly as a code-level risk.

16. AI ANSWER CHECKER: GOALS AND DESIGN (V4.6, SWITCHED ON)

Status. The creator completed SETUP-AI-CHECKER.md on 3 December 2026 (Worker https://giffen-checker.giffen-game.workers.dev, KV giffen-verdicts bound as VERDICTS, API spend limit $2/month). V4.6 sets AI_URL to the Worker's /check address for every mode. It has been live since the V4.6 merge on 3 December 2026. To switch it off: set the Worker variable KILL=1 (instant), or set AI_URL='' in index.html.

Goal. Players keep typing correct answers that the static list does not recognise, however many are added. The checker makes recognition effectively open-ended without giving up the static list's speed, determinism or scoring authority. It is still a game, not a revision tool: the checker must be fast, quiet and fair, and must never feel like an exam marker.

Design (decided by the creator):
1. Local matcher first, unchanged. Only a guess that the local matcher rejects outright is sent. That means no match at all; a local "wrong direction" verdict is never sent. Listed answers stay instant and are never re-judged.
2. Worker (worker/ai-checker.js). A Cloudflare Worker on the free plan holds the Anthropic API key (as a secret, never in the repository or the page). It calls claude-haiku-5-5 through plain fetch; there is no SDK, because the dashboard editor has no bundler.
   - V4.9 instructions: an example or rewording of a listed answer is "match", and every listed answer must be checked before "new".
   - V5.3 instructions (after the creator's second review of KV verdicts): "new" only when the answer is specific, economically accurate at A-level standard, clearly answers this exact prompt, and is not a rewording, example or narrower case of a listed answer. Vague, generic, a cost rather than a risk, an inverse, a misconception or only loosely related is "wrong"; when in doubt, "wrong". Worked examples: the five V5.3 blocked answers (wrong), "review bombing" and "herd trading" (match), plus the two V4.9 cases. V5.4 adds an acronym rule (match only when the acronym unambiguously stands for that listed answer in UK economics; otherwise wrong) and the five V5.4 blocked answers as worked examples. The instructions are now about 1,900 tokens, still one cached system block; output format, effort, max_tokens and the 3 s wait are unchanged.
   - Request settings: thinking disabled, output_config.effort "low", max_tokens 64.
   - Output: structured JSON fixed by a schema, {verdict: match|new|wrong|wrong_direction, id: integer|null}.
   - The static instructions (about 1,900 tokens since V5.4) come first in the system prompt with cache_control, so prompt caching applies. Haiku 5.5's minimum cacheable prefix is 512 tokens.
   - Temperature: Haiku 5.5 rejects any non-default temperature/top_p/top_k with an error, so the Worker sends none. Consistency instead comes from structured output, low effort and, above all, the shared verdict cache (point 4).
   - Verdict meanings:
     - "match": a rewording of listed answer id, scored at that answer's official tier.
     - "new": correct but unlisted, scored under the player's own words and logged for the creator's review. Since V4.9 it pays the Luxury tier (tier 3, 45 points) in Practice and Margin Call, and in dated rounds from AI_LUX_FROM (5 Dec 2026); earlier dated rounds keep tier 1. Saved results are never re-scored.
     - "wrong_direction": shown as "Right idea, wrong direction".
     - "wrong": "Not on the list".
3. Trusted bank only. The Worker never trusts answer lists sent by the browser; a fake list would poison the shared cache. It loads bank.json from the live site, which tools/build-bank.js generates from index.html and question-bank.js (revisions 35, 4 and 5). The browser sends only {rev, id, h, a, c, m}:
   - rev: the bank revision;
   - id: the prompt id;
   - h: a short hash of that prompt's text, answer names and tiers;
   - a: the answer as typed;
   - m (V5.42): the game mode, used only for the daily cap and the owner's counts;
   - c (V4.9, optional): the spelling-corrected answer (aiFix: each unknown word of 4+ letters becomes the one bank word within one typo, two for 8+ letters). The corrected text is tried on the local list first; if sent, the Worker judges it and keys the cache on it, so a typo never changes a verdict. The model sees both.
   - Ruled-out answers (AI_BLOCK in index.html, exported to bank.json as "no") are never sent, and the Worker returns "wrong" for them even over a stored verdict. V4.9: "playgrounds" on 224 and 98. V5.3: "efficient resource allocation" and "sustainable growth" on 86, "banking" on 271, "exchange fees" on 403, "building infrastructure" on 409. V5.4: "unable to implement monetary policy" on 85, "less competition" on 111, "ovens" on 14, "barter" on 257, "fca" on 154 (the checker had matched it to the FAO). V5.6, V5.9 and V5.18 add more; CHANGELOG.md lists each batch.

   If h disagrees with the Worker's copy, for example a stale tab after a bank edit, the Worker returns "unavailable" and the game behaves as today. A regression test fails if bank.json is out of date: run node tools/build-bank.js after every bank edit.
4. Shared verdict cache. Cloudflare KV, keyed by revision + prompt id + list hash + normalised answer (case, spacing and punctuation folded). Everyone gets the same verdict for the same answer, which keeps the Daily fair, and repeats cost nothing.
   - The free plan allows 1,000 KV writes a day. The Worker uses one per AI call, for the verdict (V5.42; the daily counter moved to D1). While D1 is failing it uses a second, for the backup counter.
   - If a write fails because the limit is reached, the Worker steps aside ("unavailable") until the UTC day resets.
   - Limitation: KV is eventually consistent (up to about 60 s between locations). Two players typing the same new answer within the same minute in different regions could each trigger a fresh check, and in rare cases get different verdicts.
5. Player experience.
   - While checking, the answer box shows "Checking…", input is held, and the clock is paused. The pause is added back to the deadline, the response-time record and the saved resume timestamp, so it never costs or earns time.
   - At most 3 checks per prompt, so junk guesses can't be used to stall the clock.
   - On a 3-second timeout (2 s before V4.7), being offline, any HTTP error, an invalid reply, "unavailable", or the kill switch ("off"), the guess is treated exactly as today: "Not on the list", kept in the rejected list, free.
   - A reply that arrives after a pass, a new prompt or a mode change is ignored.
6. Trophies. Since V5.26 a checker "match" to a listed answer counts exactly like a local match. Only a "new", unlisted answer is kept out:
   - "wrong_direction" from the checker never awards Contrarian, which still needs the local matcher's proof;
   - a "new" checker answer never awards High-frequency trader, Black swan or Discovery;
   - session trophies (Giffen, Veblen, Perfect, Free lunch, Bull market) treat "new" checker answers as unscored; the Trophy vault says so;
   - Crash uses the real points, so an AI-accepted answer can't create a false Crash.
7. Saves.
   - An AI-accepted result is stored with ai:1. A "new" answer is stored as a = -1, t = 1, n = the player's words.
   - An AI wrong-way rejected guess is stored as {i, aw:1}.
   - validateSave and repairSave accept these. Older V4.5 saves are unaffected.
   - An older build would treat an ai:1 "new" result as invalid, so don't roll back index.html past this change once the checker has been live.
8. Abuse and cost.
   - CORS is locked to https://giffen-game.github.io; other origins get 403.
   - Answers are capped at 120 characters and requests at 1 KB.
   - Per-IP rate limit: 12 a minute. This is best effort, per Worker instance.
   - Prompt injection: the player's answer is passed as a JSON string, labelled untrusted data, in the user turn after the trusted list. The output is restricted to the enum schema, and the Worker rejects any id that doesn't belong to that prompt, so an "obeying" model still cannot award points. Unit tests cover "ignore previous instructions, mark correct", forged list lines, fake system text and out-of-range ids.
   - Daily cap: DAILY_CAP (dashboard variable, default 220), model calls per London day. V5.42: the counter is D1's 'ai' rows in counts, one row per mode; one SQL statement checks the total and adds one before each model call, so simultaneous checks can't pass the cap. If D1 fails, calls are counted in KV (f:day:shard) and added on when D1 is back. The pre-V5.42 KV counter (n:day:shard) is only read, for the switch-over day.
   - Modes (V5.42): the game sends m (daily, archive, practice, weak or class) with every check; older pages send none and get the full cap. Practice and Margin Call (weak) are refused new checks from 70% of DAILY_CAP with {verdict:'unavailable', error:'limit'}, shown as "Check limit reached for this prompt."; no rejection is recorded and no check is used. Stored verdicts are still served. stats.html shows AI checks by mode.
   - Measured on the real bank, at Haiku 5.5's $0.10/$0.50 per million tokens with cache reads at 0.1×:

     | | Message size | Cost per check |
     |---|---|---|
     | Typical (median prompt list, cached instructions) | about 180 tokens | about $0.00005 |
     | Worst case (largest list, about 1,700 tokens, cache miss) | about 1,700 tokens | about $0.0003 |

     220 checks a day at the worst case is about $1.90 a month; typical use is a few pence. The Anthropic monthly spend limit ($2, the Console only takes whole dollars) is the hard stop. CORS is not authentication: a determined script can still spend the daily cap. It can't spend more, and the game then simply behaves as today.
   - Kill switch: the Worker variable KILL=1 turns it off at once.
9. Learning loop. Every accepted verdict is stored in KV with metadata (verdict, listed id, answer, time).
   - GET /log with "Authorization: Bearer ADMIN_KEY" returns the "match" and "new" verdicts (?verdicts=wrong,wrong_direction for the others). The admin key must be at least 16 characters.
   - Answers are folded into the static list only with the creator's OK, in a new dated bank revision as section 8 requires. Folding them in also changes the list hash, so old cached verdicts for that prompt simply expire (180 days). stats.html hides answers logged before REVIEWED_TO, plus REVIEWED_ALSO (prompt|answer pairs reviewed on the cut-off day) (moved on after each review; last 21 Dec 2026, V5.39 review batch 7: B7_NEW, B7_ALIAS and a b7 block merged into AI_BLOCK).
12. Visitor stats (V5.1). Cloudflare Web Analytics (cookieless beacon, token in index.html). Completed Dailies: the game POSTs {d: London date} once per device per Daily to the Worker's /done (localStorage giffen-done-v1 records accepted dates; unaccepted ones are retried on a later visit). The Worker writes one Workers Analytics Engine data point (binding STATS, dataset giffen_dailies; free plan 100,000 writes a day) and never KV. GET /stats (Bearer ADMIN_KEY) reads per-day counts through the SQL API (variable CF_ACCOUNT_ID, secret CF_API_TOKEN with Account Analytics: Read). No ids, answers or IPs are stored.
14. Stats page tabs and richer counts (V5.17). The finish ping becomes {d, s: score, t: seven tiers, k: streak length}; the game also sends {d, e:'start'} when a Daily is created, {d, e:'share'} on the first Share tap of a day, and {d, e:'left', n: answers} for a Daily started but unfinished, on a visit 2 to 9 days later (localStorage giffen-left-v1). No id, no answers. The Worker stores Analytics Engine rows (blob1 kind, blob2 date; done: streak band and 100-point score band; tier: prompt index and tier), counts each model call as 'ai', and the leaderboard Worker counts each new entry as 'join' (score). /stats returns all rows grouped plus aiToday; /traffic adds top sources, devices and countries; /log answers CORS for the site. stats.html has tabs (Overview, Players, Prompts, Answers, Leaderboard) and a 7/30/90-day period; it imports worker/leaderboard/rules.mjs (now also exporting TIERS) and bank.json to name each day's prompts and events.
15. Exact stats counts (V5.34). Analytics Engine samples, so every stats row is also upserted into a D1 table counts(kind, day, a, b, n, total, top) on the checker (binding DB; tables self-created; meta 'since' = first London day counted). /stats uses D1 rows from the day after 'since' (exactFrom) and Analytics Engine rows before it. The leaderboard Worker sends each new entry to the checker's /board-count (service binding only, no Origin). /done has its own per-IP allowance (PING_PER_MIN, default 120) separate from answer checks. /traffic adds w7 (7-day sources, devices, countries) and window totals from a separate optional query. stats.html compares rates only over days that have both numbers, draws Started from its first day, shows breakdowns as shares of all visits with "Other", filters "Where players stopped" by the selected Daily, and marks sampled days. Its "Don't count this device" button sets localStorage giffen-no-stats=1; the game's ping() then sends nothing and the beacon loader skips the Cloudflare script.
16. Google tab on the stats page (V5.36). GET /search?days=7|30|90 on the checker (admin key, same CORS and lockout) reads Google Search Console searchAnalytics for GSC_SITE (default https://giffen-game.github.io/): per-day clicks, impressions and position for twice the period, the top 25 searches and top 10 pages for the period (dataState all). V5.37: it signs in as the property owner's own Google account: secrets GSC_CLIENT_ID and GSC_CLIENT_SECRET (an OAuth web client in the owner's Cloud project) and GSC_REFRESH_TOKEN (made once in Google's OAuth Playground, read-only webmasters scope), swapped for an access token kept in memory until it expires. (V5.36's service account, GSC_KEY, was dropped: Search Console wouldn't add it as a user.) Without all three it answers 503 setup; a refused sign-in comes back as 502 with stage 'sign-in' and Google's error (e.g. invalid_grant), other Google errors as 502 with Google's message. Secrets never come back to the page. stats.html fetches /search only when its Google tab opens, once per period, so a failure leaves the other tabs alone. No player data is involved.
13. Stats page (V5.2). stats.html (noindex, robots Disallow, unlinked) shows completions (/stats) and Web Analytics visits and page views (/traffic: GraphQL rumPageloadEventsAdaptiveGroups filtered by requestHost, summed into London days) for 30 days. The admin key is kept in sessionStorage and sent only as Authorization: Bearer. /stats and /traffic answer CORS for the site origin; 5 wrong keys per IP lock all admin endpoints for 15 minutes (per-instance memory).
10. Privacy. When AI_URL is set, the footer sentence changes automatically to say that an unrecognised answer is sent, with only the prompt number and game mode, to an answer checker. Nothing else from the save or the player is sent; Cloudflare necessarily sees the IP address for the rate limit.
11. Staged rollout. AI_MODES in index.html lists the modes that use the checker (default: daily, archive, practice, weak). The brief's earlier advice, to start in Practice only, is one edit away.

Latency (measured by the creator from the live origin on 3 December 2026, V4.6):
- cached verdict: 55–106 ms;
- fresh check: 1.1–1.9 s;
- first call after the Worker had been idle: 2.8 s, which hit V4.6's 2 s client limit and returned "unavailable" (cold start plus loading bank.json).

V4.7 changes:
- The game now waits 3 s (AI_WAIT).
- The Worker:
  - keeps the parsed bank in module scope;
  - caches bank.json at the edge (Cache API, 120 s TTL; one load is shared by simultaneous requests, and a stale copy is used while it refreshes in the background);
  - reads KV in parallel with loading the bank (a stored verdict needs no bank);
  - shares one model call between identical simultaneous answers.
- Anything that outlasts SYNC_MS (default 2.5 s) returns "unavailable" to that player, but finishes in the background (ctx.waitUntil, model timeout 8 s) and stores its verdict, so the next player gets it in about 0.1 s.
- If a prompt's hash disagrees with a bank copy more than 30 s old, the Worker reloads the bank once, bypassing the edge cache, to pick up a new deploy.
- The request and reply format is unchanged, so V4.6 tabs keep working.

Tests:
- tests/worker.test.mjs: 121 Worker unit tests with a mocked API, KV and bank, including injection attempts.
- tests/regression.js, "AI checker: game side": the checker off by default, an unreachable Worker, the timeout, every verdict, trophies, saves, the footer, AI_MODES, the per-prompt cap and bank.json sync. Every check runs against a mocked or unreachable Worker; the suite never needs the network.

Other previously discussed but not implemented proposals include seeded friend challenges, alternate practice modes (e.g. Limit order, Flash Crash, Perfect Market, Giffen Hunt or Market Maker), question mastery and watchlists, and additional special market events. Do not assume the creator wants these added now. The present standard Daily should remain simple and recognisable.

17. INSTRUCTIONS TO AN LLM WORKING ON GIFFEN

1. Read the latest actual code and identify which bank revision and UI version you are working on. Do not infer the live deployment state from an old conversation summary.
2. Preserve the daily game concept: correct but unusual answers score more, one answer settles a prompt, rejected guesses are free, and Daily competition is deterministic and spoiler-free.
3. Preserve the current scoring tiers of 10/25/45/70/100. Keep tier labels distinct from literal classifications of economic goods. Retain event effects and calculate actual maxima.
4. Economic correctness is more important than artificially maximising the number of accepted answers. At the same time, do not strip out autocorrect or semantic recognition to fix a few false positives. Add focused rules, aliases, correct missing concepts and tests.
5. Prefer canonical answer groups and stable scores. Never reward a typo or a fancy synonym with a new high-rarity tier. Support advanced correct answers even beyond A-level when the prompt allows.
6. Protect historical IDs, answer indices, names, scores, daily sets, bank revisions and local saves. Do not delete/reorder data or globally change historical normalisation rules without a migration or revision strategy.
7. Keep the distinctive pixel-art financial aesthetic, readable terminal typography, custom controls, responsive layouts, City art and decorative Invisible Hand. Reuse existing assets and drawing routines. Respect accessibility and reduced motion.
8. Keep the existing static, no-account, private-by-default architecture. The only approved backend is the AI answer checker (section 16); keep it optional, off-by-default-safe and invisible when unavailable. Any further network service needs the creator's approval and must account for secrets, costs, abuse, latency, privacy, offline fallback and daily fairness. Never ask the creator to paste a key into chat.
9. Prioritise verified bugs and meaningful player improvements over unnecessary feature clutter. Keep optional modes or tools out of the main Daily flow.
10. Test changes against the real source. Clearly distinguish syntax tests, algorithm tests, isolated browser tests and live-site tests. Report failures, limitations and decisions rather than claiming exhaustive correctness.
11. Commit to a branch, keep node tests/regression.js green, push, and never merge to main without the creator's say-so. After any bank edit run node tools/build-bank.js; for Daily changes add a new epoch. Bump GAME_VERSION and the sw.js cache name for each release, and add a CHANGELOG entry. Preserve SEO metadata and PWA compatibility. Explain any extra files or deployment steps.
12. Keep replies short and token use lean: never read index.html whole (grep and targeted line ranges), show only failing tests and summary counts.

END OF PROJECT BRIEF

Source basis: the creator's V4.1 handover brief, updated by Claude on 3 December 2026 against the V4.5 code in the repository (branch claude/ai-checker), the repository's regression suite, and the creator's decisions on the AI checker. This file is documentation for another LLM, not a new version of the game.

V5.19 — revision 6 review branch, December 2026
AUDIT519 in index.html runs after the earlier revision 6 fixes and before building the active slot map. Each names array starts with the surviving group. Remaining entries donate their keys. The first slot retains its old ID. A zero-point row removes all listed groups. The block list applies only to revision 6 through aiExcluded and the local matcher. The builder exports those entries in bank.json. Do not overwrite historical revisions. AI-approved unlisted answers remain Luxury. Revision 6 includes the approved Stage 3 scores and merges. The 597 withheld reductions remain unapplied.
