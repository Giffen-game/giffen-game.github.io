# George's voice (Kokoro). Writes the line to <out>.wav and prints "<out> <seconds> s".
# With --words also prints a JSON line of word timings, measured from audio: each word ends where the audio of the line
# spoken up to that word stops (trailing silence trimmed), capped at where the whole line's voice ends.
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D = os.environ.get('TTS_MODELS', os.path.join(os.path.dirname(os.path.abspath(__file__)), '.tts')); k = Kokoro(os.path.join(D, 'kokoro.onnx'), os.path.join(D, 'voices.bin'))
args = [a for a in sys.argv[1:] if a != '--words']; voice, speed, text, out = args[0], float(args[1]), args[2], args[3]
say = lambda t: k.create(t, voice=voice, speed=speed, lang='en-gb')
def voiced(s, sr):  # first and last sample louder than -36 dB (20 ms windows)
  n = int(sr * .02); e = [np.abs(s[i:i + n]).max() for i in range(0, len(s), n)]; on = [i for i, v in enumerate(e) if v > .016]
  return on[0] * n / sr, (on[-1] + 1) * n / sr
s, sr = say(text); sf.write(out, s, sr); print(out, round(len(s) / sr, 2), 's')
if '--words' in sys.argv:
  W = text.split(); a, b = voiced(s, sr); ends = [voiced(*say(' '.join(W[:i + 1])))[1] for i in range(len(W) - 1)] + [b]
  ends = [min(e, b) for e in ends]  # a prefix said alone runs a little long at its end; keep within the line
  ends = [max(e, ends[i - 1] + .08) if i else e for i, e in enumerate(ends)]
  print(json.dumps([{'w': w, 's': round(ends[i - 1] if i else a, 3), 'e': round(ends[i], 3)} for i, w in enumerate(W)]))
