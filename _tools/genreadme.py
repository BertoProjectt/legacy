#!/usr/bin/env python3
"""Dibuja en SVG las piezas visuales de los README de GitHub (assets/readme/*-es.svg y *-en.svg): el esquema del puente, las
tres formas de abrir una app, los cinco pasos, cuántas apps hay para cada macOS (_data/apps.yml) y las próximas fechas
(_data/linea.yml). Las apps de ejemplo salen de _data/top.yml. Son las mismas piezas de la web (_includes/piezas). Ejecutar tras cambiar esos datos:

    python3 _tools/genreadme.py
"""
import datetime
import pathlib
import re

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/readme"
ICONS = dict(re.findall(r"\.ph-([\w-]+) \{.*?d='([^']+)'", (ROOT / "_includes/css/icons.css").read_text(encoding="utf-8")))
# Iconos que ya solo salen en estos dibujos (Phosphor Light, MIT)
ICONS.update({
    "engine": "M240,106H226.49L190.58,70.1a13.9,13.9,0,0,0-9.89-4.1H138V38h26a6,6,0,0,0,0-12H100a6,6,0,0,0,0,12h26V66H64A14,14,0,0,0,50,80v54H22V108a6,6,0,0,0-12,0v64a6,6,0,0,0,12,0V146H50v22.69a13.9,13.9,0,0,0,4.1,9.89L93.42,217.9a13.9,13.9,0,0,0,9.89,4.1h77.38a13.9,13.9,0,0,0,9.89-4.1L226.49,182H240a14,14,0,0,0,14-14V120A14,14,0,0,0,240,106Zm2,62a2,2,0,0,1-2,2H224a6,6,0,0,0-4.24,1.76L182.1,209.42a2,2,0,0,1-1.41.58H103.31a2,2,0,0,1-1.41-.58L62.58,170.1a2,2,0,0,1-.58-1.41V80a2,2,0,0,1,2-2H180.69a2,2,0,0,1,1.41.58l37.66,37.66A6,6,0,0,0,224,118h16a2,2,0,0,1,2,2Z",
    "list-magnifying-glass": "M34,64a6,6,0,0,1,6-6H216a6,6,0,0,1,0,12H40A6,6,0,0,1,34,64Zm6,70h72a6,6,0,0,0,0-12H40a6,6,0,0,0,0,12Zm88,52H40a6,6,0,0,0,0,12h88a6,6,0,0,0,0-12Zm108.24,10.24a6,6,0,0,1-8.48,0l-21.49-21.48a38.06,38.06,0,1,1,8.49-8.49l21.48,21.49A6,6,0,0,1,236.24,196.24ZM184,170a26,26,0,1,0-26-26A26,26,0,0,0,184,170Z",
    "lock-simple": "M208,82H174V56a46,46,0,0,0-92,0V82H48A14,14,0,0,0,34,96V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V96A14,14,0,0,0,208,82ZM94,56a34,34,0,0,1,68,0V82H94ZM210,208a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V96a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2Z",
    "prohibit": "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm90,102a89.6,89.6,0,0,1-22.29,59.22L68.78,60.29A89.95,89.95,0,0,1,218,128ZM38,128A89.6,89.6,0,0,1,60.29,68.78L187.22,195.71A89.95,89.95,0,0,1,38,128Z",
    "puzzle-piece": "M219.21,160.24a6,6,0,0,0-5.78-.35,22,22,0,1,1-11.05-41.83,22.15,22.15,0,0,1,11.05,2.06A6,6,0,0,0,222,114.7V72a14,14,0,0,0-14-14H169.48a35,35,0,0,0,.52-6,34.1,34.1,0,0,0-10.73-24.78,33.64,33.64,0,0,0-25.45-9.15A34,34,0,0,0,102.54,58H64A14,14,0,0,0,50,72v34.53a34,34,0,0,0-30.79,10.2,34,34,0,0,0,22.31,57.18,34.34,34.34,0,0,0,8.48-.44V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V165.31A6,6,0,0,0,219.21,160.24ZM210,208a2,2,0,0,1-2,2H64a2,2,0,0,1-2-2V165.31a6,6,0,0,0-6-6,5.92,5.92,0,0,0-2.57.58,22,22,0,0,1-31.38-18.46,22,22,0,0,1,31.38-21.31A6,6,0,0,0,62,114.7V72a2,2,0,0,1,2-2h46.69a6,6,0,0,0,5.42-8.57,22.25,22.25,0,0,1-2-11,22,22,0,1,1,41.83,11A6,6,0,0,0,161.3,70H208a2,2,0,0,1,2,2v34.54a34,34,0,0,0-39.93,31.28,33.71,33.71,0,0,0,9.14,25.45A34.15,34.15,0,0,0,210,173.48Z",
    "seal-check": "M224.42,104.2c-3.9-4.07-7.93-8.27-9.55-12.18-1.5-3.63-1.58-9-1.67-14.68-.14-9.38-.3-20-7.42-27.12S188,42.94,178.66,42.8c-5.68-.09-11-.17-14.68-1.67-3.91-1.62-8.11-5.65-12.18-9.55C145.16,25.22,137.64,18,128,18s-17.16,7.22-23.8,13.58c-4.07,3.9-8.27,7.93-12.18,9.55-3.63,1.5-9,1.58-14.68,1.67-9.38.14-20,.3-27.12,7.42S42.94,68,42.8,77.34c-.09,5.68-.17,11-1.67,14.68-1.62,3.91-5.65,8.11-9.55,12.18C25.22,110.84,18,118.36,18,128s7.22,17.16,13.58,23.8c3.9,4.07,7.93,8.27,9.55,12.18,1.5,3.63,1.58,9,1.67,14.68.14,9.38.3,20,7.42,27.12S68,213.06,77.34,213.2c5.68.09,11,.17,14.68,1.67,3.91,1.62,8.11,5.65,12.18,9.55C110.84,230.78,118.36,238,128,238s17.16-7.22,23.8-13.58c4.07-3.9,8.27-7.93,12.18-9.55,3.63-1.5,9-1.58,14.68-1.67,9.38-.14,20-.3,27.12-7.42s7.28-17.74,7.42-27.12c.09-5.68.17-11,1.67-14.68,1.62-3.91,5.65-8.11,9.55-12.18C230.78,145.16,238,137.64,238,128S230.78,110.84,224.42,104.2Zm-8.66,39.3c-4.67,4.86-9.5,9.9-12,15.9-2.38,5.74-2.48,12.52-2.58,19.08-.11,7.44-.23,15.14-3.9,18.82s-11.38,3.79-18.82,3.9c-6.56.1-13.34.2-19.08,2.58-6,2.48-11,7.31-15.91,12-5.25,5-10.68,10.24-15.49,10.24s-10.24-5.21-15.5-10.24c-4.86-4.67-9.9-9.5-15.9-12-5.74-2.38-12.52-2.48-19.08-2.58-7.44-.11-15.14-.23-18.82-3.9s-3.79-11.38-3.9-18.82c-.1-6.56-.2-13.34-2.58-19.08-2.48-6-7.31-11-12-15.91C35.21,138.24,30,132.81,30,128s5.21-10.24,10.24-15.5c4.67-4.86,9.5-9.9,12-15.9,2.38-5.74,2.48-12.52,2.58-19.08.11-7.44.23-15.14,3.9-18.82s11.38-3.79,18.82-3.9c6.56-.1,13.34-.2,19.08-2.58,6-2.48,11-7.31,15.91-12C117.76,35.21,123.19,30,128,30s10.24,5.21,15.5,10.24c4.86,4.67,9.9,9.5,15.9,12,5.74,2.38,12.52,2.48,19.08,2.58,7.44.11,15.14.23,18.82,3.9s3.79,11.38,3.9,18.82c.1,6.56.2,13.34,2.58,19.08,2.48,6,7.31,11,12,15.91,5,5.25,10.24,10.68,10.24,15.49S220.79,138.24,215.76,143.5ZM172.24,99.76a6,6,0,0,1,0,8.48l-56,56a6,6,0,0,1-8.48,0l-24-24a6,6,0,0,1,8.48-8.48L112,151.51l51.76-51.75A6,6,0,0,1,172.24,99.76Z",
    "shield-check": "M208,42H48A14,14,0,0,0,34,56v56c0,51.94,25.12,83.4,46.2,100.64,22.73,18.6,45.27,24.89,46.22,25.15a6,6,0,0,0,3.16,0c.95-.26,23.49-6.55,46.22-25.15C196.88,195.4,222,163.94,222,112V56A14,14,0,0,0,208,42Zm2,70c0,37.76-13.94,68.39-41.44,91.06A131.17,131.17,0,0,1,128,225.72a130.94,130.94,0,0,1-40.56-22.66C59.94,180.39,46,149.76,46,112V56a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2ZM172.24,99.76a6,6,0,0,1,0,8.48l-56,56a6,6,0,0,1-8.48,0l-24-24a6,6,0,0,1,8.48-8.48L112,151.51l51.76-51.75A6,6,0,0,1,172.24,99.76Z",
})
W = 1120
SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Helvetica,Arial,sans-serif"
INK, MUTED, LINE, DARK, GREEN, OK, BAD, BLUE = "#1d1d1f", "#6e6e73", "#d2d2d7", "#1d1d1f", "#2ea36a", "#1f7a3d", "#b3261e", "#0a66c2"
MES = {"es": "ene feb mar abr may jun jul ago sep oct nov dic".split(), "en": "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def txt(x, y, s, size=16, fill=INK, w=400, anchor="start", extra=""):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-weight="{w}" text-anchor="{anchor}"{extra}>{esc(s)}</text>'


def wrap(s, n):
    out = [""]
    for p in s.split():
        if out[-1] and len(out[-1]) + 1 + len(p) > n:
            out.append(p)
        else:
            out[-1] = (out[-1] + " " + p).strip()
    return out


def lines(x, y, s, n, size=16, step=None, **k):
    ls = wrap(s, n)
    step = step or round(size * 1.35)
    return "".join(txt(x, y + i * step, t, size, **k) for i, t in enumerate(ls)), y + len(ls) * step


def box(x, y, w, h, r=22, fill="#fff", stroke=LINE, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"{extra}/>'


def icon(name, x, y, s, fill=INK):
    return f'<path transform="translate({x} {y}) scale({s / 256})" fill="{fill}" d="{ICONS[name]}"/>'


def circle(name, cx, cy, r=34, fill="#f5f5f7"):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{LINE}" stroke-width="1.5"/>' + icon(name, cx - 16, cy - 16, 32)


def logo(name, x, y, s, n):
    """El SVG del logo, dentro del dibujo y con sus id renombrados para que no choquen."""
    t = (ROOT / f"assets/models/logos/{name}.svg").read_text(encoding="utf-8")
    t = re.sub(r"<\?xml.*?\?>|<!--.*?-->|<!DOCTYPE.*?>", "", t, flags=re.S).strip()
    for i in set(re.findall(r'\bid="([^"]+)"', t)):
        t = t.replace(f'id="{i}"', f'id="{n}-{i}"').replace(f"url(#{i})", f"url(#{n}-{i})").replace(f'href="#{i}"', f'href="#{n}-{i}"')
    head, rest = t.split(">", 1)
    head = re.sub(r'\s(width|height|x|y)="[^"]*"', "", head)
    return head + f' x="{x}" y="{y}" width="{s}" height="{s}">' + rest


def arrow(x1, x2, y, label, color, tcolor=None, w=400):
    return (f'<path d="M{x1} {y}H{x2 - 9}" stroke="{color}" stroke-width="2"/><path d="M{x2 - 10} {y - 6}L{x2} {y}L{x2 - 10} {y + 6}Z" fill="{color}"/>'
            + txt((x1 + x2) / 2, y - 26, label, 14, tcolor or MUTED, w, "middle"))


def svg(name, lang, h, title, body):
    (OUT / f"{name}-{lang}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" font-family="{SANS}">'
        f'<title>{esc(title)}</title><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1d1f"/><stop offset="1" stop-color="#3a3a3c"/></linearGradient></defs>'
        f'<rect width="{W}" height="{h}" rx="24" fill="#f5f5f7"/>{body}</svg>\n', encoding="utf-8")
    print("escrito", f"assets/readme/{name}-{lang}.svg")


def puente(lang):
    """Las tres cajas miden lo mismo. Pasan una a una las 4 apps de _data/top.yml, 5 s cada una; sin animación se ve la primera."""
    t = (lambda es, en: es if lang == "es" else en)
    top = yaml.safe_load((ROOT / "_data/top.yml").read_text(encoding="utf-8"))
    A, B, C, Y, BW, BH = 60, 371, 682, 124, 204, 214
    b = box(34, 28, 20, 20, 6, stroke="#b9b9bf") + txt(63, 44, t("Lo que ya existe", "What already exists"), 15, MUTED)
    b += box(230, 28, 20, 20, 6, DARK, DARK) + f'<rect x="234" y="41" width="12" height="3" fill="{GREEN}"/>' + txt(259, 44, t("Lo que añade /legacy_", "What /legacy_ adds"), 15, MUTED)
    b += '<rect x="34" y="66" width="878" height="300" rx="28" fill="none" stroke="#a1a1a6" stroke-width="2" stroke-dasharray="7 6"/>'
    b += txt(60, 104, t("Tu Mac antiguo", "Your old Mac"), 20, w=700)
    b += box(A, Y, BW, BH) + box(B, Y, BW, BH, fill="url(#g)", stroke=DARK) + box(C, Y, BW, BH)
    b += arrow(A + BW + 8, B - 8, 231, t("no abre", "won't open"), "#8e8e93") + arrow(B + BW + 8, C - 8, 231, t("ya abre", "now it opens"), GREEN, OK, 600)
    # la marca, dibujada: la barra y el guion bajo verde no dependen de la letra
    b += txt(B + 24, 176, "/legacy", 32, "#f5f5f7", 700, extra=' textLength="116" lengthAdjust="spacingAndGlyphs"') + f'<rect x="{B + 144}" y="172" width="17" height="5" rx="1.5" fill="{GREEN}"/>'
    b += txt(B + 24, 203, t("hace de puente", "bridges the gap"), 15, "#c7c7cc")
    for i, s in enumerate([t("mira qué pide", "checks what it needs"), "", t("fija la versión", "locks the version")]):
        y = 242 + i * 32
        b += f'<path class="t{i}" d="M{B + 24} {y - 5}l4 4.5l8 -10" fill="none" stroke="#7be0ab" stroke-width="2.2"/>' + (txt(B + 44, y, s, 15, "#f5f5f7") if s else "")
    b += f'<rect x="{C + 58}" y="162" width="88" height="58" rx="7" fill="#131314" stroke="#3a3a3c" stroke-width="2"/><path d="M{C + 45} 223H{C + 159}C{C + 159} 228 {C + 156} 230 {C + 152} 230H{C + 52}C{C + 48} 230 {C + 45} 228 {C + 45} 223Z" fill="#b9b9bf"/>'
    b += txt(C + 102, 272, "macOS Catalina", 19, w=700, anchor="middle")
    for i, a in enumerate(top):
        b += f'<g class="ap" style="animation-delay:{i * 5}s"{"" if i == 0 else " opacity=\"0\""}>' + box(A + 16 + i * 44, 172, 42, 42, 12, "#f5f5f7", "#a1a1a6")
        b += txt(A + 102, 254, f"{a['nombre']} {a['hoy']}", 19, w=700, anchor="middle") + txt(A + 102, 278, t("pide", "needs") + f" macOS {a['pide']}", 15, MUTED, anchor="middle")
        b += txt(B + 44, 274, a[lang], 15, "#f5f5f7") + '<g class="ab">' + logo(a["logo"], C + 88, 177, 28, f"l{i}") + "</g>"
        b += txt(C + 102, 296, t("abre la", "opens") + f" {a['abre']}", 15, MUTED, anchor="middle")
        for c, x in (("v1", A + BW + 8), ("v2", B + BW + 8)):
            b += f'<g class="{c}" opacity="0"><rect x="{x}" y="213" width="36" height="36" rx="11" fill="#fff" stroke="{LINE}" stroke-width="1.5"/>' + logo(a["logo"], x + 6, 219, 24, f"{c}{i}") + "</g>"
        b += "</g>"
    b += "".join(logo(a["logo"], A + 24 + i * 44, 180, 26, f"s{i}") for i, a in enumerate(top))
    b += """<style>@media (prefers-reduced-motion:no-preference){.ap{animation:ap 20s linear infinite}.v1,.v2,.t0,.t1,.t2,.ab{animation:v 5s cubic-bezier(.45,0,.3,1) infinite}.v2{animation-name:w}
.t0{animation-name:t0}.t1{animation-name:t1}.t2{animation-name:t2}.ab{animation-name:ab}}
@keyframes ap{0%,24.9%{opacity:1}25%,99.9%{opacity:0}100%{opacity:1}}
@keyframes v{0%,4%{opacity:0;transform:none}8%,15%{opacity:1}19%,100%{opacity:0;transform:translateX(56px)}}
@keyframes w{0%,38%{opacity:0;transform:none}42%,49%{opacity:1}53%,100%{opacity:0;transform:translateX(56px)}}
@keyframes t0{0%,19%{opacity:0}22%,97%{opacity:1}100%{opacity:0}}@keyframes t1{0%,26%{opacity:0}29%,97%{opacity:1}100%{opacity:0}}
@keyframes t2{0%,33%{opacity:0}36%,97%{opacity:1}100%{opacity:0}}@keyframes ab{0%,52%{opacity:0}57%,97%{opacity:1}100%{opacity:0}}</style>"""
    b += f'<path d="M912 214H966" stroke="{BAD}" stroke-width="2" stroke-dasharray="6 5"/>' + icon("prohibit", 981, 191, 46, BAD)
    b += txt(1004, 262, t("Actualizar macOS", "Upgrading macOS"), 15, w=700, anchor="middle") + txt(1004, 283, t("no hace falta", "not needed"), 15, BAD, anchor="middle")
    svg("puente", lang, 396, t("La app de hoy, el puente de /legacy_ y tu macOS sin tocar", "Today's app, the /legacy_ bridge and your untouched macOS"), b)


def formas(lang):
    es = lang == "es"
    q, e, n = ("Qué es", "Ejemplo", "Nunca") if es else ("What", "Example", "Never")
    C = [("clock-counter-clockwise", "La última que abre" if es else "The last one that opens", [(q, "la versión más nueva que aún va en tu macOS" if es else "the newest version that still runs on your macOS"), (e, ["spotify:Spotify"])]),
         ("puzzle-piece", "La de hoy, con puente" if es else "Today's, with a bridge", [(q, "la versión actual más las piezas que le faltan" if es else "the current version plus the parts it misses"), (e, ["chrome:Chrome", "claude-code:Claude Code"])]),
         ("engine", "La de hoy, con otro motor" if es else "Today's, on another engine", [(q, "la misma app sobre un Electron que sí arranca" if es else "the same app on an Electron that does start"), (e, ["claude:Claude Desktop"])]),
         ("shield-check", "Lo que nunca hacemos" if es else "What we never do", [(n, "actualizar tu macOS" if es else "upgrade your macOS"), (n, "apagar una protección del Mac" if es else "turn off a Mac protection")])]
    b = ""
    for i, (ic, h, rows) in enumerate(C):
        x, y = 24 + (i % 2) * 544, 24 + (i // 2) * 172
        b += box(x, y, 528, 156) + circle(ic, x + 62, y + 78) + txt(x + 124, y + 44, h, 19, w=700)
        yy = y + 74
        for k, v in rows:
            b += txt(x + 124, yy, k, 15.5, BAD if k == n else OK, 600)
            if isinstance(v, list):
                cx = x + 194
                for p in v:
                    lg, name = p.split(":")
                    w = {"Chrome": 91, "Claude Code": 122, "Spotify": 88}.get(name, 142)
                    b += box(cx, yy - 19, w, 28, 14, "#f5f5f7") + logo(lg, cx + 8, yy - 14, 18, f"c{lg}") + txt(cx + 31, yy - .5, name, 13, w=500)
                    cx += w + 6
                continue
            s, yy = lines(x + 204, yy, v, 36, 15.5, fill="#4d4d4f")
            b += s
            yy += 8
    svg("formas", lang, 376, "Tres formas de abrir una app, y lo que nunca hacemos" if es else "Three ways to get an app running, and what we never do", b)


def pasos(lang):
    es = lang == "es"
    P = [("list-magnifying-glass", "Mira qué pide", "Check what it needs", "Qué macOS y qué piezas necesita la app.", "Which macOS and which parts the app asks for."),
         ("clock-counter-clockwise", "Busca la última", "Find the last one", "En la web del fabricante, GitHub o el Internet Archive.", "On the vendor's site, GitHub or the Internet Archive."),
         ("seal-check", "Verifica la firma", "Verify it", "Que la app es de quien dice ser, antes de abrirla.", "That the app comes from who it says, before it runs."),
         ("lock-simple", "Fija la versión", "Block updates", "Si no, la app se cambia sola por una que no abre.", "Otherwise it swaps itself for one that won't open."),
         ("puzzle-piece", "Puentea", "Bridge it", "Pone las piezas que faltan o le cambia el motor.", "Adds the missing parts, or gives it another engine.")]
    b = ""
    for i, p in enumerate(P):
        x = 40 + i * 212
        b += circle(p[0], x + 34, 68, fill="#fff") + f'<circle cx="{x + 61}" cy="93" r="15" fill="#f5f5f7"/><circle cx="{x + 61}" cy="93" r="12.5" fill="{INK}"/>' + txt(x + 61, 97.5, str(i + 1), 13, "#f5f5f7", 700, "middle")
        if i < 4:
            b += f'<path d="M{x + 92} 68H{x + 190}" stroke="#b9b9bf" stroke-width="2"/><path d="M{x + 189} 62L{x + 199} 68L{x + 189} 74Z" fill="#b9b9bf"/>'
        b += txt(x, 142, p[1 if es else 2], 18, w=700) + lines(x, 168, p[3 if es else 4], 21, 15, 21, fill=MUTED)[0]
    svg("pasos", lang, 244, "Los cinco pasos que sigue el agente" if es else "The five steps the agent follows", b)


def macos(lang):
    es = lang == "es"
    d = yaml.safe_load((ROOT / "_data/apps.yml").read_text(encoding="utf-8"))
    n = len(d["apps"])
    b = txt(34, 46, f"Apps con versión para tu macOS, de {n}" if es else f"Apps with a version for your macOS, out of {n}", 20, w=700)
    b += f'<rect x="{W - 34 - 336}" y="32" width="16" height="16" rx="4" fill="{GREEN}"/>' + txt(W - 348, 45, "Probada en un Mac real" if es else "Tested on a real Mac", 14.5, MUTED)
    b += f'<rect x="{W - 34 - 146}" y="32" width="16" height="16" rx="4" fill="{INK}"/>' + txt(W - 158, 45, "Según fabricante" if es else "Per the vendor", 14.5, MUTED)
    full = 810
    for i, s in enumerate(d["systems"]):
        y = 78 + i * 42
        c = [a["v"][s["id"]]["s"] for a in d["apps"]]
        ok, doc = c.count("ok") / n * full, c.count("doc") / n * full
        b += txt(34, y + 19, s["short"], 14, MUTED) + txt(84, y + 19, s[lang].split(s["short"])[-1].strip(), 17, w=600)
        b += f'<rect x="220" y="{y}" width="{full}" height="26" rx="8" fill="#e4e4e9"/>'
        parts = [(ok, GREEN), (doc, INK)]
        x = 220
        for w, col in parts:
            if w:
                b += f'<rect x="{x:.1f}" y="{y}" width="{w - 2:.1f}" height="26" rx="8" fill="{col}"/>'
                x += w
        b += txt(W - 34, y + 20, str(c.count("ok") + c.count("doc")), 19, w=700, anchor="end")
    svg("macos", lang, 78 + len(d["systems"]) * 42 + 14, "Cuántas apps tienen versión para cada macOS antiguo" if es else "How many apps have a version for each old macOS", b)


def fechas(lang):
    es, hoy = lang == "es", datetime.date.today().isoformat()
    f = [x for x in yaml.safe_load((ROOT / "_data/linea.yml").read_text(encoding="utf-8")) if str(x["f"]) >= hoy[:len(str(x["f"]))]][:4]
    b = f'<rect x="34" y="66" width="{W - 68}" height="3" fill="{GREEN}"/>'
    for i, x in enumerate(f):
        p, X = str(x["f"]).split("-"), 34 + i * 267
        b += txt(X, 48, (str(int(p[2])) + " " if len(p) > 2 else "") + MES[lang][int(p[1]) - 1] + " " + p[0], 16, INK, 600)
        b += f'<rect x="{X}" y="63.5" width="28" height="8" rx="2" fill="{GREEN}"/>'
        b += box(X, 90, 251, 172) + f'<rect x="{X + 18}" y="108" width="44" height="44" rx="10" fill="#3a3a3d"/>' + logo(x["logo"], X + 27, 117, 26, f"f{i}")
        s, y = lines(X + 18, 180, x[lang], 25, 16, 21, fill=INK, w=600)
        b += s + lines(X + 18, y + 2, x[lang + "_s"], 30, 13.5, 18, fill=MUTED)[0]
    svg("fechas", lang, 286, "Próximas fechas en las que una app deja un sistema antiguo" if es else "Next dates when an app drops an old system", b)


if __name__ == "__main__":
    for l in ("es", "en"):
        for dibuja in (puente, formas, pasos, macos, fechas):
            dibuja(l)
