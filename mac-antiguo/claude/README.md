# Claude en un Mac antiguo: web, app de escritorio y Claude Code

[English version](README.en.md)

> **Estado: ✅ todo funciona en Catalina · ❔ sin probar en Big Sur y Monterey.** Hay tres formas de usar Claude en un Mac antiguo: la **web**, la **app** y **Claude Code**.

## La tabla: qué funciona en cada macOS

| macOS | claude.ai (web) | Claude Desktop (app) | Claude Code |
|---|---|---|---|
| 13 Ventura o superior | ✅ | ✅ Oficial | ✅ Oficial |
| 12 Monterey | ✅ Firefox actual | ❔ [Port de Catalina](../claude-desktop/), sin probar | 📚 [El oficial debería abrir tal cual](../claude-code/), sin probar en un Mac |
| 11 Big Sur | ✅ Firefox actual | ❔ Port de Catalina, sin probar | ❔ [Con el script de dylibs puente](../claude-code/), sin probar |
| **10.15 Catalina** | ✅ Firefox actual | ✅ [Port a Electron 32](../../macos-catalina/claude-desktop/) | ✅ [Binario oficial actual + dylibs puente](../../macos-catalina/claude-code/), con Opus 5.6, Sonnet 5.6 y Opus 5.5 |
| 10.14 Mojave / 10.13 High Sierra | ✅ Firefox 115 ESR | ❌ No hay port | ❔ Mojave: 2.1.112 con Node 20, sin probar · High Sierra: ❌ |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

**Claude** se puede usar en un Mac que ya no se actualiza de tres formas: la **web** (claude.ai en el navegador), la **app de escritorio Claude Desktop** y **Claude Code** en la terminal o en VS Code. Las versiones oficiales de la app y de Claude Code piden **macOS 13 Ventura**; aquí está cómo usarlas en **macOS 10.15 Catalina** (probado), **11 Big Sur**, **12 Monterey**, **10.14 Mojave** y **10.13 High Sierra** sin actualizar el sistema.

| Ficha | |
|---|---|
| Estado | ✅ Catalina (las tres formas) · ❔ Big Sur y Monterey · Mojave y High Sierra: solo la web |
| Requisito oficial | macOS 13+ para [Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop) y [Claude Code](https://code.claude.com/docs/en/setup) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Claude Code 2.1.355 con Opus 5.6 · Claude Desktop 19.56994.1 · diciembre de 2026 |

</details>

## ¿Qué forma elegir?

| | claude.ai en el navegador | Claude Desktop (port) | Claude Code |
|---|---|---|---|
| Instalación | Nada | Un script (`setup.sh`), unos minutos de compilación | Un script (`actualizar-claude-code.sh`) |
| Para qué sirve | Chatear, Proyectos, archivos | Lo mismo que la web, más navegador interno, pestaña Code, notificaciones y uso del ordenador | Programar: lee y edita tu código, ejecuta comandos |
| Modelos | Todos | Todos | Todos, incluidos Opus 5.6, Opus 5.5 y Sonnet 5.6 |
| Parches de seguridad | Los del navegador (Firefox sigue al día en 10.15) | Electron 32 ya no recibe parches | La app es la oficial actual; se reenlaza en tu Mac |
| Riesgo | Ninguno | Puede romperse con una actualización de la app; el script la vuelve a portar | Anthropic puede subir otra vez la versión mínima; el script trae la nueva |

**Si solo quieres chatear**, usa claude.ai en el Firefox actual. **Si quieres la app de verdad** (ventana propia, Code, uso del ordenador), instala el [port de Claude Desktop](../../macos-catalina/claude-desktop/). **Si programas**, instala [Claude Code](../../macos-catalina/claude-code/): una vez funcionando, puede instalar todo lo demás siguiendo [AGENTS.md](../../AGENTS.md).

No hace falta actualizar macOS ni usar OpenCore Legacy Patcher, y esta web no lo recomienda. ¿Comparas con ChatGPT o Gemini? Mira [ChatGPT, Gemini y Claude en un Mac antiguo](../ia/).

## Preguntas frecuentes

**¿Funciona Claude en un Mac antiguo?**
Sí. La web claude.ai funciona en cualquier Mac con un navegador actualizado (el Firefox actual en 10.15 o superior, Firefox 115 ESR en 10.13 y 10.14). La app de escritorio y Claude Code piden macOS 13, pero en Catalina funcionan con esta guía, sin actualizar macOS.

**¿Qué versión de macOS necesita Claude?**
Oficialmente, macOS 13 Ventura o superior para Claude Desktop y para Claude Code. La web no tiene requisito de macOS, solo un navegador moderno.

**¿Puedo usar Claude Opus 5.5 en macOS Catalina?**
Sí: en claude.ai, en el port de Claude Desktop y en Claude Code (versión 2.1.280 o posterior; probado con la 2.1.355).

**¿Y Claude Opus 5.6 y Sonnet 5.6?**
En Claude Code hace falta la 2.1.354 o posterior. El script de la [guía de Catalina](../../macos-catalina/claude-code/) la instala, y los dos están probados en Catalina con la 2.1.355.

**¿Puedo usar Claude Code en VS Code en un Mac antiguo?**
Sí, con VS Code 1.94.2 o 1.97.2 y la extensión de Claude Code 1.0.31. Está en la [guía de VS Code](../vscode/).

## Fuentes

- [Instalar Claude Desktop (Claude Help Center)](https://support.claude.com/en/articles/10065433-install-claude-desktop): requisitos de macOS
- [Configurar Claude Code (documentación oficial)](https://code.claude.com/docs/en/setup): requisitos de sistema
- Probado aquí: Claude Code 2.1.355 respondiendo con Opus 5.6 y Sonnet 5.6 (22 de diciembre de 2026) y Claude Desktop 19.56994.1 en macOS 10.15.7

[← Apps modernas en un Mac antiguo](../)
