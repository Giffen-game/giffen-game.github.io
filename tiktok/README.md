# TikTok content

Daily answers slides: `node tools/tiktok-daily.js YYYY-MM-DD` writes `tiktok/daily/YYYY-MM-DD/01.png`–`16.png` (1080x1920) and `caption.txt` from the real game, and exits 1 if any text leaves the safe zone.
Ranks slideshow: `node tools/tiktok-ranks.js` rewrites `tiktok/ranks/01.png`–`13.png`. Shared style and safe zone (top 300, bottom 460, left 90, right 160, measured on an iPhone) are in `tools/tiktok-style.js`.
Why is it called Giffen?: `node tools/tiktok-giffen-name.js` writes `tiktok/giffen-name/01.png`–`09.png` and `caption.txt`.
Guess the tier: `node tools/tiktok-guess.js YYYY-MM-DD` (an already-played Daily; today and future dates are refused) writes `tiktok/guess/<date>/01.png`–`14.png`, `caption.txt` and `answers.txt` (the picks, for checking).
This week's market events: `node tools/tiktok-week.js YYYY-MM-DD` (a Monday) writes `tiktok/week/<monday>/01.png`–`04.png` and `caption.txt`.
One prompt (5 slides, built for comments): `node tools/tiktok-prompt.js YYYY-MM-DD [1-7]` (an already-played Daily) writes `tiktok/prompt/<date>-<n>/01.png`–`05.png` and `caption.txt`. With no prompt number it picks the one with the fewest answers that has 100-point answers.
Options: `--teacher` (lesson-starter framing, teacher hashtags) and `--played N` (the real number of players who finished that Daily, from the stats page; never invent it). Each run also writes `pinned.txt`, the comment to pin.
Reply to a comment: `node tools/tiktok-reply.js YYYY-MM-DD <prompt 1-7> "<answer>"` writes `tiktok/reply/<date>-<n>-<answer>/01.png`, `02.png` and `caption.txt`, with the tier the game's own list gives (not the AI checker). Add TikTok's reply-to-comment sticker by hand.
A day's posts: `node tools/tiktok-day.js YYYY-MM-DD [--played N]` runs the one-prompt post, a teacher version and Guess the tier, and prints the posting checklist.
Prompt options also: `--id N` (any already-played prompt, for topic of the week), `--series "Mock revision"` (label and hashtags), `--shoutout "@name"` (yesterday's first 100-pointer). Spoiler guard: prompts that return in a Daily within 30 days are refused (7 days for Guess the tier, which shows single answers); the 16-slide Daily prints a warning instead.
Wrong answers only: copy real rejects from the checker log into `tiktok/wrong/<set>.json` (`{id, answer, why}`; the log has no names), then `node tools/tiktok-wrong.js tiktok/wrong/<set>.json`. Each answer is re-checked so nothing correct is mocked. Keep it kind: no drugs, violence or real people.
Reels and Shorts: `node tools/tiktok-export.js <slide folder> [seconds per slide]` writes `reels.mp4` (silent; add a sound in the app), `caption-instagram.txt` and `youtube.txt`.
Trophies: `node tools/tiktok-achievements.js` writes `tiktok/achievements/` (16 trophies from `achievements.json`).
Giffen Wrapped: `node tools/tiktok-wrapped.js <stats.json> [out dir]` with real numbers from the stats page only (`{"monday", "completions": {date: n}, "visits", "views"}`); it refuses anything missing or not a whole number.
A week of drafts: `node tools/tiktok-drafts.js drafts/week-YYYY-MM-DD.schedule.json` builds `drafts/week-YYYY-MM-DD/` (one folder per post: slides, caption.txt, pinned.txt, sound.txt; README.md checklist) and the zip. Each generator runs with `--post <its day>`, so spoiler guards count from the posting day.
