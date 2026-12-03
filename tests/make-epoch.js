// Prints a new daily-schedule epoch for the bank as it stands in index.html.
// Usage: node tests/make-epoch.js 2027-02-01   (start date at least two days after you publish)
// Paste the printed line into index.html just before /*NEXT-EPOCH*/ (with a leading comma), then run the suite.
const H = require('./harness');
const from = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(from || '')) { console.error('Give a start date: node tests/make-epoch.js YYYY-MM-DD'); process.exit(1); }
(async () => { const g = await H.openGame({ rev: 'WORK', time: new Date().toISOString() }); console.log(',' + await g.page.evaluate(f => __G.epochFrom(f), from)); await H.closeAll(); })();
