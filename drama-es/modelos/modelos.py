import sys, json, cairo
sys.path.insert(0, "/root/.claude/skills/drama-recortes/scripts")
import rc_personaje as Pn
V = {
 "diego": [
  dict(piel="tostada", pelo="#2b1d16", peinado="corto", ropa="#3d7ea6", pantalon="#2f3442", ojos="#5a3b22", barba=True),
  dict(piel="media", pelo="#1c1410", peinado="flequillo", ropa="#c8553d", manga="larga", pantalon="#33384d", ojos="#3b6a3a"),
  dict(piel="morena", pelo="#120c0a", peinado="rizado", ropa="#e0a930", pantalon="#2d3a4a", ojos="#4a2e1c", bigote=True),
  dict(piel="clara", pelo="#7a4a26", peinado="corto", bigote=True, ropa="#4f8a5b", manga="larga", pantalon="#3b3340", ojos="#3b7ea1", gafas=True),
  dict(piel="oscura", pelo="#0e0a08", peinado="calvo", ropa="#6c4fa0", pantalon="#26303f", ojos="#3a2416", barba=True, complexion=1.15),
 ],
 "carmen": [
  dict(piel="tostada", pelo="#2a1a14", peinado="mono", ropa="#c0392b", manga="larga", falda=True, ojos="#3a2416", pestanas=True, detalle="#e2b33c", complexion=1.15),
  dict(piel="morena", pelo="#5e534f", peinado="rizado", ropa="#1f7a6b", manga="larga", falda=True, ojos="#2e1c12", pestanas=True, gafas=True, complexion=1.1),
  dict(piel="media", pelo="#1a110d", peinado="largo", ropa="#8e2f6b", manga="larga", falda=True, ojos="#4a2e1c", pestanas=True, detalle="#e8c66a"),
  dict(piel="tostada", pelo="#6a5048", peinado="corto", ropa="#d9822b", manga="larga", pantalon="#3a2f3a", ojos="#3a2416", pestanas=True, gafas=True, complexion=1.2),
  dict(piel="morena", pelo="#0f0a08", peinado="mono", ropa="#2c4f8c", manga="larga", falda=True, ojos="#2e1c12", pestanas=True, detalle="#c9433a", altura=0.95, complexion=1.1),
 ]}
for nome, lst in V.items():
    W, H = 1900, 760
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); c = cairo.Context(s)
    c.set_source_rgb(0.93, 0.72, 0.55); c.paint()
    c.set_source_rgb(0.62, 0.42, 0.28); c.rectangle(0, 640, W, 120); c.fill()
    for i, f in enumerate(lst):
        x = 190 + i * 380
        st = dict(expr=Pn.EXPRESIONES["neutra"], boca=0, parpadeo=0, resp=0, mira=0, habla=0, cabeza=0, lado=1)
        Pn.dibujar(c, Pn.normalizar(f), x, 650, 1.0, st)
        c.set_source_rgb(0.1, 0.08, 0.1); c.select_font_face("Sans", 0, 1); c.set_font_size(54)
        c.move_to(x - 16, 735); c.show_text(str(i + 1))
    pass
    s.write_to_png(f"/home/user/canal-alemao/drama-es/modelos/{nome}_modelos.png")
json.dump(V, open("/home/user/canal-alemao/drama-es/modelos/modelos.json", "w"), indent=1)
