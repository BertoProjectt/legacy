#!/usr/bin/env python3
"""Dibuja la barra de la meta de Ko-fi para los README (assets/readme/meta-es.svg y meta-en.svg).

Lee _data/donar.yml (objetivo y conseguido). Ejecutarlo cada vez que cambie «conseguido»:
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
FUENTE = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
LAPTOP = 'M5 5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5V15H5zM2 16.5h20l-1 2.2c-.2.5-.7.8-1.2.8H4.2c-.5 0-1-.3-1.2-.8z'

def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def svg(meta, cifra, pista, etiqueta):
    W, x0, x1, y = 460, 20, 410, 50
    ancho = x1 - x0
    lleno = max(12, ancho * pct / 100)
    ticks = ''.join(
        f'<circle cx="{x0 + ancho * t / 4:.1f}" cy="{y + 6}" r="{3 if pct >= t * 25 else 2}" fill="#ffffff"/>'
        for t in (1, 2, 3))
    color_meta = '#0a66c2' if pct >= 100 else '#c7c7cc'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="104" viewBox="0 0 {W} 104" role="img" aria-label="{esc(etiqueta)}">
  <title>{esc(etiqueta)}</title>
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0a66c2"/><stop offset="1" stop-color="#2b8af0"/></linearGradient></defs>
  <rect width="{W}" height="104" rx="22" fill="#ffffff" stroke="#d2d2d7"/>
  <text x="{x0}" y="34" font-family="{FUENTE}" font-size="14" fill="#6e6e73">{esc(meta)}</text>
  <text x="{x1 + 30}" y="34" text-anchor="end" font-family="{FUENTE}" font-size="14" font-weight="700" fill="#1d1d1f">{esc(cifra)}</text>
  <rect x="{x0}" y="{y}" width="{ancho}" height="12" rx="6" fill="#d2d2d7"/>
  <rect x="{x0}" y="{y}" width="{lleno:.1f}" height="12" rx="6" fill="url(#g)"/>
  {ticks}
  <path transform="translate({x1 + 8} {y - 4})" fill="{color_meta}" d="{LAPTOP}"/>
  <text x="{x0}" y="88" font-family="{FUENTE}" font-size="13" fill="#6e6e73">{esc(pista)}</text>
</svg>
'''

m_es, m_en = valor('es'), valor('en')
falta = max(0, obj - ok)
es_pista = '¡Conseguido! Gracias a todos.' if falta == 0 else (f'¡Ya casi! Faltan {falta} €.' if pct >= 75 else f'Con 5 € la barra sube un {paso5} %.')
en_pista = 'Done! Thank you all.' if falta == 0 else (f'Almost there! €{falta} to go.' if pct >= 75 else f'€5 moves the bar {paso5}%.')
(RAIZ / 'assets/readme/meta-es.svg').write_text(svg(f'Meta: {m_es}', f'{ok} € de {obj} €', es_pista, f'Meta: {m_es}. Llevamos {ok} € de {obj} €.'), encoding='utf-8')
(RAIZ / 'assets/readme/meta-en.svg').write_text(svg(f'Goal: {m_en}', f'€{ok} of €{obj}', en_pista, f'Goal: {m_en}. €{ok} raised of €{obj}.'), encoding='utf-8')
print(f'meta: {ok}/{obj} ({pct} %)')
