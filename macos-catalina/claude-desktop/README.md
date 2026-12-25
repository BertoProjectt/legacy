# Claude Desktop (app oficial) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Otra versión de macOS? Ver [Claude Desktop en Big Sur, Monterey, Mojave…](../../mac-antiguo/claude-desktop/)
> **Estado: ✅ funciona.** La app oficial con pestaña Code, navegador y uso del ordenador, **sin actualizar macOS**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

**¿Prefieres la versión 19 actual con su Electron original?** Ver [Claude Desktop actual](../claude-desktop-actual/): arranca en 10.15 con dylibs puente, al lado de esta, sin uso del ordenador.

La app oficial de Claude para Mac, con navegador interno, pestaña Code, notificaciones, uso del ordenador y menú de uso en la barra, reconstruida para arrancar en macOS 10.15 Catalina **sin actualizar el sistema**.

**Actualizado el 22 de diciembre de 2026 a la 19.56994.1.** Comprobado en macOS 10.15.7 con sesión iniciada: abre sin el aviso de versión desactualizada, la pestaña Code responde con Opus 5.6 sobre Claude Code 2.1.355, y el uso del ordenador abre la Calculadora, hace 12 + 30 con clics y lee el 42 en la pantalla. Conserva los permisos de Accesibilidad y Grabación de pantalla. Qué cambió: [bug #10](../../bugs/#10-claude-desktop-19-el-llavero-la-pestaña-code-y-el-ratón-fallan-porque-claude-native-no-carga).

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Reconstrucción · Electron 32 + polyfills |
| Origen | App oficial que descargas tú; se reconstruye en tu Mac. No se redistribuye. |
| Seguridad | Electron 32 ya no recibe parches de seguridad. Firma ad-hoc local. Úsala con cuentas y sitios de confianza. |
| App oficial | Exige macOS 13 (Electron 45 + addon Swift `@ant/claude-swift`) |
| Port | Mismo código de la app sobre **Electron 32.3.3** (el último que arranca en 10.15; [Electron para cada macOS](../../mac-antiguo/electron/)) |
| Versión probada | Claude Desktop **19.56994.1** (2026-12-22) · Claude Code nativo **2.1.355** con Opus 5.6 en la pestaña Code · antes, 18.57950.1 |
| Todo el código | Esta carpeta: `setup.sh`, `build.sh`, `update.sh`, `inject.js`, `shims/`, `compat/`, `icon/`, `signing/`, `tools/` |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## ¿Qué opción elegir?

| Opción | Qué tienes | Coste | Cuándo usarla |
|---|---|---|---|
| **Este port** (recomendada si quieres la app) | La app de verdad: ventana propia, navegador interno, pestaña Code, uso del ordenador, notificaciones y menú de uso | `setup.sh`, unos minutos y ~3 GB. Electron 32 ya no recibe parches | Si quieres la app de escritorio |
| **claude.ai en el Firefox actual** | Chat, Proyectos y archivos, con todos los modelos | Nada | Si solo quieres chatear; es lo más seguro |
| **[Claude Code](../claude-code/)** | Claude en la terminal y en VS Code, para programar | Un script | Si programas |

No hace falta actualizar macOS. Comparativa completa en [Claude en un Mac antiguo](../../mac-antiguo/claude/).

## Qué hace el port

| Pieza | Problema en Catalina | Solución |
|---|---|---|
| Electron 45 | Exige macOS 13+ | Se monta la app sobre **Electron 32.3.3** (último compatible con 10.15) |
| Código JS moderno | Sintaxis/APIs que Chrome 128 / Node 20 no tienen | Se transpila todo `app.asar` (999 archivos en la 18.x, 1.093 en la 19.56; `--stack-size` ampliado para esbuild) con **esbuild-wasm** (el esbuild nativo no arranca en 10.15) a `chrome128`/`node20.18` |
| APIs de Node 22+ | `tls.getCACertificates`, `URL.parse`, zstd, `fs.glob` | Polyfills en `shims/node-shim.js` (zstd con `fzstd`) |
| APIs de Electron 33–45 | `app.configureWebAuthn`, `session.registerPreloadScript`, `contextBridge.executeInMainWorld`, `net.WebSocket`, `clipboard.read()`/`ClipboardItem`, `View.setBorderRadius` | `shims/preload-shim.js`, `shims/main-shim.js` y parches en `inject.js` |
| Addon `@ant/claude-swift` | Compilado para macOS 13 (AVFAudio, etc.) | Sustituido por `shims/claude-swift.js`: notificaciones con `Electron.Notification`, uso del ordenador con un helper propio (`compat/cuhelper.m`) + `claude-native` para ratón/teclado |
| Uso del ordenador | La app lo bloquea por debajo de macOS 14 | Se parchea `isMacosBelowComputerUseFloor` a `false` |
| Claude Code nativo (pestaña Code) | Binario para macOS 13: faltan símbolos de libc++, libSystem e ICU | Dylibs puente `compat/` + `install_name_tool` automático (ver [`../claude-code`](../claude-code/#5-claude-code-nativo-actual-con-dylibs-puente)) |
| Firma | La firma ad-hoc cambia en cada build: pide el llavero, bloquea la red y pierde permisos | Identidad local estable **"Claude Port Local Signing"** |
| Actualizaciones | El auto-updater instalaría la versión que no arranca | Desactivado (sin `SUFeedURL`); se actualiza con `update.sh` |
| `node:sqlite` (Node 22) | La importación de cookies del navegador lo usa | Polyfill en `node-shim.js` sobre `/usr/bin/sqlite3` (modo `quote`, parámetros enlazados) |
| Menú de la barra de menús | `trayUsage.popUp` es nativo (Swift) | Menú de Electron con barras de 5 horas y semanal + "Se restablece en…"; `inject.js` lo abre con clic izquierdo |
| Icono | El original es Liquid Glass (dentro de `Assets.car`) | `icon/ext.m` lo renderiza a `.icns` desde el propio paquete oficial (`icon/flat.m` genera uno plano de respaldo) |

## Requisitos

- **Command Line Tools de Xcode** (para `clang`): `xcode-select --install`
- **Node.js 22.12 o superior** (con nvm: `nvm install 22`; con Node 18 o 20 falla la herramienta `@electron/asar`)
- ~3 GB libres (app original + Electron + build)
- No hace falta tener antes Claude Code, aunque es como lo construimos.

## Instalar

```bash
git clone https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/claude-desktop
./setup.sh
```

`setup.sh` hace, en orden:

1. **Herramientas**: `npm ci` en `tools/` (`@electron/asar`, `esbuild-wasm`, `fzstd`).
2. **Electron 32.3.3** desde GitHub (`electron-v32.3.3-darwin-x64.zip`) en `e32/`.
3. **Identidad de firma local** "Claude Port Local Signing": crea un certificado autofirmado de firma de código (`signing/cs.cnf`) y lo importa en el llavero *login*. Si tu `openssl` es 3.x, exporta el `.p12` con algoritmos *legacy* (si no, `security import` falla con "MAC verification failed"). No hace falta marcarlo como de confianza: `codesign` lo acepta igual.
4. **`update.sh --force`**: descarga la última Claude Desktop oficial (la URL se saca de la API de Homebrew, `formulae.brew.sh/api/cask/claude.json`, porque la descarga directa daba 403), la porta con `build.sh` y la instala en `/Applications/Claude.app`.

`build.sh` (lo llama `update.sh`), paso a paso:

1. Extrae `app.asar` del Claude.app oficial.
2. Transpila `.vite/` y `node_modules/` a Chrome 128 / Node 20 (`tools/transpile.js`).
3. Inyecta los shims y parches (`inject.js`). Debe imprimir `{ fixBinHook: 1 }`, `{ cuFix: 1 }` y `{ trayFix: 1 }` (`wsFix` es 0 desde la 18.5x); si alguno falla, el build se para (señal de que Anthropic cambió el código y hay que ajustar el parche).
4. Reempaqueta `app.asar` respetando los ficheros *unpacked* y copia los permisos de ejecución del original (si no, `node-pty/spawn-helper` pierde el `+x`).
5. Monta el bundle: Electron 32 renombrado a Claude (ejecutable, helpers, bundle IDs `com.anthropic.claudefordesktop*`), `Info.plist` original con `LSMinimumSystemVersion` = 10.15 y sin `SUFeedURL`, recursos y `Helpers` originales.
6. Compila las dylibs puente y `cuhelper` en `Contents/Frameworks/cc-compat`, enlaza `claude-native` a `libutiCompat.dylib` (19.x) y pone el icono.
7. Firma con "Claude Port Local Signing" (o ad-hoc si no existe): primero `claude-native`, que `codesign --deep` no toca, y después la app. Al final comprueba las dos firmas.

## Primer arranque

1. Abre Claude desde Aplicaciones e inicia sesión.
2. Saldrá **"Claude quiere usar la información confidencial guardada en 'Claude Safe Storage'"**. Escribe tu contraseña y pulsa **Permitir siempre** (no solo "Permitir"; si no, volverá a pedirlo y mientras tanto la red de la app falla con `net::ERR_FAILED`).
3. **Notificaciones**: Preferencias del Sistema → Notificaciones → Claude → permitir.
4. **Uso del ordenador**:
   - *Accesibilidad*: Preferencias del Sistema → Seguridad y privacidad → Privacidad → Accesibilidad → candado → marca Claude (o «+» → `/Applications/Claude.app`).
   - *Grabación de pantalla*: misma ventana → Grabación de pantalla. En Catalina una app solo aparece en la lista después de intentar capturar; el port lo intenta solo al arrancar. Si aun así no sale, pulsa «+» y añade `/Applications/Claude.app`. Reinicia Claude después.
5. **Navegador interno**: navegar, leer la página, clics, formularios, capturas, consola y red. Las capturas y `read_page` necesitan que el panel del navegador esté **visible**.
6. **Importar sesiones de Firefox/Chrome** al navegador interno: funciona. Con Chrome, macOS pedirá acceso a "Chrome Safe Storage" (pulsa Permitir). Si el aviso de importar no aparece, casi siempre es que esa sesión arrancó con la red rota por el llavero: reinicia Claude.
7. **Icono de la barra de menús**: al pulsarlo muestra el límite de 5 horas y el semanal, con el porcentaje y cuánto falta para que se restablezcan.

> **Consejo de red:** si alguna web abre en `chrome-error` en el navegador interno, comprueba si el Mac la resuelve (`curl -I https://example.com`). Ver [`../red-y-dns`](../red-y-dns/).

## Actualizar

No uses el actualizador de la app (está desactivado). Cuando salga una versión nueva:

```bash
cd legacy/macos-catalina/claude-desktop
git pull          # por si hay parches nuevos
./update.sh       # descarga, porta e instala si hay versión nueva (--force para rehacerla igual)
```

Como la firma es siempre la misma, los permisos (Accesibilidad, Grabación de pantalla) se conservan entre versiones. El llavero, en cambio, autoriza por *cdhash* (cambia en cada build), así que `update.sh` te pide la contraseña de inicio de sesión para autorizar la nueva build en "Claude Safe Storage" (`security set-generic-password-partition-list`). Si te lo saltas, Claude pedirá el llavero al arrancar: pulsa **Permitir siempre** y **reinicia Claude** (esa primera sesión se queda sin red).

Si tras actualizar algo falla, mira `~/Library/Logs/Claude/main.log` y busca `is not a function`, `Insufficient number of arguments`, `patch not applied` o `Sentry caught`: casi siempre es una API nueva de Electron que hay que rellenar en `shims/main-shim.js`. Para depurar, `main-shim.js` carga `~/.claude-port-debug.js` si existe (Claude se niega a arrancar con `--remote-debugging-port`; usa ese archivo + `executeJavaScript`).

## Desinstalar

```bash
rm -rf /Applications/Claude.app
security delete-identity -c "Claude Port Local Signing"   # opcional
```

## Problemas que nos encontramos y cómo se resolvieron

| Síntoma | Causa | Solución |
|---|---|---|
| La descarga oficial da 403 | El enlace directo bloquea clientes no navegador | URL sacada de `formulae.brew.sh/api/cask/claude.json` |
| La app oficial se cierra al arrancar | Electron 45 + addon Swift para macOS 13 | Port sobre Electron 32 (esta carpeta) |
| `SyntaxError` al cargar el código | Sintaxis JS más nueva que Chrome 128 / Node 20 | Transpilado con esbuild-wasm |
| `esbuild` no arranca | Binario nativo para macOS más nuevo | `esbuild-wasm` |
| `dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…` (pestaña Code) | Binario nativo para macOS 13 | Dylibs puente + `install_name_tool` |
| Pestaña Code: falla al descomprimir | Electron 32 no trae zstd | `fzstd` en `node-shim.js` |
| Toda la red del proceso principal da `net::ERR_FAILED` y se congela 20–60 s | Aviso del llavero "Claude Safe Storage" al arrancar: su lista de particiones va por *cdhash*, que cambia en cada build | `update.sh` añade el cdhash nuevo con `security set-generic-password-partition-list`; si no, **Permitir siempre** y reiniciar |
| El icono de la barra de menús no muestra nada | `trayUsage.popUp` era un stub; el clic izquierdo abría la entrada rápida | Menú propio en `claude-swift.js` + parche `trayFix` en `inject.js` |
| Menú de uso: "Uso no disponible" | Sesión arrancada con la red rota (llavero) | Reiniciar Claude tras autorizar el llavero |
| Importar cookies: `ERR_SQLITE_UNAVAILABLE` | Electron 32 (Node 20) no trae `node:sqlite` | Polyfill sobre `/usr/bin/sqlite3` |
| Importar desde Chrome: "keychain binding unavailable" | Faltaba `keychain.deriveBrowserSafeStorageKey` en claude-swift | `security find-generic-password` + PBKDF2 (`saltysalt`, 1003, 16 bytes) |
| No sale el aviso de importar cookies | Los flags remotos no cargan si la red está rota | Reiniciar Claude con la red bien |
| "Conectar con tu ordenador" / navegador: bucle "transport flag flipped to net — reconnecting" (`u.net.WebSocket is not a constructor`) | Electron 32 no tiene `net.WebSocket` (desde la 18.5x la app ya no trae el transporte `ws` de respaldo) | `main-shim.js` añade un `net.WebSocket` compatible (WHATWG) sobre el paquete `ws` de la propia app, con las cookies de la sesión cuando se piden |
| `TypeError: Cannot create proxy with a non-object` | El sustituto de claude-swift no tenía `vm` | Stub de `vm` (sin virtualización) |
| Sin notificaciones | claude-swift no carga | Notificaciones con `Electron.Notification` |
| Uso del ordenador "requiere macOS 14" | Suelo de versión en la app | Parche `isMacosBelowComputerUseFloor` → `false` |
| Claude no aparece en Grabación de pantalla | En 10.15 solo aparece tras un intento de captura | Captura de prueba al arrancar (`desktopCapturer`) / añadir con «+» |
| Uso del ordenador: Claude abre apps y escribe, pero **las capturas fallan** (`Command failed: …/cuhelper shot …`) ([bug #8](../../bugs/#8-uso-del-ordenador-las-capturas-de-pantalla-fallan-siempre)) | `cuhelper` se colgaba al pedir primero el tamaño de la pantalla (`CGDisplayBounds`) | Pide antes la lista de ventanas, vigilante de 10 s y el shim le pasa el rectángulo (2026-12-16) |
| Uso del ordenador: Claude ve la pantalla pero **los clics fallan** (`apps.restMayClickAt is not a function`, 18.57) ([bug #9](../../bugs/#9-uso-del-ordenador-los-clics-fallan-con-restmayclickat-is-not-a-function)) | Función nueva del addon `claude-swift` (aviso de «Permanencia») | `claude-swift.js` la añade y devuelve `false` (2026-12-16) |
| El panel del navegador se cierra o no se recoloca al cambiar a vista móvil o escritorio | `View.setBorderRadius` no existe en Electron 32 | Polyfill en `main-shim.js` |
| `[ClipboardGuard] snapshot failed — Insufficient number of arguments` | `clipboard.read()` sin argumentos y `ClipboardItem` son de Electron 45 | Polyfill en `main-shim.js` |
| `example.com` abre `chrome-error` | El DNS del operador no la resolvía | DNS 1.1.1.1 / 8.8.8.8 ([`../red-y-dns`](../red-y-dns/)) |
| `security import`: "MAC verification failed" | OpenSSL 3 exporta PKCS#12 moderno | Exportar con `-legacy` / 3DES / SHA1 |
| Navegador de los hilos: «Claude aún no está configurado del todo…» / «Claude no ha podido terminar de configurarse en tu ordenador»; Remote Control del móvil sin conexión ([bug #6](../../bugs/#6-el-navegador-de-los-hilos-y-remote-control-dicen-que-claude-no-está-configurado)) | El registro del ordenador firma con una clave guardada en el llavero bajo un grupo que exige el *entitlement* de Anthropic (`OSStatus -34018` con la firma local) y este Mac no tiene Secure Enclave | `main-shim.js`: si `claude-native` no puede crear la clave, se usa una clave P-256 por software (fichero `0600` en `~/Library/Application Support/Claude/cc-port-device-keys/`). Se declara `isHardwareBacked: false`, igual que la app hace en PCs sin TPM: no se finge hardware |
| «Approve Claude on this computer» vuelve a salir en bucle al pulsar Approve; en `main.log`: `oauth: /authorize not sent: the sessionKey cookie changed or went mid-flow`, `approval_needed` y `/api/account failed (net::ERR_BLOCKED_BY_CLIENT)` ([issue #4](https://github.com/BertoProjectt/legacy/issues/4)) | La app ata esas peticiones a la cookie `sessionKey` con la cabecera `x-desktop-session-pin` y las cancela si no ve esa cookie en `webRequest.onBeforeSendHeaders`. Electron 32 no enseña la cabecera `Cookie` en ese hook (la añade después la red), así que se cancelaban siempre | `main-shim.js` rellena `Cookie` con las cookies de la sesión para esas peticiones antes de pasarlas al hook de la app (2026-12-19). Actualiza con `update.sh --force` y reinicia Claude. Para no aplicarlo en un Mac: crea `~/Library/Application Support/Claude/cc-port-no-pin-fix` |
| Terminal de la pestaña Code: "No se ha podido iniciar el shell" (`posix_spawn failed: Permission denied`) | `asar extract/pack` pierde el bit `+x` de `node-pty/spawn-helper` (y `github-mcp-server`) | `build.sh` copia los permisos de ejecución del paquete original |
| "Cambios" de la pestaña Code vacío | La sesión no está en una carpeta con Git (el home no lo es) | Abrir la sesión en una carpeta con repositorio Git |
| Esqueleto gris al abrir | En Electron 32 sobre 10.15 una vista web puede quedarse sin fotogramas estando en pantalla (`requestAnimationFrame` no avanza) | `main-shim.js` vigila las vistas en primer plano y, si no pintan, alterna su visibilidad → las vuelve a colgar → reinicia su renderer |
| Navegador interno, menús o vistas previas **en negro** ([bug #1](../../bugs/#1-paneles-menús-y-vistas-previas-en-negro), con fotos) | Con un menú encima, la app oculta la vista y pone una foto de la página en un `<canvas>`. El canvas 2D acelerado por GPU (Intel Iris + 10.15) a veces se compone en negro aunque su contenido esté bien | `app.commandLine.appendSwitch("disable-accelerated-2d-canvas")` en `main-shim.js`: el canvas se pinta por software |
| Modales y menús largos con el interior **en negro** ([bug #4](../../bugs/#4-modales-y-menús-con-el-interior-en-negro-máscaras-degradadas)) | La GPU compone en negro las capas con `mask-image` en degradado (difuminado de scroll) | `main-shim.js` quita esas máscaras de las hojas de estilo; las de iconos (`url()`) se respetan |
| En pantalla completa la barra de título tapa la de Claude ([bug #5](../../bugs/#5-en-pantalla-completa-la-barra-de-título-tapa-la-barra-de-claude)) | Electron hace opaca la barra de título en pantalla completa y en 10.15 se ve gris | Se probó una «pantalla completa» propia (ventana a toda pantalla con los semáforos), pero el botón verde acababa en otro Espacio y no se podía salir. **Desde el 2026-12-09 se usa la pantalla completa normal de macOS** (semáforo como cualquier app) |
| Pestaña Code: «Esta versión de macOS no es compatible» (Claude Code 2.1.337: `dyld: Symbol not found: __ZTTNSt3__119basic_ostringstream…`) | El binario nuevo usa `basic_ostringstream<char>` y `std::atomic::wait/notify` de la libc++ de macOS 11+ | `compat/cxx.cpp` los añade (instanciación explícita y una espera por contador) |
| Pestaña Code se queda en una versión vieja: `Cannot perform %TypedArray%.prototype.set on a detached ArrayBuffer` al descomprimir | La app libera (`buffer.transfer(0)`) cada trozo ya escrito y `fzstd` guardaba referencias a la entrada | `node-shim.js` copia cada trozo antes de pasarlo a `fzstd` |
| 18.x: `Maximum call stack size exceeded` al transpilar ([bug #2](../../bugs/#2-claude-desktop-18-no-transpila-maximum-call-stack-size-exceeded)) | Archivos de 8 MB muy anidados desbordan la pila de esbuild-wasm | `--stack-size=56000` al proceso hijo + `ulimit -s 65520` |
| 18.x: `RegExp.escape`, `isDestroyed`, `app.isActive`, `setSharedTextureReceiver` ([bug #3](../../bugs/#3-claude-desktop-18-falla-al-arrancar-apis-que-no-existen-en-electron-32)) | APIs de Node 22–24 y Electron 39–45 | Polyfills en `node-shim.js`, `main-shim.js` y `preload-shim.js` |
| 19.x: `inject.js` se para con `tray usage patch not applied` | El código minificado usa ahora nombres con `$` (`p$u`) y la expresión del parche solo admitía `\w` | `inject.js` admite `[\w$]+` en ese parche (2026-12-22) |
| 19.x: `Failed to load Claude Native Error: dlopen(…claude-native-binding.node): Library not loaded: …/UniformTypeIdentifiers` y, detrás, `ERR_SAFE_FS_ROOT` ([bug #10](../../bugs/#10-claude-desktop-19-el-llavero-la-pestaña-code-y-el-ratón-fallan-porque-claude-native-no-carga)) | `claude-native` enlaza ahora un framework de macOS 11 | `compat/uti.m` → `libutiCompat.dylib` (clase `UTType` sobre CoreServices) + `install_name_tool` en `build.sh` |
| 19.x: `safeStorage unavailable on macOS at startup` y macOS no enseña la ventana del llavero (`suppressing keychain prompt for invalidly signed client` en el registro de `securityd`) | Un `.node` modificado y sin volver a firmar invalida el proceso entero al cargarse; `codesign --verify` de la app no lo ve. `codesign -v <pid>` sí: `code identity has been invalidated` | `build.sh` firma `claude-native` por separado antes que la app |
| 19.x: `getVisible is not a function`, `removeDeliveredPushes`, `isLimitedToChosenApps` | Funciones nuevas de Electron y de `claude-swift` | Añadidas en `main-shim.js` y `claude-swift.js` |
| Va lento justo después de instalar | Suele ser otro programa ocupando la CPU (indexadores, compilaciones). El port sí usa la GPU para componer la ventana, el vídeo y WebGL; solo el canvas 2D va por software (bug #1) | Mira el Monitor de Actividad ordenado por % CPU y espera a que acabe lo demás |

## Qué no funciona (todavía)

- **Dictado de acceso rápido** (el atajo global, macOS 14+). El dictado del chat sí funciona (es web).
- **Máquina virtual / Cowork local** (requiere Virtualization.framework de macOS 13+).
- **Lista "Dispositivos"** del chat normal: necesita Secure Enclave (ver [`../control-desde-movil`](../control-desde-movil/)); con la clave por software del 2026-12-09 el ordenador ya se registra, pero esa lista no está comprobada.
- **Navegador del hilo en negro** con un menú o aviso encima: ha vuelto a pasar en la 18.5x y se está investigando (el arreglo del [bug #1](../../bugs/#1-paneles-menús-y-vistas-previas-en-negro) sigue puesto).
- Con el panel del navegador **oculto**, `read_page` devuelve una página vacía (viewport 0×0) y las capturas fallan ("the Browser pane is not displayed"): hay que tenerlo visible.
- Si Anthropic cambia el código interno, algún parche de `inject.js` puede dejar de aplicarse. El build se para y lo avisa.

## Cómo llegamos aquí

1. Se descargó la app oficial: la descarga directa daba **403**; se sacó la URL de la API de Homebrew. La app pide macOS 13 y usa Electron 45: se cerraba al arrancar.
2. Primer apaño (descartado): un `Claude.app` que abría claude.ai en una ventana de Chrome (app web). El objetivo era la app de verdad, con navegador interno.
3. Se extrajo `app.asar` y se ejecutó sobre Electron 32 sin cambios: fallaba por sintaxis moderna → transpilado con esbuild-wasm (el esbuild nativo tampoco arranca en Catalina). 771 archivos sin errores.
4. Arrancó la pantalla de inicio de sesión. Faltaban APIs (`app.configureWebAuthn`, `registerPreloadScript`, `executeInMainWorld`, `URL.parse`…): se rellenaron en los shims.
5. Se montó el bundle completo (Helpers, `chrome-native-host`, etc.) y se instaló en `/Applications`.
6. Pestaña Code: el binario nativo de Claude Code 2.1.330 necesitaba solo **37 símbolos** que Catalina no tiene (la 2.1.337, 5 más; ya están en `compat/cxx.cpp`: vuelve a ejecutar `build.sh` para recompilar las dylibs) → tres dylibs puente compiladas con clang 12 + `install_name_tool`. Arrancó y respondió consultas reales.
7. Navegador interno: `net.WebSocket` no existe en Electron 32 → se fuerza la ruta `ws`.
8. Icono: el nuevo (Liquid Glass) viene ya renderizado en `Assets.car`; un programa Objective-C (`icon/ext.m`) lo extrae a `.icns`.
9. `claude-swift` se reescribió en JS (`shims/claude-swift.js`) con un helper nativo compilado para 10.15 (`compat/cuhelper.m`) para capturas, ventanas y apps.
10. Red rota tras cada build (`ERR_FAILED`, bloqueos de 20–60 s): se descartó proxy y certificados; la causa era el llavero ligado al *cdhash* de la firma ad-hoc → identidad de firma local estable.
11. Después: menú de uso en la barra, importación de cookies (node:sqlite, Chrome Safe Storage), permisos `+x` perdidos, el esqueleto gris y las vistas en negro (vigilante general de vistas sin fotogramas).

## Preguntas frecuentes

**¿Funciona la app de escritorio de Claude en macOS Catalina?**
La oficial no: pide macOS 13 (Electron 45 y un complemento en Swift). Este port reconstruye el mismo código de la app sobre Electron 32.3.3, el último Electron que funciona en 10.15, a partir de la app oficial que descargas tú. Probado con Claude Desktop 19.56994.1 en diciembre de 2026.

**¿Qué no funciona en el port para Catalina?**
La máquina virtual local y Cowork (necesitan Virtualization.framework de macOS 13), la lista de Dispositivos del chat normal (Secure Enclave) y leer la página o hacer capturas con el panel del navegador oculto. Todo lo demás, incluida la pestaña Code y el uso del ordenador, funciona.

**¿Es seguro?**
El código de la app es el de Anthropic y no se redistribuye: se reconstruye en tu Mac. Electron 32 ya no recibe parches de seguridad y la firma es local (ad-hoc), así que úsala con cuentas y webs de confianza.

**¿Cómo instalo Claude Desktop en un Mac antiguo con Catalina?**
Instala las Command Line Tools de Xcode y Node.js 22.12 o superior, y ejecuta `setup.sh` de esta carpeta como explica [Instalar](#instalar): descarga la app oficial y la reconstruye en tu Mac.

**¿Funciona Claude Desktop en Mojave, High Sierra, Big Sur o Monterey?**
En Mojave y High Sierra no: Electron 32 no arranca y haría falta Electron 26. En Big Sur y Monterey no lo hemos probado. En todos ellos puedes usar claude.ai en Firefox (115 ESR en Mojave y High Sierra). Más en [Claude Desktop en un Mac antiguo](../../mac-antiguo/claude-desktop/).

**¿Puedo usar Claude en un Mac antiguo sin instalar la app?**
Sí. claude.ai funciona en el navegador, con los mismos modelos y Proyectos. Lo que solo da la app es el navegador interno, el uso del ordenador y la pestaña Code.
