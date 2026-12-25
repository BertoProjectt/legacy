# Última versión de cada app para Windows 7, 8.1 y 10

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un PC.** La última versión de cada app para **Windows 7, 8.1 y 10**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué versión de **Chrome, Firefox, Spotify, VS Code, Discord, Zoom, Office, Python, Node.js y Claude** es la última para **Windows 7, Windows 8.1 y Windows 10**, según los requisitos oficiales de cada programa. No hemos ejecutado estas versiones en un PC con Windows: donde la fuente no es oficial, lo decimos.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ❔ sin probar en un PC real |
| Origen | Requisitos y notas de versión de cada fabricante, consultados el 21 de diciembre de 2026 |
| Seguridad | Una app sin parches es más arriesgada cuanto más internet toca: en Windows 7 y 8.1 navega con Firefox 115 ESR, que sí los recibe |
| Sistemas | Windows 7 SP1, Windows 8.1 y Windows 10 (22H2) |

</details>

## La tabla

| App | Windows 7 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **Firefox** | **115 ESR**, con parches hasta marzo de 2027 | **115 ESR**, con parches hasta marzo de 2027 | ✅ Actual |
| **Chrome** | 109 · [descarga oficial](navegadores/#descargar-chrome-109-desde-google) | 109 · [descarga oficial](navegadores/#descargar-chrome-109-desde-google) | ✅ Actual |
| **Edge** | 109 | 109 | ✅ Actual |
| **Opera** | 95 | 95 | ✅ Actual |
| **Claude (web)** | En Firefox 115 ESR | En Firefox 115 ESR | ✅ |
| **Claude Desktop** | ❌ Pide Windows 10 | ❌ Pide Windows 10 | ✅ Actual |
| **Claude Code** | ❌ | ❌ | ✅ Desde Windows 10 1809 |
| **Spotify** | 1.2.5.1006 (según usuarios) | Sin versión confirmada | ✅ Actual, solo en 64 bits |
| **Discord** | ❌ Sin soporte desde marzo de 2024: úsalo en el navegador | ❌ Igual | ✅ Actual |
| **Telegram Desktop** | ✅ Actual (7.5.3) | ✅ Actual (7.5.3) | ✅ Actual |
| **Zoom** | 5.17.11, que ya no llega a la versión mínima para entrar en reuniones | 5.17.11, igual | ✅ Actual |
| **Steam** | ❌ Desde el 1 de enero de 2024 | ❌ Desde el 1 de enero de 2024 | ✅ Actual |
| **LibreOffice** | 25.2.7 | 25.2.7 | ✅ Actual |
| **Microsoft 365** | Versión 2002, sin parches desde enero de 2023 | Sin soporte desde enero de 2023 | Consulta a Microsoft |
| **VS Code** | 1.70.3 | 1.79.2 | ✅ Actual (64 bits) |
| **Node.js** | 13.14.0 | 16.20.2 | 26 |
| **Python** | 3.8.10 | 3.12 | ✅ Actual |
| **Git** | 2.46.2 | 2.55.0(5) | ✅ Actual |

**En resumen:** en Windows 7 y 8.1 lo más importante es cambiar de navegador: **Firefox 115 ESR** es el que sigue recibiendo parches, y desde él funcionan muchas webs cuya app ya no se instala. En Windows 10 casi todo sigue al día.

## Elige por lo que quieres hacer

- [Navegadores en Windows 7, 8.1 y 10](navegadores/): cuál sigue teniendo parches y cuál no.
- [Claude y ChatGPT en Windows antiguo](claude/): web, app y Claude Code, con Opus 5.6 y Sonnet 5.6.
- [Programar en Windows antiguo](programar/): VS Code, Node.js, Python, Git y Electron.

¿Tienes un Mac? Mira [apps modernas en un Mac antiguo](../mac-antiguo/).

## Windows 10 en 2026

El soporte normal de Windows 10 terminó en octubre de 2025. Para particulares hay actualizaciones de seguridad ampliadas (**ESU**), y Microsoft alargó el programa hasta el **12 de octubre de 2027**. Hace falta Windows 10 **22H2** y apuntarse desde Windows Update. En el Espacio Económico Europeo basta con iniciar sesión con una cuenta de Microsoft; fuera, también vale hacer copia de la configuración o canjear 1.000 puntos de Rewards.

Google dice que el fin de Chrome en Windows 10 aún no tiene fecha. Node.js sí prepara el cambio: su próxima versión principal, la 27, está en pruebas y su documentación de desarrollo ya pide Windows 11.

## Por qué dejaron de funcionar tantas apps a la vez

Muchas apps de escritorio (VS Code, Discord, Spotify, Steam) llevan **Chromium** dentro. Chromium 109, de enero de 2023, fue el último para Windows 7, 8 y 8.1. Cuando cada app pasó a una versión posterior, dejó de abrirse en esos sistemas. Es lo mismo que pasa en Mac con [cada versión de Electron](../mac-antiguo/electron/).

## Antes de instalar una versión antigua

1. Descárgala de la **web oficial** del programa. Las páginas de «versiones antiguas» suelen añadir instaladores propios.
2. Comprueba si tu Windows es de **32 o 64 bits** (`Windows + Pausa`). VS Code dejó los 32 bits tras la 1.83.
3. En Propiedades → **Firmas digitales** del instalador debe salir el nombre del fabricante.
4. Desactiva la actualización automática si la app se actualiza a una versión que ya no abre.

## Preguntas frecuentes

**¿Qué navegador puedo usar en Windows 7 en 2026?**
Firefox 115 ESR. Mozilla mantiene sus parches de seguridad para Windows 7, 8 y 8.1 hasta marzo de 2027. Chrome y Edge se quedaron en la 109 y no reciben parches.

**¿Cuál es la última versión de Spotify para Windows 7?**
Los usuarios del foro de Spotify citan la 1.2.5.1006, pero Spotify no publica una lista oficial. Hoy pide Windows 10 de 64 bits o Windows 11.

**¿Funciona Discord en Windows 7?**
La app no tiene soporte desde el 15 de marzo de 2024. Discord dice que puedes seguir usándolo en el navegador si este cumple sus requisitos.

**¿Funciona Zoom en Windows 7 u 8.1?**
La última app fue la 5.17.11. Desde agosto de 2026 Zoom pide la 7.1.5 o posterior para entrar en reuniones, así que esa ya no sirve. La alternativa es entrar desde el navegador con el enlace de la invitación.

**¿Hasta cuándo tiene actualizaciones Windows 10?**
Con el programa ESU para particulares, hasta el 12 de octubre de 2027. Sin él, dejó de recibirlas en octubre de 2025.

**¿Habéis probado estas versiones?**
No. Las guías de Mac de esta web están probadas en un Mac real, pero esta sección sale de los requisitos oficiales. Si pruebas una en tu PC, cuéntanoslo en GitHub y lo apuntamos.

## Fuentes

- Firefox: [soporte de Mozilla para Windows 7, 8 y 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support)
- Chrome: [requisitos del sistema](https://support.google.com/chrome/a/answer/7100626?hl=en) · Edge: [ciclo de vida](https://learn.microsoft.com/lifecycle/products/microsoft-edge) · Opera: [Opera 95](https://blogs.opera.com/desktop/2023/02/opera-95-stable/)
- Spotify: [dispositivos compatibles](https://support.spotify.com/us/article/supported-devices-for-spotify/) y [hilo del foro sobre Windows 7](https://community.spotify.com/t5/Desktop-Windows/Is-this-the-end-of-support-for-Windows-7/td-p/5520429) (usuarios)
- Discord: [fin del soporte de Windows 7, 8 y 8.1](https://support.discord.com/hc/en-us/articles/20470973046295/) · Telegram: [sistemas compatibles](https://github.com/telegramdesktop/tdesktop#supported-systems)
- Zoom: [aviso de Kansas State University](https://www.k-state.edu/news/it/articles/2024/04/zoom-desktop-app-will-no-longer-support-windows-7-and-windows-8-8-1.html) y [versión mínima actual](../mac-antiguo/zoom/)
- Steam: [PC Gamer, con el aviso de Valve](https://pcgamer.com/pour-one-out-for-the-late-great-windows-7-steam-has-finally-stopped-supporting-windows-7-8-and-81)
- LibreOffice: [requisitos en el código de la 25.2](https://github.com/LibreOffice/core/blob/libreoffice-25-2/README.md) · Microsoft 365: [fin de soporte en Windows 7](https://learn.microsoft.com/deployoffice/endofsupport/windows-7-support)
- Windows 10 ESU: [BleepingComputer](https://bleepingcomputer.com/news/microsoft/microsoft-quietly-extends-free-windows-10-esu-support-to-october-2027) y [Help Net Security](https://www.helpnetsecurity.com/2026/06/26/microsoft-windows-10-free-security-updates-esu-program/)
- VS Code, Node.js, Python y Git: en [Programar en Windows antiguo](programar/)
