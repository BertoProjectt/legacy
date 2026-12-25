# TeamViewer en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** El TeamViewer de hoy pide **macOS 14**. Aquí tienes el último para el tuyo, con el archivo oficial.

## Última versión de TeamViewer para cada macOS

| macOS | Última versión | Descarga oficial |
|---|---|---|
| macOS 10.13 High Sierra | **15.2** | Sin enlace comprobado |
| macOS 10.14 Mojave | **15.42** | [15.42.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.42.4/TeamViewer.pkg) |
| **macOS 10.15 Catalina** | **15.47** | [15.42.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.42.4/TeamViewer.pkg), la que servía Homebrew |
| macOS 11 Big Sur | **15.71.4** | [15.71.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.71.4/TeamViewer.pkg) |
| macOS 12 Monterey | **15.71.4** | [15.71.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.71.4/TeamViewer.pkg) |
| macOS 13 Ventura | **15.82.6** | [15.82.6 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.82.6/TeamViewer.pkg) |
| macOS 14 Sonoma o posterior | Actual (15.85.6) | [teamviewer.com](https://www.teamviewer.com/es/download/mac-os/) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** descarga el archivo de tu fila, desactiva las actualizaciones automáticas y usa la misma versión 15 en los dos ordenadores.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El TeamViewer de hoy (15.85) pide **macOS 14 Sonoma**. TeamViewer publica cuál es la última versión para cada sistema anterior: aquí están, de **High Sierra a Ventura**, con el archivo oficial.

| Ficha | |
|---|---|
| Estado | 📚 Versiones según TeamViewer y el historial de Homebrew; no las hemos instalado |
| Origen | Servidor oficial: `dl.teamviewer.com` |
| Sirve para | Mac Intel y Apple Silicon |
| Mínimo actual | macOS 14 Sonoma |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalarlo

1. Descarga el `.pkg` de tu fila y ábrelo.
2. Sigue el instalador. Te pedirá la contraseña del Mac.
3. En los ajustes de TeamViewer, pon las actualizaciones automáticas en **no instalar**. Si no, puede intentar pasar a una versión que tu sistema no abre.

## Permisos que pide macOS

Si vas a **controlar otro ordenador**, no hace falta nada más. Si quieres que **controlen tu Mac**, desde Mojave hay que dar permiso a mano en **Preferencias del Sistema → Seguridad y privacidad → Privacidad**:

- **Accesibilidad**, para que puedan mover el ratón y escribir.
- **Grabación de pantalla** (desde Catalina), para que vean algo más que el fondo de escritorio.

Marca TeamViewer en las dos listas y vuelve a abrir la app.

## ¿Se puede conectar una versión antigua con una nueva?

TeamViewer mantiene la conexión entre versiones 15, pero hay una regla: quien controla debe tener una versión igual o más nueva que el ordenador controlado. Si sale un aviso de versión, prueba en el otro sentido o instala la misma versión en los dos.

## Cuidado con quien te pide instalarlo

TeamViewer es un programa serio, pero también el favorito de las estafas por teléfono. Ni Microsoft, ni Apple, ni tu banco llaman para pedirte que lo instales. Da tu ID y tu contraseña solo a alguien que conozcas.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| 15.42.4 | `3357bc366cd0295dd100b790d6af6216d349d34451ea18ba08692a51eadd6cf7` |
| 15.71.4 | `194147bcb5a23452f974e73e0b9570b9395d9c46190f7dc8fcd867aaae9cef06` |
| 15.82.6 | `9acd5a6cefe859e81f85001b1b90279e02495f3829ced8df1a3b9d37f3d5bcf1` |

## Preguntas frecuentes

**¿Cuál es la última versión de TeamViewer para macOS Catalina?**
La 15.47, según TeamViewer. Homebrew servía la 15.42.4, que es la que enlazamos porque conocemos su SHA-256.

**¿Cuál es la última versión de TeamViewer para Monterey y Big Sur?**
La 15.71.4 en los dos.

**¿Funciona TeamViewer en High Sierra?**
La última para macOS 10.13 es la 15.2. Es muy antigua y puede no conectar con versiones nuevas.

**¿Qué macOS pide el TeamViewer actual?**
macOS 14 Sonoma. En Ventura, la última es la 15.82.6.

**¿Por qué solo se ve el fondo de escritorio de mi Mac?**
Falta el permiso de grabación de pantalla. Dáselo en Seguridad y privacidad, y vuelve a abrir TeamViewer.

## Fuentes

- TeamViewer, «Supported operating systems» (página de soporte): última versión para cada macOS, leída en diciembre de 2026
- [Historial de TeamViewer en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/t/teamviewer.rb): archivos y SHA-256

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
