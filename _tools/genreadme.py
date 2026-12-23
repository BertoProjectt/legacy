#!/usr/bin/env python3
"""Dibuja en SVG las piezas visuales de los README de GitHub (assets/readme/*-es.svg y *-en.svg): el esquema del puente, las
tres formas de abrir una app, los cinco pasos, cuántas apps hay para cada macOS (_data/apps.yml) y las próximas fechas
(_data/linea.yml). Son las mismas piezas de la web (_includes/piezas). Ejecutar tras cambiar esos datos:

    python3 _tools/genreadme.py
"""
import datetime
import pathlib
import re

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/readme"
ICONS = dict(re.findall(r"\.ph-([\w-]+) \{.*?d='([^']+)'", (ROOT / "assets/icons.css").read_text(encoding="utf-8")))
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
            + txt((x1 + x2) / 2, y - 12, label, 14, tcolor or MUTED, w, "middle"))


def svg(name, lang, h, title, body):
    (OUT / f"{name}-{lang}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" font-family="{SANS}">'
        f'<title>{esc(title)}</title><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1d1f"/><stop offset="1" stop-color="#3a3a3c"/></linearGradient></defs>'
        f'<rect width="{W}" height="{h}" rx="24" fill="#f5f5f7"/>{body}</svg>\n', encoding="utf-8")
    print("escrito", f"assets/readme/{name}-{lang}.svg")


def puente(lang):
    t = (lambda es, en: es if lang == "es" else en)
    b = box(34, 28, 20, 20, 6, stroke="#b9b9bf") + txt(63, 44, t("Lo que ya existe", "What already exists"), 15, MUTED)
    b += box(230, 28, 20, 20, 6, DARK, DARK) + f'<rect x="234" y="41" width="12" height="3" fill="{GREEN}"/>' + txt(259, 44, t("Lo que añade /legacy_", "What /legacy_ adds"), 15, MUTED)
    b += f'<rect x="34" y="66" width="872" height="330" rx="28" fill="none" stroke="#a1a1a6" stroke-width="2" stroke-dasharray="7 6"/>'
    b += txt(60, 104, t("Tu Mac antiguo", "Your old Mac"), 20, w=700)
    b += box(60, 172, 206, 140)
    b += "".join(logo(n, 82 + i * 39, 194, 28, n) for i, n in enumerate(["chrome", "vscode", "discord", "claude"]))
    b += txt(82, 256, t("La app de hoy", "Today's app"), 19, w=700) + txt(82, 280, t("pide macOS 12 o 13", "needs macOS 12 or 13"), 15, MUTED)
    b += arrow(274, 382, 242, t("le faltan piezas", "parts missing"), "#8e8e93")
    b += box(390, 122, 264, 240, fill="url(#g)", stroke=DARK)
    # la marca, dibujada: la barra y el guion bajo verde no dependen de la letra
    b += txt(416, 178, "/legacy", 32, "#f5f5f7", 700, extra=' textLength="116" lengthAdjust="spacingAndGlyphs"') + f'<rect x="536" y="174" width="17" height="5" rx="1.5" fill="{GREEN}"/>'
    b += txt(416, 206, t("hace de puente", "bridges the gap"), 15, "#c7c7cc")
    for i, s in enumerate([t("comprueba la firma", "checks the signature"), t("pone lo que falta", "adds the missing parts"), t("bloquea actualizaciones", "blocks auto-updates")]):
        b += f'<rect x="416" y="{248 + i * 34}" width="10" height="3" rx="1" fill="{GREEN}"/>' + txt(437, 254 + i * 34, s, 16, "#f5f5f7")
    b += arrow(662, 766, 242, t("ya abre", "now it opens"), GREEN, OK, 600)
    b += box(774, 172, 112, 140) + icon("laptop", 810, 190, 40)
    b += txt(830, 258, "Catalina", 19, w=700, anchor="middle") + txt(830, 282, t("sin tocar", "untouched"), 15, MUTED, anchor="middle")
    b += f'<path d="M906 214H962" stroke="{BAD}" stroke-width="2" stroke-dasharray="6 5"/>' + icon("prohibit", 978, 191, 46, BAD)
    b += txt(1001, 262, t("Actualizar macOS", "Upgrading macOS"), 15, w=700, anchor="middle") + txt(1001, 283, t("no hace falta", "not needed"), 15, BAD, anchor="middle")
    svg("puente", lang, 424, t("La app de hoy, el puente de /legacy_ y tu macOS sin tocar", "Today's app, the /legacy_ bridge and your untouched macOS"), b)


def formas(lang):
    es = lang == "es"
    q, e, n = ("Qué es", "Ejemplo", "Nunca") if es else ("What", "Example", "Never")
    C = [("clock-counter-clockwise", "La última que abre" if es else "The last one that opens", [(q, "la versión más nueva que aún va en tu macOS" if es else "the newest version that still runs on your macOS"), (e, "Spotify")]),
         ("puzzle-piece", "La de hoy, con puente" if es else "Today's, with a bridge", [(q, "la versión actual más las piezas que le faltan" if es else "the current version plus the parts it misses"), (e, "Chrome, VS Code, Claude Code")]),
         ("engine", "La de hoy, con otro motor" if es else "Today's, on another engine", [(q, "la misma app sobre un Electron que sí arranca" if es else "the same app on an Electron that does start"), (e, "Claude Desktop")]),
         ("shield-check", "Lo que nunca hacemos" if es else "What we never do", [(n, "actualizar tu macOS" if es else "upgrade your macOS"), (n, "apagar una protección del Mac" if es else "turn off a Mac protection")])]
    b = ""
    for i, (ic, h, rows) in enumerate(C):
        x, y = 24 + (i % 2) * 544, 24 + (i // 2) * 172
        b += box(x, y, 528, 156) + circle(ic, x + 62, y + 78) + txt(x + 124, y + 44, h, 19, w=700)
        yy = y + 74
        for k, v in rows:
            b += txt(x + 124, yy, k, 15.5, BAD if k == n else OK, 600)
            s, yy = lines(x + 204, yy, v, 36, 15.5, fill="#4d4d4f")
            b += s
            yy += 5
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
    svg("macos", lang, 78 + 7 * 42 + 14, "Cuántas apps tienen versión para cada macOS antiguo" if es else "How many apps have a version for each old macOS", b)


def fechas(lang):
    es, hoy = lang == "es", datetime.date.today().isoformat()
    f = [x for x in yaml.safe_load((ROOT / "_data/linea.yml").read_text(encoding="utf-8")) if str(x["f"]) >= hoy[:len(str(x["f"]))]][:4]
    b = f'<rect x="34" y="66" width="{W - 68}" height="3" fill="{GREEN}"/>'
    for i, x in enumerate(f):
        p, X = str(x["f"]).split("-"), 34 + i * 267
        b += txt(X, 48, (str(int(p[2])) + " " if len(p) > 2 else "") + MES[lang][int(p[1]) - 1] + " " + p[0], 16, INK, 600)
        b += f'<rect x="{X}" y="63.5" width="28" height="8" rx="2" fill="{GREEN}"/>'
        b += box(X, 90, 251, 172, fill="url(#g)", stroke=DARK) + f'<rect x="{X + 18}" y="108" width="44" height="44" rx="10" fill="#4a4a4d"/>' + logo(x["logo"], X + 27, 117, 26, f"f{i}")
        s, y = lines(X + 18, 180, x[lang], 25, 16, 21, fill="#f5f5f7", w=600)
        b += s + lines(X + 18, y + 2, x[lang + "_s"], 30, 13.5, 18, fill="#a1a1a6")[0]
    svg("fechas", lang, 286, "Próximas fechas en las que una app deja un sistema antiguo" if es else "Next dates when an app drops an old system", b)


if __name__ == "__main__":
    for l in ("es", "en"):
        for dibuja in (puente, formas, pasos, macos, fechas):
            dibuja(l)
