# Transmission y qBittorrent en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Los actuales piden **macOS 12** y **13**. Los dos tienen una versión anterior que abre en el tuyo.

## Última versión para cada macOS

| macOS | Transmission | qBittorrent |
|---|---|---|
| OS X 10.11 / macOS 10.12 | **[3.00](https://github.com/transmission/transmission/releases/download/3.00/Transmission-3.00.dmg)** | Sin datos |
| macOS 10.13 High Sierra | **[4.0.6](https://github.com/transmission/transmission/releases/download/4.0.6/Transmission-4.0.6.dmg)** | **[4.3.2](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-4.3.2/)** |
| macOS 10.14 Mojave | **[4.0.6](https://github.com/transmission/transmission/releases/download/4.0.6/Transmission-4.0.6.dmg)** | **[4.3.9](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-4.3.9/)** |
| **macOS 10.15 Catalina** | **[4.0.6](https://github.com/transmission/transmission/releases/download/4.0.6/Transmission-4.0.6.dmg)** | **[4.6.7](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-4.6.7/)** |
| macOS 11 Big Sur | **[4.1.3](https://github.com/transmission/transmission/releases/download/4.1.3/Transmission-4.1.3.dmg)** | **[5.0.5](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-5.0.5/)** |
| macOS 12 Monterey | Actual ([4.1.5](https://github.com/transmission/transmission/releases/download/4.1.5/Transmission-4.1.5.dmg)) | **[5.0.5](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-5.0.5/)** |
| macOS 13 Ventura | Actual | Actual (5.2.3) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en un Mac antiguo, empieza por Transmission: es más ligero, está hecho para Mac y su versión 4.0.6 llega hasta High Sierra.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Transmission actual pide **macOS 12 Monterey** y el qBittorrent actual, **macOS 13 Ventura**. Los dos tienen una versión anterior que abre en tu sistema, desde El Capitan.

| Ficha | |
|---|---|
| Estado | 📚 Mínimos leídos en los archivos de Transmission; los de qBittorrent, del historial de Homebrew |
| Origen | Transmission en GitHub · qBittorrent en SourceForge, su descarga oficial |
| Licencia | Los dos son libres, gratis y sin anuncios |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalar Transmission

1. Descarga el `.dmg` de tu fila y arrastra **Transmission** a **Aplicaciones**.
2. Ábrelo. Si macOS avisa de que viene de internet, pulsa **Abrir**.
3. En **Preferencias → General**, desmarca la búsqueda automática de actualizaciones.

## Instalar qBittorrent

La app de qBittorrent para Mac **no está firmada con un certificado de Apple**, así que macOS avisa de que no puede comprobar quién la hizo. Es normal en este programa. Por eso, antes de abrirla:

1. Descárgala solo de SourceForge, que es el sitio al que enlaza su web oficial.
2. Compara su SHA-256 con la tabla de abajo.
3. La primera vez, clic derecho sobre la app → **Abrir** → **Abrir**. No hace falta desactivar ninguna protección del Mac.

Desconfía de las webs que se hacen pasar por la oficial. La buena es **qbittorrent.org**.

## Para qué sirve

Un torrent es una forma de descargar archivos grandes entre muchos ordenadores. Así se reparten, por ejemplo, las imágenes de Ubuntu o LibreOffice. Descarga solo lo que tengas derecho a tener.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| Transmission 3.00 | `f9984b6ba51a02bb8f880c538b28e2c7d6a3b7a22257a166cc3e1d55a133ab34` |
| Transmission 4.0.6 | `e69857f152e0c2f5384cc603586c3dff2c30c93e674263346a702863e7277c1a` |
| Transmission 4.1.3 | `d622736c19990262f2ab12183e1acaa5b0dad5777ddc7db0a187c06e035a7e1a` |
| Transmission 4.1.5 | `84c012b4660c33a1b511f7e8cfce45192e7131f399ff4744de348ad922e50782` |
| qBittorrent 4.3.2 | `dd38e80710978430694c430276a6b7749ef3533cbd0271075bc9eada484ea36b` |
| qBittorrent 4.3.9 | `c43323a625a937383da68e50a99d823d56e6843580dc8550dd4942683467c3ed` |
| qBittorrent 4.6.7 | `0b1051af73562fc3f7c0c71abd27c3433ad238fbca0c4612f554db35be3eba6e` |
| qBittorrent 5.0.5 | `7285e98b5ef4b9a227247dcd933f1a556bfc1ff10901fc7aedb0c4b7ad082814` |

## Preguntas frecuentes

**¿Cuál es la última versión de Transmission para macOS Catalina?**
La 4.0.6, que admite macOS 10.13 o posterior. La 4.1 pide macOS 11 Big Sur.

**¿Cuál es la última versión de qBittorrent para macOS Catalina?**
La 4.6.7. Las 5.x piden macOS 11.

**¿Qué cliente de torrents funciona en High Sierra o Mojave?**
Transmission 4.0.6 en los dos. De qBittorrent, la 4.3.2 en High Sierra y la 4.3.9 en Mojave.

**¿Por qué macOS dice que qBittorrent es de un desarrollador no identificado?**
Porque el proyecto no paga el certificado de Apple. Descárgalo de su sitio oficial, compara el SHA-256 y ábrelo con clic derecho → Abrir.

**¿Y uTorrent en Mac?**
El uTorrent clásico para Mac es de 32 bits y no abre desde Catalina. Transmission hace lo mismo sin anuncios.

## Fuentes

- [Versiones de Transmission en GitHub](https://github.com/transmission/transmission/releases): mínimo leído en cada archivo
- [Historial de qBittorrent en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/q/qbittorrent.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
