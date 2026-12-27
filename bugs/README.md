# Bugs: errores encontrados y cómo se corrigen

Aquí se documentan los fallos que aparecen al usar apps modernas en sistemas antiguos: cómo se ven, por qué pasan y cómo se arreglan. Cada bug tiene foto, causa y solución exacta.

[English version](README.en.md)

| # | Bug | App | Sistema | Estado |
|---|---|---|---|---|
| 1 | [Paneles, menús y vistas previas en negro](#1-paneles-menús-y-vistas-previas-en-negro) | Claude Desktop | macOS 10.15 · Intel Iris | Corregido (2026-12-05) |
| 2 | [Claude Desktop 18 no transpila: "Maximum call stack size exceeded"](#2-claude-desktop-18-no-transpila-maximum-call-stack-size-exceeded) | Claude Desktop | macOS 10.15 | Corregido (2026-12-05) |
| 3 | [Claude Desktop 18 falla al arrancar: APIs que no existen en Electron 32](#3-claude-desktop-18-falla-al-arrancar-apis-que-no-existen-en-electron-32) | Claude Desktop | macOS 10.15 | Corregido (2026-12-05) |
| 4 | [Modales y menús con el interior en negro (máscaras degradadas)](#4-modales-y-menús-con-el-interior-en-negro-máscaras-degradadas) | Claude Desktop | macOS 10.15 · Intel Iris | Corregido (2026-12-06) |
| 5 | [En pantalla completa la barra de título tapa la barra de Claude](#5-en-pantalla-completa-la-barra-de-título-tapa-la-barra-de-claude) | Claude Desktop | macOS 10.15 | Revertido (2026-12-09): pantalla completa nativa |
| 6 | [El navegador de los hilos y Remote Control dicen que Claude no está configurado](#6-el-navegador-de-los-hilos-y-remote-control-dicen-que-claude-no-está-configurado) | Claude Desktop | macOS 10.15 · sin Secure Enclave | Corregido (2026-12-09) |
| 7 | [Pestaña Code: «Esta versión de macOS no es compatible» (Claude Code 2.1.337)](#7-pestaña-code-esta-versión-de-macos-no-es-compatible-claude-code-21337) | Claude Desktop · Claude Code | macOS 10.15 | Corregido (2026-12-09) |
| 8 | [Uso del ordenador: las capturas de pantalla fallan siempre](#8-uso-del-ordenador-las-capturas-de-pantalla-fallan-siempre) | Claude Desktop | macOS 10.15 | Corregido (2026-12-16) |
| 9 | [Uso del ordenador: los clics fallan con «restMayClickAt is not a function»](#9-uso-del-ordenador-los-clics-fallan-con-restmayclickat-is-not-a-function) | Claude Desktop 18.57 | macOS 10.15 | Corregido (2026-12-16) |
| 10 | [Claude Desktop 19: el llavero, la pestaña Code y el ratón fallan porque claude-native no carga](#10-claude-desktop-19-el-llavero-la-pestaña-code-y-el-ratón-fallan-porque-claude-native-no-carga) | Claude Desktop 19.56 | macOS 10.15 | Corregido (2026-12-22) |

¿Has encontrado otro? Abre un [issue](https://github.com/BertoProjectt/legacy/issues/new?labels=bug) con una captura, el sistema, la versión de la app y lo que sale en el log.

---

## 1. Paneles, menús y vistas previas en negro

**App:** Claude Desktop (port sobre Electron 32) · **Sistema:** macOS 10.15.7 Catalina, MacBook Pro con Intel Iris · **Versiones:** 6.28899.6 y 18.35363.2

### Cómo se ve

Con el navegador integrado abierto, en cuanto un menú, un tooltip o un submenú tapa parte de la página, el panel entero se queda **en negro**. También pasaba en vistas previas de archivos y en algunos desplegables (por ejemplo el de plugins).

<img src="img/paneles-negros-antes.png" alt="Antes: el navegador integrado sale en negro bajo el submenú de modelos" width="1000" height="812" loading="lazy">

### Por qué pasa

1. Las páginas del navegador integrado son una vista nativa (`WebContentsView`) que siempre queda por encima de la interfaz de Claude. Para que un menú pueda pintarse encima, la app **oculta la vista** y en su lugar pone una **foto de la página en un `<canvas>`** dentro de claude.ai.
2. Leyendo los píxeles de ese canvas (`getImageData`), la imagen estaba bien: la página de GitHub completa. Pero en pantalla se veía negro.
3. El fallo está en la composición del **canvas 2D acelerado por GPU** en la gráfica Intel Iris con Catalina: el contenido del canvas existe, pero a veces el compositor no lo presenta y queda el fondo negro. Es intermitente (sobre todo la primera vez que aparece esa foto).
4. El vigilante anterior de `main-shim.js` (detectar vistas sin fotogramas con `requestAnimationFrame` y reiniciarlas) no saltaba nunca: el renderer sí pintaba, el problema estaba un paso después, en la GPU.

### Cómo se corrige

Una línea al principio de [`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js), antes de que la app esté lista:

```js
app.commandLine.appendSwitch("disable-accelerated-2d-canvas");
```

Con esto el canvas 2D se dibuja por software y se compone como el resto de la página, que siempre se ve bien. El coste es mínimo: solo afecta a los `<canvas>` 2D, no al scroll ni al vídeo.

<img src="img/paneles-negros-despues.png" alt="Después: el submenú se ve encima y la página sigue visible debajo" width="1000" height="812" loading="lazy">

Para probarlo sin reconstruir: cierra Claude y ábrelo con `open -a Claude --args --disable-accelerated-2d-canvas`.

Este arreglo cubre la foto del navegador. Los modales y menús que seguían en negro tenían otra causa: ver el [bug #4](#4-modales-y-menús-con-el-interior-en-negro-máscaras-degradadas).

---

## 2. Claude Desktop 18 no transpila: "Maximum call stack size exceeded"

**Síntoma:** al portar la versión 18.35363.2, `build.sh` mostraba cientos de `FAIL … The service is no longer running` y después `fixBin anchor not found`.

**Causa:** el primer error real era `RangeError: Maximum call stack size exceeded` dentro de esbuild-wasm. Los archivos nuevos de la app (uno de 8 MB) tienen expresiones tan anidadas que el parser se queda sin pila. esbuild-wasm lanza un proceso `node` hijo con la pila por defecto; al caer, todos los archivos siguientes quedan sin transpilar y los parches posteriores no encuentran su código.

**Arreglo:** [`tools/transpile.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/tools/transpile.js) añade `--stack-size=56000` al proceso hijo de esbuild y [`build.sh`](../macos-catalina/claude-desktop/build.sh) sube el límite con `ulimit -s 65520`. Resultado: 999 de 999 archivos sin errores.

---

## 3. Claude Desktop 18 falla al arrancar: APIs que no existen en Electron 32

**Síntoma:** en `~/Library/Logs/Claude/main.log`, con `Sentry caught`:

- `RegExp.escape is not a function`
- `BNr.get(...)?.isDestroyed is not a function`
- `u.app.isActive is not a function`
- `Cannot read properties of undefined (reading 'setSharedTextureReceiver')`

**Causa:** la versión 18 está hecha para Electron 45 (Node 24, Chrome 156). En Electron 32 (Node 20) faltan funciones recientes de JavaScript y algunas APIs de Electron. La última cortaba a medias el preload de la ventana principal, así que lo que venía detrás no se cargaba.

**Arreglo:**

| Falta | Dónde se rellena |
|---|---|
| `RegExp.escape`, `Promise.withResolvers`, `Promise.try`, `Error.isError`, `Map.groupBy`/`Object.groupBy`, `Array.fromAsync`, métodos de `Set` (`union`, `isSubsetOf`…), `Uint8Array` base64/hex | [`shims/node-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/node-shim.js) |
| `app.isActive()`, `WebFrameMain.isDestroyed()` | [`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js) |
| `sharedTexture` (solo lo usa el simulador) | Stub en [`shims/preload-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/preload-shim.js) |

También cambió el clic en el icono de la barra de menús (ahora abre la ventana rápida, que exige macOS 14): [`inject.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/inject.js) reconoce el código nuevo y el clic sigue abriendo el menú de uso.

---

## 4. Modales y menús con el interior en negro (máscaras degradadas)

**App:** Claude Desktop 18.35363.2 · **Sistema:** macOS 10.15.7, Intel Iris

### Cómo se ve

El modal «Nuevo proyecto» sale con el título y los botones, pero todo el interior en negro. Igual en menús largos con scroll (por ejemplo el de plugins o el de instrucciones), que además se ven negros con un degradado abajo.

<img src="img/modal-negro-antes.png" alt="Antes: el modal Nuevo proyecto con el interior en negro" width="1000" height="624" loading="lazy">

### Por qué pasa

Esas zonas tienen scroll y un difuminado arriba y abajo hecho con `mask-image: linear-gradient(...)` (clases como `scroll-fade-y`). En la Intel Iris con Catalina, la GPU compone en negro las capas con máscara en degradado. Comprobado en vivo: al quitar la máscara, el modal aparece al instante. No depende del canvas (bug #1) ni del backend gráfico: con `--use-angle=gl` sigue negro.

### Cómo se corrige

[`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js) inyecta en cada página, en un mundo aislado, un script que recorre las hojas de estilo y pone `mask-image: none` solo en las reglas cuya máscara es un degradado (`linear-gradient`, `radial-gradient` o las variables `--tw-mask-*`, `--fade`…). Las máscaras con `url()` (iconos) no se tocan. Un `MutationObserver` aplica lo mismo a las hojas que se cargan después. Lo único que se pierde es el difuminado de los bordes al hacer scroll.

<img src="img/modal-negro-despues.png" alt="Después: el modal completo, con nombre, descripción y contexto" width="1000" height="625" loading="lazy">

---

## 5. En pantalla completa la barra de título tapa la barra de Claude

**App:** Claude Desktop (port sobre Electron 32) · **Sistema:** macOS 10.15.7 con la barra de menús en ocultación automática

> **Actualización 2026-12-09: revertido.** Con este modo el botón verde seguía abriendo a veces la pantalla completa nativa en otro Espacio, el port la deshacía y no había forma de salir (Chromium vuelve a activar `fullscreenable` al cambiar los límites de tamaño). Se ha quitado: el semáforo funciona como en cualquier app (pantalla completa nativa, con la barra gris de Electron al llevar el ratón arriba). Lo de abajo queda como registro.


### Cómo se ve

Con Claude en pantalla completa, al llevar el ratón arriba macOS baja la barra de menús y una barra de título gris con el texto «Claude». Las dos se ponen encima de la barra de Claude (mostrar barra lateral, atrás, adelante…), los semáforos quedan cortados y esos botones no se pueden pulsar.

<img src="img/pantalla-completa-antes.png" alt="Antes: barra de menús y barra de título encima de la barra de Claude" width="1000" height="300" loading="lazy">

### Por qué pasa

En la pantalla completa nativa de macOS, Electron vuelve opaca y visible la barra de título de las ventanas sin marco. En macOS modernos esa franja es transparente y la app se ve debajo; en Catalina sale gris y tapa los primeros ~46 px de la página.

### Cómo se corrige

[`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js) cambia qué es «pantalla completa»: la ventana normal pasa a ocupar toda la pantalla (`setBounds` con el tamaño de la pantalla). No hay barra de título gris porque nunca entra en la pantalla completa nativa, y los **semáforos siguen integrados** junto a «ocultar barra lateral» y el selector Claude / Claude Code. Con la barra de menús en ocultación automática se ve igual que la pantalla completa.

- `setFullScreen()` e `isFullScreen()` usan ese modo, así que Ver → Pantalla completa y ⌃⌘F siguen funcionando, y al salir la ventana vuelve a su tamaño.
- La web de Claude quita el hueco de los semáforos cuando cree que hay pantalla completa; se le emite `leave-full-screen` (también tras cada recarga) para que lo mantenga.
- El botón verde ya no abre otro escritorio: maximiza (`setFullScreenable(false)`). Si algo entra en la pantalla completa nativa, se sale y se pasa a este modo.

Se descartaron dos intentos: bajar 46 px las vistas al llevar el ratón arriba (dejaba un bloque blanco) y la pantalla completa simple de macOS (quita los semáforos).

<img src="img/pantalla-completa-despues.png" alt="Después: la ventana ocupa toda la pantalla, con los semáforos integrados y sin barra gris" width="1000" height="300" loading="lazy">

### Efecto secundario que también arregla

La pantalla completa nativa abre un escritorio aparte. Tras cada reconstrucción, macOS pide permiso del llavero al arrancar, y ese diálogo se quedaba escondido en ese escritorio en blanco: Claude parecía colgado (pantalla blanca, el log se paraba en `Starting app`). Sin escritorio aparte, el diálogo sale delante. Si te vuelve a pasar: ⌃→ o Mission Control, busca el diálogo «Claude Safe Storage» y pulsa **Permitir siempre**.

---

## 6. El navegador de los hilos y Remote Control dicen que Claude no está configurado

**App:** Claude Desktop 18.5x (port sobre Electron 32) · **Sistema:** macOS 10.15.7, MacBook Pro 2013 sin Secure Enclave

### Cómo se ve

En los hilos nuevos, al abrir el navegador sale «Claude aún no está configurado del todo, así que no se puede abrir el navegador del hilo. Cierra Claude y vuelve a abrirlo» o «Claude no ha podido terminar de configurarse en tu ordenador, así que no ha cambiado nada». Reiniciar no lo arregla. Desde el móvil, las sesiones de Remote Control salen «sin conexión».

### Por qué pasa

Dos causas a la vez:

1. **Registro del ordenador.** La app registra el Mac con una clave que crea `claude-native` en el llavero, dentro de un grupo de acceso que exige el *entitlement* de Anthropic. Con la firma local del port el llavero responde `OSStatus -34018` y este Mac no tiene Secure Enclave, así que el registro nunca termina (`[device-registry] enclave key unavailable` en `main.log`).
2. **`net.WebSocket`.** Desde la 18.5x el puente del ordenador usa siempre `electron.net.WebSocket`, que Electron 32 no tiene; ya no queda el transporte `ws` de respaldo que forzaba `inject.js`.

### Cómo se corrige

[`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js):

- Envuelve `@ant/claude-native`: si `hardwareKeyGetOrCreate` falla, crea una clave **P-256 por software** por etiqueta (fichero `0600` en `~/Library/Application Support/Claude/cc-port-device-keys/`) y firma con ella. Se declara `isHardwareBacked: false`, el mismo modo «software_shim» que la app usa en PCs sin TPM: no se finge hardware ni se salta ninguna comprobación.
- Añade un `net.WebSocket` compatible (WHATWG) sobre el paquete `ws` de la propia app, con las cookies de la sesión cuando se piden.

En el log se ve `[remote-tools-device] device registered` y `connect frame sent: device_id keyed`.

Nota: si el hilo se ejecuta en **otro ordenador** («Se está ejecutando en pc6-11»), «Navegador» sale gris y no se puede abrir desde este Mac. Eso es normal: el navegador vive en el ordenador del hilo.

---

## 7. Pestaña Code: «Esta versión de macOS no es compatible» (Claude Code 2.1.337)

**App:** Claude Desktop 18.5x, pestaña Code (Claude Code nativo 2.1.337) · **Sistema:** macOS 10.15.7

### Cómo se ve

<img src="img/claude-code-macos-no-compatible.png" alt="La pestaña Code muestra «Esta versión de macOS no es compatible. Actualiza macOS para continuar.»" width="816" height="540" loading="lazy">

En `main.log`: `Claude Code process exited with code 134. dyld: Symbol not found: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE`. Antes, la descarga de la versión nueva ya fallaba con `Cannot perform %TypedArray%.prototype.set on a detached ArrayBuffer` y se quedaba en la 2.1.330.

### Por qué pasa

- El binario nuevo usa `std::basic_ostringstream<char>` y `std::atomic::wait/notify` (`__libcpp_atomic_wait`, `__libcpp_atomic_monitor`, `__cxx_atomic_notify_all`), que la libc++ de Catalina no exporta.
- Al descomprimir el `.tar.zst`, la app libera cada trozo ya escrito con `buffer.transfer(0)`. El polyfill de zstd (`fzstd`) guardaba referencias a esos trozos y al seguir leyendo encontraba memoria liberada.

### Cómo se corrige

- [`compat/cxx.cpp`](../macos-catalina/claude-desktop/compat/cxx.cpp) instancia `basic_ostringstream`/`basic_istringstream` y define las tres funciones de espera con un contador por dirección (quien espera vuelve a comprobar el valor, así que basta una espera corta).
- [`shims/node-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/node-shim.js) copia cada trozo antes de pasarlo a `fzstd`.

Comprobado: `claude --version` → `2.1.337 (Claude Code)` y una pregunta con `-p` responde.

---

## 8. Uso del ordenador: las capturas de pantalla fallan siempre

**App:** Claude Desktop 18.5x (port sobre Electron 32), uso del ordenador · **Sistema:** macOS 10.15.7

### Cómo se ve

Claude puede abrir apps y escribir en ellas, pero cada captura falla con `Command failed: …/cc-compat/cuhelper shot <pantalla> <ancho> <alto> 0.75 <pid> <app>`. Dar o quitar los permisos de Accesibilidad y Grabación de pantalla y reiniciar Claude no cambia nada.

### Por qué pasa

Los permisos están bien (el registro de macOS no muestra ninguna denegación). El fallo está en `cuhelper`, el pequeño programa del port que hace las capturas: su primera llamada al sistema de ventanas era `CGDisplayBounds` (pedir el tamaño de la pantalla) y en Catalina esa llamada, hecha la primera, se queda esperando para siempre dentro de SkyLight (`SLSInitialize → initDisplayState → _os_nospin_lock_lock_slow`). La app corta el programa a los 15 s y da el error. Pasa igual si se lanza desde la app o desde la terminal.

### Cómo se corrige

- [`compat/cuhelper.m`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/compat/cuhelper.m): antes de nada llama a `CGMainDisplayID()`, que inicializa la conexión con la WindowServer sin bloquearse; después ya funcionan `CGDisplayBounds` y la lista de ventanas. (Pedir primero la lista de ventanas no basta: probado, se cuelga igual.) Además lleva un vigilante: si macOS no responde en 10 s, sale con un error claro (código 3) en vez de quedarse colgado. Comprobado en un MacBook Pro 2013 con 10.15.7: la misma orden que antes se colgaba devuelve la captura en menos de 1 s.
- [`shims/claude-swift.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/claude-swift.js) le pasa siempre el rectángulo de la pantalla (lo sabe Electron), así que `cuhelper` ya no necesita preguntarlo.

Para aplicarlo hay que volver a ejecutar `setup.sh` (ver [Actualizar](../macos-catalina/claude-desktop/#actualizar)).

---

## 9. Uso del ordenador: los clics fallan con «restMayClickAt is not a function»

**App:** Claude Desktop 18.57950 (port sobre Electron 32), uso del ordenador · **Sistema:** macOS 10.15.7

### Cómo se ve

Con las capturas ya arregladas ([bug #8](#8-uso-del-ordenador-las-capturas-de-pantalla-fallan-siempre)), Claude ve la pantalla, pero cada clic falla con `Tool "left_click" failed: (intermediate value).apps.restMayClickAt is not a function`.

### Por qué pasa

Desde la 18.57, antes de cada acción con el puntero la app pregunta al addon nativo `@ant/claude-swift` si la función de accesibilidad «Permanencia» (Dwell, que hace clic donde descansa el puntero) o un teclado en pantalla podrían estar activos. El port sustituye ese addon (exige macOS 13) por `shims/claude-swift.js`, que aún no tenía esa función.

### Cómo se corrige

[`shims/claude-swift.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/claude-swift.js) añade `apps.restMayClickAt(x, y)`, que devuelve `false`: es lo que contesta el addon original cuando no hay ventana de Permanencia ni teclado en pantalla. El teclado en pantalla lo sigue vigilando la app por otro camino (`appUnderPoint`).

Comprobado en un MacBook Pro 2013 con 10.15.7: tras reconstruir la app y reiniciar Claude, Claude abre la Calculadora, ve la pantalla y pulsa el 7 (la pantalla de la Calculadora pasa de 0 a 7).

Para aplicarlo hay que volver a ejecutar `setup.sh` (ver [Actualizar](../macos-catalina/claude-desktop/#actualizar)) y reiniciar Claude. Ojo: espera a que Claude se cierre del todo antes de sustituir la app; si no, sigue abriéndose la versión anterior.

---

## 10. Claude Desktop 19: el llavero, la pestaña Code y el ratón fallan porque claude-native no carga

**App:** Claude Desktop 19.56994.1 (port sobre Electron 32) · **Sistema:** macOS 10.15.7

### Cómo se ve

La app abre, pero en `~/Library/Logs/Claude/main.log` sale:

```
Failed to load Claude Native Error: dlopen(…/claude-native-binding.node, 1): Library not loaded: /System/Library/Frameworks/UniformTypeIdentifiers.framework/Versions/A/UniformTypeIdentifiers
```

Sin ese módulo no hay ratón ni teclado para el uso del ordenador, y las operaciones con archivos dan `ERR_SAFE_FS_ROOT`.

Al enlazarlo a una dylib puente apareció un segundo fallo: `safeStorage unavailable on macOS at startup`. La app no podía leer sus claves y macOS no llegaba a pedir la contraseña del llavero.

### Por qué pasa

- `claude-native` enlaza desde la 19 el framework `UniformTypeIdentifiers`, que es de macOS 11. Solo usa la clase `UTType`.
- `install_name_tool` rompe la firma del archivo que cambia, y `codesign --deep` no vuelve a firmar lo que hay en `Contents/Resources`. La app pasaba `codesign --verify --deep --strict`, pero al cargar ese módulo macOS invalidaba el proceso entero. Se ve comprobando el proceso en marcha: `codesign -v <pid>` responde `code identity has been invalidated`, y `securityd` anota `suppressing keychain prompt for invalidly signed client`.

### Cómo se corrige

- [`compat/uti.m`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/compat/uti.m) crea `UTType` sobre las funciones de CoreServices de 10.15, y añade `allowedContentTypes` a los paneles de abrir y guardar.
- [`build.sh`](../macos-catalina/claude-desktop/build.sh) enlaza el módulo a esa dylib, **lo firma por separado** y comprueba las dos firmas al terminar.

Comprobado en un MacBook Pro 2013 con 10.15.7: el proceso es válido, el llavero responde, la pestaña Code contesta con Opus 5.6 (Claude Code 2.1.355) y el uso del ordenador hace una suma en la Calculadora con clics y lee el resultado.

Para aplicarlo, `git pull` y `./update.sh --force` (ver [Actualizar](../macos-catalina/claude-desktop/#actualizar)).
