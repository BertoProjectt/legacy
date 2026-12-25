# Programar en Windows 7, 8.1 y 10: último VS Code, Node.js, Python y Git

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un PC.** El último VS Code, Node.js, Python y Git para **Windows 7 y 8.1**. En Windows 10 casi todo sigue al día.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En **Windows 7**: VS Code 1.70.3, Node.js 13.14.0, Python 3.8.10 y Git 2.46.2. En **Windows 8.1**: VS Code 1.79.2, Node.js 16.20.2, Python 3.12 y Git 2.55.0(5). En **Windows 10** casi todo sigue al día.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ❔ sin probar en un PC real |
| Origen | Documentación y código oficial de cada proyecto, consultados el 21 de diciembre de 2026 |
| Seguridad | Estas versiones no reciben parches: úsalas para programar, no como servidor abierto a internet |

</details>

## La tabla

| Herramienta | Windows 7 SP1 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **VS Code** | **1.70.3** | **1.79.2** | ✅ Actual (64 bits); 1.83 en 32 bits |
| **Node.js** | **13.14.0** (o 12.22.12, rama LTS) | **16.20.2** | 26; la 27, en pruebas, pide Windows 11 |
| **Python** | **3.8.10** | **3.12** | ✅ Actual |
| **Git para Windows** | **2.46.2** | **2.55.0(5)** | ✅ Actual |
| **Electron** | **22** | **22** | ✅ Actual |
| **uv** | ❌ Pide Windows 10 | ❌ Pide Windows 10 | ✅ Actual |

Windows 8 (sin el 8.1) se queda en VS Code 1.79.2, Git 2.46.2, Python 3.8.10 y Node.js 13.14.0.

## Descargas oficiales

- **VS Code** guarda sus versiones antiguas. Cambia el número en esta dirección: `https://update.code.visualstudio.com/1.70.3/win32-x64-user/stable` (64 bits) o `https://update.code.visualstudio.com/1.70.3/win32-user/stable` (32 bits). Luego pon `"update.mode": "none"` en los ajustes.
- **Node.js**: [v13.14.0](https://nodejs.org/dist/v13.14.0/), [v12.22.12](https://nodejs.org/dist/v12.22.12/) y [v16.20.2](https://nodejs.org/dist/v16.20.2/). Baja el `.msi` `x64` o `x86`.
- **Python**: [3.8.10](https://www.python.org/downloads/release/python-3810/), la última 3.8 con instalador. Las 3.8 posteriores solo se publicaron como código fuente. Para Windows 8.1, busca en [python.org](https://www.python.org/downloads/windows/) la última 3.12 que tenga instalador.
- **Git**: [2.46.2](https://github.com/git-for-windows/git/releases/tag/v2.46.2.windows.1) y [2.55.0(5)](https://github.com/git-for-windows/git/releases/tag/v2.55.0.windows.5).

## Extensiones de VS Code

VS Code ofrece la última versión de cada extensión que acepte tu editor. Si una falla, abre su ficha, pulsa la flecha junto a «Desinstalar» y elige **Instalar otra versión**. Las extensiones con programas propios dentro pueden fallar aunque el editor las acepte. En Mac pasa lo mismo: lo contamos en [VS Code en un Mac antiguo](../../mac-antiguo/vscode/).

## Preguntas frecuentes

**¿Cuál es la última versión de VS Code para Windows 7?**
La 1.70.3. Desde la 1.71 (agosto de 2022) ya no arranca en Windows 7. En Windows 8 y 8.1 la última es la 1.79.

**¿Cuál es el último Node.js para Windows 7?**
Node 13.14.0, según los requisitos de cada rama. Desde Node 14 hace falta Windows 8.1, y desde Node 18, Windows 10.

**¿Qué Python instalo en Windows 7?**
Python 3.8.10. Desde Python 3.9 hace falta Windows 8.1.

**¿Qué Python instalo en Windows 8.1?**
La documentación de Python recomienda la 3.12. Python 3.14 pide Windows 10.

**¿Qué Git funciona en Windows 7 y 8.1?**
Git para Windows 2.46.2 en Windows 7 y 8. En Windows 8.1, hasta la rama 2.55: la 2.56 dejó ese sistema.

## Fuentes

- [VS Code: preguntas sobre Windows antiguo](https://code.visualstudio.com/docs/supporting/faq#_can-i-run-vs-code-on-older-windows-versions)
- Node.js: `BUILDING.md` de [v13.14.0](https://github.com/nodejs/node/blob/v13.14.0/BUILDING.md), [v16.20.2](https://github.com/nodejs/node/blob/v16.20.2/BUILDING.md), [v18.20.8](https://github.com/nodejs/node/blob/v18.20.8/BUILDING.md) y [main](https://github.com/nodejs/node/blob/main/BUILDING.md)
- [Python en Windows](https://docs.python.org/3/using/windows.html) · [Notas de Git para Windows](https://github.com/git-for-windows/build-extra/blob/main/ReleaseNotes.md)
- [Cambios de Electron 23](https://github.com/electron/electron/blob/main/docs/breaking-changes.md) · [Plataformas de uv](https://github.com/astral-sh/uv/blob/main/docs/reference/policies/platforms.md)

[← Última versión de cada app para Windows](../)
