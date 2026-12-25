# Cursor y Zed en un Mac antiguo: qué versión funciona en cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Cursor pide **macOS 12**. Zed funciona **desde Catalina**.

## Última versión para cada macOS

| macOS | Cursor | Zed | VS Code |
|---|---|---|---|
| macOS 10.13 High Sierra | ❌ No | ❌ No | **1.85** |
| macOS 10.14 Mojave | ❌ No | ❌ No | **1.85** |
| **macOS 10.15 Catalina** | ❌ Pide macOS 11 | **[1.26.2](https://github.com/zed-industries/zed/releases/download/v1.26.2/Zed-x86_64.dmg)** (10.15.7) | [Actual adaptado](../../macos-catalina/vscode-actual/) ✅ |
| macOS 11 Big Sur | ⚠️ Abre hasta la 2.4, sin soporte | **[1.26.2](https://github.com/zed-industries/zed/releases/download/v1.26.2/Zed-x86_64.dmg)** ([M1](https://github.com/zed-industries/zed/releases/download/v1.26.2/Zed-aarch64.dmg)) | **1.106** |
| macOS 12 Monterey | Actual | Actual | 1.151, sin soporte |
| macOS 13 Ventura | Actual | Actual | 1.151, sin soporte |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina y Big Sur no pierdas tiempo con Cursor. Usa Zed 1.26.2, o VS Code con Claude Code en la terminal.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Cursor pide **macOS 12 Monterey** y sus versiones antiguas dejan de conectar con la IA. Zed 1.26.2, en cambio, admite **desde macOS 10.15.7**, y en Catalina también tienes VS Code actual y Claude Code.

| Ficha | |
|---|---|
| Estado | 📚 Mínimo de Zed leído en sus archivos · Cursor, según su documentación y su equipo en el foro |
| Origen | Zed en GitHub, su descarga oficial |
| Licencia | Zed es libre y gratis · Cursor tiene plan gratis y de pago |
| Revisado | 25 de diciembre de 2026 |

</details>

## Por qué Cursor antiguo no es la solución

Cursor está hecho sobre VS Code, y al subir de base dejó atrás los macOS antiguos. Descargar una versión vieja no basta: el equipo de Cursor explica en su foro que el servidor exige una versión mínima de la app para usar el agente. Hay quien ha tenido suerte con la 2.3.41 en Big Sur, pero puede dejar de funcionar cualquier día.

## Instalar Zed

1. Descarga el `.dmg` de tu fila y arrastra **Zed** a **Aplicaciones**.
2. Ábrelo y, en los ajustes (`cmd + ,`), pon `"auto_update": false`. La 1.27 ya pide macOS 12.
3. Para usar su asistente, añade tu clave de Anthropic, OpenAI u otro proveedor en el panel de IA.

Zed dibuja la ventana con la tarjeta gráfica (Metal). En un Mac de 2012 o posterior debería abrir. En uno anterior, no.

## Programar con IA en Catalina

- [Claude Code](../../macos-catalina/claude-code/) funciona en la terminal de Catalina, probado con los modelos actuales. ✅
- [VS Code actual adaptado](../../macos-catalina/vscode-actual/) abre en Catalina, probado. ✅
- [Codex CLI](../../macos-catalina/codex/) también funciona en la terminal. ✅

Con un editor y uno de los dos en la terminal tienes casi lo mismo que ofrece Cursor.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| Zed 1.26.2 (Intel) | `3a34904105cae732a7fa9a1c708b7994ad09f11b679ce20c585eca4a61cd5f53` |
| Zed 1.26.2 (M1) | `4632b670da78371fef5a0e417918d7b42bfc333e291ae86ab6b758d635c6be81` |

## Preguntas frecuentes

**¿Funciona Cursor en macOS Catalina?**
No. Pide macOS 11 o posterior para abrir, y macOS 12 para tener soporte. En Catalina usa Zed 1.26.2, o VS Code con Claude Code.

**¿Cuál es la última versión de Cursor para macOS Big Sur?**
La 2.4 fue la última serie que abría en Big Sur, pero el equipo de Cursor dice que ya no le da soporte y que el agente puede no conectar.

**¿Cuál es la última versión de Zed para Catalina y Big Sur?**
La 1.26.2, que admite desde macOS 10.15.7. La 1.27 pide macOS 12 Monterey.

**¿Qué uso en lugar de Cursor en un Mac antiguo?**
Claude Code o Codex en la terminal, junto a VS Code o Zed. Los dos primeros están probados en Catalina.

## Fuentes

- [Requisitos de Cursor](https://cursor.com/docs/get-started/quickstart)
- [Respuesta del equipo de Cursor sobre Big Sur](https://forum.cursor.com/t/cant-connect-to-agent-on-mac-os-11-7-9-after-trying-to-update/155528)
- [Requisitos de Zed](https://github.com/zed-industries/zed/blob/main/docs/src/installation.md) y [versiones de Zed](https://github.com/zed-industries/zed/releases)
- [Historial de Cursor en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/c/cursor.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
