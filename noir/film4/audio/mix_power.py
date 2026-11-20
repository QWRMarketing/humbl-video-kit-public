# Film 4 mix: "The Power of One" (Gavin Luke) + clean Gloom voice + 6 subtle SFX (Artlist catalog). 19 Nov 2026.
# Music runs unedited; only the intro (track 0-27.5 s) is slowed 4.6 % so the lift lands on "arrived." (28.83 s).
# Track drop (56.4 s) then falls at film 57.7 ("the Nasdaq fell 5.5%"). Hush for "Here is the part they leave out".
import subprocess, json, os
import numpy as np, soundfile as sf

D = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(D, 'power')
FILM, SR = 76.778167, 48000
N = int(round(FILM * SR))
vo, _ = sf.read(os.path.join(D, 'vo_v3_paced.wav'), dtype='float32')
LIFT_T, LIFT_F = 27.5, 28.83
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-t', str(LIFT_T), '-i', os.path.join(P, 'power.wav'), '-af',
                'rubberband=tempo=%.5f' % (LIFT_T / LIFT_F), '-c:a', 'pcm_f32le', os.path.join(P, 'intro_st.wav')], check=True)
intro, _ = sf.read(os.path.join(P, 'intro_st.wav'), dtype='float32')
mu, _ = sf.read(os.path.join(P, 'power.wav'), dtype='float32')
n0 = int(LIFT_F * SR)
intro = np.vstack([intro, np.zeros((max(0, n0 - len(intro)), 2), np.float32)])[:n0]
music = np.vstack([intro, mu[int(LIFT_T * SR):]])[:N]
music[:int(0.3 * SR)] *= np.linspace(0, 1, int(0.3 * SR))[:, None]
# level ride (dB): intro up, plateau down under the money run, hush for the turn, fade out after the last word
RIDE = [(0, 6), (27, 6), (28.8, 3), (40, 0), (57, 0), (58.5, 3), (64.15, 3), (64.5, -9), (66.2, -9), (66.8, 2), (75.3, 2), (76.78, -60)]
tt = np.arange(len(music)) / SR
music *= (10 ** (np.interp(tt, [p for p, _ in RIDE], [d for _, d in RIDE]) / 20))[:, None].astype(np.float32)
voice = np.zeros((N, 2), np.float32); voice[:len(vo)] = vo[:N]

def load(name):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(P, 'sfx', name + '.wav'), '-ar', '48000', '-ac', '2',
                    '-c:a', 'pcm_f32le', os.path.join(P, 'sfx', name + '_48.wav')], check=True)
    a, _ = sf.read(os.path.join(P, 'sfx', name + '_48.wav'), dtype='float32'); return a
def env(a):
    e = np.abs(a).max(1); k = int(0.01 * SR); return np.convolve(e, np.ones(k) / k, 'same')
sfx = np.zeros((N, 2), np.float32)
def place(a, t, peak_db, anchor='onset', fade_out=None):
    e = env(a)
    i = int(np.argmax(e > 0.2 * e.max())) if anchor == 'onset' else int(np.argmax(e))
    a = a * (10 ** (peak_db / 20) / np.abs(a).max())
    if fade_out:
        n = int(fade_out * SR); a = a[:i + n].copy(); f = int(0.4 * n); a[-f:] *= np.linspace(1, 0, f)[:, None]
    s = int(t * SR) - i; a0 = max(0, -s); s = max(0, s); e_ = min(N, s + len(a) - a0)
    sfx[s:e_] += a[a0:a0 + e_ - s]
impact, riser, whoosh, tick = load('impact'), load('riser'), load('whoosh'), load('tick')
f = lambda fr: fr / 24.0
place(whoosh, f(14), -24, 'peak')                 # cut on "took"
place(impact, f(91), -11, 'onset', 3.0)           # "$900B" slam
place(riser, LIFT_F - 0.02, -19, 'peak')          # into "arrived."
for fr in (789, 797, 802): place(tick, f(fr), -27, 'onset', 0.25)   # the meter's drum rolls
place(whoosh, f(1547), -25, 'peak')               # the hush before "Here is the part"
place(impact, f(1788), -13, 'onset', 2.2)         # "burning it."
sf.write(os.path.join(P, 'bed.wav'), music, SR, subtype='FLOAT'); sf.write(os.path.join(P, 'vo_pad.wav'), voice, SR, subtype='FLOAT')
sf.write(os.path.join(P, 'sfx_bus.wav'), sfx, SR, subtype='FLOAT')
pre = os.path.join(P, 'premaster.wav')
fc = ("[1:a]volume=-9dB[m];[0:a]asplit=2[v][k];[m][k]sidechaincompress=threshold=0.03:ratio=3:attack=25:release=600:knee=4[md];"
      "[v][md][2:a]amix=inputs=3:normalize=0:duration=first[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(P, 'vo_pad.wav'), '-i', os.path.join(P, 'bed.wav'), '-i',
                os.path.join(P, 'sfx_bus.wav'), '-filter_complex', fc, '-map', '[o]', '-c:a', 'pcm_f32le', pre], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True)
js = json.loads(r.stderr[r.stderr.rindex('{'):r.stderr.rindex('}') + 1])
out = os.path.join(D, 'FINAL_audio_film4_power.wav')
af = ('loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'
      % (js['input_i'], js['input_tp'], js['input_lra'], js['input_thresh'], js['target_offset']))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-af', af, '-ar', '48000', '-c:a', 'pcm_s24le', out], check=True)
p, _ = sf.read(pre, dtype='float32'); m = (p - voice - sfx).mean(1); v = voice.mean(1)
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('voice-minus-music dB per 4 s:', ' '.join('%d:%.0f' % (a, db(v[a * SR:(a + 4) * SR]) - db(m[a * SR:(a + 4) * SR])) for a in range(0, 76, 4)))
print('wrote', out)
