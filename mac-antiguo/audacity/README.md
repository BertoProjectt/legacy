# Audacity en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Audacity 4 pide **macOS 13**. En sistemas anteriores la última es **Audacity 3.7.9**.

## Última versión de Audacity para cada macOS

| macOS | Último Audacity | Qué archivo descargar |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | El `.dmg` **solo Intel** (`x86_64`) |
| macOS 10.13 High Sierra / 10.14 Mojave | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | El `.dmg` **solo Intel** (`x86_64`) |
| **macOS 10.15 Catalina** | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | El universal o el de Intel |
| macOS 11 Big Sur | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | El universal, o el de tu procesador |
| macOS 12 Monterey | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | El universal, o el de tu procesador |
| macOS 13 o posterior | Actual (4.0.2) | El de la página principal |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** Audacity 3.7.9 para cualquier Mac con macOS 12 o anterior. En **Mojave o anterior, elige el `.dmg` de Intel**: el universal no se abre ahí, y es el motivo más habitual de que Audacity «no funcione».

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

**Audacity 4** pide **macOS 13**. Para **OS X 10.11 El Capitan, Sierra, High Sierra, Mojave, Catalina, Big Sur y Monterey** la última es **Audacity 3.7.9**, y hay un detalle con la descarga que hace que a muchos no les abra.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Página de descarga de Audacity para macOS |
| Precio | Gratis, código abierto |
| Revisado | Diciembre de 2026 |

</details>

## Cómo instalarlo

1. Entra en la [página de versiones anteriores de Audacity](https://www.audacityteam.org/download/older-versions/) y busca la **3.7.9** (la página principal ofrece Audacity 4, que no te sirve).
2. Descarga el `.dmg` que dice la tabla para tu macOS.
3. Abre el `.dmg` y arrastra **Audacity** a **Aplicaciones**.
4. La primera vez que grabes, acepta el permiso del **micrófono** (desde Mojave).
5. Si te ofrece Audacity 4, di que no. Puedes quitar el aviso en las preferencias de Audacity, en el apartado de actualizaciones.

## Abrir y exportar M4A y otros formatos

MP3, WAV, FLAC y OGG funcionan sin instalar nada. Para exportar a M4A (AAC) o abrir formatos como WMA, Audacity usa la biblioteca **FFmpeg**: [su manual](https://www.audacityteam.org/manual/installing-ffmpeg/) explica cómo ponerla. En Catalina también puedes [instalar ffmpeg sin Homebrew](../ffmpeg/) y convertir el archivo a WAV antes de abrirlo.

## Proyectos entre versiones

Audacity 3 guarda un solo archivo `.aup3`. Audacity 2 no puede abrirlo. Si alguien te manda un proyecto hecho en Audacity 4 y no se abre, pídele las pistas en WAV.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código, que viene del historial de Homebrew:

| Versión | SHA-256 |
|---|---|
| Audacity 3.7.9 (Intel) | `142f3900bea5d49a73e66cce06e156b8e5387643e1b718806e85286753d6294f` |
| Audacity 3.7.9 (M1) | `fafeb7fa963d3e2ba05ee7aba5290c966362ac5f5feca86eb8b1f61c7819d499` |

## Preguntas frecuentes

**¿Cuál es la última versión de Audacity para macOS Catalina?**
Audacity 3.7.9. Audacity 4 pide macOS 13 Ventura o posterior.

**¿Por qué Audacity no abre en Mojave o High Sierra?**
Lo más probable es que hayas descargado el .dmg universal, que no funciona en macOS 10.14 ni anteriores. Descarga el que es solo para Intel.

**¿Funciona Audacity 4 en macOS Big Sur o Monterey?**
No. Audacity 4 pide macOS 13. En Big Sur y Monterey la última es la 3.7.9.

**¿Es seguro usar Audacity 3.7.9?**
Es una versión oficial de septiembre de 2026, descargada de audacityteam.org. Evita las webs que ofrecen Audacity con su propio instalador.

**¿Tengo que actualizar macOS para usar Audacity?**
No. Audacity 3.7.9 funciona desde OS X 10.11, según su página de descarga.

## Fuentes

- Historial de Homebrew: [Audacity](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/a/audacity.rb)
- [Audacity: download for macOS](https://www.audacityteam.org/download/mac/)
- [Audacity: older versions](https://www.audacityteam.org/download/older-versions/)
- [Audacity 3.7.9 release notes](https://www.audacityteam.org/changelog/3.7.9/)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
