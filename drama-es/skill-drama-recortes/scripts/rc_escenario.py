# Daniel · @danielg_49
# Escenarios de recorte en perspectiva frontal. Se dibujan una sola vez por escena y se guardan en caché.
import math
import random
import cairo

TINTA = (0.165, 0.12, 0.18)
W, H = 1920, 1080
SUELO_Y = 770

# Tinte de iluminación por franja del día (multiplica los colores de interior)
LUCES = {
    "dia": (1.0, 0.98, 0.94),
    "tarde": (1.0, 0.80, 0.64),
    "noche": (0.47, 0.44, 0.80),
}

ESCENARIOS = ["salon", "dormitorio", "cocina", "hospital", "calle"]


def luz_de(hora, escenario):
    if escenario == "hospital" and hora == "dia":
        return (0.96, 1.0, 1.0)
    return LUCES.get(hora, LUCES["dia"])


class Pincel:
    def __init__(self, ctx, luz):
        self.c = ctx
        self.luz = luz

    def T(self, col):
        return tuple(min(1.0, col[i] * self.luz[i]) for i in range(3))

    def rect(self, x, y, w, h, col, borde=True, r=0, grosor=2.8):
        c = self.c
        c.new_path()
        if r:
            _rr(c, x, y, w, h, r)
        else:
            c.rectangle(x, y, w, h)
        c.set_source_rgb(*self.T(col))
        if borde:
            c.fill_preserve()
            c.set_source_rgb(*self.T(TINTA))
            c.set_line_width(grosor)
            c.set_line_join(cairo.LINE_JOIN_ROUND)
            c.stroke()
        else:
            c.fill()

    def circ(self, x, y, r, col, borde=True, grosor=2.8):
        c = self.c
        c.new_path()
        c.arc(x, y, r, 0, 2 * math.pi)
        c.set_source_rgb(*self.T(col))
        if borde:
            c.fill_preserve()
            c.set_source_rgb(*self.T(TINTA))
            c.set_line_width(grosor)
            c.stroke()
        else:
            c.fill()

    def elip(self, x, y, rx, ry, col, borde=True, alfa=1.0):
        c = self.c
        c.save()
        c.translate(x, y)
        c.scale(rx, ry)
        c.new_path()
        c.arc(0, 0, 1, 0, 2 * math.pi)
        c.restore()
        c.set_source_rgba(*self.T(col), alfa)
        if borde:
            c.fill_preserve()
            c.set_source_rgb(*self.T(TINTA))
            c.set_line_width(2.8)
            c.stroke()
        else:
            c.fill()

    def poly(self, pts, col, borde=True, alfa=1.0):
        c = self.c
        c.new_path()
        c.move_to(*pts[0])
        for p in pts[1:]:
            c.line_to(*p)
        c.close_path()
        c.set_source_rgba(*self.T(col), alfa)
        if borde:
            c.fill_preserve()
            c.set_source_rgb(*self.T(TINTA))
            c.set_line_width(2.8)
            c.set_line_join(cairo.LINE_JOIN_ROUND)
            c.stroke()
        else:
            c.fill()

    def linea(self, x0, y0, x1, y1, col, g=2.5, alfa=1.0):
        c = self.c
        c.new_path()
        c.move_to(x0, y0)
        c.line_to(x1, y1)
        c.set_source_rgba(*self.T(col), alfa)
        c.set_line_width(g)
        c.stroke()


def _rr(c, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    c.close_path()


def brillo(ctx, x, y, r, col, alfa):
    g = cairo.RadialGradient(x, y, 0, x, y, r)
    g.add_color_stop_rgba(0, *col, alfa)
    g.add_color_stop_rgba(0.5, *col, alfa * 0.35)
    g.add_color_stop_rgba(1, *col, 0)
    ctx.set_source(g)
    ctx.new_path()
    ctx.arc(x, y, r, 0, 2 * math.pi)
    ctx.fill()


# ---------------------------------------------------------------- piezas comunes

def papel_pintado(P, x, y, w, h, tipo, col, alfa=0.10):
    c = P.c
    c.save()
    c.rectangle(x, y, w, h)
    c.clip()
    if tipo == "rayas":
        for i in range(int(w // 70) + 2):
            P.rect(x + i * 70, y, 34, h, col, borde=False)
            c.new_path()
        # reducir intensidad repintando con la pared encima suave
    elif tipo == "rombos":
        for j in range(int(h // 90) + 2):
            for i in range(int(w // 90) + 2):
                cx = x + i * 90 + (45 if j % 2 else 0)
                cy = y + j * 90
                c.new_path()
                c.move_to(cx, cy - 16)
                c.line_to(cx + 10, cy)
                c.line_to(cx, cy + 16)
                c.line_to(cx - 10, cy)
                c.close_path()
                c.set_source_rgba(*P.T(col), 1)
                c.fill()
    elif tipo == "puntos":
        for j in range(int(h // 60) + 2):
            for i in range(int(w // 60) + 2):
                P.circ(x + i * 60 + (30 if j % 2 else 0), y + j * 60, 5, col, borde=False)
    c.restore()


def pared(P, col, patron, col_patron, alto=SUELO_Y, alfa=0.16):
    P.rect(0, 0, W, alto, col, borde=False)
    c = P.c
    c.push_group()
    papel_pintado(P, 0, 0, W, alto, patron, col_patron)
    c.pop_group_to_source()
    c.paint_with_alpha(alfa)
    # degradado suave para dar profundidad
    g = cairo.LinearGradient(0, 0, 0, alto)
    g.add_color_stop_rgba(0, 0, 0, 0, 0.18)
    g.add_color_stop_rgba(0.35, 0, 0, 0, 0.0)
    g.add_color_stop_rgba(1, 0, 0, 0, 0.12)
    c.set_source(g)
    c.rectangle(0, 0, W, alto)
    c.fill()


def zocalo(P, col):
    P.rect(-4, SUELO_Y - 40, W + 8, 44, col, grosor=2.8)


def suelo_madera(P, col, col_lineas):
    c = P.c
    y0 = SUELO_Y
    P.rect(0, y0, W, H - y0, col, borde=False)
    g = cairo.LinearGradient(0, y0, 0, H)
    g.add_color_stop_rgba(0, 0, 0, 0, 0.28)
    g.add_color_stop_rgba(0.5, 0, 0, 0, 0.0)
    g.add_color_stop_rgba(1, 1, 1, 1, 0.06)
    c.set_source(g)
    c.rectangle(0, y0, W, H - y0)
    c.fill()
    # tablas que convergen hacia el centro
    vx = W / 2
    for i in range(-14, 15):
        xb = vx + i * 190
        xt = vx + i * 190 * 0.52
        P.linea(xt, y0, xb, H, col_lineas, 2.2, 0.55)
    # juntas horizontales
    rnd = random.Random(7)
    y = y0 + 26
    paso = 26
    while y < H:
        t = (y - y0) / (H - y0)
        for i in range(-14, 15):
            if rnd.random() < 0.55:
                xa = vx + i * 190 * (0.52 + 0.48 * t)
                xb = vx + (i + 1) * 190 * (0.52 + 0.48 * t)
                P.linea(xa + (xb - xa) * 0.35, y, xb, y, col_lineas, 1.6, 0.35)
        paso *= 1.22
        y += paso


def ciudad(P, x, y, w, h, hora, semilla=3):
    """Ventana con cielo y silueta de ciudad. Se recorta al rectángulo."""
    c = P.c
    c.save()
    c.new_path()
    c.rectangle(x, y, w, h)
    c.clip()
    rnd = random.Random(semilla)
    cielos = {
        "dia": ((0.55, 0.80, 0.96), (0.86, 0.94, 0.98)),
        "tarde": ((0.96, 0.52, 0.36), (1.0, 0.82, 0.56)),
        "noche": ((0.08, 0.07, 0.24), (0.34, 0.20, 0.50)),
    }
    a, b = cielos.get(hora, cielos["dia"])
    g = cairo.LinearGradient(0, y, 0, y + h)
    g.add_color_stop_rgb(0, *a)
    g.add_color_stop_rgb(1, *b)
    c.set_source(g)
    c.paint()
    if hora == "noche":
        for _ in range(26):
            c.new_path()
            c.arc(x + rnd.random() * w, y + rnd.random() * h * 0.55, rnd.random() * 1.8 + 0.6, 0, 6.3)
            c.set_source_rgba(1, 1, 0.9, 0.8)
            c.fill()
        c.new_path()
        c.arc(x + w * 0.76, y + h * 0.2, min(w, h) * 0.09, 0, 6.3)
        c.set_source_rgb(0.97, 0.96, 0.86)
        c.fill()
        c.new_path()
        c.arc(x + w * 0.76 + min(w, h) * 0.03, y + h * 0.2 - min(w, h) * 0.02, min(w, h) * 0.085, 0, 6.3)
        c.set_source_rgb(0.12, 0.10, 0.30)
        c.fill()
    elif hora == "dia":
        for cx, cy, s in ((0.2, 0.2, 1.0), (0.7, 0.32, 0.8)):
            for dx, dy, r in ((0, 0, 24), (26, 6, 20), (-24, 8, 18)):
                c.new_path()
                c.arc(x + w * cx + dx * s * w / 260, y + h * cy + dy, r * s * w / 260, 0, 6.3)
                c.set_source_rgba(1, 1, 1, 0.85)
                c.fill()
    else:
        c.new_path()
        c.arc(x + w * 0.3, y + h * 0.58, min(w, h) * 0.12, 0, 6.3)
        c.set_source_rgba(1, 0.93, 0.7, 0.95)
        c.fill()
    capas = {
        "dia": [((0.62, 0.72, 0.84), 0.56), ((0.45, 0.55, 0.72), 0.7)],
        "tarde": [((0.62, 0.36, 0.42), 0.56), ((0.36, 0.2, 0.30), 0.7)],
        "noche": [((0.20, 0.15, 0.40), 0.56), ((0.10, 0.08, 0.26), 0.70)],
    }[hora if hora in capas_validas() else "dia"]
    for col, base in capas:
        bx = x - 10
        while bx < x + w:
            bw = rnd.randint(int(w * 0.07), int(w * 0.16))
            bh = rnd.randint(int(h * 0.12), int(h * 0.36)) + (base - 0.56) * h * 0.5
            top = y + h * base + (1 - base) * 0 - bh * 0.15
            top = y + h - bh - (h * (0.7 - base) * 0.0)
            c.rectangle(bx, top, bw, y + h - top)
            c.set_source_rgb(*col)
            c.fill()
            if hora != "dia" and base > 0.6:
                for wy in range(int(top) + 12, int(y + h) - 8, 20):
                    for wx in range(int(bx) + 8, int(bx + bw) - 8, 16):
                        if rnd.random() < 0.38:
                            c.rectangle(wx, wy, 7, 9)
                            c.set_source_rgba(1.0, 0.86, 0.5, 0.9)
                            c.fill()
            bx += bw + rnd.randint(0, 8)
    c.restore()


def capas_validas():
    return ("dia", "tarde", "noche")


def ventana(P, x, y, w, h, hora, semilla=3, cortinas=None):
    c = P.c
    marco = (0.96, 0.95, 0.92)
    P.rect(x - 14, y - 14, w + 28, h + 28, marco, grosor=3)
    ciudad(P, x, y, w, h, hora, semilla)
    # cristal: reflejo diagonal
    c.save()
    c.rectangle(x, y, w, h)
    c.clip()
    c.new_path()
    c.move_to(x + w * 0.15, y)
    c.line_to(x + w * 0.38, y)
    c.line_to(x + w * 0.05, y + h)
    c.line_to(x - w * 0.1, y + h)
    c.close_path()
    c.set_source_rgba(1, 1, 1, 0.10)
    c.fill()
    c.restore()
    # travesaños
    P.rect(x + w / 2 - 6, y, 12, h, marco, grosor=2.4)
    P.rect(x, y + h * 0.5 - 6, w, 12, marco, grosor=2.4)
    P.c.new_path()
    P.c.rectangle(x, y, w, h)
    P.c.set_source_rgb(*P.T(TINTA))
    P.c.set_line_width(3)
    P.c.stroke()
    # alféizar
    P.rect(x - 28, y + h + 12, w + 56, 20, (0.90, 0.88, 0.84), r=5)
    if cortinas:
        for sx, px in ((1, x - 34), (-1, x + w + 34)):
            pts = [(px, y - 40), (px + sx * 78, y - 40), (px + sx * 92, y + h + 24), (px + sx * 4, y + h + 30)]
            P.poly(pts, cortinas)
            for k in range(1, 4):
                P.linea(px + sx * (k * 22), y - 36, px + sx * (k * 24 + 4), y + h + 26, TINTA, 2, 0.28)
        P.rect(x - 70, y - 58, w + 140, 14, (0.45, 0.32, 0.25), r=6)


def haz_ventana(P, x, y, w, h, hora, hacia_x):
    """Haz de luz diagonal sobre el suelo, solo si hay sol o luna."""
    if hora == "tarde":
        col, al = (1.0, 0.78, 0.45), 0.17
    elif hora == "noche":
        col, al = (0.55, 0.62, 1.0), 0.10
    else:
        col, al = (1.0, 0.97, 0.8), 0.14
    c = P.c
    pts = [(x, y + h), (x + w, y + h), (hacia_x + w * 1.2, H), (hacia_x - w * 0.2, H)]
    c.new_path()
    c.save()
    c.rectangle(0, SUELO_Y, W, H - SUELO_Y)
    c.clip()
    c.move_to(x, SUELO_Y)
    c.line_to(x + w, SUELO_Y)
    c.line_to(hacia_x + w * 1.1, H)
    c.line_to(hacia_x - w * 0.3, H)
    c.close_path()
    c.set_source_rgba(*col, al)
    c.fill()
    c.restore()


def cuadro(P, x, y, w, h, col, marco=(0.42, 0.28, 0.2), tipo=0):
    P.rect(x - 12, y - 12, w + 24, h + 24, marco, r=4)
    P.rect(x, y, w, h, (0.96, 0.93, 0.86), borde=False)
    c = P.c
    c.save()
    c.rectangle(x, y, w, h)
    c.clip()
    if tipo == 0:  # paisaje
        P.rect(x, y, w, h * 0.6, mezcla(col, (1, 1, 1), 0.6), borde=False)
        P.poly([(x, y + h), (x + w * 0.35, y + h * 0.4), (x + w * 0.7, y + h)], col, borde=False)
        P.poly([(x + w * 0.4, y + h), (x + w * 0.75, y + h * 0.5), (x + w, y + h)], mezcla(col, (0, 0, 0), 0.25), borde=False)
        P.circ(x + w * 0.78, y + h * 0.22, w * 0.08, (1, 0.9, 0.5), borde=False)
    elif tipo == 1:  # abstracto
        P.circ(x + w * 0.35, y + h * 0.45, w * 0.24, col, borde=False)
        P.rect(x + w * 0.5, y + h * 0.3, w * 0.3, h * 0.5, mezcla(col, (1, 1, 1), 0.45), borde=False)
        P.circ(x + w * 0.7, y + h * 0.25, w * 0.1, (0.95, 0.7, 0.3), borde=False)
    else:  # retrato de familia: dos óvalos
        P.elip(x + w * 0.35, y + h * 0.55, w * 0.18, h * 0.3, col, borde=False)
        P.circ(x + w * 0.35, y + h * 0.35, w * 0.12, (0.93, 0.76, 0.6), borde=False)
        P.elip(x + w * 0.68, y + h * 0.58, w * 0.16, h * 0.28, mezcla(col, (0, 0, 0), 0.3), borde=False)
        P.circ(x + w * 0.68, y + h * 0.4, w * 0.11, (0.85, 0.62, 0.46), borde=False)
    c.restore()


def mezcla(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


def planta(P, x, y, esc=1.0):
    P.rect(x - 34 * esc, y - 70 * esc, 68 * esc, 70 * esc, (0.80, 0.42, 0.32), r=8)
    for ang, l in ((-50, 110), (-20, 140), (10, 130), (40, 105), (-80, 90), (75, 85)):
        a = math.radians(ang - 90)
        ex, ey = x + math.cos(a) * l * esc, y - 70 * esc + math.sin(a) * l * esc
        P.c.new_path()
        P.c.move_to(x, y - 66 * esc)
        P.c.curve_to(x + (ex - x) * 0.2 - 14, y - 70 * esc + (ey - y + 70 * esc) * 0.6, ex - 12, ey + 20, ex, ey)
        P.c.curve_to(ex + 14, ey + 24, x + (ex - x) * 0.5 + 16, y - 74 * esc + (ey - y + 70 * esc) * 0.5, x, y - 66 * esc)
        P.c.set_source_rgb(*P.T((0.28, 0.62, 0.38)))
        P.c.fill_preserve()
        P.c.set_source_rgb(*P.T(TINTA))
        P.c.set_line_width(2.6)
        P.c.stroke()


def lampara_pie(P, x, y_suelo, hora, alto=420, col=(0.98, 0.86, 0.55)):
    P.elip(x, y_suelo, 50, 11, (0.25, 0.2, 0.22), borde=False, alfa=0.4)
    P.rect(x - 5, y_suelo - alto, 10, alto, (0.35, 0.28, 0.26), borde=True)
    P.rect(x - 34, y_suelo - 10, 68, 12, (0.30, 0.24, 0.24), r=5)
    c = P.c
    c.new_path()
    c.move_to(x - 56, y_suelo - alto + 8)
    c.line_to(x + 56, y_suelo - alto + 8)
    c.line_to(x + 36, y_suelo - alto - 74)
    c.line_to(x - 36, y_suelo - alto - 74)
    c.close_path()
    encendida = hora != "dia"
    c.set_source_rgb(*(col if encendida else P.T((0.94, 0.88, 0.74))))
    c.fill_preserve()
    c.set_source_rgb(*P.T(TINTA))
    c.set_line_width(2.8)
    c.stroke()
    return (x, y_suelo - alto - 30)


def alfombra(P, cx, cy, rx, ry, col, col2):
    P.elip(cx, cy, rx, ry, col)
    P.elip(cx, cy, rx * 0.82, ry * 0.78, col2, borde=False)
    P.elip(cx, cy, rx * 0.6, ry * 0.55, col, borde=False)


def sombra_mueble(P, x, y, w, h=26):
    P.elip(x + w / 2, y, w * 0.56, h / 2, (0, 0, 0), borde=False, alfa=0.22)


# ---------------------------------------------------------------- habitaciones

def salon(P, hora):
    pared(P, (0.84, 0.62, 0.52), "rayas", (0.98, 0.84, 0.70), alfa=0.22)
    zocalo(P, (0.96, 0.93, 0.88))
    suelo_madera(P, (0.66, 0.43, 0.27), (0.38, 0.22, 0.14))
    haz_ventana(P, 250, 160, 360, 400, hora, 520)
    ventana(P, 250, 160, 360, 400, hora, 11, cortinas=(0.62, 0.30, 0.42))
    # cuadros sobre el sofá
    cuadro(P, 840, 250, 170, 120, (0.35, 0.58, 0.62), tipo=0)
    cuadro(P, 1060, 230, 120, 160, (0.80, 0.42, 0.36), tipo=1)
    cuadro(P, 1230, 270, 130, 100, (0.40, 0.50, 0.75), tipo=2)
    # estantería
    sombra_mueble(P, 1640, SUELO_Y + 6, 220)
    P.rect(1640, 220, 220, 556, (0.52, 0.34, 0.24))
    rnd = random.Random(5)
    for i in range(4):
        yb = 220 + 20 + i * 134
        P.rect(1650, yb + 104, 200, 12, (0.42, 0.27, 0.19), r=3)
        x = 1658
        while x < 1830:
            bw = rnd.randint(16, 30)
            bh = rnd.randint(60, 98)
            col = rnd.choice([(0.78, 0.35, 0.33), (0.35, 0.55, 0.62), (0.92, 0.78, 0.42), (0.45, 0.62, 0.45), (0.58, 0.42, 0.66)])
            P.rect(x, yb + 104 - bh, bw, bh, col, r=2, grosor=2)
            x += bw + 3
    # sofá
    sombra_mueble(P, 720, SUELO_Y + 24, 700, 34)
    P.rect(740, 450, 640, 260, (0.30, 0.45, 0.50), r=46)
    P.rect(700, 560, 90, 200, (0.26, 0.40, 0.45), r=34)
    P.rect(1330, 560, 90, 200, (0.26, 0.40, 0.45), r=34)
    P.rect(780, 590, 560, 140, (0.36, 0.53, 0.58), r=24)
    P.linea(1060, 596, 1060, 726, TINTA, 2.6, 0.7)
    P.rect(724, 760, 26, 24, (0.30, 0.2, 0.15), r=4)
    P.rect(1370, 760, 26, 24, (0.30, 0.2, 0.15), r=4)
    P.rect(800, 520, 110, 86, (0.92, 0.72, 0.36), r=22)
    P.rect(1200, 520, 110, 86, (0.78, 0.38, 0.40), r=22)
    # lámpara
    lx, ly = lampara_pie(P, 1530, SUELO_Y + 20, hora, 400)
    planta(P, 120, SUELO_Y + 40, 1.15)
    alfombra(P, 960, 905, 640, 110, (0.62, 0.30, 0.34), (0.86, 0.66, 0.50))
    return [(lx, ly + 40, 380)] if hora != "dia" else [(lx, ly + 40, 200)]


def dormitorio(P, hora):
    pared(P, (0.58, 0.56, 0.78), "puntos", (0.82, 0.80, 0.96), alfa=0.30)
    zocalo(P, (0.94, 0.92, 0.95))
    suelo_madera(P, (0.70, 0.50, 0.34), (0.40, 0.26, 0.18))
    haz_ventana(P, 180, 170, 320, 380, hora, 360)
    ventana(P, 180, 170, 320, 380, hora, 21, cortinas=(0.92, 0.80, 0.50))
    # armario
    sombra_mueble(P, 1560, SUELO_Y + 6, 300)
    P.rect(1560, 190, 300, 586, (0.78, 0.62, 0.46))
    P.rect(1572, 202, 134, 560, (0.84, 0.69, 0.52), r=4)
    P.rect(1714, 202, 134, 560, (0.84, 0.69, 0.52), r=4)
    P.circ(1692, 500, 8, (0.35, 0.25, 0.2))
    P.circ(1730, 500, 8, (0.35, 0.25, 0.2))
    cuadro(P, 760, 230, 200, 140, (0.55, 0.45, 0.80), tipo=0)
    cuadro(P, 1020, 250, 120, 110, (0.90, 0.55, 0.45), tipo=2)
    # cama
    sombra_mueble(P, 760, SUELO_Y + 30, 760, 34)
    P.rect(1180, 420, 330, 330, (0.46, 0.32, 0.30), r=18)       # cabecero
    P.rect(1195, 440, 300, 140, (0.56, 0.40, 0.36), r=14, borde=False)
    P.rect(780, 600, 740, 160, (0.92, 0.90, 0.95), r=22)         # colchón
    P.rect(780, 640, 560, 130, (0.88, 0.44, 0.50), r=22)         # manta
    P.rect(1250, 520, 210, 90, (0.98, 0.96, 0.98), r=36)         # almohada
    P.rect(790, 740, 22, 40, (0.30, 0.2, 0.18), r=3)
    P.rect(1490, 740, 22, 40, (0.30, 0.2, 0.18), r=3)
    for i in range(4):
        P.linea(800 + i * 140, 650, 820 + i * 140, 765, (0.6, 0.25, 0.32), 3, 0.5)
    # mesita y lamparita
    sombra_mueble(P, 590, SUELO_Y + 10, 150, 22)
    P.rect(600, 610, 140, 150, (0.62, 0.45, 0.34), r=8)
    P.rect(614, 640, 112, 52, (0.74, 0.56, 0.42), r=4)
    P.circ(670, 666, 6, (0.3, 0.2, 0.15))
    P.rect(664, 540, 12, 70, (0.30, 0.24, 0.24))
    c = P.c
    c.new_path()
    c.move_to(630, 548)
    c.line_to(710, 548)
    c.line_to(694, 482)
    c.line_to(646, 482)
    c.close_path()
    c.set_source_rgb(*((0.99, 0.86, 0.55) if hora != "dia" else P.T((0.95, 0.85, 0.7))))
    c.fill_preserve()
    c.set_source_rgb(*P.T(TINTA))
    c.set_line_width(2.8)
    c.stroke()
    alfombra(P, 960, 960, 560, 90, (0.45, 0.40, 0.70), (0.72, 0.68, 0.92))
    return [(670, 520, 330 if hora != "dia" else 120)]


def cocina(P, hora):
    pared(P, (0.96, 0.86, 0.62), "rombos", (1.0, 0.95, 0.80), alfa=0.25)
    # azulejos en la zona de la encimera
    c = P.c
    for j in range(5):
        for i in range(34):
            P.rect(i * 58 - 20 + (29 if j % 2 else 0), 440 + j * 58, 58, 58, (0.97, 0.97, 0.94), grosor=1.8)
    zocalo(P, (0.80, 0.62, 0.45))
    suelo_madera(P, (0.78, 0.66, 0.50), (0.42, 0.32, 0.22))
    haz_ventana(P, 760, 150, 380, 250, hora, 620)
    ventana(P, 760, 150, 380, 250, hora, 31)
    # armarios altos
    for x in (80, 400, 1230, 1550):
        P.rect(x, 140, 300, 250, (0.40, 0.58, 0.55), r=10)
        P.rect(x + 12, 152, 276, 226, (0.46, 0.65, 0.62), r=6, borde=True, grosor=2)
        P.rect(x + 134, 360, 32, 10, (0.9, 0.85, 0.7), r=4, grosor=2)
    # encimera y muebles bajos
    P.rect(40, 640, 1100, 22, (0.88, 0.84, 0.78), r=4)
    P.rect(50, 662, 1080, 112, (0.40, 0.58, 0.55), r=4)
    for i in range(5):
        P.rect(62 + i * 214, 676, 196, 84, (0.46, 0.65, 0.62), r=6, grosor=2)
        P.rect(150 + i * 214, 690, 24, 8, (0.9, 0.85, 0.7), r=4, grosor=2)
    # fregadero y grifo
    P.rect(520, 628, 180, 14, (0.78, 0.8, 0.82), r=5)
    P.rect(604, 570, 10, 60, (0.72, 0.74, 0.78))
    P.rect(586, 566, 50, 10, (0.72, 0.74, 0.78), r=4)
    # olla en fogón
    P.rect(190, 600, 120, 40, (0.55, 0.57, 0.62), r=8)
    P.rect(180, 598, 140, 10, (0.35, 0.36, 0.40), r=4)
    # nevera
    sombra_mueble(P, 1500, SUELO_Y + 6, 280)
    P.rect(1500, 360, 270, 410, (0.92, 0.94, 0.96), r=26)
    P.linea(1500, 520, 1770, 520, TINTA, 3)
    P.rect(1730, 400, 14, 90, (0.6, 0.62, 0.68), r=6)
    P.rect(1730, 548, 14, 130, (0.6, 0.62, 0.68), r=6)
    P.rect(1540, 410, 56, 70, (0.9, 0.55, 0.4), r=4, grosor=2)
    P.rect(1610, 560, 60, 50, (0.4, 0.62, 0.78), r=4, grosor=2)
    # reloj
    P.circ(1340, 215, 44, (0.98, 0.97, 0.94), grosor=3.4)
    P.linea(1340, 215, 1340, 186, TINTA, 4)
    P.linea(1340, 215, 1362, 224, TINTA, 4)
    # lámpara del techo
    P.linea(960, 0, 960, 70, TINTA, 3)
    P.poly([(900, 130), (1020, 130), (996, 70), (924, 70)], (0.95, 0.80, 0.38), borde=True)
    planta(P, 1420, 770, 0.8)
    return [(960, 130, 360)]


def hospital(P, hora):
    pared(P, (0.78, 0.90, 0.88), "rayas", (0.90, 0.97, 0.95), alfa=0.0)
    P.rect(0, 430, W, 70, (0.46, 0.72, 0.72), borde=False)
    P.linea(0, 430, W, 430, TINTA, 2.6, 0.6)
    P.linea(0, 500, W, 500, TINTA, 2.6, 0.6)
    zocalo(P, (0.62, 0.80, 0.80))
    # suelo de linóleo con reflejo
    P.rect(0, SUELO_Y, W, H - SUELO_Y, (0.80, 0.84, 0.86), borde=False)
    c = P.c
    vx = W / 2
    for i in range(-14, 15):
        P.linea(vx + i * 190 * 0.52, SUELO_Y, vx + i * 190, H, (0.55, 0.62, 0.66), 2, 0.5)
    for k in range(1, 7):
        y = SUELO_Y + (k ** 1.7) * 9
        P.linea(0, y, W, y, (0.55, 0.62, 0.66), 2, 0.4)
    g = cairo.LinearGradient(0, SUELO_Y, 0, H)
    g.add_color_stop_rgba(0, 0, 0, 0, 0.22)
    g.add_color_stop_rgba(1, 1, 1, 1, 0.12)
    c.set_source(g)
    c.rectangle(0, SUELO_Y, W, H - SUELO_Y)
    c.fill()
    # luces del techo (rectángulos que emiten luz)
    for x in (220, 760, 1300):
        c.new_path()
        c.rectangle(x, 28, 380, 22)
        c.set_source_rgb(0.99, 0.99, 0.95)
        c.fill_preserve()
        c.set_source_rgb(*P.T(TINTA))
        c.set_line_width(2.8)
        c.stroke()
    # puertas con ventanita y placa
    for i, x in enumerate((120, 560, 1380)):
        sombra_mueble(P, x, SUELO_Y + 6, 230, 20)
        P.rect(x, 200, 230, 570, (0.66, 0.78, 0.80), r=6)
        P.rect(x + 14, 214, 202, 542, (0.72, 0.84, 0.86), r=4, borde=True, grosor=2)
        P.rect(x + 70, 250, 90, 120, (0.55, 0.78, 0.92), r=10)
        P.rect(x + 78, 150, 74, 34, (0.98, 0.97, 0.94), r=4, grosor=2)
        P.rect(x + 190, 500, 14, 36, (0.75, 0.75, 0.80), r=5, grosor=2)
    # cruz de farmacia
    P.rect(1060, 170, 130, 130, (0.98, 0.97, 0.94), r=14, grosor=3)
    P.rect(1108, 186, 34, 98, (0.82, 0.25, 0.28), borde=False)
    P.rect(1076, 218, 98, 34, (0.82, 0.25, 0.28), borde=False)
    # sillas de la sala de espera
    for x in (900, 1000):
        pass
    sombra_mueble(P, 840, SUELO_Y + 20, 460, 26)
    for i in range(3):
        x = 850 + i * 150
        P.rect(x, 612, 130, 36, (0.30, 0.54, 0.74), r=10)
        P.rect(x + 6, 650, 118, 60, (0.35, 0.60, 0.80), r=10)
        P.rect(x + 16, 706, 10, 60, (0.55, 0.57, 0.62), grosor=2)
        P.rect(x + 104, 706, 10, 60, (0.55, 0.57, 0.62), grosor=2)
    # ventanal del fondo
    return [(320, 50, 300), (860, 50, 300), (1400, 50, 300)]


def calle(P, hora):
    h = hora if hora in LUCES else "noche"
    c = P.c
    # cielo
    ciudad(P, 0, 0, W, 560, h, 41)
    # edificios de primer plano con ventanas
    rnd = random.Random(12)
    x = -40
    luces = []
    while x < W:
        bw = rnd.randint(230, 330)
        bh = rnd.randint(380, 520)
        col = rnd.choice([(0.35, 0.28, 0.5), (0.28, 0.25, 0.46), (0.42, 0.3, 0.52), (0.30, 0.30, 0.50)])
        P.rect(x, SUELO_Y - bh + 40, bw, bh, col, r=0)
        for wy in range(int(SUELO_Y - bh + 80), int(SUELO_Y - 80), 82):
            for wx in range(int(x + 26), int(x + bw - 50), 62):
                on = rnd.random() < (0.45 if h == "noche" else 0.2)
                colv = (1.0, 0.84, 0.46) if on else (0.18, 0.16, 0.30)
                c.new_path()
                _rr(c, wx, wy, 38, 52, 4)
                c.set_source_rgb(*(colv if h == "noche" and on else P.T((0.55, 0.7, 0.85) if h != "noche" else colv)))
                c.fill_preserve()
                c.set_source_rgb(*P.T(TINTA))
                c.set_line_width(2.2)
                c.stroke()
        x += bw + rnd.randint(-10, 8)
    # acera y calzada
    P.rect(0, SUELO_Y, W, 150, (0.50, 0.46, 0.60), borde=False)
    P.linea(0, SUELO_Y, W, SUELO_Y, TINTA, 3, 0.8)
    for i in range(0, W, 140):
        P.linea(i, SUELO_Y, i - 30, SUELO_Y + 150, (0.30, 0.27, 0.42), 2.4, 0.6)
    P.rect(0, SUELO_Y + 150, W, H - SUELO_Y - 150, (0.22, 0.21, 0.32), borde=False)
    P.linea(0, SUELO_Y + 150, W, SUELO_Y + 150, TINTA, 3, 0.8)
    for i in range(0, W, 300):
        P.rect(i + 40, 985, 160, 16, (0.88, 0.82, 0.55), borde=False)
    # coche aparcado
    P.rect(1250, 800, 400, 90, (0.62, 0.24, 0.30), r=30)
    P.rect(1320, 740, 250, 80, (0.56, 0.20, 0.27), r=30)
    P.rect(1340, 752, 100, 56, (0.60, 0.78, 0.92), r=10, grosor=2)
    P.rect(1456, 752, 100, 56, (0.60, 0.78, 0.92), r=10, grosor=2)
    P.circ(1340, 890, 36, (0.12, 0.12, 0.16))
    P.circ(1340, 890, 16, (0.6, 0.6, 0.68), grosor=2)
    P.circ(1560, 890, 36, (0.12, 0.12, 0.16))
    P.circ(1560, 890, 16, (0.6, 0.6, 0.68), grosor=2)
    # farolas
    for fx in (220, 900, 1700):
        P.rect(fx - 8, 330, 16, 440, (0.20, 0.18, 0.26))
        P.rect(fx - 8, 330, 80, 12, (0.20, 0.18, 0.26), r=5)
        P.rect(fx + 48, 336, 50, 22, (1.0, 0.92, 0.6) if h == "noche" else (0.9, 0.9, 0.8), r=8)
        if h == "noche":
            luces.append((fx + 72, 360, 420))
    return luces


HABITACIONES = {"salon": salon, "dormitorio": dormitorio, "cocina": cocina, "hospital": hospital, "calle": calle}


def construir_fondo(nombre, hora, sobremuestreo=1.0, escala_salida=1.0):
    """Devuelve una ImageSurface con el fondo completo (1920x1080 mundo) multiplicado por el sobremuestreo."""
    if nombre not in HABITACIONES:
        raise ValueError("Escenario desconocido «%s». Opciones: %s" % (nombre, ", ".join(ESCENARIOS)))
    s = sobremuestreo
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, int(W * s), int(H * s))
    ctx = cairo.Context(surf)
    ctx.scale(s, s)
    ctx.set_antialias(cairo.ANTIALIAS_BEST)
    P = Pincel(ctx, luz_de(hora, nombre))
    luces = HABITACIONES[nombre](P, hora)
    # luces cálidas de lámparas encendidas
    if hora in ("noche", "tarde") or nombre == "calle":
        for (lx, ly, r) in luces:
            brillo(ctx, lx, ly, r, (1.0, 0.82, 0.45), 0.42 if hora == "noche" else 0.22)
    # velo de ambiente
    if hora == "noche" and nombre != "calle":
        g = cairo.LinearGradient(0, 0, 0, H)
        g.add_color_stop_rgba(0, 0.10, 0.05, 0.30, 0.20)
        g.add_color_stop_rgba(1, 0.10, 0.05, 0.30, 0.05)
        ctx.set_source(g)
        ctx.paint()
    elif hora == "tarde":
        g = cairo.LinearGradient(0, 0, W, 0)
        g.add_color_stop_rgba(0, 1.0, 0.55, 0.20, 0.16)
        g.add_color_stop_rgba(1, 1.0, 0.55, 0.20, 0.0)
        ctx.set_source(g)
        ctx.paint()
    return surf
