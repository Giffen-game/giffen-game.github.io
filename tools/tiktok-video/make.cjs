// Giffen TikTok video maker: videos drawn in the game's own pixel art. See README.md.
//   node tools/tiktok-video/make.cjs <name> [...]
// A video is scenes/<name>.js (sets window.SCENE = { dur, draw(t), audio, voAt }) -> <OUT>/<name>.mp4 at 30 fps.
const pw = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), HERE = __dirname, OUT = path.resolve(ROOT, process.env.OUT || 'preview/tiktok');
const FPS = 30, VOICE = process.env.VOICE || 'bm_george';
// the test harness opens the real game; draw at 1 device px per CSS px so the canvas is exactly 1080 x 1920
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async o => { const b = await launch(o), nc = b.newContext.bind(b); b.newContext = opt => nc({ ...opt, deviceScaleFactor: 1 }); return b; };
const H = require(path.join(ROOT, 'tests/harness.js'));
// lines each voiced scene speaks; scenes read their lengths from window.VOD. Every voiced video gets burned-in captions,
// timed from word timings measured on the audio itself (say.py --words, window.VOW).
const VO = {
  'tea-vs-potatoes': ['Both prices go up.', 'Tea loses its queue.', 'The potato queue grows.', "That's a Giffen good."],
  'money-printer': ["Print money, and everyone's rich?", 'Not quite.', 'Same goods, more money chasing them.', 'So every price goes up.', "That's inflation."],
};
// expose a few of the game's own drawing helpers next to the test harness's export
const mutate = html => { const m = '\n}\n</script>', at = html.lastIndexOf(m); return html.slice(0, at) + '\n;window.__X={GLYPH,fxPerson,fxText,fxTextW,money,SPR,drawScene,QUOTES,GOLD,EVENTS,TIERS};' + html.slice(at); };
// Opens the real game (throwaway browser, no save touched), swaps the page for a 1080 x 1920 canvas with the game's art loaded,
// and adds the engine plus any extra scripts. Used by the videos here and by the slideshow backdrops (tools/tiktok-art.js).
async function openCanvas({ night = false, vo = [], words = [], scripts = [] } = {}) {
  const g = await H.openGame({ viewport: { width: 1080, height: 1920 }, time: night ? '2026-12-14T21:30:00Z' : '2026-12-14T11:00:00Z', mutate });
  const p = g.page;
  await p.evaluate(() => { const d = document.getElementById('intro'); if (d?.open) d.close(); });
  // the game's real skyline, drawn at 6 screen px per art px (180 x 60 art px)
  const sky = await p.evaluate(() => { const b = document.getElementById('scene'); b.style.cssText += ';width:1080px!important;height:360px!important;max-width:none!important'; __X.drawScene(); return document.getElementById('sky').toDataURL(); });
  await p.evaluate(async ([sky, vod, vow]) => {
    for (let i = 1; i < 5000; i++) { clearInterval(i); clearTimeout(i); cancelAnimationFrame(i); } document.body.innerHTML = '<canvas id="cv" width="1080" height="1920" style="position:fixed;left:0;top:0"></canvas>'; document.body.style.cssText = 'margin:0;background:#000;overflow:hidden';
    const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
    window.IMG = {}; for (const n of ['strip', 'street', 'vault', 'floor', 'floor1', 'wall', 'frame', 'medals']) IMG[n] = await load(`art/${n}.png`);
    IMG.sky = await load(sky); window.VOD = vod; window.VOW = vow;
    await Promise.all([document.fonts.load('40px Bourse'), document.fonts.load("40px 'Pixelify Sans'")]);
  }, [sky, vo, words]);
  await p.addScriptTag({ path: path.join(HERE, 'eng.js') });
  for (const f of scripts) await p.addScriptTag({ path: f });
  return g;
}
async function render(name) {
  const file = path.join(HERE, 'scenes', name + '.js');
  if (!fs.existsSync(file)) throw new Error('no scene called ' + name);
  const dir = path.join(HERE, 'frames', name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const vo = (VO[name] || []).map((t, i) => { const f = path.join(dir, `vo${i}.wav`); const o = execFileSync('python3', [path.join(HERE, 'say.py'), VOICE, '1.1', t, f, '--words'], { encoding: 'utf8' }).trim().split('\n'); return { f, d: parseFloat(o[0].split(' ').slice(-2)[0]), words: JSON.parse(o[1]) }; });
  const templates = fs.readdirSync(path.join(HERE, 'scenes')).filter(f => f.startsWith('_')).sort().map(f => path.join(HERE, 'scenes', f));
  const g = await openCanvas({ night: /phone|night/.test(name), vo: vo.map(v => v.d), words: vo.map(v => v.words), scripts: [...templates, file] }), p = g.page;
  const shot = f => p.screenshot({ path: f, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  {
    if (!fs.existsSync(path.join(HERE, 'sfx'))) execFileSync('python3', [path.join(HERE, 'sfx.py')]);
    const dur = await p.evaluate(() => SCENE.dur), n = Math.round(dur * FPS);
    for (let i = 0; i < n; i++) { await p.evaluate(t => { SCENE.draw(t); ENG.captions(t, SCENE.voAt || []); }, i / FPS); await shot(`${dir}/${String(i).padStart(5, '0')}.png`); }
    const { audio, bad, voAt } = await p.evaluate(() => ({ audio: SCENE.audio || [], bad: [...new Set(ENG.BAD)], voAt: SCENE.voAt || [] }));
    // audio: silence bed + sound effects + voice lines, each placed at its time
    const cues = [...audio.map(([t, s, v = 1]) => ({ f: path.join(HERE, 'sfx', s + '.wav'), t, v })), ...voAt.map((t, i) => ({ f: vo[i].f, t, v: 2.2 }))];
    const ins = cues.flatMap(c => ['-i', c.f]);
    const mix = cues.map((c, i) => `[${i + 2}:a]aformat=sample_rates=44100:channel_layouts=mono,adelay=${Math.round(c.t * 1000)},volume=${c.v}[a${i}]`).join(';') + (cues.length ? ';' : '') + `[1:a]${cues.map((c, i) => `[a${i}]`).join('')}amix=inputs=${cues.length + 1}:duration=first:normalize=0[a]`;
    fs.mkdirSync(OUT, { recursive: true });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${dir}/%05d.png`, '-f', 'lavfi', '-t', String(dur), '-i', 'anullsrc=r=44100:cl=mono', ...ins,
      '-filter_complex', mix, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'slow', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-movflags', '+faststart', path.join(OUT, name + '.mp4')]);
    console.log(name, dur.toFixed(1) + 's', 'sounds:', cues.length, 'voice:', vo.map(v => v.d.toFixed(1) + 's').join(' / ') || 'none', 'page errors:', [...new Set(g.errors.map(e => String(e.message || e).slice(0, 70)))].join(' | ') || 'none', bad.length ? 'SAFE-ZONE: ' + bad.join(' ; ') : 'safe zone ok');
  }
  fs.rmSync(dir, { recursive: true, force: true }); await g.close();
}
module.exports = { openCanvas };
if (require.main === module) (async () => { for (const n of process.argv.slice(2)) await render(n); await H.closeAll(); })().catch(e => { console.error(e.message); process.exit(1); });
