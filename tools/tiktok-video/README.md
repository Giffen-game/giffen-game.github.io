# TikTok video maker

Makes Giffen's TikTok videos from the game's own pixel art: the real skyline, street, vault and trading floor, its fonts, tier colours and sprites. Except in `relaunch/` (below), nothing is screen-recorded; every frame is drawn, so motion is smooth and renders are identical every time.

```
OUT=preview/tiktok node tools/tiktok-video/make.cjs 10-or-100-1-loans tea-vs-potatoes
```

- **Videos** are `scenes/<name>.js` and come out as `<OUT>/<name>.mp4`: 1080 x 1920, 30 fps, with sound effects (and a voice for the scenes listed in `VO` in `make.cjs`).
- `OUT` defaults to `preview/tiktok`, which git ignores.

## Rules every post follows

- Hook on screen from the first frame; videos 7 to 12 seconds, no end card.
- "PLAY FREE: GIFFEN-GAME.GITHUB.IO" stays on screen the whole time (the bio link can't be clicked).
- TikTok's safe zone (measured on an iPhone): nothing important in the top 300 px, the bottom 460 px, the left 90 px or the right 160 px. Every render checks this and prints `safe zone ok` or the parts that break it (`ENG.keep`).
- Voiced videos get burned-in captions (2-3 words at a time, the word being said in gold) in the band above the watermark. Their timing is measured from the voice audio itself (`say.py --words`), not guessed.
- The viewer plays: ask first (a countdown), then the answer.
- Scores, tiers, events and quotes must match the game (`question-bank.js`, `EVENTS`, `QUOTES`). Tiers are hand-curated estimates, never player data. Don't post a prompt that is in the Daily within the next few months.

## The 24 Dec 2026 relaunch videos (`relaunch/`)

A second, plainer kit: big sans-serif text, one thing at a time, a different look per video, and real gameplay.

1. **Film the real game:** `node tools/tiktok-video/play.cjs '{"name":"v1","ids":[72],"out":"<dir>","plays":[{"type":"job losses"}]}'` plays Practice with those prompts and saves every frame plus what was typed and scored. More than one `plays` entry clicks on to the next prompt; `finish` films the results screen.
2. **Make a video:** `CAP=<dir> OUT=<dir> CHECK=<dir> node tools/tiktok-video/relaunch/make.cjs <scene>` writes the mp4 and cover, and a check sheet (frames at 0, 0.5 and 1 second, then every second). `SHEET=1` makes only the check sheet and cover.

- Scenes are `relaunch/scenes/<name>.js`; `voice.json` lists the filmed plays and spoken lines each one uses. `_play.js` cuts up filmed frames, `_diagrams.js` draws the A-level diagrams from equations, `_sudden.js` is the 4-3-2 countdown.
- `mix.py` writes an original music bed and mixes everything to about -14 LUFS.
- Text needs the Inter font installed (`Inter Display Black`).

## Files

- `eng.js`: the drawing engine (panels, text, big hooks, captions, people, confetti, watermark, safe-zone check).
- `scenes/_rapid.js`: the "10 points or 100?" templates: `RAPID` (say your answer, then answers slam in, the 100 last) and `PICK` (four answers, which one scores 100?). `scenes/_phone.js`: "Who said it?" (one quote, three names, a countdown). Other scenes are one-offs.
- `backdrops.js`: the game-art backgrounds behind the slideshows (the looks in `tools/tiktok-style.js`). The slideshows themselves are made by `tools/tiktok-*.js` (see `tiktok/README.md`).
- `sfx.py`: makes the chiptune sound effects into `sfx/` (runs by itself the first time).
- `say.py`: the voice (Kokoro, British voice `bm_george`). It needs `pip install kokoro-onnx soundfile` and the two model files in `tools/tiktok-video/.tts/` (or `TTS_MODELS`):
  - https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx saved as `kokoro.onnx`
  - https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin saved as `voices.bin`

Needs Node with Playwright (as for the tests), ffmpeg, and Python 3 with numpy and soundfile.
