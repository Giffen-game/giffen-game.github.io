// Builds bank.json (the answer lists the AI checker Worker trusts) from the real index.html.
//   node tools/build-bank.js          writes bank.json
// The regression suite rebuilds it and fails if the committed copy is out of date.
'use strict';
const fs = require('fs'), path = require('path');
const H = require('../tests/harness');
const OUT = path.join(__dirname, '..', 'bank.json');

async function build(page) {
  const b = await page.evaluate(() => {
    const G = window.__G, out = { version: G.GAME_VERSION, revs: {} };
    for (const rev of [35, 4, 5, 6]) out.revs[rev] = G.bankFor(rev).map(q => Object.assign({ id: q.id, q: q.q, h: G.aiSig(q), ans: q.ans.map(a => [a.name, a.tier]) }, G.AI_BLOCK[q.id] ? { no: G.AI_BLOCK[q.id] } : {}));
    return out;
  });
  return JSON.stringify(b) + '\n';
}
module.exports = { build, OUT };

if (require.main === module) (async () => {
  const g = await H.openGame({ rev: 'WORK' });
  const txt = await build(g.page);
  await g.close(); await H.closeAll();
  fs.writeFileSync(OUT, txt);
  console.log(`bank.json: ${(txt.length / 1024).toFixed(0)} KB`);
  process.exit(0);
})();
