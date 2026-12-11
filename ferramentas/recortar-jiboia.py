# Recorte cuidadoso da folha da jiboia -> atlas 6x6 (células 208x144) para site/img/cobra.webp
# 1) acha cada figura pela coluna de pixels "não-fundo" dentro de faixas generosas
# 2) remove o fundo por inundação a partir da borda (só o que está ligado ao fundo; olhos ficam)
# 3) remove componentes pequenos (setas, riscos de movimento, restos do quadro)
# 4) bordas: alfa estimado pela distância à cor do fundo + "desmistura" da cor (tira o halo creme)
import sys, math
import numpy as np
from PIL import Image
from collections import deque

SRC, DEST, PREV = sys.argv[1], sys.argv[2], sys.argv[3]
im = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)
H, W, _ = im.shape
BG = np.array([252, 243, 226], np.float32)

def fundo_like(p):
    r, g, b = p[..., 0], p[..., 1], p[..., 2]
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    # creme do fundo e sombras bege-acinzentadas: claros e pouco saturados para o amarelo
    return (lum > 172) & (b > 0.70 * r) & (np.abs(r - g) < 34)

def segmentos(y0, y1, x0=0, x1=W, gap=10, minw=40):
    faixa = im[y0:y1, x0:x1]
    nf = ~fundo_like(faixa)
    escuro = (faixa.sum(2) < 600)            # conta só o que tem tinta de verdade
    col = (nf & escuro).sum(0)
    on = col >= 3
    segs, ini, vazio = [], None, 0
    for x, v in enumerate(on):
        if v:
            if ini is None: ini = x
            vazio = 0
        elif ini is not None:
            vazio += 1
            if vazio >= gap: segs.append((ini, x - vazio)); ini = None; vazio = 0
    if ini is not None: segs.append((ini, len(on) - 1))
    return [(a + x0, b + x0) for a, b in segs if b - a >= minw]

def recorta(y0, y1, x0, x1):
    c = im[y0:y1, x0:x1].copy(); h, w, _ = c.shape
    bgl = fundo_like(c)
    fora = np.zeros((h, w), bool); q = deque()
    for x in range(w): q.extend([(x, 0), (x, h - 1)])
    for y in range(h): q.extend([(0, y), (w - 1, y)])
    while q:
        x, y = q.popleft()
        if 0 <= x < w and 0 <= y < h and not fora[y, x] and bgl[y, x]:
            fora[y, x] = True; q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    # 2a passada: sombra de chão (bege/cinza pouco saturado) ligada ao fundo, só na metade de baixo
    lum = 0.3 * c[..., 0] + 0.59 * c[..., 1] + 0.11 * c[..., 2]
    sat = c.max(2) - c.min(2)
    somb = (lum > 118) & (sat < 78) & (c[..., 2] > 0.58 * c[..., 0]) & (np.abs(c[..., 0] - c[..., 1]) < 34)
    somb[: int(h * 0.55)] = False
    q = deque(zip(*np.nonzero(fora.T)))
    while q:
        x, y = q.popleft()
        for xx, yy in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= xx < w and 0 <= yy < h and not fora[yy, xx] and (bgl[yy, xx] or somb[yy, xx]):
                fora[yy, xx] = True; q.append((xx, yy))
    # componentes do que sobrou
    lab = np.zeros((h, w), np.int32); tam = [0]
    for y in range(h):
        for x in range(w):
            if not fora[y, x] and not lab[y, x]:
                n = len(tam); lab[y, x] = n; q = deque([(x, y)]); cnt = 0
                while q:
                    a, b = q.popleft(); cnt += 1
                    for d in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                        if 0 <= d[0] < w and 0 <= d[1] < h and not fora[d[1], d[0]] and not lab[d[1], d[0]]:
                            lab[d[1], d[0]] = n; q.append(d)
                tam.append(cnt)
    tam = np.array(tam); mx = tam[1:].max()
    manter = np.zeros(len(tam), bool); manter[1:] = tam[1:] >= max(40, 0.06 * mx)
    for n in range(1, len(tam)):
        if manter[n]:
            ys = np.nonzero((lab == n).any(1))[0]
            if ys.max() - ys.min() < 10: manter[n] = False
    fg = manter[lab] & (lab > 0)
    # buracos internos que não são fundo (ex.: brancos dos olhos) já estão em fg; tapa furos minúsculos
    alpha = fg.astype(np.float32)
    # frestas claras presas entre a barriga e o chão (só no quarto de baixo, longe dos olhos)
    lumc = 0.3 * c[..., 0] + 0.59 * c[..., 1] + 0.11 * c[..., 2]; satc = c.max(2) - c.min(2)
    fresta = fg & (lumc > 205) & (satc < 50); fresta[: int(h * 0.74)] = False
    poeira = fg & (lumc > 140) & (satc < 72) & (c[..., 2] > 0.66 * c[..., 0]); poeira[: int(h * 0.8)] = False
    fresta |= poeira
    alpha[fresta] = 0; fg = fg & ~fresta
    # borda: pixels de fg vizinhos (raio 2) de fundo removido
    viz = np.zeros_like(fg)
    for dy in (-2, -1, 0, 1, 2):
        for dx in (-2, -1, 0, 1, 2):
            if dx * dx + dy * dy > 5: continue
            viz |= np.roll(np.roll(~fg, dy, 0), dx, 1)
    borda = fg & viz
    d = np.sqrt(((c - BG) ** 2).sum(2))
    a_b = np.clip((d - 18) / 110, 0, 1)
    alpha[borda] = np.maximum(a_b[borda], 0)
    # desmistura: F = BG + (C - BG) / a
    a3 = np.maximum(alpha, 1e-3)[..., None]
    cor = np.where(borda[..., None], BG + (c - BG) / a3, c)
    cor = np.clip(cor, 0, 255)
    lum2 = 0.3 * cor[..., 0] + 0.59 * cor[..., 1] + 0.11 * cor[..., 2]
    alpha[borda & (alpha < 0.55) & (lum2 > 190)] = 0   # pontinhos claros soltos na borda
    alpha[alpha < 0.06] = 0
    rgba = np.dstack([cor, alpha * 255]).astype(np.uint8)
    img = Image.fromarray(rgba, 'RGBA')
    return img.crop(img.getbbox())

def linha(y0, y1, x0=0, x1=W, esperado=None, **kw):
    segs = segmentos(y0, y1, x0, x1, **kw)
    if esperado and len(segs) != esperado:
        print('AVISO', y0, y1, 'achou', len(segs), segs)
    return [recorta(y0, y1, max(0, a - 6), min(W, b + 7)) for a, b in segs]

anda_dir = linha(368, 480, 515, 1510, 5)
anda_esq = linha(520, 627, 515, 1510, 5)
frente = linha(664, 774, 515, 1510, 5)
poses = linha(52, 276, 540, 1510, 5)             # frente, 3/4 frente, lado, costas, 3/4 costas
efeitos = linha(824, 966, 560, 1510, 5)          # parar, levantar, esconder, virar, pular
sE = segmentos(824, 966, 560, 1510)
efeitos[0] = recorta(846, 966, sE[0][0] - 6, sE[0][1] + 7)   # sem o rótulo da seção

def alt_para(im_, h):
    f = h / im_.height
    return im_.resize((max(1, round(im_.width * f)), round(h)), Image.LANCZOS)

# poses paradas na escala das figuras de andar
HP = 118
lado = alt_para(poses[2], HP)
paradas = [lado, lado.transpose(Image.FLIP_LEFT_RIGHT), alt_para(poses[0], HP), alt_para(poses[3], HP)]

# subindo (de costas): ondula a base da pose de costas
costas = alt_para(poses[3], HP)
sub = []
cw, ch = costas.size
for k in range(6):
    fase = k / 6 * 2 * math.pi
    out = Image.new('RGBA', (cw + 24, ch + 6), (0, 0, 0, 0))
    for y in range(ch):
        f = max(0.0, (y - ch * 0.45) / (ch * 0.55))
        dx = round(7 * f * math.sin(fase + y * 0.1)); sy = round(2.5 * math.sin(fase))
        out.alpha_composite(costas.crop((0, y, cw, y + 1)), (12 + dx, max(0, min(ch + 5, y + 3 - sy))))
    sub.append(out.crop(out.getbbox()))

efe = [alt_para(e, min(126, e.height)) for e in efeitos]
linhas = [anda_dir, anda_esq, frente, paradas, efe, sub]

CW, CH = 208, 144
atlas = Image.new('RGBA', (CW * 6, CH * 6), (0, 0, 0, 0))
for j, fr in enumerate(linhas):
    for i, f in enumerate(fr[:6]):
        if f.width > CW - 6 or f.height > CH - 6:
            s = min((CW - 6) / f.width, (CH - 6) / f.height); f = f.resize((round(f.width * s), round(f.height * s)), Image.LANCZOS)
        atlas.alpha_composite(f, (i * CW + (CW - f.width) // 2, j * CH + CH - 3 - f.height))
atlas.save(DEST, quality=95, method=6)
# prévia em fundo escuro e em fundo verde, ampliada 2x, para achar halo/buraco
for nome, cor in (('escuro', (20, 30, 25, 255)), ('verde', (70, 150, 60, 255))):
    p = Image.new('RGBA', atlas.size, cor); p.alpha_composite(atlas)
    p.resize((atlas.width * 2, atlas.height * 2), Image.NEAREST).save(PREV.replace('.png', f'_{nome}.png'))
print('ok', [len(l) for l in linhas], [f.size for f in poses])
