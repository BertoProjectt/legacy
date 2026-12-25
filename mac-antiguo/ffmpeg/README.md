# ffmpeg en un Mac antiguo sin Homebrew: todos los macOS de El Capitan a Monterey

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** Si `brew install ffmpeg` falla, usa **MacPorts**: tiene instalador para cada macOS antiguo.

## ffmpeg en cada macOS

| macOS | Homebrew | ffmpeg con MacPorts | Instalador de MacPorts |
|---|---|---|---|
| OS X 10.11 El Capitan | ❌ No compatible | ✅ Se compila (servidores de MacPorts, dic. 2026) | `MacPorts-2.12.7-10.11-ElCapitan.pkg` |
| macOS 10.12 Sierra | ❌ | ✅ Se compila | `MacPorts-2.12.7-10.12-Sierra.pkg` |
| macOS 10.13 High Sierra | ❌ | ✅ Se compila | `MacPorts-2.12.7-10.13-HighSierra.pkg` |
| macOS 10.14 Mojave | ❌ | ✅ Se compila | `MacPorts-2.12.7-10.14-Mojave.pkg` |
| **macOS 10.15 Catalina** | ❌ | ✅ **Probado** (ffmpeg 9.0.2) | `MacPorts-2.12.7-10.15-Catalina.pkg` |
| macOS 11 Big Sur | ⚠️ Nivel 3 (pocos paquetes ya hechos) | ✅ Se compila | `MacPorts-2.12.7-11-BigSur.pkg` |
| macOS 12 Monterey | ⚠️ Nivel 3 | ✅ Se compila | `MacPorts-2.12.7-12-Monterey.pkg` |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**En resumen:** en cualquier Mac antiguo, instala MacPorts para tu macOS y ejecuta `sudo port install ffmpeg`. No pelees con Homebrew en estos sistemas ([por qué](../python-homebrew/)).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Cómo instalar **ffmpeg** en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey** cuando `brew install ffmpeg` no funciona. La respuesta es la misma en todos: **MacPorts**, que sigue teniendo un instalador para cada sistema y compila ffmpeg para cada uno.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía](../../macos-catalina/ffmpeg/)) |
| Origen | Instalador oficial de MacPorts y su port de ffmpeg, compilado desde el código de ffmpeg |
| Cómo lo sabemos | MacPorts 2.12.7 trae un `.pkg` por cada macOS, y los servidores de MacPorts compilaron ffmpeg 9.1 en 10.11, 10.12, 10.13, 10.14, 10.15, 11 y 12 en diciembre de 2026 |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · MacPorts 2.12.7 · ffmpeg 9.0.2 · diciembre de 2026 |

</details>

## Instalar ffmpeg sin Homebrew

1. **Command Line Tools** (si no las tienes): `xcode-select --install` ([qué versión para tu macOS](../xcode/)).
2. **MacPorts** para tu sistema. Los instaladores están en [macports.org/install.php](https://www.macports.org/install.php) y en [GitHub](https://github.com/macports/macports-base/releases/tag/v2.12.7). Desde la Terminal, por ejemplo en Mojave:
   ```bash
   cd ~/Downloads
   curl -fLO https://github.com/macports/macports-base/releases/download/v2.12.7/MacPorts-2.12.7-10.14-Mojave.pkg
   pkgutil --check-signature MacPorts-2.12.7-10.14-Mojave.pkg     # debe decir "signed by a developer certificate issued by Apple"
   sudo installer -pkg MacPorts-2.12.7-10.14-Mojave.pkg -target /
   ```
   Cambia `10.14-Mojave` por tu sistema según la tabla.
3. **ffmpeg**, en una ventana nueva de Terminal:
   ```bash
   sudo port selfupdate
   sudo port install ffmpeg
   ffmpeg -version | head -1
   ```
   Si los servidores de MacPorts ya lo compilaron para tu sistema, lo descarga hecho; si no, lo compila en tu Mac (tarda un rato). En Catalina `/opt/local` acabó ocupando **1,1 GB**, porque ffmpeg trae unas 435 dependencias.

## Por qué fallan las formas habituales en un Mac antiguo

| Forma | Qué pasa |
|---|---|
| `brew install ffmpeg` | Homebrew no admite 10.15 ni anteriores; en Big Sur y Monterey (Intel) es nivel 3 y suele compilarlo todo desde el código |
| Compilaciones estáticas de la web | Las actuales están hechas para macOS 12 o posterior: en Catalina, `dyld: Symbol not found` (probado) |
| evermeet.cx | Quitaron su API de descarga (`410`), y su espejo pide TLS 1.3, que el `curl` de Catalina no tiene (probado) |

## Preguntas frecuentes

**¿Cómo instalo ffmpeg en un Mac sin Homebrew?**
Con MacPorts: instala el paquete de MacPorts para tu macOS desde macports.org y ejecuta sudo port install ffmpeg. Funciona desde OS X 10.11 El Capitan hasta el macOS actual.

**¿Funciona ffmpeg en macOS Catalina, Mojave o High Sierra?**
Sí, con MacPorts. Probamos ffmpeg 9.0.2 en Catalina, y los servidores de MacPorts compilaron ffmpeg 9.1 para 10.11 a 12 en diciembre de 2026.

**¿Por qué falla brew install ffmpeg en mi Mac antiguo?**
Homebrew no admite macOS 10.15 ni anteriores, y en Mac Intel con Big Sur o Monterey solo da soporte de nivel 3, casi sin paquetes ya hechos.

**¿Por qué un ffmpeg descargado dice "dyld: Symbol not found"?**
Porque las compilaciones estáticas actuales están hechas para macOS 12 o posterior. Usa MacPorts, que compila ffmpeg para tu sistema.

**¿Necesito Xcode para instalar ffmpeg con MacPorts?**
No hace falta Xcode entero: bastan las Command Line Tools de tu sistema (12.4 en Catalina). Ver [Xcode para cada macOS](../xcode/).

## Fuentes

- [Instaladores de MacPorts por macOS](https://www.macports.org/install.php) · [MacPorts 2.12.7 en GitHub](https://github.com/macports/macports-base/releases/tag/v2.12.7)
- [Port de ffmpeg en MacPorts](https://ports.macports.org/port/ffmpeg/) (9.1; resultados de cada servidor de compilación, diciembre de 2026)
- [Niveles de soporte de Homebrew](https://docs.brew.sh/Support-Tiers)
- Probado aquí: MacPorts 2.12.7 y ffmpeg 9.0.2 en macOS 10.15.7 ([guía de Catalina](../../macos-catalina/ffmpeg/))

[← Apps modernas en un Mac antiguo](../)
