# Apps para macOS 10.14 Mojave: qué versión funciona en 2026

🇬🇧 [English version](README.en.md)

> **Estado: 📚 referencia.** La última versión de **Claude Code, Claude Desktop, Chrome, Firefox, VS Code y Spotify** que funciona en **macOS 10.14 Mojave**, sin actualizar el sistema. Sale de las notas oficiales de cada fabricante ([fuentes](..#fuentes)); lo que no está probado en Mojave se dice.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · probado solo en Catalina, no en Mojave |
| Sistema | macOS 10.14 Mojave |
| Revisado | Diciembre de 2026 |

## La tabla de Mojave

| App | Última versión en macOS 10.14 Mojave |
|---|---|
| **Claude Code** (oficial pide macOS 13) | ❔ Sin probar y difícil: la 2.1.112 pide Node 18, cuyos binarios oficiales piden 10.15 ([ver](../claude-code)) |
| **Claude Desktop** (oficial pide macOS 13) | ❌ No hay port: Electron 32 pide 10.15. Usa claude.ai en Firefox 115 ESR ([ver](../claude-desktop)) |
| **Google Chrome** | 116.0.5845.187 ([ver](../navegadores)) |
| **Firefox** | 115 ESR (parches hasta marzo de 2027) |
| **VS Code** | 1.85 ([ver](../vscode)) |
| **Spotify** | Sin datos (la 1.2.37.701 pide 10.15) |
| **Electron** (para apps propias) | 26 |
| **Node.js** (binarios oficiales) | 16 |

Mojave es el último macOS que abre apps de 32 bits; Catalina ya no. Si dependes de una app antigua de 32 bits, es una buena razón para quedarte en Mojave.

## Claude en Mojave

- **En el navegador:** [claude.ai](https://claude.ai) funciona en Firefox 115 ESR.
- **Claude Code y Claude Desktop:** los oficiales piden macOS 13. Lo probado es Catalina; para Mojave, instala el primer Claude Code que arranque y pégale [el prompt que adapta las guías a tu sistema](../adaptar).

## Comprobar qué pide cualquier app

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

Si `LSMinimumSystemVersion` es mayor que 10.14, busca una versión anterior de la app (y bloquea sus actualizaciones). El método completo está en [la tabla de todas las versiones](..).

## Preguntas frecuentes

**¿Qué navegador uso en Mojave?**
Firefox 115 ESR, que tiene parches de seguridad hasta marzo de 2027. Chrome se quedó en la 116.0.5845.187.

**¿Cuál es la última VS Code para Mojave?**
La 1.85.

**¿Funciona Claude Code en Mojave?**
No lo hemos probado. El problema empieza en Node.js: la 2.1.112 necesita Node 18 y sus binarios oficiales piden 10.15.

**¿Tengo que actualizar macOS?**
No. Esta web nunca lo recomienda: se adaptan las apps al sistema que tienes.

[← Todas las versiones de macOS](..)
