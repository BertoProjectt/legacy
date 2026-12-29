# Node.js en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** El último **Node.js** para tu macOS. Lo piden Claude Code, Codex y casi todo lo de `npm`.

## Última versión de Node.js para cada macOS

| macOS | Rama de Node más nueva (mínimo oficial) | En la práctica |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **Node 14** (pide 10.11) | ❔ Sin probar. Node 14 ya no tiene soporte |
| macOS 10.13 High Sierra | **Node 16** (pide 10.13) | Node 18 y 20 se cierran con `___chkstk_darwin` |
| macOS 10.14 Mojave | **Node 16** (pide 10.13) | ❔ **Node 20 debería abrir**: a su archivo no le falta ninguna función en Mojave. Sin probar |
| **macOS 10.15 Catalina** | **Node 20** (pide 10.15) | ✅ **Node 22 también funciona** (probado con 22.23.4 con nvm), aunque sus notas digan 11.0 |
| macOS 11 Big Sur | **Node 22 / 23** (piden 11.0) | Según las notas oficiales |
| macOS 12 Monterey | **Node 22 / 23** (piden 11.0) | Según las notas oficiales |
| macOS 13.5 o posterior | La actual (24 en adelante piden 13.5) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**En resumen:** en Catalina, instala **Node 22** (LTS): es el que usamos para [Claude Code](../../macos-catalina/claude-code/) y [Codex CLI](../../macos-catalina/codex/). En Big Sur y Monterey, Node 22 también es la rama correcta. Node 24 y posteriores piden macOS 13.5.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Node.js** funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, según los requisitos oficiales de Node, y qué funciona de verdad en Catalina. Node es lo que necesitan Claude Code, Codex CLI y casi todas las herramientas de `npm`.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Node 22 y Node 20 probados en Catalina |
| Origen | `BUILDING.md` de cada versión de Node.js (binarios oficiales, x64) |
| Seguridad | Las ramas que llegaron al fin de su vida ya no reciben parches: usa la más nueva que acepte tu Mac |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Node 22.23.4 (nvm) y `nodejs20` de MacPorts · diciembre de 2026 |

</details>

## Cómo instalar una rama concreta de Node

Con **nvm** (sin contraseña de administrador, se instala en tu carpeta de usuario):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
# abre una ventana nueva de Terminal y luego:
nvm install 22        # Catalina, Big Sur, Monterey
# nvm install 20      # Mojave (o 16, el oficial)
# nvm install 16      # High Sierra
node -v
```

O con **MacPorts** (probado en Catalina): `sudo port install nodejs20 npm10`.

No uses el instalador `.pkg` de la portada de nodejs.org: siempre es la versión actual, que pide macOS 13.5.

Para módulos de `npm` que se compilan (con `node-gyp`) hacen falta las Command Line Tools de Xcode de tu sistema: mira [qué Xcode va en cada macOS](../xcode/).

## Por qué no se instala el Node actual

Desde **Node 24**, los binarios oficiales para macOS están hechos para **macOS 13.5** o posterior. Node 22 pide 11.0 y Node 18/20 piden 10.15. Si ejecutas un `node` más nuevo de lo que admite tu Mac salen errores como `dyld: Symbol not found` o *"built for Mac OS X 13.5"*.

**¿Tienes un PC con Windows antiguo?** Mira el [último Node.js para Windows 7 y 8.1](../../windows-antiguo/programar/README.md).

## Preguntas frecuentes

**¿Cuál es el último Node.js para macOS Catalina?**
Oficialmente Node 20, que pide macOS 10.15. En la práctica Node 22 también funciona en Catalina: usamos la 22.23.4, instalada con nvm, para Claude Code y Codex CLI.

**¿Cuál es el último Node.js para Mojave o High Sierra?**
Oficialmente Node 16 en los dos. En Mojave, los archivos de Node 18.20.8 y 20.19.6 no piden ninguna función que falte, así que deberían abrir si los instalas con nvm, aunque sus notas digan 10.15. En High Sierra se cierran con `___chkstk_darwin`. Node 22 no abre en ninguno de los dos. Lo hemos comprobado en los archivos, no en un Mac.

**¿Qué Node.js funciona en Big Sur y Monterey?**
Node 22, una rama LTS, cuyos binarios oficiales piden macOS 11.0. Desde Node 24 piden macOS 13.5.

**¿Por qué falla el instalador de nodejs.org en mi Mac antiguo?**
Porque la portada siempre ofrece la versión actual, que pide macOS 13.5. Instala una rama anterior con nvm o MacPorts como se explica arriba.

## Fuentes

- [BUILDING.md de Node.js](https://github.com/nodejs/node/blob/main/BUILDING.md#platform-list): macOS admitido en cada rama (comprobado en las etiquetas v14.21.3, v16.20.2, v18.20.8, v20.20.2, v22.24.0 y v24.24.0)
- [Calendario de versiones de Node.js](https://nodejs.org/en/about/previous-releases)
- Comprobado aquí: Node 22.23.4 (nvm) y `nodejs20` (MacPorts) en macOS 10.15.7

[← Apps modernas en un Mac antiguo](../)
