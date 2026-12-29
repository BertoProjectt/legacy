# Apps modernas en un Mac antiguo: qué versión funciona en cada macOS

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** La última versión de cada app para tu macOS, de **High Sierra a Ventura**, sin actualizar el sistema.

**Lo más rápido:** [elige tu macOS y mira solo tus apps](que-funciona/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué versión de cada app funciona en **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey y 13 Ventura**, sin actualizar el sistema. Lo marcado ✅ está probado en un Mac real; el resto sale de las notas oficiales de cada fabricante (enlazadas) y se dice claramente cuando no está probado.

| Ficha | |
|---|---|
| Estado | 📚 Referencia (Catalina probado; el resto, fuentes oficiales) |
| Sistemas | macOS 10.13, 10.14, 10.15, 11, 12 y 13 en Mac Intel |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |
| Revisado | Diciembre de 2026 |

</details>

## ¿Qué macOS tengo?

Menú Apple → **Acerca de este Mac**, o en la Terminal:

```bash
sw_vers -productVersion   # p. ej. 10.15.7
uname -m                  # x86_64 = Intel, arm64 = Apple Silicon
```

## Tabla rápida: la última versión que abre en cada macOS

| App | 10.13 High Sierra / 10.14 Mojave | 10.15 Catalina | 11 Big Sur | 12 Monterey | 13 Ventura |
|---|---|---|---|---|---|
| **[Claude](claude/)** (web) | ✅ Firefox 115 ESR | ✅ Firefox actual | ✅ | ✅ | En cualquier navegador actual |
| **[ChatGPT y Gemini](ia/)** (apps: macOS 14 y 15) | ❔ Web en Firefox 115 ESR | ✅ Web en Firefox actual · ✅ app de ChatGPT 26.12 adaptada ([guía](../macos-catalina/chatgpt-actual/)) | Web · app ❌ | Web · app ❌ | En la web · la app pide macOS 14 |
| **Claude Code** (oficial pide macOS 13) | ❔ Sin probar ([ver](claude-code/)) | ✅ Nativo actual con dylibs puente ([guía](../macos-catalina/claude-code/)) | ❔ Sin probar, el mismo método debería servir ([ver](claude-code/)) | ❔ Sin probar ([ver](claude-code/)) | Actual (oficial) |
| **Claude Desktop** (oficial pide macOS 13) | ❌ Electron 32 no arranca: necesitaría Electron 26 | ✅ Port a Electron 32.3.3 ([guía](../macos-catalina/claude-desktop/)) (19.56) · la 19.39 con su Electron original ([guía](../macos-catalina/claude-desktop-actual/)) | ❔ Sin probar ([ver](claude-desktop/)) | ❔ Sin probar ([ver](claude-desktop/)) | Actual (oficial) |
| **Google Chrome** | 116.0.5845.187 | 128 oficial · ✅ 159 adaptado ([guía](../macos-catalina/chrome-actual/)) | 138 | 150 | Actual (159) |
| **Firefox** | 115 ESR (parches hasta marzo de 2027) | Actual (162, pide 10.15) ✅ | Actual | Actual | Actual |
| **VS Code** | 1.85 | 1.97.2 Intel / 1.94.2 universal ✅ ([guía](../macos-catalina/vscode/)) · ✅ 1.151 adaptado ([guía](../macos-catalina/vscode-actual/)) | 1.106 | 1.151 (sin soporte de Microsoft) | 1.151 (sin soporte de Microsoft) |
| **[Spotify](spotify/)** | 1.2.20.1218 | 1.2.37.701 ✅ ([guía](../macos-catalina/spotify/)) | 1.2.66.447 | 1.2.98.301 | Actual (1.3) |
| **[Codex CLI](codex/)** (OpenAI) | ❔ Con Node 16, sin probar | ✅ Tal cual ([guía](../macos-catalina/codex/)) | ❔ Debería funcionar | ❔ Debería funcionar | ❔ Debería funcionar |
| **[GitHub Desktop](github/)** | 3.3.13 | 3.4.16 ✅ ([guía](../macos-catalina/github/)) | 3.5.2 | 3.6.7 | Actual (4.0) |
| **[Electron](electron/)** (para apps propias) | 26 | 32 | 37 | 43 | Actual |
| **[Node.js](node/)** (binarios oficiales) | 16 | 20 (22 ✅ en la práctica) | 22 | 22 | Actual (desde 13.5) |
| **[ffmpeg](ffmpeg/)** (MacPorts) | ✅ Se compila | ✅ Probado ([guía](../macos-catalina/ffmpeg/)) | ✅ Se compila | ✅ Se compila | Con MacPorts |
| **[DisplayLink](displaylink/)** (monitores USB) | 4.3.1 en High Sierra · 5.2.6 en Mojave | Manager 1.4.0 ✅ ([guía](../macos-catalina/displaylink/)) | Manager 1.9.0 | 1.9.0 (12.0–12.2) · 1.11.0 (desde 12.3) | Manager 14.2.0 (desde 13.5) |
| **[Xcode](xcode/)** (y Command Line Tools) | 10.1 en High Sierra · 11.3.1 en Mojave | 12.4 ✅ (Command Line Tools probadas) | 13.2.1 | 14.2 | 15.2 (pide 13.5) |
| **[LibreOffice](libreoffice/)** | 7.4.7 en High Sierra · 7.5.9 en Mojave | 25.8.7 ✅ | Actual (26.8) | Actual (26.8) | Actual (26.8) |
| **[Microsoft Office](office/)** (Word, Excel, PowerPoint) | 16.43 en High Sierra · 16.54 en Mojave | 16.66 (instalador comprobado) | 16.77 | 16.89.1 | 16.101 |
| **[Discord](discord/)** (el actual pide macOS 13) | 0.0.297 | 0.0.336 oficial · ✅ 0.0.421 adaptado ([guía](../macos-catalina/discord-actual/)) | 0.0.402 | 0.0.419 | Actual |
| **[Zoom](zoom/)** | 6.7.6 (ya no entra en reuniones) | Actual (7.2.5) ✅ | Actual | Actual | Actual |
| **[Telegram](telegram/)** | Actual | Actual (7.5.3) ✅ | Actual | Actual | Actual |
| **[Photoshop](photoshop/)** (el actual pide macOS 14) | 21 (2020) en High Sierra · 22 (2021) en Mojave | 23 (2022) | 25 (2024) | 25 (2024) | 26 (2025) |
| **[Microsoft Teams](teams/)** (la app pide un macOS reciente) | ❌ | En Firefox | En Firefox | En Firefox | En la web, con Firefox o Chrome |
| **[Minecraft Java](minecraft/)** (el actual pide macOS 12) | ❌ | ❔ Lanzador sí; el juego, sin garantía | ❔ Lanzador sí; el juego, sin garantía | Actual, con Vulkan 1.3 | Actual, con gráfica compatible con Vulkan 1.3 |
| **[Docker Desktop](docker/)** (el actual pide macOS 14) | 2.3.0.5 en High Sierra · 4.11.1 en Mojave | 4.15.0 | 4.24.2 | 4.41.2 | 4.48.0 |
| **[OBS Studio](obs/)** (el actual pide macOS 13) | 27.2.4 | 29.0.2 | 31.0.4 | 32.1.2 | Actual (33.0) |
| **[Steam](steam/)** | ❌ | ❌ Desde febrero de 2025 | ❌ Desde octubre de 2025 | Actual | Actual |
| **[Slack](slack/)** (la app pide macOS 14) | ❌ | En Firefox | En Firefox | En Firefox o Chrome | En la web, con Firefox o Chrome |
| **[Blender](blender/)** (Intel) | 3.4 | 3.6 LTS | 4.5 LTS | 4.5 LTS | 4.5 LTS (Intel) · 5.3 (chip de Apple) |
| **[Audacity](audacity/)** | 3.7.9 (`.dmg` de Intel) | 3.7.9 | 3.7.9 | 3.7.9 | Actual (4.0) |
| **[VLC y HandBrake](vlc/)** | Actuales | Actuales | Actuales | Actuales | Actuales |
| **[Dropbox y Google Drive](dropbox-google-drive/)** | Dropbox simplificado · Drive en la web | Dropbox simplificado · Drive en la web | Dropbox · Drive en la web | Dropbox · Drive en la web | Dropbox · Drive (actuales) |
| **[Brave](brave/)** | 1.57.64 | ✅ 1.101 adaptado (el último oficial es el 1.69.168) | 1.80.125 | 1.92.144 | Actual (1.101) |
| **[Microsoft Edge](edge/)** | 116 | 128 | 138 | 150 | Actual |
| **[Opera](opera-vivaldi/)** | 102 | 114 | 122 | 134 | Actual |
| **[Vivaldi](opera-vivaldi/)** | 6.2 | 6.9 | 7.5 | 8.1 | Actual |
| **[Bitwarden](1password-bitwarden/)** | 2023.12.1 | 2024.12.1 | 2025.12.0 | 2026.11.0 | Actual |
| **[1Password](1password-bitwarden/)** | 1Password 7 | 8.10.60 | 8.10.60 | Actual | Actual |
| **[Safari](safari/)** | 13.1.2 en High Sierra · 14.1.2 en Mojave | 15.6.1 | 16.6.1 | 17.6 | 18.6 |
| **[TeamViewer](teamviewer/)** | 15.2 en High Sierra · 15.42 en Mojave | 15.47 | 15.71.4 | 15.71.4 | 15.82.6 |
| **[VirtualBox](virtualbox-parallels/)** | 6.1 | 7.0 | 7.1 | 7.1 | Actual (7.2) |
| **[Parallels Desktop](virtualbox-parallels/)** | 17 en High Sierra · 18.3.2 en Mojave | 18.3.2 | 18.3.2 | 20.4.1 | 26.4.1 |
| **[calibre](calibre-anki/)** | 3.48.0 en High Sierra · 5.44.0 en Mojave | 6.11.0 | 6.29.0 | 6.29.0 | 9.6.0 |
| **[Anki](calibre-anki/)** | 24.11 (qt5) | 24.11 (qt5) | 25.02.7 | 26.05 | Actual |
| **[Transmission](transmission-qbittorrent/)** | 4.0.6 | 4.0.6 | 4.1.3 | Actual | Actual |
| **[qBittorrent](transmission-qbittorrent/)** | 4.3.2 en High Sierra · 4.3.9 en Mojave | 4.6.7 | 5.0.5 | 5.0.5 | Actual |
| **[NordVPN](vpn/)** | Sin datos | 8.24.2 | 9.3.1 | 10.8.1 | 10.8.1 |
| **[Proton VPN](vpn/)** | Sin datos | Sin datos | 3.3.6 | 4.8.0 | 5.1.0 |
| **[Tailscale](vpn/)** | 1.44.0 | 1.70.0 | 1.86.2 | 1.102.4 | Actual |
| **[Cursor](cursor-zed/)** | ❌ Pide macOS 11 | ❌ Pide macOS 11 | ❔ 2.4, sin soporte | Actual | Actual |
| **[Zed](cursor-zed/)** | ❌ Pide 10.15.7 | 1.26.2 | 1.26.2 | Actual | Actual |
| **[GIMP](gimp-inkscape-krita/)** | 2.10.38 | 2.10.38 | Actual | Actual | Actual |
| **[Inkscape](gimp-inkscape-krita/)** | 1.4.2 | 1.4.2 | Actual | Actual | Actual |
| **[Krita](gimp-inkscape-krita/)** | 5.2.2 en High Sierra · 5.2.3 en Mojave | Actual | Actual | Actual | Actual |
| **[WhatsApp](whatsapp/)** | ❔ Web en Firefox 115 ESR, sin probar | ✅ WhatsApp Web en app propia (Electron 32) | En la web, con Firefox actual | App oficial (pide 12.1) | App oficial |
| **[Signal](signal/)** | ❌ Las versiones antiguas caducan | ✅ 8.38 adaptado | ❔ Sin probar; el método de Catalina debería servir | ❔ Sin probar; el método de Catalina debería servir | Actual (8.39) |
| **[Notion (app)](notion/)** | 2.3.2 | ✅ 7.48 adaptado (la última oficial es la 3.18.0) | 6.4.0 | 7.37.1 | Actual (7.48) |
| **[Obsidian](obsidian/)** | 1.5.3 | ✅ 1.15 adaptado (el último oficial es el 1.7.7) | 1.10.6 | 1.15.1 | Actual (1.16) |
| **[Postman](postman-insomnia/)** | Sin datos | ✅ 12.41 adaptado (el último oficial es el 11.63.0) | 12.34.0 | Actual | Actual (12.42) |
| **[Python y Homebrew](python-homebrew/)** | Homebrew ❌ · Python con `uv` | Homebrew ❌ · ✅ `uv` + Python 3.12 y MacPorts | Homebrew nivel 3 · `uv` | Homebrew nivel 3 · `uv` | uv · Homebrew nivel 3 |

**¿Tu sistema no es Catalina?** Usa [el prompt para que Claude Code adapte las guías a tu sistema](adaptar/).

Por sistema: [Sierra y El Capitan](sierra/) · [High Sierra](high-sierra/) · [Mojave](mojave/) · [Big Sur](big-sur/) · [Monterey](monterey/) · [Ventura](ventura/) · [Catalina](../macos-catalina/). ¿Necesitas el instalador? [Descargar macOS Catalina](../macos-catalina/descargar-catalina/) y otros macOS.

Detalle y fuentes: [ChatGPT, Gemini y Claude](ia/) · [Claude: web, app y Code, qué elegir](claude/) · [navegadores (Chrome y Firefox)](navegadores/) · [VS Code](vscode/) · [Claude Code](claude-code/) · [Claude Desktop](claude-desktop/) · [Python y Homebrew](python-homebrew/) · [Spotify](spotify/) · [GitHub Desktop y gh](github/) · [Node.js](node/) · [Codex CLI](codex/) · [ChatGPT en Mac Intel después del 15 de enero](chatgpt-intel/) · [ffmpeg sin Homebrew](ffmpeg/) · [DisplayLink](displaylink/) · [Electron](electron/) · [Xcode](xcode/) · [LibreOffice](libreoffice/) · [Microsoft Office](office/) · [Discord](discord/) · [Zoom](zoom/) · [Telegram](telegram/) · [Photoshop](photoshop/) · [Microsoft Teams](teams/) · [Minecraft Java](minecraft/) · [Docker Desktop](docker/) · [OBS Studio](obs/) · [Steam](steam/) · [Slack](slack/) · [Blender](blender/) · [Audacity](audacity/) · [VLC y HandBrake](vlc/) · [Dropbox y Google Drive](dropbox-google-drive/) · [Obsidian](obsidian/) · [1Password y Bitwarden](1password-bitwarden/) · [Brave](brave/) · [Microsoft Edge](edge/) · [Opera y Vivaldi](opera-vivaldi/) · [WhatsApp](whatsapp/) · [Signal](signal/) · [Notion](notion/) · [TeamViewer](teamviewer/) · [VirtualBox y Parallels](virtualbox-parallels/) · [calibre y Anki](calibre-anki/) · [Transmission y qBittorrent](transmission-qbittorrent/) · [Safari](safari/) · [Postman e Insomnia](postman-insomnia/) · [Utilidades para Mac antiguo](utilidades/) · [VPN](vpn/) · [Cursor y Zed](cursor-zed/) · [GIMP, Inkscape y Krita](gimp-inkscape-krita/).

> Si tu Mac **puede** actualizar a una versión mayor de macOS, esta web no te va a decir que lo hagas: la idea es seguir con el sistema que tienes. Pero sí te dirá cuándo una app ya no tiene arreglo razonable en él.

## Por qué las apps dejan de abrir

Casi todas las apps modernas para Mac son **Electron** o **Chromium** por dentro (Claude Desktop, VS Code, Spotify, Slack, Discord, WhatsApp…). Cuando Chromium deja una versión de macOS, todas esas apps la dejan a la vez:

| Chromium / Electron | Deja de dar soporte a |
|---|---|
| Chrome 117 / Electron 27 | macOS 10.13 y 10.14 |
| Chrome 129 / Electron 33 | macOS 10.15 |
| Chrome 139 | macOS 11 |
| Chrome 151 | macOS 12 |

Las apps que no son Electron suelen pedir un macOS nuevo porque enlazan frameworks que no existen en el viejo (`UniformTypeIdentifiers`, `AVFAudio`: macOS 11+) o porque se compilan con `minos 13.0`, como el binario de Claude Code.

## El método (vale para cualquier versión)

1. **Mira qué pide de verdad la app**:
   ```bash
   /usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
   otool -l "/Applications/App.app/Contents/MacOS/App" | grep -A3 LC_BUILD_VERSION   # minos
   otool -L "/Applications/App.app/Contents/MacOS/App"                               # frameworks
   ```
2. **Busca la última versión compatible** (releases de GitHub, URLs de actualización del fabricante, la API de Homebrew o el Internet Archive) y **verifica la firma** con `codesign -dvv`.
3. **Bloquea las actualizaciones automáticas**, o la app se "actualizará" a una versión que no abre.
4. **Si faltan pocos símbolos, dylibs puente**; si es Electron, **el código de la app sobre un Electron antiguo**.

Todo el detalle, con ejemplos reales: [técnicas que se repiten en Catalina](../macos-catalina/). Y si usas un agente de IA, dale [AGENTS.md](../AGENTS.md) o directamente [este prompt](adaptar/): sigue este método por ti.

## Preguntas frecuentes

**¿Puedo usar Claude en un Mac con Big Sur o Monterey?**
La web [claude.ai](https://claude.ai) funciona en cualquier navegador reciente (Chrome 138 en Big Sur, 150 en Monterey, o Firefox actual). La app de escritorio y Claude Code oficiales piden macOS 13; en Catalina los hemos hecho funcionar sin actualizar, y en Big Sur y Monterey el mismo método debería servir, pero no está probado. Ver [Claude Code](claude-code/) y [Claude Desktop](claude-desktop/).

**¿Qué navegador uso en un Mac con High Sierra o Mojave?**
Firefox 115 ESR, que sigue recibiendo parches de seguridad hasta marzo de 2027. Chrome se quedó en la 116 en 2023 y ya no recibe parches. Ver [navegadores](navegadores/).

**¿Es seguro usar versiones antiguas?**
Una versión antigua ya no recibe parches de seguridad. Cada guía tiene una ficha con su riesgo. Úsalas con cuentas y sitios de confianza y verifica siempre la firma de lo que descargas.

**¿Por qué una app hecha con Electron no abre en mi Mac antiguo?**
Porque cada versión de Electron deja de funcionar en algún macOS: la última es la 19 en Sierra, la 26 en High Sierra y Mojave, la 32 en Catalina, la 37 en Big Sur y la 43 en Monterey. Busca una versión de la app con un Electron de tu sistema. Ver [Electron](electron/).

**¿Qué Xcode o Command Line Tools instalo en un Mac antiguo?**
El último de tu sistema según Apple: 10.1 en High Sierra, 11.3.1 en Mojave, 12.4 en Catalina (probado), 13.2.1 en Big Sur y 14.2 en Monterey. Para Homebrew, MacPorts o Node bastan sus Command Line Tools. Ver [Xcode](xcode/).

**¿Qué driver de DisplayLink va en mi Mac antiguo?**
4.3.1 en El Capitan, Sierra y High Sierra, 5.2.6 en Mojave, DisplayLink Manager 1.4.0 en Catalina (probado) y 1.9.0 en Big Sur. Ver [DisplayLink](displaylink/).

**¿Y OpenCore Legacy Patcher?**
Esta web no lo usa ni lo recomienda: el objetivo es dejar el sistema como está y adaptar las apps.

## Fuentes

- Claude Desktop: «macOS 13 (Ventura) or higher» — [Claude Help Center](https://support.claude.com/en/articles/10065433-install-claude-desktop)
- Claude Code: «macOS 13.0+» — [documentación de Claude Code](https://code.claude.com/docs/en/setup)
- Chrome 116 final para 10.13/10.14 — [TidBITS](https://talk.tidbits.com/t/final-google-chrome-for-macos-10-13-and-10-14/24382) · M128 último para 10.15 — [Chromium embedder-dev](https://groups.google.com/a/chromium.org/g/embedder-dev/c/7krCQcXLq1Y) · 138 último para Big Sur — [MacRumors](https://www.macrumors.com/2025/07/16/google-chrome-138-last-version-support-mac-big-sur/) · 150 último para Monterey — [PiunikaWeb](https://piunikaweb.com/2026/07/01/chrome-151-rolling-out-end-of-support-macos-monterey/)
- Firefox 115 ESR para 10.12–10.14 — [Mozilla](https://support.mozilla.org/kb/firefox-users-macos-1012-1013-1014-moving-to-extended-support) · Firefox actual pide 10.15 — [requisitos de Firefox](https://www.firefox.com/firefox/system-requirements)
- VS Code 1.85 último para 10.13/10.14 — [notas de la 1.85](https://code.visualstudio.com/updates/v1_85) · 1.106 último para Big Sur — [FAQ de VS Code](https://code.visualstudio.com/docs/supporting/faq)
- Electron 27 deja 10.13/10.14 — [blog de Electron](https://www.electronjs.org/blog/electron-27-0) · Electron 33 deja 10.15 — [blog de Electron](https://www.electronjs.org/blog/electron-33-0)
- Node.js 18: macOS ≥ 10.15 · Node.js 22: macOS ≥ 11 — `BUILDING.md` de [Node.js](https://github.com/nodejs/node)
- Spotify: comprobado en la [guía de Spotify](../macos-catalina/spotify/) (`LSMinimumSystemVersion` de cada versión)
