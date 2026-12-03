# Changelog

## V4.5 (P0 fixes)
- Daily schedule frozen in dated "epochs": every past and future Daily is identical to V4.4, and editing the bank can no longer reshuffle scheduled dates. New or retired prompts reach the Daily only through a new epoch with a future start date (`tests/make-epoch.js`).
- An open Giffen tab reloads itself at London midnight (home screen, or when a round is started), so nobody plays a new day on old code.
- Answers with a purpose clause ("raise interest rates to reduce aggregate demand", "cut income tax to increase incentives to work") now score instead of showing "Right idea, wrong direction" or "Not on the list". A purpose that contradicts the prompt ("…to increase inflation") still doesn't score, and no correct answer earns Contrarian.
- Opposites no longer score as each other: inflation/deflation, surplus/deficit, appreciation/depreciation, revaluation/devaluation, expansionary/contractionary, employment/unemployment, equality/inequality (e.g. "inflation" as a sign of recession, "deflation" as a UK macro objective).
- A Daily started before midnight and finished just after it now counts toward that day's streak. Past streaks can only go up.
- Service-worker cache renamed to `giffen-static-v4-20261203`.
