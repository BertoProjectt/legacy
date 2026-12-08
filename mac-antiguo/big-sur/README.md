# Apps para macOS 11 Big Sur: qué versión funciona en 2026

🇬🇧 [English version](README.en.md)

> **Estado: 📚 referencia.** La última versión de **Claude Code, Claude Desktop, Chrome, Firefox, VS Code y Spotify** que funciona en **macOS 11 Big Sur**, sin actualizar el sistema. Sale de las notas oficiales de cada fabricante ([fuentes](..#fuentes)); lo que no está probado en Big Sur se dice.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · probado solo en Catalina, no en Big Sur |
| Sistema | macOS 11 Big Sur |
| Revisado | Diciembre de 2026 |

## La tabla de Big Sur

| App | Última versión en macOS 11 Big Sur |
|---|---|
| **Claude Code** (oficial pide macOS 13) | ❔ Sin probar: 2.1.112 por npm y adaptar el script de Catalina ([ver](../claude-code)) |
| **Claude Desktop** (oficial pide macOS 13) | ❔ Sin probar: el port de Catalina (Electron 32) debería arrancar ([ver](../claude-desktop)) |
| **Google Chrome** | 138 ([ver](../navegadores)) |
| **Firefox** | Actual |
| **VS Code** | 1.106 ([ver](../vscode)) |
| **Spotify** | 1.2.x (1.2.38 en adelante pide 11; la 1.3 pide 13). Versión exacta sin comprobar |
| **Electron** (para apps propias) | 33 o más |
| **Node.js** (binarios oficiales) | 22 |

Big Sur es el primer macOS para Mac con chip Apple (M1). El script de Catalina es solo para Intel (`x86_64`): en un Mac M1 hay que adaptarlo al binario `darwin-arm64`, y el [prompt](../adaptar) se lo pide a Claude Code.

## Claude en Big Sur

- **En el navegador:** [claude.ai](https://claude.ai) funciona en el Firefox actual o en Chrome 138.
- **Claude Code y Claude Desktop:** los oficiales piden macOS 13. Lo probado es Catalina; para Big Sur, instala el primer Claude Code que arranque y pégale [el prompt que adapta las guías a tu sistema](../adaptar).

## Comprobar qué pide cualquier app

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

Si `LSMinimumSystemVersion` es mayor que 11, busca una versión anterior de la app (y bloquea sus actualizaciones). El método completo está en [la tabla de todas las versiones](..).

## Preguntas frecuentes

**¿Qué navegador uso en Big Sur?**
El Firefox actual, que sigue admitiendo Big Sur. Chrome se quedó en la 138.

**¿Cuál es la última VS Code para Big Sur?**
La 1.106.

**¿Funciona Claude Code en Big Sur?**
No lo hemos probado en Big Sur. El mismo método de Catalina debería servir: instala la 2.1.112 por npm y pídele a Claude Code que adapte el script a tu sistema con el prompt de esta web.

**¿Tengo que actualizar macOS?**
No. Esta web nunca lo recomienda: se adaptan las apps al sistema que tienes.

[← Todas las versiones de macOS](..)
