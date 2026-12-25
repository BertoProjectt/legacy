# Claude Code con Opus 5.6, Opus 5.5 y Sonnet 5.6 en macOS 10.15 Catalina

[English version](README.en.md) · ¿Otra versión de macOS? Ver [Claude Code en Big Sur, Monterey, Mojave…](../../mac-antiguo/claude-code/)

> **Estado: ✅ funciona.** Claude Code con **Opus 5.6** en la terminal y en VS Code. Pide la versión **2.1.354 o superior**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

**Probado el 22 de diciembre de 2026: Opus 5.6 y Sonnet 5.6 funcionan en Catalina.** Necesitan Claude Code **2.1.354 o superior**; lo hemos ejecutado con la **2.1.355** en macOS 10.15.7, y Opus 5.6 también usando herramientas (ejecutar un comando y leer el resultado). Vuelve a ejecutar [`actualizar-claude-code.sh`](actualizar-claude-code.sh), comprueba `claude --version` y lanza `claude --model claude-opus-5-6` o `claude --model claude-sonnet-5-6`. Si algo falla, vuelve a la anterior con `bash actualizar-claude-code.sh 2.1.337`.

Claude Code en la terminal y en VS Code en un Mac con macOS 10.15 Catalina, **sin actualizar el sistema**. Probado con **Opus 5.6**, Sonnet 5.6, Haiku 5.5 y Opus 5.5 en Claude Code **2.1.355**.

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Media · dylibs puente o parche de versión |
| Origen | npm oficial de Anthropic (2.1.112) y binario nativo oficial de npm, reenlazado a las dylibs puente en tu Mac |
| Seguridad | El binario reenlazado pierde la firma de Anthropic y se firma ad-hoc en local. El parche de versión puede dejar de valer sin aviso. |
| Sistema | macOS 10.15.7 Catalina, Intel x86_64 |
| Versión que funciona | **Claude Code nativo 2.1.355** (probado el 22 de diciembre de 2026 en la terminal y en la pestaña Code de [Claude Desktop](../claude-desktop/); antes, la 2.1.337, y la 2.1.350 [dentro de VS Code](../vscode-actual/)) con dylibs puente vía [`actualizar-claude-code.sh`](actualizar-claude-code.sh) · plan B: CLI `@anthropic-ai/claude-code@2.1.112` (JS puro) con la versión parcheada a `2.1.280` |
| Editor | VS Code 1.94.2 / 1.97.2 + extensión Claude Code **1.0.31** → ver [`../vscode`](../vscode/) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## Ruta rápida (recomendada): que Claude Code se actualice solo

1. **Instala la 2.1.112** (`npm install -g @anthropic-ai/claude-code@2.1.112`). Arranca tal cual en Catalina y ya funciona con modelos anteriores como **Opus 4.6** (`claude --model claude-opus-4-6`). Opus 5.5 y 5.6 todavía no: el servidor pide la 2.1.280 para Opus 5.5 y la 2.1.354 para Opus 5.6.
2. **Pídele que se actualice a sí mismo** con [`actualizar-claude-code.sh`](actualizar-claude-code.sh): compila las tres dylibs puente, descarga el binario nativo **oficial** de npm (`@anthropic-ai/claude-code-darwin-x64`), lo enlaza a ellas, lo firma ad-hoc y lo instala en `~/.local/bin/claude`. Es la versión real más nueva, no un número de versión cambiado, y no necesita Claude Desktop. Probado con la **2.1.355** respondiendo con Opus 5.6 el 22 de diciembre de 2026. Detalles en el [paso 5](#5-claude-code-nativo-actual-con-dylibs-puente).
3. **Pídele lo que quieras instalar** siguiendo [AGENTS.md](../../AGENTS.md).

Los pasos 1–4 de abajo son el **plan B**, el primer camino que usamos: la 2.1.112 con el número de versión cambiado a 2.1.280.

## ¿Qué opción elegir?

| Opción | Versión | Opus 5.5 | Opus 5.6 y Sonnet 5.6 | Actualizar | Cuándo usarla |
|---|---|---|---|---|---|
| **Nativo actual + dylibs puente** (recomendada) | La última (probada la 2.1.355) | ✅ | ✅ Desde la 2.1.354 | Vuelve a ejecutar el script | Casi siempre |
| **2.1.112 tal cual** | 2.1.112 | ❌ (Opus 4.6 sí) | ❌ | No | Para empezar, o para lanzar el script |
| **2.1.112 con la versión parcheada** (plan B) | 2.1.112 que dice ser 2.1.280 | ✅ | ❔ Sin probar | No, y puede dejar de valer | Si las dylibs puente fallan |
| **claude.ai en el navegador** | La web | ✅ | ✅ | Sola | Si solo quieres chatear, sin tocar código |

No hace falta actualizar macOS ni usar OpenCore Legacy Patcher. Para elegir entre la web, la app y Claude Code, mira [Claude en un Mac antiguo](../../mac-antiguo/claude/).

---

## El problema

- A partir de `@anthropic-ai/claude-code@2.1.114`, la CLI dejó de ser JavaScript puro y pasó a envolver un **binario nativo** compilado para macOS 13+. En Catalina revienta con:
  ```
  dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
  Referenced from: .../native-binary/claude (which was built for Mac OS X 13.0)
  Expected in: /usr/lib/libc++.1.dylib
  ```
  Instalando `@latest` con npm, el mismo error sale desde `~/.nvm/versions/node/<versión>/bin/claude`. Y con `npm install -g @anthropic-ai/claude-code@2.1.280` la instalación ni siquiera trae `cli.js`; al ejecutarlo sale:
  ```
  Error: claude native binary not installed.
  Either postinstall did not run (--ignore-scripts, some pnpm configs)
  or the platform-native optional dependency was not downloaded
  (--omit=optional).
  ```
- Lo mismo le pasa a la extensión de VS Code `anthropic.claude-code` a partir de la 2.x (por ejemplo 2.1.323 y 2.1.325): trae ese mismo binario y el panel muere con `Claude Code process terminated by signal SIGABRT`.
- El backend de Anthropic exige **CLI ≥ 2.1.280** para hablar con `claude-opus-5-5`. Con la 2.1.112 responde:
  ```
  API Error: 400 {"type":"error","error":{"type":"invalid_request_error","message":"Claude Code 2.1.112 does not support this model; version 2.1.280 or newer is required. Run 'claude update', or update the Claude desktop app, then try again.","details":{"error_code":"claude_code_version_too_old"}}}
  ```

Resumen: ni la CLI nueva ni la extensión nueva arrancan, y la CLI vieja la bloquea el servidor.

## La solución

1. **CLI Claude Code 2.1.112** (la última en JavaScript puro) con los **strings de versión cambiados a `2.1.280`**, para pasar la comprobación del servidor.
2. **Extensión de VS Code 1.0.31** (la última sin binario nativo: llama al `claude` del `$PATH`).
3. **Evitar que nada la vuelva a actualizar**: ni la CLI, ni VS Code, ni la propia CLI reinstalando la extensión.

> ⚠️ El paso 1 cambia el número de versión para saltarse el bloqueo `claude_code_version_too_old`. Puede dejar de funcionar sin aviso si Anthropic empieza a comprobar algo más que el número, y conviene que leas sus condiciones de uso. El paso 5 (Claude Code nativo) no cambia ninguna versión.

---

## Paso a paso

### 1. Node.js

Cualquier Node ≥ 18 vale. En el Mac de pruebas había dos:

- **nvm** con Node 22 (`~/.nvm/versions/node/v22.23.4`), cargado desde `~/.profile`.
- **MacPorts** con `nodejs20` y `npm10` (`/opt/local/bin`).

La CLI se instaló en un prefijo propio, `~/.npm-global` (por eso las rutas de abajo). Si usas otro, cambia las rutas.

### 2. CLI Claude Code 2.1.112 con la versión parcheada

```bash
# Si tienes nvm, quita cualquier claude instalado en la versión activa
npm uninstall -g @anthropic-ai/claude-code 2>/dev/null

# Instala 2.1.112 en tu prefijo global (ajusta la ruta a tu npm prefix)
npm install -g @anthropic-ai/claude-code@2.1.112

# Localiza el paquete instalado (ejemplo con prefix ~/.npm-global)
CC_DIR="$(npm root -g)/@anthropic-ai/claude-code"

# Backup y parche: reescribe los strings "2.1.112" por "2.1.280"
cp "$CC_DIR/cli.js" "$CC_DIR/cli.js.bak"
sed -i '' 's/"2\.1\.112"/"2.1.280"/g' "$CC_DIR/cli.js"
sed -i '' 's/"2\.1\.112"/"2.1.280"/g' "$CC_DIR/package.json"

# Comprueba
claude --version
# Debe imprimir: 2.1.280 (Claude Code)
```

En `cli.js` de la 2.1.112 hay **68** apariciones de `2.1.112`; el `sed` las cambia todas.

Con el prefijo `~/.npm-global` las rutas exactas fueron:

```bash
cp ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js.bak
sed -i '' 's/"2\.1\.112"/"2.1.280"/g' ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/cli.js
sed -i '' 's/"2\.1\.112"/"2.1.280"/g' ~/.npm-global/lib/node_modules/@anthropic-ai/claude-code/package.json
~/.npm-global/bin/claude --version   # 2.1.280 (Claude Code)
```

### 3. Que la terminal use siempre la CLI parcheada

Si tienes **nvm**, puede haber dos `claude` y el `$PATH` coger el roto (`~/.nvm/.../bin/claude`). Síntoma: en VS Code sale "un texto raro rápido" y el panel se cierra. Compruébalo:

```bash
which claude
# Debe apuntar al paquete parcheado, p. ej.: ~/.npm-global/bin/claude
```

Si apunta a nvm, quítalo de ahí:

```bash
npm uninstall -g @anthropic-ai/claude-code   # con el Node de nvm activo
```

Y deja `~/.npm-global/bin` **por delante** de nvm y las actualizaciones desactivadas. Final de `~/.profile` en el Mac de pruebas:

```bash
# MacPorts Installer addition on 2026-11-03_at_20:12:03: adding an appropriate PATH variable for use with MacPorts.
export PATH="/opt/local/bin:/opt/local/sbin:$PATH"
# Finished adapting your PATH environment variable for use with MacPorts.

export PATH=$HOME/.npm-global/bin:$PATH

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm

# Claude Code compatible con Catalina: debe ir por delante del bin de nvm
export PATH=$HOME/.npm-global/bin:$PATH
export DISABLE_AUTOUPDATER=1
export CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL=1
```

Y en `~/.claude/settings.json`:

```json
{
  "model": "claude-opus-5-6",
  "env": {
    "DISABLE_AUTOUPDATER": "1",
    "CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL": "1"
  }
}
```

`"model": "claude-opus-5-6"` hace que cada sesión nueva arranque ya con Opus 5.6 (pide la 2.1.354 o superior; con el plan B, pon `claude-opus-5-5`).

> **No ejecutes** `claude update` ni `npm install -g @anthropic-ai/claude-code` (sin versión): instalarían una versión que no arranca en Catalina.

### 4. Elegir modelo: todos los comandos actuales

Con el Claude Code nativo actual (paso 5, probado con la **2.1.355**) el menú `/model` ya lista los modelos de hoy y valen los alias cortos. Con la 2.1.112 sola, escribe el ID exacto: el menú solo conoce los modelos de entonces, y el servidor rechaza los nuevos (`claude_code_version_too_old`).

Dentro de Claude Code (terminal o panel de VS Code):

```
/model opus                  # Opus 5.6 (desde la 2.1.354; antes, Opus 5.5)
/model fable                 # Fable 5.2, el más capaz
/model sonnet                # Sonnet 5.6 (desde la 2.1.354; antes, Sonnet 5.5)
/model haiku                 # Haiku 5.5, el más rápido y barato
/model opusplan              # Opus para planear y Sonnet para ejecutar
/model claude-opus-5-5       # o cualquier ID exacto de la tabla
```

Ojo: es `/model opus`, con espacio; `/model-opus` no existe.

Al lanzar la CLI:

```bash
claude --model opus
claude --model claude-fable-5-2
ANTHROPIC_MODEL=claude-sonnet-5-5 claude
```

| Modelo | ID exacto | Alias | En Catalina |
|---|---|---|---|
| **Opus 5.6** | `claude-opus-5-6` | `opus` (2.1.354 o superior) | ✅ Probado (2.1.355) |
| **Opus 5.5** | `claude-opus-5-5` | `opus` hasta la 2.1.353 | ✅ Probado (2.1.337 y 2.1.355) |
| **Fable 5.2** | `claude-fable-5-2` | `fable` | Sin probar aún |
| **Sonnet 5.6** | `claude-sonnet-5-6` | `sonnet` (2.1.354 o superior) | ✅ Probado (2.1.355) |
| **Sonnet 5.5** | `claude-sonnet-5-5` | `sonnet` hasta la 2.1.353 | Sin probar aún |
| **Haiku 5.5** | `claude-haiku-5-5` | `haiku` | ✅ Probado (2.1.355) |
| Opus 4.6 | `claude-opus-4-6` | | ✅ Probado (también con la 2.1.112) |

Modelos anteriores que aún se pueden pedir por su ID: `claude-fable-5-1`, `claude-opus-5`, `claude-sonnet-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-sonnet-4-6` y `claude-haiku-4-5`. Alias e IDs según la [documentación oficial de Claude Code](https://code.claude.com/docs/en/model-config) (diciembre de 2026); los de Opus 5.6 y Sonnet 5.6, según las [notas de la 2.1.354](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md).

**Todos los modelos a la vista en `/model`** (probado con la 2.1.355): el menú pliega los anteriores bajo «More models». Para verlos todos y elegir con las flechas, añade esto a `~/.claude/settings.json` (guarda antes una copia). Con `replaceBuiltInOptions` la lista es fija: cuando salga un modelo nuevo, añádelo tú o quita `modelPicker`.

```json
{
  "model": "claude-opus-5-6",
  "modelPicker": {
    "replaceBuiltInOptions": true,
    "options": [
      { "model": "claude-opus-5-6", "label": "Opus 5.6" },
      { "model": "claude-sonnet-5-6", "label": "Sonnet 5.6" },
      { "model": "claude-fable-5-2", "label": "Fable 5.2" },
      { "model": "claude-haiku-5-5", "label": "Haiku 5.5" },
      { "model": "claude-opus-5-5", "label": "Opus 5.5" },
      { "model": "claude-sonnet-5-5", "label": "Sonnet 5.5" }
    ]
  }
}
```

**Esfuerzo** (cuánto piensa antes de responder; en Opus 5.6, Opus 5.5, Fable 5.2, Sonnet 5.6, Sonnet 5.5 y Haiku 5.5 viene en `medium`):

```
/effort high                 # low, medium, high, xhigh o max
/effort                      # abre el selector
```

```bash
claude --model opus --effort xhigh
```

Para que cada sesión nueva arranque con un modelo, pon `"model": "opus"` (o el ID exacto) en `~/.claude/settings.json`, como en el paso 3.

> Si el modelo te responde "No existe el modelo claude-opus-5-5" pero la orden no da error 400, ya está funcionando: es el propio modelo antiguo de la sesión opinando antes del cambio. Funcionó a la primera tras el parche.

### 5. Claude Code nativo actual con dylibs puente

**Sin Claude Desktop** (lo recomendado):

```bash
git clone https://github.com/BertoProjectt/legacy.git
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh        # la última
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh 2.1.337 # o una concreta
```

Deja las dylibs en `~/.local/share/claude-legacy/lib/`, el binario en `~/.local/share/claude-legacy/<versión>/claude` y el enlace `~/.local/bin/claude`. Para actualizar más adelante, se vuelve a ejecutar el script (no uses `claude update`). Para deshacerlo: `rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude`.

**Con el port de Claude Desktop** (como lo montamos al principio):

La pestaña **Code** del [port de Claude Desktop](../claude-desktop/) descarga el Claude Code oficial actual en
`~/Library/Application Support/Claude/claude-code/<versión>/<hash>/claude.app`. Es un binario para macOS 13 que en Catalina muere con `dyld: Symbol not found`.

Cómo lo hacemos arrancar:

1. **Dylibs puente** ([`../claude-desktop/compat/`](https://github.com/BertoProjectt/legacy/tree/main/macos-catalina/claude-desktop/compat)), compiladas por `build.sh` en `/Applications/Claude.app/Contents/Frameworks/cc-compat/`. Cada una **reexporta** la librería del sistema y añade solo lo que falta (37 símbolos con la 2.1.330; la 2.1.337 pidió 5 más: el vtable y el VTT de `basic_ostringstream<char>` y las esperas atómicas `__libcpp_atomic_wait`, `__libcpp_atomic_monitor` y `__cxx_atomic_notify_all`):
   - `libcxxCompat.dylib` → `/usr/lib/libc++.1.dylib` + instancias de `std::basic_stringbuf` / `basic_stringstream` (el símbolo `__ZTVNSt3__115basic_stringbuf…` del error).
   - `libSystemCompat.dylib` → `/usr/lib/libSystem.B.dylib` + `__ulock_wait2`, `posix_spawn_file_actions_addfchdir`, `preadv`/`pwritev` (y variantes `2`).
   - `libicuCompat.dylib` → `/usr/lib/libicucore.A.dylib` + funciones ICU más nuevas (`ucal_getHostTimeZone`, `ulistfmt_openForType`, `unumrf_*`, `udtitvfmt_formatCalendarToResult`, `uplrules_selectForRange`…) y un arreglo para `unumf_openForSkeletonAndLocale` ([`numskel.h`](../claude-desktop/compat/numskel.h)): traduce los formatos de número de ICU 67+ al ICU 64 de Catalina, sin el que `toLocaleString` falla.
2. **Reescritura automática del binario** (`__ccFixBin` en `shims/node-shim.js`): justo después de descargarlo y antes de ejecutarlo, la app hace `install_name_tool -change` de esas tres librerías a las dylibs puente y vuelve a firmar ad-hoc. Así cada versión nueva funciona sola.
3. Polyfills de zstd (`fzstd`) y `fs.glob` en el proceso de Node de la app, que Electron 32 no trae y que hacen falta para descargar e instalar el paquete (`claude.app.tar.zst`).

Ese mismo binario funciona en la terminal, porque ya está enlazado a las dylibs puente:

```bash
CC=$(ls -d ~/Library/Application\ Support/Claude/claude-code/*/*/claude.app/Contents/MacOS/claude | tail -1)
"$CC" --version          # por ejemplo, 2.1.355 (Claude Code)
alias claude-new="\"$CC\""
```

Necesita que `/Applications/Claude.app` (el port) esté instalado. La CLI parcheada de los pasos 1–4 sigue siendo la que usa la extensión 1.0.31 de VS Code.

---

## Problemas que nos encontramos

| Síntoma | Causa | Solución |
|---|---|---|
| `{"error_code":"claude_code_version_too_old"}` | El servidor exige CLI ≥ 2.1.280 | Parche de versión (paso 2) |
| `dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…` | Binario nativo para macOS 13 | CLI 2.1.112 (JS) o dylibs puente (paso 5) |
| `Error: claude native binary not installed` | `npm i -g …@2.1.280` en Catalina no trae `cli.js` | No instalar ≥ 2.1.114 por npm |
| En VS Code "texto raro" y el panel se cierra | El `$PATH` encuentra el `claude` roto de nvm | Quitarlo de nvm y poner `~/.npm-global/bin` delante (paso 3) |
| "Anoche funcionaba y esta mañana no" (vuelve el `dyld` en VS Code) | La CLI reinstala la extensión 2.x al conectarse a VS Code | `autoInstallIdeExtension: false` + `CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL=1` (ver [`../vscode`](../vscode/)) |
| `Permission to use Bash has been denied because Claude Code is running in don't ask mode` | `defaultPermissionMode: dontAsk` en la configuración | `/config` → **defaultPermissionMode** = `default` o `acceptEdits`, o lanzar `claude --permission-mode default` (o `Shift+Tab` en la sesión) |
| `You're out of extra usage · resets …` / `You've hit your limit` | Límite de uso de la cuenta | Esperar a la hora que indica |
| `ERROR Failed to initialize NumberFormat` al arrancar (por ejemplo con `claude --continue`) | El ICU 64 de Catalina no entiende los formatos de número que pide Claude Code (`integer-width/*`, de ICU 67+). No depende del idioma: cambiar `LANG`/`LC_ALL` no lo arregla | `git pull` en el repo y volver a ejecutar `actualizar-claude-code.sh` (arreglado el 14-12-2026) |
| La interfaz de Claude Code sale en inglés | No existe opción oficial de idioma para la interfaz | Las respuestas sí: pon en `~/.claude/CLAUDE.md` que responda en español |
| `claude` abre una versión antigua aunque `~/.local/bin/claude` sea la nueva | Hay otro `claude` antes en el `$PATH` (nvm o `~/.npm-global/bin`), o un script propio que lo busca con `command -v claude` | `type -a claude` enseña todos y en qué orden. Pon `export PATH="$HOME/.local/bin:$PATH"` **al final** de `~/.profile` (después de nvm) y de `~/.zshrc`, usa la ruta completa `$HOME/.local/bin/claude` en tus scripts y abre una terminal nueva |
| En `/model` sale `cc-update-required-1` como «Custom model», y es el modelo por defecto | Quedó guardado en `~/.claude/settings.json` un marcador que no es un modelo real | Cambia `"model"` por `"claude-opus-5-6"` en ese archivo, o elige otro en `/model` |

## Qué puede romperlo

- Si Anthropic empieza a validar **capacidades reales** (no solo el número de versión), el parche del paso 2 deja de funcionar. Queda el paso 5.
- Cada vez que VS Code, la extensión o la CLI se autoactualicen vuelves al punto de partida. Mantén desactivadas las actualizaciones (pasos 3 y [`../vscode`](../vscode/)).

## Revertir

```bash
# Restaurar la CLI original
CC_DIR="$(npm root -g)/@anthropic-ai/claude-code"
mv "$CC_DIR/cli.js.bak" "$CC_DIR/cli.js"

# O reinstalar limpio (ojo: @latest no arranca en Catalina)
npm install -g @anthropic-ai/claude-code@2.1.112
```

## Cómo llegamos aquí

0. Lo primero que funcionó fue la 2.1.112 tal cual, con **Opus 4.6**: los modelos nuevos los rechazaba el servidor.
1. Se intentó instalar lo último (`npm install -g @anthropic-ai/claude-code@latest`): error `dyld` de libc++.
2. Se volvió a la 2.1.112, que funcionaba, pero el servidor rechazaba Opus 5.5 (`claude_code_version_too_old`).
3. `npm install -g @anthropic-ai/claude-code@2.1.280` se instaló en el Node de nvm sin `cli.js` (solo `cli-wrapper.cjs`/`install.cjs`): "native binary not installed".
4. Se parchearon los 68 strings de versión de la 2.1.112 a 2.1.280 y Opus 5.5 funcionó.
5. Más tarde, el [port de Claude Desktop](../claude-desktop/) trajo las dylibs puente, con las que arranca el Claude Code nativo actual.
6. Por último, [`actualizar-claude-code.sh`](actualizar-claude-code.sh) hace lo mismo sin Claude Desktop, para que el propio Claude Code 2.1.112 se pueda actualizar solo.

## Preguntas frecuentes

**¿Funciona Claude Code en macOS Catalina?**
Sí. La versión oficial pide macOS 13, pero en macOS 10.15.7 Catalina el binario nativo oficial (probado con la 2.1.355, diciembre de 2026) funciona enlazado a tres dylibs puente que [`actualizar-claude-code.sh`](actualizar-claude-code.sh) compila en tu propio Mac, y responde con Claude Opus 5.6. Sin actualizar macOS y sin tocar SIP.

**¿Por qué Claude Code falla con "dyld: Symbol not found" en Catalina?**
Desde la 2.1.114 el paquete de npm envuelve un binario nativo compilado para macOS 13 que usa símbolos del sistema y de la biblioteca de C++ que no existen en 10.15. Las dylibs puente del paso 5 los aportan.

**¿Qué significa "claude_code_version_too_old"?**
El servidor rechaza versiones antiguas del CLI para los modelos más nuevos: la 2.1.112 sigue funcionando en Catalina como JavaScript puro y sirve con Opus 4.6, pero Opus 5.5 pide la 2.1.280 o posterior. La ruta rápida de arriba instala la versión actual de verdad.

**¿Funcionan Claude Opus 5.6 y Sonnet 5.6 en macOS Catalina?**
Sí. Probados el 22 de diciembre de 2026 en macOS 10.15.7 con Claude Code 2.1.355; Opus 5.6 también ejecutando comandos con sus herramientas. Hace falta la 2.1.354 o posterior: vuelve a ejecutar [`actualizar-claude-code.sh`](actualizar-claude-code.sh) y lanza `claude --model claude-opus-5-6` o `claude --model claude-sonnet-5-6`.

**¿Cómo cambio de modelo en Claude Code (Opus 5.6, Opus 5.5, Fable 5.2, Sonnet 5.6, Haiku 5.5)?**
Escribe `/model opus`, `/model fable`, `/model sonnet` o `/model haiku`, o lanza `claude --model claude-opus-5-6`. Con la 2.1.112 hay que usar el ID exacto y solo sirven modelos anteriores; con el Claude Code nativo del paso 5 valen los que conozca tu versión (Opus 5.6 y Sonnet 5.6, desde la 2.1.354). La lista completa está en el [paso 4](#4-elegir-modelo-todos-los-comandos-actuales).

**¿Funciona Claude Code dentro de VS Code en Catalina?**
Sí, con VS Code 1.94.2 o 1.97.2 y la extensión de Claude Code 1.0.31, la última sin binario nativo. Mira la [guía de VS Code](../vscode/README.md).

**¿Cuál es la última versión de Claude Code que funciona en Catalina?**
Con las dylibs puente de esta guía funciona el binario nativo oficial (probado con la 2.1.355 en la terminal y con la 2.1.350 dentro de VS Code, en diciembre de 2026), y el script se puede volver a ejecutar para actualizar. Sin ese arreglo, la última que arranca tal cual es la 2.1.112.

**¿Cómo instalo Claude Code en un Mac antiguo con Catalina?**
Instala la 2.1.112 con `npm install -g @anthropic-ai/claude-code@2.1.112` (arranca tal cual) y ejecuta [`actualizar-claude-code.sh`](actualizar-claude-code.sh), que instala la versión actual en `~/.local/bin/claude`. Necesitas Node.js 18 o superior y las Command Line Tools de Xcode.

**¿Hay que actualizar macOS para usar Claude Code?**
No. Esta guía funciona en macOS 10.15.7 sin actualizar, sin OpenCore y sin desactivar SIP.

**¿Funciona Claude Code en Big Sur, Monterey o Mojave?**
No lo hemos probado. En Monterey el oficial debería abrir sin cambios, en Big Sur sirve el mismo script y en Mojave la 2.1.112 debería abrir con Node 20. Lo que sabemos de cada sistema está en [Claude Code en un Mac antiguo](../../mac-antiguo/claude-code/).
