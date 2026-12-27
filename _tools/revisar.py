#!/usr/bin/env python3
"""Revisa la web ya compilada y los archivos del repo. Sale con error si encuentra algo roto.

    LANG=C.UTF-8 bundle exec jekyll build -d /tmp/site     # o cualquier otra forma de compilarla
    python3 _tools/revisar.py /tmp/site

Errores: enlaces internos, anclas, imágenes o scripts que no existen; página sin title, descripción o H1; títulos
o descripciones repetidos; canonical o hreflang mal puestos; JSON-LD inválido; preguntas frecuentes de las portadas
distintas de las de su JSON-LD; color-mix() o :has() en el CSS; emojis en las páginas; scripts con errores de sintaxis.
Avisos (no fallan): títulos y descripciones que Google cortaría.
Lo ejecuta GitHub en cada push (.github/workflows/revisar.yml). Solo usa la biblioteca estándar.
"""
import ast
import hashlib
import collections
import html
import json
import pathlib
import re
import subprocess
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://getlegacy.dev"
errors, warnings = [], []


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.assets, self.canonical, self.jsonld, self.summaries = [], [], [], [], []
        self.ids, self.alt, self.meta = set(), {}, {}
        self.title, self.h1, self.lang, self._in = "", 0, None, None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a.get("lang")
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content") or ""
        elif tag == "link" and a.get("href"):
            if a.get("rel") == "canonical":
                self.canonical.append(a["href"])
            elif a.get("hreflang"):
                self.alt[a["hreflang"]] = a["href"]
            else:
                self.assets.append(a["href"])
        elif tag in ("img", "script", "source") and a.get("src"):
            self.assets.append(a["src"])
        if tag == "h1":
            self.h1 += 1
        if tag == "title" and not self.title:
            self._in = "title"
        elif tag == "summary":
            self._in = "summary"
            self.summaries.append("")
        elif tag == "script" and a.get("type") == "application/ld+json":
            self._in = "ld"
            self.jsonld.append("")

    def handle_endtag(self, tag):
        if tag in ("title", "script", "summary"):
            self._in = None

    def handle_data(self, data):
        if self._in == "title":
            self.title += data
        elif self._in == "ld":
            self.jsonld[-1] += data
        elif self._in == "summary":
            self.summaries[-1] += data


def check_site(site):
    pages = {}
    for f in site.rglob("*.html"):
        if "graphify-out" in f.parts:
            continue
        pages[f] = Page()
        pages[f].feed(f.read_text(encoding="utf-8"))

    def find(url):
        p = site / unquote(urlparse(url).path).lstrip("/")
        for c in (p / "index.html", p, p.with_name(p.name + ".html")):
            if c.is_file():
                return c
        return None

    sitemap = set(re.findall(r"<loc>(.*?)</loc>", (site / "sitemap.xml").read_text()))
    for u in sitemap:
        if not find(u):
            errors.append(f"sitemap.xml: {u} no existe")

    seen = collections.defaultdict(list)
    for f, p in sorted(pages.items()):
        name = "/" + f.relative_to(site).as_posix()
        url = BASE + re.sub(r"index\.html$", "", name)
        for h in p.links + p.assets:
            u = urljoin(url, h)
            if urlparse(u).netloc != urlparse(BASE).netloc:
                continue
            t = find(u)
            frag = unquote(urlparse(u).fragment)
            if not t:
                errors.append(f"{name}: enlace roto {h}")
            elif frag and t in pages and frag not in pages[t].ids:
                errors.append(f"{name}: el ancla no existe {h}")
        for block in p.jsonld:
            try:
                json.loads(block)
            except ValueError as e:
                errors.append(f"{name}: JSON-LD inválido ({e})")
        # ✓ (salida de gh) y ⌘ ⌃ ⌥ (teclas) son texto, no emojis
        emo = re.findall("[\U0001F000-\U0001FAFF\u2600-\u2712\u2714-\u27BF\u2B00-\u2BFF\uFE0F]", f.read_text(encoding="utf-8"))
        if emo and not name.startswith("/panel/"):
            errors.append(f"{name}: emojis en la web ({' '.join(sorted(set(emo)))}); usa un icono (.e en site.css)")
        if "noindex" in p.meta.get("robots", "") or name.startswith("/panel/"):
            continue
        desc = p.meta.get("description", "")
        if p.canonical != [url]:
            errors.append(f"{name}: canonical {p.canonical}")
        if url not in sitemap:
            errors.append(f"{name}: falta en sitemap.xml")
        if not p.title or not desc or p.h1 != 1:
            errors.append(f"{name}: title, descripción o H1 (hay {p.h1}) mal")
        og = p.meta.get("og:image", "")
        if not og.startswith(BASE) or not find(og):
            errors.append(f"{name}: sin og:image o no existe ({og})")
        seen[p.title].append(name)
        seen[desc].append(name)
        if len(p.title) > 75:
            warnings.append(f"{name}: título de {len(p.title)} caracteres")
        if len(desc) > 170:
            warnings.append(f"{name}: descripción de {len(desc)} caracteres")
        if p.alt:
            if p.alt.get(p.lang) != url:
                errors.append(f"{name}: hreflang {p.lang} no apunta a la propia página")
            for h in p.alt.values():
                t = find(h)
                if not t or url not in pages[t].alt.values():
                    errors.append(f"{name}: hreflang sin vuelta {h}")
        if name in ("/index.html", "/es/index.html"):
            faq = [q["name"] for b in p.jsonld for d in [json.loads(b)] if d.get("@type") == "FAQPage" for q in d["mainEntity"]]
            if sorted(faq) != sorted(html.unescape(s).strip() for s in p.summaries):
                errors.append(f"{name}: las preguntas visibles y las del JSON-LD no coinciden")
    for text, names in seen.items():
        if len(names) > 1:
            errors.append(f"repetido en {', '.join(names)}: {text[:70]}")
    return len(pages)


def check_repo():
    files = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("\n")
    for name in filter(None, files):
        f = ROOT / name
        if name.endswith(".sh"):
            r = subprocess.run(["bash", "-n", str(f)], capture_output=True, text=True)
            if r.returncode:
                errors.append(f"{name}: {r.stderr.strip()}")
        elif name.endswith(".py"):
            try:
                ast.parse(f.read_text(encoding="utf-8"))
            except SyntaxError as e:
                errors.append(f"{name}: {e}")
        elif name.endswith(".json"):
            try:
                texto = f.read_text(encoding="utf-8")
                if not texto.startswith("---"):  # con cabecera lo escribe Jekyll (la lista del buscador): se mira ya compilado
                    json.loads(texto)
            except ValueError as e:
                errors.append(f"{name}: {e}")
    for f in sorted((ROOT / "_includes/css").glob("*.css")):
        css = re.sub(r"/\*.*?\*/", "", f.read_text(encoding="utf-8"), flags=re.S)
        for bad in ("color-mix(", ":has("):
            if bad in css:
                errors.append(f"_includes/css/{f.name} usa {bad}…): los navegadores de los Mac antiguos no lo entienden")
    # Los scripts pasan por Liquid al juntarlos (assets/guia.js, assets/inicio.js y _includes/js)
    for f in sorted([*(ROOT / "assets").glob("*.js"), *(ROOT / "_includes/js").glob("*.js")]):
        if f.name not in ("macbook.js", "lenis.js") and not f.read_text(encoding="utf-8").startswith("---") and re.search(r"\{\{|\{%", f.read_text(encoding="utf-8")):
            errors.append(f"{f.name}: tiene {{{{ o {{% y se estropearía al juntarlo; escríbelo de otra forma")
    # _includes/js.html junta líneas y quita espacios: un comentario al final de una línea se comería la siguiente
    for f in sorted([*(ROOT / "assets").glob("*.js"), *(ROOT / "_includes/js").glob("*.js")]):
        texto = f.read_text(encoding="utf-8")
        if f.name in ("macbook.js", "lenis.js") or texto.startswith("---"):
            continue
        for n, linea in enumerate(texto.split("\n"), 1):
            if linea.strip().startswith("//"):
                continue
            sin_textos = re.sub(r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"", "''", linea)
            if re.search(r"(^|\s)//|/\*", sin_textos):
                errors.append(f"{f.relative_to(ROOT)}:{n}: el comentario debe ir solo en su línea (// …), por _includes/js.html")
            for t in re.findall(r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"", linea):
                if re.search(r" (=|===|!==|&&|\|\|) |\) \{", t):
                    errors.append(f"{f.relative_to(ROOT)}:{n}: _includes/js.html cambiaría este texto: {t[:60]}")
    source = hashlib.sha256((ROOT / "_tools/mac3d/portada.js").read_bytes()).hexdigest()[:16]
    if source not in (ROOT / "assets/macbook.js").read_text(encoding="utf-8")[:400]:
        errors.append("assets/macbook.js no corresponde a _tools/mac3d/portada.js: ejecuta npm run build en _tools/mac3d")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    n = check_site(pathlib.Path(sys.argv[1]).resolve())
    check_repo()
    for w in warnings:
        print("aviso:", w)
    for e in errors:
        print("ERROR:", e)
    print(f"{n} páginas revisadas, {len(errors)} errores, {len(warnings)} avisos")
    sys.exit(1 if errors else 0)
