# Claude Desktop en un Mac antiguo (Big Sur, Monterey, Catalina, Mojave)

[English version](README.en.md)

> **Estado: ✅ en Catalina · ❔ sin probar en Big Sur y Monterey · ❌ en Mojave y High Sierra.** La app oficial pide **macOS 13**. En Catalina funciona con [nuestra guía](../../macos-catalina/claude-desktop/).

> **¿Prefieres su Electron original?** El port lleva la 19.56. También funciona la 19.39 con su Electron 45, que sí recibe parches de seguridad, pero sin uso del ordenador: [Claude Desktop con su Electron original](../../macos-catalina/claude-desktop-actual/), probado.

## Qué esperar según tu macOS

| macOS | Qué hacer | Estado |
|---|---|---|
| **13 Ventura o superior** | La app oficial | Oficial |
| **12 Monterey** | El port de Catalina ([`setup.sh`](../../macos-catalina/claude-desktop/setup.sh)) debería funcionar: Electron 32 arranca en macOS 10.15 o superior | ❔ Sin probar |
| **11 Big Sur** | Igual que Monterey | ❔ Sin probar |
| **10.15 Catalina** | La [guía de Catalina](../../macos-catalina/claude-desktop/) | ✅ Probado |
| **10.14 Mojave / 10.13 High Sierra** | Electron 32 no arranca (Electron 27 en adelante pide 10.15). Habría que portarla a Electron 26 (Chrome 116, Node 18), con un salto de código mucho mayor. Usa [claude.ai](https://claude.ai) en Firefox 115 ESR | ❌ No hay port |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app oficial de Claude para Mac pide **macOS 13 (Ventura) o superior**. En **macOS 10.15 Catalina** la tenemos funcionando, con navegador interno, pestaña Code, notificaciones y uso del ordenador, reconstruida sobre Electron 32 en tu propio Mac ([guía completa](../../macos-catalina/claude-desktop/)). Aquí está qué esperar en cada versión de macOS.

| Ficha | |
|---|---|
| Estado | ✅ Catalina (probado) · ❔ Big Sur y Monterey (sin probar) · ❌ Mojave y High Sierra |
| Requisito oficial | macOS 13 (Ventura) o superior ([Claude Help Center](https://support.claude.com/en/articles/10065433-install-claude-desktop)) |
| Dificultad | Reconstrucción · Electron 32 + polyfills, todo automático con `setup.sh` |
| Origen | App oficial que descarga el script; se reconstruye en tu Mac. No se redistribuye. |
| Seguridad | Electron 32 ya no recibe parches de seguridad. Firma local. Úsala con cuentas y sitios de confianza. |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Claude Desktop 19.56994.1 · diciembre de 2026 |

</details>

### Instalar el port (Catalina probado; Big Sur y Monterey sin probar)

Necesitas las Command Line Tools de Xcode (`xcode-select --install`), Node.js 18 o superior y unos 3 GB libres.

```bash
git clone https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/claude-desktop
./setup.sh
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less setup.sh build.sh update.sh` (sales con `q`).

`setup.sh` descarga Electron 32.3.3 de GitHub y la última Claude Desktop **oficial**, la reconstruye y la deja en `/Applications/Claude.app` con las actualizaciones automáticas desactivadas. Para actualizarla más adelante, `./update.sh`. Todo el detalle, el primer arranque (llavero, permisos de accesibilidad y grabación de pantalla) y los problemas conocidos están en la [guía de Catalina](../../macos-catalina/claude-desktop/) y en [bugs](../../bugs/).

En Big Sur y Monterey **no lo hemos probado**. Lo mejor es que Claude Code lo adapte a tu sistema con [este prompt](../adaptar/) (cambia `<app>` por `claude-desktop`). Si lo pruebas, abre un [issue](https://github.com/BertoProjectt/legacy/issues) con `sw_vers` y lo que pase, funcione o no.

### Mojave y High Sierra

No hay port. Electron 32 necesita macOS 10.15, y el último Electron para 10.13/10.14 es el 26: la app actual usa APIs de JavaScript, Node y Electron demasiado nuevas para ese salto. Lo práctico es **[claude.ai](https://claude.ai) en Firefox 115 ESR**, que tiene parches de seguridad hasta marzo de 2027 (ver [navegadores](../navegadores/)).

## Por qué no abre la app oficial

La app oficial está hecha con **Electron 45**, que pide macOS 13, y un complemento nativo en Swift (`@ant/claude-swift`) compilado para macOS 13. Por eso, en un macOS anterior a Ventura, macOS avisa de que la app necesita una versión más nueva del sistema o la app se cierra nada más abrirla.

El port cambia solo el motor: el **mismo código de la app** sobre **Electron 32.3.3**, transpilado para su Chrome 128 / Node 20, con polyfills para las APIs que faltan y un sustituto en JavaScript para el complemento Swift.

El último Electron que arranca en cada sistema está en [Electron para cada macOS](../electron/).

## Qué funciona en el port (Catalina)

- Chat y proyectos, con tu cuenta normal.
- **Pestaña Code** con el Claude Code nativo actual (reenlazado a dylibs puente).
- **Navegador interno** (navegar, leer la página, clics, formularios, capturas).
- **Notificaciones** y **uso del ordenador**.
- **Menú de la barra** con el límite de 5 horas y el semanal.

## Preguntas frecuentes

**¿Qué macOS necesita Claude Desktop?**
Oficialmente macOS 13 (Ventura) o superior. En Catalina funciona reconstruida sobre Electron 32.

**¿Puedo usar Claude en un Mac antiguo sin la app?**
Sí: [claude.ai](https://claude.ai) en el navegador. En Big Sur, Chrome 138; en Monterey, Chrome 150; en cualquier macOS desde 10.15, el Firefox actual; en Mojave y High Sierra, Firefox 115 ESR.

**¿Es la app oficial?**
Es el código oficial de la app, descargado por ti desde Anthropic, pero ejecutado sobre un Electron más antiguo y firmado en tu Mac. No es una versión soportada por Anthropic.

**¿Y Claude Code?**
Ver [Claude Code en un Mac antiguo](../claude-code/).

[← Todas las apps por versión de macOS](../)
