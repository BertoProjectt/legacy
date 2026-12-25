# Electron en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ Electron 32 probado en Catalina · 📚 el resto, según el fabricante.** El último Electron que arranca en cada macOS. Te dice qué versión de VS Code, Slack o Discord va en tu Mac.

> **¿Una app Electron actual que pide macOS 12 o 13?** En Catalina hemos adaptado las oficiales con dylibs puente: [Discord](../../macos-catalina/discord-actual/), [Obsidian](../../macos-catalina/obsidian-actual/), [Signal](../../macos-catalina/signal-actual/), [Notion](../../macos-catalina/notion-actual/), [Postman](../../macos-catalina/postman-actual/) y [VS Code](../../macos-catalina/vscode-actual/), todas probadas.

## Última versión de Electron para cada macOS

| macOS | Último Electron que arranca | Desde qué versión ya no |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **Electron 19** | Electron 20 pide 10.13 |
| macOS 10.13 High Sierra / 10.14 Mojave | **Electron 26** | Electron 27 pide 10.15 |
| **macOS 10.15 Catalina** | **Electron 32** (✅ 32.3.3 probado) | Electron 33 pide macOS 11 |
| macOS 11 Big Sur | **Electron 37** | Electron 38 pide macOS 12 |
| macOS 12 Monterey | **Electron 43** | Electron 44 pide macOS 13 |
| macOS 13 Ventura o posterior | La actual | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

Cada vez que Chromium deja un sistema, Electron lo deja en su siguiente versión grande. Las versiones anteriores siguen funcionando en ese sistema.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué versión de **Electron** es la última que arranca en cada macOS, de **El Capitan** a **Monterey**, según las notas oficiales de Electron. Sirve para saber qué versión de una app hecha con Electron (VS Code, GitHub Desktop, Claude Desktop, Slack, Discord…) va en tu Mac, o qué Electron usar si haces tu propia app.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Electron 32.3.3 probado en Catalina (es el que usa nuestro [port de Claude Desktop](../../macos-catalina/claude-desktop/)) |
| Origen | [Cambios incompatibles de Electron](https://github.com/electron/electron/blob/main/docs/breaking-changes.md) («Removed: macOS … support»), leídos en diciembre de 2026 |
| Seguridad | Las versiones antiguas de Electron ya no reciben parches. Úsalas con cuentas y webs de confianza |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Qué significa para tus apps

Una app hecha con Electron funciona en tu Mac si su versión usa un Electron de la tabla o anterior. Ejemplos que ya tenemos comprobados:

| App | Última versión por Electron |
|---|---|
| [VS Code](../vscode/) | 1.77 es la última con Electron 19 (Sierra y El Capitan); 1.97.2 la última para Catalina ([guía](../../macos-catalina/vscode/)) |
| [GitHub Desktop](../github/) | 3.1.7 (Electron 19), 3.3.13 (Electron 26), 3.4.16 (Electron 32, Catalina), 3.5.2 (Electron 36, Big Sur), 3.6.7 (Electron 42, Monterey) |
| [Claude Desktop](../claude-desktop/) | La app oficial usa Electron 45 y pide macOS 13. Nuestro port la pasa a Electron 32.3.3 y funciona en Catalina ([guía](../../macos-catalina/claude-desktop/)) |

Si abres una app con un Electron demasiado nuevo, falla al arrancar con un error de `dyld` que nombra el `Electron Framework`. Por ejemplo, el VS Code actual en Catalina:

```
dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework/Versions/A/AVFAudio
  Referenced from: /Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework
```

## Cómo saber qué Electron lleva una app

El número está en el `Info.plist` del framework de Electron que trae la app:

```bash
defaults read "/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Resources/Info.plist" CFBundleVersion
```

Si la app es de código abierto, también lo dice el `package.json` de cada versión (campo `electron`). Así sacamos la tabla de GitHub Desktop.

## Si haces tu propia app

- Usa el Electron más nuevo de tu sistema según la tabla.
- Descárgalo de las [versiones oficiales de Electron en GitHub](https://github.com/electron/electron/releases) (por ejemplo `electron-v32.3.3-darwin-x64.zip` para Catalina).
- Si tu código usa funciones de un Electron más nuevo, tendrás que sustituirlas. En el [port de Claude Desktop](../../macos-catalina/claude-desktop/) está la lista de las que tuvimos que rellenar para pasar de Electron 45 a 32.

## Preguntas frecuentes

**¿Cuál es la última versión de Electron para macOS Catalina?**
Electron 32. Desde Electron 33 pide macOS 11 Big Sur. Lo hemos probado con Electron 32.3.3 en un MacBook Pro de 2013 con 10.15.7.

**¿Cuál es el último Electron para Mojave o High Sierra?**
Electron 26. Desde Electron 27 pide macOS 10.15.

**¿Cuál es el último Electron para Big Sur y para Monterey?**
Electron 37 en Big Sur, porque Electron 38 pide macOS 12. Electron 43 en Monterey, porque Electron 44 pide macOS 13.

**¿Cuál es el último Electron para Sierra o El Capitan?**
Electron 19. Desde Electron 20 pide macOS 10.13 High Sierra.

**¿Cómo sé si una app de Electron va a funcionar en mi Mac?**
Mira qué Electron lleva esa versión, con el comando de esta página o en su package.json, y compáralo con la tabla. Si es más nuevo que el último de tu sistema, busca una versión anterior de la app.

## Fuentes

- [Electron: cambios incompatibles](https://github.com/electron/electron/blob/main/docs/breaking-changes.md): secciones «Removed: macOS 10.11 / 10.12 support» (20.0), «macOS 10.13 / 10.14» (27.0), «macOS 10.15» (33.0), «macOS 11» (38.0) y «macOS 12» (44.0)
- Comprobado aquí: Electron 32.3.3 en macOS 10.15.7 (port de Claude Desktop)

[← Apps modernas en un Mac antiguo](../)
