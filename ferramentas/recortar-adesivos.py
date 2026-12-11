"""Recorta os elementos de uma prancha ilustrada (fundo creme liso) em adesivos .webp com fundo transparente.

Uso:
  py ferramentas/recortar-adesivos.py listar <prancha.jpg> <previa.png>
      acha cada elemento (regiões ligadas que não são fundo) e salva uma prévia numerada.
  py ferramentas/recortar-adesivos.py cortar <prancha.jpg> <pasta-saida> nome=N [nome=N+M ...] [--larg=320]
      salva cada elemento N (ou a união N+M) como <pasta-saida>/<nome>.webp.

O fundo é o creme que encosta na borda da imagem (preenchimento a partir das bordas), então partes claras
dentro de um elemento (polaroid, miolo de distintivo) continuam opacas. Precisa de Pillow e numpy.
"""
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ESCALA = 2  # a detecção roda em 1/2 da resolução
LIMIAR = 26  # distância de cor até o fundo para contar como "elemento"


def mascara_fundo(img):
    a = np.asarray(img.convert('RGB'), dtype=np.int16)
    h, w, _ = a.shape
    borda = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    fundo = np.median(borda, axis=0)
    perto = np.abs(a - fundo).sum(axis=2) < LIMIAR
    vis = np.zeros((h, w), bool)
    fila = deque()
    for x in range(w):
        for y in (0, h - 1):
            if perto[y, x] and not vis[y, x]:
                vis[y, x] = True; fila.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if perto[y, x] and not vis[y, x]:
                vis[y, x] = True; fila.append((y, x))
    while fila:
        y, x = fila.popleft()
        for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= yy < h and 0 <= xx < w and perto[yy, xx] and not vis[yy, xx]:
                vis[yy, xx] = True; fila.append((yy, xx))
    return vis  # True = fundo


def componentes(fundo):
    h, w = fundo.shape
    rot = np.zeros((h, w), np.int32)
    caixas = []
    n = 0
    for y0 in range(h):
        for x0 in range(w):
            if fundo[y0, x0] or rot[y0, x0]:
                continue
            n += 1
            rot[y0, x0] = n
            fila = deque([(y0, x0)])
            x1 = x2 = x0; y1 = y2 = y0; area = 0
            while fila:
                y, x = fila.popleft(); area += 1
                x1 = min(x1, x); x2 = max(x2, x); y1 = min(y1, y); y2 = max(y2, y)
                for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= yy < h and 0 <= xx < w and not fundo[yy, xx] and not rot[yy, xx]:
                        rot[yy, xx] = n; fila.append((yy, xx))
            caixas.append((n, x1, y1, x2, y2, area))
    return rot, [c for c in caixas if c[5] > 150]


def analisar(caminho):
    img = Image.open(caminho).convert('RGB')
    peq = img.resize((img.width // ESCALA, img.height // ESCALA), Image.LANCZOS)
    fundo = mascara_fundo(peq)
    rot, caixas = componentes(fundo)
    return img, rot, caixas


def listar(caminho, previa):
    img, rot, caixas = analisar(caminho)
    p = img.copy(); d = ImageDraw.Draw(p)
    try:
        f = ImageFont.truetype('arialbd.ttf', 30)
    except OSError:
        f = ImageFont.load_default()
    for i, (n, x1, y1, x2, y2, area) in enumerate(caixas):
        d.rectangle([x1 * ESCALA, y1 * ESCALA, x2 * ESCALA, y2 * ESCALA], outline=(220, 30, 30), width=3)
        d.text((x1 * ESCALA + 4, y1 * ESCALA + 2), str(i), fill=(220, 30, 30), font=f)
    p.thumbnail((1600, 1600)); p.save(previa)
    for i, c in enumerate(caixas):
        print(i, 'caixa', [v * ESCALA for v in c[1:5]], 'area', c[5])


def cortar(caminho, saida, pedidos, larg):
    import os
    img, rot, caixas = analisar(caminho)
    os.makedirs(saida, exist_ok=True)
    for ped in pedidos:
        nome, ids = ped.split('=')
        ids = [int(v) for v in ids.split('+')]
        rots = [caixas[i][0] for i in ids]
        m = np.isin(rot, rots)
        ys, xs = np.nonzero(m)
        y1, y2, x1, x2 = ys.min(), ys.max(), xs.min(), xs.max()
        alfa = Image.fromarray((m * 255).astype(np.uint8)).resize(img.size, Image.LANCZOS)
        alfa = alfa.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
        pad = 4
        cx = (max(0, x1 * ESCALA - pad), max(0, y1 * ESCALA - pad), min(img.width, (x2 + 1) * ESCALA + pad), min(img.height, (y2 + 1) * ESCALA + pad))
        rgba = img.copy(); rgba.putalpha(alfa); rgba = rgba.crop(cx)
        if rgba.width > larg:
            rgba = rgba.resize((larg, round(rgba.height * larg / rgba.width)), Image.LANCZOS)
        rgba.save(os.path.join(saida, nome + '.webp'), 'WEBP', quality=86, method=6)
        print(nome, rgba.size)


if __name__ == '__main__':
    if len(sys.argv) >= 4 and sys.argv[1] == 'listar':
        listar(sys.argv[2], sys.argv[3])
    elif len(sys.argv) >= 4 and sys.argv[1] == 'cortar':
        larg = 320
        pedidos = []
        for a in sys.argv[4:]:
            if a.startswith('--larg='):
                larg = int(a.split('=')[1])
            else:
                pedidos.append(a)
        cortar(sys.argv[2], sys.argv[3], pedidos, larg)
    else:
        print(__doc__)
