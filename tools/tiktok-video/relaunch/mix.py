# Sound for one video: an original chiptune beat, the sound effects and the voice, set to -14 LUFS with peaks under -1 dB.
import json, sys, subprocess, re, numpy as np, soundfile as sf
J = json.load(open(sys.argv[1])); R = 44100; N = int(J['dur'] * R); M = J.get('music') or {}
hz = lambda m: 440 * 2 ** ((m - 69) / 12); rnd = np.random.default_rng(M.get('seed', 1))
def dec(n, d): return np.exp(-np.arange(n) / (d * R))
def lp(x, k): return np.convolve(x, np.ones(k) / k, 'same')
def pulse(f, n, duty=.5): return np.where((np.arange(n) * f / R) % 1 < duty, 1., -1.)
def add(b, x, t, v):
    i = int(t * R)
    if i >= N or i < 0: return
    x = x[:N - i]; b[i:i + len(x)] += x * v
def kick(): n = int(.22 * R); return np.sin(2 * np.pi * np.cumsum(45 + 130 * dec(n, .025)) / R) * dec(n, .09)
def snare(): n = int(.16 * R); return rnd.uniform(-1, 1, n) * dec(n, .045) * .7 + np.sin(2 * np.pi * 190 * np.arange(n) / R) * dec(n, .03) * .5
def hat(o=False): n = int((.12 if o else .04) * R); x = rnd.uniform(-1, 1, n); return (x - lp(x, 4)) * dec(n, .05 if o else .012)
drums, tune = np.zeros(N), np.zeros(N)
if M:
    beat = 60 / M['bpm']; st = beat / 4; steps = int(J['dur'] / st) + 1; prog = M['prog']; per = M.get('per', 16); sc = M.get('chord', [0, 3, 7, 12]); start = M.get('start', 0); stop = M.get('stop', [])
    K, S_, HH = M.get('kick', 'x...x...x...x...'), M.get('snare', '....x.......x...'), M.get('hat', 'x.x.x.x.x.x.x.x.'); arp = M.get('arp', [0, 1, 2, 3, 2, 1, 2, 3]); bl = M.get('bass', 'x..x..x.x..x..x.')
    for i in range(steps):
        t = i * st; k = i % 16; root = prog[(i // per) % len(prog)]
        if any(a <= t < b for a, b in stop): continue
        if K[k] == 'x': add(drums, kick(), t, .9)
        if S_[k] == 'x': add(drums, snare(), t, .5)
        if HH[k] != '.': add(drums, hat(HH[k] == 'o'), t, .22)
        if bl[k] == 'x': n = int(st * 1.7 * R); add(tune, lp(pulse(hz(root - 12), n), 24) * dec(n, .16), t, .42)
        if t >= start and arp and arp[i % len(arp)] is not None: n = int(st * 1.5 * R); add(tune, lp(pulse(hz(root + 12 + sc[arp[i % len(arp)] % len(sc)] + 12 * (arp[i % len(arp)] // len(sc))), n, M.get('duty', .25)), 3) * dec(n, M.get('ring', .09)), t, M.get('lead', .13))
bed = drums + tune; duck = np.ones(N)
for t, f, d in J['vo']: a, b = int(max(0, t - .06) * R), int((t + d) * R); duck[a:b] = .34
bed *= lp(duck, 2205) * M.get('vol', .8); mixd = bed
for c in J['cues']:
    x, sr = sf.read(f"{J['sfx']}/{c[1]}.wav"); add(mixd, x, c[0], (c[2] if len(c) > 2 else 1) * 1.5)
for t, f, d in J['vo']:
    x, sr = sf.read(f); x = np.interp(np.arange(int(len(x) * R / sr)) * sr / R, np.arange(len(x)), x); x /= max(1e-6, np.sqrt(np.mean(x[np.abs(x) > .02] ** 2))) / .2; add(mixd, np.tanh(x * 1.1), t, 1)
k = int(.012 * R); mixd[-k:] *= np.linspace(1, 0, k); mixd /= max(1e-6, np.abs(mixd).max()); tmp = J['out'] + '.raw.wav'
def lufs(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; e = e[e.rfind('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', e)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', e)[1])
sf.write(tmp, mixd, R); gain = -14 - lufs(tmp)[0]
c = .8
for _ in range(8):  # soft limit, measure, correct
    y = mixd * 10 ** (gain / 20); a = np.abs(y); y = np.where(a > c * .6, np.sign(y) * (c * .6 + c * .4 * np.tanh((a - c * .6) / (c * .4))), y); sf.write(J['out'], np.column_stack([y, y]), R); i, p = lufs(J['out'])
    if abs(i + 14) < .3 and p < -1: break
    if p > -1.2: c *= .92
    gain += -14 - i
print(f'{i:.1f} LUFS, peak {p:.1f} dB'); assert -15 < i < -13 and p < -.8, 'loudness out of range'
