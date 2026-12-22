"""Dibuja con Blender los cinco objetos 3D de «Lo que hace Claude Code por ti» y los deja en assets/iconos3d.

    pip install bpy==4.5.18 pillow     (Python 3.11)
    python _tools/iconos3d/iconos.py assets/iconos3d [muestras] [objeto]

Por cada objeto: <objeto>.jpg (quieto) y <objeto>-giro.jpg (los fotogramas del giro, uno al lado de otro).
Con los colores de la marca (assets/icon.svg): ficha de grafito, objetos de plata y blanco roto, y una sola pieza en el
verde del guion bajo de /legacy_. JPG, no WebP: Safari en Catalina no abre WebP.
"""
import math
import os
import sys

import bpy
import bmesh
from mathutils import Matrix
from PIL import Image, ImageChops, ImageDraw, ImageFilter

OUT = sys.argv[1].rstrip("/")
SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
ONLY = sys.argv[3] if len(sys.argv) > 3 else None
SIZE, FRAMES, SWING = 360, 17, 42       # píxeles, fotogramas y grados a cada lado
R = math.radians

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def srgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def material(name, color, rough=.38, metal=0, coat=.25, glass=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = srgb(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    if glass:
        b.inputs["Alpha"].default_value = .28
    return m


GREEN = material("verde", "#2ea36a", .36)
INK = material("grafito", "#5b5b60", .34, .55)
LIGHT = material("gris", "#8e8e93", .42)
STEEL = material("plata", "#d9d9de", .24, 1, 0)
GLASS = material("cristal", "#e8e8ed", .05, 0, 1, True)
WHITE = material("blanco", "#f0f0f3", .45)


def finish(o, mat, bevel=.06, parent=None):
    o.data.materials.append(mat)
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width, b.segments, b.limit_method, b.angle_limit = bevel, 5, "ANGLE", R(40)
    for p in o.data.polygons:
        p.use_smooth = True
    o.modifiers.new("n", "WEIGHTED_NORMAL")
    o.parent = parent
    return o


def box(size, at, mat, root, bevel=.06, rot=(0, 0, 0)):
    me = bpy.data.meshes.new("caja")
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Diagonal((*size, 1)))
    bm.to_mesh(me)
    o = bpy.data.objects.new("caja", me)
    scene.collection.objects.link(o)
    o.location, o.rotation_euler = at, rot
    return finish(o, mat, bevel, root)


def cyl(r, h, at, mat, root, rot=(0, 0, 0), bevel=.04):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=96, location=at, rotation=rot)
    return finish(bpy.context.object, mat, bevel, root)


def torus(r, t, at, mat, root, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=t, major_segments=96, minor_segments=24, location=at, rotation=rot)
    return finish(bpy.context.object, mat, 0, root)


def tube(points, t, mat, root, cyclic=False):
    """Tubo redondo que pasa por unos puntos."""
    c = bpy.data.curves.new("tubo", "CURVE")
    c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = "3D", t, 8, True
    s = c.splines.new("POLY")
    s.points.add(len(points) - 1)
    for p, q in zip(s.points, points):
        p.co = (*q, 1)
    s.use_cyclic_u, s.use_smooth = cyclic, True
    o = bpy.data.objects.new("tubo", c)
    c.materials.append(mat)
    scene.collection.objects.link(o)
    o.parent = root
    return o


def plate(outline, depth, at, mat, root, bevel=.05, rot=(R(90), 0, 0)):
    """Silueta plana (x, y) con grosor, de pie mirando a la cámara."""
    me = bpy.data.meshes.new("placa")
    bm = bmesh.new()
    f = bm.faces.new([bm.verts.new((x, y, -depth / 2)) for x, y in outline])
    top = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=(0, 0, depth), verts=[v for v in top["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    o = bpy.data.objects.new("placa", me)
    scene.collection.objects.link(o)
    o.location, o.rotation_euler = at, rot
    return finish(o, mat, bevel, root)


def check(at, s, mat, root, t=.09):
    x, y, z = at
    pts = [(-.42, .02), (-.12, -.28), (.44, .34)]
    tube([(x + a * s, y, z + b * s) for a, b in pts], t * s, mat, root)
    for a, b in pts:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=t * s, location=(x + a * s, y, z + b * s))
        finish(bpy.context.object, mat, 0, root)


def mirar(root):            # lupa sobre la ventana de una app
    box((2.3, .16, 1.7), (-.12, .28, .12), WHITE, root, .1)
    box((2.3, .18, .34), (-.12, .27, .82), INK, root, .08)
    for i, m in enumerate((LIGHT, LIGHT, LIGHT)):
        cyl(.055, .06, (-1.08 + i * .2, .17, .82), m, root, (R(90), 0, 0), .01)
    for w, z in ((1.5, .4), (1.1, .12), (1.3, -.16)):
        box((w, .05, .1), (-1.05 + w / 2, .19, z), LIGHT, root, .02)
    box((.62, .06, .16), (-.74, .18, -.46), GREEN, root, .03)
    torus(.62, .1, (.52, -.32, -.12), STEEL, root, (R(90), 0, 0))
    cyl(.6, .05, (.52, -.32, -.12), GLASS, root, (R(90), 0, 0), .01)
    a = R(-45)
    tube([(.52 + math.cos(a) * d, -.32, -.12 + math.sin(a) * d) for d in (.68, .9)], .08, STEEL, root)
    tube([(.52 + math.cos(a) * d, -.32, -.12 + math.sin(a) * d) for d in (.9, 1.5)], .14, INK, root)


def buscar(root):           # caja abierta de la que sale la versión buena
    w = 1.7
    box((w, 1.3, .12), (0, 0, -1.02), INK, root, .04)
    for y in (-.62, .62):
        box((w, .1, 1.1), (0, y, -.5), INK, root, .04)
    for x in (-w / 2 + .05, w / 2 - .05):
        box((.1, 1.3, 1.1), (x, 0, -.5), INK, root, .04)
    box((.1, 1.2, .62), (-1.05, 0, .26), INK, root, .04, (0, R(-42), 0))
    box((.1, 1.2, .62), (1.05, 0, .26), INK, root, .04, (0, R(42), 0))
    for x, z, m, r in ((-.42, .22, LIGHT, -9), (.42, .16, LIGHT, 8), (0, .52, GREEN, 0)):
        y = .2 if m is LIGHT else -.12
        box((.86, .3, .86), (x, y, z), m, root, .17, (0, R(r), 0))
    check((0, -.31, .52), .5, WHITE, root, .12)
    box((.62, .04, .2), (0, -.68, -.55), LIGHT, root, .02)


def firma(root):            # sello con la marca de comprobado
    n = 14
    pts = []
    for i in range(n * 12):
        a = 2 * math.pi * i / (n * 12)
        r = 1.0 + .075 * math.cos(a * n)
        pts.append((r * math.cos(a), r * math.sin(a)))
    for s in (-1, 1):
        plate([(-.3, -.75), (.3, -.75), (.3, .75), (0, .5), (-.3, .75)], .1, (s * .42, .14, -.98), INK, root, .03, (R(90), R(180 + s * 16), 0))
    plate(pts, .3, (0, 0, .28), STEEL, root, .07)
    cyl(.74, .12, (0, -.17, .28), WHITE, root, (R(90), 0, 0), .04)
    check((0, -.27, .28), 1.02, GREEN, root, .1)


def bloquear(root):         # candado
    arc = [(-.52, 0, -.1), (-.52, 0, .5)] + [(.52 * math.cos(R(a)), 0, .5 + .52 * math.sin(R(a))) for a in range(174, 0, -6)] + [(.52, 0, .5), (.52, 0, -.1)]
    tube(arc, .13, STEEL, root)
    box((1.75, .72, 1.4), (0, 0, -.5), WHITE, root, .2)
    cyl(.2, .08, (0, -.37, -.38), GREEN, root, (R(90), 0, 0), .02)
    box((.15, .08, .46), (0, -.37, -.64), GREEN, root, .03)


def puente(root):           # puente colgante entre dos orillas
    box((.75, 1.15, .95), (-1.22, 0, -.78), INK, root, .08)
    box((.75, 1.15, .95), (1.22, 0, -.78), INK, root, .08)
    box((3.1, .8, .13), (0, 0, -.24), GREEN, root, .05)
    for y in (-.36, .36):
        for x in (-.72, .72):
            box((.13, .13, 1.5), (x, y, .42), LIGHT, root, .04)
        cab = lambda x: .12 + 1.98 * x * x if abs(x) <= .72 else 1.146 - (abs(x) - .72) * 1.62
        tube([(x / 20, y, cab(x / 20)) for x in range(-30, 31)], .035, STEEL, root)
        for x in (-.48, -.24, 0, .24, .48):
            tube([(x, y, -.2), (x, y, cab(x))], .016, STEEL, root)
    for x in (-.72, .72):
        box((.1, .7, .1), (x, 0, 1.02), LIGHT, root, .03)


# Luces de estudio, cámara y motor
world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = .5
for at, power, size in (((-4, -5, 6), 300, 3), ((5, -3, 2.5), 70, 4), ((1, 5, 5), 150, 3)):
    l = bpy.data.lights.new("luz", "AREA")
    l.energy, l.size = power, size
    o = bpy.data.objects.new("luz", l)
    scene.collection.objects.link(o)
    o.location = at
    o.rotation_euler = (-o.location).to_track_quat("-Z", "Y").to_euler()
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
scene.collection.objects.link(cam)
cam.location = (0, -9.2, 3.1)
cam.rotation_euler = (-cam.location).to_track_quat("-Z", "Y").to_euler()
cam.data.lens = 82
scene.camera = cam
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -1.32))
floor = bpy.context.object
floor.is_shadow_catcher = True
scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 5
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = SIZE
scene.render.use_persistent_data = True
scene.view_settings.view_transform = "Standard"

os.makedirs(OUT, exist_ok=True)
tile = Image.new("RGB", (1, SIZE))         # el degradado del icono: #1d1d1f arriba, #3a3a3c abajo
for y in range(SIZE):
    k = y / (SIZE - 1)
    tile.putpixel((0, y), tuple(round(a + (b - a) * k) for a, b in ((0x1d, 0x3a), (0x1d, 0x3a), (0x1f, 0x3c))))
fade = Image.new("L", (SIZE, SIZE), 0)      # la sombra del suelo se apaga antes de llegar al borde
ImageDraw.Draw(fade).ellipse((14, 14, SIZE - 14, SIZE - 14), fill=255)
fade = fade.filter(ImageFilter.GaussianBlur(9))
for name, make in (("mirar", mirar), ("buscar", buscar), ("firma", firma), ("bloquear", bloquear), ("puente", puente)):
    if ONLY and name not in ONLY.split(","):
        continue
    root = bpy.data.objects.new(name, None)
    scene.collection.objects.link(root)
    make(root)
    strip = tile.resize((SIZE * FRAMES, SIZE))
    steps = [FRAMES // 2 - 3] if os.environ.get("PRUEBA") else range(FRAMES)
    for f in steps:
        root.rotation_euler = (0, 0, R(-SWING + 2 * SWING * f / (FRAMES - 1)))
        scene.render.filepath = f"/tmp/{name}-{f}.png"
        bpy.ops.render.render(write_still=True)
        im = Image.open(scene.render.filepath).convert("RGBA")
        solid = im.getchannel("A").point(lambda a: 255 if a > 252 else 0)      # el objeto; lo demás es sombra
        strip.paste(im.convert("RGB"), (f * SIZE, 0), ImageChops.lighter(solid, ImageChops.multiply(im.getchannel("A"), fade)))
        if f == FRAMES // 2 - 3:      # quieto: un poco girado, para que se vea el volumen
            strip.crop((f * SIZE, 0, (f + 1) * SIZE, SIZE)).save(f"{OUT}/{name}.jpg", quality=86, optimize=True, progressive=True)
    if len(steps) > 1:
        strip.save(f"{OUT}/{name}-giro.jpg", quality=80, optimize=True, progressive=True)
    for o in list(root.children):
        bpy.data.objects.remove(o, do_unlink=True)
