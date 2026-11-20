# Film 4 mix with "Odysseus" (Ludwig Goransson, The Odyssey OST) as the bed. Owner request, 19 Nov 2026.
# Voice: the locked paced Gloom stem (vo_v3_paced.wav, sample-aligned with FINAL_audio_film4.wav).
# Music map (80 BPM, 1 beat = 18 frames @ 24 fps):
#   film 0.00-64.10  <- track 158.40-222.50   (the lift at 187.25 lands on "arrived." f692; full orchestra from 3:24)
#   film 64.10-end   <- track 304.20-...      (orchestra stops dead at 304.45 -> drone under "Here is the part...")
# Gentle sidechain duck under speech, two-pass linear loudnorm to -14 LUFS / -1.5 dBTP (the fix for the old glitch).
import subprocess, json, sys, os
import numpy as np, soundfile as sf

D = os.path.dirname(os.path.abspath(__file__))
FILM = 76.778167
SR = 48000
vo, _ = sf.read(os.path.join(D, 'vo_v3_paced.wav'), dtype='float32')
mu, _ = sf.read(os.path.join(D, 'odysseus', 'odysseus.wav'), dtype='float32')
N = int(round(FILM * SR))

def seg(a, b): return mu[int(a * SR):int(b * SR)].copy()
JUMP = 64.10
A = seg(158.40, 158.40 + JUMP)
B = seg(304.20, 304.20 + (FILM - JUMP) + 0.1)
xf = int(0.06 * SR)                                  # 60 ms equal-power crossfade at the jump
t = np.linspace(0, 1, xf)[:, None]
music = np.concatenate([A[:-xf], A[-xf:] * np.cos(t * np.pi / 2) + B[:xf] * np.sin(t * np.pi / 2), B[xf:]])[:N]
music[:int(0.25 * SR)] *= np.linspace(0, 1, int(0.25 * SR))[:, None]           # no click at frame 0
fo = int(1.2 * SR); music[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5          # drone fades out under the tail
# ride: lift the quiet build under the hook and the closing drone so the bed reads (dB points, smooth ramps)
RIDE = [(0, 8), (27.5, 8), (29.5, 4.5), (46, 3), (50, 0), (64, 0), (64.6, 5), (68, 7), (76.8, 7)]
tt = np.arange(len(music)) / SR
g = np.interp(tt, [p for p, _ in RIDE], [d for _, d in RIDE])
music *= (10 ** (g / 20))[:, None].astype(np.float32)
voice = np.zeros((N, 2), np.float32); voice[:len(vo)] = vo[:N]
sf.write(os.path.join(D, 'odysseus', 'bed_cut.wav'), music, SR, subtype='FLOAT')
sf.write(os.path.join(D, 'odysseus', 'vo_pad.wav'), voice, SR, subtype='FLOAT')

pre = os.path.join(D, 'odysseus', 'mix_premaster.wav')
# music sits ~ -13 dB under the voice, ducks a further ~4-6 dB while words are spoken (slow release: no pumping)
fc = ("[1:a]volume=-13dB[m];[0:a]asplit=2[v][k];"
      "[m][k]sidechaincompress=threshold=0.03:ratio=3:attack=25:release=600:knee=4[md];"
      "[v][md]amix=inputs=2:normalize=0:duration=first[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'odysseus', 'vo_pad.wav'), '-i',
                os.path.join(D, 'odysseus', 'bed_cut.wav'), '-filter_complex', fc, '-map', '[o]', '-c:a', 'pcm_f32le', pre], check=True)
# two-pass linear loudnorm
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True)
js = json.loads(r.stderr[r.stderr.rindex('{'):r.stderr.rindex('}') + 1])
out = os.path.join(D, 'FINAL_audio_film4_odysseus.wav')
af = ('loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'
      % (js['input_i'], js['input_tp'], js['input_lra'], js['input_thresh'], js['target_offset']))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-af', af, '-ar', '48000', '-c:a', 'pcm_s24le', out], check=True)
print('wrote', out)
