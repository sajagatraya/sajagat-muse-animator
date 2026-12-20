"""Original procedural music and sound effects for the sample. Python stdlib."""
from array import array
from math import exp, pi, sin
from pathlib import Path
from random import Random
import sys
import wave

RATE = 24000


def synthesize(path, duration, slot, bpm, profile="calm"):
    noise = Random(147)
    total = round(duration * RATE)
    samples = array('f', [0]) * total

    def place(start, length, frequency, gain, kind):
        begin = round(start * RATE)
        count = min(round(length * RATE), total - begin)
        for index in range(max(0, count)):
            t = index / RATE
            attack = min(1, t / 0.012)
            release = min(1, (length - t) / 0.06)
            if kind == 'chime':
                phase = 2 * pi * frequency * t
                value = (sin(phase) + 0.25 * sin(phase * 2.01)) * exp(-7 * t)
            elif kind == 'kick':
                value = sin(2 * pi * (49*t + 11*(1-exp(-t*14)))) * exp(-18*t)
            elif kind == 'hat':
                value = (noise.random()*2-1) * exp(-62*t)
            elif kind == 'snare':
                value = ((noise.random()*2-1)*.78 + sin(2*pi*154*t)*.22) * exp(-27*t)
            elif kind == 'bass':
                phase = 2*pi*frequency*t
                value = (sin(phase)+.27*sin(phase*2)) * exp(-7*t)
            elif kind == 'swish':
                value = (noise.random()*1.1-.55) * (t/length)**2
            else:
                phase = 2 * pi * (frequency * t - frequency * 0.27 * t * t / length)
                value = sin(phase) * exp(-17 * t)
            samples[begin + index] += value * gain * attack * release

    motifs = [(130.81, 196, 246.94, 293.66), (110, 164.81, 220, 261.63),
              (87.31, 130.81, 174.61, 220), (98, 146.83, 196, 246.94)]
    interval = 60 / bpm
    for pulse in range(int(duration / interval) + 1):
        chord = motifs[(pulse // 4) % len(motifs)]
        note = chord[pulse % len(chord)]
        at = pulse * interval
        place(at, min(interval * 0.94, 0.7), note, 0.035, 'chime')
        if profile == 'calm':
            continue
        bass = .08 if profile == 'soft' else .14
        drum = {'punch': .29, 'pulse': .20, 'soft': .10}[profile]
        place(at, min(interval*.90,.44), chord[0]/2, bass, 'bass')
        if pulse % 2 == 0 or profile == 'pulse':
            place(at, .26, 0, drum, 'kick')
        else:
            place(at, .18, 0, drum*.55, 'snare')
        place(at+interval*.5,.096,0,drum*.35,'hat')
        if pulse % 4 in (2, 3):
            place(at+interval*.75,min(interval*.24,.14),chord[(pulse+1)%4]*2,.048,'chime')
    for scene in range(int(duration / slot)):
        offset = scene * slot
        if profile != 'calm':
            if scene:
                place(offset-min(.28,slot*.05), min(.28,slot*.05), 0, .23, 'swish')
            place(offset,.28,0,.24 if profile=='punch' else .14,'kick')
            place(offset+.31,.19,720,.065,'chime')
            continue
        place(offset + 0.21, 0.28, 350, 0.13, 'pop')
        place(offset + 0.66, 0.27, 435, 0.10, 'pop')
        place(offset + 1.55, 0.36, 680, 0.09, 'chime')
        place(offset + 2.88, 0.20, 715, 0.04, 'pop')

    pcm = array('h', (round(max(-1, min(1, value)) * 32767) for value in samples))
    if sys.byteorder == 'big':
        pcm.byteswap()
    with wave.open(str(Path(path)), 'wb') as output:
        output.setparams((1, 2, RATE, total, 'NONE', 'not compressed'))
        output.writeframes(pcm.tobytes())


if __name__ == '__main__':
    synthesize(sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5] if len(sys.argv)>5 else "calm")
