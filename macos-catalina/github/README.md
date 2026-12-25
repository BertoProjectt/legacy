# GitHub (CLI `gh` y GitHub Desktop) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** **`gh`**, la última, y **GitHub Desktop 3.4.16**, la última que acepta Catalina.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El CLI **`gh` 2.107.0** (la última) con un puente pequeño, y **GitHub Desktop 3.4.16**, la última versión oficial que acepta Catalina. Con `gh` con la sesión iniciada, Claude Code puede crear repos, pull requests e issues desde el Mac.

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | `gh`: fácil con el script (compila un dylib puente y firma ad-hoc). GitHub Desktop: fácil (versión antigua oficial, sin cambios) |
| Origen | `gh`: binario oficial de [cli/cli](https://github.com/cli/cli/releases) (checksum SHA-256 comprobado) + puente de 15 líneas compilado en tu Mac. GitHub Desktop: zip oficial de GitHub, firmado y notarizado |
| Seguridad | `gh` queda con firma ad-hoc (el puente solo añade una función). GitHub Desktop 3.4.16 viene firmada y notarizada por GitHub (`VEKTX9H2N7`), pero ya no recibe parches; al cambiarle el icono se firma ad-hoc |
| Versiones que funcionan | `gh` 2.107.0 con puente (sin puente: hasta la 2.82.x). GitHub Desktop 3.4.16 (Electron 32.1.2) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

**`gh`.** Desde la versión 2.83 el binario oficial está hecho para macOS 12 o posterior (`minos 12.0`; la 2.107 ya pone `minos 13.0`) y no arranca:

```
dyld: Symbol not found: _SecTrustCopyCertificateChain
  Referenced from: .../gh (which was built for Mac OS X 13.0)
  Expected in: /System/Library/Frameworks/Security.framework/Versions/A/Security
Abort trap: 6
```

Es la única función que falta: Go la usa para revisar el certificado HTTPS, y en Catalina se puede hacer lo mismo con `SecTrustGetCertificateCount` y `SecTrustGetCertificateAtIndex`.

| Versión de `gh` | `minos` | En Catalina |
|---|---|---|
| 2.55.0 – 2.65.0 | 10.13 | ✅ arranca |
| 2.70.0 – 2.82.x | 11.0 | ✅ arranca (aunque diga 11.0) |
| 2.83.0 – 2.100.0 | 12.0 | ❌ `_SecTrustCopyCertificateChain` |
| 2.107.0 | 13.0 | ❌ sin puente · ✅ con puente |

**GitHub Desktop.** La versión actual (4.0.0, Electron 44) pide macOS 13 (`LSMinimumSystemVersion 13.0`). Electron 33 dejó Catalina, así que la última que sirve es la última con Electron 32:

| GitHub Desktop | Electron | En Catalina |
|---|---|---|
| 3.4.9 – 3.4.16 | 32.1.2 | ✅ (pide 10.15) |
| 3.4.17 – 3.4.20 | 34.0.1 | ❌ pide macOS 11 |
| 3.4.21 – 3.5.2 | 36.1.0 | ❌ (macOS 11, [otros sistemas](../../mac-antiguo/github/)) |
| 4.0.0 | 44.11.2 | ❌ pide macOS 13 |

## Paso a paso

### 1. CLI `gh` (la última versión)

Necesitas las Command Line Tools (`xcode-select --install` si no tienes `clang`). Descarga y ejecuta [`instalar-gh.sh`](instalar-gh.sh):

```bash
curl -fsSLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/macos-catalina/github/instalar-gh.sh
bash instalar-gh.sh
```

Qué hace: descarga `gh_<versión>_macOS_amd64.zip` de GitHub, comprueba el SHA-256 con `gh_<versión>_checksums.txt`, compila `ghsec.dylib` (añade `SecTrustCopyCertificateChain` y reexporta todo `Security.framework`), cambia con `install_name_tool` la referencia de `gh` a `Security` por `@executable_path/../lib/ghsec.dylib`, firma los dos ad-hoc y lo deja en `~/.local/opt/gh` con un enlace en `~/.local/bin/gh`. Si ya había una instalación, la guarda como `~/.local/opt/gh.bak.<fecha>`.

Debe terminar con:

```
gh version 2.107.0 (2026-12-10)
```

Para actualizar `gh` en el futuro, vuelve a ejecutar el mismo script (no uses `brew` ni el `.pkg`: instalan el binario sin puente).

### 2. Iniciar sesión con `gh`

```bash
gh auth login --web --git-protocol https --hostname github.com
```

Te enseña un código de 8 caracteres (ya copiado en el portapapeles). Abre https://github.com/login/device, pega el código y pulsa **Authorize**. Esto lo tienes que hacer tú: Claude no puede escribir contraseñas ni códigos por ti.

Comprobar:

```bash
gh auth status        # ✓ Logged in to github.com account TU_USUARIO (keyring)
gh api user --jq .login
```

`gh` guarda el token en el Llavero de macOS. Para que `git push` por HTTPS lo use sin pedir contraseña:

```bash
gh auth setup-git
```

Prueba hecha: `git credential fill` devuelve el usuario y el token de `gh`, y `gh repo view` lee el repositorio.

### 3. GitHub Desktop 3.4.16

Es el zip oficial; solo hay que bajar esta versión concreta en vez de la última:

```bash
cd ~/Downloads
curl -fL -o GitHubDesktop-3.4.16-x64.zip https://desktop.githubusercontent.com/releases/3.4.16-ba997388/GitHubDesktop-x64.zip
ditto -x -k GitHubDesktop-3.4.16-x64.zip GHD
codesign --verify --deep --strict "GHD/GitHub Desktop.app" && echo firma-ok
spctl -a -vv "GHD/GitHub Desktop.app"     # accepted · source=Notarized Developer ID · GitHub (VEKTX9H2N7)
mv "GHD/GitHub Desktop.app" /Applications/
open -a "GitHub Desktop"
```

El zip pesa 175 MB. En la app, pulsa **Sign in to GitHub.com**: se abre el navegador, pulsa **Authorize** y vuelve a la app.

**Icono actual.** La 3.4.16 trae el icono antiguo. Para ponerle el de la versión 4.x (el archivo `.icns` oficial del repositorio de GitHub Desktop) ejecuta [`icono-github-desktop.sh`](icono-github-desktop.sh). Guarda el antiguo en `~/GitHubDesktop-electron.icns.bak` y vuelve a firmar la app ad-hoc (como en [Spotify](../spotify/)); así deja de conservar la firma de GitHub. Si el Dock sigue mostrando el anterior, ciérrala y ábrela otra vez. La versión 4.0 también tiene un icono de capas para macOS 26 que Catalina no puede dibujar.

**Actualizaciones:** no hay que bloquearlas. La propia app las desactiva en Catalina; en su log (`~/Library/Application Support/GitHub Desktop/logs/`) aparece:

```
error: [ui] Can't check for updates on macOS 10.15 or older. Next available update only supports macOS 11.0 and later
```

## Problemas que nos encontramos

| Síntoma | Causa | Solución |
|---|---|---|
| `dyld: Symbol not found: _SecTrustCopyCertificateChain` al ejecutar `gh` | `gh` 2.83 o posterior pide macOS 12/13 | `instalar-gh.sh` (puente) o usar `gh` 2.82.x |
| `brew install gh` | Homebrew no está en Catalina | Usa el script |
| La web de GitHub Desktop solo ofrece la 4.0.0 y al abrirla dice que necesita macOS 13 | Electron 44 | Descarga la 3.4.16 con el enlace de arriba |
| `Error reporting opt in: Unexpected status: (403)` en el log de GitHub Desktop | Ping de estadísticas rechazado | Inofensivo, la app funciona |

## Revertir

```bash
gh auth logout   # primero, si quieres quitar el token del Llavero
rm ~/.local/bin/gh && mv ~/.local/opt/gh ~/.Trash/
mv "/Applications/GitHub Desktop.app" ~/.Trash/
```

## Preguntas frecuentes

**¿Cuál es la última versión de GitHub Desktop para macOS Catalina?**
GitHub Desktop 3.4.16, la última con Electron 32. Desde la 3.4.17 pide macOS 11, y la 4.0.0 pide macOS 13. Se descarga de desktop.githubusercontent.com con el enlace de la guía y está firmada y notarizada por GitHub.

**¿Funciona el CLI de GitHub (gh) en Catalina?**
Sí. Hasta la 2.82.x arranca tal cual. Desde la 2.83 falla con «Symbol not found: _SecTrustCopyCertificateChain», y el script de esta guía instala la última con un puente pequeño que añade esa función.

**¿GitHub Desktop se actualiza sola a una versión que no abre?**
No. En Catalina la app 3.4.16 detecta que la siguiente versión pide macOS 11 y no busca actualizaciones.

**¿Para qué sirve tener gh con la sesión iniciada?**
Para que Claude Code (u otro agente) pueda crear repositorios, pull requests, issues y hacer merge desde tu Mac, con tu cuenta, sin que tengas que copiar tokens.

[← Volver a macOS Catalina](../README.md)
