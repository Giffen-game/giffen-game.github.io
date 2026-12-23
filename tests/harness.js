// Loads the REAL index.html (any git revision) in headless Chromium and exposes the game's
// block-scoped internals as window.__G. The only change to the source is one appended
// export line just before the script block's final "}" — no game logic is copied.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const NAMES = ['intro','FX','sessionAwards','leastTopic','isMissed','isRarer','Q','Q4','Q35','RAW','BATCHES','RETIRED','ACTIVE','TIERS','TOPICS','EVENTS','GAME_VERSION','BANK_REV',
 'bankFor','bankVersionFor','aiSig','AI_URL','match','multi','norm','dailyIds','DAYNO','evPts','evMax','evById','hash','ldnKey','nextMidnight',
 'shareText','challenge','streaks','repairSave','validateSave','unpack','pack','start','guess','settle','finish','showSaved',
 'sessionMax','sessionVerdict','targetFor','rankOf','CAREER','LS','OLD_LS','TROPHIES','renderHome','rollDay','persist','matchV35','v4Match','looseMatch','guard43','qaExact','qaTypo','qaNormal','qaWrapper','semanticMatch','legacyMatch','parse','qaGuard','bestOf','clauses','SCHEDULE','correct','epochFrom','shiftKey','AI_BLOCK','aiExcluded','AI_LUX_FROM','aiFix','aiBlocked','V6_MISS','wrappedData','wrappedText','openWrapped','CITY_NAMES','V6_WORDING','shownQ','WORDING_FROM','SCHEDULE','dailyIds','bankFor','classOpts','classUrl','classPool','classSetup','classStart','classGuess','classReveal','CLASS_MICRO'];
const LETS = ['S','store','DK','TODAY_EV','MIGRATED','recoveryIssues','writeReady','writeBlocked'];
function instrument(html) {
  const marker = '\n}\n</script>';
  const at = html.lastIndexOf(marker);
  if (at < 0) throw new Error('script block end not found');
  const exp = '\n;window.__G={' + NAMES.map(n => `get ${n}(){try{return ${n}}catch(e){return undefined}}`)
    .concat(LETS.map(n => `get ${n}(){try{return ${n}}catch(e){return undefined}},set ${n}(v){${n}=v}`)).join(',') + '};';
  return html.slice(0, at) + exp + html.slice(at);
}
function source(rev, file = 'index.html') {
  return rev && rev !== 'WORK'
    ? execFileSync('git', ['-C', ROOT, 'show', rev + ':' + file], { maxBuffer: 1 << 28, encoding: 'utf8' })
    : fs.readFileSync(path.join(ROOT, file), 'utf8');
}
let browser;
async function getBrowser() { return browser || (browser = await chromium.launch()); }
// opts: rev (git sha or null for working copy), time (ISO or ms; uses Playwright fake clock), tz, storage {key:value}, viewport
async function openGame(opts = {}) {
  const b = await getBrowser();
  const ctx = await b.newContext({ timezoneId: opts.tz || 'Europe/London', viewport: opts.viewport || { width: 1280, height: 900 }, serviceWorkers: 'block', reducedMotion: opts.reducedMotion });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const rev = opts.rev === undefined ? process.env.GIFFEN_REV : opts.rev;
  const html = instrument((opts.mutate || (x => x))(source(rev)));
  await page.route('**/*', async route => {
    const u = new URL(route.request().url());
    if (u.pathname === '/' || u.pathname === '/index.html') return route.fulfill({ status: 200, contentType: 'text/html', body: html });
    // The real AI checker Worker is never called from tests: it answers as it does when switched off or at its cap.
    // Cloudflare Web Analytics beacon: an empty script, so no test ever reaches the network.
    if (u.hostname === 'static.cloudflareinsights.com') return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    if (u.hostname.endsWith('.workers.dev')) return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"verdict":"unavailable"}' });
    if (u.hostname === 'giffen.test' && ['/styles.css', '/question-bank.js', '/leaderboard.js'].includes(u.pathname)) {
      const file = u.pathname.slice(1);
      return route.fulfill({ contentType: file.endsWith('.css') ? 'text/css' : 'text/javascript', body: source(rev, file) });
    }
    const f = path.join(ROOT, u.pathname);
    if (u.hostname === 'giffen.test' && fs.existsSync(f) && fs.statSync(f).isFile()) return route.fulfill({ path: f });
    return route.fulfill({ status: 404, body: '' });
  });
  if (opts.time != null) await page.clock.install({ time: new Date(opts.time) });
  if (opts.storage) await page.addInitScript(s => { if (!sessionStorage.getItem('__seeded')) { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); sessionStorage.setItem('__seeded', '1'); } }, opts.storage);
  await page.goto('http://giffen.test/');
  await page.waitForFunction(() => window.__G && window.__G.Q);
  return { page, ctx, errors, close: () => ctx.close() };
}
async function closeAll() { if (browser) await browser.close(); browser = null; }
// Tiny reporter
const results = [];
function check(group, name, ok, detail) { results.push({ group, name, ok: !!ok, detail: ok ? undefined : detail }); }
function report(file) {
  // Open P1/P2 audit items are listed in known-failures.json: shown, but they don't fail the run.
  let known = []; try { known = require('./known-failures.json'); } catch (e) {}
  const isKnown = r => known.find(k => k.name === r.name);
  const fixedKnown = known.filter(k => results.some(r => r.name === k.name && r.ok));
  const fail = results.filter(r => !r.ok && !isKnown(r)), groups = [...new Set(results.map(r => r.group))];
  for (const g of groups) { const rs = results.filter(r => r.group === g); console.log(`\n## ${g}: ${rs.filter(r => r.ok).length}/${rs.length} pass`); for (const r of rs.filter(r => !r.ok)) console.log(`  ${isKnown(r) ? 'KNOWN (' + isKnown(r).ref + ')' : 'FAIL'} ${r.name}${r.detail ? '\n       ' + JSON.stringify(r.detail).slice(0, 600) : ''}`); }
  const kn = results.filter(r => !r.ok && isKnown(r)).length;
  console.log(`\nTOTAL ${results.filter(r => r.ok).length}/${results.length} pass, ${kn} known open (audit P1/P2), ${fail.length} FAIL`);
  for (const k of fixedKnown) console.log(`  now passing, remove from known-failures.json: ${k.name}`);
  if (file) fs.writeFileSync(file, JSON.stringify(results, null, 1));
  return fail.length;
}
module.exports = { openGame, closeAll, check, report, source, results, ROOT };
