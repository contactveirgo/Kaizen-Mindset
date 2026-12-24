import numpy as np, json, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000
import sys
C = sys.argv[1]; D = '/home/user/w/v/'; SEG = json.load(open(D + f'seg_{C}.json')); DUR = SEG['END']
CFG = dict(pc=dict(bpm=104, tr=0, brk=(SEG.get('d1',[0])[0], SEG.get('d3',[0])[0])), hk=dict(bpm=98, tr=-2, brk=(SEG.get('e1',[0])[0], SEG.get('f3',[0])[0])))[C]
rng = np.random.default_rng(7)
N = int(DUR * SR) + SR * 2

def bp(x, lo, hi, o=2):
    return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2):
    return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2):
    return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def env(n, a, d, curve=4):
    t = np.arange(n) / SR
    e = np.minimum(t / max(a, 1e-4), 1) * np.exp(-np.maximum(t - a, 0) * curve / max(d, 1e-4))
    return e
def T(d):
    return np.arange(int(d * SR)) / SR
def norm(x, p=1.0):
    m = np.max(np.abs(x)) or 1
    return x / m * p
def noise(d):
    return rng.standard_normal(int(d * SR))
def sweep_noise(d, f0, f1, q=0.6, steps=40):
    n = noise(d); out = np.zeros_like(n); L = len(n); seg = L // steps
    for i in range(steps):
        f = f0 * (f1 / f0) ** (i / steps)
        a, b = i * seg, (i + 1) * seg if i < steps - 1 else L
        y = bp(n[max(0, a - 2000):b], max(40, f * (1 - q / 2)), min(SR / 2 - 100, f * (1 + q / 2)))
        out[a:b] = y[-(b - a):]
    return out

# ---------- sound effects ----------
def whoosh(d=0.55, f0=300, f1=3500):
    t = T(d); x = sweep_noise(d, f0, f1) * np.sin(np.pi * t / d) ** 2
    return norm(x, .8)
def whooshbig():
    a = whoosh(1.4, 150, 5000); return norm(a + 0.3 * lp(noise(1.4), 200) * np.sin(np.pi * T(1.4) / 1.4) ** 2, .9)
def swoosh():
    return whoosh(.35, 1200, 5000) * .7
def swish():
    d = .16; return norm(hp(noise(d), 3000) * env(int(d * SR), .02, .12), .35)
def tick():
    d = .05; t = T(d); return norm(np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 90), .35)
def tick2():
    d = .06; t = T(d); return norm(np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 70) + .3 * hp(noise(d), 4000) * np.exp(-t * 120), .4)
def pop():
    d = .14; t = T(d); f = 900 * np.exp(-t * 18) + 250
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 32), .7)
def blip(i=0):
    d = .12; t = T(d); f = 520 * 2 ** (i / 12)
    return norm((np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 28), .5)
def boom():
    d = 1.6; t = T(d); f = 38 + 110 * np.exp(-t * 9)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6)
    crack = lp(noise(d), 2500) * np.exp(-t * 18)
    return norm(sub + .45 * crack, 1)
def impact():
    d = .9; t = T(d); f = 55 + 160 * np.exp(-t * 14)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5) + .5 * bp(noise(d), 300, 4000) * np.exp(-t * 22), .95)
def riser(d=1.9):
    t = T(d); f = 180 * (8 ** (t / d))
    tone = sum(np.sin(2 * np.pi * np.cumsum(f * k) / SR) / k for k in (1, 2, 3))
    x = .35 * tone + sweep_noise(d, 400, 9000) * .9
    return norm(x * (t / d) ** 2, .7)
def slash():
    d = .3; t = T(d); return norm(sweep_noise(d, 6000, 1500, .5) * np.exp(-t * 12) + .4 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 25), .8)
def brush():
    d = .45; t = T(d); return norm(bp(noise(d), 500, 4000) * np.sin(np.pi * t / d) ** .7 * (1 + .5 * np.sin(2 * np.pi * 23 * t)), .6)
def ding(f=1320):
    d = 1.4; t = T(d)
    return norm(sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) * a for r, k, a in ((1, 3, 1), (2.76, 6, .4), (5.4, 10, .2))), .5)
def crumble():
    d = .9; t = T(d); g = (rng.random(int(d * SR)) < .004).astype(float)
    x = lp(np.convolve(g, np.exp(-np.arange(400) / 60), 'same') * noise(d), 3000) + .6 * lp(noise(d), 300)
    return norm(x * np.exp(-t * 3), .8)
def page():
    d = .5; t = T(d); return norm(bp(noise(d), 1500, 7000) * np.sin(np.pi * t / d) ** 3, .5)
def boing():
    d = .6; t = T(d); f = 220 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6), .6)
def click():
    d = .08; t = T(d); return norm(hp(noise(d), 1500) * np.exp(-t * 80) + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60), .7)
def gong():
    d = 3.0; t = T(d); f = 110
    x = sum(np.sin(2 * np.pi * f * r * t + r) * np.exp(-t * k) * a for r, k, a in ((1, .8, 1), (1.48, 1.2, .6), (2.0, 1.6, .5), (2.73, 2.2, .35), (3.9, 3, .25)))
    return norm(x * np.minimum(t / .01, 1), .8)

GEN = dict(whoosh=whoosh, whooshbig=whooshbig, swoosh=swoosh, swish=swish, tick=tick, tick2=tick2, pop=pop, boom=boom,
           impact=impact, riser=riser, slash=slash, brush=brush, ding=ding, crumble=crumble, page=page, boing=boing, click=click, gong=gong)
sfx = np.zeros(N)
blipn = 0
for k, t, g in json.load(open(D + f'sfx_{C}.json')):
    if k == 'blip':
        x = blip(blipn); blipn += 1
    else:
        x = GEN[k]()
    i = int(t * SR); x = x[:N - i]; sfx[i:i + len(x)] += x * g
sfx *= 0.55

# ---------- music: 104 bpm, A minor, Am F C G ----------
BPM = CFG['bpm']; beat = 60 / BPM; bar = beat * 4
mus = np.zeros(N); drums = np.zeros(N)
def add(buf, x, t):
    i = int(t * SR)
    if i >= N: return
    x = x[:N - i]; buf[i:i + len(x)] += x
def kick():
    d = .4; t = T(d); f = 45 + 120 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def clap():
    d = .25; t = T(d); e = np.exp(-t * 18) * (1 + (t < .03) * np.sin(2 * np.pi * 100 * t) ** 2)
    return bp(noise(d), 900, 5000) * e * .6
def hat(o=False):
    d = .2 if o else .05; t = T(d); return hp(noise(d), 7000) * np.exp(-t * (14 if o else 70)) * .25
def saw(f, d):
    t = T(d); return sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 12))
def pluck(f, d=.35, det=(1, 1.006, .994)):
    t = T(d); x = sum(saw(f * m, d) for m in det) / 3
    return lp(x, 2600) * np.exp(-t * 7)
def bassn(f, d):
    t = T(d); return lp(saw(f, d), 500) * np.minimum(t / .005, 1) * np.exp(-t * 3)
nt = lambda m: 440 * 2 ** ((m + CFG['tr'] - 69) / 12)
chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
roots = [45, 41, 36, 43]
arp = [0, 1, 2, 1, 2, 0, 1, 2]
start = 0.3
breakdown = CFG['brk']
t0 = start; bi = 0
while t0 < DUR - .2:
    c = chords[bi % 4]; r = roots[bi % 4]
    for b in range(4):
        tb = t0 + b * beat
        if tb >= DUR - .2: break
        inbreak = breakdown[0] <= tb < breakdown[1]
        if not inbreak:
            add(drums, kick() * .9, tb)
            if b in (1, 3): add(drums, clap(), tb)
            for h in range(4):
                add(drums, hat(h == 2), tb + h * beat / 4)
            add(mus, bassn(nt(r), beat * .9) * .5, tb + beat / 2)
            add(mus, bassn(nt(r), beat * .45) * .35, tb)
        # arp eighths (always, softer in break)
        for e in range(2):
            n = c[arp[(b * 2 + e) % 8]] + 12
            add(mus, pluck(nt(n), .3) * (.12 if inbreak else .17), tb + e * beat / 2)
    # chord stab pad per bar
    pad_d = bar
    pad = sum(lp(saw(nt(n), pad_d), 1200) for n in c) / 3 * np.sin(np.pi * T(pad_d) / pad_d) ** .5
    add(mus, pad * .07, t0)
    t0 += bar; bi += 1
music = mus + drums * .8
# fade out last 0.8s after final hit, fade-in nothing (hook slams)
music[:int(start * SR)] = 0
fo = int((DUR - 0.9) * SR); fe = int(DUR * SR)
music[fo:fe] *= np.linspace(1, 0, fe - fo); music[fe:] = 0
music = norm(music, .5)

sf.write(D + f'music_{C}.wav', music.astype(np.float32), SR)
sf.write(D + f'sfx_{C}.wav', norm(sfx, .9).astype(np.float32), SR)
print('ok', len(json.load(open(D + f'sfx_{C}.json'))))
