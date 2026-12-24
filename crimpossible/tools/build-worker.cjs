// Makes worker/worker.js: one file to paste into Cloudflare. It joins the game's own rules (engine.js) and worker/src.mjs.
const fs = require('fs'), path = require('path'), at = f => path.join(__dirname, '..', f), read = f => fs.readFileSync(at(f), 'utf8');
const eng = read('engine.js').replace(/'use strict';\n/, '').replace(/^if \(typeof module.*$/m, '');
fs.writeFileSync(at('worker/worker.js'), '// Made by tools/build-worker.cjs from engine.js and worker/src.mjs. Don\'t edit by hand.\n' + eng + read('worker/src.mjs').replace('/*NAMES*/', () => read('worker/names.js')));
console.log('wrote worker/worker.js');
