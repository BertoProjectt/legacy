# Docker Desktop en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según las notas de Docker.** El Docker Desktop actual pide **macOS 14**. **Descarga aquí el último para tu macOS**, directo del servidor de Docker.

## Última versión de Docker Desktop para cada macOS

| macOS | Último Docker Desktop | Mac Intel | Mac M1 o posterior | Motivo |
|---|---|---|---|---|
| macOS 10.13 High Sierra | **2.3.0.5** | [Descargar](https://desktop.docker.com/mac/stable/48029/Docker.dmg) | — | Docker dejó High Sierra con la 2.4.0.0 |
| macOS 10.14 Mojave | **4.11.1** | [Descargar](https://desktop.docker.com/mac/main/amd64/84025/Docker.dmg) | — | La 4.12.0 pide macOS 10.15 |
| **macOS 10.15 Catalina** | **4.15.0** | [Descargar](https://desktop.docker.com/mac/main/amd64/93002/Docker.dmg) | — | La 4.16.0 pide macOS 11 |
| macOS 11 Big Sur | **4.24.2** | [Descargar](https://desktop.docker.com/mac/main/amd64/124339/Docker.dmg) | [Descargar](https://desktop.docker.com/mac/main/arm64/124339/Docker.dmg) | La 4.25.0 pide macOS 12 |
| macOS 12 Monterey | **4.41.2** | [Descargar](https://desktop.docker.com/mac/main/amd64/191736/Docker.dmg) | [Descargar](https://desktop.docker.com/mac/main/arm64/191736/Docker.dmg) | La 4.42.0 pide macOS 13.3 |
| macOS 13 Ventura | **4.48.0** | [Descargar](https://desktop.docker.com/mac/main/amd64/207573/Docker.dmg) | [Descargar](https://desktop.docker.com/mac/main/arm64/207573/Docker.dmg) | La 4.49.0 pide macOS 14 |
| macOS 14 o posterior | Actual (4.103) | [docker.com](https://www.docker.com/products/docker-desktop/) | [docker.com](https://www.docker.com/products/docker-desktop/) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, Docker Desktop 4.15.0; en Big Sur, la 4.24.2; en Monterey, la 4.41.2; en Ventura, la 4.48.0. Docker solo da soporte al macOS actual y a los dos anteriores, así que esas versiones ya no reciben parches. También avisa de que no garantiza las descargas de más de 6 meses: guarda el `.dmg`.

<details class="ficha" markdown="1">
<summary>Más apps para tu macOS</summary>

[Navegadores](../navegadores/) · [Spotify](../spotify/) · [Safari](../safari/) · [WhatsApp](../whatsapp/) · [Office](../office/) · [Discord](../discord/) · [Zoom](../zoom/) · [ChatGPT en Mac Intel](../chatgpt-intel/) · [Photoshop](../photoshop/) · [Microsoft Teams](../teams/) · [Slack](../slack/) · [Steam](../steam/) · [Minecraft](../minecraft/) · [OBS Studio](../obs/) · [VLC](../vlc/) · [Notion](../notion/) · [1Password y Bitwarden](../1password-bitwarden/) · [Dropbox y Google Drive](../dropbox-google-drive/) · [todas las demás](../).

</details>

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Docker Desktop** se instala en **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey y 13 Ventura**, según las notas oficiales de Docker. El actual pide macOS 14.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante |
| Fuente | Notas y requisitos de cada versión de Docker Desktop. Enlaces y SHA-256 leídos del servidor de Docker el 29-12-2026 (el SHA-256 de la 2.3.0.5, de Homebrew) |
| Precio | Gratis para uso personal, educación y empresas pequeñas |
| Revisado | Diciembre de 2026 |

</details>

## Cómo instalarla

1. Mira qué Mac tienes en el menú Apple → **Acerca de este Mac**: si pone **Intel**, usa la primera columna de descargas; si pone **Apple M1** o posterior, la segunda.
2. Comprueba que lo firma Docker: `codesign -dv /Volumes/Docker/Docker.app` con el `.dmg` abierto tiene que mostrar `TeamIdentifier=9BNSXJN65R`.
3. Abre el `.dmg` y arrastra **Docker** a **Aplicaciones**.
4. Antes de abrirlo, comprueba la versión y el macOS que pide:

   ```bash
   /usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' /Applications/Docker.app/Contents/Info.plist
   ```

5. En los ajustes de Docker, desactiva las actualizaciones automáticas. Si aceptas una, la versión nueva no se abrirá en tu macOS.

## Qué Docker Engine y Compose trae cada versión

Si tu proyecto pide un Compose o un motor más nuevo, míralo antes de instalar:

| Docker Desktop | Fecha | Docker Compose | Docker Engine |
|---|---|---|---|
| 2.3.0.5 | Septiembre de 2020 | 1.27.2 | 19.03 |
| 4.11.1 | Agosto de 2022 | 2.7.0 | 20.10 |
| 4.15.0 | Diciembre de 2022 | 2.13.0 | 20.10 |
| 4.24.2 | Octubre de 2023 | 2.22.0 | 24.0 |
| 4.41.2 | Mayo de 2025 | 2.35.1 | 28.1.1 |
| 4.48.0 | Octubre de 2025 | 2.40.0 | 28.5.1 |

## Comprobar que la descarga es la buena

Antes de abrir el archivo, pega esto en la Terminal:

```bash
shasum -a 256 ~/Downloads/Docker.dmg
```

Tiene que salir el código de tu versión:

| Versión | Mac | SHA-256 |
|---|---|---|
| 2.3.0.5 | Intel | `4f588d98551f316dbfb048e2449358f7b717f48e69b8089d4d1aed61ed9cd60f` |
| 4.11.1 | Intel | `b2f4ad8fea37dfb7d9147f169a9ceab71d7d0d12ff912057c60b58c0e91aed35` |
| 4.15.0 | Intel | `bee41d646916e579b16b7fae014e2fb5e5e7b5dbaf7c1949821fd311d3ce430b` |
| 4.24.2 | Intel | `0bedaa13c4e8870b55250162def44cafba65d857c265f1f7488d8326ec386f71` |
| 4.24.2 | M1 | `fec5b7f8f38b7cbec3a654b01fcc1828b4dbaa3875033adab20a88fa9ad4c7c4` |
| 4.41.2 | Intel | `51a14a53808659f02b48f571dcf0e3cdb03a7e69cc51cc9ecb519bf6b10403df` |
| 4.41.2 | M1 | `19c69b358a8ee1b94e308648a2853e398f4bff29f0f74f00ef2d1b462ced1d1c` |
| 4.48.0 | Intel | `fac73a1edc91e6bce5a449e83e3d0b537f19df74c5f51af4705e479cf0d32515` |
| 4.48.0 | M1 | `79b10d41c8ed5edde7e0db3e01f604349a1e1bcd35dd487ed13afaca98b2beb6` |

## Si falla o va lento

- **«No puedes usar esta versión de la aplicación Docker con esta versión de macOS»**: has bajado la versión actual o una de otra fila. Bórrala e instala la de tu macOS.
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

**¿Qué Docker Desktop instalo en macOS Ventura?**
El 4.48.0. Desde la 4.49.0 hace falta macOS 14.

**¿Qué Docker Desktop funciona en High Sierra?**
El 2.3.0.5, de septiembre de 2020. Fue el último antes de que Docker retirara macOS 10.13, y su descarga sigue en el servidor de Docker.

**¿Funciona Docker Desktop en Mojave?**
La última con soporte es la 4.11.1: la 4.12.0 subió el mínimo a macOS 10.15.

**¿Por qué Docker dice que mi macOS es incompatible?**
Porque la descarga de la web es siempre la versión actual, que pide macOS 14. Descarga la de tu macOS con los enlaces de la tabla.

## Fuentes

- [Docker Desktop: notas de cada versión](https://docs.docker.com/desktop/release-notes/)
- [Docker: notas de las versiones anteriores](https://github.com/docker/docs/tree/main/content/manuals/desktop/previous-versions)
- [Docker Desktop: requisitos en Mac](https://docs.docker.com/desktop/setup/install/mac-install/)
- [Docker: fin del soporte de macOS 10.14](https://www.docker.com/blog/what-you-need-to-know-about-macos-x-10-14-deprecation/)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
