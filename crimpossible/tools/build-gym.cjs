// Packs gym/ and the three.js drawing library into gym.js, the one file the game loads. The first run fetches the two tools it needs into a temporary folder.
const fs = require('fs'), os = require('os'), path = require('path'), { execSync } = require('child_process'), ROOT = path.resolve(__dirname, '..'), KIT = process.argv[2] || path.join(os.tmpdir(), 'crimpossible-kit');
if (!fs.existsSync(path.join(KIT, 'node_modules/esbuild'))) { fs.mkdirSync(KIT, { recursive: true }); execSync('npm init -y && npm i --no-audit --no-fund three@0.188.0 esbuild@0.28.2', { cwd: KIT, stdio: 'ignore' }); }
process.env.NODE_PATH = path.join(KIT, 'node_modules');
require(path.join(KIT, 'node_modules/esbuild')).buildSync({ entryPoints: [path.join(ROOT, 'gym/scene.js')], bundle: true, minify: true, format: 'iife', globalName: 'GYM', target: 'es2020', nodePaths: [path.join(KIT, 'node_modules')], outfile: path.join(ROOT, 'gym.js'), logLevel: 'warning' });
const js = fs.readFileSync(path.join(ROOT, 'gym.js')); console.log(`gym.js: ${js.length >> 10} KB, ${require('zlib').gzipSync(js).length >> 10} KB to download`);
