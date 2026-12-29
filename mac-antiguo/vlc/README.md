# VLC y HandBrake en un Mac antiguo: qué versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Buenas noticias: el **VLC actual** todavía funciona desde **Mac OS X 10.7.5**.

## VLC y HandBrake en cada macOS

| macOS | VLC (ver vídeo) | HandBrake (convertir vídeo) |
|---|---|---|
| Mac OS X 10.5 Leopard | **2.0.10** (PowerPC o Intel de 32 bits) | — |
| Mac OS X 10.6 Snow Leopard | **2.2.8** | — |
| 10.7.5 Lion a 10.10 Yosemite | **Actual (3.0.x)** | — |
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **Actual (3.0.x)** | **1.4.2** |
| macOS 10.13 High Sierra / 10.14 Mojave | **Actual (3.0.x)** | **Actual (1.12.0)** |
| **macOS 10.15 Catalina** | **Actual (3.0.x)** | **Actual (1.12.0)** |
| macOS 11 Big Sur / 12 Monterey | **Actual (3.0.x)** | **Actual (1.12.0)** |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** desde High Sierra, descarga las versiones normales de los dos. HandBrake marca ya macOS 10.13 como *obsoleto*, así que una versión futura pedirá más.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Buenas noticias: el **VLC actual** todavía funciona desde **Mac OS X 10.7.5**, y el **HandBrake actual** desde **macOS 10.13**. Aquí está la versión de cada uno para **Snow Leopard, El Capitan, Sierra, High Sierra, Mojave, Catalina, Big Sur y Monterey**.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Páginas de VideoLAN y HandBrake |
| Precio | Gratis, código abierto |
| Revisado | Diciembre de 2026 |

</details>

## Instalar VLC

1. Descárgalo solo de [videolan.org](https://www.videolan.org/vlc/download-macosx.html). Hay muchas webs que imitan a VLC.
2. En un Mac Intel elige **Intel 64bit** (o el *Universal*).
3. Abre el `.dmg` y arrastra **VLC** a **Aplicaciones**.

## Si un vídeo va a saltos

Los Mac antiguos no descodifican por hardware los formatos nuevos: el vídeo **HEVC (H.265)**, **AV1** o **4K** lo hace todo el procesador.

- En las preferencias de VLC, apartado **Entrada/Códecs**, comprueba que la descodificación por hardware no esté desactivada.
- Si sigue a saltos, convierte el archivo con HandBrake a **H.264 1080p**: elige el ajuste **Fast 1080p30** y pulsa **Start**. Después irá suave, también en QuickTime.

## Instalar HandBrake

1. Descárgalo de [handbrake.fr](https://handbrake.fr/downloads.php), el único sitio oficial.
2. Abre el `.dmg` y arrastra **HandBrake** a **Aplicaciones**.
3. En El Capitan o Sierra necesitas la **1.4.2**: la documentación de HandBrake la da como la última compatible con 10.11, y está en su archivo de versiones.

¿Prefieres la Terminal? Mira [cómo instalar ffmpeg sin Homebrew](../ffmpeg/).

**¿Tienes un PC con Windows antiguo?** Mira [VLC y otras apps para Windows 7 y 8.1](../../windows-antiguo/README.md).

## Preguntas frecuentes

**¿Funciona VLC en macOS Catalina?**
Sí. El VLC actual pide Mac OS X 10.7.5 o posterior, así que Catalina instala la descarga normal.

**¿Qué VLC funciona en High Sierra o Mojave?**
El actual, de la rama 3.0. No hace falta buscar una versión antigua.

**¿Qué versión de VLC necesito en Snow Leopard?**
VLC 2.2.8, según la página de VideoLAN. En Leopard, la 2.0.10.

**¿Funciona HandBrake en macOS Catalina, Mojave o High Sierra?**
Sí. El HandBrake actual admite desde macOS 10.13. En Sierra y El Capitan la última es la 1.4.2.

**¿Por qué los vídeos 4K o HEVC van a saltos en mi Mac?**
Porque tu gráfica no los descodifica y todo el trabajo recae en el procesador. Conviértelos a H.264 1080p con HandBrake.

## Fuentes

- [VideoLAN: VLC for Mac OS X, with the versions for older systems](https://www.videolan.org/vlc/download-macosx.html)
- [HandBrake: system requirements](https://handbrake.fr/docs/en/latest/technical/system-requirements.html)
- [HandBrake: downloads](https://handbrake.fr/downloads.php)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
