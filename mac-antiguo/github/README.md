# GitHub Desktop y `gh` en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** Qué **GitHub Desktop** y qué **`gh`** funcionan en tu macOS, y cómo instalarlos.

## Última versión de GitHub Desktop para cada macOS

| macOS | Último GitHub Desktop | Su Electron | Último `gh` que arranca tal cual | Estado |
|---|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **3.1.7** | 19 | ❔ Sin probar | Desktop 3.1.8 pasó a Electron 22, y [desde Electron 20 pide 10.13](../electron/) |
| macOS 10.13 High Sierra / 10.14 Mojave | **3.3.13** | 26 | ❔ Sin probar | Según el código fuente: Electron 28 (Desktop 3.3.14) ya no funciona ahí |
| **macOS 10.15 Catalina** | **3.4.16** | 32 | **2.82.x** (la última, 2.107, con puente) | ✅ Probado: [guía y scripts](../../macos-catalina/github/) |
| macOS 11 Big Sur | **3.5.2** | 36 | **2.82.x** (`minos 11.0`) | Según el código fuente: Electron 38 (Desktop 3.5.3) dejó macOS 11 |
| macOS 12 Monterey | **3.6.7** | 42 | **2.100.0** (`minos 12.0`) | Según el código fuente: desde la 3.6.7 la app deja de actualizarse por debajo de macOS 13 |
| macOS 13 o posterior | La actual (4.x) | 44 | La actual | GitHub Desktop 4.0.0 pide macOS 13 |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**En resumen:** en un Mac anterior a macOS 13 puedes seguir usando GitHub Desktop si descargas la última versión para tu sistema en lugar de la que ofrece la web.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **GitHub Desktop** y qué **GitHub CLI (`gh`)** funcionan en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, por qué la descarga de la web de GitHub dice que necesita macOS 13 y cómo instalar la versión correcta sin actualizar macOS.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía con scripts](../../macos-catalina/github/)) |
| Origen | Versiones oficiales de GitHub Desktop (firmadas y notarizadas por GitHub) y binarios oficiales de `gh` |
| Cómo lo sabemos | La versión de Electron de cada GitHub Desktop (`package.json` de cada etiqueta `release-x.y.z` en [desktop/desktop](https://github.com/desktop/desktop)) y el `minos` de cada binario de `gh` |
| Seguridad | Un GitHub Desktop antiguo no recibe arreglos. Iniciar sesión y subir cambios siguen funcionando porque usan la API normal de GitHub |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · GitHub Desktop 3.4.16 y `gh` 2.107.0 · diciembre de 2026 |

</details>

## Por qué la descarga de GitHub Desktop no funciona en un Mac antiguo

- [desktop.github.com](https://desktop.github.com) **solo ofrece la versión actual** (4.x), hecha con Electron 44, que pide **macOS 13** (`LSMinimumSystemVersion 13.0`). En un Mac más antiguo la app no abre.
- GitHub Desktop es una app **Electron**. Cada vez que GitHub la pasa a un Electron más nuevo, deja los macOS que dejó Chromium. Por eso la tabla sigue la columna de Electron.
- GitHub guarda **las versiones antiguas** en su servidor de descargas, firmadas y notarizadas. Solo hace falta el enlace correcto.

## Cómo instalar la versión correcta

1. **En Catalina**: usa la [guía de Catalina](../../macos-catalina/github/). Descarga GitHub Desktop 3.4.16, comprueba la firma de GitHub e instala el último `gh` con un pequeño puente.
2. **En otro macOS**: los mismos pasos, otra versión. Los enlaces oficiales siguen el patrón `desktop.githubusercontent.com/releases/<versión>-<8 primeros caracteres del commit de la etiqueta>/GitHubDesktop-x64.zip`:

   | Versión | Enlace oficial (Intel) |
   |---|---|
   | 3.1.7 (El Capitan, Sierra) | [`3.1.7-97eef004`](https://desktop.githubusercontent.com/releases/3.1.7-97eef004/GitHubDesktop-x64.zip) |
   | 3.3.13 (High Sierra, Mojave) | [`3.3.13-1b0804db`](https://desktop.githubusercontent.com/releases/3.3.13-1b0804db/GitHubDesktop-x64.zip) |
   | 3.4.16 (Catalina) ✅ | [`3.4.16-ba997388`](https://desktop.githubusercontent.com/releases/3.4.16-ba997388/GitHubDesktop-x64.zip) |
   | 3.5.2 (Big Sur) | [`3.5.2-14087268`](https://desktop.githubusercontent.com/releases/3.5.2-14087268/GitHubDesktop-x64.zip) |
   | 3.6.7 (Monterey) | [`3.6.7-dbc92f97`](https://desktop.githubusercontent.com/releases/3.6.7-dbc92f97/GitHubDesktop-x64.zip) |

   La de Catalina la hemos descargado y comprobado; las demás siguen el mismo patrón a partir de las etiquetas oficiales. Antes de abrir cualquiera, comprueba la firma de GitHub:

   ```bash
   VERSION=3.3.13-1b0804db      # elige la tuya en la tabla
   cd ~/Downloads
   curl -fL -o GHD.zip "https://desktop.githubusercontent.com/releases/$VERSION/GitHubDesktop-x64.zip"
   ditto -x -k GHD.zip GHD
   codesign --verify --deep --strict "GHD/GitHub Desktop.app" && echo firma-ok
   spctl -a -vv "GHD/GitHub Desktop.app"     # debe decir: GitHub (VEKTX9H2N7)
   mv "GHD/GitHub Desktop.app" /Applications/
   ```

   Si `curl` da `404`, esa versión no está en el servidor: coge la anterior de la misma fila de Electron (por ejemplo 3.3.12 en vez de 3.3.13) y busca su commit con `git ls-remote --tags https://github.com/desktop/desktop.git release-3.3.12`.
3. **`gh` (GitHub CLI)**: descarga `gh_<versión>_macOS_amd64.zip` de [las versiones de cli/cli](https://github.com/cli/cli/releases) en la versión de la tabla. En Catalina puedes tener la última con el [script del puente](../../macos-catalina/github/).
4. **Con Claude Code**: pega el [prompt para adaptar las guías](../adaptar/) y pídele que adapte la guía de GitHub a tu sistema.

**Actualizaciones:** el propio GitHub Desktop deja de actualizarse cuando la siguiente versión no admite tu macOS (en Catalina su registro dice *"Next available update only supports macOS 11.0 and later"*), así que no se rompe solo.

## Versiones de `gh` y lo que necesitan

| Versión de `gh` | Go | `minos` | Funciona en |
|---|---|---|---|
| 2.55.0 – 2.65.0 | 1.22 | 10.13 | Catalina ✅ (Go 1.22 pide 10.15 oficialmente) |
| 2.70.0 – 2.82.x | 1.23 – 1.24 | 11.0 | Big Sur. Catalina ✅ en la práctica (probado) |
| 2.83.0 – 2.100.0 | 1.25 | 12.0 | Monterey. En Catalina: `_SecTrustCopyCertificateChain` ❌ |
| 2.107.0 | 1.25+ | 13.0 | macOS 13. En Catalina ✅ con el puente |

## Preguntas frecuentes

**¿Cuál es el último GitHub Desktop para mi Mac?**
Depende de tu macOS: 3.1.7 en El Capitan y Sierra, 3.3.13 en High Sierra y Mojave, 3.4.16 en Catalina, 3.5.2 en Big Sur y 3.6.7 en Monterey. Desde macOS 13 funciona la versión actual.

**¿Por qué GitHub Desktop dice que necesita macOS 13?**
Porque la web solo ofrece la versión actual, hecha con Electron 44, que pide macOS 13. Las versiones antiguas siguen en el servidor de descargas de GitHub, firmadas y notarizadas; los enlaces están en la tabla de arriba.

**¿Es seguro usar un GitHub Desktop antiguo?**
Es la versión original de GitHub, firmada y notarizada (compruébalo con spctl como arriba). Ya no recibe arreglos, pero clonar, hacer commit, subir cambios e iniciar sesión funcionan con la API normal de GitHub.

**¿Funciona la GitHub CLI (gh) en un Mac antiguo?**
Sí. Hasta la 2.82.x arranca en Catalina y Big Sur, y hasta la 2.100.0 en Monterey. En Catalina también funciona la última con el pequeño puente de la guía de Catalina.

**¿Se actualizará GitHub Desktop solo a una versión que no abre?**
No. GitHub Desktop mira tu macOS y deja de actualizarse cuando la siguiente versión no lo admite.

## Fuentes

- [Notas de versión de GitHub Desktop](https://desktop.github.com/release-notes/) y las etiquetas de [desktop/desktop](https://github.com/desktop/desktop/tags): la versión de Electron está en el `package.json` de cada etiqueta
- [Electron 38: deja macOS 11](https://www.electronjs.org/blog/electron-38-0) · [Electron 27: deja macOS 10.13 y 10.14](https://www.electronjs.org/blog/electron-27-0) · [Electron 22: deja macOS 10.11 y 10.12](https://www.electronjs.org/blog/electron-22-0)
- [Versiones de cli/cli](https://github.com/cli/cli/releases) y el `go.mod` de cada etiqueta
- Comprobado aquí: GitHub Desktop 3.4.16 y `gh` 2.82 / 2.107 en macOS 10.15.7

[← Apps modernas en un Mac antiguo](../)
