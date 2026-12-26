#!/usr/bin/env python3
"""Dibuja la tarjeta de donar de los README (assets/readme/apoyo-es.svg y apoyo-en.svg): meta, barra, texto y botón.

Lee _data/donar.yml (objetivo, conseguido y elige). Ejecutarlo cada vez que cambie «conseguido»:
    python3 _tools/genmeta.py
La web no lo necesita: allí la barra sale de _includes/donar-meta.html.
"""
import pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
datos = (RAIZ / '_data/donar.yml').read_text(encoding='utf-8')

def valor(clave):
    m = re.search(r'^\s+' + clave + r':\s*(.+)$', datos, re.M)
    return m.group(1).strip() if m else ''

obj = int(valor('objetivo') or 100)
ok = int(valor('conseguido') or 0)
pct = max(0, min(100, ok * 100 // obj))
paso5 = 500 // obj
elige = re.search(r'^elige:\s*(\d+)', datos, re.M).group(1)
FUENTE = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
CORAZON = 'M12 20.3l-1.2-1.1C6.4 15.2 3.5 12.6 3.5 9.4 3.5 6.8 5.5 4.8 8.1 4.8c1.5 0 2.9.7 3.9 1.8 1-1.1 2.4-1.8 3.9-1.8 2.6 0 4.6 2 4.6 4.6 0 3.2-2.9 5.8-7.3 9.8z'
LAPTOP = 'M5 5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5V15H5zM2 16.5h20l-1 2.2c-.2.5-.7.8-1.2.8H4.2c-.5 0-1-.3-1.2-.8z'

def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def svg(meta, cifra, pista, historia, regla, boton, ancho_boton, etiqueta):
    """Una sola imagen: en GitHub solo una imagen se puede pegar a un lado con la tabla junto a ella.
    H es el alto de esa tabla; los 14 px transparentes de debajo la separan en el móvil. ancho_boton: ancho del texto del botón."""
    W, H, x0, x1 = 300, 298, 20, 280
    ancho = x1 - x0 - 32
    lleno = max(12, ancho * pct / 100)
    ticks = ''.join(
        f'<circle cx="{x0 + ancho * t / 4:.1f}" cy="56" r="{3 if pct >= t * 25 else 2}" fill="#ffffff"/>'
        for t in (1, 2, 3))
    x_boton = (W - ancho_boton - 28) / 2
    color_meta = '#0a66c2' if pct >= 100 else '#c7c7cc'
    def parrafo(lineas, y, extra):
        return ''.join(f'\n  <text x="{x0}" y="{y + 18 * i}" font-size="13" {extra}>{esc(l)}</text>' for i, l in enumerate(lineas))
    y_regla = 122 + 18 * len(historia) + 8
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H + 14}" viewBox="0 0 {W} {H + 14}" role="img" aria-label="{esc(etiqueta)}" font-family="{FUENTE}">
  <title>{esc(etiqueta)}</title>
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0a66c2"/><stop offset="1" stop-color="#2b8af0"/></linearGradient></defs>
  <rect x=".5" y=".5" width="{W - 1}" height="{H - 1}" rx="22" fill="#ffffff" stroke="#d2d2d7"/>
  <text x="{x0}" y="34" font-size="14" font-weight="600" fill="#1d1d1f">{esc(meta)}</text>
  <rect x="{x0}" y="50" width="{ancho}" height="12" rx="6" fill="#d2d2d7"/>
  <rect x="{x0}" y="50" width="{lleno:.1f}" height="12" rx="6" fill="url(#g)"/>
  {ticks}
  <path transform="translate({x1 - 22} 44)" fill="{color_meta}" d="{LAPTOP}"/>
  <text x="{x0}" y="86" font-size="13" font-weight="600" fill="#1d1d1f">{esc(cifra)}</text>
  <text x="{x1}" y="86" text-anchor="end" font-size="13" fill="#6e6e73">{esc(pista)}</text>{parrafo(historia, 122, 'fill="#515154"')}{parrafo(regla, y_regla, 'font-weight="600" fill="#1d1d1f"')}
  <rect x="{x0}" y="{H - 64}" width="{x1 - x0}" height="44" rx="22" fill="#0a66c2"/>
  <path transform="translate({x_boton:.0f} {H - 52}) scale(.85)" fill="#ffffff" d="{CORAZON}"/>
  <text x="{x_boton + 28:.0f}" y="{H - 37}" font-size="14" font-weight="600" fill="#ffffff">{esc(boton)}</text>
</svg>
'''

falta = max(0, obj - ok)
es = dict(
    meta='Meta: un Mac con Mojave', cifra=f'{ok} € de {obj} €',
    pista='¡Conseguido!' if falta == 0 else f'Faltan {falta} €' if pct >= 75 else f'5 € suben un {paso5} %',
    historia=['/legacy_ lo hace una sola persona, con', 'un MacBook Pro de 2013. Ese Mac es', 'para probar las guías de Mojave.'],
    regla=[f'Con {elige} € o más, la app que me digas', 'pasa al principio de mi lista.'],
    boton='Donar para que siga gratis', ancho_boton=177, etiqueta=f'Donar. Meta: {valor("es")}. Llevamos {ok} € de {obj} €.')
en = dict(
    meta='Goal: a Mac running Mojave', cifra=f'€{ok} of €{obj}',
    pista='Done!' if falta == 0 else f'€{falta} to go' if pct >= 75 else f'€5 moves it {paso5}%',
    historia=['One person makes /legacy_, on a 2013', 'MacBook Pro. That Mac is for testing', 'the Mojave guides on a real machine.'],
    regla=[f'With €{elige} or more, the app you name', 'goes to the top of my testing list.'],
    boton='Donate to keep it free', ancho_boton=145, etiqueta=f'Donate. Goal: {valor("en")}. €{ok} raised of €{obj}.')
for idioma, d in (('es', es), ('en', en)):
    (RAIZ / f'assets/readme/apoyo-{idioma}.svg').write_text(svg(**d), encoding='utf-8')
print(f'meta: {ok}/{obj} ({pct} %)')
