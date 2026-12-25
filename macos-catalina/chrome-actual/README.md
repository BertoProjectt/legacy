# Google Chrome actual (159) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Solo quieres el último Chrome oficial sin parches? Es el 128: ver [Chrome y Firefox en Mac antiguo](../../mac-antiguo/navegadores/)

> **Estado: ✅ funciona, sin aceleración GPU.** El Chrome de hoy en Catalina, **al lado del tuyo** y sin tocarlo.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Google dejó de dar Chrome para Catalina en la versión 128 ([descarga oficial](../../mac-antiguo/navegadores/#descargar-chrome-128-138-150-o-116-desde-google)), y el Chrome actual pide **macOS 13 Ventura**. Estos scripts descargan el Chrome oficial de Google y lo adaptan **en tu Mac**: bajan la versión mínima, añaden las funciones de macOS 11–14 que le faltan (dylibs puente), arreglan el sandbox para 10.15 y lo firman en local. Te queda **«Google Chrome Actual»** al lado de tu Chrome de siempre, con perfil propio y sin actualizador.

| Ficha | |
|---|---|
| Estado | ✅ Chrome 159.0.8154.108 abre webs, guarda la sesión y reproduce vídeo (YouTube incluido) · ⚠️ sin GPU: todo se dibuja por software |
| Dificultad | Media: dos scripts. Compila dylibs puente, parchea el binario y firma en local (necesita Command Line Tools) |
| Origen | `googlechrome.dmg` oficial de `dl.google.com`, con la firma de Google (Team ID `EQHXZ8M8AV`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | El sandbox de Chrome **sigue activo** (se corrigen dos reglas para 10.15). Pierde la firma de Google. **No se actualiza solo**: para tener los parches de seguridad, vuelve a ejecutar `build.sh`. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

- **Chrome 128** fue el último para macOS 10.15. Funciona, pero ya no recibe parches de seguridad y cada vez más webs lo dan por antiguo.
- El **Chrome actual** pide macOS 13. Con el instalador oficial en Catalina, el Finder dice «no se puede abrir» y, desde la terminal, sale `dyld: Symbol not found`.

Al binario le faltan algo menos de un centenar de funciones de macOS 11–14 (CoreText, CoreMIDI, VideoToolbox, AppKit, Metal, `sysctl` nuevos…). Su sandbox, además, usa dos operaciones que el kernel de 10.15 no conoce.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 3 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/chrome-actual
bash build.sh                 # unos 5 minutos -> dist/Google Chrome Actual.app
bash install.sh               # -> /Applications/Google Chrome Actual.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh` (sales con `q`).

Abre **Google Chrome Actual** desde Aplicaciones. La primera vez, macOS puede preguntarte si deja guardar la clave «ChrAct Safe Storage» en el llavero: es la clave con la que Chrome cifra sus contraseñas y cookies. Pulsa **Permitir siempre**.

Tu Chrome normal y su perfil no se tocan. Este usa `~/Library/Application Support/ChromeActual`.

## Qué hace `build.sh`

1. **Comprueba** con `codesign` que el `.dmg` es de Google (`EQHXZ8M8AV`) y copia solo la parte Intel (`ditto --arch x86_64`).
2. **Quita el actualizador** (`GoogleUpdater.app` y `LaunchServices`): si no, se «actualizaría» a una versión sin parchear que no abre.
3. **Perfil, llavero y sandbox** (`tools/patchstr.py`, cambiando cadenas de la misma longitud en el binario):
   - `Google/Chrome` → `ChromeActual`: perfil propio.
   - `Chrome Safe Storage` → `ChrAct Safe Storage`: clave propia en el llavero.
   - En el perfil SBPL del sandbox de la GPU, `iokit-open-service` e `iokit-open-user-client` (operaciones de macOS 11+) pasan a `iokit-open`. Sin esto, el proceso GPU muere con `unbound variable iokit-open-service`.
4. **Dylibs puente** (`compat/`): 19 librerías que reexportan las del sistema y añaden lo que falta, por ejemplo:
   - `ct.c`: `CTFontCopyVariationAxesInternal`.
   - `midi.c`: la API MIDI 2.0.
   - `laui.m`: `LAAuthenticationView`.
   - `sys.c`: `task_create_identity_token` y los `sysctl` `hw.perflevel*`, `kern.memorystatus_level`…
   - `appkit.m` y `metal.m`: métodos de macOS 11–14.
5. **Reenlaza** cada Mach-O con `install_name_tool` y baja el `minos` a 10.15 (`tools/setminos.py`, `tools/relink.py`).
6. **Lanzador** (`compat/launcher.c`): un ejecutable mínimo que arranca Chrome con `--disable-features=MacWebContentsOcclusion`. En 10.15, el detector de oclusión de Chrome 159 cree que la ventana está tapada y congela `requestAnimationFrame` y el vídeo (YouTube se quedaba en la rueda de carga).
7. **Firma** cada Mach-O y luego la app (identidad local «Claude Port Local Signing» o *ad hoc*).

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Abrir webs (Wikipedia, Google, GitHub…) con el sandbox activo | ✅ |
| `chrome://version` muestra «macOS 10.15.7» | ✅ |
| Guardar la sesión: cookies y `localStorage` siguen ahí tras cerrar y abrir | ✅ |
| Vídeo MP4/H.264, WebM/VP9 y AV1, también por MSE | ✅ |
| **YouTube** | ✅ reproduce (prueba: 25 s seguidos sin cortes) |
| Aceleración GPU (WebGL, WebGPU, vídeo por hardware) | ❌ El ANGLE/Metal de Chrome 159 no arranca con el Metal de 10.15 (`GLDisplayEGL::Initialize failed`). Va todo por software: fluido, pero gasta más CPU |
| Actualización automática | 🚫 quitada a propósito |

## Problemas que vimos y cómo se arreglaron

| Error | Causa | Arreglo |
|---|---|---|
| `dyld: Symbol not found: _CTFontCopyVariationAxesInternal` | Función de macOS 13 | `compat/ct.c` |
| Se cuelga al arrancar | Un `sysctl` emulado llamaba a `dlopen` dentro de un inicializador | Llamadas directas `__sysctlbyname` y `__sysctl` |
| `unbound variable iokit-open-service` y el proceso GPU muere | Regla SBPL de macOS 11+ | Cambiada a `iokit-open` en el binario |
| Avisos del llavero que no se van | El Chrome de prueba pedía la clave del Chrome normal | Clave propia «ChrAct Safe Storage»; las pruebas, con `--use-mock-keychain` |
| YouTube y las animaciones congeladas (`requestAnimationFrame` a 0 fps) | Falso positivo del detector de oclusión | Lanzador con `--disable-features=MacWebContentsOcclusion` |
| `Requested GL implementation (gl=egl-angle,angle=opengl) not found` | Chrome 159 ya no trae ANGLE sobre OpenGL | Sin arreglo: se queda en software |

## Desinstalar

```bash
mv "/Applications/Google Chrome Actual.app" ~/.Trash/
# Opcional, borra también su perfil:
mv "$HOME/Library/Application Support/ChromeActual" ~/.Trash/
```

La clave «ChrAct Safe Storage» se puede borrar desde Acceso a Llaveros.

## ¿Otro macOS?

En macOS 11 y 12 hacen falta menos dylibs y probablemente tampoco el cambio del sandbox. Sigue [la guía para adaptar](../../mac-antiguo/adaptar/). En macOS 13 o posterior, el Chrome oficial se instala tal cual.

## Preguntas frecuentes

**¿Se puede tener el Chrome más reciente en macOS Catalina?**
Sí. El último Chrome oficial para Catalina es el 128, pero los scripts de esta carpeta adaptan en tu Mac el Chrome actual (159), que pide macOS 13: le bajan la versión mínima, le añaden las funciones que faltan con dylibs puente, arreglan el sandbox y lo firman en local. Probado en un MacBook Pro de 2013 con macOS 10.15.7.

**¿Funciona YouTube?**
Sí, reproduce con normalidad, aunque el vídeo se decodifica por software y gasta más CPU que en el Chrome 128, que sí usa la GPU.

**¿Es seguro?**
El Chrome que se usa es el oficial de Google, con la firma comprobada antes de tocarlo, y el sandbox sigue activo. Lo que pierde es la firma de Google y la actualización automática. Para tener los parches de seguridad, vuelve a ejecutar `build.sh` cuando salga una versión nueva.

**¿Pierdo mi Chrome de siempre o sus datos?**
No. Se instala aparte como «Google Chrome Actual», con su propio perfil y su propia clave en el llavero.

**¿Por qué no usa la tarjeta gráfica?**
El motor gráfico de Chrome 159 (ANGLE sobre Metal) necesita funciones de Metal que Catalina no tiene, y Google ya ha quitado el motor sobre OpenGL. Chrome detecta el fallo y dibuja todo por software.
