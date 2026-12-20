// Builds the static answers archive (/answers/ and /answers/YYYY-MM-DD/) and sitemap.xml.
// Only Daily dates before today in London are written, so today's leaderboard can't be spoiled.
// Run: node tools/build-seo-pages.mjs   (a GitHub Action runs it every night, see .github/workflows/daily-pages.yml)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {TIERS, dailyIds, bankVersionFor, eventFor} from '../worker/leaderboard/rules.mjs';
import {GOODS, TOPIC_PAGES} from './seo-content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://giffen-game.github.io';
const FIRST_DAY = '2026-12-01';
const bank = JSON.parse(fs.readFileSync(path.join(root, 'bank.json'), 'utf8'));
const gameSrc = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const TOPICS = Function('return ' + gameSrc.match(/const TOPICS=(\{[^}]*\})/)[1])();
const RETIRED = new Set(JSON.parse(gameSrc.match(/const RETIRED=new Set\((\[[\d,]*\])\)/)[1]));
const CSS_V = fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/styles\.css\?v=([\d.]+)/)[1];

const londonToday = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
const nextDay = k => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };
const longDate = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-GB', {timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
const shortDate = k => longDate(k).replace(/^\w+ /, '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

// Prompt id -> topic key, in the same order the game builds its bank (RAW in index.html).
const qbCtx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'question-bank.js'), 'utf8') + ';this.B=createQuestionBank()', qbCtx);
const topicOf = qbCtx.B.BATCHES.flatMap(b => b.rows.map(r => r[0]));
// Prompts Practice can draw per topic (the game's ACTIVE: every prompt except RETIRED ones).
const practiceCount = k => topicOf.filter((x, id) => x === k && !RETIRED.has(id)).length;
const ucfirst = s => s[0].toUpperCase() + s.slice(1);
const topicName = k => ucfirst(TOPIC_PAGES[k].slug.replace(/-/g, ' '));

// crumbs: [[name, url], ...] after Giffen, ending with this page. Search engines show it as the page's path.
function page({url, title, description, body, crumbs = []}) {
  const ld = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Giffen', '/'], ...crumbs].map(([name, u], i) => ({'@type': 'ListItem', position: i + 1, name, item: SITE + u}))};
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
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="sp">
<main class="sp-main">
${body}
</main>
<footer class="foot sp-foot"><p><a class="mlink" href="/">Play Giffen</a> · <a class="mlink" href="/how-to-play/">How to play</a> · <a class="mlink" href="/answers/">Past answers</a> · <a class="mlink" href="/topics/">Topics</a> · <a class="mlink" href="/types-of-goods/">Types of goods</a> · <a class="mlink" href="https://www.tiktok.com/@giffen.game" rel="me">TikTok</a> · <a class="mlink" href="https://www.instagram.com/giffen.game/" rel="me">Instagram</a></p><p>A fan-made daily A-level economics game. Free, no sign-up. Not affiliated with any exam board.</p></footer>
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
    crumbs: [['Past answers', '/answers/'], [d, `/answers/${k}/`]],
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
  crumbs: [['Past answers', '/answers/']],
  title: 'Past Giffen answers | Daily A-level economics game archive',
  description: 'Every past Daily Giffen: the seven economics prompts for each day and all the accepted answers by tier. Today’s answers appear here once the day is over.',
  body: `<header class="sp-head"><h1>Past Giffen answers</h1><p>Every finished Daily Giffen, with its seven economics prompts and all the accepted answers grouped by tier. Today’s round isn’t listed until it closes at midnight (UK time), so nobody can spoil the leaderboard.</p>${play}</header>
<section class="panel sp-q"><h2>Daily rounds</h2><ul class="sp-days">${days.slice().reverse().map(k => `<li><a href="/answers/${k}/"><span class="sp-date">${longDate(k)}</span> <span class="dim">· ${esc(eventFor(k).name)}</span></a></li>`).join('')}</ul></section>`
}));

// Types of goods: one explainer per tier name, with real accepted answers from finished Dailies as examples.
const pastPrompts = days.slice().reverse().flatMap(k => dailyIds(k).map(id => ({k, id, q: bank.revs[bankVersionFor(k)][id]})));
const tierLabel = t => `<b class="sp-tier" style="--c:${TIERS[t].hex}">${esc(TIERS[t].n)} · ${TIERS[t].p} pts</b>`;
fs.rmSync(path.join(root, 'types-of-goods'), {recursive: true, force: true});
for (const [t, g] of Object.entries(GOODS)) {
  const ex = [], seen = new Set();
  for (const p of pastPrompts) {
    const a = p.q.ans.find(x => x[1] === +t);
    if (a && !seen.has(p.id) && ex.length < 4) { seen.add(p.id); ex.push(`<li><b>${esc(a[0])}</b> <span class="dim">for “${esc(p.q.q)}”, <a href="/answers/${p.k}/">${shortDate(p.k)}</a></span></li>`); }
  }
  fs.mkdirSync(path.join(root, 'types-of-goods', g.slug), {recursive: true});
  fs.writeFileSync(path.join(root, 'types-of-goods', g.slug, 'index.html'), page({
    url: `/types-of-goods/${g.slug}/`, title: `${g.title} | Giffen`, description: g.description,
    crumbs: [['Types of goods', '/types-of-goods/'], [TIERS[t].n, `/types-of-goods/${g.slug}/`]],
    body: `<header class="sp-head"><p class="sp-kicker"><a href="/types-of-goods/">Types of goods</a></p><h1>${esc(g.title.split('?')[0])}?</h1></header>
<section class="panel sp-q sp-text">${g.body}</section>
<section class="panel sp-q sp-text"><h2>${esc(TIERS[t].n)}s in the Giffen game</h2><p>In Giffen, the free daily A-level economics game, every accepted answer is graded like a type of good. ${tierLabel(t)} ${['', 'is the most obvious answer: it costs nothing to think of.', 'is a common answer.', 'is a less common answer.', 'is a rare answer.', 'is the most obscure answer, the one nobody else thinks of.'][t]}</p>${ex.length ? `<p>Recent ${esc(TIERS[t].n)} answers from the Daily:</p><ul class="sp-tiers">${ex.join('')}</ul>` : ''}${play}</section>
<nav class="panel sp-q" aria-label="Other types of goods"><h2>Other types of goods</h2><ul class="sp-days">${Object.entries(GOODS).filter(([u]) => u !== t).map(([u, o]) => `<li><a href="/types-of-goods/${o.slug}/"><span class="sp-date">${esc(TIERS[u].n)}</span></a></li>`).join('')}</ul></nav>`
  }));
}
fs.writeFileSync(path.join(root, 'types-of-goods', 'index.html'), page({
  url: '/types-of-goods/', title: 'Types of goods in economics: free, normal, luxury, Veblen and Giffen | Giffen',
  description: 'Free goods, normal goods, luxury goods, Veblen goods and Giffen goods explained for A-level Economics, with definitions, income elasticity and examples.',
  crumbs: [['Types of goods', '/types-of-goods/']],
  body: `<header class="sp-head"><h1>Types of goods in economics</h1><p>Five types of good that come up again and again in A-level Economics, each explained in plain English with examples. They’re also the five rarity tiers in Giffen, the free daily economics game.</p>${play}</header>
<section class="panel sp-q"><h2>The five types</h2><ul class="sp-days">${Object.entries(GOODS).map(([t, g]) => `<li><a href="/types-of-goods/${g.slug}/"><span class="sp-date">${esc(TIERS[t].n)}</span> <span class="dim">· ${esc(TIERS[t].jk)}</span></a></li>`).join('')}</ul></section>`
}));

// Topic pages: one per A-level topic, listing that topic's prompts from finished Dailies.
fs.rmSync(path.join(root, 'topics'), {recursive: true, force: true});
for (const [key, tp] of Object.entries(TOPIC_PAGES)) {
  const name = topicName(key), mine = pastPrompts.filter(p => topicOf[p.id] === key), n = practiceCount(key);
  fs.mkdirSync(path.join(root, 'topics', tp.slug), {recursive: true});
  fs.writeFileSync(path.join(root, 'topics', tp.slug, 'index.html'), page({
    url: `/topics/${tp.slug}/`, title: `${name} quiz | A-level Economics revision game | Giffen`,
    description: `Free A-level Economics ${name.toLowerCase()} quiz: open-ended prompts where rarer right answers score more. Play ${name} in Giffen’s Practice mode, no sign-up.`,
    crumbs: [['Topics', '/topics/'], [name, `/topics/${tp.slug}/`]],
    body: `<header class="sp-head"><p class="sp-kicker"><a href="/topics/">Topics</a></p><h1>${esc(name)} quiz</h1><p>${esc(tp.intro)}</p>
<p>Giffen has ${n} open-ended prompts on this topic. To revise it, open Giffen, choose <b>Practice</b> and select <b>${esc(TOPICS[key])}</b>. Rounds are unlimited, free and need no sign-up, and the less obvious your right answer, the more it scores.</p>${play}</header>
${mine.length ? `<section class="panel sp-q"><h2>Recent Daily prompts on this topic</h2><ul class="sp-days">${mine.slice(0, 20).map(p => `<li><a href="/answers/${p.k}/"><span class="sp-date">${esc(p.q.q)}</span> <span class="dim">· answers from ${shortDate(p.k)}</span></a></li>`).join('')}</ul></section>` : ''}
<nav class="panel sp-q" aria-label="Other topics"><h2>Other topics</h2><ul class="sp-days">${Object.keys(TOPIC_PAGES).filter(o => o !== key).map(o => `<li><a href="/topics/${TOPIC_PAGES[o].slug}/"><span class="sp-date">${esc(topicName(o))}</span></a></li>`).join('')}</ul></nav>`
  }));
}
// Standalone examples for revision, independent of the Daily schedule and scoring.
const challenges = [
  ['basics', 'You turn down a £42 shift to go to a free concert. If the shift was your next best option, what did the concert cost you?', 'The opportunity cost is the £42 in earnings you gave up. A zero ticket price does not make your time free.'],
  ['markets', 'A bus company cuts fares by 10%. Passenger journeys rise by 15%. Does fare revenue rise or fall?', 'It rises by 3.5%. Multiply the new fare by the new quantity. 0.90 × 1.15 = 1.035 times the original revenue.'],
  ['firms', 'A town has one coach operator. A rival can rent a coach and return it at no cost. Why might the incumbent still keep fares low?', 'If other entry barriers and sunk costs are low, high profits could attract a rival that undercuts fares and exits cheaply. Potential competition can discipline even a sole supplier.'],
  ['labour', 'A bakery installs a faster oven. Could it now want more bakers at the same wage?', 'Yes. If the oven makes each extra baker more productive and the bread sells, the extra revenue from hiring a baker may now exceed the wage.'],
  ['macro', 'Inflation falls from 8% to 3%. A basket tracking the index costs £100 at the start of the second year. What does it cost at the end?', 'It rises to £103. This is disinflation. Prices are still rising, just more slowly.'],
  ['global', 'Sterling falls from $1.25 to $1 per pound. What happens to the sterling cost of a $100 import?', 'It rises from £80 to £100, a 25% increase. Divide the dollar price by the number of dollars one pound buys.'],
  ['finance', 'A bank has enough assets to cover its debts but cannot meet withdrawals today. Which problem does it face?', 'A liquidity shortage. The bank may be solvent while much of its money is tied up in loans that cannot quickly be turned into cash.'],
  ['behaviour', 'A workplace changes pensions from opt-in to automatic enrolment. Staff can still opt out. Why might participation rise?', 'The default has changed. People who put off making a decision now stay enrolled. This is a nudge because opting out remains possible.'],
  ['develop', 'Real GDP grows by 2% and population grows by 3%. Has real output per person increased?', 'No. Divide 1.02 by 1.03. Real GDP per person falls by about 0.97%. This average also tells us little about how income is distributed.']
];
fs.writeFileSync(path.join(root, 'topics', 'index.html'), page({
  url: '/topics/', title: 'A-level Economics revision games & quiz by topic | Giffen',
  description: 'Try nine A-level Economics questions with worked answers. Play a daily economics game or practise one topic at a time for free, with no sign-up.',
  crumbs: [['Topics', '/topics/']],
  body: `<header class="sp-head"><h1>A-level Economics revision games</h1>
<p>Try the nine-question quiz below or play Giffen, a free daily economics game. You get seven prompts and usually 25 seconds per prompt. Rarer correct answers score more.</p>
${play}<p>For unlimited revision, open Giffen and choose <b>Practice</b>. Pick a topic and play with or without a timer.</p>
<p><b>Got five minutes?</b> Play the Daily, then explain one answer you missed. Teaching a group? Try the <a href="/classroom/">one-screen classroom starter</a>.</p></header>
<section class="panel sp-q"><h2>Quick quiz by topic</h2>
<p>Give yourself one point for each answer you can explain before you reveal it. Playing in pairs? Take turns answering and let your partner check the reasoning.</p>
<p><a href="#topics">Browse all nine topics</a></p>
${challenges.map(([key, question, answer], i) => `<h2><span>Round ${i + 1} · ${esc(topicName(key))}</span>${esc(question)}</h2>
<details><summary>Check answer ${i + 1}</summary><p>${esc(answer)}</p><p><a href="/topics/${TOPIC_PAGES[key].slug}/">Revise ${esc(topicName(key))}</a></p></details>`).join('\n')}</section>
<section class="panel sp-q" id="topics"><h2>Practice topics and past questions</h2><ul class="sp-days">${Object.keys(TOPIC_PAGES).map(k => `<li><a href="/topics/${TOPIC_PAGES[k].slug}/"><span class="sp-date">${esc(topicName(k))}</span> <span class="dim">· ${practiceCount(k)} prompts</span></a></li>`).join('')}</ul></section>`
}));

// lastmod: the last commit that touched a file, or today for files changed but not yet committed.
const gitDate = f => { try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', f], {cwd: root, encoding: 'utf8'}).trim() || today; } catch { return today; } };
const latest = days.length ? nextDay(days.at(-1)) : today;
const urls = [['/', gitDate('index.html')], ['/how-to-play/', gitDate('how-to-play/index.html')], ['/classroom/', gitDate('classroom/index.html')], ['/answers/', latest],
  ['/types-of-goods/', gitDate('tools/seo-content.mjs')], ...Object.values(GOODS).map(g => [`/types-of-goods/${g.slug}/`, latest]),
  ['/topics/', gitDate('topics/index.html')], ...Object.values(TOPIC_PAGES).map(t => [`/topics/${t.slug}/`, latest])]
  .concat(days.slice().reverse().map(k => [`/answers/${k}/`, nextDay(k)]));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${d}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);
console.log(`Wrote ${days.length} answer pages (${days[0]} to ${days.at(-1)}), /answers/ and sitemap.xml (${urls.length} URLs). Today in London: ${today}.`);
