# Iconos al estilo actual de macOS en Catalina

[English version](README.en.md)

> **Estado: ✅ funciona, y es opcional.** Solo cambia el aspecto: pone a otras apps el **icono redondeado** de Big Sur. Se puede deshacer.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En nuestro Mac al final preferimos los iconos originales; queda aquí por si alguien lo quiere. Pone a las apps de terceros un icono con la forma redondeada ("squircle") que usa macOS desde Big Sur, sin tocar la app.

| Ficha | |
|---|---|
| Estado | ✅ Funciona (se deshizo) |
| Dificultad | Fácil |
| Origen | Solo cambia el icono; la app no se toca |
| Seguridad | Ninguno y reversible. |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

Para cambiar el icono de **una app concreta por el oficial más nuevo** (como se hizo con [Spotify](../spotify/) y [Claude Desktop](../claude-desktop/)), lo mejor es sustituir el `.icns` dentro del paquete y volver a firmar. Esta página es para cuando **no existe** un icono oficial moderno.

## Qué se puede y qué no

- **Apps de Apple** (Mail, Notas, Calendario, Fotos, Mensajes, Preferencias del Sistema, Terminal… 53 en total): **no**. En Catalina viven en un volumen de sistema de **solo lectura** protegido por **SIP**; el icono personalizado se guarda dentro de la app y el sistema no lo permite. La única vía sería desactivar SIP desde Recuperación (`csrutil disable`), que expone el Mac a malware y una actualización puede deshacerlo: no se recomienda.
- **Safari**: igual, protegido por SIP.
- **Apps de terceros**: sí, con un icono personalizado reversible. Las que son propiedad de `root` (AutoFirma, DURecorder, DisplayLink Manager…) piden contraseña de administrador.

Probado con 8 apps: Adobe Acrobat Reader, LibreOffice y The Unarchiver **ya tenían** el icono moderno. Para VLC, Android File Transfer, AutoFirma, DURecorder y DisplayLink Manager no existe versión oficial más moderna del icono, así que se generó uno: el logo original sobre fondo claro con la forma, tamaño y sombra de Big Sur (DURecorder conserva su fondo naranja, recortado).

## Paso a paso

Requisitos: el Python 2 del sistema (`/usr/bin/python`), que en Catalina trae PyObjC (`AppKit`). Pillow no está.

```bash
mkdir -p src new
# 1. Sacar el icono actual de cada app a PNG 1024
src() { a="$1"; ic=$(defaults read "/Applications/$a.app/Contents/Info" CFBundleIconFile); ic="${ic%.icns}.icns"; f="/Applications/$a.app/Contents/Resources/$ic"; sips -s format png -Z 1024 "$f" --out "src/$a.png" >/dev/null; }
for a in "Android File Transfer" AutoFirma DURecorder "DisplayLink Manager" VLC; do src "$a"; done

# 2. Generar los iconos nuevos (inset = logo dentro del squircle, con la escala; fill = rellena todo)
P=/usr/bin/python
$P mkicon.py "src/Android File Transfer.png" "new/Android File Transfer.png" inset 0.74
$P mkicon.py "src/AutoFirma.png" "new/AutoFirma.png" inset 0.68
$P mkicon.py "src/DisplayLink Manager.png" "new/DisplayLink Manager.png" inset 1.45
$P mkicon.py "src/VLC.png" "new/VLC.png" inset 0.72
$P mkicon.py "src/DURecorder.png" "new/DURecorder.png" fill 1

# 3. Aplicarlos (las de tu usuario sin contraseña; las de root, con administrador)
for a in "Android File Transfer" VLC; do $P seticon.py "new/$a.png" "/Applications/$a.app"; done
cmd=""; for a in AutoFirma DURecorder "DisplayLink Manager"; do cmd="$cmd /usr/bin/python '$PWD/seticon.py' '$PWD/new/$a.png' '/Applications/$a.app';"; done
osascript -e "do shell script \"$cmd\" with administrator privileges"

# 4. Comprobar y refrescar
for a in "Android File Transfer" VLC AutoFirma DURecorder "DisplayLink Manager"; do printf "%s: " "$a"; ls -l@ "/Applications/$a.app/Icon"$'\r' >/dev/null 2>&1 && echo "icono personalizado presente" || echo "NO"; done
killall Dock; killall Finder
```

Notas:

- Primero se intentó con JavaScript for Automation (`osascript -l JavaScript`, script [`mkicon.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/iconos-apps/mkicon.js)), pero el puente ObjC de JXA falla al crear `NSMakeRect`/`NSZeroRect`; se cambió a Python + PyObjC.
- En Catalina `NSCompositingOperationSourceOver` no existe en PyObjC: hay que usar `NSCompositeSourceOver`.
- Si la app estaba abierta, el Dock puede seguir mostrando el icono anterior hasta que la cierres y la abras.
- Si actualizas una app, puede recuperar su icono original.

## Deshacer

```bash
/usr/bin/python unseticon.py "/Applications/Android File Transfer.app" "/Applications/VLC.app"
osascript -e "do shell script \"/usr/bin/python '$PWD/unseticon.py' '/Applications/AutoFirma.app' '/Applications/DURecorder.app' '/Applications/DisplayLink Manager.app'\" with administrator privileges"
killall Dock; killall Finder
```

O a mano: selecciona la app → `⌘I` → clic en el icono pequeño de arriba a la izquierda → Suprimir.

¿Otro macOS? Mira [qué apps funcionan en cada macOS antiguo](../../mac-antiguo/).

## Preguntas frecuentes

**¿Puedo poner iconos al estilo Big Sur a las apps en macOS Catalina?**
Sí, en las apps de terceros, como icono personalizado que no modifica la app y se puede deshacer. En nuestro MacBook Pro de 2013 con 10.15.7 funcionó con el Python 2 y PyObjC que trae Catalina.

**¿Puedo cambiar los iconos de las apps de Apple en Catalina?**
No, sin desactivar SIP no. Están en el volumen del sistema de solo lectura, y no recomendamos quitar esa protección.

**¿Cómo vuelvo al icono original?**
Selecciona la app, pulsa ⌘I, haz clic en el icono pequeño de arriba y pulsa Suprimir. El unseticon.py de la guía hace lo mismo desde la Terminal.
