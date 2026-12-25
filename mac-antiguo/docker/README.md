# Docker Desktop en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** El Docker Desktop actual pide **macOS 14**. Aquí tienes el último para el tuyo.

## Última versión de Docker Desktop para cada macOS

| macOS | Último Docker Desktop | Descarga oficial (Intel) | Motivo |
|---|---|---|---|
| macOS 10.14 Mojave | **4.11.1** | [Descargar](https://desktop.docker.com/mac/main/amd64/84025/Docker.dmg) | La 4.12.0 subió el mínimo a macOS 10.15 |
| **macOS 10.15 Catalina** | **4.15.0** | [Descargar](https://desktop.docker.com/mac/main/amd64/93002/Docker.dmg) | La 4.16.0 subió el mínimo a macOS 11 |
| macOS 11 Big Sur | **4.24.2** | [Descargar](https://desktop.docker.com/mac/main/amd64/124339/Docker.dmg) | La 4.25.0 subió el mínimo a macOS 12 |
| macOS 12 Monterey | **4.41.2** | [Descargar](https://desktop.docker.com/mac/main/amd64/191736/Docker.dmg) | La 4.42.0 subió el mínimo a macOS 13.3 |
| macOS 13 Ventura | **4.48.0** | [Descargar](https://desktop.docker.com/mac/main/amd64/207573/Docker.dmg) | La 4.49.0 subió el mínimo a macOS 14 |
| macOS 14 o posterior | Actual | [docker.com](https://www.docker.com/products/docker-desktop/) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, Docker Desktop 4.15.0; en Big Sur, la 4.24.2; en Monterey, la 4.41.2. Docker solo da soporte al macOS actual y a los dos anteriores, así que esas versiones ya no reciben parches. También avisa de que no garantiza las descargas de más de 6 meses: guarda el `.dmg`.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Docker Desktop** se instala en **macOS 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey y 13 Ventura**, según las notas oficiales de Docker. El actual pide macOS 14.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Notas de cada versión de Docker Desktop. Descargas y firma comprobadas el 22-12-2026, sin abrir la app |
| Precio | Gratis para uso personal, educación y empresas pequeñas |
| Revisado | Diciembre de 2026 |

</details>

## Cómo instalarla

1. Descarga el `.dmg` de tu macOS con el enlace de la tabla. Es la descarga oficial de Docker para Mac Intel; en un M1 o posterior, búscala en las [notas de versiones](https://docs.docker.com/desktop/release-notes/).
2. Comprueba que lo firma Docker: `codesign -dv /Volumes/Docker/Docker.app` con el `.dmg` abierto tiene que mostrar `TeamIdentifier=9BNSXJN65R`.
3. Abre el `.dmg` y arrastra **Docker** a **Aplicaciones**.
4. Antes de abrirlo, comprueba la versión y el macOS que pide:

   ```bash
   /usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' /Applications/Docker.app/Contents/Info.plist
   ```

5. En los ajustes de Docker, desactiva las actualizaciones automáticas. Si aceptas una, la versión nueva no se abrirá en tu macOS.

## Si falla o va lento

- Docker Desktop crea una máquina virtual con su propia memoria. En un Mac con 8 GB, bájale la memoria a 2 GB en **Settings → Resources**.
- En un Mac Intel, comprueba que el procesador admite la virtualización: `sysctl kern.hv_support` tiene que decir `1`.
- Una versión antigua trae un motor de Docker y un Compose antiguos. Si un proyecto pide una función más nueva, no hay arreglo dentro de esa versión.
- No abras puertos a internet desde una versión sin parches: úsala solo para desarrollar en tu Mac.

## Preguntas frecuentes

**¿Cuál es la última versión de Docker Desktop para macOS Catalina?**
Docker Desktop 4.15.0, de diciembre de 2022. La 4.16.0 ya pide macOS 11, según las notas de Docker.

**¿Qué Docker Desktop funciona en macOS Big Sur?**
El 4.24.2. Desde la 4.25.0 hace falta macOS 12.

**¿Qué Docker Desktop instalo en macOS Monterey?**
El 4.41.2. La 4.42.0 pide macOS 13.3.

**¿Funciona Docker Desktop en Mojave?**
La última con soporte es la 4.11.1: la 4.12.0 subió el mínimo a macOS 10.15.

**¿Por qué Docker dice que mi macOS es incompatible?**
Porque la descarga de la web es siempre la versión actual, que pide macOS 14. Descarga la de tu macOS con los enlaces de la tabla.

## Fuentes

- [Docker Desktop: notas de cada versión](https://docs.docker.com/desktop/release-notes/)
- [Docker Desktop: requisitos en Mac](https://docs.docker.com/desktop/setup/install/mac-install/)
- [Docker: fin del soporte de macOS 10.14](https://www.docker.com/blog/what-you-need-to-know-about-macos-x-10-14-deprecation/)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
