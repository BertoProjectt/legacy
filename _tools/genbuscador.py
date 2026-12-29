#!/usr/bin/env python3
"""Escribe mac-antiguo/que-funciona/README.md y README.en.md a partir de _data/apps.yml.

Las tablas quedan en el Markdown (se leen en GitHub, en Google y en las IA sin JavaScript);
assets/buscador.js añade encima el selector de macOS. Ejecutar tras editar _data/apps.yml:

    python3 _tools/genbuscador.py
"""
import pathlib
import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = yaml.safe_load((ROOT / "_data/apps.yml").read_text(encoding="utf-8"))
OUT = ROOT / "mac-antiguo/que-funciona"

T = {
    "es": {
        "file": "README.md",
        "other": "[English version](README.en.md)",
        "title": "Qué funciona en tu Mac antiguo: la última versión de cada app para tu macOS",
        "lead": "La última versión de cada app para el macOS que ya tienes.",
        "sum": "Ficha y más detalles",
        "about": "Elige tu sistema y verás, en una sola lista, la **última versión de Chrome, Firefox, Spotify, VS Code, GitHub Desktop, Node.js, Xcode, Claude, Claude Code, Codex, LibreOffice, Microsoft Office, Zoom, Telegram, Discord, ChatGPT, Obsidian, Signal, WhatsApp, Notion, Edge, Brave, Opera, Postman, Photoshop, Docker, Teams, Minecraft, OBS, Steam, Slack, Blender, Audacity, VLC, Dropbox y más** que funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey y 13 Ventura**, sin actualizar macOS. Cada app enlaza a su página con descargas y fuentes oficiales.",
        "ficha": ["| Ficha | |", "|---|---|",
                  "| Estado | 📚 Referencia: Catalina probado en un Mac real; el resto, según cada fabricante |",
                  "| Sistemas | OS X 10.11 a macOS 13, en Mac Intel |",
                  "| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |",
                  "| Revisado | Diciembre de 2026 |"],
        "pick": "## Elige tu macOS",
        "which": "¿No sabes cuál tienes? Menú Apple → **Acerca de este Mac**.",
        "legend": "✅ Probado en un Mac real · 📚 Según el fabricante · ❔ Sin probar · ❌ No funciona",
        "col": ("App", "Última versión", "Estado"),
        "more": "Más detalle de este sistema: [{name}]({link}).",
        "catalina_more": "Todas las guías paso a paso de Catalina: [macOS Catalina]({link}). ¿Necesitas el instalador? [Descargar macOS Catalina]({link2}).",
        "status": {"ok": "✅ Probado", "doc": "📚 Según el fabricante", "maybe": "❔ Sin probar",
                   "no": "❌ No funciona", "none": "— Sin datos"},
        "nodata": "Sin datos",
        "faq_h": "## Preguntas frecuentes",
        "faq": [
            ("¿Qué apps funcionan en macOS Catalina?",
             "Muchas más de las que dicen las webs oficiales: probamos en Catalina Claude Code, Claude Desktop (la 19.56, portada a Electron 32), la app de ChatGPT 26.12, Codex CLI, Chrome 159 adaptado (o el 128 oficial), Firefox actual, VS Code 1.151 adaptado (o el 1.97.2), Discord 0.0.421, Spotify 1.2.37.701, GitHub Desktop 3.4.16, Node 22, ffmpeg, Python 3.12 y DisplayLink Manager 1.4.0."),
            ("¿Qué navegador uso en un Mac con High Sierra o Mojave?",
             "Firefox 115 ESR, que sigue recibiendo parches de seguridad hasta marzo de 2027. Chrome se quedó en la versión 116 en esos sistemas."),
            ("¿Cuál es la última versión de Spotify para mi Mac antiguo?",
             "1.1.89.862 en El Capitan y Sierra, 1.2.20.1218 en High Sierra y Mojave, 1.2.37.701 en Catalina, 1.2.66.447 en Big Sur y 1.2.98.301 en Monterey. En Ventura, la actual."),
            ("¿Puedo tener el Chrome, Discord o ChatGPT actuales en macOS Catalina?",
             "Sí. Las apps oficiales piden macOS 12 o 13, pero en Catalina hemos adaptado en el propio Mac, con dylibs puente, Chrome 159, Brave 1.101, Discord 0.0.421, la app de ChatGPT 26.12, Claude Desktop 19, Obsidian 1.15, Signal 8.38, Notion 7.48, Postman 12.41 y VS Code 1.151. Todas probadas en macOS 10.15.7, sin GPU. Cada una tiene su guía con los comandos en la lista de Catalina."),
            ("¿Puedo usar Claude en un Mac antiguo?",
             "Sí. La web de Claude funciona en el navegador de casi cualquier macOS de esta lista, y en Catalina también Claude Code y la app de escritorio, con las guías de esta web. En El Capitan y Sierra, Claude Code y la app no funcionan."),
            ("¿Por qué una app dice que necesita macOS 13 si en mi Mac funcionaba?",
             "Porque casi todas las apps modernas van sobre Chromium o Electron, y cada versión nueva deja de dar soporte a los macOS más antiguos. La versión anterior sigue funcionando: esta página te dice cuál es la última para tu sistema."),
            ("¿Tengo que actualizar macOS para usar estas apps?",
             "No. Todo lo de esta página es para seguir con el macOS que tienes. Si una app no tiene arreglo razonable en tu sistema, lo marcamos como «No funciona»."),
        ],
        "src_h": "## De dónde salen los datos",
        "src": "Cada fila sale de la página de esa app en esta web, que enlaza las notas oficiales del fabricante (Apple, Google, Mozilla, Spotify, GitHub, Electron, Node.js, MacPorts, DisplayLink). Solo lo marcado ✅ está probado en un Mac real, con macOS 10.15.7 Catalina. Si algo no cuadra en tu Mac, [abre una incidencia en GitHub](https://github.com/BertoProjectt/legacy/issues).",
        "adapt": "¿Quieres que tu asistente de IA instale algo de esta lista en tu sistema? Usa [el prompt para adaptar las guías](../adaptar/).",
    },
    "en": {
        "file": "README.en.md",
        "other": "[Versión en español](README.md)",
        "title": "What runs on my old Mac: the last version of every app for your macOS",
        "lead": "The last version of each app for the macOS you already have.",
        "sum": "Fact sheet and more details",
        "about": "Pick your system and see, in one list, the **last version of Chrome, Firefox, Spotify, VS Code, GitHub Desktop, Node.js, Xcode, Claude, Claude Code, Codex, LibreOffice, Microsoft Office, Zoom, Telegram, Discord, ChatGPT, Obsidian, Signal, WhatsApp, Notion, Edge, Brave, Opera, Postman, Photoshop, Docker, Teams, Minecraft, OBS, Steam, Slack, Blender, Audacity, VLC, Dropbox and more** that runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey and 13 Ventura**, without upgrading macOS. Each app links to its page with downloads and official sources.",
        "ficha": ["| Fact sheet | |", "|---|---|",
                  "| Status | 📚 Reference: Catalina tested on a real Mac; the rest, per each vendor |",
                  "| Systems | OS X 10.11 to macOS 13, on Intel Macs |",
                  "| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |",
                  "| Reviewed | December 2026 |"],
        "pick": "## Pick your macOS",
        "which": "Not sure which one you have? Apple menu → **About This Mac**.",
        "legend": "✅ Tested on a real Mac · 📚 Per the vendor · ❔ Untested · ❌ Doesn't work",
        "col": ("App", "Last version", "Status"),
        "more": "More on this system: [{name}]({link}).",
        "catalina_more": "Every step-by-step Catalina guide: [macOS Catalina]({link}). Need the installer? [Download macOS Catalina]({link2}).",
        "status": {"ok": "✅ Tested", "doc": "📚 Per the vendor", "maybe": "❔ Untested",
                   "no": "❌ Doesn't work", "none": "— No data"},
        "nodata": "No data",
        "faq_h": "## FAQ",
        "faq": [
            ("What apps work on macOS Catalina?",
             "Many more than the official sites say: on Catalina we tested Claude Code, Claude Desktop (19.56, ported to Electron 32), the ChatGPT app 26.12, Codex CLI, Chrome 159 adapted (or the official 128), current Firefox, VS Code 1.151 adapted (or 1.97.2), Discord 0.0.421, Spotify 1.2.37.701, GitHub Desktop 3.4.16, Node 22, ffmpeg, Python 3.12 and DisplayLink Manager 1.4.0."),
            ("Which browser should I use on a Mac with High Sierra or Mojave?",
             "Firefox 115 ESR, which still gets security patches until March 2027. Chrome stopped at version 116 on those systems."),
            ("What is the last Spotify version for my old Mac?",
             "1.1.89.862 on El Capitan and Sierra, 1.2.20.1218 on High Sierra and Mojave, 1.2.37.701 on Catalina, 1.2.66.447 on Big Sur and 1.2.98.301 on Monterey. On Ventura, the current one."),
            ("Can I run current Chrome, Discord or ChatGPT on macOS Catalina?",
             "Yes. The official apps need macOS 12 or 13, but on Catalina we adapted them on the Mac itself with bridge dylibs: Chrome 159, Brave 1.101, Discord 0.0.421, the ChatGPT app 26.12, Claude Desktop 19, Obsidian 1.15, Signal 8.38, Notion 7.48, Postman 12.41 and VS Code 1.151. All tested on macOS 10.15.7, without GPU. Each one has its guide with the commands in the Catalina list."),
            ("Can I use Claude on an old Mac?",
             "Yes. Claude on the web works in the browser of almost every macOS on this list, and on Catalina so do Claude Code and the desktop app, with this site's guides. On El Capitan and Sierra, Claude Code and the app don't work."),
            ("Why does an app say it needs macOS 13 when it used to work on my Mac?",
             "Because almost every modern app runs on Chromium or Electron, and each new version drops the oldest macOS releases. The previous version still works: this page tells you the last one for your system."),
            ("Do I have to upgrade macOS to use these apps?",
             "No. Everything on this page is about staying on the macOS you have. When an app has no reasonable fix on your system, we mark it as not working."),
        ],
        "src_h": "## Where the data comes from",
        "src": "Each row comes from that app's page on this site, which links the vendor's official notes (Apple, Google, Mozilla, Spotify, GitHub, Electron, Node.js, MacPorts, DisplayLink). Only what is marked ✅ is tested on a real Mac, on macOS 10.15.7 Catalina. If something doesn't match on your Mac, [open an issue on GitHub](https://github.com/BertoProjectt/legacy/issues).",
        "adapt": "Want your AI assistant to install something from this list on your system? Use [the prompt to adapt the guides](../adaptar/README.en.md).",
    },
}


def link(lang, target):
    """target: 'spotify' (mac-antiguo) o '../macos-catalina[/x]'."""
    if target.startswith("../"):
        base = "../" + target  # desde mac-antiguo/que-funciona/
    else:
        base = "../" + target
    if lang == "en":
        return base.rstrip("/") + "/README.en.md"
    return base.rstrip("/") + "/"


def slug(h):
    """El id que ponen kramdown y GitHub a un título: 'macOS 10.15 Catalina' -> 'macos-1015-catalina'."""
    import re
    return re.sub(r"[^a-z0-9 -]", "", h.lower()).replace(" ", "-")


def cell_text(v, lang, t):
    if v.get("s") == "none":
        return t["nodata"]
    return v.get("t") or v[lang]


def page(lang):
    t = T[lang]
    out = ["# " + t["title"], "", t["other"], "", t["lead"], "", t["pick"], "",
           '<nav class="finder" markdown="1" aria-label="macOS">']
    out.append("")
    out.append(" · ".join(f"[{s['short']} {s[lang].split(' ', 2)[-1] if s['id'] != 'el-capitan' else 'El Capitan'}](#{slug(s[lang])})"
                          for s in DATA["systems"]))
    out += ["", "</nav>", "", t["which"], "", t["legend"], ""]
    for s in DATA["systems"]:
        sid = s["id"]
        out += [f"## {s[lang]}", ""]
        c = t["col"]
        out += [f"| {c[0]} | {c[1]} | {c[2]} |", "|---|---|---|"]
        for a in DATA["apps"]:
            v = a["v"][sid]
            target = ("../macos-catalina/" + a["guia"]) if (sid == "catalina" and a.get("guia")) else a["ref"]
            text = cell_text(v, lang, t)
            if v["s"] in ("ok", "doc"):
                text = f"**{text}**"
            out.append(f"| [{a[lang]}]({link(lang, target)}) | {text} | {t['status'][v['s']]} |")
        out.append("")
        if sid == "catalina":
            out.append(t["catalina_more"].format(link=link(lang, "../macos-catalina"), link2=link(lang, "../macos-catalina/descargar-catalina")))
        else:
            name = {"sierra": "Sierra y El Capitan" if lang == "es" else "Sierra and El Capitan"}.get(s["page"], s[lang])
            out.append(t["more"].format(name=name, link=link(lang, s["page"])))
        out.append("")
    out += [t["adapt"], "", t["faq_h"], ""]
    for q, a in t["faq"]:
        out += [f"**{q}**", a, ""]
    out += [t["src_h"], "", t["src"], ""]
    # La ficha va plegada y al final: arriba solo se elige el macOS
    out += ['<details class="ficha" markdown="1">', f"<summary>{t['sum']}</summary>", "", t["about"], "", *t["ficha"], "", "</details>", ""]
    return "\n".join(out)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for lang in ("es", "en"):
        (OUT / T[lang]["file"]).write_text(page(lang), encoding="utf-8")
        print("escrito", OUT / T[lang]["file"])


if __name__ == "__main__":
    main()
