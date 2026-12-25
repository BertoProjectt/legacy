# Codex CLI (OpenAI) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Quieres la app de escritorio? [ChatGPT para Mac (app actual) en Catalina](../chatgpt-actual/)

> **Estado: ✅ funciona.** Se instala con `npm install -g @openai/codex`, **sin ningún parche**.

> **¿Tu Mac es Intel?** OpenAI deja de dar soporte a ChatGPT y Codex en Intel el 15 de enero de 2027. Qué sigue funcionando y qué guardar ya: [ChatGPT en Mac Intel](../../mac-antiguo/chatgpt-intel/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Funciona con `npm install -g @openai/codex` (codex-cli 0.175.0). El binario nativo para Intel pide macOS 10.12, así que no hace falta ningún parche ni dylib puente.

| Ficha | |
|---|---|
| Estado | ✅ Funciona (arranca, `--help` y `codex exec --help`); el inicio de sesión lo hace el usuario |
| Dificultad | Fácil |
| Origen | Binario oficial de OpenAI, descargado por npm (`@openai/codex-darwin-x64`) |
| Seguridad | Bajo. Se actualiza con `npm install -g @openai/codex@latest`. Guarda la sesión en `~/.codex` |
| Versión que funciona | `codex-cli 0.175.0` |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Node 22 (nvm) · diciembre de 2026 |

</details>

## Instalación

```bash
npm install -g @openai/codex
codex --version      # codex-cli 0.175.0
```

O con el script: [instalar-codex-catalina.sh](instalar-codex-catalina.sh).

Comprobar que el binario es compatible (`minos` = macOS mínimo):

```bash
otool -l "$(npm root -g)"/@openai/codex/node_modules/@openai/codex-darwin-x64/vendor/x86_64-apple-darwin/bin/codex | grep -A2 LC_VERSION_MIN
# version 10.12
```

## Iniciar sesión

Lo haces tú (cuenta de ChatGPT o clave de API); no se pega ninguna clave en scripts:

```bash
codex login
codex login status
```

## Problemas

| Problema | Solución |
|---|---|
| `codex: command not found` | Abre una terminal nueva o carga nvm; el binario queda en `$(npm bin -g)` |
| `Not logged in` | Ejecuta `codex login` |

¿Otro macOS? Mira [Codex CLI en un Mac antiguo](../../mac-antiguo/codex/).

## Cómo deshacerlo

```bash
npm uninstall -g @openai/codex
rm -rf ~/.codex   # borra también la sesión y la configuración
```

## Historia

- Diciembre de 2026: instalado `codex-cli 0.175.0` sin errores en Catalina. Probado: `codex login` (ChatGPT) y `codex exec` responden bien.

## Preguntas frecuentes

**¿Funciona Codex CLI de OpenAI en macOS Catalina?**
Sí, sin parches. npm install -g @openai/codex instaló codex-cli 0.175.0 en nuestro MacBook Pro de 2013 con 10.15.7, y codex login y codex exec respondieron bien.

**¿Qué necesito antes de instalar Codex en Catalina?**
Node.js y npm. Nosotros usamos Node 22 instalado con nvm. El binario nativo para Intel pide macOS 10.12, así que con Catalina basta.

**¿Cómo inicio sesión?**
Ejecuta tú codex login, con tu cuenta de ChatGPT o una clave de API, y compruébalo con codex login status. No pegues nunca claves en scripts.
