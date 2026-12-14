// Builds the static answers archive (/answers/ and /answers/YYYY-MM-DD/) and sitemap.xml.
// Only Daily dates before today in London are written, so today's leaderboard can't be spoiled.
// Run: node tools/build-seo-pages.mjs   (a GitHub Action runs it every night, see .github/workflows/daily-pages.yml)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {TIERS, dailyIds, bankVersionFor, eventFor} from '../worker/leaderboard/rules.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://giffen-game.github.io';
const FIRST_DAY = '2026-12-01';
const bank = JSON.parse(fs.readFileSync(path.join(root, 'bank.json'), 'utf8'));
const CSS_V = fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/styles\.css\?v=([\d.]+)/)[1];

const londonToday = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
const nextDay = k => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };
const longDate = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', {timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
const shortDate = k => longDate(k).replace(/^\w+ /, '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

function page({url, title, description, body}) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#090b0e">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:site_name" content="Giffen">
<meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/styles.css?v=${CSS_V}">
</head>
<body class="sp">
<main class="sp-main">
${body}
</main>
<footer class="foot sp-foot"><p><a class="mlink" href="/">Play Giffen</a> · <a class="mlink" href="/how-to-play/">How to play</a> · <a class="mlink" href="/answers/">Past answers</a></p><p>A fan-made daily A-level economics game. Free, no sign-up. Not affiliated with any exam board.</p></footer>
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "32e869d854e34d539ce921b8ebeeb46a"}'></script>
</body>
</html>
`;
}

const play = '<p class="sp-play"><a class="btn" href="/">Play today’s Giffen</a></p>';

function dayPage(k) {
  const qs = bank.revs[bankVersionFor(k)], ev = eventFor(k), ids = dailyIds(k);
  const prompts = ids.map((id, i) => {
    const q = qs[id];
    if (!q) throw new Error(`Prompt ${id} missing from bank revision ${bankVersionFor(k)} (${k})`);
    const tiers = [5, 4, 3, 2, 1].map(t => {
      const a = q.ans.filter(x => x[1] === t).map(x => esc(x[0]));
      return a.length ? `<li><b class="sp-tier" style="--c:${TIERS[t].hex}">${esc(TIERS[t].n)} · ${TIERS[t].p} pts</b> ${a.join(', ')}</li>` : '';
    }).join('');
    return `<section class="panel sp-q"><h2><span>Prompt ${i + 1}</span> ${esc(q.q)}</h2><ul class="sp-tiers">${tiers}</ul></section>`;
  }).join('\n');
  const d = shortDate(k);
  return page({
    url: `/answers/${k}/`,
    title: `Giffen answers ${d} | Daily A-level economics game`,
    description: `All seven Giffen prompts for ${d} with every accepted answer, from 10-point Free goods to 100-point Giffen goods. A free daily A-level economics game.`,
    body: `<header class="sp-head"><p class="sp-kicker"><a href="/answers/">Past answers</a></p><h1>Giffen answers: ${longDate(k)}</h1>
<p>The seven prompts from the Daily Giffen on ${d} and the answers that scored, rarest first. Market event: <b>${esc(ev.name)}</b>. ${esc(ev.rule)}</p>
<p class="dim">Points shown are the usual tier values, before the event. Tiers are hand-picked estimates of how rare an answer is, not live player data. Some other correct answers were also accepted on the day by the answer checker.</p>${play}</header>
${prompts}
<nav class="sp-nav" aria-label="Other days">${k > FIRST_DAY ? `<a class="mlink" href="/answers/${prevDay(k)}/">← ${shortDate(prevDay(k))}</a>` : '<span></span>'}${nextDay(k) < today ? `<a class="mlink" href="/answers/${nextDay(k)}/">${shortDate(nextDay(k))} →</a>` : ''}</nav>
${play}`
  });
}
const prevDay = k => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); };

const today = londonToday();
const days = [];
for (let k = FIRST_DAY; k < today; k = nextDay(k)) days.push(k);
if (days.some(k => k >= today)) throw new Error('Refusing to publish today or a future day');

fs.rmSync(path.join(root, 'answers'), {recursive: true, force: true});
for (const k of days) {
  fs.mkdirSync(path.join(root, 'answers', k), {recursive: true});
  fs.writeFileSync(path.join(root, 'answers', k, 'index.html'), dayPage(k));
}
fs.writeFileSync(path.join(root, 'answers', 'index.html'), page({
  url: '/answers/',
  title: 'Past Giffen answers | Daily A-level economics game archive',
  description: 'Every past Daily Giffen: the seven economics prompts for each day and all the accepted answers by tier. Today’s answers appear here once the day is over.',
  body: `<header class="sp-head"><h1>Past Giffen answers</h1><p>Every finished Daily Giffen, with its seven economics prompts and all the accepted answers grouped by tier. Today’s round isn’t listed until it closes at midnight (UK time), so nobody can spoil the leaderboard.</p>${play}</header>
<section class="panel sp-q"><h2>Daily rounds</h2><ul class="sp-days">${days.slice().reverse().map(k => `<li><a href="/answers/${k}/"><span class="sp-date">${longDate(k)}</span> <span class="dim">· ${esc(eventFor(k).name)}</span></a></li>`).join('')}</ul></section>`
}));

// lastmod: the last commit that touched a file, or today for files changed but not yet committed.
const gitDate = f => { try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', f], {cwd: root, encoding: 'utf8'}).trim() || today; } catch { return today; } };
const urls = [['/', gitDate('index.html')], ['/how-to-play/', gitDate('how-to-play/index.html')], ['/answers/', days.length ? nextDay(days.at(-1)) : today]]
  .concat(days.slice().reverse().map(k => [`/answers/${k}/`, nextDay(k)]));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${d}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);
console.log(`Wrote ${days.length} answer pages (${days[0]} to ${days.at(-1)}), /answers/ and sitemap.xml (${urls.length} URLs). Today in London: ${today}.`);
