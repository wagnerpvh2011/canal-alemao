# Daniel · @danielg_49
# Personajes planos tipo recorte, dibujados con pycairo.
# Todo se dibuja en coordenadas locales: pies en (0,0), el personaje crece hacia y negativa.
import math
import cairo

TINTA = (0.165, 0.12, 0.18)

PIELES = {
    "clara": (0.98, 0.83, 0.72),
    "media": (0.94, 0.76, 0.60),
    "tostada": (0.82, 0.60, 0.44),
    "morena": (0.64, 0.43, 0.31),
    "oscura": (0.42, 0.28, 0.21),
}

# Cada expresión es un conjunto de números para poder mezclarlas con suavidad.
# ceja: (altura interior, altura media, altura exterior) respecto al centro de la cabeza.
EXPRESIONES = {
    "neutra":      dict(ci=-38, cm=-45, ce=-40, lid_tr=0.0, lid_en=0.0, k=0.0,  w=22, redonda=0.0, ojo=1.0,  iris=1.0,  mej=0.25, lagrima=0.0),
    "serio":       dict(ci=-36, cm=-42, ce=-38, lid_tr=0.0, lid_en=0.25, k=-2.0, w=22, redonda=0.0, ojo=0.95, iris=1.0,  mej=0.1,  lagrima=0.0),
    "feliz":       dict(ci=-42, cm=-52, ce=-44, lid_tr=0.0, lid_en=0.0, k=11.0, w=29, redonda=0.0, ojo=1.0,  iris=1.0,  mej=0.8,  lagrima=0.0),
    "triste":      dict(ci=-53, cm=-45, ce=-33, lid_tr=0.8, lid_en=0.0, k=-9.0, w=20, redonda=0.0, ojo=0.95, iris=1.0,  mej=0.3,  lagrima=0.0),
    "llorando":    dict(ci=-55, cm=-46, ce=-31, lid_tr=1.0, lid_en=0.0, k=-10.0, w=22, redonda=0.0, ojo=0.9, iris=1.0,  mej=0.7,  lagrima=1.0),
    "enfadado":    dict(ci=-31, cm=-40, ce=-53, lid_tr=0.0, lid_en=1.0, k=-7.0, w=25, redonda=0.0, ojo=0.95, iris=1.0,  mej=0.1,  lagrima=0.0),
    "sorpresa":    dict(ci=-63, cm=-72, ce=-62, lid_tr=0.0, lid_en=0.0, k=0.0,  w=22, redonda=1.0, ojo=1.14, iris=0.78, mej=0.2,  lagrima=0.0),
    "miedo":       dict(ci=-59, cm=-64, ce=-47, lid_tr=0.0, lid_en=0.0, k=-4.0, w=26, redonda=0.35, ojo=1.12, iris=0.8, mej=0.1,  lagrima=0.0),
    "preocupado":  dict(ci=-49, cm=-46, ce=-38, lid_tr=0.45, lid_en=0.0, k=-5.0, w=21, redonda=0.0, ojo=1.0, iris=1.0,  mej=0.2,  lagrima=0.0),
}

POSES = {
    # (codo, mano) para el lado derecho de la imagen (sx=+1); el izquierdo se espeja.
    "abajo":     ((84, -285), (88, -212)),
    "gesto":     ((112, -292), (136, -372)),
    "cadera":    ((118, -300), (70, -234)),
    "senalar":   ((122, -362), (206, -392)),
    "manos_cara": ((98, -330), (44, -452)),
    "cruzados":  ((62, -276), (-40, -296)),
}


def color(c, defecto=(0.5, 0.5, 0.5)):
    """Acepta '#rrggbb', una tupla 0-1 o una tupla 0-255."""
    if c is None:
        return defecto
    if isinstance(c, str):
        c = c.lstrip("#")
        if c in PIELES:
            return PIELES[c]
        if len(c) == 3:
            c = "".join(ch * 2 for ch in c)
        return tuple(int(c[i:i + 2], 16) / 255 for i in (0, 2, 4))
    if max(c) > 1.0:
        return tuple(v / 255 for v in c)
    return tuple(c)


def mezcla(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


def oscuro(c, f=0.78):
    return tuple(v * f for v in c)


def normalizar(p):
    """Rellena valores por defecto de la ficha de un personaje."""
    q = dict(p)
    q["piel"] = color(q.get("piel", "media"))
    q["pelo"] = color(q.get("pelo", "#3a2a22"))
    q["ropa"] = color(q.get("ropa", "#5b7fb5"))
    q["pantalon"] = color(q.get("pantalon", "#35384f"))
    q["zapatos"] = color(q.get("zapatos", "#2b2430"))
    q["ojos"] = color(q.get("ojos", "#4a7a45"))
    q["detalle"] = color(q.get("detalle", None), oscuro(q["ropa"], 0.7))
    q["peinado"] = q.get("peinado", "corto")
    q["manga"] = q.get("manga", "corta")
    q["falda"] = bool(q.get("falda", False))
    q["gafas"] = bool(q.get("gafas", False))
    q["barba"] = bool(q.get("barba", False))
    q["bigote"] = bool(q.get("bigote", False))
    q["pestanas"] = bool(q.get("pestanas", False))
    q["altura"] = float(q.get("altura", 1.0))
    q["complexion"] = float(q.get("complexion", 1.0))
    return q


def mezclar_expresion(a, b, t):
    ea, eb = EXPRESIONES.get(a, EXPRESIONES["neutra"]), EXPRESIONES.get(b, EXPRESIONES["neutra"])
    return {k: ea[k] + (eb[k] - ea[k]) * t for k in ea}


def _rrect(ctx, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    ctx.close_path()


def dibujar(ctx, ficha, x, y, escala, st, luz=(1, 1, 1)):
    """Dibuja un personaje con los pies en (x, y).

    st: dict con boca (0-1), parpadeo (0-1), resp (-1..1), expr (dict numérico),
    mira (-1..1), habla (0-1, suaviza el gesto), cabeza (radianes), lado (+1/-1 del brazo que gesticula).
    """
    p = ficha

    def C(c):
        return (min(1, c[0] * luz[0]), min(1, c[1] * luz[1]), min(1, c[2] * luz[2]))

    tinta = C(TINTA)
    lw = 3.4
    piel = C(p["piel"])
    piel_s = C(oscuro(p["piel"], 0.88))
    pelo = C(p["pelo"])
    ropa = C(p["ropa"])
    ex = st["expr"]
    comp = p["complexion"]

    ctx.save()
    ctx.translate(x, y)
    ctx.scale(escala * p["altura"] * 1.0, escala * p["altura"] * (1 + 0.016 * st.get("resp", 0)))

    # sombra en el suelo (en modo papel la pone el render como sombra del recorte)
    if not st.get("papel"):
        ctx.save()
        ctx.scale(1, 0.16)
        ctx.arc(0, 0, 105 * comp, 0, 2 * math.pi)
        ctx.restore()
        ctx.set_source_rgba(0, 0, 0, 0.22)
        ctx.fill()

    def relleno(c, grosor=lw):
        ctx.set_source_rgb(*c)
        ctx.fill_preserve()
        ctx.set_source_rgb(*tinta)
        ctx.set_line_width(grosor)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.stroke()

    # ---- piernas y zapatos
    if p["falda"]:
        piernas = piel
    else:
        piernas = C(p["pantalon"])
    for sx in (-1, 1):
        _rrect(ctx, sx * 30 * comp - 20, -200, 40, 186, 14)
        relleno(piernas)
        ctx.new_path()
        ctx.save()
        ctx.translate(sx * 30 * comp + sx * 4, -12)
        ctx.scale(1.0, 0.62)
        ctx.arc(0, 0, 33, math.pi, 2 * math.pi)
        ctx.close_path()
        ctx.restore()
        relleno(C(p["zapatos"]))

    # ---- pelo trasero (largo, moño no)
    largo = p["peinado"] in ("largo", "raya")

    # ---- torso
    hw, ww = 76 * comp, 64 * comp
    ctx.new_path()
    ctx.move_to(-hw + 18, -384)
    ctx.line_to(hw - 18, -384)
    ctx.curve_to(hw + 2, -384, hw + 4, -370, hw, -350)
    ctx.line_to(ww + 4, -196)
    ctx.line_to(-ww - 4, -196)
    ctx.line_to(-hw, -350)
    ctx.curve_to(-hw - 4, -370, -hw - 2, -384, -hw + 18, -384)
    ctx.close_path()
    relleno(ropa)
    if p["falda"]:
        ctx.new_path()
        ctx.move_to(-ww - 4, -214)
        ctx.line_to(ww + 4, -214)
        ctx.line_to(ww + 40, -128)
        ctx.curve_to(ww + 20, -118, -ww - 20, -118, -ww - 40, -128)
        ctx.close_path()
        relleno(ropa)
    # franja de detalle (cinturón o dobladillo)
    ctx.new_path()
    _rrect(ctx, -ww - 4, -232, 2 * ww + 8, 18, 6)
    relleno(C(p["detalle"]), 2.6)
    # sombra lateral del torso
    ctx.new_path()
    ctx.move_to(hw - 6, -372)
    ctx.line_to(hw, -350)
    ctx.line_to(ww + 4, -234)
    ctx.line_to(ww - 14, -234)
    ctx.line_to(hw - 24, -350)
    ctx.close_path()
    ctx.set_source_rgba(0, 0, 0, 0.10)
    ctx.fill()

    if largo:
        ctx.new_path()
        _rrect(ctx, -104, -570, 208, 250, 70)
        relleno(pelo)
        # mechón delante del hombro
        for sx in (-1, 1):
            ctx.new_path()
            _rrect(ctx, sx * 84 - 20, -430, 40, 170, 20)
            relleno(pelo)

    # ---- cuello
    ctx.new_path()
    _rrect(ctx, -19, -412, 38, 38, 8)
    relleno(piel_s, 2.8)
    # cuello de la camiseta
    ctx.new_path()
    ctx.move_to(-30, -386)
    ctx.curve_to(-22, -354, 22, -354, 30, -386)
    ctx.line_to(26, -388)
    ctx.curve_to(16, -368, -16, -368, -26, -388)
    ctx.close_path()
    relleno(C(p["detalle"]), 2.4)

    # ---- brazos
    h = st.get("habla", 0.0)
    lado = st.get("lado", 1)
    pose = st.get("pose", "abajo")
    osc = st.get("osc", 0.0)

    def brazo(sx, pose_n, mezcla_g=0.0, osc_=0.0):
        co, ma = POSES[pose_n]
        co = (co[0] * sx, co[1])
        ma = (ma[0] * sx, ma[1])
        if mezcla_g > 0 and pose_n == "abajo":
            co2, ma2 = POSES["gesto"]
            co = (co[0] + (co2[0] * sx - co[0]) * mezcla_g, co[1] + (co2[1] - co[1]) * mezcla_g)
            ma = (ma[0] + (ma2[0] * sx - ma[0]) * mezcla_g, ma[1] + (ma2[1] - ma[1]) * mezcla_g + osc_ * 14 * mezcla_g)
        hombro = (sx * 72 * comp, -362)
        g = 30 * min(1.1, comp)
        ctx.new_path()
        ctx.move_to(*hombro)
        ctx.line_to(*co)
        ctx.line_to(*ma)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.set_source_rgb(*tinta)
        ctx.set_line_width(g + 6.4)
        ctx.stroke()
        larga = p["manga"] == "larga"
        ctx.new_path()
        ctx.move_to(*co)
        ctx.line_to(*ma)
        ctx.set_source_rgb(*(ropa if larga else piel))
        ctx.set_line_width(g * 0.86)
        ctx.stroke()
        ctx.new_path()
        ctx.move_to(*hombro)
        ctx.line_to(*co)
        ctx.set_source_rgb(*ropa)
        ctx.set_line_width(g)
        ctx.stroke()
        ctx.set_line_cap(cairo.LINE_CAP_BUTT)
        ctx.new_path()
        ctx.arc(ma[0], ma[1] + 4, g * 0.6, 0, 2 * math.pi)
        relleno(piel, 2.8)

    def brazos():
        for sx in (-1, 1):
            if pose == "cruzados":
                brazo(sx, "cruzados")
            elif pose in ("senalar", "cadera", "gesto") and sx == lado:
                brazo(sx, pose)
            elif pose == "manos_cara":
                brazo(sx, "manos_cara")
            else:
                brazo(sx, "abajo", h if sx == lado else 0.0, osc)

    if pose != "manos_cara":
        brazos()

    # ---- cabeza (gira un poco alrededor del cuello)
    CY = -485
    R = 86
    ctx.save()
    ctx.translate(0, -392)
    ctx.rotate(st.get("cabeza", 0.0))
    ctx.translate(0, 392)

    # moño o rizos detrás de la cabeza
    if p["peinado"] == "mono":
        ctx.new_path()
        ctx.arc(0, CY - R - 20, 36, 0, 2 * math.pi)
        relleno(pelo)
    if p["peinado"] == "rizado":
        for i in range(11):
            a = math.radians(188 + i * 16.4)
            ctx.new_path()
            ctx.arc(math.cos(a) * 92, CY + math.sin(a) * 92, 26, 0, 2 * math.pi)
            relleno(pelo, 2.8)

    # orejas
    for sx in (-1, 1):
        ctx.new_path()
        ctx.arc(sx * (R - 2), CY + 12, 17, 0, 2 * math.pi)
        relleno(piel_s, 2.8)

    # cara
    ctx.new_path()
    ctx.arc(0, CY, R, 0, 2 * math.pi)
    relleno(piel)

    # mejillas
    mej = ex["mej"]
    for sx in (-1, 1):
        ctx.new_path()
        ctx.arc(sx * 54, CY + 40, 16, 0, 2 * math.pi)
        ctx.set_source_rgba(0.95, 0.35, 0.38, 0.38 * mej)
        ctx.fill()

    # barba antes de boca y nariz
    if p["barba"]:
        ctx.new_path()
        ctx.move_to(-R + 6, CY + 34)
        ctx.arc_negative(0, CY, R + 1, math.radians(158), math.radians(22))
        ctx.curve_to(66, CY + 42, 40, CY + 52, 24, CY + 52)
        ctx.curve_to(10, CY + 40, -10, CY + 40, -24, CY + 50)
        ctx.curve_to(-40, CY + 52, -66, CY + 42, -R + 6, CY + 34)
        ctx.close_path()
        relleno(pelo, 2.8)

    # ojos
    mira = st.get("mira", 0.0)
    for sx in (-1, 1):
        ecx, ecy = sx * 36, CY + 3
        rx, ry = 22, 26 * ex["ojo"]
        ctx.save()
        ctx.new_path()
        ctx.save()
        ctx.translate(ecx, ecy)
        ctx.scale(rx, ry)
        ctx.arc(0, 0, 1, 0, 2 * math.pi)
        ctx.restore()
        ctx.set_source_rgb(*C((0.99, 0.99, 0.98)))
        ctx.fill_preserve()
        ctx.clip()
        # iris
        ir = 14.5 * ex["iris"]
        ix, iy = ecx + mira * 6.5, ecy + 3
        ctx.new_path()
        ctx.arc(ix, iy, ir, 0, 2 * math.pi)
        ctx.set_source_rgb(*C(oscuro(p["ojos"], 0.72)))
        ctx.fill()
        ctx.new_path()
        ctx.arc(ix, iy + 1.5, ir - 2.6, 0, 2 * math.pi)
        ctx.set_source_rgb(*C(p["ojos"]))
        ctx.fill()
        ctx.new_path()
        ctx.arc(ix, iy, 6.8 * ex["iris"], 0, 2 * math.pi)
        ctx.set_source_rgb(*tinta)
        ctx.fill()
        ctx.new_path()
        ctx.arc(ix - 4.5, iy - 5.5, 4.6, 0, 2 * math.pi)
        ctx.set_source_rgb(1, 1, 1)
        ctx.fill()
        ctx.new_path()
        ctx.arc(ix + 4.5, iy + 5, 2.1, 0, 2 * math.pi)
        ctx.fill()
        # párpados: triste/enfadado/parpadeo. Coordenadas relativas al ojo, u mira hacia el interior.
        inner = -sx
        def pt(u, v):
            return (ecx + inner * u, ecy + v)
        lid_en, lid_tr = ex["lid_en"], ex["lid_tr"]
        bl = st.get("parpadeo", 0.0)
        top_v = -ry - 6
        # línea del párpado: de exterior (u=-26) a interior (u=+26)
        v_ext = top_v + (ry * 2 + 12) * bl
        v_int = top_v + (ry * 2 + 12) * bl
        v_int += 22 * lid_en + (-4 * lid_tr)
        v_ext += 4 * lid_en + 18 * lid_tr
        if lid_tr > 0 or lid_en > 0:
            v_ext += 0
        if bl > 0 or lid_en > 0 or lid_tr > 0:
            ctx.new_path()
            ctx.move_to(*pt(-30, top_v - 12))
            ctx.line_to(*pt(30, top_v - 12))
            ctx.line_to(*pt(30, v_int))
            ctx.line_to(*pt(-30, v_ext))
            ctx.close_path()
            ctx.set_source_rgb(*piel)
            ctx.fill()
            ctx.new_path()
            ctx.move_to(*pt(-26, v_ext + 0.5))
            ctx.line_to(*pt(26, v_int + 0.5))
            ctx.set_source_rgb(*tinta)
            ctx.set_line_width(3.2)
            ctx.stroke()
        ctx.restore()
        ctx.new_path()
        ctx.save()
        ctx.translate(ecx, ecy)
        ctx.scale(rx, ry)
        ctx.arc(0, 0, 1, 0, 2 * math.pi)
        ctx.restore()
        ctx.set_source_rgb(*tinta)
        ctx.set_line_width(2.8)
        ctx.stroke()
        if p["pestanas"]:
            for k in range(3):
                a = math.radians(-100 - sx * 0 + (-30 + k * 22) * (1 if sx > 0 else -1) * -1)
                bx, by = ecx + sx * (rx * 0.72), ecy - ry * 0.6 + k * 5
                ctx.new_path()
                ctx.move_to(bx, by)
                ctx.line_to(bx + sx * (9 + k * 1.5), by - 8 + k * 3)
                ctx.set_line_width(3)
                ctx.stroke()
        # lágrimas
        if ex["lagrima"] > 0.05:
            t = st.get("t", 0.0)
            f = (t * 0.55 + (0.5 if sx > 0 else 0)) % 1.0
            ctx.new_path()
            ctx.arc(ecx + sx * 6, ecy + ry + 6 + f * 52, 5.5 * (1 - f * 0.4), 0, 2 * math.pi)
            ctx.set_source_rgba(0.55, 0.8, 0.98, 0.85 * ex["lagrima"] * (1 - f * 0.6))
            ctx.fill()

    # cejas
    for sx in (-1, 1):
        ci, cm, ce = ex["ci"], ex["cm"], ex["ce"]
        ctx.new_path()
        ctx.move_to(sx * 15, CY + ci)
        ctx.curve_to(sx * 28, CY + cm - 5, sx * 44, CY + cm - 5, sx * 58, CY + ce)
        ctx.set_source_rgb(*C(oscuro(p["pelo"], 0.8)))
        ctx.set_line_width(7.5)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.stroke()
        ctx.set_line_cap(cairo.LINE_CAP_BUTT)

    # nariz
    ctx.new_path()
    ctx.move_to(-5, CY + 36)
    ctx.curve_to(-6, CY + 45, 8, CY + 45, 7, CY + 37)
    ctx.set_source_rgb(*C(oscuro(p["piel"], 0.62)))
    ctx.set_line_width(3.4)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.stroke()
    ctx.set_line_cap(cairo.LINE_CAP_BUTT)

    # boca
    my = CY + 66
    a = max(0.0, min(1.0, st.get("boca", 0.0)))
    red = ex["redonda"]
    w = ex["w"] * (1 - 0.30 * a)
    w = w + (11 - w) * red
    k = ex["k"] * (1 - 0.5 * a)
    hh = a * 30 + red * 9
    yc = my
    ctx.new_path()
    ctx.move_to(-w, yc - k)
    ctx.curve_to(-w * 0.4, yc + k * 1.25, w * 0.4, yc + k * 1.25, w, yc - k)
    if hh > 2.5:
        ctx.curve_to(w * 0.9, yc - k + hh * 1.25, -w * 0.9, yc - k + hh * 1.25, -w, yc - k)
        ctx.close_path()
        ctx.save()
        ctx.set_source_rgb(*C((0.42, 0.12, 0.17)))
        ctx.fill_preserve()
        ctx.clip()
        if hh > 11 and red < 0.6:
            ctx.rectangle(-w, yc - k - 4 + k * 1.25 * 0.5, 2 * w, 8)
            ctx.set_source_rgb(*C((0.98, 0.97, 0.95)))
            ctx.fill()
        ctx.new_path()
        ctx.save()
        ctx.translate(0, yc - k + hh * 0.98)
        ctx.scale(w * 0.62, max(1, hh * 0.34))
        ctx.arc(0, 0, 1, 0, 2 * math.pi)
        ctx.restore()
        ctx.set_source_rgb(*C((0.90, 0.40, 0.45)))
        ctx.fill()
        ctx.restore()
        ctx.new_path()
        ctx.move_to(-w, yc - k)
        ctx.curve_to(-w * 0.4, yc + k * 1.25, w * 0.4, yc + k * 1.25, w, yc - k)
        ctx.curve_to(w * 0.9, yc - k + hh * 1.25, -w * 0.9, yc - k + hh * 1.25, -w, yc - k)
        ctx.close_path()
        ctx.set_source_rgb(*tinta)
        ctx.set_line_width(3.2)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.stroke()
    else:
        ctx.set_source_rgb(*tinta)
        ctx.set_line_width(4.0)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.stroke()
        ctx.set_line_cap(cairo.LINE_CAP_BUTT)

    # bigote
    if p["bigote"] and not p["barba"]:
        for sx in (-1, 1):
            ctx.new_path()
            ctx.move_to(0, CY + 52)
            ctx.curve_to(sx * 14, CY + 44, sx * 34, CY + 46, sx * 40, CY + 58)
            ctx.curve_to(sx * 30, CY + 56, sx * 14, CY + 60, 0, CY + 58)
            ctx.close_path()
            relleno(pelo, 2.4)

    # gafas
    if p["gafas"]:
        ctx.set_source_rgb(*tinta)
        ctx.set_line_width(4)
        for sx in (-1, 1):
            ctx.new_path()
            ctx.arc(sx * 36, CY + 3, 31, 0, 2 * math.pi)
            ctx.set_source_rgba(0.85, 0.93, 1.0, 0.18)
            ctx.fill_preserve()
            ctx.set_source_rgb(*tinta)
            ctx.stroke()
        ctx.new_path()
        ctx.move_to(-6, CY + 0)
        ctx.curve_to(-2, CY - 6, 2, CY - 6, 6, CY + 0)
        ctx.stroke()
        for sx in (-1, 1):
            ctx.new_path()
            ctx.move_to(sx * 67, CY - 2)
            ctx.line_to(sx * (R + 1), CY - 6)
            ctx.stroke()

    # pelo delantero
    est = p["peinado"]
    top = CY - 55
    ctx.new_path()
    if est == "calvo":
        for sx in (-1, 1):
            ctx.new_path()
            ctx.save()
            ctx.translate(sx * (R - 4), CY - 4)
            ctx.scale(11, 24)
            ctx.arc(0, 0, 1, 0, 2 * math.pi)
            ctx.restore()
            relleno(pelo, 2.8)
    else:
        a0 = math.radians(186)
        a1 = math.radians(354)
        ctx.arc(0, CY, R + 7, a0, a1)
        if est in ("flequillo", "largo"):
            ctx.line_to(86, CY - 2)
            ctx.line_to(82, CY - 28)
            ctx.curve_to(52, CY - 50, 10, CY - 34, -40, CY - 16)
            ctx.curve_to(-56, CY - 14, -72, CY - 24, -84, CY - 14)
            ctx.line_to(-R - 7, CY - 2)
        elif est == "raya":
            ctx.line_to(86, CY + 4)
            ctx.line_to(80, CY - 26)
            ctx.curve_to(56, CY - 40, 22, CY - 56, 0, CY - 60)
            ctx.curve_to(-22, CY - 56, -56, CY - 40, -80, CY - 26)
            ctx.line_to(-86, CY + 4)
        else:  # corto, mono, rizado
            ctx.line_to(84, CY - 6)
            ctx.line_to(78, CY - 32)
            ctx.curve_to(50, CY - 56, -50, CY - 56, -78, CY - 32)
            ctx.line_to(-84, CY - 6)
        ctx.close_path()
        relleno(pelo)
        # brillo del pelo
        ctx.new_path()
        ctx.arc(0, CY, R - 8, math.radians(215), math.radians(262))
        ctx.set_source_rgba(1, 1, 1, 0.20)
        ctx.set_line_width(7)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.stroke()
        ctx.set_line_cap(cairo.LINE_CAP_BUTT)
    ctx.restore()  # fin cabeza

    if pose == "manos_cara":
        brazos()

    ctx.restore()
