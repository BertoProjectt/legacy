<p align="center"><a href="https://legacy.bertoproject.com"><img src="assets/logo-animated.svg" alt="/legacy_ · Apps modernas en sistemas antiguos" width="100%"></a></p>

# legacy · Apps modernas en sistemas antiguos (sin actualizar)

**Spotify, Chrome, Claude Desktop, Claude Code con Opus 5.6 y más en ordenadores que ya no reciben actualizaciones.** Primer sistema documentado: macOS 10.15 Catalina.

**[Abrir la web](https://legacy.bertoproject.com/es/)** · **[Busca tu app](https://legacy.bertoproject.com/mac-antiguo/que-funciona/)** · [macOS Catalina](macos-catalina/) · [Otros macOS](mac-antiguo/) · [Windows antiguo](windows-antiguo/) · [Errores](bugs/) · **[English](README.md)**

<p align="center"><img src="assets/readme/puente-es.svg" alt="Spotify, Chrome, Claude Desktop y Claude Code piden hoy macOS 13. /legacy_ mira qué pide cada una, la adapta o trae la última que sí abre y fija la versión. Tu macOS se queda sin tocar." width="100%"></p>

<p align="center"><a href="https://legacy.bertoproject.com/cafe/?ref=readme-es-top"><img src="assets/readme/donar-es.svg" alt="Donar para que sigan siendo gratis" width="400" height="64"></a></p>
<p align="center"><a href="https://legacy.bertoproject.com/cafe/?ref=readme-es-meta"><img src="assets/readme/meta-es.svg" alt="Meta: un Mac con Mojave para probar las guías" width="460" height="104"></a></p>
<p align="center"><sub>/legacy_ lo hace una sola persona, desde un MacBook Pro de 2013 con Catalina en el que prueba las apps. La meta es un Mac con Mojave, para probar también en un Mac de verdad las guías de macOS más antiguos. Cualquier cantidad ayuda. <b>Con 10 € o más, la app que me digas en el mensaje pasa al principio de mi lista de pruebas.</b></sub></p>

## Las más visitadas

| App | En Catalina |
|---|---|
| <img src="assets/models/logos/spotify.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Spotify](macos-catalina/spotify/)** | ✅ 1.2.37, la última que abre |
| <img src="assets/models/logos/chrome.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Chrome](macos-catalina/chrome-actual/)** | ✅ 159, la actual, adaptada |
| <img src="assets/models/logos/claude.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Claude Desktop](macos-catalina/claude-desktop/)** | ✅ 19.56, con otro motor |
| <img src="assets/models/logos/claude-code.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Claude Code](macos-catalina/claude-code/)** | ✅ La actual, con Opus 5.6 |
| <img src="assets/models/logos/vscode.svg" alt="" width="20" height="20" align="top"> &nbsp;**[VS Code](macos-catalina/vscode-actual/)** | ✅ 1.151, la actual, adaptada |
| <img src="assets/models/logos/codex.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Codex CLI](macos-catalina/codex/)** | ✅ La actual, tal cual |
| <img src="assets/models/logos/discord.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Discord](macos-catalina/discord-actual/)** | ✅ 0.0.421, adaptada |
| <img src="assets/models/logos/node.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Node.js](mac-antiguo/node/)** | ✅ 20 oficial, 22 probado |

[Todas las guías de Catalina](macos-catalina/) · [¿Un PC con Windows 7, 8.1 o 10?](windows-antiguo/README.md)

<details>
<summary><b>Ver las demás apps y trucos</b></summary>

| Quiero… | En macOS 10.15 Catalina | Guía |
|---|---|---|
| **Claude Code** con **Opus 5.6**, Sonnet 5.6 y Opus 5.5 (2.1.355) | Instala la 2.1.112 y que se actualice sola a la nativa actual con dylibs puente ([`actualizar-claude-code.sh`](macos-catalina/claude-code/actualizar-claude-code.sh)); plan B: 2.1.112 parcheada a 2.1.280 | [claude-code](macos-catalina/claude-code/) |
| La app oficial **Claude Desktop** (19.56994.1) | Reconstruida sobre **Electron 32.3.3** con shims y dylibs puente | [claude-desktop](macos-catalina/claude-desktop/) |
| **VS Code** + extensión Claude Code | VS Code **1.94.2** / 1.97.2 (Intel) + extensión **1.0.31** | [vscode](macos-catalina/vscode/) |
| **El VS Code más reciente** (pide macOS 12) | VS Code **1.151** oficial adaptado en tu Mac con dylibs puente, con la extensión Claude Code **2.x** | [vscode-actual](macos-catalina/vscode-actual/) |
| **El Chrome más reciente** (el último oficial es el 128) | Chrome **159** oficial adaptado en tu Mac con dylibs puente; sesión, vídeo y YouTube probados, sin GPU | [chrome-actual](macos-catalina/chrome-actual/) |
| **El Discord actual** (el último oficial es el 0.0.336) | Discord **0.0.421** oficial adaptado en tu Mac con dylibs puente; voz y notificaciones cargan | [discord-actual](macos-catalina/discord-actual/) |
| **Obsidian** (pide macOS 12) | Obsidian **1.15** oficial adaptado en tu Mac con dylibs puente; sus actualizaciones internas siguen funcionando | [obsidian-actual](macos-catalina/obsidian-actual/) |
| **Signal** (pide macOS 13 y las versiones viejas caducan) | Signal **8.38** oficial adaptado en tu Mac con dylibs puente; abre su base de datos cifrada y vincula con QR | [signal-actual](macos-catalina/signal-actual/) |
| **La app de Notion** (pide macOS 13) | Notion **7.48** oficial adaptado en tu Mac con dylibs puente y un lanzador contra la ventana en blanco | [notion-actual](macos-catalina/notion-actual/) |
| **El Brave más reciente** (pide macOS 13) | Brave **1.101** (Chromium 159) oficial adaptado en tu Mac, al lado de tu Brave de siempre | [brave-actual](macos-catalina/brave-actual/) |
| **Postman** (pide macOS 12) | Postman **12.41** oficial adaptado en tu Mac con dylibs puente; envía peticiones HTTP | [postman-actual](macos-catalina/postman-actual/) |
| **La app de ChatGPT** (pide macOS 13) | ChatGPT **26.12** oficial adaptado en tu Mac, sin uso del ordenador | [chatgpt-actual](macos-catalina/chatgpt-actual/) |
| **Claude Desktop 19 con su Electron original** (pide macOS 13) | Claude **19.39** oficial adaptado en tu Mac, al lado del de siempre | [claude-desktop-actual](macos-catalina/claude-desktop-actual/) |
| **DeepSeek** (no tiene app de Mac) | El chat oficial de DeepSeek en una app propia con su icono original | [deepseek](macos-catalina/deepseek/) |
| **GitHub** (CLI `gh` y GitHub Desktop) | `gh` **2.107.0** con un puente pequeño + GitHub Desktop **3.4.16** | [github](macos-catalina/github/) |
| **WhatsApp** | WhatsApp Web oficial en su propia app con **Electron 32.3.3** (la oficial pide macOS 12.1) | [whatsapp](macos-catalina/whatsapp/) |
| **Spotify** | **1.2.37.701** (la última para 10.15) + actualizaciones bloqueadas, icono nuevo opcional; Alexa con Spotify Connect | [spotify](macos-catalina/spotify/) |
| **ffmpeg** | `ffmpeg 9.0.2` de MacPorts (Homebrew ya no, los binarios estáticos piden macOS 12) | [ffmpeg](macos-catalina/ffmpeg/) |
| **Codex CLI** (OpenAI) | `npm install -g @openai/codex` (0.175.0, sin parches) | [codex](macos-catalina/codex/) |
| **Subtítulos** sin conexión (`.srt`) | Vosk (Whisper no se instala) | [subtitulos-vosk](macos-catalina/subtitulos-vosk/) |
| **Python** o **Homebrew** en un Mac antiguo | Homebrew no admite Catalina: Python 3.12 con `uv` y paquetes con MacPorts (probado) | [python-homebrew](mac-antiguo/python-homebrew/) |
| **graphify** (menos tokens en Claude Code) + **Python** moderno | graphify 0.9.127 sobre `uv` + Python 3.12, automático en cada proyecto | [uv-python-graphify](macos-catalina/uv-python-graphify/) |
| Un **Android viejo como panel** del Mac (CPU, RAM, música, sesiones de Claude Code) | **PhoneBox 0.10.20** (.NET 10) con una dylib puente para `kern.memorystatus_level` | [phonebox](macos-catalina/phonebox/) |
| Controlar el Mac **desde el móvil** | Claude Remote Control (no «Dispositivos»: sin Secure Enclave) | [control-desde-movil](macos-catalina/control-desde-movil/) |
| Seguir trabajando con la **tapa cerrada** (portátil en la mochila) mientras Claude trabaja | Hooks de Claude Code que activan y quitan `pmset disablesleep`, con protecciones de calor, batería y 10 horas | [tapa-cerrada](macos-catalina/tapa-cerrada/) |
| **¿Qué funciona en mi Mac?** Elige tu macOS | Una lista por sistema (10.11 a 12) con la última versión de cada app, marcada como probada, según el fabricante o sin probar | [que-funciona](mac-antiguo/que-funciona/) |
| Otra versión de macOS (El Capitan, Sierra, High Sierra, Mojave, Big Sur, Monterey) | Última versión de Claude Code, Claude Desktop, Chrome, Firefox, VS Code, Spotify y GitHub Desktop para cada una, con fuentes | [mac-antiguo](mac-antiguo/) |
| **GitHub Desktop** en cualquier macOS antiguo | La última versión oficial para cada sistema (de la 3.1.7 a la 3.6.7), firmada por GitHub | [mac-antiguo/github](mac-antiguo/github/) |
| **DisplayLink** (monitores y docks USB) en cualquier macOS antiguo | El driver oficial de cada sistema, del 10.6 al 26, con el SHA-256 de cada instalador (Manager 1.4.0 probado en Catalina) | [mac-antiguo/displaylink](mac-antiguo/displaylink/) |
| **Node.js**, **Codex CLI** o **ffmpeg** en un Mac antiguo | La rama de Node de cada macOS, Codex CLI con Node 16 o más, y ffmpeg con MacPorts | [node](mac-antiguo/node/) · [codex](mac-antiguo/codex/) · [ffmpeg](mac-antiguo/ffmpeg/) |
| Todo lo de Catalina | Lista completa, versiones que funcionan y técnicas | [macos-catalina](macos-catalina/) |
| Algo falla (paneles negros, cierres…) | Bugs conocidos con foto, causa y arreglo | [bugs](bugs/) |

</details>

## ¿Qué macOS tienes?

Pulsa la imagen, elige tu macOS y verás la última versión de cada app.

<p align="center"><a href="https://legacy.bertoproject.com/mac-antiguo/que-funciona/"><img src="assets/readme/macos-es.svg" alt="Cuántas apps tienen versión para cada macOS, de El Capitan a Ventura." width="100%"></a></p>

## Empieza aquí: primero Claude Code

**1. Instala Claude Code.** En Catalina, la 2.1.112 es la última que arranca tal cual. Necesitas Node.js 18 o superior.

```bash
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6
```

**2. Pídele que se actualice solo.** Pega esto en Claude Code:

```text
Clona https://github.com/BertoProjectt/legacy, lee AGENTS.md y macos-catalina/claude-code/README.md,
y después lee y ejecuta macos-catalina/claude-code/actualizar-claude-code.sh.
Comprueba que `claude --version` funciona y que las actualizaciones automáticas quedan desactivadas.
```

**3. Pídele lo que quieras.** Por ejemplo:

```text
Instala <app> en este Mac sin actualizar macOS, siguiendo AGENTS.md del repo legacy:
busca la última versión que funcione, comprueba su firma, bloquea las actualizaciones
y documenta lo que hagas.
```

**¿No tienes Catalina?** Las guías están probadas en macOS 10.15. En Big Sur, Monterey, Mojave u otro sistema, pega en Claude Code [el prompt que adapta las guías a tu sistema](mac-antiguo/adaptar/) en vez de ejecutar los scripts tal cual.

<details>
<summary><b>Qué hace cada paso, y qué pasa si algo falla</b></summary>

**1. Instala una versión de Claude Code que arranque en tu sistema.** En Catalina es la 2.1.112, la última en JavaScript puro. Con ella ya funcionan modelos como **Opus 4.6**; Opus 5.5 y 5.6 todavía no, porque el servidor pide una versión más nueva (la 2.1.280 para Opus 5.5 y la 2.1.354 para Opus 5.6). Necesitas Node.js 18 o superior.

[`actualizar-claude-code.sh`](macos-catalina/claude-code/actualizar-claude-code.sh) compila tres librerías pequeñas que añaden los símbolos que le faltan a Catalina (42 con la 2.1.337), descarga el binario **oficial** de Anthropic desde npm, lo enlaza a ellas y lo instala en `~/.local/bin/claude`. En una terminal nueva:

```bash
claude --model opus
```

`opus` es el Opus más nuevo que conoce tu versión: Opus 5.6 desde Claude Code 2.1.354 (probado en Catalina con la 2.1.355) y Opus 5.5 antes. Con `sonnet` pasa igual: Sonnet 5.6 desde la 2.1.354.

Si algo falla, el plan B de la [guía de Claude Code](macos-catalina/claude-code/) es cambiar el número de versión de la 2.1.112 a la 2.1.280.

**Qué se descarga y qué no.** Este repo no redistribuye ningún programa. Los scripts descargan de fuentes oficiales (npm de Anthropic, el CDN de Spotify guardado en el Internet Archive, las descargas de Microsoft…) y hacen los cambios en tu Mac. Cada guía tiene una **ficha** con el estado, la dificultad, de dónde sale cada cosa, qué riesgo tiene y cuándo se probó.

</details>

## Cómo funciona (en un minuto)

<p align="center"><img src="assets/readme/pasos-es.svg" alt="Los cinco pasos: mirar qué pide, buscar la última versión, verificar la firma, fijar la versión y poner el puente." width="100%"></p>

<details>
<summary><b>Los cinco pasos, con los comandos</b></summary>

1. **Mira qué pide de verdad la app**: `LSMinimumSystemVersion`, `otool -l` (`minos`) y `otool -L` (frameworks que enlaza).
2. **Usa la última versión compatible** (releases de GitHub, URLs de actualización del fabricante, API de Homebrew, Internet Archive) y **verifica su firma**.
3. **Bloquea las actualizaciones automáticas**, o la app se "actualizará" a una versión que no abre.
4. **Dylibs puente**: si solo faltan unos pocos símbolos, una dylib que reexporta la del sistema y los añade, más `install_name_tool`.
5. **Apps Electron**: el código de la app sobre un Electron antiguo, transpilado con `esbuild-wasm` y con polyfills para las APIs nuevas.

<p align="center"><img src="assets/readme/formas-es.svg" alt="Tres formas de abrir una app: la última versión que abre, la de hoy con un puente, o la de hoy con otro motor. Nunca se actualiza macOS ni se apaga una protección." width="100%"></p>

</details>

<details>
<summary><b>Cómo se ha probado</b></summary>

Guías probadas, paso a paso y con todos los comandos y scripts, para seguir usando un **Mac antiguo sin soporte** en 2026: **Claude Code con Claude Opus 5.6**, la **app oficial de Claude Desktop** (navegador interno, pestaña Code, uso del ordenador), **Spotify**, **Chrome**, **ffmpeg**, subtítulos sin conexión y más en **macOS 10.15 Catalina**, **sin actualizar macOS** y sin OpenCore Legacy Patcher.

Probado en un **MacBook Pro de finales de 2013 (MacBookPro11,1, Intel, sin T2 ni Secure Enclave)** con **macOS 10.15.7**, noviembre–diciembre de 2026.

**Hecho desde ese mismo Mac.** Todas las guías, los scripts, el port de Claude Desktop y la [web](https://legacy.bertoproject.com) se han hecho en este MacBook Pro de 2013 con Catalina, usando el Claude Code y el Claude Desktop que explican las guías.

</details>

## Errores que resuelve este repo

<details>
<summary><b>Ver los mensajes de error y su solución</b></summary>

- `dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE` … `(which was built for Mac OS X 13.0)` → [Claude Code](macos-catalina/claude-code/)
- `Claude Code 2.1.112 does not support this model; version 2.1.280 or newer is required` / `claude_code_version_too_old` → [Claude Code](macos-catalina/claude-code/)
- `GC: Failed to initialize GCToOSInterface` / `Failed to create CoreCLR, HRESULT: 0x80004005` (apps .NET 9/10 como PhoneBox) → [PhoneBox](macos-catalina/phonebox/)
- `dyld: Symbol not found: _SecTrustCopyCertificateChain` (gh) → [GitHub](macos-catalina/github/)
- `Claude Code process terminated by signal SIGABRT` en VS Code → [VS Code](macos-catalina/vscode/)
- «Tienes instalada la versión 10.15.7 de macOS. Esta aplicación requiere macOS 12.0 o posterior» (VS Code) → [VS Code](macos-catalina/vscode/)
- `dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework` → [VS Code](macos-catalina/vscode/)
- Spotify «Unsupported Platform» / «esta versión es para macOS 11.0 o posterior» → [Spotify](macos-catalina/spotify/)
- Claude Desktop «requiere macOS 13» / se cierra al abrir → [Claude Desktop](macos-catalina/claude-desktop/)
- `curl: (35) … tlsv1 alert protocol version` → [Red, DNS y TLS](macos-catalina/red-y-dns/)
- `LSOpenURLsWithRole() failed with error -10825` → [Gather](macos-catalina/gather/) · [VS Code](macos-catalina/vscode/)

</details>

## Lo que viene

Cuándo deja cada app un sistema antiguo. [Todas las fechas, con su fuente](https://legacy.bertoproject.com/mac-antiguo/#fechas).

<p align="center"><a href="https://legacy.bertoproject.com/mac-antiguo/#fechas"><img src="assets/readme/fechas-es.svg" alt="Las próximas fechas en las que una app deja un sistema antiguo." width="100%"></a></p>

## Para agentes de IA

¿Usas un agente de IA para instalar algo en un equipo antiguo? Clona este repo y el agente encuentra solo sus instrucciones: la estructura, las reglas (no actualizar el sistema, no saltarse controles de seguridad) y el método paso a paso.

<details>
<summary><b>Qué archivo lee cada agente</b></summary>

| Tu agente | Lee |
|---|---|
| Codex (OpenAI) | [AGENTS.override.md](AGENTS.override.md): la versión para Codex, con cómo llevar sus avisos de permisos y `sudo` |
| Claude Code | [CLAUDE.md](CLAUDE.md) → [AGENTS.md](AGENTS.md) |
| Gemini CLI | [GEMINI.md](GEMINI.md) → [AGENTS.md](AGENTS.md) |
| GitHub Copilot, Cursor, Jules, Aider, Windsurf y otros agentes compatibles con [agents.md](https://agents.md) | [AGENTS.md](AGENTS.md), la versión universal |
| ChatGPT, Gemini o Claude en el navegador (sin terminal) | Pégale el enlace de [AGENTS.md](AGENTS.md): le pide que te guíe comando a comando |

**¿Tienes un PC con Windows antiguo?** Mira la [última versión de cada app para Windows 7, 8.1 y 10](windows-antiguo/README.md) (referencia, sin probar por nosotros).

**¿No usas Catalina?** El método vale para otros sistemas antiguos: versiones viejas de macOS (Mojave, High Sierra…), distribuciones Linux antiguas, Windows 7/8 u ordenadores de instituto. Dale a tu agente de IA este repo, tu versión del sistema y el error exacto, y podrá aplicar los mismos pasos (mirar qué pide la app, buscar la última versión compatible, verificar la firma, bloquear actualizaciones, puentear o reconstruir). Si te funciona, añade tu guía.

</details>

## Estructura del repositorio

<details>
<summary><b>Ver las carpetas</b></summary>

```
mac-antiguo/               # qué funciona en cada macOS antiguo (10.11 a 12): ia/ claude/ claude-code/ claude-desktop/ navegadores/ vscode/ spotify/ github/ python-homebrew/ sierra/ node/ codex/ ffmpeg/ displaylink/ electron/ xcode/ libreoffice/ office/ discord/ zoom/ telegram/ obs/ steam/ slack/ blender/ audacity/ vlc/ dropbox-google-drive/ que-funciona/
macos-catalina/            # una carpeta por app: README.md (ES) + README.en.md (EN) + scripts
  claude-code/  claude-desktop/  vscode/  github/  spotify/  ffmpeg/  codex/  subtitulos-vosk/
  uv-python-graphify/  control-desde-movil/  tapa-cerrada/  skills-claude-code/  displaylink/
  echo-dot-alexa/  iconos-apps/  gather/  red-y-dns/  phonebox/  whatsapp/  vscode-actual/  chrome-actual/  discord-actual/  obsidian-actual/  signal-actual/  notion-actual/  brave-actual/  postman-actual/  chatgpt-actual/  claude-desktop-actual/  deepseek/
windows-antiguo/            # Windows 7, 8.1 y 10: última versión de cada app (referencia, sin probar)
educaandos/                 # Linux (EducaandOS, ordenadores de instituto) — pequeña, en preparación
AGENTS.md                  # instrucciones universales para cualquier agente de IA
AGENTS.override.md         # las mismas, adaptadas a Codex (Codex lo lee en vez de AGENTS.md)
CLAUDE.md / GEMINI.md      # entrada para Claude Code y Gemini CLI, mandan al agente a AGENTS.md
CONTRIBUTING.md            # cómo añadir un sistema o una app (con plantilla)
```

</details>

## Contribuir

¿Has hecho funcionar una app moderna en un Mac antiguo o en otro sistema antiguo? Abre un pull request siguiendo [CONTRIBUTING.md](CONTRIBUTING.md). También se agradecen issues con tu versión de macOS, modelo de Mac y el error exacto.

## Autor

Hecho por **[BertoProject](https://bertoproject.com)**: emprendimiento, tecnología y desarrollo personal.

[Web](https://bertoproject.com) · [TikTok](https://www.tiktok.com/@berto.project) · [Instagram](https://www.instagram.com/berto.project) · [YouTube](https://www.youtube.com/@bertoprojectt) · [Órbita Webs](https://orbitawebs.com)

Si te ha salvado el Mac, **dale una estrella al repo** y compártelo: así lo encuentra más gente atascada en Catalina.

Y si te ha ahorrado horas, puedes devolver un poco. Así las guías siguen siendo gratis y al día:

<p align="center"><a href="https://legacy.bertoproject.com/cafe/?ref=readme-es"><img src="assets/readme/donar-es.svg" alt="Donar para que sigan siendo gratis" width="400" height="64"></a></p>

## Licencia

[MIT](LICENSE) © 2026 BertoProject.

Los logos de las apps que salen en la web son marcas de sus dueños y solo identifican las apps de las guías (SVG de Iconify Logos, Simple Icons, Devicon y Lobe Icons).

## Aviso

Algunos pasos (como cambiar la versión que declara Claude Code) esquivan comprobaciones del fabricante y pueden dejar de funcionar en cualquier momento o chocar con sus condiciones: léelas antes. Todo se usa bajo tu responsabilidad.
