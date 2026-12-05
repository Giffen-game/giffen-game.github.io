# TikTok content

Daily answers slides: `node tools/tiktok-daily.js YYYY-MM-DD` writes `tiktok/daily/YYYY-MM-DD/01.png`–`16.png` (1080x1920) and `caption.txt` from the real game, and exits 1 if any text leaves the safe zone.
Ranks slideshow: `node tools/tiktok-ranks.js` rewrites `tiktok/ranks/01.png`–`13.png`. Shared style and safe zone (top 300, bottom 460, left 90, right 160, measured on an iPhone) are in `tools/tiktok-style.js`.
Why is it called Giffen?: `node tools/tiktok-giffen-name.js` writes `tiktok/giffen-name/01.png`–`09.png` and `caption.txt`.
