# TikTok maker

Makes Giffen's TikTok videos and slideshows from the game's own pixel art: the real skyline, street, vault and trading floor, its fonts, tier colours and sprites. Nothing is screen-recorded; every frame is drawn, so motion is smooth and renders are identical every time.

```
OUT=preview/tiktok node tools/tiktok/make.cjs 10-or-100-1-loans tea-vs-potatoes covers
```

- **Videos** are `scenes/<name>.js` and come out as `<OUT>/<name>.mp4`: 1080 x 1920, 30 fps, with sound effects (and a voice for the scenes listed in `VO` in `make.cjs`).
- **Slideshows** are `slides/<name>.js` and come out as `<OUT>/<name>/01.png, 02.png ...`.
- `OUT` defaults to `preview/tiktok`, which git ignores.

## Rules every post follows

- Hook on screen from the first frame; videos 7 to 12 seconds, no end card.
- "PLAY FREE: GIFFEN-GAME.GITHUB.IO" stays on screen the whole time (the bio link can't be clicked).
- TikTok's safe zone: nothing important in the top 150 px, the bottom 400 px or the right 130 px. Every render checks this and prints `safe zone ok` or the parts that break it (`ENG.keep`).
- Scores, tiers, events and quotes must match the game (`question-bank.js`, `EVENTS`, `QUOTES`). Tiers are hand-curated estimates, never player data. Don't post a prompt that is in the Daily within the next few months.

## Files

- `eng.js`: the drawing engine (panels, text, score plate, people, confetti, watermark, safe-zone check).
- `scenes/_ten.js`: the "10 points or 100?" template. `scenes/_phone.js`: the "Which economist is calling?" template. Other scenes are one-offs.
- `slides/_looks.js`: the five slideshow looks, each with its own background, accent colour and cover:
  - Yesterday's answers: trading floor, green.
  - Guess the tier: vault, pink.
  - Climb the price list: street by day, blue.
  - Who said it?: phone box at night, red.
  - Next week: skyline at dusk, orange.
- `sfx.py`: makes the chiptune sound effects into `sfx/` (runs by itself the first time).
- `say.py`: the voice (Kokoro, British voice `bm_george`). It needs `pip install kokoro-onnx soundfile` and the two model files in `tools/tiktok/.tts/` (or `TTS_MODELS`):
  - https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx saved as `kokoro.onnx`
  - https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin saved as `voices.bin`

Needs Node with Playwright (as for the tests), ffmpeg, and Python 3 with numpy and soundfile.
