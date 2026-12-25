# Opera y Vivaldi en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Opera y Vivaldi piden hoy **macOS 13**. Aquí tienes la última de cada uno para tu macOS.

## Última versión de Opera y Vivaldi para cada macOS

| macOS | Opera | Vivaldi | Chromium |
|---|---|---|---|
| macOS 10.13 / 10.14 | [102.0.4880.78](https://get.geo.opera.com/pub/opera/desktop/102.0.4880.78/mac/Opera_102.0.4880.78_Setup.dmg) | [6.2.3105.56](https://downloads.vivaldi.com/stable-auto/Vivaldi.6.2.3105.56.universal.tar.xz) | 116 |
| **macOS 10.15 Catalina** | [114.0.5282.222](https://get.geo.opera.com/pub/opera/desktop/114.0.5282.222/mac/Opera_114.0.5282.222_Setup.dmg) | [6.9.3447.55](https://downloads.vivaldi.com/stable-auto/Vivaldi.6.9.3447.55.universal.tar.xz) | 128 |
| macOS 11 Big Sur | [122.0.5643.150](https://get.geo.opera.com/pub/opera/desktop/122.0.5643.150/mac/Opera_122.0.5643.150_Setup.dmg) | [7.5.3735.74](https://downloads.vivaldi.com/stable-auto/Vivaldi.7.5.3735.74.universal.tar.xz) | 138 |
| macOS 12 Monterey | [134.0.5954.66](https://get.geo.opera.com/pub/opera/desktop/134.0.5954.66/mac/Opera_134.0.5954.66_Setup.dmg) | [8.1.4087.75](https://downloads.vivaldi.com/stable-auto/Vivaldi.8.1.4087.75.universal.tar.xz) | 150 |
| macOS 13 Ventura o posterior | Actual (142) | Actual (8.3) | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** si tu Opera se ha actualizado y ya no abre, instala encima la de tu fila. Ninguna de estas versiones recibe ya parches: para el banco y las compras, usa un [Firefox con soporte](../navegadores/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Las versiones actuales de **Opera** y **Vivaldi** piden **macOS 13 Ventura**. Aquí está la última de cada uno para **High Sierra, Mojave, Catalina, Big Sur y Monterey**, con el enlace al servidor oficial.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: versiones y mínimos del historial de Homebrew, cruzados con el Chromium de cada una |
| Origen | Servidores de descarga de Opera y de Vivaldi |
| Mínimo actual | macOS 13 Ventura en los dos |
| Revisado | 25 de diciembre de 2026 |

</details>

## Opera no abre después de actualizarse

En Big Sur pasó a finales de 2025: Opera se actualizó sola a la 123, que ya no admite macOS 11, y dejó de abrir. [En el foro de Opera](https://forums.opera.com/topic/87102/opera-123-0-5669-47-not-running-with-macos-11-7-10-big-sur) lo explican: la 123 usa Chromium 139, que dejó Big Sur. Para volver:

1. Copia la carpeta `~/Library/Application Support/com.operasoftware.Opera`, que guarda tus marcadores y pestañas.
2. Mueve **Opera** a la Papelera.
3. Descarga la versión de tu fila, ábrela y arrástrala a **Aplicaciones**.

Opera volverá a buscar actualizaciones. Si se repite, no pierdes nada: el mismo instalador sirve otra vez.

## Instalar Vivaldi

El archivo es un `.tar.xz`. Haz doble clic para descomprimirlo; si tu macOS no lo abre, usa la Terminal (escribe la orden, un espacio, y arrastra el archivo):

```bash
tar -xf
```

Sale **Vivaldi.app** en tu carpeta de usuario. Arrástrala a **Aplicaciones**. En **Vivaldi → Ajustes → General** puedes desactivar las actualizaciones automáticas.

## Por qué los dos caen a la vez

Opera y Vivaldi se hacen con **Chromium**, como Chrome, [Brave](../brave/) y [Edge](../edge/). Cuando Chromium deja un macOS, todos lo siguen en unas semanas. La columna «Chromium» de la tabla te dice a qué Chrome equivale cada versión.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| Opera 102.0.4880.78 | `a06a0b6ae33ca5904210934d2ffa33e1c5c898700bfe0ec670147d33f37843a3` |
| Opera 114.0.5282.222 | `c0714394afbc547bc4ff36ae11ae9100f87b3c7e3791a11b96a5d56197785c38` |
| Opera 122.0.5643.150 | `aec89aee6a68ebf0c5ffad30d0929f9f5208282326c23ddc5941bfe97862240f` |
| Opera 134.0.5954.66 | `7e5eb1e50fd7dfaa825655c29bf1e8e084c1b48c406436d28cd67b2c1f5a0633` |
| Vivaldi 6.2.3105.56 | `ee72458d51fb5ad9cfc2ee80abeecc95b6aa642e06cdc03792740c16ed74efb0` |
| Vivaldi 6.9.3447.55 | `edc907afc1587cfd8534e9fdc0f108de8ff7cf21bf0c023fd923a4e5366e0566` |
| Vivaldi 7.5.3735.74 | `3d7c41c96bc3146ee42df83ff3cb0d8083388c461aedf5bc0a085948ed420057` |
| Vivaldi 8.1.4087.75 | `86d1c660a92cb8fcc37551eebb3179fd3c1c9e515a4b9fabece42f33227722ab` |

## Preguntas frecuentes

**¿Cuál es la última versión de Opera para macOS Catalina?**
Opera 114, con Chromium 128. Nosotros enlazamos la 114.0.5282.222.

**¿Cuál es la última versión de Opera para macOS Big Sur?**
Opera 122. La 123 usa Chromium 139 y ya no abre en macOS 11.

**¿Cuál es la última versión de Vivaldi para macOS Monterey?**
Vivaldi 8.1. Desde la 8.2, de septiembre de 2026, pide macOS 13.

**¿Cuál es la última versión de Vivaldi para macOS Catalina?**
Vivaldi 6.9.3447.55. La 7.0 pide macOS 11.

**¿Son seguras estas versiones?**
Abren, pero no reciben parches de seguridad. En Catalina, Big Sur y Monterey el Firefox actual sí los recibe.

## Fuentes

- [Foro de Opera: la 123 no funciona en Big Sur](https://forums.opera.com/topic/87102/opera-123-0-5669-47-not-running-with-macos-11-7-10-big-sur)
- [Historial de Opera en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/o/opera.rb)
- [Historial de Vivaldi en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/v/vivaldi.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
