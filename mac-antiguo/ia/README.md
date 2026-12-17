# ChatGPT, Gemini y Claude en un Mac antiguo: qué funciona en cada macOS

🇬🇧 [English version](README.en.md)

> **Estado: 📚 referencia, con Claude probado en Catalina.** Las apps de escritorio de las tres IAs piden un macOS reciente: **ChatGPT** macOS 14, **Gemini** macOS 15 con Apple Silicon y **Claude** macOS 13. En un Mac con **macOS 10.15 Catalina, 11 Big Sur, 12 Monterey, 10.14 Mojave o 10.13 High Sierra** las tres se pueden usar en el navegador, y Claude es la única con app de escritorio y herramienta de terminal que funcionan en Catalina, con las guías de esta web. Sin actualizar macOS.

| Ficha | |
|---|---|
| Estado | ✅ Claude probado en Catalina (web, app y Claude Code) · ChatGPT y Gemini: requisitos oficiales, web sin probar a fondo |
| Requisitos oficiales | [ChatGPT para macOS](https://help.openai.com/en/articles/9395554-what-are-the-system-requirements-for-the-chatgpt-macos-app): macOS 14 · [Gemini para Mac](https://support.google.com/gemini/answer/17011627): macOS 15 y Apple Silicon · [Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop): macOS 13 |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |
| Revisado | Diciembre de 2026 |

## La tabla: cada IA en un Mac antiguo

| | ChatGPT | Gemini | Claude |
|---|---|---|---|
| **App de escritorio oficial** | macOS 14 Sonoma (Intel o Apple Silicon) | macOS 15 Sequoia, solo Apple Silicon | macOS 13 Ventura |
| **App en Catalina (10.15)** | ❌ No hay forma conocida | ❌ No (tampoco en Intel con macOS 15) | ✅ [Port de Claude Desktop](../../macos-catalina/claude-desktop) |
| **Web en Catalina** | ✅ chatgpt.com en el Firefox actual | ✅ gemini.google.com en el Firefox actual | ✅ claude.ai en el Firefox actual (probado) |
| **Web en Mojave y High Sierra** | ❔ Firefox 115 ESR, debería | ❔ Firefox 115 ESR, debería | ❔ Firefox 115 ESR, debería |
| **Herramienta de terminal** | Codex CLI: sin datos para 10.15 | Gemini CLI: pide macOS 15 y Node 20; sin probar | ✅ [Claude Code en Catalina](../../macos-catalina/claude-code), con Opus 5.5 |
| **Dentro de VS Code en Catalina** | Sin probar | Sin probar | ✅ [VS Code 1.97.2 + extensión 1.0.31](../../macos-catalina/vscode) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

✅ probado o confirmado · ❔ sin probar · ❌ no funciona

## ¿Cuál elegir en un Mac antiguo?

- **Si solo quieres chatear**, las tres webs sirven. En Catalina usa el **Firefox actual**, que sigue recibiendo actualizaciones en 10.15. El Chrome que abre en Catalina se quedó en la 128 y ya no recibe parches ([más sobre navegadores](../navegadores)).
- **Si quieres una app de escritorio de verdad**, en Catalina solo hay una opción que funcione: [Claude Desktop con el port a Electron 32](../../macos-catalina/claude-desktop). ChatGPT y Gemini son apps nativas para macOS 14 y 15 y no hay forma conocida de abrirlas en sistemas anteriores.
- **Si programas**, [Claude Code](../../macos-catalina/claude-code) funciona en Catalina con la versión actual y con Claude Opus 5.5, en la terminal y en VS Code.

No hace falta actualizar macOS ni usar OpenCore Legacy Patcher, y esta web no lo recomienda.

## Gemini CLI y Codex CLI en Catalina

No los hemos probado. Lo que se sabe:

- **Gemini CLI** es JavaScript sobre **Node.js 20 o superior**, y Node 20 tiene binario oficial para macOS 10.15. Su documentación pide macOS 15, así que puede fallar alguna parte. Si lo pruebas, [el prompt para adaptar las guías](../adaptar) le explica a Claude Code cómo hacerlo funcionar sin actualizar el sistema.
- **Codex CLI** de OpenAI se distribuye como binario compilado y su página no dice qué macOS necesita.

## Preguntas frecuentes

**¿Funciona ChatGPT en macOS Catalina?**
La web chatgpt.com, sí, en un navegador actual como el Firefox actual. La app de escritorio de ChatGPT pide macOS 14 Sonoma y no abre en Catalina.

**¿Hay app de Gemini para un Mac antiguo?**
No. La app de Gemini para Mac pide macOS 15 Sequoia y un Mac con Apple Silicon, así que no funciona en ningún Mac Intel. En un Mac antiguo se usa gemini.google.com en el navegador.

**¿Qué IA tiene app de escritorio que funcione en macOS Catalina?**
Claude, con el [port de Claude Desktop](../../macos-catalina/claude-desktop) de esta web, que reconstruye la app oficial sobre Electron 32. Probado con Claude Desktop 18.57950.1 en macOS 10.15.7.

**¿Puedo usar una IA para programar en un Mac antiguo?**
Sí. [Claude Code](../../macos-catalina/claude-code) funciona en Catalina con la versión actual y Claude Opus 5.5, en la terminal y dentro de VS Code 1.97.2.

**¿Tengo que actualizar macOS para usar ChatGPT, Gemini o Claude?**
No para las webs, que funcionan en un navegador actual. Para las apps oficiales sí, salvo Claude, que funciona en Catalina con esta guía.

## Fuentes

- [Requisitos de la app de ChatGPT para macOS (OpenAI)](https://help.openai.com/en/articles/9395554-what-are-the-system-requirements-for-the-chatgpt-macos-app)
- [Usar la app de Gemini en Mac (Google)](https://support.google.com/gemini/answer/17011627)
- [Instalar Claude Desktop (Anthropic)](https://support.claude.com/en/articles/10065433-install-claude-desktop)
- [Instalación de Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/get-started/installation.mdx) · [Codex CLI](https://github.com/openai/codex)
- Probado aquí: Claude Code 2.1.337 con Opus 5.5 y Claude Desktop 18.57950.1 en macOS 10.15.7 (diciembre de 2026)

[← Apps modernas en un Mac antiguo](../)
