# Spotify en macOS 10.15 Catalina

[English version](README.en.md) · ¿Otro macOS? Mira [la última Spotify para cada macOS](../../mac-antiguo/spotify/)

> **Estado: ✅ funciona.** Spotify **1.2.37.701**, la última que abre en Catalina. Se instala **arrastrándola a Aplicaciones**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Funciona (instalado y arrancando; el inicio de sesión depende de que Spotify no bloquee esta versión en el futuro). Spotify **1.2.37.701**, la última versión que funciona en Catalina, con el **icono nuevo si lo quieres** (es opcional) y compatible con **Alexa / Echo** vía Spotify Connect.

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Baja con el `.dmg` · media con el script (firma ad-hoc) |
| Origen | Versión antigua oficial (firma de Spotify comprobada), copia del CDN de Spotify en el Internet Archive |
| Seguridad | Sin actualizaciones de seguridad; Spotify puede bloquear la versión. El script la vuelve a firmar ad-hoc. |
| Versión que funciona | **1.2.37.701** (`LSMinimumSystemVersion` 10.15.0, Intel x86_64, firmada por Spotify, equipo `2FNC3A47ZF`, sellada el 3 de mayo de 2024) |
| No funciona | 1.2.38.720 en adelante (piden macOS 11; la actual 1.3.11 pide macOS 13) |
| Icono | El original. El nuevo (cuadrado negro con el logo verde) es **opcional** |
| Scripts | [`instalar-spotify-catalina.sh`](instalar-spotify-catalina.sh) · [`quitar-aviso-sistema-spotify.sh`](quitar-aviso-sistema-spotify.sh) (solo el aviso de sistema desactualizado) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## Instalación rápida

**Lo más fácil, arrastrando la app:** descarga con Firefox el [**`Spotify-10.15.dmg` original de Spotify**](https://web.archive.org/web/20240823123425id_/https://download.scdn.co/Spotify-10.15.dmg), ábrelo y arrastra **Spotify** a **Aplicaciones**. Antes de abrir Spotify, pega esto en Terminal para que no se actualice a una versión que ya no abre:

```bash
U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
mkdir -p "$U" && chflags uchg "$U"
```

Es el instalador que Spotify tenía para Catalina: trae la 1.2.37.701 y conserva su firma completa (equipo `2FNC3A47ZF`, SHA-256 `9c09ba57ea646e49a094e2982930ff02186dd54b273989e7a87b2187dc2e412b`). El Internet Archive va lento: puede tardar 20 minutos.

**O con el script**, que hace lo mismo y además quita el aviso de sistema desactualizado:

```bash
curl -fsSLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/macos-catalina/spotify/instalar-spotify-catalina.sh
bash instalar-spotify-catalina.sh
```

> **El icono nuevo es opcional.** El script te lo pregunta antes de empezar. Si pulsas Intro, se queda el icono de siempre; si escribes `s`, pone el nuevo. Spotify funciona exactamente igual con los dos.

Si quieres leer el script antes de ejecutarlo, para antes de la línea que lo ejecuta y escribe `less instalar-spotify-catalina.sh` (sales con `q`).

**Comprobación:** abre Spotify y ve a Spotify → Acerca de Spotify: debe decir **1.2.37.701**. Si tenías otra versión instalada, el script la mueve a la Papelera antes de instalar. Para empezar de cero (por ejemplo, tras probar otros instaladores), ejecuta antes los comandos de [Revertir](#revertir).

## El problema

- El instalador actual (`https://download.scdn.co/Spotify.dmg`, versión **1.3.11.2657**) exige **macOS 13.0** (`LSMinimumSystemVersion` 13.0, `minos 13.0`, SDK 27). Enlaza `UniformTypeIdentifiers.framework` (macOS 11+) y un Chromium Embedded Framework moderno: **no es portable** con dylibs puente como Claude Code (aquí el problema es el motor del navegador entero, no unos pocos símbolos).
- En Catalina el instalador oficial dice "Unsupported Platform".
- Las versiones antiguas ya no se pueden descargar del CDN de Spotify: `upgrade.scdn.co` devuelve **403 Forbidden** para todos los `.tbz` (también con el User-Agent de Spotify).
- El `Spotify-10.15.dmg` oficial **ya no está en la web de Spotify** (error 404), pero queda la copia del Internet Archive enlazada arriba. Desconfía de los que ofrecen otras webs.

## La solución

Versión máxima por sistema (tabla de SpotX-Bash, confirmada mirando los binarios):

| macOS | Última versión de Spotify |
|---|---|
| OS X 10.11 / macOS 10.12 | 1.1.89.862 |
| macOS 10.13 / 10.14 | 1.2.20.1218 |
| **macOS 10.15** | **1.2.37.701** |
| macOS 11 | 1.2.66.447 |
| macOS 12 | 1.2.98.301 |

Comprobado aquí:

| Versión | `LSMinimumSystemVersion` | Notas |
|---|---|---|
| 1.2.37.701 | 10.15.0 | ✅ la buena |
| 1.2.38.720 | 11.0.0 | binario `minos 11.0`, enlaza `UniformTypeIdentifiers` |
| 1.2.39.578 | 11.0.0 | |
| 1.3.11.2657 | 13.0 | la actual (diciembre de 2026) |

La URL oficial de la 1.2.37.701 (de la lista de [TBZify](https://github.com/jetfir3/TBZify)) es:

```
https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz
```

Ya da 403, pero el Internet Archive la guardó (snapshots `20250207073218` y `20260131143352`). Se descarga **el archivo original** añadiendo `id_` al timestamp:

```bash
curl -s 'https://archive.org/wayback/available?url=upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz'
curl -fL -o sp.tbz 'https://web.archive.org/web/20250207073218id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz'
```

Que sea una copia no importa: la firma de código de Spotify demuestra que los binarios no se han tocado (ver paso 2).

## Paso a paso (lo que hace el script)

### 1. Descargar y extraer

```bash
mkdir -p Spotify.app
tar -xpf sp.tbz -C Spotify.app      # el .tbz trae directamente Contents/
```

### 2. Comprobar la firma

```bash
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' Spotify.app/Contents/Info.plist
# 1.2.37.701.ge66eb7bc
# 10.15.0
codesign -dvv Spotify.app 2>&1 | grep -E "Authority|TeamIdentifier|Timestamp"
# Authority=Developer ID Application: Spotify (2FNC3A47ZF)
# Authority=Developer ID Certification Authority
# Authority=Apple Root CA
# Timestamp=3 May 2024 at 19:38:05
# TeamIdentifier=2FNC3A47ZF
for f in Spotify.app/Contents/Frameworks/*.app; do codesign --verify --strict "$f" && echo "OK $f"; done
```

Los helpers (`Spotify Helper`, `(GPU)`, `(Plugin)`, `(Renderer)`) y `sp_relauncher` verifican **OK**. Lo que falla es esto:

```
Spotify.app: code object is not signed at all
In subcomponent: …/Contents/MacOS/Spotify.sig
```

`Contents/MacOS/Spotify.sig` y `Chromium Embedded Framework.framework/Chromium Embedded Framework.sig` son archivos de datos que Spotify **firma guardando la firma en atributos extendidos**. El formato `.tbz` del actualizador no lleva esos atributos, así que al extraer quedan "sin firmar". **No los borres**: están sellados en `CodeResources` (con cdhash) y si faltan la verificación dice `a sealed resource is missing or invalid`.

### 3. Icono nuevo (opcional)

**Puedes saltarte este paso**: solo cambia el dibujo y Spotify funciona igual con el icono de siempre.

La versión actual trae `Contents/Resources/AppIcon.icns` (y `Assets.car`); la 1.2.37 usa `Contents/Resources/Icon.icns` (el círculo verde antiguo). Se convierte el nuevo a `.icns` completo (le falta el tamaño 256×256 a 1x) y se pone en lugar del antiguo:

```bash
hdiutil attach -nobrowse -readonly -mountpoint ./mnt Spotify.dmg
iconutil -c iconset ./mnt/Spotify.app/Contents/Resources/AppIcon.icns -o new.iconset
sips -z 256 256 new.iconset/icon_512x512.png --out new.iconset/icon_256x256.png
iconutil -c icns new.iconset -o Spotify-new.icns
cp Spotify-new.icns Spotify.app/Contents/Resources/Icon.icns
```

### 4. Instalar y volver a firmar

Por los `.sig` sin atributos (y por el icono, si lo has cambiado), la firma original ya no vale. Se firma ad-hoc (lo mismo que hacen herramientas como SpotX):

```bash
ditto Spotify.app /Applications/Spotify.app
codesign --force --deep --sign - /Applications/Spotify.app
codesign --verify --deep --strict -v /Applications/Spotify.app
# valid on disk · satisfies its Designated Requirement
xattr -dr com.apple.quarantine /Applications/Spotify.app
```

(El `xattr` puede dar `Permission denied` en `gpu_shader_cache.bin`; es de solo lectura y no lleva cuarentena, no pasa nada.)

### 5. Bloquear las actualizaciones

Si Spotify se actualiza solo, pasará a una versión que no abre en Catalina. El actualizador descarga en `PersistentCache/Update`; se deja esa carpeta bloqueada:

```bash
U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
mkdir -p "$U" && chflags uchg "$U"
ls -ldO "$U"     # debe mostrar "uchg"
```

Para desbloquearla: `chflags nouchg "$U"`.

### 6. Abrir

```bash
open -a /Applications/Spotify.app
```

Al arrancar crea `~/Library/Application Support/Spotify/prefs` con `app.last-launched-version="1.2.37.701.ge66eb7bc"` y descarga `WidevineCdm` en `~/Library/Caches/com.spotify.client`.

## Quitar el aviso «Tu sistema operativo está desactualizado»

Al abrir esta versión en Catalina, Spotify puede mostrar una ventana morada: **«Tu sistema operativo está desactualizado»**, con los botones *Más información* y *Cerrar*. Vuelve a salir cada vez que abres la app.

**Arreglo:** el script de instalación ya lo quita. Si ya tenías Spotify instalado, ejecuta solo este:

```bash
curl -fsSLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/macos-catalina/spotify/quitar-aviso-sistema-spotify.sh
bash quitar-aviso-sistema-spotify.sh
```

**Qué hace:** ese aviso no viene escrito en la app; Spotify lo pide a su servidor al arrancar (mensaje `app:deprecation:start`) cuando tu cuenta marca la versión como antigua (`client-deprecated`). El script cierra Spotify, guarda una copia (`xpui.spa.bak`), desactiva **solo** esa petición dentro de `Contents/Resources/Apps/xpui.spa` y vuelve a firmar la app. No toca anuncios, Premium ni nada más. Si una versión distinta de Spotify no coincide, el script no cambia nada.

**Deshacerlo:**

```bash
A=/Applications/Spotify.app/Contents/Resources/Apps
cp "$A/xpui.spa.bak" "$A/xpui.spa" && codesign --force --deep --sign - /Applications/Spotify.app
```

## ¿App, reproductor web u OpenCore?

| | App 1.2.37.701 (esta guía) | Reproductor web | Actualizar macOS con OpenCore |
|---|---|---|---|
| Instalación | Un script, unos minutos | Nada | Larga; cambia el arranque del Mac |
| Escuchar sin conexión (Premium) | ✅ Sí | ❌ No | ✅ Sí |
| Teclas multimedia, icono en el Dock, ventana propia | ✅ Sí | Según el navegador | ✅ Sí |
| Spotify Connect (Alexa, Echo, altavoces) | ✅ Sí | ✅ Sí | ✅ Sí |
| Parches de seguridad | ❌ No (versión antigua) | ✅ Con el Firefox actual | Depende del modelo |
| Riesgo | Spotify puede bloquear la versión algún día | Ninguno | El Mac puede dejar de arrancar si algo falla |

**Si quieres la app de verdad** (descargas, teclas, ventana propia), esta guía la instala en unos minutos sin tocar el sistema. **OpenCore Legacy Patcher** instala un macOS que Apple no admite en tu Mac y modifica su arranque; en muchos modelos además parchea el sistema. Para usar una app no hace falta, y esta web no lo recomienda.

> **Más apps actuales en tu Catalina:** [Chrome 159](../chrome-actual/), [Discord](../discord-actual/), [la app de ChatGPT](../chatgpt-actual/), [WhatsApp](../whatsapp/) y [todas las demás](../).

## Alexa / Echo Dot

Hay dos formas:

1. **Spotify Connect (recomendada).** Inicia sesión en Spotify. En la app **Alexa** del móvil: Ajustes → Música y pódcasts → **vincular Spotify** y ponerlo como servicio predeterminado. Desde entonces, el botón **Dispositivos** de Spotify en el Mac muestra tu Echo y puedes mandarle la música. También: "Alexa, pon … en Spotify".
2. **Bluetooth.** Si el Echo Dot está emparejado por Bluetooth con el Mac pero el sonido sigue saliendo por el portátil: Preferencias del Sistema → Sonido → Salida → **Echo Dot** (o `Option` + clic en el icono de volumen). Ver [`../echo-dot-alexa`](../echo-dot-alexa/).

## Qué puede romperlo

- Spotify **desactiva cada cierto tiempo las versiones muy antiguas** (en mayo de 2023 cortó todo lo anterior a cierta versión). Si un día no deja iniciar sesión, habrá que buscar otra versión que funcione entonces.
- Si borras el bloqueo del paso 5, se actualizará a una versión que no abre.

## Revertir

```bash
chflags nouchg "$HOME/Library/Application Support/Spotify/PersistentCache/Update"
rm -rf /Applications/Spotify.app "$HOME/Library/Application Support/Spotify" "$HOME/Library/Caches/com.spotify.client"
```

## Fuentes

- [SpotX-Bash FAQ: versión máxima por macOS](https://github.com/SpotX-Official/SpotX-Bash/wiki/SpotX%E2%80%90Bash-FAQ)
- [Cronología de versiones de Spotify (SpotX-Bash)](https://github.com/SpotX-Official/SpotX-Bash/wiki/Spotify-Desktop-Client-Version-Timeline): "v1.2.37.701 — The last version of Spotify to work with macOS 10.15"
- [TBZify `examples.txt`](https://github.com/jetfir3/TBZify): lista de URLs oficiales `upgrade.scdn.co`
- [Comunidad de Spotify: Catalina 10.15.7](https://community.spotify.com/t5/Desktop-Mac/Cant-download-Spotify-on-Mac-OS-10-15-7/td-p/6993828)

<details class="ficha" markdown="1">
<summary>Más apps para tu macOS</summary>

[Navegadores](../../mac-antiguo/navegadores/) · [Safari](../../mac-antiguo/safari/) · [WhatsApp](../../mac-antiguo/whatsapp/) · [Office](../../mac-antiguo/office/) · [Discord](../../mac-antiguo/discord/) · [Zoom](../../mac-antiguo/zoom/) · [ChatGPT en Mac Intel](../../mac-antiguo/chatgpt-intel/) · [Photoshop](../../mac-antiguo/photoshop/) · [Microsoft Teams](../../mac-antiguo/teams/) · [Slack](../../mac-antiguo/slack/) · [Steam](../../mac-antiguo/steam/) · [Minecraft](../../mac-antiguo/minecraft/) · [OBS Studio](../../mac-antiguo/obs/) · [VLC](../../mac-antiguo/vlc/) · [Notion](../../mac-antiguo/notion/) · [1Password y Bitwarden](../../mac-antiguo/1password-bitwarden/) · [Dropbox y Google Drive](../../mac-antiguo/dropbox-google-drive/) · [todas las demás](../../mac-antiguo/).

</details>

## Preguntas frecuentes

**¿Cómo quito el aviso «Tu sistema operativo está desactualizado» de Spotify?**
Ejecuta [`quitar-aviso-sistema-spotify.sh`](quitar-aviso-sistema-spotify.sh). Desactiva solo esa ventana, guarda una copia para deshacerlo y no toca nada más. El script de instalación ya lo hace.

**¿Cuál es la última versión de Spotify para macOS Catalina?**
Spotify 1.2.37.701. La 1.2.38.720 y posteriores piden macOS 11, y la actual 1.3.11 pide macOS 13. Para otros sistemas: 1.2.20.1218 en High Sierra y Mojave, 1.2.66.447 en Big Sur y 1.2.98.301 en Monterey.

**¿Dónde descargo Spotify 1.2.37.701?**
El servidor de Spotify ya da error 403 con las versiones antiguas, pero el Internet Archive guardó una copia del archivo original de la CDN de Spotify. El [script](instalar-spotify-catalina.sh) la descarga y comprueba la firma de código de Spotify, que demuestra que la app no se ha tocado.

**¿Funciona con Alexa y Echo?**
Sí. Spotify Connect funciona, así que puedes reproducir en un Echo Dot desde la app del Mac.

**¿Seguirá funcionando?**
Hoy se instala y arranca. Spotify podría bloquear el inicio de sesión de versiones antiguas en algún momento, y esta guía lo dirá si pasa.

**¿Hay un Spotify-10.15.dmg oficial?**
Sí. Spotify lo tuvo en su servidor (download.scdn.co) y el Internet Archive guardó una copia en agosto de 2024, enlazada al principio de esta guía. Lo hemos descargado y comprobado: trae la 1.2.37.701, pide macOS 10.15 y conserva la firma completa de Spotify (equipo 2FNC3A47ZF).

**¿Funciona el reproductor web de Spotify en Catalina?**
Debería: Spotify admite Firefox, y el Firefox actual sigue teniendo versiones para macOS 10.15. Nosotros usamos la app de escritorio. Sirve para escuchar sin instalar nada, pero no descarga canciones para escuchar sin conexión.

**¿Es mejor el reproductor web o la app antigua?**
El reproductor web no necesita instalación, pero no descarga canciones para escuchar sin conexión y depende del navegador. La app 1.2.37.701 sí descarga, tiene teclas multimedia y ventana propia, a cambio de no recibir parches. La tabla de arriba lo compara.
