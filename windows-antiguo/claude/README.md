# Claude Code, Claude y ChatGPT en Windows 7, 8.1 y 10

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un PC.** **Claude Code** y la app de Claude piden **Windows 10**. En Windows 7 y 8.1, Claude solo va en la **web**.

## Qué funciona en cada Windows

| | Windows 7 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **claude.ai (web)** | Firefox 115 ESR | Firefox 115 ESR | ✅ |
| **Claude Desktop** | ❌ | ❌ | ✅ |
| **Claude Code** | ❌ | ❌ | ✅ Desde la 1809, con 4 GB de RAM |
| **ChatGPT (web)** | Firefox 115 ESR | Firefox 115 ESR | ✅ |
| **App de ChatGPT** | ❌ | ❌ | ✅ La clásica, desde la 1809, hasta el 30 de enero de 2027; después, la nueva |

Para saber tu versión, pulsa `Windows + R` y escribe `winver`.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

**Claude Code** pide **Windows 10 1809** y **Claude Desktop**, **Windows 10**. En **Windows 7 y 8.1** no se instalan: queda la web, claude.ai, en Firefox 115 ESR. En Windows 10 puedes usar los modelos actuales, **Opus 5.6** y **Sonnet 5.6** incluidos.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ❔ sin probar en un PC real |
| Origen | Documentación de Anthropic y OpenAI, consultada el 21 y el 29 de diciembre de 2026 |
| Seguridad | Claude Code ejecuta comandos en tu PC: en un Windows sin parches, no lo uses con datos delicados |

</details>

## Instalar Claude Code en Windows 10

En **PowerShell**, sin permisos de administrador:

```powershell
irm https://claude.ai/install.ps1 | iex
claude --version
```

**Opus 5.6 y Sonnet 5.6** llegaron con la **2.1.354**. Si tu versión es anterior, ejecuta `claude update`. Después:

```powershell
claude --model claude-opus-5-6
claude --model claude-sonnet-5-6
```

Git para Windows es opcional: añade Git Bash, que Claude Code usa para sus comandos.

## ¿Y en Windows 7 u 8.1?

Descarga [Firefox 115 ESR](../navegadores/), el navegador que ahí sigue con parches, y entra en [claude.ai](https://claude.ai) o en [chatgpt.com](https://chatgpt.com).

La última Claude Code en JavaScript puro, la **2.1.112**, es la que usamos para empezar en [macOS Catalina](../../macos-catalina/claude-code/). Pide Node.js 18. En **Windows 8.1**, Node.js 18 figura como «experimental», así que es una vía por probar. En **Windows 7** la última rama de Node.js es la 13 y no llega. Con la 2.1.112 tampoco tendrías Opus 5.6 ni Sonnet 5.6: el servidor pide versiones más nuevas.

## Preguntas frecuentes

**¿Funciona Claude Code en Windows 7?**
No. Pide Windows 10 versión 1809 o posterior. En Windows 7 puedes usar Claude desde la web con Firefox 115 ESR.

**¿Funciona Claude Desktop en Windows 10?**
Sí, Anthropic pide Windows 10 o posterior.

**¿Puedo usar Claude Opus 5.6 y Sonnet 5.6 en Windows 10?**
Sí, según los requisitos oficiales: necesitas Claude Code 2.1.354 o posterior, que funciona desde Windows 10 1809. Nosotros no lo hemos ejecutado en un PC con Windows 10.

**¿Hay app de ChatGPT para Windows 7 u 8.1?**
No. La app clásica pide Windows 10 17763 (1809) o posterior. Queda la web.

**¿Qué pasa con ChatGPT Classic en Windows 10?**
OpenAI la retira el 30 de enero de 2027. La sustituye la nueva app de ChatGPT para Windows, que junta Chat, Work y Codex. La web sigue igual.

## Fuentes

- [Requisitos de Claude Code](https://code.claude.com/docs/en/setup) y [notas de versión](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) (Anthropic)
- [Instalar Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop) (Anthropic)
- [App de ChatGPT para Windows](https://help.openai.com/en/articles/9982051-using-the-chatgpt-windows-app) y [el cambio a la nueva app](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app) (OpenAI)
- [Plataformas de Node.js 18](https://github.com/nodejs/node/blob/v18.20.8/BUILDING.md#platform-list)

[← Última versión de cada app para Windows](../)
