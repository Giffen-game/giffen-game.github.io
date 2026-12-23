# Chiptune sound effects in the game's square-wave style (its tone() beeps), 44.1 kHz mono WAVs.
import numpy as np, soundfile as sf, os
R = 44100; os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs('sfx', exist_ok=True)
def env(n, a=.004, d=None):
    e = np.ones(n); k = max(1, int(a * R)); e[:k] = np.linspace(0, 1, k)
    if d: e *= np.exp(-np.arange(n) / (d * R))
    return e
def sq(f, dur, vol=.25, d=None, duty=.5):
    t = np.arange(int(dur * R)) / R; f = np.broadcast_to(f, t.shape) if np.ndim(f) else f
    ph = np.cumsum(np.full(t.shape, f) if not np.ndim(f) else f) / R
    return vol * np.where((ph % 1) < duty, 1, -1) * env(len(t), d=d)
def noise(dur, vol=.2, d=.05): n = int(dur * R); return vol * np.random.default_rng(1).uniform(-1, 1, n) * env(n, d=d)
def cat(*xs): return np.concatenate(xs)
def mix(*xs):
    L = max(len(x) for x in xs); o = np.zeros(L)
    for x in xs: o[:len(x)] += x
    return o
def save(name, x): sf.write(f'sfx/{name}.wav', np.clip(x, -1, 1).astype(np.float32), R)
save('key', mix(noise(.03, .25, .006), sq(1800, .02, .06, .005)))
save('tick', sq(1400, .025, .12, .01, .25))
save('land', mix(sq(np.linspace(220, 110, int(.18 * R)), .18, .35, .08), noise(.08, .25, .02)))
save('low', cat(sq(392, .09, .18, .06), sq(294, .16, .18, .1)))
save('giffen', mix(cat(*[sq(f, .07, .16, .1) for f in (523, 659, 784, 1047)], sq(1319, .35, .16, .2)), cat(np.zeros(int(.28 * R)), noise(.4, .05, .15))))
save('whoosh', noise(.25, .25, .09) * np.linspace(.2, 1, int(.25 * R)) ** 2)
save('pop', sq(np.linspace(600, 1200, int(.06 * R)), .06, .2, .04))
save('flip', mix(noise(.035, .3, .008), sq(900, .03, .08, .01)))
save('ring', cat(*([sq(1320, .05, .16), np.zeros(int(.06 * R))] * 4)))
save('cash', cat(sq(1568, .06, .16, .05), sq(2093, .25, .16, .12)))
save('stamp', mix(sq(np.linspace(160, 70, int(.2 * R)), .2, .4, .07), noise(.12, .35, .03)))
save('buzz', mix(sq(110, .32, .3, .25), sq(116, .32, .25, .25)))
save('boom', mix(sq(np.linspace(120, 38, int(.4 * R)), .4, .5, .14), noise(.2, .3, .05)))
save('msg', cat(sq(880, .05, .2, .04), sq(1320, .09, .2, .05)))
save('riser', noise(.7, .22) * np.linspace(0, 1, int(.7 * R)) ** 2)
save('scribble', cat(*[mix(noise(.05, .16, .03), np.zeros(int(.07 * R))) for _ in range(4)]))
print(sorted(os.listdir('sfx')))
