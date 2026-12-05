# Monitor DisplayLink (USB) en macOS 10.15 Catalina

🇬🇧 [English version](README.en.md)

> **Estado: ⚠️ funciona, con tirones.** Monitor ASUS MB169B+ (portátil de 15,6") por USB 3 con DisplayLink Manager 1.4.0: va a 1920×1080 a 60 Hz, pero el ratón y el movimiento se notan "a 24 fps" cuando la CPU está ocupada.

| Ficha | |
|---|---|
| Estado | ⚠️ Funciona, con tirones |
| Dificultad | Fácil |
| Origen | Driver oficial DisplayLink Manager 1.4.0 |
| Seguridad | Pide permiso de grabación de pantalla, como en cualquier Mac. |
| Driver | DisplayLink Manager **1.4.0 (120)**, `LSMinimumSystemVersion` 10.15 |
| Monitor | ASUS MB169B+ (USB, `Vendor ID 0x17e9` DisplayLink (UK) Ltd., `Product ID 0xff0b`) |
| Mac | Intel Core i5-4278U 2,6 GHz (doble núcleo), 8 GB, Intel Iris |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

## Ver a cuántos Hz va de verdad

`system_profiler SPDisplaysDataType` **no lista** los monitores DisplayLink. Para verlos, CoreGraphics con Swift (viene con las Command Line Tools):

```bash
cat > /tmp/hz.swift <<'EOF'
import CoreGraphics
var n: UInt32 = 0; CGGetOnlineDisplayList(16, nil, &n)
var ids = [CGDirectDisplayID](repeating: 0, count: Int(n)); CGGetOnlineDisplayList(n, &ids, &n)
for d in ids { if let m = CGDisplayCopyDisplayMode(d) { print(d, CGDisplayIsBuiltin(d) != 0 ? "interna" : "externa", m.width, "x", m.height, m.refreshRate, "Hz") } }
EOF
swift /tmp/hz.swift
# 69731840 interna 1280 x 800 0.0 Hz
# 4128835 externa 1920 x 1080 60.0 Hz
```

Y el adaptador por USB:

```bash
system_profiler SPUSBDataType | grep -i -B12 "0x17e9"
```

## Por qué va a tirones

Con DisplayLink, el **procesador** comprime cada fotograma y lo manda por USB. Con un i5 de doble núcleo y el navegador usando casi toda la CPU, el monitor externo y el ratón van a saltos. El panel ya va a su máximo (60 Hz).

## Qué hacer (de más a menos efecto)

1. **Cerrar pestañas pesadas** del navegador (vídeos, webs con animaciones). Safari suele gastar menos que Firefox en este Mac.
2. **Preferencias del Sistema → Accesibilidad → Pantalla:** activar «Reducir transparencia» y «Reducir movimiento». Desde la terminal **no se puede**:
   ```
   defaults write com.apple.universalaccess reduceTransparency -bool true
   Could not write domain com.apple.universalaccess; exiting
   ```
3. **Actualizar DisplayLink Manager** a la versión más reciente compatible con 10.15 (displaylink.com).
4. **Conectarlo directo** al puerto USB 3 del Mac, sin hub ni alargador.
5. Usar ese monitor para cosas estáticas (documentos, chat) y dejar vídeo y animaciones en la pantalla del portátil.
6. Para 60 fps reales: un monitor por **Thunderbolt / Mini DisplayPort**, que este Mac sí tiene.
