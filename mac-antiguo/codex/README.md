# Codex CLI en un Mac antiguo: en qué macOS funciona

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** La Codex CLI funciona en Catalina **sin parches**. En Mojave y High Sierra hace falta una versión anterior.

> **¿Tu Mac es Intel?** OpenAI deja de dar soporte a ChatGPT y Codex en Intel el 15 de enero de 2027. Qué sigue funcionando y qué guardar ya: [ChatGPT en Mac Intel](../chatgpt-intel/).

> **¿Buscas la app de escritorio?** La app de ChatGPT (ahora la misma que Codex) también funciona en Catalina adaptada en tu Mac: [ChatGPT para Mac en Catalina](../../macos-catalina/chatgpt-actual/), probada.

## Última versión de Codex CLI para cada macOS

| macOS | Codex CLI | Por qué |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | El binario `codex` pide 10.12 |
| macOS 10.12 Sierra | ❔ **0.94.0**, solo el binario, sin npm | Las posteriores usan funciones que Sierra no tiene, y `npm install` necesita Node 16, que pide 10.13 |
| macOS 10.13 High Sierra | ❔ **0.94.0** (febrero de 2026) | Última a la que no le falta ninguna función. Con Node 16. Sin probar |
| macOS 10.14 Mojave | ❔ **0.152.1** | Última a la que no le falta ninguna función. Desde la 0.153 pide funciones de Catalina. Sin probar |
| **macOS 10.15 Catalina** | ✅ **Funciona** | Probado: `npm install -g @openai/codex`, `codex login` y `codex exec` |
| macOS 11 Big Sur / 12 Monterey | 📚 Actual | A la 0.180.0 no le falta nada en estos sistemas, salvo la voz. Sin probar en un Mac |
| Cualquier macOS anterior a 14 | ❌ Modo voz | Los archivos de voz (`codex-voice-host`, GStreamer) piden macOS 14.0 |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**En resumen:** en Catalina, Big Sur y Monterey, instálalo con npm como siempre. En Mojave y High Sierra hay que fijar una versión anterior, porque la actual pide funciones de Catalina aunque su archivo diga 10.12.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Si la **Codex CLI** de OpenAI funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**. A diferencia de Claude Code, su binario para Intel pide **macOS 10.12**, así que en Catalina no necesita parches; en Mojave y High Sierra hay que instalar una versión anterior.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía](../../macos-catalina/codex/)) |
| Origen | Paquete oficial `@openai/codex` de npm (el binario para Intel viene en `@openai/codex-darwin-x64`) |
| Cómo lo sabemos | El `minos` de cada binario, las funciones del sistema que pide cada versión, leídas de los propios archivos, y los `engines` del paquete (`node >= 16`) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · codex-cli 0.175.0 · Node 22 · diciembre de 2026 |

</details>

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
curl -fLO https://registry.npmjs.org/@openai/codex/-/codex-0.94.0.tgz
shasum codex-0.94.0.tgz     # 97945e40b68fa01b0ec6ce1fc7774e1be9485ef7
tar -xzf codex-0.94.0.tgz
./package/vendor/x86_64-apple-darwin/codex/codex --version
```

## Instalar una versión concreta en Mojave o High Sierra

El archivo de Codex dice que admite macOS 10.12, pero no basta: desde la 0.153 usa funciones que solo existen en Catalina (`posix_spawn_file_actions_addchdir_np` y, desde la 0.155, `kSecUseDataProtectionKeychain`), y sin ellas falla. Hemos leído más de 80 versiones para encontrar la última que sirve.

En Mojave, con [Node 20](../node/):

```bash
npm install -g @openai/codex@0.152.1
codex --version
```

En High Sierra, con Node 16:

```bash
npm install -g @openai/codex@0.94.0
codex --version
```

Si Codex te pide actualizar para usar un modelo, elige otro con `codex --model`. No lo hemos probado en un Mac con estos sistemas: si lo pruebas, cuéntalo en un [issue](https://github.com/BertoProjectt/legacy/issues).

## Preguntas frecuentes

**¿Funciona Codex CLI en macOS Catalina?**
Sí, sin parches: npm install -g @openai/codex instala el binario oficial, que pide macOS 10.12. Probamos el inicio de sesión y codex exec en 10.15.7.

**¿Funciona Codex CLI en Mojave o High Sierra?**
La versión actual no: usa funciones que llegaron con Catalina. La última que las evita es la 0.152.1 en Mojave y la 0.94.0 en High Sierra. Los modelos más nuevos pueden exigir un Codex más reciente. Lo hemos comprobado en los archivos, no en un Mac.

**¿Por qué no funciona el modo voz de Codex en mi Mac?**
Los archivos de voz del paquete piden macOS 14.0. El resto de Codex no los usa.

**¿Codex o Claude Code en un Mac antiguo?**
Codex se instala tal cual en Catalina. El binario oficial de Claude Code pide macOS 13, así que en Catalina necesita [librerías puente](../../macos-catalina/claude-code/); los dos funcionan ahí.

## Fuentes

- [`@openai/codex` en npm](https://www.npmjs.com/package/@openai/codex) ( `engines: node >= 16`) y [openai/codex](https://github.com/openai/codex)
- Comprobado aquí: `minos` de `codex`, `codex-code-mode-host` y `rg` (10.12) y de los archivos de voz (14.0) en la 0.178.0; funciones que piden más de 80 versiones, de la 0.20.0 a la 0.180.0, comparadas con las de cada macOS (libSystem, Security y CoreFoundation); Codex 0.175.0 en macOS 10.15.7

[← Apps modernas en un Mac antiguo](../)
