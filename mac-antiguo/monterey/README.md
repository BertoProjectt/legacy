# Apps para macOS 12 Monterey: qué versión funciona en 2026

🇬🇧 [English version](README.en.md)

> **Estado: 📚 referencia.** La última versión de **Claude Code, Claude Desktop, Chrome, Firefox, VS Code y Spotify** que funciona en **macOS 12 Monterey**, sin actualizar el sistema. Sale de las notas oficiales de cada fabricante ([fuentes](..#fuentes)); lo que no está probado en Monterey se dice.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · probado solo en Catalina, no en Monterey |
| Sistema | macOS 12 Monterey |
| Revisado | Diciembre de 2026 |

## La tabla de Monterey

| App | Última versión en macOS 12 Monterey |
|---|---|
| **Claude Code** (oficial pide macOS 13) | ❔ Sin probar: 2.1.112 por npm y adaptar el script de Catalina ([ver](../claude-code)) |
| **Claude Desktop** (oficial pide macOS 13) | ❔ Sin probar: el port de Catalina (Electron 32) debería arrancar ([ver](../claude-desktop)) |
| **Google Chrome** | 150 ([ver](../navegadores)) |
| **Firefox** | Actual |
| **VS Code** | Actual (pide macOS 12.0) ([ver](../vscode)) |
| **Spotify** | 1.2.x (1.2.38 en adelante pide 11; la 1.3 pide 13). Versión exacta sin comprobar |
| **Electron** (para apps propias) | 33 o más |
| **Node.js** (binarios oficiales) | 22 |

Monterey está muy cerca de lo que pide Claude Desktop: su motor, Electron 45, ya admite macOS 12. Lo que la ata a macOS 13 es el complemento nativo en Swift (`@ant/claude-swift`), el mismo que el port de Catalina sustituye por JavaScript. Chrome dejó Monterey con la 151 (julio de 2026), así que a partir de ahora irán cayendo más apps.

## Claude en Monterey

- **En el navegador:** [claude.ai](https://claude.ai) funciona en el Firefox actual o en Chrome 150.
- **Claude Code y Claude Desktop:** los oficiales piden macOS 13. Lo probado es Catalina; para Monterey, instala el primer Claude Code que arranque y pégale [el prompt que adapta las guías a tu sistema](../adaptar).

## Comprobar qué pide cualquier app

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

Si `LSMinimumSystemVersion` es mayor que 12, busca una versión anterior de la app (y bloquea sus actualizaciones). El método completo está en [la tabla de todas las versiones](..).

## Preguntas frecuentes

**¿Qué navegador uso en Monterey?**
El Firefox actual, que sigue admitiendo Monterey. Chrome se quedó en la 150.

**¿Cuál es la última VS Code para Monterey?**
La actual (diciembre de 2026) todavía admite macOS 12.

**¿Funciona Claude Code en Monterey?**
No lo hemos probado en Monterey. El mismo método de Catalina debería servir: instala la 2.1.112 por npm y pídele a Claude Code que adapte el script a tu sistema con el prompt de esta web.

**¿Tengo que actualizar macOS?**
No. Esta web nunca lo recomienda: se adaptan las apps al sistema que tienes.

[← Todas las versiones de macOS](..)
