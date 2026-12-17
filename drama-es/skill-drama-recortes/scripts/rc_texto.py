# Daniel · @danielg_49
# Subtítulos cortos (3-6 palabras) en blanco, cursiva negrita con sombra, y tarjetas de capítulo.
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
FUENTES = os.path.join(AQUI, "..", "recursos", "fuentes")
F_SUB = os.path.join(FUENTES, "LiberationSans-BoldItalic.ttf")
F_TIT = os.path.join(FUENTES, "LiberationSerif-BoldItalic.ttf")
F_REG = os.path.join(FUENTES, "LiberationSans-Regular.ttf")


def trocear(palabras, maximo=5, minimo=3):
    """Devuelve lista de (i0, i1) índices de palabras por subtítulo."""
    n = len(palabras)
    trozos, i = [], 0
    while i < n:
        j = min(n, i + maximo)
        # cortar en la puntuación si cae en el rango permitido
        for k in range(i + minimo, j + 1):
            if k <= n and palabras[k - 1][-1] in ".,;:!?…" and k < j:
                j = k
                break
        trozos.append([i, j])
        i = j
    # no dejar un trozo final de 1 palabra suelto
    if len(trozos) > 1 and trozos[-1][1] - trozos[-1][0] < 2:
        a = trozos.pop()
        trozos[-1][1] = a[1]
    return [tuple(t) for t in trozos]


def _ajustar(draw, texto, fuente, ancho_max):
    palabras = texto.split()
    lineas, actual = [], ""
    for w in palabras:
        prueba = (actual + " " + w).strip()
        if draw.textlength(prueba, font=fuente) <= ancho_max or not actual:
            actual = prueba
        else:
            lineas.append(actual)
            actual = w
    lineas.append(actual)
    return lineas


class Subtitulos:
    def __init__(self, ancho, alto):
        self.w, self.h = ancho, alto
        self.tam = int(round(alto * (0.058 if ancho >= alto else 0.038)))
        self.fuente = ImageFont.truetype(F_SUB, self.tam)
        self.cache = {}

    def imagen(self, texto):
        """Devuelve (bgr uint8 HxWx3, alfa float32 HxW, x, y) listo para mezclar."""
        if texto in self.cache:
            return self.cache[texto]
        tmp = Image.new("L", (8, 8))
        d = ImageDraw.Draw(tmp)
        lineas = _ajustar(d, texto, self.fuente, self.w * (0.86 if self.w >= self.h else 0.88))
        borde = max(3, self.tam // 11)
        sombra = max(3, self.tam // 14)
        interlinea = int(self.tam * 1.16)
        ancho = int(max(d.textlength(l, font=self.fuente) for l in lineas)) + 6 * borde
        alto = interlinea * len(lineas) + 6 * borde
        capa = Image.new("RGBA", (ancho, alto), (0, 0, 0, 0))
        # sombra suave
        sh = Image.new("RGBA", (ancho, alto), (0, 0, 0, 0))
        ds = ImageDraw.Draw(sh)
        for i, l in enumerate(lineas):
            tw = d.textlength(l, font=self.fuente)
            ds.text(((ancho - tw) / 2 + sombra * 1.6, 3 * borde + i * interlinea + sombra * 1.6), l,
                    font=self.fuente, fill=(0, 0, 0, 200), stroke_width=borde, stroke_fill=(0, 0, 0, 200))
        sh = sh.filter(ImageFilter.GaussianBlur(sombra * 0.9))
        capa.alpha_composite(sh)
        dc = ImageDraw.Draw(capa)
        for i, l in enumerate(lineas):
            tw = d.textlength(l, font=self.fuente)
            dc.text(((ancho - tw) / 2, 3 * borde + i * interlinea), l, font=self.fuente,
                    fill=(255, 255, 255, 255), stroke_width=borde, stroke_fill=(24, 16, 30, 255))
        arr = np.asarray(capa)
        rgb = arr[..., :3][..., ::-1].copy()
        alfa = arr[..., 3].astype(np.float32) / 255.0
        x = (self.w - ancho) // 2
        y = int(self.h * (0.86 if self.w >= self.h else 0.78)) - alto // 2
        res = (rgb, alfa, x, y)
        self.cache[texto] = res
        return res


def mezclar(frame_bgra, imagen, factor=1.0):
    rgb, alfa, x, y = imagen
    h, w = alfa.shape
    H, W = frame_bgra.shape[:2]
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0:
        return
    a = alfa[y0 - y:y1 - y, x0 - x:x1 - x][..., None] * factor
    src = rgb[y0 - y:y1 - y, x0 - x:x1 - x].astype(np.float32)
    dst = frame_bgra[y0:y1, x0:x1, :3].astype(np.float32)
    frame_bgra[y0:y1, x0:x1, :3] = (src * a + dst * (1 - a)).astype(np.uint8)


def tarjeta_capitulo(ancho, alto, texto, subtexto=""):
    """Imagen (bgr, alfa) para pantalla negra con título."""
    capa = Image.new("RGBA", (ancho, alto), (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    t_grande = int(alto * (0.085 if ancho >= alto else 0.05))
    t_peq = int(alto * (0.032 if ancho >= alto else 0.02))
    f1 = ImageFont.truetype(F_TIT, t_grande)
    f2 = ImageFont.truetype(F_REG, t_peq)
    lineas = _ajustar(d, texto, f1, ancho * 0.8)
    alto_bloque = len(lineas) * int(t_grande * 1.2)
    y = alto // 2 - alto_bloque // 2 - (t_peq if subtexto else 0)
    for l in lineas:
        tw = d.textlength(l, font=f1)
        d.text(((ancho - tw) / 2, y), l, font=f1, fill=(245, 240, 232, 255))
        y += int(t_grande * 1.2)
    y += int(t_peq * 0.8)
    d.line([(ancho * 0.44, y), (ancho * 0.56, y)], fill=(190, 90, 100, 255), width=max(2, alto // 360))
    if subtexto:
        y += int(t_peq * 0.9)
        for l in _ajustar(d, subtexto, f2, ancho * 0.7):
            tw = d.textlength(l, font=f2)
            d.text(((ancho - tw) / 2, y), l, font=f2, fill=(170, 165, 175, 255))
            y += int(t_peq * 1.4)
    arr = np.asarray(capa)
    return arr[..., :3][..., ::-1].copy(), arr[..., 3].astype(np.float32) / 255.0
