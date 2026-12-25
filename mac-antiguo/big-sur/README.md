# Apps para macOS 11 Big Sur: qué versión funciona en 2026

[English version](README.en.md)

> **Estado: 📚 referencia.** La última versión de **Claude Code, Claude Desktop, Chrome, Firefox, VS Code, Spotify y GitHub Desktop** que funciona en **macOS 11 Big Sur**, sin actualizar el sistema. Sale de las notas oficiales de cada fabricante ([fuentes](../#fuentes)); lo que no está probado en Big Sur se dice.

**Las 67 apps de tu sistema en una sola lista:** [Qué funciona en tu Mac](../que-funciona/#macos-11-big-sur).

> **¿Quieres la versión actual de una app que pide macOS 13 (Chrome, Discord, Signal, Notion, la app de ChatGPT…)?** En Catalina las hemos adaptado con dylibs puente ([ver la lista](../../macos-catalina/)). En Big Sur faltan menos funciones, y [el prompt para adaptar](../adaptar/) le explica a Claude Code cómo hacer lo mismo. Sin probar en Big Sur.

## Última versión de cada app en Big Sur

| App | Última versión en macOS 11 Big Sur |
|---|---|
| **Claude Code** (pide oficialmente macOS 13) | ❔ La actual, con el script de dylibs puente (Intel y M1). Sin script, **2.1.112**. Sin probar en un Mac ([ver](../claude-code/)) |
| **Claude Desktop** (oficial pide macOS 13) | ❔ Sin probar: el port de Catalina (Electron 32) debería arrancar ([ver](../claude-desktop/)) |
| **Google Chrome** | 138.0.7204.184 · [.dmg de Google](https://dl.google.com/release2/chrome/acvbvqaeyyrjo6kygs27pc5y27ea_138.0.7204.184/GoogleChrome-138.0.7204.184.dmg) ([ver](../navegadores/)) |
| **Firefox** | Actual |
| **VS Code** | 1.106 ([ver](../vscode/)) |
| **Spotify** | **1.2.66.447** ([ver](../spotify/)) |
| **GitHub Desktop** | **3.5.2** ([ver](../github/)) |
| **GitHub CLI (`gh`)** | 2.82.x (`minos 11.0`) |
| **[Codex CLI](../codex/)** (OpenAI) | ❔ Sin probar, debería funcionar (el binario pide 10.12) |
| **[LibreOffice](../libreoffice/)** | La actual (26.8; desde la 26.2 pide macOS 11) |
| **[Microsoft Office](../office/)** (Word, Excel, PowerPoint) | **16.77** (la 16.78 pide macOS 12) |
| **[Discord](../discord/)** | **0.0.402** (la 0.0.403 pide macOS 12) |
| **[Zoom](../zoom/)** | La actual |
| **[Telegram](../telegram/)** | La actual |
| **[Photoshop](../photoshop/)** | **25 (2024)** |
| **[Microsoft Teams](../teams/)** | En la web, con Firefox actual |
| **[Minecraft Java](../minecraft/)** | ❔ Lanzador ✅; el juego actual puede arrancar, sin garantía |
| **[Docker Desktop](../docker/)** | **4.24.2** |
| **[OBS Studio](../obs/)** | **31.0.4** |
| **[Steam](../steam/)** | ❌ No: el cliente ya no tiene soporte |
| **[Slack](../slack/)** | En la web, con Firefox actual |
| **[Blender (Intel)](../blender/)** | **4.5 LTS** |
| **[Audacity](../audacity/)** | **3.7.9** |
| **[VLC](../vlc/)** | Actual (3.0.x) |
| **[HandBrake](../vlc/)** | Actual (1.12.0) |
| **[Dropbox](../dropbox-google-drive/)** | App completa |
| **[Google Drive para ordenador](../dropbox-google-drive/)** | ❌ Ya no (usa la web) |
| **[Brave](../brave/)** | **1.80.125** |
| **[Microsoft Edge](../edge/)** | **138** |
| **[Opera](../opera-vivaldi/)** | **122** |
| **[Vivaldi](../opera-vivaldi/)** | **7.5** |
| **[Bitwarden](../1password-bitwarden/)** | **2025.12.0** |
| **[1Password](../1password-bitwarden/)** | **8.10.60** |
| **[Safari](../safari/)** | **16.6.1** |
| **[TeamViewer](../teamviewer/)** | **15.71.4** |
| **[VirtualBox](../virtualbox-parallels/)** | **7.1** |
| **[Parallels Desktop](../virtualbox-parallels/)** | **18.3.2** |
| **[calibre](../calibre-anki/)** | **6.29.0** |
| **[Anki](../calibre-anki/)** | **25.02.7** |
| **[Transmission](../transmission-qbittorrent/)** | **4.1.3** |
| **[qBittorrent](../transmission-qbittorrent/)** | **5.0.5** |
| **[iTerm2](../utilidades/)** | **3.5.14** |
| **[Rectangle](../utilidades/)** | **1.100** |
| **[Karabiner-Elements](../utilidades/)** | **14.13.0** |
| **[Stats](../utilidades/)** | **2.12.16** |
| **[IINA](../utilidades/)** | **1.4.2** |
| **[NordVPN](../vpn/)** | **9.3.1** |
| **[Proton VPN](../vpn/)** | **3.3.6** |
| **[Tailscale](../vpn/)** | **1.84.1** |
| **[Cursor](../cursor-zed/)** | ❔ 2.4, sin soporte |
| **[Zed](../cursor-zed/)** | **1.26.2** |
| **[GIMP](../gimp-inkscape-krita/)** | Actual |
| **[Inkscape](../gimp-inkscape-krita/)** | Actual |
| **[Krita](../gimp-inkscape-krita/)** | Actual |
| **[WhatsApp](../whatsapp/)** | En la web, con Firefox actual |
| **[Signal](../signal/)** | ❔ Sin probar; el método de Catalina debería servir |
| **[Notion (app)](../notion/)** | **6.4.0** |
| **[Obsidian](../obsidian/)** | **1.10.6** |
| **[Postman](../postman-insomnia/)** | **12.34.0** |
| **[Electron](../electron/)** (para apps propias) | 37 (desde Electron 38 pide macOS 12) |
| **[Node.js](../node/)** (binarios oficiales) | 22 |
| **[DisplayLink](../displaylink/)** (monitores USB) | **Manager 1.9.0** |
| **[Xcode](../xcode/)** (y Command Line Tools) | **13.2.1 (pide 11.3)** |

Big Sur es el primer macOS para Mac con chip Apple (M1). El script de Claude Code elige solo el binario de tu Mac, Intel o M1. Las demás adaptaciones de Catalina son solo para Intel: en un M1, el [prompt](../adaptar/) le pide a Claude Code que las adapte.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · probado solo en Catalina, no en Big Sur |
| Sistema | macOS 11 Big Sur |
| Revisado | Diciembre de 2026 |

## Claude en Big Sur

- **En el navegador:** [claude.ai](https://claude.ai) funciona en el Firefox actual o en Chrome 138.
- **Claude Code:** mira qué versión va en Big Sur y cómo instalarla en [Claude Code en un Mac antiguo](../claude-code/).
- **Claude Desktop:** la app oficial pide macOS 13. El port de Catalina debería servir, sin probar aquí ([ver](../claude-desktop/)).

## Spotify en Big Sur

El instalador de la web de Spotify siempre trae la versión actual, que pide macOS 13, así que en Big Sur dice *"Unsupported Platform"* o no abre. La última versión para macOS 11 Big Sur es **Spotify 1.2.66.447**: la [tabla de Spotify para cada macOS](../spotify/) trae un script que descarga el archivo original de Spotify, comprueba su firma y lo instala (sin probar aún en este macOS). Cuando esté instalada, bloquea las actualizaciones o Spotify se actualizará sola a una versión que no abre.

## GitHub Desktop en Big Sur

La descarga de la web de GitHub (4.x) pide macOS 13. La última para Big Sur es **GitHub Desktop 3.5.2**, la versión original de GitHub, firmada y notarizada: el enlace (`.../releases/3.5.2-14087268/GitHubDesktop-x64.zip`) y cómo comprobar la firma están en [GitHub Desktop y gh para cada macOS](../github/).

## Comprobar qué pide cualquier app

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

Si `LSMinimumSystemVersion` es mayor que 11, busca una versión anterior de la app (y bloquea sus actualizaciones). El método completo está en [la tabla de todas las versiones](../).

## Preguntas frecuentes

**¿Qué navegador uso en Big Sur?**
El Firefox actual, que sigue admitiendo Big Sur. Chrome se quedó en la 138.

**¿Cuál es la última VS Code para Big Sur?**
La 1.106.

**¿Cuál es la última Spotify para Big Sur?**
Spotify 1.2.66.447. La versión actual pide macOS 13; la [tabla de Spotify](../spotify/) explica cómo instalar la correcta.

**¿Cuál es el último GitHub Desktop para Big Sur?**
GitHub Desktop 3.5.2. Sigue en el servidor de descargas de GitHub, firmado y notarizado ([enlace y pasos](../github/)).

**¿Funciona Claude Code en Big Sur?**
La última que abre sin cambios es la 2.1.112. A la actual le faltan 17 funciones en Big Sur y las añade el script de esta web, en Intel y en M1. Lo hemos comprobado en los archivos, no en un Mac con Big Sur.

**¿Tengo que actualizar macOS?**
No. Esta web nunca lo recomienda: se adaptan las apps al sistema que tienes.

**¿Cuál es el último Xcode para macOS 11 Big Sur?**
Xcode 13.2.1, que pide macOS 11.3. Xcode 13.3 ya pide Monterey. Ver [Xcode](../xcode/).

**¿Qué driver de DisplayLink va en macOS 11 Big Sur?**
DisplayLink Manager 1.9.0, cuyas notas dicen que vale para macOS 11, 12 y 13. Ver [DisplayLink](../displaylink/).

[← Todas las versiones de macOS](../)
