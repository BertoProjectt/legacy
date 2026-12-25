# VS Code actual (1.151) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Prefieres una versión antigua sin parches? Ver [VS Code 1.94/1.97](../vscode/)

> **Estado: ✅ funciona.** El VS Code de hoy, **adaptado en tu Mac**, con la extensión de Claude Code 2.x.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El VS Code actual pide **macOS 12 Monterey** (su Electron 43 está compilado para macOS 12). Estos scripts descargan el VS Code oficial de Microsoft y lo adaptan **en tu Mac** a Catalina: le bajan la versión mínima, le añaden las funciones del sistema que le faltan (dylibs puente) y lo firman en local. Te queda **«Visual Studio Code»** en Aplicaciones, ya sin el viejo 1.97, con la **extensión Claude Code 2.x** y su binario nativo funcionando.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ VS Code 1.151.0 · Electron 43.8.13 · Chromium 150 · extensión Claude Code 2.1.350 |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | VS Code oficial de Microsoft (`update.code.visualstudio.com`), con la firma de Microsoft (Team ID `UBF8T346G9`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Microsoft (se firma en tu Mac). Sin actualización automática. No toca SIP, Gatekeeper ni el sistema: todo va dentro de la app |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

Desde la 1.98 aproximadamente, VS Code pide macOS 11 y, desde hace poco, macOS 12. En Catalina, el instalador oficial ni siquiera abre: «Necesitas macOS 12.0 o posterior». Tampoco funciona la **extensión Claude Code 2.x**, porque trae un binario nativo compilado para macOS 13.

Pero no hace falta actualizar macOS. Al binario solo le faltan unas decenas de funciones que Apple añadió en macOS 11–14, por ejemplo `UTType`, `NSScreen.minimumRefreshInterval`, algunas claves de VideoToolbox o `os_proc_available_memory`. Si se rellenan, el resto funciona igual.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/vscode-actual
bash build.sh                 # unos 2 minutos -> dist/Visual Studio Code.app
bash install.sh               # -> /Applications/Visual Studio Code.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh` (sales con `q`).

`build.sh` descarga la última versión estable de VS Code. Si quieres repetir exactamente la versión probada, descarga antes el zip de la 1.151.0 y pásaselo: `bash build.sh VSCode-darwin.zip`.

Abre **Visual Studio Code** desde Aplicaciones. Desde la terminal también tienes `~/.local/bin/code-actual`.

## Qué hace `build.sh`

1. **Descarga y comprueba**: baja el zip oficial y verifica con `codesign` que lo firma Microsoft (`UBF8T346G9`). Si no, se para.
2. **Dylibs puente** (`compat/`): compila 17 librerías pequeñas. Cada una reexporta la del sistema (`-Wl,-reexport_library`) y añade lo que falta:
   - `sys.c`: `os_proc_available_memory`, `sysctl` para `hw.nperflevels`, `kern.memorystatus_level` (lo necesita el .NET de `vsce-sign`) y más.
   - `uti.m`: `UTType` completo sobre las funciones `UTType*` de CoreServices.
   - `appkit.m`: métodos de `NSScreen`, `NSWindow`, `NSSavePanel`, `NSWorkspace` y `NSImage` de macOS 11–14.
   - `metal.m`, `vt.c`, `cv.c` y `coreaudio.m`: clases y constantes nuevas, que no hacen nada o devuelven «no disponible».
   - `stub.h`: las clases que no existen en 10.15 se crean vacías, para que el `isa` del binario no falle al cargarse.
3. **Reenlaza** cada Mach-O de la app con `install_name_tool` para que use esas dylibs (`@loader_path/...`), y **baja el `minos`** de `LC_BUILD_VERSION` a 10.15 (`tools/setminos.py`; el `vtool` de las CLT 12 se cuelga con estos binarios).
4. **Cambia la identidad** (`tools/product.py`): nombre «Code Actual», carpeta de datos `~/.vscode-actual`, id `com.microsoft.VSCodeActual`, protocolo `vscode-actual://` y sin `updateUrl`. Así convive con tu VS Code normal y no se actualiza solo.
5. **Firma** cada Mach-O y luego la app, con la identidad local «Claude Port Local Signing» si la tienes (ver [Claude Desktop](../claude-desktop/)) o *ad hoc*.

`install.sh` copia la app a `/Applications` (si ya había otra, la manda a la Papelera) y escribe en `~/Library/Application Support/Code Actual/User/settings.json`:

- `"update.mode": "none"`, para que no se actualice.
- `"claudeCode.claudeProcessWrapper"`, que apunta a `compat-exec.sh`: el binario nativo de la extensión Claude Code se reenlaza solo con las mismas dylibs la primera vez que arranca.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Ventana, menús, temas y paleta de comandos | ✅ |
| Abrir carpeta, editar y guardar (`Cmd+S`) | ✅ |
| Terminal integrado (zsh/bash) | ✅ |
| Instalar extensiones del Marketplace (`vsce-sign` verifica la firma) | ✅ |
| Extensión **Claude Code 2.1.350** con binario nativo | ✅ se instala, se activa y responde |
| Git integrado | ✅ |
| Aceleración GPU | ⚠️ parcial; si ves fallos gráficos, abre con `--disable-gpu` |
| Actualización automática | 🚫 desactivada a propósito. Para actualizar, vuelve a ejecutar `build.sh` e `install.sh` |

## Problemas que vimos y cómo se arreglaron

| Error | Causa | Arreglo |
|---|---|---|
| `dyld: Symbol not found: _os_proc_available_memory` | Función de macOS 13 | `compat/sys.c` |
| `-[NSScreen minimumRefreshInterval]: unrecognized selector` | Método de macOS 12 | Categoría en `compat/appkit.m` |
| Renderer `FATAL mac_util.mm:379` | `sysctl hw.perflevel0.*` no existe en 10.15 | `sysctlbyname` emulado con la llamada directa `__sysctlbyname` |
| `Unable to find helper app` | Se cambió `CFBundleName` | Se deja `Code` en el `Info.plist` |
| La extensión no se instala (`vsce-sign` muere) | `vsce-sign` sin firmar y su GC de .NET lee `kern.memorystatus_level` | Firma de cada Mach-O de `Resources` y `sysctl` emulado |
| `codesign_allocate` falla | `codesign --remove-signature` estropea estos binarios | No se usa: se firma encima con `--force` |

## Desinstalar

```bash
mv "/Applications/Visual Studio Code.app" ~/.Trash/
rm -f ~/.local/bin/code-actual
# Opcional, borra también ajustes y extensiones de esta copia:
mv "$HOME/Library/Application Support/Code Actual" ~/.vscode-actual ~/.Trash/
```

Tu `Visual Studio Code.app` normal no se ha tocado.

## ¿Otro macOS?

En macOS 11 Big Sur hacen falta menos dylibs. Sigue [la guía para adaptar](../../mac-antiguo/adaptar/) y compara qué símbolos faltan con `nm -u` frente a los `.tbd` de tu SDK. En macOS 12 o posterior, el VS Code oficial 1.151 se instala tal cual, aunque Microsoft ya solo da soporte desde macOS 15.

## Preguntas frecuentes

**¿Se puede usar el VS Code más reciente en macOS Catalina?**
Sí. El VS Code 1.151 oficial pide macOS 12, pero los scripts de esta carpeta lo adaptan en tu Mac: le bajan la versión mínima, le añaden las funciones de macOS 11–14 que le faltan con dylibs puente y lo firman en local. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7.

**¿Funciona la extensión Claude Code 2.x en Catalina?**
Sí. Su binario nativo pide macOS 13, así que `install.sh` configura `claudeCode.claudeProcessWrapper` para que se reenlace con las dylibs puente al arrancar. Probado con la 2.1.350.

**¿Es seguro? ¿Me bajo un VS Code modificado de internet?**
No se descarga nada modificado. El script baja el zip oficial de Microsoft, comprueba su firma y hace los cambios en tu Mac. Pierde la firma de Microsoft porque se vuelve a firmar en local, pero no se toca SIP, Gatekeeper ni nada del sistema.

**¿Y mi VS Code de siempre?**
Este se instala como «Visual Studio Code», el nombre de siempre, pero con su propia carpeta de ajustes y extensiones (`Code Actual`, `~/.vscode-actual`). Si ya tienes el VS Code oficial (1.97, el último para Catalina), `install.sh` te avisa y no lo toca: pasa tus ajustes (`~/Library/Application Support/Code/User`) y tus extensiones, y luego mueve el viejo a la Papelera.

**¿Cómo lo actualizo?**
Vuelve a ejecutar `bash build.sh` y `bash install.sh`. La actualización automática está desactivada porque la versión nueva llegaría sin parchear y no abriría.
