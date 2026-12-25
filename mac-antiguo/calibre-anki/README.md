# calibre y Anki en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** calibre pide ya **macOS 15** y Anki, **macOS 13**. Las versiones anteriores siguen en sus webs oficiales.

## Última versión de calibre y Anki para cada macOS

| macOS | calibre | Anki (Mac Intel) |
|---|---|---|
| macOS 10.13 High Sierra | **[3.48.0](https://download.calibre-ebook.com/3.48.0/calibre-3.48.0.dmg)** | **[24.11 qt5](https://github.com/ankitects/anki/releases/download/24.11/anki-24.11-mac-intel-qt5.dmg)** (desde 10.13.4) |
| macOS 10.14 Mojave | **[5.44.0](https://download.calibre-ebook.com/5.44.0/calibre-5.44.0.dmg)** | **[24.11 qt5](https://github.com/ankitects/anki/releases/download/24.11/anki-24.11-mac-intel-qt5.dmg)** |
| **macOS 10.15 Catalina** | **[6.11.0](https://download.calibre-ebook.com/6.11.0/calibre-6.11.0.dmg)** | **[24.11 qt5](https://github.com/ankitects/anki/releases/download/24.11/anki-24.11-mac-intel-qt5.dmg)** |
| macOS 11 Big Sur | **[6.29.0](https://download.calibre-ebook.com/6.29.0/calibre-6.29.0.dmg)** | **[25.02.7](https://github.com/ankitects/anki/releases/download/25.02.7/anki-25.02.7-mac-intel-qt6.dmg)** |
| macOS 12 Monterey | **[6.29.0](https://download.calibre-ebook.com/6.29.0/calibre-6.29.0.dmg)** | **[26.05](https://github.com/ankitects/anki/releases/download/26.05/anki-26.05-mac-intel.dmg)** |
| macOS 13 Ventura | **[9.6.0](https://download.calibre-ebook.com/9.6.0/calibre-9.6.0.dmg)** | Actual (26.11) |
| macOS 14 Sonoma | [9.20.0](https://download.calibre-ebook.com/9.20.0/calibre-9.20.0.dmg) | Actual |
| macOS 15 o posterior | Actual (9.21.0) | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** descarga la versión de tu fila. Tu biblioteca y tus mazos se guardan aparte del programa.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Calibre pide ya **macOS 15** y Anki, **macOS 13**, pero las versiones anteriores siguen en sus servidores oficiales y funcionan igual de bien para leer y estudiar.

| Ficha | |
|---|---|
| Estado | 📚 Referencia; no los hemos instalado en esos sistemas |
| Origen | `download.calibre-ebook.com` y las versiones de Anki en GitHub |
| Licencia | Los dos son libres y gratis |
| Revisado | 25 de diciembre de 2026 |

</details>

## calibre: instalar una versión anterior

1. Haz una copia de tu carpeta **Biblioteca de calibre** (suele estar en tu carpeta de inicio).
2. Descarga el `.dmg` de tu fila y arrastra **calibre** a **Aplicaciones**.
3. Ábrelo y elige la carpeta de tu biblioteca.
4. En **Preferencias → Comportamiento**, desmarca el aviso de versiones nuevas.

Si tu biblioteca se abrió antes con un calibre mucho más nuevo, puede que el antiguo no la lea. Por eso conviene la copia.

**Kindle o Kobo muy recientes** pueden no aparecer en calibre 3 o 5. En ese caso convierte el libro en calibre y pásalo por cable o con el correo de «Enviar a Kindle».

## Anki: cuál de los archivos descargar

En GitHub hay varios archivos por versión:

- `mac-intel-qt5`: para Mac Intel con High Sierra, Mojave o Catalina. La última es la **24.11**.
- `mac-intel-qt6`, o solo `mac-intel` en las más nuevas: para Mac Intel con Big Sur o posterior.
- `mac-apple`: para Mac con chip de Apple.

Los mazos son compatibles y se sincronizan con AnkiWeb. Si aparece un mazo que pide una versión nueva, actualiza el mazo desde otro dispositivo y vuelve a sincronizar. Los complementos sí dependen de la versión: algunos nuevos no cargan en la 24.11.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| calibre 3.48.0 | `68829cd902b8e0b2b7d5cf7be132df37bcc274a1e5720b4605d2dd95f3a29168` |
| calibre 5.44.0 | `89d7772ba1b95d219b34e285353340a174a013e06b4d8ad370433b3b98c94ad4` |
| calibre 6.11.0 | `d7c40f3f35ba9043c13303632526f135b2c4086471a5c09ceb8b397c55c076fa` |
| calibre 6.29.0 | `2f76428ae19617875c5725cd892751a80eb2acdda76e06cd19c2f21a63966998` |
| calibre 9.6.0 | `1e20b1a9859eae7411f4ff4fd7f7c64524ca16339d969aeb828b791673d03d4c` |
| Anki 24.11 (Intel, qt5) | `4d44b763ea114e2aae61aaaa8171fd54a9095a06cd8e84a863675b1bbc75a24a` |
| Anki 25.02.7 (Intel) | `0d7eb9781596e44c0a833df71c6948706b97c4e89e8bdb315707de33c33c6052` |
| Anki 26.05 (Intel) | `2ff4d72a1d1c993a29eff44e03d602e1dc81cfd8801518695ee3516d1df0c189` |

## Preguntas frecuentes

**¿Cuál es la última versión de calibre para macOS Catalina?**
La 6.11.0. La 6.12 pide macOS 11 Big Sur.

**¿Cuál es la última versión de calibre para Monterey o Big Sur?**
La 6.29.0. calibre 7 pide macOS 13.

**¿Cuál es la última versión de calibre para Ventura?**
La 9.6.0. La 9.7 pide macOS 14.

**¿Funciona Anki en macOS Catalina, Mojave o High Sierra?**
Sí: Anki 24.11 en su versión qt5 admite macOS 10.13.4 o posterior en Mac Intel.

**¿Pierdo mis mazos si instalo un Anki más antiguo?**
No, pero antes usa Archivo → Exportar con la opción de colección completa, para tener una copia.

## Fuentes

- [Historial de calibre en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/c/calibre.rb): versión, archivo y SHA-256 para cada macOS
- [Versiones de Anki en GitHub](https://github.com/ankitects/anki/releases): mínimo leído en cada archivo

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
