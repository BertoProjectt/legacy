# macOS 10.15 Catalina · apps modernas sin actualizar el sistema

[English version](README.en.md)

> **Estado: ✅ probado en un Mac real de 2013.** Elige tu app: cada guía lleva los comandos y cómo deshacerlos.

[¿Tienes otro macOS? Elige el tuyo](../mac-antiguo/que-funciona/) · [Descargar macOS Catalina](descargar-catalina/)

> **¿Usas iMessage o FaceTime?** Apple sacó la [10.15.8](descargar-catalina/#instala-la-10158-antes-de-que-acabe-enero-de-2027) para que sigan funcionando después de enero de 2027. Sigues en Catalina.

<details class="ficha" markdown="1">
<summary>Cómo se ha probado</summary>

Guías probadas en un **MacBook Pro de finales de 2013** (MacBookPro11,1: Intel Core i5-4278U de doble núcleo a 2,6 GHz, 8 GB, Intel Iris, **sin chip T2 ni Secure Enclave**) con **macOS 10.15.7 Catalina** (19H2026), entre noviembre y diciembre de 2026. Oficialmente este Mac llega hasta Big Sur, pero la regla de este repo es **no actualizar el sistema** (ni con OpenCore Legacy Patcher): se parchean las apps, se buscan versiones antiguas o se rellenan las APIs que faltan.

Todo lo de este repositorio, incluida la web, se ha hecho desde este mismo Mac, con el Claude Code y el Claude Desktop portados.

</details>

## Apps

| App | Estado | Versión que funciona |
|---|---|---|
| **[Claude Code](claude-code/)** (CLI) | ✅ | 2.1.112, que se actualiza sola a la nativa actual (2.1.355) con dylibs puente · plan B: parcheada a 2.1.280 |
| **[Claude Desktop](claude-desktop/)** | ✅ | App oficial 19.56994.1 portada a Electron 32 |
| **[VS Code](vscode/)** + extensión Claude Code | ✅ | VS Code 1.94.2 / 1.97.2 Intel + extensión 1.0.31 |
| **[VS Code actual](vscode-actual/)** (1.151, pide macOS 12) | ✅ | VS Code 1.151.0 oficial adaptado en tu Mac con dylibs puente + extensión Claude Code 2.x nativa |
| **[Google Chrome actual](chrome-actual/)** (159, pide macOS 13) | ✅ | Chrome 159 oficial adaptado en tu Mac con dylibs puente y sandbox corregido; YouTube va, sin GPU |
| **[Discord actual](discord-actual/)** (0.0.421, pide macOS 13) | ✅ | Discord oficial adaptado en tu Mac con dylibs puente; un lanzador adapta los módulos de voz que descarga |
| **[Obsidian actual](obsidian-actual/)** (1.15, pide macOS 12) | ✅ | Obsidian oficial adaptado en tu Mac con dylibs puente; abre bóvedas y guarda notas |
| **[Signal actual](signal-actual/)** (8.38, pide macOS 13) | ✅ | Signal oficial adaptado en tu Mac con dylibs puente y un parche de una línea; muestra el QR para vincular |
| **[Notion actual](notion-actual/)** (7.48, pide macOS 13) | ✅ | App oficial de Notion adaptada en tu Mac con dylibs puente y un lanzador; abre el inicio de sesión |
| **[Brave actual](brave-actual/)** (1.101, pide macOS 13) | ✅ | Brave oficial adaptado en tu Mac con el método de Chrome actual; perfil propio, vídeo y 60 fps, sin GPU |
| **[Postman actual](postman-actual/)** (12.41, pide macOS 12) | ✅ | Postman oficial adaptado en tu Mac con dylibs puente; envía peticiones incluso sin cuenta |
| **[ChatGPT para Mac](chatgpt-actual/)** (26.12, pide macOS 13) | ✅ | La app oficial (ahora la misma que Codex) adaptada en tu Mac; sesión de Codex, sin uso del ordenador. Teams no se puede: es SwiftUI |
| **[Claude Desktop con su Electron original](claude-desktop-actual/)** (19.39, pide macOS 13) | ✅ | La app con su Electron 45 original, adaptada con dylibs puente y al lado de la de siempre; sin uso del ordenador |
| **[DeepSeek](deepseek/)** (no hay app de Mac para chatear) | ✅ | El chat oficial (chat.deepseek.com) en una app propia con Electron 32 y el icono original de DeepSeek |
| **[GitHub](github/)** (CLI `gh` y GitHub Desktop) | ✅ | `gh` 2.107.0 con puente + GitHub Desktop 3.4.16 |
| **[WhatsApp](whatsapp/)** | ✅ | WhatsApp Web oficial en una app con Electron 32.3.3 (la oficial pide macOS 12.1) |
| **[Spotify](spotify/)** | ✅ | 1.2.37.701 (icono nuevo opcional) |
| **[ffmpeg](ffmpeg/)** | ✅ | 9.0.2 con MacPorts |
| **[Codex CLI](codex/)** (OpenAI) | ✅ | codex-cli 0.175.0 con npm |
| **[Subtítulos automáticos](subtitulos-vosk/)** | ✅ | Vosk (sin Whisper) |
| **[graphify + uv + Python 3.12](uv-python-graphify/)** | ✅ | uv 0.13.10 · graphify 0.9.127 |
| **[Skills de Claude Code](skills-claude-code/)** | ✅ | 53 skills globales |
| **[PhoneBox](phonebox/)** (Android como panel del Mac) | ✅ | 0.10.20 con dylib puente (`kern.memorystatus_level`) |
| **[Control desde el móvil](control-desde-movil/)** | ⚠️ | Remote Control sí; «Dispositivos» no (sin Secure Enclave) |
| **[Tapa cerrada sin dormir](tapa-cerrada/)** mientras Claude trabaja | ✅ | Hooks de Claude Code + `pmset disablesleep`, 30 min de margen tras terminar y límites de calor, batería y 10 h |
| **[Monitor DisplayLink](displaylink/)** | ⚠️ | 60 Hz, con tirones si la CPU va cargada |
| **[Echo Dot / Alexa](echo-dot-alexa/)** | ✅ | Spotify Connect o Bluetooth |
| **[Iconos estilo Big Sur](iconos-apps/)** | ✅ (deshecho) | Icono personalizado reversible |
| **[Gather (Gather Town)](gather/)** | ❌ | 1.18.0 abre pero no entra en salas 2.0 → usar la web |
| **[Red, DNS y TLS](red-y-dns/)** | — | Problemas y soluciones |

### Otras apps que funcionan tal cual en este Mac

Versiones instaladas y su `LSMinimumSystemVersion` (por si buscas la última que abre en Catalina):

| App | Versión | macOS mínimo |
|---|---|---|
| Google Chrome | 128.0.6613.138 | 10.15 |
| Firefox | 161.0 | 10.15 |
| CapCut | 9.9.0 | 10.14 |
| LibreOffice | 7.6.2.1 | 10.15 |
| Adobe Acrobat Reader | 24.003.20180 | 10.15 |
| VLC | 3.0.8 | 10.7.5 |
| The Unarchiver | 4.3.9 | 10.13 |
| CleanMyMac X | 4.6.15 | 10.10 |
| AutoFirma | 1.7.0 | 10.8 |
| DisplayLink Manager | 1.4.0 | 10.15 ([otros macOS](../mac-antiguo/displaylink/)) |
| Command Line Tools (Xcode) | 12.4 | 10.15.4 ([otros macOS](../mac-antiguo/xcode/)) |
| LibreOffice | 25.8.7 | 10.15 ([otros macOS](../mac-antiguo/libreoffice/)) |
| Zoom Workplace | 7.2.5 | 10.15 ([otros macOS](../mac-antiguo/zoom/)) |
| Telegram Desktop | 7.5.3 | 10.13 ([otros macOS](../mac-antiguo/telegram/)) |
| Discord | 0.0.336 | 10.15 ([otros macOS](../mac-antiguo/discord/)) |
| Android File Transfer | 1.0.12 | 10.7 |
| DURecorder | 1.0.3 | 10.13 |
| Adobe Photoshop CC 2019 | — | — |

Para ver el mínimo de cualquier app:

```bash
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

## Las técnicas que se repiten

1. **Mira qué pide de verdad.** El `Info.plist` (`LSMinimumSystemVersion`) y el binario (`otool -l … | grep -A3 LC_BUILD_VERSION` → `minos`; `otool -L` → frameworks que enlaza). Si enlaza `UniformTypeIdentifiers` o `AVFAudio`, necesita macOS 11+.
2. **Busca la última versión compatible.** Casi siempre existe: VS Code 1.94.2, Spotify 1.2.37.701, Claude Code 2.1.112, Gather 1.18.0, Electron 32.3.3… Las releases de GitHub, `update.code.visualstudio.com/<versión>/…`, la API de Homebrew (`formulae.brew.sh/api/cask/<app>.json`) y el **Internet Archive** (`web.archive.org/web/<timestamp>id_/<url>` da el archivo original) son las mejores fuentes. Tablas por macOS: [Electron](../mac-antiguo/electron/), [Xcode](../mac-antiguo/xcode/), [Node](../mac-antiguo/node/), [DisplayLink](../mac-antiguo/displaylink/).
3. **Verifica la firma** de lo que descargas: `codesign -dvv App.app` (equipo del desarrollador) y `codesign --verify --strict` en cada componente.
4. **Bloquea las actualizaciones automáticas.** Si no, la app se "actualiza" a una versión que no abre. Cada app tiene su forma: `update.mode: none` (VS Code), `DISABLE_AUTOUPDATER=1` (Claude Code), quitar `SUFeedURL` (Claude Desktop), `chflags uchg` en la carpeta de descargas del actualizador (Spotify).
5. **Si faltan pocos símbolos, dylibs puente.** Una dylib que **reexporta** la del sistema y añade lo que falta + `install_name_tool -change` + firma ad-hoc. Así arranca el Claude Code nativo para macOS 13 (faltaban 37 símbolos). Ver [claude-desktop/compat](https://github.com/BertoProjectt/legacy/tree/main/macos-catalina/claude-desktop/compat).
6. **Si la app es Electron/JS, cambia el motor.** El código de la app sobre un Electron antiguo, transpilado con `esbuild-wasm` y con polyfills para las APIs nuevas.
7. **Firma estable.** Una firma ad-hoc cambia en cada build y macOS pierde los permisos y el acceso al llavero. Una identidad de firma local autofirmada lo evita.
8. **Herramientas que sí funcionan en Catalina:** MacPorts (Homebrew ya no), `uv` para Python moderno, Command Line Tools de Xcode (clang 12, swift), nvm para Node.
9. **Lo que no hay que hacer:** desactivar SIP, saltarse controles de seguridad (como la clave del Secure Enclave) o instalar binarios de fuentes no fiables.

## Requisitos generales

```bash
xcode-select --install          # clang, swift, git 2.24
sw_vers; uname -m               # 10.15.7, x86_64
```

## Preguntas frecuentes

**¿Dónde descargo macOS Catalina?**
En la App Store de Apple, gratis: el instalador es el 10.15.7. Enlaces, Mac compatibles, USB y errores en [descargar macOS Catalina](descargar-catalina/).

**¿Se puede seguir usando macOS Catalina en 2026?**
Sí. Apple ya no publica parches de seguridad para Catalina, pero muchas apps siguen funcionando: Firefox, Zoom, Telegram y LibreOffice abren tal cual, y otras (Claude Code, Claude Desktop, VS Code, Chrome, Discord) funcionan adaptándolas. Usa un navegador que todavía reciba parches: ver [navegadores en un Mac antiguo](../mac-antiguo/navegadores/).

**¿Qué apps funcionan en macOS 10.15.7?**
Las de las tablas de arriba, probadas en un MacBook Pro de 2013. Sin tocar nada van, por ejemplo, Zoom 7.2.5, Telegram 7.5.3 y LibreOffice 25.8.7. Spotify funciona con la 1.2.37.701, VS Code con la 1.97.2 y Discord con la 0.0.336.

**¿Qué hago si una app dice que necesita macOS 11, 12 o 13?**
Hay dos caminos: instalar la última versión que admite Catalina o adaptar la actual en tu propio Mac. Los dos están en las guías de esta página, con los comandos exactos. En la [tabla de apps por macOS](../mac-antiguo/que-funciona/) ves la última versión de cada una.

**¿Por qué Homebrew falla en Catalina?**
Homebrew ya no da soporte a Catalina y muchas veces tiene que compilar los paquetes, y falla. En este Mac usamos MacPorts para herramientas como ffmpeg y uv para Python 3.12: ver [ffmpeg sin Homebrew](ffmpeg/) y [Python con uv](uv-python-graphify/).

**¿Hace falta cambiar algo de la seguridad del Mac?**
No. Ninguna guía desactiva SIP ni Gatekeeper. Las apps adaptadas se firman en tu propio Mac y los scripts que las adaptan comprueban antes la firma o la huella de la app original.
