# GIMP, Inkscape y Krita en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Los tres son gratis y siguen al día en **Big Sur**. En Catalina tienes el Krita actual, GIMP 2.10.38 e Inkscape 1.4.2.

## Última versión para cada macOS

| macOS | GIMP | Inkscape | Krita |
|---|---|---|---|
| macOS 10.13 High Sierra | **[2.10.38](https://download.gimp.org/gimp/v2.10/macos/)** | **[1.4.2](https://inkscape.org/release/inkscape-1.4.2/mac-os-x/)** | **[5.2.2](https://download.kde.org/stable/krita/5.2.2/krita-5.2.2.dmg)** |
| macOS 10.14 Mojave | **[2.10.38](https://download.gimp.org/gimp/v2.10/macos/)** | **[1.4.2](https://inkscape.org/release/inkscape-1.4.2/mac-os-x/)** | **[5.2.3](https://download.kde.org/stable/krita/5.2.3/krita-5.2.3.dmg)** |
| **macOS 10.15 Catalina** | **[2.10.38](https://download.gimp.org/gimp/v2.10/macos/)** | **[1.4.2](https://inkscape.org/release/inkscape-1.4.2/mac-os-x/)** | Actual (5.3.5) |
| macOS 11 Big Sur | Actual (3.2.8) | Actual (1.4.4) | Actual |
| macOS 12 Monterey | Actual | Actual | Actual |
| macOS 13 Ventura | Actual | Actual | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** GIMP para fotos, Inkscape para logotipos y vectores, y Krita para dibujar. Los tres tienen versión desde High Sierra.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Los tres son gratis y siguen al día en **macOS 11 Big Sur**. En Catalina tienes el Krita actual, GIMP 2.10.38 e Inkscape 1.4.2.

| Ficha | |
|---|---|
| Estado | 📚 Mínimos según cada proyecto y el historial de Homebrew |
| Origen | gimp.org, inkscape.org y el servidor de KDE para Krita |
| Licencia | Libres, gratis y sin cuenta |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalar

1. Abre el enlace de tu fila. En GIMP, elige `gimp-2.10.38-x86_64` si tu Mac es Intel, o `arm64` si es M1. En Inkscape, elige Intel o arm64.
2. Arrastra la app a **Aplicaciones** y ábrela. La primera vez GIMP tarda, porque busca las fuentes.
3. Desactiva el aviso de versiones nuevas en las preferencias, si lo tiene.

## Cuál elegir

| Quieres | Usa | En lugar de |
|---|---|---|
| Retocar o recortar fotos | GIMP | [Photoshop](../photoshop/) |
| Hacer un logotipo, un cartel o un SVG | Inkscape | Illustrator |
| Dibujar con tableta | Krita | Photoshop, Procreate |

## Avisos

- **Krita 5.2.6 no arranca en Mojave**, según un fallo que el propio proyecto reconoce. Por eso la tabla recomienda la 5.2.3.
- **Inkscape 1.4.3 y 1.4.4:** Homebrew les pone macOS 11 como mínimo y otras webs dicen 10.13. Hasta poder probarlo, en Catalina la 1.4.2 es la opción segura.
- **GIMP 3** pide macOS 11. Abre los archivos `.xcf` de la 2.10. Al revés puede fallar.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| GIMP 2.10.38 (Intel) | `d2d3ac20c762fe12f0dd0ec8d7c6c2f1f3a43e046ecb4ed815a49afcbaa92b92` |
| Inkscape 1.4.2 (Intel) | `f0b05d5195e3aa0ba9d6d6a972f1d7f57abd876532b4d6eb02ecc98c0dcdfdbf` |
| Krita 5.2.2 | `d0802aa05f46423abef89b8c905846ab2ccd28f37dce5d775cf815c470edbed5` |
| Krita 5.2.3 | `1e9014edfd8cef1bf618b6db06ebf6e727a9ce8f92cada2a78bfce15ff96b88a` |

## Preguntas frecuentes

**¿Cuál es la última versión de GIMP para macOS Catalina?**
La 2.10.38, que también admite High Sierra y Mojave. GIMP 3 pide macOS 11 Big Sur.

**¿Funciona Krita en macOS Catalina?**
Sí. El Krita actual, 5.3.5, admite macOS 10.15 o posterior. En Mojave usa la 5.2.3.

**¿Qué versión de Inkscape instalo en High Sierra, Mojave o Catalina?**
La 1.4.2. De las siguientes hay datos contradictorios sobre el macOS mínimo.

**¿Hay un Photoshop gratis para un Mac antiguo?**
GIMP es lo más parecido y abre muchos archivos PSD. Si necesitas Photoshop, mira qué versión admite tu macOS en su propia guía.

## Fuentes

- [Sistemas que admite GIMP](https://github.com/GNOME/gimp/blob/master/devel-docs/os-support.txt)
- [Descarga de Krita](https://krita.org/en/download/), [notas de la 5.3.3](https://krita.org/en/posts/2026/krita-5.3.3-released/) y [fallo de la 5.2.6 en Mojave](https://bugs.kde.org/show_bug.cgi?id=498318)
- Historial de Homebrew: [GIMP](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/g/gimp.rb), [Inkscape](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/i/inkscape.rb) y [Krita](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/k/krita.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
