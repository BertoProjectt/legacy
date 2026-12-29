# ChatGPT y Codex en un Mac Intel después del 15 de enero de 2027

[English version](README.en.md)

> **Estado: ✅ app de ChatGPT y Codex CLI probados en un Mac Intel.** OpenAI deja de dar soporte a los **Mac Intel** el **15 de enero de 2027**. Lo que ya tengas instalado no se apaga ese día.

## Qué pasa con cada uno

| | Desde el 15 de enero de 2027 en un Mac Intel | Qué hacer |
|---|---|---|
| **ChatGPT en la web** ([chatgpt.com](https://chatgpt.com)) | No le afecta | Nada. En un macOS antiguo, usa el [Firefox actual](../navegadores/) |
| **App de ChatGPT** (la actual, que incluye Codex) | Sigue abriendo, sin garantía de arreglos ni de compatibilidad | [Guardar el instalador de Intel](#guarda-ya-la-versión-de-intel) |
| **ChatGPT Classic** (la app anterior) | OpenAI la retira el **30 de enero de 2027**, en cualquier Mac y en Windows | Pasar antes a la app actual o a la web |
| **Codex CLI** (terminal, también `codex exec`) | Sigue funcionando, sin garantía en las versiones nuevas | [Fijar una versión que funcione](#codex-cli-fija-la-versión) |
| **Extensión de Codex** (VS Code y otros editores) | Igual: sin soporte oficial | Quitarle las actualizaciones automáticas |

**En resumen:** si hoy ChatGPT o Codex funciona en tu Mac Intel, no lo desinstales. OpenAI puede seguir publicando versiones para Intel después de esa fecha, pero no promete que funcionen.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

OpenAI deja de dar soporte oficial a los **Mac con Intel** el **15 de enero de 2027**: a la app de ChatGPT, a Codex CLI y a la extensión de Codex para editores de código. **Ese día no se apagan**: OpenAI dice que no tiene previsto desactivar lo que ya tengas instalado. Aquí está qué cambia, qué sigue funcionando y qué conviene guardar ya.

| Ficha | |
|---|---|
| Estado | 📚 Fechas según el Centro de ayuda de OpenAI · ✅ app y Codex CLI probados en Catalina |
| Afecta a | Todos los Mac con procesador Intel, tengan el macOS que tengan |
| No afecta a | Los Mac con M1 o posterior, ni a ChatGPT en la web |
| Probado en | MacBook Pro 2013 (Intel) · macOS 10.15.7 · ChatGPT 26.1215 y Codex CLI 0.175.0 · diciembre de 2026 |
| Revisado | 25 de diciembre de 2026 |

</details>

## ¿Mi Mac es Intel?

Menú Apple → **Acerca de este Mac**. Si pone **Procesador: Intel**, te afecta. Si pone **Chip: Apple M1** o posterior, no. En la Terminal:

```bash
uname -m
```

`x86_64` es Intel y `arm64` es un chip de Apple. Si tu Mac es M1 o posterior y tienes la versión de Intel por error, instala la de chip de Apple: no hace falta otro Mac.

## Qué funciona en cada Mac Intel

| macOS | App de ChatGPT | Codex CLI | ChatGPT en la web |
|---|---|---|---|
| macOS 14 Sonoma o posterior | Oficial | Oficial | Cualquier navegador actual |
| macOS 13 Ventura | ❔ OpenAI pide macOS 14, aunque Homebrew pone 13 como mínimo | ❔ Debería funcionar: el binario pide 10.12 | Chrome o Firefox actuales |
| macOS 11 Big Sur / 12 Monterey | ❌ La oficial no abre | ❔ La actual debería funcionar | Firefox actual |
| **macOS 10.15 Catalina** | ✅ [Adaptada en tu Mac](../../macos-catalina/chatgpt-actual/), sin uso del ordenador | ✅ [Tal cual, con npm](../../macos-catalina/codex/) | ✅ Firefox actual |
| macOS 10.13 High Sierra / 10.14 Mojave | ❌ | ❔ 0.152.1 en Mojave y 0.94.0 en High Sierra ([cómo](../codex/)), sin probar | ❔ Firefox 115 ESR, sin probar |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

## Guarda ya la versión de Intel

OpenAI no ha dicho hasta cuándo dejará en línea las descargas para Intel. Mientras estén, guarda una copia del archivo oficial. Este es el que tenía Homebrew el 25 de diciembre de 2026:

| | |
|---|---|
| Versión | ChatGPT 26.1218.51550, Intel |
| Archivo oficial | [`ChatGPT-darwin-x64-26.1218.51550.zip`](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-x64-26.1218.51550.zip) |
| SHA-256 | `e6bdc0a5b4266bd04a023f5f6930dd4fee97dacd7087c6bb6917f8597efdfad1` |

Para comprobar que la descarga está entera, esto tiene que dar el mismo SHA-256:

```bash
shasum -a 256 ~/Downloads/ChatGPT-darwin-x64-26.1218.51550.zip
```

**En Catalina**, ese zip sirve además de respaldo para [nuestra guía](../../macos-catalina/chatgpt-actual/): si un día el script no encuentra la versión de Intel, dale el archivo que guardaste. Desde la carpeta de la guía:

```bash
bash build.sh ~/Downloads/ChatGPT-darwin-x64-26.1218.51550.zip
```

La guía la probamos con la 26.1215; la 26.1218 es unos días más nueva y está sin probar.

## Codex CLI: fija la versión

npm conserva todas las versiones publicadas, así que siempre puedes volver a una que funcione. La última a 25 de diciembre de 2026 es la 0.180.0. Hemos abierto su paquete para Intel: sigue trayendo el binario de Intel y pide macOS 10.12, como antes.

```bash
npm install -g @openai/codex@0.180.0
codex --version
```

Después del 15 de enero, antes de pasar a una más nueva, mira si todavía trae la parte de Intel:

```bash
npm view @openai/codex@latest optionalDependencies
```

Si en esa lista ya no está `@openai/codex-darwin-x64`, quédate con la versión que tienes. Una versión antigua se puede seguir instalando, pero nadie puede prometer que funcione con todos los modelos futuros.

Si usas `codex exec` en tareas programadas en un Mac Intel, OpenAI recomienda pasarlas a un Mac con chip de Apple o a Linux.

## ¿Tengo que comprar otro Mac?

Por esto, no. ChatGPT en la web no cambia, y la app y el Codex que ya tienes no se desactivan. Lo que pierdes con el tiempo son los arreglos oficiales. Si quieres una app de IA en un Mac Intel antiguo, [Claude Desktop](../claude-desktop/) y [Claude Code](../claude-code/) también funcionan en Catalina con las guías de esta web.

**¿Tienes un PC con Windows antiguo?** Mira [ChatGPT y Claude en Windows 7, 8.1 y 10](../../windows-antiguo/claude/README.md).

## Preguntas frecuentes

**¿ChatGPT dejará de funcionar en los Mac Intel el 15 de enero de 2027?**
No. Ese día termina el soporte oficial, pero OpenAI dice que no tiene previsto desactivar las instalaciones que ya existen. A ChatGPT en la web no le afecta.

**¿Cuál es la última versión de ChatGPT para Mac Intel?**
Todavía no hay una definitiva. A 25 de diciembre de 2026 la última para Intel es la 26.1218.51550, y OpenAI dice que puede publicar más después del 15 de enero, sin garantía.

**¿Qué pasa con ChatGPT Classic?**
Es otra fecha: OpenAI retira la app anterior de ChatGPT para macOS y Windows el 30 de enero de 2027. Pasa a la app actual o usa chatgpt.com.

**¿Codex CLI sigue funcionando en un Mac Intel?**
Sí. La versión 0.180.0 todavía trae el binario de Intel y pide macOS 10.12. Desde el 15 de enero de 2027 OpenAI ya no garantiza las versiones nuevas en Intel, así que fija una que funcione con npm install -g @openai/codex@0.180.0.

**¿Puedo usar la app de ChatGPT en un Mac Intel con macOS Catalina?**
Sí, adaptada en tu propio Mac con nuestra [guía de Catalina](../../macos-catalina/chatgpt-actual/), probada en un MacBook Pro de 2013. Pierde el uso del ordenador.

**¿Afecta a los Mac con M1, M2 o posterior?**
No. Si uno de ellos tiene instalada la versión de Intel, basta con instalar la de chip de Apple.

## Fuentes

- [OpenAI: fin del soporte de ChatGPT y Codex en Mac Intel](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex)
- [OpenAI: pasar a la nueva app de ChatGPT](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app) (ChatGPT Classic, 30 de enero de 2027)
- [OpenAI: descargar la app de ChatGPT para macOS](https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app) (macOS 14)
- [ChatGPT en Homebrew](https://github.com/Homebrew/homebrew-cask/blob/HEAD/Casks/c/chatgpt.rb): versión, dirección oficial y SHA-256 del zip de Intel
- Comprobado aquí: macOS mínimo de los binarios de `@openai/codex@0.180.0-darwin-x64` (10.12; 14.0 solo para la voz)

Relacionado: [ChatGPT, Gemini y Claude en un Mac antiguo](../ia/) · [Codex CLI en cada macOS](../codex/).

[← Apps modernas en un Mac antiguo](../README.md)
