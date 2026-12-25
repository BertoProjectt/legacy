# Brave en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante · ✅ la actual, adaptada, en Catalina.** El Brave de hoy pide **macOS 13**. Aquí tienes el último instalador oficial para tu macOS.

## Última versión de Brave para cada macOS

| macOS | Último Brave | Chromium que lleva | Recibe parches |
|---|---|---|---|
| OS X 10.11 / macOS 10.12 | **[1.41.100](https://github.com/brave/brave-browser/releases/download/v1.41.100/Brave-Browser-universal.dmg)** | 103 | No, desde 2022 |
| macOS 10.13 / 10.14 | **[1.57.64](https://github.com/brave/brave-browser/releases/download/v1.57.64/Brave-Browser-universal.dmg)** | 116 | No, desde 2023 |
| **macOS 10.15 Catalina** | **[1.69.168](https://github.com/brave/brave-browser/releases/download/v1.69.168/Brave-Browser-universal.dmg)** · o el [1.101 adaptado](../../macos-catalina/brave-actual/) ✅ | 128 | No, desde 2024 |
| macOS 11 Big Sur | **[1.80.125](https://github.com/brave/brave-browser/releases/download/v1.80.125/Brave-Browser-universal.dmg)** | 138 | No, desde 2025 |
| macOS 12 Monterey | **[1.92.144](https://github.com/brave/brave-browser/releases/download/v1.92.144/Brave-Browser-universal.dmg)** | 150 | No, desde julio de 2026 |
| macOS 13 Ventura o posterior | Actual, desde [brave.com](https://brave.com/download/) | 159 | Sí |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** descarga el instalador de tu fila si quieres seguir con Brave y sus marcadores. Para el banco y las compras, usa mejor un [Firefox con parches](../navegadores/), porque estos Brave ya no reciben arreglos de seguridad.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Brave de hoy pide **macOS 13 Ventura**. Aquí está la última versión para cada macOS, de **El Capitan a Monterey**. **Brave conserva en GitHub todos sus instaladores**, así que puedes descargar el que te toca.

| Ficha | |
|---|---|
| Estado | 📚 De El Capitan a Mojave, mínimo leído en el archivo oficial; el resto, según Brave y Homebrew · ✅ el adaptado, probado en Catalina |
| Origen | Instaladores universales oficiales de Brave en GitHub |
| Sirve para | Mac Intel y Apple Silicon |
| Mínimo actual | macOS 13 Ventura |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalarlo sin perder tus datos

1. En **brave://settings/braveSync** comprueba si tienes la sincronización activada, o exporta los marcadores desde **brave://bookmarks**.
2. Descarga el `.dmg` de tu fila y ábrelo.
3. Arrastra **Brave Browser** a **Aplicaciones** y acepta reemplazar.
4. Ábrelo y mira la versión en **Brave → Acerca de Brave**.

**Si vienes de una versión más nueva**, Brave puede negarse a abrir tu perfil porque lo creó un Brave posterior. No borres la carpeta del perfil: haz una copia de `~/Library/Application Support/BraveSoftware` y empieza con un perfil limpio.

## Por qué Brave deja de actualizarse

Brave está hecho con **Chromium**, la base de Chrome. Cuando Chromium abandona un macOS, Brave lo abandona a la vez: con Chromium 117 cayeron High Sierra y Mojave, con el 129 Catalina, con el 139 Big Sur y con el 151 Monterey. Brave lo confirma en su ayuda: la 1.80.125, con Chromium 138, es la última para Big Sur.

## En Catalina, el Brave actual

Con el método de esta web se puede tener el **Brave 1.101 en Catalina**: descarga el oficial y lo adapta en tu Mac. Está probado en un MacBook Pro de 2013, funciona sin aceleración gráfica y hay que repetirlo para recibir los parches. [Ver la guía de Brave actual](../../macos-catalina/brave-actual/).

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| 1.41.100 | `f6aa4601bf65d744af99546c75c11e5285833fb808cdd58e28eb89c99e202b8d` |
| 1.57.64 | `0e39525bd5cdf6eb83c24c2d6443ad996f09b0c9b5325ffa3411e5bc5a860280` |
| 1.69.168 | `15cdcb7e1782b2e622086179239351d270d325d48a08297581b60df2d9b777fb` |
| 1.80.125 | `3f47fec01e95f5a0c7a588adc3bd8dbb56a81679410255879cae45549c47c06f` |
| 1.92.144 | `d093e567903efb60b9606d1796066883e29383847e2672fe341361d66434785c` |

## Preguntas frecuentes

**¿Cuál es la última versión de Brave para macOS Big Sur?**
La 1.80.125, con Chromium 138. Lo dice la propia ayuda de Brave.

**¿Cuál es la última versión de Brave para macOS Monterey?**
La 1.92.144, con Chromium 150. La 1.93, de julio de 2026, ya pide macOS 13.

**¿Cuál es la última versión de Brave para macOS Catalina?**
La oficial es la 1.69.168. También puedes adaptar la actual en tu Mac con la guía de esta web.

**¿Funciona Brave en Mojave o High Sierra?**
Sí, la 1.57.64. Es de septiembre de 2023 y no recibe parches de seguridad.

**¿Dónde están las versiones antiguas de Brave?**
En la página de versiones de Brave en GitHub, que es la oficial. No hace falta descargarlas de otras webs.

## Fuentes

- [Versiones de Brave en GitHub](https://github.com/brave/brave-browser/releases), con su SHA-256
- [Brave: cambios en los requisitos de macOS](https://support.brave.app/hc/en-us/articles/18347246446733-Changes-to-macOS-desktop-browser-requirements)
- [Historial de Brave en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/b/brave-browser.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
