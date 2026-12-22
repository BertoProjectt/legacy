"""Modela el MacBook Pro Retina de 13" (finales de 2013) de la portada y calcula sus luces con Blender.

    pip install bpy==4.5.18 numpy pillow     (Python 3.11)
    python _tools/mac3d/modelo.py <carpeta de trabajo> <fuente.ttf> [muestras] [liso]

Con «liso» sale el portátil de «Elige tu macOS» (mac-liso.glb): sin puertos ni altavoces en los lados y sin nombre bajo la
pantalla. Usa las mismas sombras (deck.jpg y glow.jpg), así que no las vuelve a calcular.

Medidas reales en centímetros. x = derecha, y = fondo, z = arriba; la parte de delante mira a -y.
Después: node comprimir.mjs <carpeta>/mac.glb, y portada.js se empaqueta con npm run build (los dos en esta carpeta).
Deja en la carpeta: mac.glb (Draco), deck.jpg (sombras de la carcasa vista desde arriba), keys.jpg (color y letras de las teclas),
glow.jpg (luz que da la pantalla sobre el teclado). JPG y no WebP: Safari en Catalina no abre WebP.
"""
import math
import sys

import bpy  # antes que bmesh: es quien lo trae
import bmesh
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import tessellate_polygon
from PIL import Image, ImageDraw, ImageFont

OUT, FONT = sys.argv[1].rstrip("/"), sys.argv[2]
LISO = "liso" in sys.argv[3:]
SAMPLES = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 256

W, D = 31.4, 21.9          # ancho y fondo
TOP = 1.0                 # altura de la carcasa (la base)
WELL = 0.07                # hundimiento del teclado
U = 1.9                    # paso entre teclas
KB_W, KB_TOP = 14.5 * U, 8.45
FN_H = 1.0                 # alto de la fila de función
GAP = 0.27                 # separación entre teclas
TILT = math.radians(25.2)    # inclinación de la tapa hacia atrás
HINGE = Vector((0, 10.3, 0.86))
LID_H, LID_T = 21.3, 0.52
DECK = (32.0, 22.4)        # zona que cubre deck.jpg

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
MATS = {}


def mat(name, rgb=(0.5, 0.5, 0.5)):
    if name not in MATS:
        m = MATS[name] = bpy.data.materials.new(name)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*rgb, 1)
        b.inputs["Roughness"].default_value = 1
        b.inputs["Specular IOR Level"].default_value = 0
    return MATS[name]


mat("aluminium", (0.62, 0.62, 0.63))
mat("shell", (0.62, 0.62, 0.63))
mat("rubber", (0.03, 0.03, 0.03))
mat("key", (0.05, 0.05, 0.05))
mat("black", (0.03, 0.03, 0.03))
mat("trackpad", (0.62, 0.62, 0.63))
mat("glass", (0.02, 0.02, 0.02))
mat("display", (0.02, 0.02, 0.02))
mat("metal", (0.5, 0.5, 0.5))


def add(name, verts, faces, material):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.materials.append(mat(material))
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob


def rrect(w, h, r, seg=8, cx=0.0, cy=0.0):
    """Contorno de rectángulo redondeado, en sentido antihorario."""
    r = max(1e-4, min(r, w / 2 - 1e-4, h / 2 - 1e-4))
    pts = []
    for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for i in range(seg + 1):
            a = math.radians(a0 + 90 * i / seg)
            pts.append((cx + sx * (w / 2 - r) + r * math.cos(a), cy + sy * (h / 2 - r) + r * math.sin(a)))
    return pts


def loft(name, w, h, r, rings, material, seg=8, cx=0.0, cy=0.0, close=(True, True)):
    """rings = [(recorte respecto al contorno, z), ...] de abajo arriba."""
    verts, faces = [], []
    n = 4 * (seg + 1)
    for inset, z in rings:
        verts += [(x, y, z) for x, y in rrect(w - 2 * inset, h - 2 * inset, r - inset if r > inset else 1e-3, seg, cx, cy)]
    for k in range(len(rings) - 1):
        a, b = k * n, (k + 1) * n
        faces += [(a + i, a + (i + 1) % n, b + (i + 1) % n, b + i) for i in range(n)]
    if close[0]:
        faces.append(tuple(reversed(range(n))))
    if close[1]:
        e = (len(rings) - 1) * n
        faces.append(tuple(range(e, e + n)))
    return add(name, verts, faces, material)


def cut(target, cutter):
    m = target.modifiers.new("b", "BOOLEAN")
    m.operation, m.solver, m.object, m.material_mode = "DIFFERENCE", "EXACT", cutter, "TRANSFER"
    bpy.context.view_layer.objects.active = target
    bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.data.objects.remove(cutter)


def pill_x(name, x, y, z, length, height, material, depth=1.2):
    """Hueco de puerto: píldora o rectángulo redondeado que atraviesa el lateral."""
    prof = rrect(length, height, min(0.08, height / 2) if length > height * 1.8 else height / 2, 5, y, z)
    n = len(prof)
    v = [(x - depth / 2, a, b) for a, b in prof] + [(x + depth / 2, a, b) for a, b in prof]
    f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(reversed(range(n))), tuple(range(n, 2 * n))]
    return add(name, v, f, material)


# ---------- base
base = loft("base", W, D, 1.05, [(2.2, 0.13), (1.0, 0.17), (0.45, 0.27), (0.16, 0.36), (0.04, 0.46), (0, 0.54),
                                 (0, 0.93), (0.008, 0.958), (0.024, 0.982), (0.05, 0.995), (0.08, TOP)], "aluminium", 14)
KB_BOT = KB_TOP - FN_H - 5 * U
well_h = KB_TOP - KB_BOT
cut(base, loft("c", KB_W + 0.02, well_h + 0.02, 0.32, [(0.03, TOP - WELL), (0, TOP - WELL + 0.03), (0, TOP + 1)],
               "aluminium", 8, 0, (KB_TOP + KB_BOT) / 2))
TP_W, TP_H = 10.5, 7.6
TP_Y = -D / 2 + 0.55 + TP_H / 2
cut(base, loft("c", TP_W + 0.07, TP_H + 0.07, 0.36, [(0, TOP - 0.05), (0, TOP + 1)], "black", 8, 0, TP_Y))
# muesca para abrir la tapa
bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1)
c = bpy.context.object
c.data.materials.append(mat("aluminium"))
for v in c.data.vertices:
    v.co = Vector((v.co.x * 0.62 + math.copysign(2.05, v.co.x) * min(1, abs(v.co.x) * 4), v.co.y * 0.42 - D / 2, v.co.z * 0.3 + TOP + 0.02))
cut(base, c)
# canal de la bisagra
cut(base, loft("c", 26.2, 2.4, 0.12, [(0, 0.5), (0, TOP + 1)], "black", 3, 0, D / 2 - 1.12 + 1.2))
LEFT = [(8.35, 1.75, 0.3), (6.25, 0.86, 0.42), (4.75, 0.86, 0.42), (2.95, 1.32, 0.42), (1.35, 0.36, 0.36), (0.65, 0.09, 0.09), (0.4, 0.09, 0.09)]
RIGHT = [(8.1, 1.52, 0.42), (5.9, 1.32, 0.42), (2.6, 2.5, 0.22)]
if LISO:
    LEFT, RIGHT = [], []
for x, ports in ((-W / 2, LEFT), (W / 2, RIGHT)):
    for y, l, h in ports:
        cut(base, pill_x("c", x, y, 0.7, l, h, "black"))
for sx, ports in ((-1, LEFT), (1, RIGHT)):
    for y, l, h in ports:
        if h >= 0.4 and l > 0.6:                      # lengüeta de cada puerto
            pill_x("tongue", sx * (W / 2 - 0.42), y, 0.7 + (0.07 if l > 1 else 0), l * 0.78, 0.15, "black", 0.55)
        if l == 1.75:                                 # contactos de MagSafe 2
            for i in range(5):
                pill_x("pin", -W / 2 + 0.42, y - 0.4 + i * 0.2, 0.7, 0.09, 0.09, "metal", 0.7)
pad = loft("trackpad", TP_W, TP_H, 0.33, [(0, TOP - 0.05), (0, TOP - 0.018), (0.012, TOP - 0.006), (0.03, TOP - 0.004)], "trackpad", 8, 0, TP_Y)
for x in (-1, 1):
    for y in (-1, 1):
        loft("foot", 1.7, 1.7, 0.85, [(0.1, 0), (0, 0.05), (0, 0.16)], "black", 10, x * 13.3, y * 8.6)

# ---------- teclado (EE. UU.)
KEYS = []                                             # (x0, ancho, y0, alto, leyenda, tipo)


def row(y, h, items):
    x = -KB_W / 2
    for w, label, kind in items:
        KEYS.append((x, w * U, y, h, label, kind))
        x += w * U


y = KB_TOP - FN_H
row(y, FN_H, [(14.5 / 14, t, "fn") for t in ["esc"] + [f"F{i}" for i in range(1, 13)] + ["power"]])
y -= U
row(y, U, [(1, t, "two") for t in ["~`", "!1", "@2", "#3", "$4", "%5", "^6", "&7", "*8", "(9", ")0", "_-", "+="]] + [(1.5, "delete", "r")])
y -= U
row(y, U, [(1.5, "tab", "l")] + [(1, t, "c") for t in "QWERTYUIOP"] + [(1, t, "two") for t in ("{[", "}]", "|\\")])
y -= U
row(y, U, [(1.75, "caps lock", "l")] + [(1, t, "c") for t in "ASDFGHJKL"] + [(1, ":;", "two"), (1, "\"'", "two"), (1.75, "return", "r")])
y -= U
row(y, U, [(2.25, "shift", "l")] + [(1, t, "c") for t in "ZXCVBNM"] + [(1, t, "two") for t in ("<,", ">.", "?/")] + [(2.25, "shift", "r")])
y -= U
row(y, U, [(1, "fn", "l"), (1, "control", "l"), (1, "option", "l"), (1.25, "command", "l"), (5, "", "c"), (1.25, "command", "r"), (1, "option", "r")])
ax = KB_W / 2 - 3 * U
KEYS += [(ax, U, y, U / 2 + 0.06, "◀", "arrow"), (ax + U, U, y, U / 2 + 0.06, "▼", "arrow"),
         (ax + 2 * U, U, y, U / 2 + 0.06, "▶", "arrow"), (ax + U, U, y + U / 2 - 0.06, U / 2 + 0.06, "▲", "arrow")]

floor = TOP - WELL
for x0, w, y0, h, label, kind in KEYS:
    gy = GAP if kind != "arrow" else 0.2
    cx, cy, kw, kh = x0 + w / 2, y0 + h / 2, w - GAP, h - gy
    if kind == "arrow":
        kh = U / 2 - 0.13 - 0.03
        cy = y0 + (GAP / 2 + kh / 2 if label != "▲" else h - GAP / 2 - kh / 2)
    r = 0.17 if kind != "arrow" else 0.1
    loft("hole", kw + 0.075, kh + 0.075, r + 0.035, [(0, floor + 0.002)], "black", 4, cx, cy, (False, True))
    loft("key", kw, kh, r, [(0, floor + 0.004), (0, floor + 0.076), (0.008, floor + 0.092), (0.024, floor + 0.103), (0.045, floor + 0.107)], "key", 5, cx, cy, (False, True))

# ---------- tapa (se modela tumbada: u = x, v = arriba, n = hacia atrás; luego se gira)
BOT = 0.42
cv = BOT + LID_H / 2
shell = loft("lid", W, LID_H, 1.05, [(0.075, 0.03), (0.05, 0.002), (0.02, 0.006), (0.004, 0.02), (0, 0.045), (0, 0.33), (0.03, 0.40), (0.12, 0.455),
                                     (0.35, 0.492), (0.9, 0.512), (2.2, LID_T), (5, LID_T + 0.004)], "shell", 14, 0, cv)
gasket = loft("gasket", W - 0.15, LID_H - 0.15, 0.975, [(0, 0.03), (0.0, -0.012), (0.02, -0.022), (0.05, -0.022), (0.07, -0.004)], "rubber", 14, 0, cv, (False, False))
SW, SH = 28.65, 17.9
sv = BOT + LID_H - 1.32 - SH / 2
outer = [Vector((a, b, -0.006)) for a, b in rrect(W - 0.28, LID_H - 0.28, 0.91, 14, 0, cv)]
inner = [Vector((sx * SW / 2, sv + sy * SH / 2, -0.006)) for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1))]
tris = tessellate_polygon([outer, inner])
glass = add("glass", outer + inner, [tuple(t) for t in tris], "glass")
disp = add("display", inner, [(0, 1, 2, 3)], "display")
uv = disp.data.uv_layers.new(name="UVMap")
for loop, co in zip(disp.data.polygons[0].loop_indices, ((1, 0), (0, 0), (0, 1), (1, 1))):
    uv.data[loop].uv = (co[0], 1 - co[1])             # el exportador le da la vuelta a V
chin = add("chin", [(a, b, -0.0085) for a, b in ((1.6, 1.48), (-1.6, 1.48), (-1.6, 0.78), (1.6, 0.78))], [(0, 1, 2, 3)], "display")
chin.data.materials.clear()
chin.data.materials.append(mat("chin"))
uv = chin.data.uv_layers.new(name="UVMap")
for loop, co in zip(chin.data.polygons[0].loop_indices, ((1, 0), (0, 0), (0, 1), (1, 1))):
    uv.data[loop].uv = (co[0], 1 - co[1])
cam = loft("camera", 0.2, 0.2, 0.1, [(0, -0.0075)], "metal", 8, 0, sv + SH / 2 + 0.62, (False, True))
mark = add("mark", [(a, b, LID_T + 0.0105) for a, b in ((-2.4, cv + 2.4), (2.4, cv + 2.4), (2.4, cv - 2.4), (-2.4, cv - 2.4))], [(0, 1, 2, 3)], "display")
mark.data.materials.clear()
mark.data.materials.append(mat("mark"))
uv = mark.data.uv_layers.new(name="UVMap")
for loop, co in zip(mark.data.polygons[0].loop_indices, ((1, 0), (0, 0), (0, 1), (1, 1))):
    uv.data[loop].uv = (co[0], 1 - co[1])
# u,v,n -> x, arriba, atrás, y giro alrededor de la bisagra
stand = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
place = Matrix.Translation(HINGE) @ Matrix.Rotation(-TILT, 4, "X") @ stand
for ob in (shell, gasket, glass, disp, chin, cam, mark):
    ob.data.transform(place)
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.reverse_faces(bm, faces=bm.faces)       # «stand» es un espejo
    bm.to_mesh(ob.data); bm.free()
want = (Matrix.Rotation(-TILT, 3, "X") @ Vector((0, -1, 0)))
for ob, d in ((glass, want), (disp, want), (chin, want), (cam, want), (mark, -want)):
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.normal_update()
    bad = [f for f in bm.faces if f.normal.dot(d) < 0]
    bmesh.ops.reverse_faces(bm, faces=bad); bm.to_mesh(ob.data); bm.free()
# cilindro de la bisagra
prof = [(HINGE.y + 0.03 + 0.4 * math.cos(a), HINGE.z + 0.05 + 0.4 * math.sin(a)) for a in (2 * math.pi * i / 28 for i in range(28))]
n = len(prof)
vs = [(x, a, b) for x in (-13.0, 13.0) for a, b in prof]
add("barrel", vs, [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)] + [tuple(range(n)), tuple(reversed(range(n, 2 * n)))], "black")

for ob in scene.objects:
    bm = bmesh.new(); bm.from_mesh(ob.data)
    if ob.name.split(".")[0] in ("base", "lid", "barrel", "foot", "tongue", "pin", "trackpad"):
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data); bm.free()

# ---------- luces: Cycles, vista desde arriba
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.view_settings.view_transform = "Raw"
scene.render.image_settings.file_format = "OPEN_EXR"
world = scene.world = bpy.data.worlds.new("w")
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
camd = bpy.data.cameras.new("top"); camd.type = "ORTHO"; camd.clip_end = 200
top = bpy.data.objects.new("top", camd); scene.collection.objects.link(top); scene.camera = top
ground = add("ground", [(-90, -90, -7.8), (90, -90, -7.8), (90, 90, -7.8), (-90, 90, -7.8)], [(0, 1, 2, 3)], "ground")
MATS["ground"].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.75, 0.75, 0.75, 1)
lidparts = [shell, gasket, glass, disp, chin, cam, mark]
if LISO:
    lidparts.remove(chin); bpy.data.objects.remove(chin)
model = [o for o in scene.objects if o.type == "MESH" and o is not ground]
clay = bpy.data.materials.new("clay"); clay.use_nodes = True
cb = clay.node_tree.nodes["Principled BSDF"]
cb.inputs["Base Color"].default_value = (0.5, 0.5, 0.5, 1); cb.inputs["Roughness"].default_value = 1; cb.inputs["Specular IOR Level"].default_value = 0


def shoot(name, w, h, px, center=(0, 0)):
    camd.ortho_scale = max(w, h)
    top.location = (center[0], center[1], 60)
    scene.render.resolution_x, scene.render.resolution_y = px, round(px * h / w)
    scene.render.filepath = f"{OUT}/{name}.exr"
    if LISO:                                           # mismas sombras que el otro: no hace falta calcularlas
        return np.ones((8, 8), np.float32)
    bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(f"{OUT}/{name}.exr")
    im.colorspace_settings.name = "Non-Color"
    a = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(a)
    return a.reshape(im.size[1], im.size[0], 4)[::-1, :, :3].mean(-1)


for o in lidparts:                                    # la tapa hace sombra, pero no tapa la vista
    o.visible_camera = False
PX = 2048
layer = bpy.context.view_layer
layer.material_override = clay
bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1
ao = shoot("ao", *DECK, PX) / 0.5
# brillo de la pantalla
layer.material_override = None
bg.inputs[1].default_value = 0
b = MATS["display"].node_tree.nodes["Principled BSDF"]
b.inputs["Emission Color"].default_value = (1, 1, 1, 1); b.inputs["Emission Strength"].default_value = 1
for m in ("aluminium", "key", "black", "trackpad", "metal"):
    MATS[m].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.5, 0.5, 0.5, 1)
glow = shoot("glow", *DECK, 512) / 0.5
b.inputs["Emission Strength"].default_value = 0
print("ao", ao.min(), ao.max(), "glow", glow.max())


# ---------- letras del teclado (keys.jpg: el color de las teclas; la portada usa ahora teclas lisas y no lo carga)
KX, KY = 27.8, 10.8                                    # zona que cubre keys.jpg, centrada en el teclado
KC = (KB_TOP + KB_BOT) / 2
K = 4096 / KX
leg = Image.new("L", (4096, round(KY * K)), 0)
dr = ImageDraw.Draw(leg)
SYMBOLS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


ZOOM = [0, 0, 1]                                      # centro y escala (para los iconos)


def P(x, y):
    x, y = ZOOM[0] + (x - ZOOM[0]) * ZOOM[2], ZOOM[1] + (y - ZOOM[1]) * ZOOM[2]
    return ((x + KX / 2) * K, (KC + KY / 2 - y) * K)


def text(x, y, s, size, anchor="mm", font=None, bold=0.012):
    dr.text(P(x, y), s, fill=255, font=ImageFont.truetype(font or FONT, round(size * K)), anchor=anchor, stroke_width=round(bold * K), stroke_fill=255)


def tri(x, y, s, k):
    p = {"◀": ((-.6, 0), (.5, .6), (.5, -.6)), "▶": ((.6, 0), (-.5, .6), (-.5, -.6)), "▲": ((0, .6), (.6, -.5), (-.6, -.5)), "▼": ((0, -.6), (.6, .5), (-.6, .5))}[k]
    dr.polygon([P(x + a * s, y + b * s) for a, b in p], fill=255)


def icon(x, y, i):
    """Dibujos sencillos de la fila de función: brillo, reproducción, volumen…"""
    r = 0.085
    lw = round(0.04 * K)
    if i in (1, 2, 5, 6):
        s = r * (0.7 if i in (1, 5) else 1)
        dr.ellipse([*P(x - s * .55, y + s * .55), *P(x + s * .55, y - s * .55)], outline=255, width=lw)
        for a in range(8):
            c_, s_ = math.cos(a * math.pi / 4), math.sin(a * math.pi / 4)
            dr.line([P(x + c_ * s, y + s_ * s), P(x + c_ * s * 1.6, y + s_ * s * 1.6)], fill=255, width=lw)
    elif i in (3, 4):
        for a in (-1, 0, 1):
            for c_ in ((-1, 1) if i == 4 else (0,)):
                dr.rectangle([*P(x + a * 0.12 - (0.045 if i == 4 else 0.05), y + c_ * 0.06 + 0.045), *P(x + a * 0.12 + 0.045, y + c_ * 0.06 - 0.03)], outline=255, width=lw)
    elif i in (7, 8, 9):
        if i == 8:
            tri(x - 0.05, y, 0.1, "▶"); dr.rectangle([*P(x + 0.06, y + 0.06), *P(x + 0.085, y - 0.06)], fill=255); dr.rectangle([*P(x + 0.11, y + 0.06), *P(x + 0.135, y - 0.06)], fill=255)
        else:
            k = "◀" if i == 7 else "▶"
            tri(x - 0.06, y, 0.1, k); tri(x + 0.06, y, 0.1, k)
    else:
        dr.polygon([P(x - 0.12, y + 0.035), P(x - 0.07, y + 0.035), P(x, y + 0.09), P(x, y - 0.09), P(x - 0.07, y - 0.035), P(x - 0.12, y - 0.035)], fill=255)
        for j in range(i - 10):
            q = 0.05 + j * 0.05
            dr.arc([*P(x - q, y + q), *P(x + q, y - q)], -45, 45, fill=255, width=lw)


for x0, w, y0, h, label, kind in KEYS:
    cx, cy = x0 + w / 2, y0 + h / 2
    l, r_ = x0 + GAP / 2 + 0.15, x0 + w - GAP / 2 - 0.15
    if kind == "c":
        text(cx, cy, label, 0.9)
    elif kind == "two":
        text(cx, cy + 0.37, label[0], 0.6); text(cx, cy - 0.37, label[1], 0.6)
    elif kind in ("l", "r"):
        if label in ("command", "option", "control"):
            text(r_ if kind == "l" else l, y0 + h - GAP / 2 - 0.36, {"command": "⌘", "option": "⌥", "control": "⌃"}[label], 0.6, "rm" if kind == "l" else "lm", SYMBOLS, 0)
        text(l if kind == "l" else r_, y0 + GAP / 2 + 0.32, label, min(0.5, 0.5 * (w - GAP - 0.26) / (ImageFont.truetype(FONT, 100).getlength(label) / 200)), "lm" if kind == "l" else "rm", None, 0.008)
    elif kind == "arrow":
        kh = U / 2 - 0.16
        tri(cx, y0 + (GAP / 2 + kh / 2 if label != "▲" else h - GAP / 2 - kh / 2), 0.21, label)
    elif label == "esc":
        text(l, cy, "esc", 0.5, "lm", None, 0.008)
    elif label == "power":
        rr, lw = 0.2, round(0.05 * K)
        dr.arc([*P(cx - rr, cy + rr), *P(cx + rr, cy - rr)], -55, 235, fill=255, width=lw)
        dr.line([P(cx, cy + 0.27), P(cx, cy + 0.03)], fill=255, width=lw)
    else:
        i = int(label[1:])
        ZOOM[:] = [cx - 0.36, cy, 1.5]; icon(cx - 0.36, cy, i); ZOOM[:] = [0, 0, 1]
        text(cx + 0.32, cy, label, 0.42, "mm", None, 0.006)
legend = np.asarray(leg, np.float32) / 255
Image.fromarray((np.clip(ao, 0, 1) * 255 + .5).astype(np.uint8)).save(f"{OUT}/deck.jpg", quality=84, optimize=True, progressive=True)
Image.fromarray((15 + legend * 232 + .5).astype(np.uint8)).save(f"{OUT}/keys.jpg", quality=84, optimize=True, progressive=True)
g = glow / glow.max()
Image.fromarray((np.clip(g, 0, 1) * 255 + .5).astype(np.uint8)).save(f"{OUT}/glow.jpg", quality=88, optimize=True)
print("escala del brillo:", glow.max())

# ---------- sombra por vértice en lo que no se ve desde arriba (laterales y tapa)
bpy.data.objects.remove(top)
allv, allf = [], []
for o in [*model, ground]:
    k = len(allv)
    allv += [v.co.copy() for v in o.data.vertices]
    allf += [tuple(k + i for i in p.vertices) for p in o.data.polygons]
tree = BVHTree.FromPolygons(allv, allf)
DIRS = []
for i in range(160):
    u, t = (i + .5) / 160, i * 2.399963
    DIRS.append(Vector((math.sqrt(u) * math.cos(t), math.sqrt(u) * math.sin(t), math.sqrt(1 - u))))


def openness(p, n):
    q = n.to_track_quat("Z", "Y")
    s = 0.0
    for d in DIRS:
        w = q @ d
        hit = tree.ray_cast(p + n * 0.02, w, 40)
        if hit[0] is None:
            s += 1
        elif hit[2] in GROUND:
            s += 0.85
    return s / len(DIRS)


GROUND = {len(allf) - 1}
bpy.data.objects.remove(ground)
groups = {}
for o in model:
    me = o.data
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38 if o.name.startswith(("base", "lid")) else 50))
    col = me.color_attributes.new("Color", "FLOAT_COLOR", "CORNER")
    planar = me.uv_layers.get("UVMap") is None
    if planar:
        uv = me.uv_layers.new(name="UVMap")
    cache = {}
    inlid = o in lidparts
    for p in me.polygons:
        up = p.normal.z > 0.5 and not inlid
        for li in p.loop_indices:
            v = me.vertices[me.loops[li].vertex_index]
            if planar:
                uv.data[li].uv = (v.co.x / DECK[0] + .5, (v.co.z if inlid else v.co.y) / DECK[1] + .5)
            if up or o.name.startswith(("key", "hole", "trackpad")):
                c = 1.0
            else:
                k = (v.index, round(p.normal.x, 1), round(p.normal.y, 1), round(p.normal.z, 1))
                c = cache.get(k)
                if c is None:
                    c = cache[k] = 0.15 + 0.85 * openness(v.co, p.normal)
            col.data[li].color = (c, c, c, 1)
    groups.setdefault("lid" if inlid else "base", []).append(o)

# un objeto por material y pieza: pocas llamadas de dibujo
for part, obs in groups.items():
    bpy.ops.object.select_all(action="DESELECT")
    for o in obs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    bpy.ops.object.join()
    obs[0].name = obs[0].data.name = part
bpy.ops.object.select_all(action="SELECT")
print("triángulos:", sum(len(p.vertices) - 2 for o in scene.objects for p in o.data.polygons))
NAME = "mac-liso" if LISO else "mac"
bpy.ops.wm.save_as_mainfile(filepath=f"{OUT}/{NAME}.blend")
bpy.ops.export_scene.gltf(filepath=f"{OUT}/{NAME}.glb", export_format="GLB", export_yup=True, export_normals=True, export_texcoords=True,
                          export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_materials="EXPORT", export_image_format="NONE", export_animations=False,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
                          export_draco_position_quantization=14, export_draco_normal_quantization=10, export_draco_texcoord_quantization=12, export_draco_color_quantization=8)
