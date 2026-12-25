# Codex CLI en un Mac antiguo: en qué macOS funciona

[English version](README.en.md)

> **Estado: 📚 referencia (✅ probado en Catalina).** Si la **Codex CLI** de OpenAI funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**. A diferencia de Claude Code, su binario para Intel pide **macOS 10.12**, así que en Catalina no necesita parches; en sistemas más antiguos el límite es Node.js.

> **¿Tu Mac es Intel?** OpenAI deja de dar soporte a ChatGPT y Codex en Intel el 15 de enero de 2027. Qué sigue funcionando y qué guardar ya: [ChatGPT en Mac Intel](../chatgpt-intel/).

> **¿Buscas la app de escritorio?** La app de ChatGPT (ahora la misma que Codex) también funciona en Catalina adaptada en tu Mac: [ChatGPT para Mac en Catalina](../../macos-catalina/chatgpt-actual/), probada.

## Última versión de Codex CLI para cada macOS

| macOS | Codex CLI | Por qué |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | El binario `codex` pide 10.12 |
| macOS 10.12 Sierra | ❔ Solo el binario, sin npm | El binario pide 10.12, pero `npm install` necesita Node 16, que pide 10.13 |
| macOS 10.13 High Sierra / 10.14 Mojave | ❔ Sin probar, debería funcionar | Node 16 (pide 10.13) cumple `node >= 16`, y el binario pide 10.12 |
| **macOS 10.15 Catalina** | ✅ **Funciona** | Probado: `npm install -g @openai/codex`, `codex login` y `codex exec` |
| macOS 11 Big Sur / 12 Monterey | ❔ Sin probar, debería funcionar | Nada del paquete pide más de 10.12, salvo la voz |
| Cualquier macOS anterior a 14 | ❌ Modo voz | Los archivos de voz (`codex-voice-host`, GStreamer) piden macOS 14.0 |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**En resumen:** en Catalina, Big Sur y Monterey, instálalo con npm como siempre. En High Sierra y Mojave, instala antes Node 16 ([Node para cada macOS](../node/)).

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía](../../macos-catalina/codex/)) |
| Origen | Paquete oficial `@openai/codex` de npm (el binario para Intel viene en `@openai/codex-darwin-x64`) |
| Cómo lo sabemos | El `minos` de cada binario de la 0.178.0, leído de los propios archivos, y los `engines` del paquete (`node >= 16`) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · codex-cli 0.175.0 · Node 22 · diciembre de 2026 |

## Instalar

Con Node.js 16 o posterior:

```bash
npm install -g @openai/codex
codex --version
codex login          # inicias sesión tú: cuenta de ChatGPT o clave de API
```

Comprueba qué pide el binario (`minos` = macOS mínimo):

```bash
otool -l "$(npm root -g)"/@openai/codex/node_modules/@openai/codex-darwin-x64/vendor/x86_64-apple-darwin/bin/codex | grep -A3 -E 'LC_VERSION_MIN|LC_BUILD_VERSION'
```

**Sin npm (Sierra, sin probar):** el binario está dentro del paquete oficial. Descárgalo del registro de npm y ejecútalo directamente:

```bash
mkdir -p ~/codex && cd ~/codex
curl -fLO https://registry.npmjs.org/@openai/codex/-/codex-0.178.0-darwin-x64.tgz
shasum codex-0.178.0-darwin-x64.tgz     # 452755e756da790652ae5cf294646734c48a53c9
tar -xzf codex-0.178.0-darwin-x64.tgz
./package/vendor/x86_64-apple-darwin/bin/codex --version
```

## Preguntas frecuentes

**¿Funciona Codex CLI en macOS Catalina?**
Sí, sin parches: npm install -g @openai/codex instala el binario oficial, que pide macOS 10.12. Probamos el inicio de sesión y codex exec en 10.15.7.

**¿Funciona Codex CLI en Mojave o High Sierra?**
No lo hemos probado, pero nada debería impedirlo: el binario pide 10.12 y el paquete necesita Node 16, cuyos binarios oficiales piden 10.13.

**¿Por qué no funciona el modo voz de Codex en mi Mac?**
Los archivos de voz del paquete piden macOS 14.0. El resto de Codex no los usa.

**¿Codex o Claude Code en un Mac antiguo?**
Codex se instala tal cual en Catalina. El binario oficial de Claude Code pide macOS 13, así que en Catalina necesita [librerías puente](../../macos-catalina/claude-code/); los dos funcionan ahí.

## Fuentes

- [`@openai/codex` en npm](https://www.npmjs.com/package/@openai/codex) (0.178.0, `engines: node >= 16`) y [openai/codex](https://github.com/openai/codex)
- Comprobado aquí: `minos` de `codex`, `codex-code-mode-host` y `rg` (10.12) y de los archivos de voz (14.0) en `@openai/codex@0.178.0-darwin-x64`; Codex 0.175.0 en macOS 10.15.7

[← Apps modernas en un Mac antiguo](../)
