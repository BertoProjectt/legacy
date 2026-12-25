# Blender en un Mac antiguo: la última versión para cada macOS e Intel

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** **Blender 4.5 LTS** es el último para un Mac Intel. Aquí tienes cuál abre en tu macOS.

## Última versión de Blender para cada macOS

| macOS | Último Blender en Mac Intel | Notas |
|---|---|---|
| OS X 10.11 El Capitan | **2.79b** | La 2.83 LTS pide 10.12 |
| macOS 10.12 Sierra | **2.83 LTS** |  |
| macOS 10.13 High Sierra | **3.4.1** · [Intel](https://download.blender.org/release/Blender3.4/blender-3.4.1-macos-x64.dmg) | O la 3.3 LTS, con más correcciones |
| macOS 10.14 Mojave | **3.4.1** · [Intel](https://download.blender.org/release/Blender3.4/blender-3.4.1-macos-x64.dmg) | Igual que High Sierra |
| **macOS 10.15 Catalina** | **3.6 LTS** · [carpeta oficial](https://download.blender.org/release/Blender3.6/) | Las 4.1 y posteriores piden 11.2 |
| macOS 11 Big Sur (11.2) | **4.5 LTS** · [Intel](https://download.blender.org/release/Blender4.5/blender-4.5.18-macos-x64.dmg) | En Mac M1: 5.2 LTS |
| macOS 12 Monterey | **4.5 LTS** · [Intel](https://download.blender.org/release/Blender4.5/blender-4.5.18-macos-x64.dmg) | En Mac M1 o M2: 5.2 LTS |
| macOS 13 o posterior | **4.5 LTS** · [Intel](https://download.blender.org/release/Blender4.5/blender-4.5.18-macos-x64.dmg) | En chip Apple: el actual (5.3.1) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, Blender 3.6 LTS. En Big Sur o Monterey con Intel, Blender 4.5 LTS. Ojo también con la gráfica: en un Mac de 2015 o anterior, lee el apartado siguiente.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Blender** funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, y por qué **Blender 4.5 LTS es el último para cualquier Mac Intel**.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Requisitos oficiales de Blender, actuales y de versiones anteriores |
| Mac Intel | Hasta Blender 4.5 LTS: el 5.0 y posteriores son solo para chip Apple |
| Revisado | Diciembre de 2026 |

</details>

## Tu gráfica también cuenta

- **Blender 4.0** dejó las gráficas Intel antiguas: en los Mac con gráfica integrada pide Skylake (más o menos, los de 2016 en adelante). Si el tuyo es anterior y Blender 4 dice *Platform Unsupported* o no abre, usa **Blender 3.6 LTS**, aunque tengas Big Sur o Monterey.
- **Blender 4.3** quitó el render de Cycles por GPU con gráficas AMD e Intel en Mac: desde ahí, Cycles va por procesador. La 4.2 LTS es la última que lo tiene.

## Cómo instalarlo

1. Entra en [download.blender.org/release](https://download.blender.org/release/), que guarda todas las versiones de siempre.
2. Abre la carpeta de tu versión (por ejemplo, `Blender3.6`) y descarga el `.dmg` más nuevo que acabe en `macos-x64` para Intel, o en `macos-arm64` para chip Apple.
3. Abre el `.dmg` y arrastra **Blender** a **Aplicaciones**.
4. Si el Mac dice que no puede abrirlo, clic derecho → **Abrir**.

Puedes tener varias versiones a la vez: cambia el nombre de cada una, por ejemplo `Blender 3.6`.

## Abrir archivos de un Blender más nuevo

Un `.blend` guardado en una versión nueva puede perder cosas al abrirlo en una antigua. Si trabajas con otra gente, acordad la versión o pasad los modelos en **glTF**, **FBX** u **OBJ**.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código, que viene del historial de Homebrew:

| Versión | SHA-256 |
|---|---|
| Blender 3.4.1 (Intel) | `f820d363b74694f2a7a4deca8780ae0dbdce3f312e02cc8234c199ce30bd6c9e` |
| Blender 4.5.18 (Intel) | `3a63826aa6611f00cfbd1dd6d5861af3c59559a45a7c233c53777b10924dee35` |

## Preguntas frecuentes

**¿Cuál es la última versión de Blender para macOS Catalina?**
Blender 3.6 LTS. Blender 4.1 y posteriores piden macOS 11.2.

**¿Cuál es el último Blender para un Mac Intel?**
Blender 4.5 LTS. Desde Blender 5.0 solo hay versión para Mac con chip Apple.

**¿Qué Blender funciona en Mojave o High Sierra?**
Blender 3.4, o la 3.3 LTS si prefieres una versión con más correcciones.

**¿Por qué Blender 4 no abre en mi Mac de 2015?**
Porque Blender 4.0 dejó de admitir las gráficas Intel antiguas. Usa Blender 3.6 LTS.

**¿Dónde se descargan versiones antiguas de Blender?**
En download.blender.org/release, el archivo oficial de Blender, que conserva todas las versiones.

## Fuentes

- Historial de Homebrew: [Blender](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/b/blender.rb)
- [Blender: requirements, current and older versions](https://www.blender.org/download/requirements/)
- [Blender: compatibility changes by version](https://developer.blender.org/docs/release_notes/compatibility/)
- [Blender: removal of macOS Intel builds in 5.0](https://forum.blender.org/t/deprecation-and-removal-of-macos-intel-builds-in-blender-5-0/38835)
- [All Blender versions](https://download.blender.org/release/)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
