"""Score for "Luar - Erasmus goodbye": 100 bpm, D major, 6 bars + 1 beat (15 s).

    MOTION_REEL_SKILL=<skill> python3 erasmus-goodbye/audio/score.py      (run from the project folder)

Writes audio/music.wav and beats.json. The grid is exact by construction (every note is placed on
beat * 0.6 s), so it is written out rather than measured: librosa is not installed here, and dsp.py
only needs it for measurement, so a stub stands in for the import.

Shape: bar 1 Bm7 (the question), bar 2 Gmaj7 (the chat, warm), bar 3 Em7 that thins to near silence
(the chat goes quiet), bars 4-5 D / A with a soft pulse (Luar), bar 6 Dadd9 ringing under the logo.
"""
import json
import os
import sys
import types
from pathlib import Path

sys.modules.setdefault("librosa", types.ModuleType("librosa"))
sys.path.insert(0, str(Path(os.environ["MOTION_REEL_SKILL"]) / "scripts"))

import numpy as np  # noqa: E402
from scipy.io import wavfile  # noqa: E402

import dsp  # noqa: E402
from dsp import SR, Bus, bass_note, crash, hat, keys, kick, pad_chord, reverb  # noqa: E402

FILM = Path(__file__).resolve().parent.parent
BPM, DUR = 100.0, 15.0
BEAT = 60 / BPM
dsp.seed(20261204)

music, lead, bass, drums = (Bus(DUR, BPM) for _ in range(4))

# bar 1: Bm7, the question
music.add(keys(["B3", "D4", "F#4", "A4"], 2.6), 0, 0.42)
music.add(keys(["B3", "F#4", "A4"], 1.4), 2.5, 0.18, pan=0.15)
bass.add(bass_note("B1", 1.3, 500), 0, 0.4)
lead.add(keys(["F#5"], 1.4), 0, 0.2, pan=0.2)
lead.add(keys(["D5"], 1.6), 2, 0.22, pan=-0.15)
drums.add(kick(soft=True), 0, 0.55)
drums.add(kick(soft=True), 2, 0.45)

# bar 2: Gmaj7, the chat is alive (the three message pops sit on B5 / D6 / F#6 above this)
music.add(keys(["G3", "B3", "D4", "F#4"], 2.6), 4, 0.42)
music.add(keys(["G3", "D4", "F#4"], 1.4), 6.5, 0.18, pan=-0.15)
bass.add(bass_note("G1", 1.3, 500), 4, 0.4)
lead.add(keys(["B4"], 1.2), 4.5, 0.16, pan=-0.2)
lead.add(keys(["D5"], 1.2), 5.5, 0.16, pan=0.2)
lead.add(keys(["F#5"], 1.6), 6.5, 0.18)
drums.add(kick(soft=True), 4, 0.5)
drums.add(kick(soft=True), 6, 0.4)

# bar 3: Em7 once, then nothing: the chat goes quiet. One lonely note under "4 months later".
music.add(keys(["E3", "G3", "B3", "D4"], 2.4), 8, 0.3)
lead.add(keys(["B4"], 2.2), 10.5, 0.13, pan=0.1)
# a pad that swells into bar 4 and stops on the downbeat
swell = pad_chord(["D3", "A3", "D4", "F#4"], 1.25, (300, 2600), attack=1.15, release=0.06)
music.add(swell, 12 - 1.25 / BEAT, 0.3)

# bars 4-5: D then A, a soft pulse comes in: this is the answer
for bar, (ch, root, top) in enumerate([(["D3", "A3", "D4", "F#4", "A4"], "D2", ["A5", "F#5"]),
                                       (["A2", "E3", "A3", "C#4", "E4"], "A1", ["E5", "C#5"])]):
    b0 = 12 + bar * 4
    music.add(keys(ch, 2.6), b0, 0.46)
    music.add(keys(ch[1:], 1.4), b0 + 2.5, 0.22, pan=0.15 if bar else -0.15)
    for off, g in ((0, 0.5), (1.5, 0.32), (2, 0.42), (3.5, 0.3)):
        bass.add(bass_note(root, BEAT * 0.8, 800), b0 + off, g)
    lead.add(keys([top[0]], 1.3), b0, 0.2, pan=0.2)
    lead.add(keys([top[1]], 1.5), b0 + 2, 0.18, pan=-0.2)
    for b in range(4):
        drums.add(kick(soft=True), b0 + b, 0.62)
        drums.add(hat(), b0 + b + 0.5, 0.07, pan=0.25)
drums.add(crash(1.0)[::-1], 20 - 1.0 / BEAT, 0.06)

# bar 6 (+1 beat): Dadd9 rings under the logo
music.add(keys(["D3", "A3", "D4", "E4", "F#4", "A4"], 4.2), 20, 0.55)
music.add(pad_chord(["D3", "A3", "F#4"], 3.4, (2600, 700), attack=0.02, release=1.2), 20, 0.14)
bass.add(bass_note("D2", 1.8, 600), 20, 0.5)
lead.add(keys(["D6"], 2.4), 20, 0.12, pan=0.1)
lead.add(keys(["A5"], 2.2), 21.5, 0.1, pan=-0.1)
drums.add(kick(soft=True), 20, 0.7)

N = music.n
wet = reverb(music.x + lead.x * 1.1, 0.4, length=2.0, decay=0.55)
mix = (wet + bass.x * 0.8 + drums.x * 0.85)[:, :N]
fade = int(0.5 * SR)
mix[:, -fade:] *= np.linspace(1, 0, fade) ** 2
mix *= 10 ** (-3 / 20) / (np.abs(mix).max() + 1e-9)

(FILM / "audio").mkdir(exist_ok=True)
wavfile.write(FILM / "audio" / "music.wav", SR, mix.T.astype(np.float32))

n_beats = int(DUR / BEAT) + 1
beats = [round(i * BEAT, 5) for i in range(n_beats) if i * BEAT < DUR + 0.5]
mono = mix.mean(axis=0)
bar_s = BEAT * 4
grid = {
    "bpm": BPM, "period": BEAT, "offset": 0.0,
    "beats": beats,
    "downbeats": [b for i, b in enumerate(beats) if i % 4 == 0],
    "sections": [{"name": "hook", "beat": 0}, {"name": "chat", "beat": 4}, {"name": "quiet", "beat": 8},
                 {"name": "luar", "beat": 12}, {"name": "end", "beat": 20}],
    "bar_energy": [round(float(np.sqrt(np.mean(mono[int(i * bar_s * SR):int((i + 1) * bar_s * SR)] ** 2) + 1e-12)), 4)
                   for i in range(int(DUR / bar_s))],
    "fit_inliers": len(beats), "fit_residual_ms": 0.0,
    "duration": DUR,
    "source": "score.py: keys bed, D major, 100 bpm; grid exact by construction (notes placed on beat * 0.6 s)",
}
(FILM / "beats.json").write_text(json.dumps(grid, indent=1))
print(f"{grid['source']}\nbar energy {grid['bar_energy']}\n-> {FILM.name}/audio/music.wav, {FILM.name}/beats.json")
