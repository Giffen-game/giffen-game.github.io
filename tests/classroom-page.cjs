// Run after node tools/build-seo-pages.mjs. The teacher links must survive the nightly build.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const url = 'https://giffen-game.github.io/classroom/';
const page = read('classroom/index.html');
assert(page.includes('rel="canonical" href="' + url + '"'));
assert.equal(read('sitemap.xml').split('<loc>' + url + '</loc>').length, 2);
assert(read('llms.txt').includes(url));
for (const file of ['topics/index.html', 'how-to-play/index.html']) {
  assert(read(file).includes('href="/classroom/"'), file);
}
for (const topic of ['micro', 'macro', 'all']) {
  const timer = topic === 'all' ? 0 : 60;
  assert(page.includes(`href="/?mode=class&amp;n=3&amp;topic=${topic}&amp;timer=${timer}"`), topic);
}
console.log('PASS: classroom page discovery and three lesson presets');
