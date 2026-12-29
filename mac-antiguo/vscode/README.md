# Última versión de VS Code para cada macOS antiguo (con Claude Code)

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** El último VS Code para tu macOS, cómo descargarlo de Microsoft y **qué extensión de Claude Code usar**.

> **¿Quieres el VS Code actual en Catalina?** Con dylibs puente se puede usar el 1.151 con la extensión Claude Code 2.x: [VS Code actual en Catalina](../../macos-catalina/vscode-actual/), probado.

## Última versión de VS Code para cada macOS

| macOS | Última VS Code | Fuente |
|---|---|---|
| **10.11 El Capitan / 10.12 Sierra** | **1.77.3** · [Intel](https://update.code.visualstudio.com/1.77.3/darwin/stable) (marzo de 2023) | La última con Electron 19 ([ver](../sierra/)) |
| **10.13 High Sierra / 10.14 Mojave** | **1.85.2** · [Intel](https://update.code.visualstudio.com/1.85.2/darwin/stable) (noviembre de 2023) | [Notas de la 1.85](https://code.visualstudio.com/updates/v1_85) |
| **10.15 Catalina** | **1.97.2** · [Intel](https://update.code.visualstudio.com/1.97.2/darwin/stable), o **1.94.2** universal | ✅ Probado: [guía de Catalina](../../macos-catalina/vscode/) |
| **11 Big Sur** | **1.106.3** · [Intel](https://update.code.visualstudio.com/1.106.3/darwin/stable) · [M1](https://update.code.visualstudio.com/1.106.3/darwin-arm64/stable) | [FAQ de VS Code](https://code.visualstudio.com/docs/supporting/faq) |
| **12 Monterey** | **1.151.1** · [Intel](https://update.code.visualstudio.com/1.151.1/darwin/stable) · [M1](https://update.code.visualstudio.com/1.151.1/darwin-arm64/stable) (diciembre de 2026) aún se instala, sin soporte de Microsoft | La app declara macOS 12.0 como mínimo, pero [Microsoft](https://code.visualstudio.com/updates/v1_151) ya no da soporte a macOS 13 y 14, ni a los anteriores |
| **13 Ventura / 14 Sonoma** | **1.150** es la última con soporte | [FAQ de VS Code](https://code.visualstudio.com/docs/supporting/faq) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

Si instalas una más nueva, al abrirla sale:

```
Tienes instalada la versión 10.15.7 de macOS. Esta aplicación requiere macOS 12.0 o posterior.
```

o, desde la terminal, `dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework/...`.

Cada VS Code lleva un Electron, y cada Electron deja de funcionar en algún macOS: la tabla completa está en [Electron para cada macOS](../electron/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La última **Visual Studio Code** que abre en **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, cómo descargarla de Microsoft, cómo bloquear las actualizaciones y qué extensión de **Claude Code** usar.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía](../../macos-catalina/vscode/)) |
| Origen | Versiones antiguas oficiales de Microsoft (`update.code.visualstudio.com`), firmadas |
| Seguridad | Una VS Code antigua no recibe parches de seguridad: cuidado con extensiones y proyectos que no sean de confianza |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · VS Code 1.94.2 y 1.97.2 · diciembre de 2026 |

</details>

## Descargar una versión concreta (oficial)

Microsoft mantiene todas las versiones en `update.code.visualstudio.com/<versión>/<plataforma>/stable`. `darwin` es Intel, `darwin-universal` es universal:

```bash
VERSION=1.94.2
cd "$(mktemp -d)"
curl -fL -o vscode.zip "https://update.code.visualstudio.com/$VERSION/darwin-universal/stable"
unzip -q vscode.zip
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' "Visual Studio Code.app/Contents/Info.plist"
codesign -dvv "Visual Studio Code.app" 2>&1 | grep -E 'Authority=Developer ID|TeamIdentifier'
```

Comprueba que `LSMinimumSystemVersion` no supera tu macOS y que la firma es de Microsoft antes de moverla a Aplicaciones. Para saber el número exacto del último parche de una versión (por ejemplo, la última 1.85.x o 1.106.x), mira sus [notas de versión](https://code.visualstudio.com/updates).

> En Catalina, la 1.97.2 **universal** pidió macOS 12.0; la **Intel** (`darwin`) sí abrió. Si dudas, usa la 1.94.2.

**Con el navegador:** los enlaces de la tabla de arriba descargan el `.zip` desde Microsoft. Ábrelo y mueve **Visual Studio Code** a **Aplicaciones**. Para comprobar un archivo, usa `shasum -a 256` y compara con estos códigos, que vienen del historial de Homebrew:

| Versión | SHA-256 |
|---|---|
| 1.77.3 (Intel) | `7c866c3dc24f3e1a7b511249f43d60e331ab290f632677bca993dab80b604388` |
| 1.85.2 (Intel) | `330cdfd8ff41a703c0ad09d7c523cfdeeddaf56b1220ebe61d7d22ff4e40e1b3` |
| 1.97.2 (Intel) | `cfe48cf7bce34830cb7a20ee7b5e8fbe575fe95a47ef49f62dce8ccf3087dd89` |
| 1.106.3 (Intel) | `c41872149a205f3a3be3e5d3a8f04920407a0762531e607f78dc93f4d4813cda` |
| 1.151.1 (Intel) | `fefeda8bc56185c816290a444ec71713c9e3f4d1c32c609ba05a5dd73f57d1af` |

## Bloquear las actualizaciones

Si no, VS Code se actualiza sola a una versión que no abre. En `~/Library/Application Support/Code/User/settings.json`:

```json
{
  "update.mode": "none",
  "extensions.autoUpdate": false,
  "extensions.autoCheckUpdates": false
}
```

## Claude Code en VS Code antiguo

La extensión `anthropic.claude-code` 2.x trae el binario nativo de Claude Code compilado para macOS 13, así que en cualquier macOS anterior el panel muere con `Claude Code process terminated by signal SIGABRT`. En Catalina funciona la **1.0.31**, la última sin binario nativo, que usa el `claude` de tu terminal. Hay que impedir además que la CLI reinstale la 2.x por su cuenta. Todos los pasos: [VS Code en Catalina](../../macos-catalina/vscode/) y [Claude Code en un Mac antiguo](../claude-code/).

**¿Tienes un PC con Windows antiguo?** Mira el [último VS Code, Node.js y Python para Windows 7 y 8.1](../../windows-antiguo/programar/README.md).

## Preguntas frecuentes

**¿Cuál es la última VS Code para macOS Catalina?**
La 1.97.2 Intel (`darwin`) o la 1.94.2 universal. Ambas declaran `LSMinimumSystemVersion` 10.15. Si quieres la actual, la 1.151 se puede adaptar en Catalina con dylibs puente: [VS Code actual en Catalina](../../macos-catalina/vscode-actual/), probada con la extensión Claude Code 2.x.

**¿Cuál es la última VS Code para Mojave o High Sierra?**
La 1.85. Desde la 1.86 pide macOS 10.15.

**¿Cuál es la última VS Code para Big Sur?**
La 1.106. Desde la 1.107 ya no se actualiza en Big Sur.

**¿Funciona la extensión de Claude Code en una VS Code antigua?**
En Catalina, la 1.0.31 sí. Ver [la guía](../../macos-catalina/vscode/).

**¿Y Cursor o Zed en un Mac antiguo?**
Cursor pide macOS 12. Zed 1.26.2 admite desde macOS 10.15.7. Todo está en [Cursor y Zed en Mac antiguo](../cursor-zed/).

[← Todas las apps por versión de macOS](../)
