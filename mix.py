#!/usr/bin/env python3
"""Deterministic voice (boosted) + procedural SFX mix for «Четыре года».
No music. Beds follow the 29-plan storyboard (web/shots.js); hits sit on exact word
timestamps from words_refined.json and on physical events in web/scene.js / web/sets.
Voice stays in the foreground; final loudness is normalised to -13.2 LUFS.
"""
import json
import os
import re
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = os.path.join(HERE, 'voice_loud.wav')
W = json.load(open(os.path.join(HERE, 'words_refined.json')))
DUR = 79.43  # voice 79.43 s (END_SEC = 79.4333)


def t(word, occ=0):
    n = 0
    for x in W:
        if x['w'].lower().startswith(word.lower()):
            if n == occ:
                return x['s']
            n += 1
    raise KeyError(word)


# (name, start, dur, gain, loop)   loop=True for the 8 s beds
EVENTS = [
    # ---------------- beds per set (quiet, leave the voice fully in front) ----------------
    ('rain',    0.00,  5.95, 0.072, True),     # cemetery p01-p02 (night rain)
    ('hum',     5.95,  1.50, 0.030, True),     # flash memory p03: flat interior tone
    ('rain',    7.45,  7.10, 0.066, True),     # cemetery p04-p05
    ('hum',    14.55,  6.35, 0.032, True),     # homeNight p06-p07 (memorial, money)
    ('rumble', 23.55,  1.77, 0.080, True),     # time tunnel p09
    ('hum',    25.32, 10.55, 0.034, True),     # home 2010 p10-p14 (to 35.87)
    ('hum',    35.87,  2.98, 0.030, True),     # p14-p15 (to 38.85)
    ('hum',    38.85,  3.70, 0.036, True),     # clinic p15 (fridge/light hum)
    ('hum',    42.55, 27.35, 0.030, True),     # home p16-p25 (to 69.90)
    ('hall',   69.90,  5.35, 0.050, True),     # wedding banquet p26-p28 (to 75.25)
    ('hall',   75.25,  4.18, 0.032, True),     # wedding p29 (quiet, final words)

    # ---------------- ACT I: the old future (rain, grave, money, last sip) ----------------
    ('rumble',  0.45,  2.40, 0.052, False),    # distant thunder over the cemetery
    ('whoosh',  3.04,  0.55, 0.045, False),    # cut p01 -> p02 close-up
    ('clink',   4.55,  0.45, 0.055, False),    # bottle rim to lips
    ('thud',    4.90,  0.35, 0.050, False),    # a sip
    ('whoosh',  5.93,  0.50, 0.070, False),    # flash memory p03
    ('whoosh',  6.22,  0.40, 0.036, False),    # mother's dismissing wave
    ('whoosh',  7.43,  0.50, 0.060, False),    # back to the cemetery p04
    ('clink',   8.60,  0.45, 0.060, False),    # "допил" - bottle raised
    ('clink',  10.22,  0.50, 0.130, False),    # bottle set down on the gravestone
    ('thud',   10.30,  0.35, 0.085, False),
    ('whoosh', 10.93,  0.50, 0.055, False),    # cut p05 close on the grave
    ('thud',   11.95,  0.40, 0.075, False),    # "умерла" - a heavy dull beat
    ('thud',   12.42,  0.40, 0.058, False),
    ('bell',   14.06,  1.10, 0.050, False),    # "...поздно" - far off bell
    ('whoosh', 14.53,  0.50, 0.050, False),    # p06 memorial
    ('thud',   15.19,  0.40, 0.085, False),    # "умер" heartbeat
    ('thud',   15.82,  0.40, 0.062, False),    # "от сердца" - fading beat
    ('whoosh', 16.78,  0.50, 0.050, False),    # p07 money on the table
    ('paper',  18.38,  0.60, 0.060, False),    # "раздал" - banknotes
    ('coin',   19.00,  0.55, 0.078, False),    # "всё" - coins
    ('coin',   19.42,  0.55, 0.055, False),
    ('whoosh', 20.88,  0.50, 0.060, False),    # back to the grave p08
    ('clink',  22.46,  0.40, 0.060, False),    # bottle rim to lips
    ('thud',   22.63,  0.38, 0.085, False),    # "Глоток." - the last gulp
    ('clank',  23.36,  0.35, 0.045, False),    # empty bottle lowered onto stone

    # ---------------- the time tunnel: eyes open ----------------
    ('whoosh', 23.55,  1.00, 0.120, False),    # plunge into the tunnel
    ('holo',   23.70,  1.20, 0.060, False),
    ('ding',   24.35,  1.30, 0.060, False),
    ('whoosh', 25.26,  0.60, 0.070, False),    # emerge in 2010

    # ---------------- ACT II: 2010, four years old ----------------
    ('step',   25.95,  0.80, 0.050, False),    # mother shifts him in her arms
    ('rag',    28.50,  0.55, 0.048, False),    # she holds him out to look at him
    ('whoosh', 31.82,  0.45, 0.038, False),    # "Не выдумывай" hand wave (p11)
    ('whoosh', 32.08,  0.50, 0.045, False),    # p12: she reaches for the sister
    ('rag',    32.98,  0.55, 0.060, False),    # palm on the sister's forehead
    ('thud',   34.14,  0.40, 0.062, False),    # "холодный"
    ('whoosh', 35.03,  0.45, 0.040, False),    # "Не выдумывай" hand wave (p13)
    ('rag',    37.25,  0.55, 0.050, False),    # clinging to her, crying (p14)
    ('rag',    38.05,  0.55, 0.045, False),
    ('whoosh', 38.83,  0.50, 0.060, False),    # cut to the clinic p15
    ('paper',  39.55,  0.55, 0.048, False),    # chart on the desk
    ('beep',   39.25,  0.36, 0.055, False),    # monitor
    ('beep',   40.25,  0.36, 0.050, False),
    ('beep',   41.25,  0.36, 0.050, False),
    ('beep',   42.22,  0.36, 0.045, False),
    ('whoosh', 42.53,  0.50, 0.060, False),    # home p16: grandpa in the armchair
    ('thud',   43.93,  0.40, 0.078, False),    # "У тебя сердце" heartbeat
    ('thud',   44.36,  0.40, 0.062, False),
    ('rag',    44.62,  0.50, 0.050, False),    # grandpa opens his hands, laughs
    ('rag',    45.92,  0.55, 0.062, False),    # "достаёт" - jacket pocket
    ('paper',  46.32,  0.50, 0.055, False),    # cigarette pack
    ('clink',  46.72,  0.40, 0.045, False),
    ('paper',  47.88,  0.50, 0.085, False),    # the boy snatches the pack (p18)
    ('rag',    48.28,  0.45, 0.085, False),    # into his pocket
    ('step',   49.20,  0.90, 0.070, False),    # medics arrive (p19)
    ('beep',   49.70,  0.36, 0.050, False),
    ('step',   50.30,  0.90, 0.078, False),
    ('rag',    50.45,  0.50, 0.050, False),
    ('step',   51.18,  0.90, 0.062, False),    # they carry grandpa out - "успели"
    ('whoosh', 52.96,  0.50, 0.040, False),    # p20: the boy alone, thinking
    ('rag',    54.45,  0.50, 0.058, False),    # hand to pocket, a decision
    ('whoosh', 54.93,  0.45, 0.040, False),    # p21: "четырёхлетним не верят"
    ('rag',    55.20,  0.50, 0.048, False),
    ('whoosh', 56.83,  0.45, 0.040, False),    # p22: he stays close to his sister
    ('rag',    57.65,  0.50, 0.052, False),
    ('step',   59.15,  0.70, 0.048, False),
    ('whoosh', 59.73,  0.50, 0.060, False),    # p23: night, the TV is on
    ('beep',   59.92,  0.36, 0.048, False),    # TV clicks on
    ('hall',   60.45,  2.60, 0.045, False),    # stadium roar from the TV (2010)
    ('clink',  62.20,  0.40, 0.050, False),    # grandpa slaps his knee
    ('ding',   62.45,  1.25, 0.055, False),    # Spain wins
    ('whoosh', 63.33,  0.50, 0.055, False),    # p24: "Сказал раз..."
    ('thud',   64.76,  0.40, 0.065, False),    # "получил"
    ('whoosh', 64.97,  0.42, 0.040, False),    # "...не выдумывай" wave
    ('whoosh', 66.38,  0.45, 0.040, False),    # p25: he just stays near her
    ('clink',  67.18,  0.45, 0.070, False),    # glass of water for his sister
    ('rag',    68.55,  0.50, 0.048, False),

    # ---------------- ACT III: the changed future (wedding) ----------------
    ('whoosh', 69.88,  0.60, 0.090, False),    # jump to the wedding p26
    ('ding',   70.32,  1.30, 0.072, False),
    ('clink',  70.50,  0.50, 0.080, False),    # toasts
    ('clink',  70.95,  0.50, 0.060, False),
    ('clink',  71.85,  0.50, 0.080, False),    # p27: grandpa's glass
    ('clink',  72.25,  0.45, 0.068, False),
    ('beep',   73.36,  0.30, 0.070, False),    # p28: camera shutter on the family photo
    ('paper',  73.72,  0.60, 0.050, False),
    ('ding',   74.05,  1.25, 0.052, False),
    ('whoosh', 75.23,  0.50, 0.060, False),    # p29: back to the table
    ('clink',  76.54,  0.50, 0.060, False),    # the corked bottle, untouched ("бутылка")
    ('clink',  78.32,  0.42, 0.048, False),
    ('bell',   78.46,  0.92, 0.062, False),    # "не открывал" - the last warm chord
]


def run(cmd):
    return subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True)


def measure(path):
    out = run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    tail = out.split('Summary:')[-1]
    i = re.search(r'I:\s*(-?[0-9.]+) LUFS', tail)
    tp = re.search(r'Peak:\s*(-?[0-9.]+) dBFS', tail)
    return (float(i.group(1)) if i else -16.0, float(tp.group(1)) if tp else -1.0)


def main():
    inputs = ['-i', VOICE]
    parts = [f'[0:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{DUR},asetpts=PTS-STARTPTS[v]']
    labels = ['[v]']
    for i, (name, start, dur, gain, loop) in enumerate(EVENTS, 1):
        p = os.path.join(HERE, 'sfx', name + '.wav')
        if not os.path.exists(p):
            raise SystemExit(f'missing sfx {p}; run make_sfx.py first')
        if loop:
            inputs += ['-stream_loop', '-1', '-i', p]
        else:
            inputs += ['-i', p]
        if loop:
            fi, fo = min(0.35, dur * 0.2), min(0.45, dur * 0.22)
            parts.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,'
                         f'atrim=0:{dur},asetpts=PTS-STARTPTS,'
                         f'afade=t=in:st=0:d={fi:.3f},afade=t=out:st={dur - fo:.3f}:d={fo:.3f},'
                         f'volume={gain}[s{i}]')
        else:
            fo = max(0.06, min(0.8, dur * 0.22))
            parts.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,'
                         f'atrim=0:{dur},asetpts=PTS-STARTPTS,'
                         f'afade=t=in:st=0:d={min(0.04, dur * 0.2):.3f},'
                         f'afade=t=out:st={max(0.01, dur - fo):.3f}:d={fo:.3f},'
                         f'volume={gain}[s{i}]')
        delay = max(0, int(round(start * 1000)))
        parts.append(f'[s{i}]adelay={delay}|{delay}[d{i}]')
        labels.append(f'[d{i}]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:duration=longest:'
                                   'dropout_transition=0:normalize=0,'
                                   f'atrim=0:{DUR},alimiter=limit=0.89:level=false[raw]')
    raw = os.path.join(HERE, 'mix_raw.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *inputs,
                    '-filter_complex', ';'.join(parts), '-map', '[raw]',
                    '-c:a', 'pcm_s16le', raw], check=True)
    measured, peak = measure(raw)
    gain_db = -13.2 - measured
    final = os.path.join(HERE, 'mix.m4a')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw,
                    '-af', f'volume={gain_db:.2f}dB,alimiter=limit=0.88:level=false',
                    '-t', str(DUR), '-c:a', 'aac', '-b:a', '192k', final], check=True)
    mi, mp = measure(final)
    print(f'raw I={measured:.2f} LUFS peak={peak:.2f} dBFS; gain={gain_db:+.2f} dB')
    print(f'final I={mi:.2f} LUFS peak={mp:.2f} dBFS; events={len(EVENTS)}; {final}')


if __name__ == '__main__':
    main()
