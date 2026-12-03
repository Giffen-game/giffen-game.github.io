// Loads the REAL index.html (any git revision) in headless Chromium and exposes the game's
// block-scoped internals as window.__G. The only change to the source is one appended
// export line just before the script block's final "}" — no game logic is copied.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const NAMES = ['Q','Q4','Q35','RAW','BATCHES','RETIRED','ACTIVE','TIERS','TOPICS','EVENTS','GAME_VERSION','BANK_REV',
 'bankFor','bankVersionFor','match','multi','norm','dailyIds','DAYNO','evPts','evMax','evById','hash','ldnKey','nextMidnight',
 'shareText','challenge','streaks','repairSave','validateSave','unpack','pack','start','guess','settle','finish','showSaved',
 'sessionMax','sessionVerdict','targetFor','rankOf','CAREER','LS','OLD_LS','TROPHIES','renderHome','rollDay','persist','matchV35','v4Match'];
const LETS = ['S','store','DK','TODAY_EV','MIGRATED','recoveryIssues','writeReady','writeBlocked'];
function instrument(html) {
  const marker = '\n}\n</script>';
  const at = html.lastIndexOf(marker);
  if (at < 0) throw new Error('script block end not found');
  const exp = '\n;window.__G={' + NAMES.map(n => `get ${n}(){try{return ${n}}catch(e){return undefined}}`)
    .concat(LETS.map(n => `get ${n}(){try{return ${n}}catch(e){return undefined}},set ${n}(v){${n}=v}`)).join(',') + '};';
  return html.slice(0, at) + exp + html.slice(at);
}
function source(rev) { return rev ? execSync(`git -C ${ROOT} show ${rev}:index.html`, { maxBuffer: 1 << 28 }).toString() : fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'); }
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
  const html = instrument(source(opts.rev));
  await page.route('**/*', async route => {
    const u = new URL(route.request().url());
    if (u.pathname === '/' || u.pathname === '/index.html') return route.fulfill({ status: 200, contentType: 'text/html', body: html });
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
  const fail = results.filter(r => !r.ok), groups = [...new Set(results.map(r => r.group))];
  for (const g of groups) { const rs = results.filter(r => r.group === g); console.log(`\n## ${g}: ${rs.filter(r => r.ok).length}/${rs.length} pass`); for (const r of rs.filter(r => !r.ok)) console.log(`  FAIL ${r.name}${r.detail ? '\n       ' + JSON.stringify(r.detail).slice(0, 600) : ''}`); }
  console.log(`\nTOTAL ${results.length - fail.length}/${results.length} pass, ${fail.length} fail`);
  if (file) fs.writeFileSync(file, JSON.stringify(results, null, 1));
  return fail.length;
}
module.exports = { openGame, closeAll, check, report, source, results, ROOT };
