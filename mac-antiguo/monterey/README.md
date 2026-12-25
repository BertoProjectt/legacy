# Apps para macOS 12 Monterey: qué versión funciona en 2026

[English version](README.en.md)

> **Estado: 📚 referencia.** La última versión de **Claude Code, Claude Desktop, Chrome, Firefox, VS Code, Spotify y GitHub Desktop** que funciona en **macOS 12 Monterey**, sin actualizar el sistema. Sale de las notas oficiales de cada fabricante ([fuentes](../#fuentes)); lo que no está probado en Monterey se dice.

**Las 67 apps de tu sistema en una sola lista:** [Qué funciona en tu Mac](../que-funciona/#macos-12-monterey).

> **¿Quieres la versión actual de una app que pide macOS 13 (Chrome, Discord, Signal, Notion, la app de ChatGPT…)?** En Catalina las hemos adaptado con dylibs puente ([ver la lista](../../macos-catalina/)). En Monterey faltan menos funciones, y [el prompt para adaptar](../adaptar/) le explica a Claude Code cómo hacer lo mismo. Sin probar en Monterey.

## Última versión de cada app en Monterey

| App | Última versión en macOS 12 Monterey |
|---|---|
| **Claude Code** (pide oficialmente macOS 13) | 📚 El oficial actual debería abrir tal cual: no le falta nada en Monterey. Sin probar en un Mac ([ver](../claude-code/)) |
| **Claude Desktop** (oficial pide macOS 13) | ❔ Sin probar: el port de Catalina (Electron 32) debería arrancar ([ver](../claude-desktop/)) |
| **Google Chrome** | 150.0.7871.125 · [.dmg de Google](https://dl.google.com/release2/chrome/kjpfr4hhda65lyoxi6u4o42bke_150.0.7871.125/GoogleChrome-150.0.7871.125.dmg) ([ver](../navegadores/)) |
| **Firefox** | Actual |
| **VS Code** | 1.151: aún declara macOS 12.0, pero sin soporte de Microsoft ([ver](../vscode/)) |
| **Spotify** | **1.2.98.301** ([ver](../spotify/)); con descarga, 1.2.83.461 |
| **GitHub Desktop** | **3.6.7** ([ver](../github/)) |
| **GitHub CLI (`gh`)** | 2.100.0 (`minos 12.0`) |
| **[Codex CLI](../codex/)** (OpenAI) | ❔ Sin probar, debería funcionar (el binario pide 10.12) |
| **[LibreOffice](../libreoffice/)** | La actual (26.8) |
| **[Microsoft Office](../office/)** (Word, Excel, PowerPoint) | **16.89.1** (la 16.90 pide macOS 13) |
| **[Discord](../discord/)** | **0.0.419** (la 0.0.420 pide macOS 13) |
| **[Zoom](../zoom/)** | La actual |
| **[Telegram](../telegram/)** | La actual |
| **[Photoshop](../photoshop/)** | **25 (2024)** |
| **[Microsoft Teams](../teams/)** | En la web, con Firefox actual |
| **[Minecraft Java](../minecraft/)** | Actual, con gráfica compatible con Vulkan 1.3 |
| **[Docker Desktop](../docker/)** | **4.41.2** |
| **[OBS Studio](../obs/)** | **32.1.2** |
| **[Steam](../steam/)** | Actual |
| **[Slack](../slack/)** | En la web, con Firefox actual |
| **[Blender (Intel)](../blender/)** | **4.5 LTS** |
| **[Audacity](../audacity/)** | **3.7.9** |
| **[VLC](../vlc/)** | Actual (3.0.x) |
| **[HandBrake](../vlc/)** | Actual (1.12.0) |
| **[Dropbox](../dropbox-google-drive/)** | App completa |
| **[Google Drive para ordenador](../dropbox-google-drive/)** | ❌ Ya no (usa la web) |
| **[Brave](../brave/)** | **1.92.144** |
| **[Microsoft Edge](../edge/)** | **150** |
| **[Opera](../opera-vivaldi/)** | **134** |
| **[Vivaldi](../opera-vivaldi/)** | **8.1** |
| **[Bitwarden](../1password-bitwarden/)** | **2026.11.0** |
| **[1Password](../1password-bitwarden/)** | Actual |
| **[Safari](../safari/)** | **17.6** |
| **[TeamViewer](../teamviewer/)** | **15.71.4** |
| **[VirtualBox](../virtualbox-parallels/)** | **7.1** |
| **[Parallels Desktop](../virtualbox-parallels/)** | **20.4.1** |
| **[calibre](../calibre-anki/)** | **6.29.0** |
| **[Anki](../calibre-anki/)** | **26.05** |
| **[Transmission](../transmission-qbittorrent/)** | Actual |
| **[qBittorrent](../transmission-qbittorrent/)** | **5.0.5** |
| **[iTerm2](../utilidades/)** | **3.6.11** |
| **[Rectangle](../utilidades/)** | **1.100** |
| **[Karabiner-Elements](../utilidades/)** | **14.13.0** |
| **[Stats](../utilidades/)** | **3.1.5** |
| **[IINA](../utilidades/)** | Actual |
| **[NordVPN](../vpn/)** | **10.8.1** |
| **[Proton VPN](../vpn/)** | **4.8.0** |
| **[Tailscale](../vpn/)** | **1.102.4** |
| **[Cursor](../cursor-zed/)** | Actual |
| **[Zed](../cursor-zed/)** | Actual |
| **[GIMP](../gimp-inkscape-krita/)** | Actual |
| **[Inkscape](../gimp-inkscape-krita/)** | Actual |
| **[Krita](../gimp-inkscape-krita/)** | Actual |
| **[WhatsApp](../whatsapp/)** | App oficial (pide 12.1) |
| **[Signal](../signal/)** | ❔ Sin probar; el método de Catalina debería servir |
| **[Notion (app)](../notion/)** | **7.37.1** |
| **[Obsidian](../obsidian/)** | **1.15.1** |
| **[Postman](../postman-insomnia/)** | Actual |
| **[Electron](../electron/)** (para apps propias) | 43 (desde Electron 44 pide macOS 13) |
| **[Node.js](../node/)** (binarios oficiales) | 22 |
| **[DisplayLink](../displaylink/)** (monitores USB) | **Manager 1.9.0 (12.0–12.2) · 1.11.0 (desde 12.3)** |
| **[Xcode](../xcode/)** (y Command Line Tools) | **14.2 (pide 12.5)** |

Claude Desktop pide macOS 13 por dos cosas: su motor, Electron 45 (desde Electron 44 pide macOS 13; [el último para Monterey es el 43](../electron/)), y el complemento nativo en Swift (`@ant/claude-swift`). El port de Catalina resuelve las dos: pasa la app a Electron 32 y sustituye el complemento por JavaScript. Chrome dejó Monterey con la 151 (julio de 2026), así que a partir de ahora irán cayendo más apps.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · probado solo en Catalina, no en Monterey |
| Sistema | macOS 12 Monterey |
| Revisado | Diciembre de 2026 |

## Claude en Monterey

- **En el navegador:** [claude.ai](https://claude.ai) funciona en el Firefox actual o en Chrome 150.
- **Claude Code:** mira qué versión va en Monterey y cómo instalarla en [Claude Code en un Mac antiguo](../claude-code/).
- **Claude Desktop:** la app oficial pide macOS 13. El port de Catalina debería servir, sin probar aquí ([ver](../claude-desktop/)).

## Spotify en Monterey

El instalador de la web de Spotify siempre trae la versión actual, que pide macOS 13, así que en Monterey dice *"Unsupported Platform"* o no abre. La última versión para macOS 12 Monterey es **Spotify 1.2.98.301**: la [tabla de Spotify para cada macOS](../spotify/) explica cómo conseguir el archivo original de Spotify y comprobar su firma. Cuando esté instalada, bloquea las actualizaciones o Spotify se actualizará sola a una versión que no abre.

## GitHub Desktop en Monterey

La descarga de la web de GitHub (4.x) pide macOS 13. La última para Monterey es **GitHub Desktop 3.6.7**, la versión original de GitHub, firmada y notarizada: el enlace (`.../releases/3.6.7-dbc92f97/GitHubDesktop-x64.zip`) y cómo comprobar la firma están en [GitHub Desktop y gh para cada macOS](../github/).

## Comprobar qué pide cualquier app

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

Si `LSMinimumSystemVersion` es mayor que 12, busca una versión anterior de la app (y bloquea sus actualizaciones). El método completo está en [la tabla de todas las versiones](../).

## Preguntas frecuentes

**¿Qué navegador uso en Monterey?**
El Firefox actual, que sigue admitiendo Monterey. Chrome se quedó en la 150.

**¿Cuál es la última VS Code para Monterey?**
La 1.151 (diciembre de 2026) todavía declara macOS 12.0 como mínimo, pero Microsoft ya no da soporte ni a macOS 13 y 14. Usa Electron 43, el último para Monterey: cuando VS Code pase a Electron 44, pedirá macOS 13. Si te funciona bien, desactiva las actualizaciones automáticas.

**¿Cuál es la última versión de Office para Monterey?**
La 16.89.1, de septiembre de 2024. El instalador oficial y los pasos están en la [página de Office](../office/).

**¿Por qué Microsoft Edge no abre en Monterey?**
Porque se actualizó a la 151, que pide macOS 13. Instala la 150 desde [la página de Edge](../edge/); puede volver a actualizarse, y allí te contamos qué hacer.

**¿Cuál es la última Spotify para Monterey?**
Spotify 1.2.98.301. La versión actual pide macOS 13; la [tabla de Spotify](../spotify/) explica cómo instalar la correcta.

**¿Cuál es el último GitHub Desktop para Monterey?**
GitHub Desktop 3.6.7. Sigue en el servidor de descargas de GitHub, firmado y notarizado ([enlace y pasos](../github/)).

**¿Funciona Claude Code en Monterey?**
Sí, según lo que hemos comprobado. Anthropic pide macOS 13, pero a la versión actual no le falta ninguna función en Monterey, y hay usuarios que la tienen funcionando. Instálala con npm. Si sale `_DNSServiceGetAddrInfoEx`, tienes la 2.1.257: instala la actual. No lo hemos probado en un Mac con Monterey.

**¿Tengo que actualizar macOS?**
No. Esta web nunca lo recomienda: se adaptan las apps al sistema que tienes.

**¿Cuál es el último Xcode para macOS 12 Monterey?**
Xcode 14.2, que pide macOS 12.5. Xcode 14.3 ya pide macOS 13. Ver [Xcode](../xcode/).

**¿Qué driver de DisplayLink va en macOS 12 Monterey?**
DisplayLink Manager 1.11.0 desde 12.3, o 1.9.0 en 12.0–12.2. Ver [DisplayLink](../displaylink/).

[← Todas las versiones de macOS](../)
