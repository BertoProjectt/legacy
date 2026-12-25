# Monitor DisplayLink (USB) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ⚠️ funciona, con tirones.** Un monitor USB a **1920×1080 y 60 Hz** con DisplayLink Manager 1.4.0.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Monitor ASUS MB169B+ (portátil de 15,6") por USB 3 con DisplayLink Manager 1.4.0: va a 1920×1080 a 60 Hz, pero el ratón y el movimiento se notan "a 24 fps" cuando la CPU está ocupada.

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

</details>

¿Otro macOS? Mira [el driver de DisplayLink para cada macOS](../../mac-antiguo/displaylink/), con la huella SHA-256 de cada instalador oficial.

> **Si necesitas la tapa cerrada:** las notas oficiales de la 1.4 dicen que en los Mac Intel no hay modo con la tapa cerrada («clamshell»). Para eso, la nota de soporte que acompaña a estos drivers recomienda en Catalina el driver clásico **DisplayLink 5.2.5** (sin probar por nosotros).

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

## Preguntas frecuentes

**¿Qué driver de DisplayLink va en macOS Catalina?**
DisplayLink Manager 1.4.0 (120), que pide macOS 10.15. Es el que probamos en un MacBook Pro de 2013 con 10.15.7 y un monitor USB ASUS MB169B+.

**¿Por qué el monitor DisplayLink va a tirones en un Mac antiguo?**
DisplayLink comprime la imagen con la CPU y la manda por USB. Con un procesador de doble núcleo de 2013, cuando la CPU está ocupada el ratón y el movimiento se notan a saltos, aunque el monitor vaya a 60 Hz.

**¿Cómo veo a cuántos Hz va el monitor DisplayLink?**
system_profiler no lo lista. Usa el pequeño script de Swift de esta guía, que pregunta a CoreGraphics la resolución y los Hz de cada pantalla.

**¿Funciona con la tapa del portátil cerrada?**
Con DisplayLink Manager 1.4 no: sus notas dicen que en los Mac Intel no hay modo con la tapa cerrada. El driver clásico 5.2.5 sí lo tenía.
