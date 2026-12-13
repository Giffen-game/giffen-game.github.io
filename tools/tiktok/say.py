import sys, soundfile as sf
from kokoro_onnx import Kokoro
import os; D = os.environ.get('TTS_MODELS', os.path.join(os.path.dirname(os.path.abspath(__file__)), '.tts')); k = Kokoro(os.path.join(D, 'kokoro.onnx'), os.path.join(D, 'voices.bin'))
voice, speed, text, out = sys.argv[1], float(sys.argv[2]), sys.argv[3], sys.argv[4]
s, sr = k.create(text, voice=voice, speed=speed, lang='en-gb')
sf.write(out, s, sr); print(out, round(len(s)/sr, 2), 's')
