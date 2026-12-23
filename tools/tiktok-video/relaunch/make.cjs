// Relaunch videos: node tools/tiktok-video/relaunch/make.cjs <scene> [...]   (OUT=folder, FROM=/TO= seconds to redo part as a check)
// scenes/<name>.js sets window.SCENE = { dur, draw(t), music, cues: [[t, sfx, vol]], voAt: [t], cover: t } and may list voice lines in VOICE below.
// Writes <OUT>/<name>/<name>.mp4 and cover.png, and a check sheet of frames at 0, 0.5, 1, 2 ... s in CHECK (default <OUT>).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const HERE = __dirname, TOOLS = path.join(HERE, '..'), ROOT = path.resolve(HERE, '../../..'), FPS = 30;
const OUT = path.resolve(process.env.OUT || path.join(ROOT, 'preview/relaunch')), CHECK = path.resolve(process.env.CHECK || OUT), CAP = path.resolve(process.env.CAP || path.join(ROOT, 'preview/cap'));
const VOICE = JSON.parse(fs.readFileSync(path.join(HERE, 'voice.json'), 'utf8'));
const url = f => 'file://' + f;
async function make(name) {
  const tmp = path.join(HERE, 'frames', name), out = path.join(OUT, name); fs.mkdirSync(tmp, { recursive: true }); fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(CHECK, { recursive: true });
  if (!fs.existsSync(path.join(TOOLS, 'sfx'))) execFileSync('python3', [path.join(TOOLS, 'sfx.py')]);
  const v = VOICE[name], vo = (v?.lines || []).map((t, i) => { const f = path.join(tmp, `vo${i}.wav`), j = f + '.json', key = JSON.stringify([t, v.speed]); let c = fs.existsSync(j) && JSON.parse(fs.readFileSync(j)); if (!c || c.key !== key) { const o = execFileSync('python3', [path.join(TOOLS, 'say.py'), 'bm_george', String(v.speed || 1.1), t, f, '--words'], { encoding: 'utf8' }).trim().split('\n'); c = { key, d: parseFloat(o[0].split(' ').at(-2)), words: JSON.parse(o[1]) }; fs.writeFileSync(j, JSON.stringify(c)); } return { f, d: c.d, words: c.words }; });
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })).newPage(), errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const caps = {}; for (const c of v?.caps || []) caps[c] = JSON.parse(fs.readFileSync(path.join(CAP, c, 'meta.json')));
  fs.writeFileSync(path.join(tmp, 'stage.html'), `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Bourse;src:url(${url(path.join(ROOT, 'tiktok/fonts/Bourse.ttf'))})}@font-face{font-family:'Pixelify Sans';src:url(${url(path.join(ROOT, 'fonts/pixelify-sans-400.woff2'))})}body{margin:0;background:#000}</style><canvas id="cv" width="1080" height="1920" style="position:fixed;left:0;top:0"></canvas>`);
  await p.goto(url(path.join(tmp, 'stage.html')));
  await p.evaluate(async ([vo, caps, capDir, art]) => { window.VO = vo; window.CAPS = caps; window.CAPDIR = capDir; window.ART = art; await Promise.all(['40px Bourse', "40px 'Pixelify Sans'"].map(f => document.fonts.load(f))); }, [vo.map(({ d, words }) => ({ d, words })), caps, url(CAP) + '/', url(path.join(ROOT, 'art')) + '/']);
  await p.addScriptTag({ path: path.join(HERE, 'kit.js') });
  for (const f of fs.readdirSync(path.join(HERE, 'scenes')).filter(f => f.startsWith('_'))) await p.addScriptTag({ path: path.join(HERE, 'scenes', f) });
  await p.addScriptTag({ path: path.join(HERE, 'scenes', name + '.js') });
  const S = await p.evaluate(() => { const { dur, music, cues = [], voAt = [], cover = 0 } = SCENE; return { dur, music, cues, voAt, cover }; }), n = Math.round(S.dur * FPS);
  const snap = async t => { await p.evaluate(async t => { K.g.setTransform(1, 0, 0, 1, 0, 0); await SCENE.draw(t); }, t); return p.screenshot({ type: 'jpeg', quality: 97 }); };
  const sheet = [0, .5, ...Array.from({ length: Math.floor(S.dur - .01) }, (_, i) => i + 1), S.dur - 1 / FPS], tiles = [];
  for (const [i, t] of sheet.entries()) { const f = path.join(tmp, `s${String(i).padStart(2, '0')}.jpg`); fs.writeFileSync(f, await snap(Math.round(t * FPS) / FPS)); tiles.push(f); }
  const cols = 8, rows = Math.ceil(tiles.length / cols); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(tmp, 's%02d.jpg'), '-vf', `scale=270:-1,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', '-update', '1', path.join(CHECK, name + '-sheet.png')]); tiles.forEach(f => fs.unlinkSync(f));
  await p.evaluate(async t => { K.g.setTransform(1, 0, 0, 1, 0, 0); await SCENE.draw(t); }, S.cover); await p.screenshot({ path: path.join(out, 'cover.png') });
  if (!process.env.SHEET) {
    const vid = path.join(tmp, 'v.mp4'), ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', vid], { stdio: ['pipe', 'inherit', 'inherit'] }), done = new Promise((r, j) => ff.on('close', c => c ? j(new Error('ffmpeg ' + c)) : r()));
    for (let i = 0; i < n; i++) { const buf = await snap(i / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); } ff.stdin.end(); await done;
    const wav = path.join(tmp, 'a.wav'); fs.writeFileSync(path.join(tmp, 'mix.json'), JSON.stringify({ dur: S.dur, music: S.music, cues: S.cues, vo: S.voAt.map((t, i) => [t, vo[i].f, vo[i].d]), sfx: path.join(TOOLS, 'sfx'), out: wav })); const lu = execFileSync('python3', [path.join(HERE, 'mix.py'), path.join(tmp, 'mix.json')], { encoding: 'utf8' }).trim();
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', vid, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-ac', '2', '-t', String(S.dur), '-movflags', '+faststart', path.join(out, name + '.mp4')]);
    console.log(name, S.dur + 's', lu);
  }
  const bad = await p.evaluate(() => [...K.BAD]); console.log(name, bad.length ? 'OUTSIDE SAFE AREA: ' + bad.join(' | ') : 'safe area ok', vo.length ? 'voice ' + vo.map((x, i) => `${S.voAt[i]}+${x.d.toFixed(2)}`).join(' ') : '', errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : ''); await b.close();
}
(async () => { for (const n of process.argv.slice(2)) await make(n); })().catch(e => { console.error(e); process.exit(1); });
