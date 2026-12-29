# Programar en Windows 7, 8.1 y 10: último VS Code, Node.js, Python y Git

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un PC.** El último VS Code, Node.js, Python y Git para **Windows 7 y 8.1**. En Windows 10 casi todo sigue al día.

## Último VS Code, Node.js, Python y Git para cada Windows

| Herramienta | Windows 7 SP1 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **VS Code** | **1.70.3** · se descarga la 1.70.2: [64 bits](https://update.code.visualstudio.com/1.70.2/win32-x64-user/stable) · [32 bits](https://update.code.visualstudio.com/1.70.2/win32-user/stable) | **1.79.2** · [64 bits](https://update.code.visualstudio.com/1.79.2/win32-x64-user/stable) · [32 bits](https://update.code.visualstudio.com/1.79.2/win32-user/stable) | ✅ Actual (64 bits); [1.83.1 en 32 bits](https://update.code.visualstudio.com/1.83.1/win32-user/stable) |
| **Node.js** | **13.14.0** · [64 bits](https://nodejs.org/dist/v13.14.0/node-v13.14.0-x64.msi) · [32 bits](https://nodejs.org/dist/v13.14.0/node-v13.14.0-x86.msi) | **16.20.2** · [64 bits](https://nodejs.org/dist/v16.20.2/node-v16.20.2-x64.msi) · [32 bits](https://nodejs.org/dist/v16.20.2/node-v16.20.2-x86.msi) | 26; la 27, en pruebas, pide Windows 11 |
| **Python** | **3.8.10** · [64 bits](https://www.python.org/ftp/python/3.8.10/python-3.8.10-amd64.exe) · [32 bits](https://www.python.org/ftp/python/3.8.10/python-3.8.10.exe) | **3.12.10** · [64 bits](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe) · [32 bits](https://www.python.org/ftp/python/3.12.10/python-3.12.10.exe) | ✅ Actual |
| **Git para Windows** | **2.46.2** · [64 bits](https://github.com/git-for-windows/git/releases/download/v2.46.2.windows.1/Git-2.46.2-64-bit.exe) · [32 bits](https://github.com/git-for-windows/git/releases/download/v2.46.2.windows.1/Git-2.46.2-32-bit.exe) | **2.55.0(5)** · [64 bits](https://github.com/git-for-windows/git/releases/download/v2.55.0.windows.5/Git-2.55.0.5-64-bit.exe) | ✅ Actual |
| **Electron** | **22** | **22** | ✅ Actual |
| **uv** | ❌ Pide Windows 10 | ❌ Pide Windows 10 | ✅ Actual |

Windows 8 (sin el 8.1) se queda en VS Code 1.79.2, Git 2.46.2, Python 3.8.10 y Node.js 13.14.0.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En **Windows 7**: VS Code 1.70.3, Node.js 13.14.0, Python 3.8.10 y Git 2.46.2. En **Windows 8.1**: VS Code 1.79.2, Node.js 16.20.2, Python 3.12.10 y Git 2.55.0(5). En **Windows 10** casi todo sigue al día.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ❔ sin probar en un PC real |
| Origen | Documentación y código oficial de cada proyecto, consultados el 21 y el 29 de diciembre de 2026 |
| Seguridad | Estas versiones no reciben parches: úsalas para programar, no como servidor abierto a internet |

</details>

## Descargas oficiales

Los enlaces de la tabla van a los servidores de cada proyecto. Para comprobar un archivo, abre el **Símbolo del sistema** y compara el resultado con esta lista (cambia el nombre por el tuyo):

```bat
certutil -hashfile "%USERPROFILE%\Downloads\VSCodeUserSetup-x64-1.70.2.exe" SHA256
```

| Archivo | SHA-256 oficial |
|---|---|
| VSCodeUserSetup-x64-1.70.2.exe | `b38443bf18424d77fc3ed2fa062eec3f219fbef652d89be6b157c6cb1ce0580b` |
| VSCodeUserSetup-ia32-1.70.2.exe | `ff8c5f38fa3f29bb97370a9d397b89ffe0c4b78ccb8720d8cf427a13f44edeca` |
| VSCodeUserSetup-x64-1.79.2.exe | `2074a5bbcd470c68f09fc6e08cf9f66ffca07cce8d02d2365b45c12f5dbe702a` |
| VSCodeUserSetup-ia32-1.79.2.exe | `3dc85b977c0f159ae77bf1095caec66662b4e7e9f597a6f8e2df0d3929ddbef6` |
| node-v13.14.0-x64.msi | `4413ade3aa25c2efec47e6b2819455a7bcda86c0b9a8d245748280549c05b103` |
| node-v13.14.0-x86.msi | `3ee8964e399e98ec4f6a430922c1713041251e4f7c8a24285d9cc2d36bab0b15` |
| node-v16.20.2-x64.msi | `8f78f8cea29743f9bfd4544b9c01106929e62e5211f019dd1f0a4b02916683d2` |
| node-v16.20.2-x86.msi | `5cdabf8c2d117da96f5238930df6e06d18d30f2b21c1dd91f84fb1098422b74a` |
| Git-2.55.0.5-64-bit.exe | `d065a4e23c3d9a6b5073d609b5be0830227ec3ca053c083ba385061ddfaf94c6` |

- **VS Code 1.70.3 no se descarga.** Microsoft la publicó solo para Windows 7, pero su servidor responde «Not Found» (29 de diciembre de 2026). La que sí da es la 1.70.2. Tras instalar, pon `"update.mode": "none"` en los ajustes.
- **Node.js en Windows 7:** si prefieres una rama LTS, la última es la [12.22.12](https://nodejs.org/dist/v12.22.12/).
- **Python:** la 3.8.10 y la 3.12.10 son las últimas de su rama con instalador. Las posteriores salieron solo como código fuente.
- **Git 2.55.0(5)** solo tiene instalador de 64 bits.

## Extensiones de VS Code

VS Code ofrece la última versión de cada extensión que acepte tu editor. Si una falla, abre su ficha, pulsa la flecha junto a «Desinstalar» y elige **Instalar otra versión**. Las extensiones con programas propios dentro pueden fallar aunque el editor las acepte. En Mac pasa lo mismo: lo contamos en [VS Code en un Mac antiguo](../../mac-antiguo/vscode/).

## Preguntas frecuentes

**¿Cuál es la última versión de VS Code para Windows 7?**
La 1.70.3, aunque Microsoft ya solo deja descargar la 1.70.2. Desde la 1.71 (agosto de 2022) ya no arranca en Windows 7. En Windows 8 y 8.1 la última es la 1.79.

**¿Cuál es el último Node.js para Windows 7?**
Node 13.14.0, según los requisitos de cada rama. Desde Node 14 hace falta Windows 8.1, y desde Node 18, Windows 10.

**¿Qué Python instalo en Windows 7?**
Python 3.8.10. Desde Python 3.9 hace falta Windows 8.1.

**¿Qué Python instalo en Windows 8.1?**
La documentación de Python recomienda la 3.12; la última con instalador es la 3.12.10. Python 3.14 pide Windows 10.

**¿Qué Git funciona en Windows 7 y 8.1?**
Git para Windows 2.46.2 en Windows 7 y 8. En Windows 8.1, hasta la rama 2.55: la 2.56 dejó ese sistema.

## Fuentes

- [VS Code: preguntas sobre Windows antiguo](https://code.visualstudio.com/docs/supporting/faq#_can-i-run-vs-code-on-older-windows-versions)
- Node.js: `BUILDING.md` de [v13.14.0](https://github.com/nodejs/node/blob/v13.14.0/BUILDING.md), [v16.20.2](https://github.com/nodejs/node/blob/v16.20.2/BUILDING.md), [v18.20.8](https://github.com/nodejs/node/blob/v18.20.8/BUILDING.md) y [main](https://github.com/nodejs/node/blob/main/BUILDING.md)
- [Python en Windows](https://docs.python.org/3/using/windows.html) · [Notas de Git para Windows](https://github.com/git-for-windows/build-extra/blob/main/ReleaseNotes.md)
- [Cambios de Electron 23](https://github.com/electron/electron/blob/main/docs/breaking-changes.md) · [Plataformas de uv](https://github.com/astral-sh/uv/blob/main/docs/reference/policies/platforms.md)

[← Última versión de cada app para Windows](../)
