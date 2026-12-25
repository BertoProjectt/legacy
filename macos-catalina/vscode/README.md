# VS Code + extensión Claude Code en macOS 10.15 Catalina

[English version](README.en.md) · ¿Otra versión de macOS? Ver [la última VS Code para cada macOS](../../mac-antiguo/vscode/)

> **Estado: ✅ funciona.** VS Code **1.97.2** con la extensión de Claude Code, usando la CLI parcheada.

> **¿Quieres el VS Code más reciente?** El 1.151, con la extensión Claude Code 2.x, también funciona con dylibs puente: [VS Code actual en Catalina](../vscode-actual/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

VS Code 1.94.2 o 1.97.2 (Intel) con la extensión Claude Code 1.0.31, usando la CLI parcheada de [`../claude-code`](../claude-code/).

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Media · actualizaciones bloqueadas |
| Origen | Versiones antiguas oficiales de Microsoft (firmadas) y extensión oficial 1.0.31 |
| Seguridad | VS Code sin parches de seguridad recientes; ojo con extensiones y proyectos que no sean de confianza. |
| Versión que funciona | **VS Code 1.94.2** (universal) o **1.97.2** (Intel `darwin`), ambas con `LSMinimumSystemVersion` 10.15 |
| Extensión | `anthropic.claude-code@1.0.31` (la última sin binario nativo) |
| No funciona | VS Code ≥ ~1.98 (pide macOS 11/12), extensión Claude Code ≥ 2.x (binario para macOS 13) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## ¿Qué opción elegir?

| Opción | Claude Code dentro | Cuándo usarla |
|---|---|---|
| **VS Code 1.97.2 Intel** + extensión 1.0.31 (recomendada) | ✅ Panel de Claude | Mac Intel; es la que quedó en el Mac de pruebas |
| **VS Code 1.94.2 universal** + extensión 1.0.31 | ✅ Panel de Claude | Si prefieres la universal |
| **VS Code actual** | ❌ No abre (pide macOS 12) | Nunca en Catalina |
| **[Claude Code](../claude-code/) en la terminal** | ✅ La versión actual, con Opus 5.6, Sonnet 5.6 y Opus 5.5 | Si no necesitas el panel del editor |
| **Pestaña Code de [Claude Desktop](../claude-desktop/)** | ✅ Claude Code nativo | Si ya tienes el port de la app |

## El problema

- La **última** VS Code (por ejemplo 1.146.0) no abre en Catalina. Desde la terminal sale:
  ```
  dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework/Versions/A/AVFAudio
    Referenced from: /Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework
    Reason: image not found
  ```
  y al abrirla desde Finder:
  ```
  Tienes instalada la versión 10.15.7 de macOS. Esta aplicación requiere macOS 12.0 o posterior.
  ```
- La extensión Claude Code 2.x trae un binario para macOS 13 y el panel muere con `Claude Code process terminated by signal SIGABRT` y el error `dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…`.
- VS Code se **autoactualiza** a una versión que ya no abre, y la CLI de Claude Code **reinstala la extensión 2.x** por su cuenta.

Por qué: VS Code es una app de Electron, y desde Electron 33 pide macOS 11. Mira [Electron para cada macOS](../../mac-antiguo/electron/).

## Paso a paso

### 1. VS Code 1.94.2 (universal)

```bash
cd /tmp
curl -L -o vscode.zip "https://update.code.visualstudio.com/1.94.2/darwin-universal/stable"
unzip -q vscode.zip -d vscode-extract
rm -rf "/Applications/Visual Studio Code.app"
mv "vscode-extract/Visual Studio Code.app" /Applications/
xattr -dr com.apple.quarantine "/Applications/Visual Studio Code.app"
"/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" --version
# Debe imprimir: 1.94.2
```

Comprueba el mínimo de sistema de cualquier versión antes de instalarla:

```bash
plutil -extract LSMinimumSystemVersion xml1 -o - "Visual Studio Code.app/Contents/Info.plist"
# <string>10.15</string>
```

**Alternativa: 1.97.2 Intel.** Es la que quedó instalada al final en el Mac de pruebas y también abre en Catalina:

```bash
mkdir -p /tmp/vscode-old && cd /tmp/vscode-old
curl -fL -o vscode.zip "https://update.code.visualstudio.com/1.97.2/darwin/stable"
unzip -q -o vscode.zip
grep -A1 CFBundleShortVersionString "Visual Studio Code.app/Contents/Info.plist"   # 1.97.2
grep -A1 LSMinimumSystemVersion "Visual Studio Code.app/Contents/Info.plist"      # 10.15
# Guarda la versión rota como backup en vez de borrarla
mv "/Applications/Visual Studio Code.app" "$HOME/Downloads/Visual Studio Code 1.146 (backup).app"
cp -R "/tmp/vscode-old/Visual Studio Code.app" /Applications/
xattr -dr com.apple.quarantine "/Applications/Visual Studio Code.app"
```

> Ojo: la 1.97.2 **universal** (`darwin-universal`) se instaló una vez y al abrirla salió el aviso de "requiere macOS 12.0". La que funcionó fue la **Intel** (`darwin`). En caso de duda, usa la 1.94.2.

### 2. Bloquear las actualizaciones de VS Code

Desde la interfaz: `Cmd+,` (Cmd y la **coma**; `Cmd +` es el zoom) → busca `update mode` → **Update: Mode** = `none` → cierra VS Code con `Cmd+Q` y ábrelo otra vez. Si no te va el atajo: menú **Code → Preferencias → Ajustes**.

O a mano en `~/Library/Application Support/Code/User/settings.json`:

```json
{
  "claudeCode.preferredLocation": "panel",
  "update.mode": "none",
  "extensions.autoUpdate": false,
  "extensions.autoCheckUpdates": false
}
```

### 3. Extensión Claude Code 1.0.31

```bash
cd /tmp
# El marketplace sirve el .vsix comprimido en gzip, hay que descomprimirlo antes
curl -L -o claude-ext.vsix.gz \
  "https://marketplace.visualstudio.com/_apis/public/gallery/publishers/anthropic/vsextensions/claude-code/1.0.31/vspackage"
gunzip -c claude-ext.vsix.gz > claude-ext.vsix
file claude-ext.vsix   # Zip archive data (si dice gzip, no lo has descomprimido)

CODE="/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code"
"$CODE" --uninstall-extension anthropic.claude-code 2>/dev/null
"$CODE" --install-extension /tmp/claude-ext.vsix
"$CODE" --list-extensions --show-versions | grep claude
# Debe imprimir: anthropic.claude-code@1.0.31
```

Borra las 2.x que se hayan quedado en disco:

```bash
rm -rf ~/.vscode/extensions/anthropic.claude-code-2.*-darwin-x64
ls ~/.vscode/extensions/ | grep -i claude   # solo anthropic.claude-code-1.0.31
```

Guarda una copia del `.vsix` para la próxima vez:

```bash
cp /tmp/claude-ext.vsix ~/claude-code-1.0.31.vsix
```

### 4. Evita que la CLI reinstale la extensión 2.x (muy importante)

Aunque tengas `extensions.autoUpdate: false`, **la propia CLI de Claude Code** ejecuta `code --install-extension anthropic.claude-code --force` cada vez que se conecta a VS Code (al abrir VS Code, recargar la ventana o lanzar `claude` en su terminal). Eso instala la última 2.x encima de la 1.0.31 y el `dyld: Symbol not found` vuelve en el siguiente arranque (típicamente: "anoche funcionaba y esta mañana no"; en el Mac de pruebas pasó a las 02:34 y otra vez a las 14:44).

Puedes confirmarlo en los logs de VS Code:

```bash
grep -l '"install-extension":\["anthropic.claude-code"\]' ~/Library/Application\ Support/Code/logs/*/cli.log
```

Desactívalo de dos formas (pon las dos, y guarda antes copias `.bak`):

1. En `~/.claude.json`, en el nivel raíz:
   ```json
   "autoInstallIdeExtension": false
   ```
2. En `~/.claude/settings.json`, dentro de `env`:
   ```json
   "env": {
     "CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL": "1"
   }
   ```

Después reinstala la 1.0.31 encima:

```bash
"$CODE" --install-extension ~/claude-code-1.0.31.vsix --force
```

### 5. Comando `code` en la terminal (opcional)

```bash
ln -sf "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" ~/.npm-global/bin/code
```

(Se puso en `~/.npm-global/bin` porque ya está en el `$PATH` y no pide `sudo`, a diferencia de `/usr/local/bin`.)

### 6. Usar Claude dentro de VS Code

- Atajo `Cmd + Esc`, o
- `Cmd + Shift + P` → `Claude Code: Run Claude` / `Claude Code: Focus`, o
- el icono de Claude (⁕) en la barra lateral.

La primera vez en una carpeta pregunta "Is this a project you created or one you trust?": pulsa Enter (opción 1). Para el modelo: `/model claude-opus-5-5` (ver [`../claude-code`](../claude-code/)).

## Problemas que nos encontramos

| Síntoma | Causa | Solución |
|---|---|---|
| "requiere macOS 12.0 o posterior" | VS Code se autoactualizó | Reinstalar 1.94.2/1.97.2 Intel + `update.mode: none` |
| `dyld: Library not loaded: …AVFAudio.framework` | VS Code demasiado nuevo | Igual que arriba |
| `open -a "Visual Studio Code"` → `Unable to find application` o `LSOpenURLsWithRole() failed with error -10825` | LaunchServices no ha registrado la app recién copiada | Lanzar el ejecutable directamente: `"/Applications/Visual Studio Code.app/Contents/MacOS/Electron" ~/mi-proyecto &` (o `…/MacOS/Code` según versión), o `lsregister -f` |
| Panel Claude: `SIGABRT` + `dyld: Symbol not found` | Extensión 2.x | Extensión 1.0.31 + paso 4 |
| La extensión no aparece en VS Code tras cambiar de versión | El perfil de extensiones de la versión nueva está vacío | Reinstalar el `.vsix` con VS Code cerrado (`osascript -e 'quit app "Code"'`) |

## Revertir

Instala la versión que quieras con el mismo método y borra `update.mode` de los ajustes. La copia de la versión anterior queda en `~/Downloads/Visual Studio Code 1.146 (backup).app` (no abre en Catalina; se puede borrar).

## Preguntas frecuentes

**¿Cuál es la última versión de VS Code para macOS Catalina?**
VS Code 1.94.2 (universal) o 1.97.2 (Intel), las dos con sistema mínimo 10.15. Desde la 1.98 más o menos VS Code pide macOS 11 o 12, y las últimas no abren porque falta el framework AVFAudio.

**¿Qué extensión de Claude Code funciona en Catalina?**
La 1.0.31 de `anthropic.claude-code`, la última sin binario nativo. La 2.x hace que el panel de Claude se cierre con SIGABRT y un error de dyld, porque su binario pide macOS 13.

**¿Cómo evito que VS Code se actualice solo?**
Pon **Update: Mode** en `none` e instala la extensión desde su archivo `.vsix`, como explica el paso a paso. Si no, VS Code se actualiza a una versión que no abre y el CLI de Claude Code reinstala la extensión 2.x.

**¿Qué hago si VS Code dice «Esta aplicación requiere macOS 12.0 o posterior»?**
Instala VS Code 1.97.2 (Intel) o 1.94.2 (universal) como explica el paso a paso, y bloquea las actualizaciones. No hace falta actualizar macOS.

**¿Qué versión de VS Code funciona en Big Sur, Mojave o High Sierra?**
Según las notas oficiales: la 1.85 en High Sierra y Mojave, y hasta la 1.106 en Big Sur. Sin probar en esos sistemas; el detalle está en [la última VS Code para cada macOS](../../mac-antiguo/vscode/).
