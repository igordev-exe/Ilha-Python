"""Corta um MP3 nos limites de quadro (sem recodificar) e mostra a duração.

Uso:
  py ferramentas/cortar-mp3.py info <arquivo.mp3>
  py ferramentas/cortar-mp3.py cortar <entrada.mp3> <saida.mp3> <inicio_s> <duracao_s>

O site faz o laço sem emenda no navegador (Web Audio, com fade cruzado), então basta um trecho de 1 a 3 minutos.
"""
import sys

BR = {1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],   # MPEG-1 layer III
      2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]}       # MPEG-2/2.5 layer III
SR = {1: [44100, 48000, 32000], 2: [22050, 24000, 16000], 25: [11025, 12000, 8000]}


def quadros(b):
    i = 0
    if b[:3] == b'ID3':
        i = 10 + ((b[6] & 0x7f) << 21 | (b[7] & 0x7f) << 14 | (b[8] & 0x7f) << 7 | (b[9] & 0x7f))
    while i + 4 <= len(b):
        if b[i] != 0xff or (b[i + 1] & 0xe0) != 0xe0:
            i += 1; continue
        ver = (b[i + 1] >> 3) & 3; lay = (b[i + 1] >> 1) & 3
        if lay != 1 or ver == 1:
            i += 1; continue
        v = 1 if ver == 3 else 2 if ver == 2 else 25
        bri = b[i + 2] >> 4; sri = (b[i + 2] >> 2) & 3; pad = (b[i + 2] >> 1) & 1
        if bri in (0, 15) or sri == 3:
            i += 1; continue
        br = BR[1 if v == 1 else 2][bri] * 1000; sr = SR[v][sri]
        tam = (144 if v == 1 else 72) * br // sr + pad
        amostras = 1152 if v == 1 else 576
        yield i, tam, amostras / sr, br
        i += tam


def main():
    if len(sys.argv) >= 3 and sys.argv[1] == 'info':
        b = open(sys.argv[2], 'rb').read(); qs = list(quadros(b))
        print(len(qs), 'quadros', round(sum(q[2] for q in qs), 1), 's', 'bitrates', sorted({q[3] // 1000 for q in qs}))
    elif len(sys.argv) >= 6 and sys.argv[1] == 'cortar':
        b = open(sys.argv[2], 'rb').read(); ini, dur = float(sys.argv[4]), float(sys.argv[5])
        t = 0.0; out = bytearray()
        for i, tam, d, _ in quadros(b):
            if t >= ini and t < ini + dur:
                out += b[i:i + tam]
            t += d
        open(sys.argv[3], 'wb').write(out); print(sys.argv[3], len(out) // 1024, 'KB')
    else:
        print(__doc__)


main()
