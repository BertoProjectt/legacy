# Obsidian en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante · ✅ la actual, adaptada, en Catalina.** El Obsidian de hoy pide **macOS 13**. Instala el último para tu macOS: **se actualiza solo por dentro**.

## Último instalador de Obsidian para cada macOS

| macOS | Último instalador | Descarga oficial |
|---|---|---|
| OS X 10.11 / macOS 10.12 | **1.1.8** | [Obsidian-1.1.8-universal.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.1.8/Obsidian-1.1.8-universal.dmg) |
| macOS 10.13 / 10.14 | **1.5.3** | [Obsidian-1.5.3-universal.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.5.3/Obsidian-1.5.3-universal.dmg) |
| **macOS 10.15 Catalina** | **1.7.7** · o la [1.15 adaptada](../../macos-catalina/obsidian-actual/) ✅ | [Obsidian-1.7.7.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.7.7/Obsidian-1.7.7.dmg) |
| macOS 11 Big Sur | **1.10.6** | [Obsidian-1.10.6.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.10.6/Obsidian-1.10.6.dmg) |
| macOS 12 Monterey | **1.15.1** | [Obsidian-1.15.1.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.15.1/Obsidian-1.15.1.dmg) |
| macOS 13 Ventura o posterior | Actual (1.16.2) | [obsidian.md](https://obsidian.md/download) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** descarga el instalador de tu fila, ábrelo y deja que Obsidian se actualice por dentro. Tus notas son archivos normales: no se pierden ni cambian de formato.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Obsidian de hoy (1.16.2) pide **macOS 13 Ventura**. Aquí está el último instalador que admite cada macOS, de El Capitan a Monterey, y un detalle que ayuda mucho: aunque el instalador sea antiguo, **la app se actualiza sola por dentro**.

| Ficha | |
|---|---|
| Estado | 📚 Abrimos cada instalador y leímos qué macOS pide; no los hemos usado en esos sistemas · ✅ la 1.15 adaptada, probada en Catalina |
| Origen | Descargas oficiales de Obsidian en GitHub |
| Sirve para | Mac Intel y Apple Silicon |
| Mínimo actual | macOS 13 Ventura |
| Revisado | 25 de diciembre de 2026 |

</details>

## Por qué Obsidian tiene dos versiones

En **Ajustes → General** verás dos números:

- **La versión de la app** es la que trae las novedades. Se descarga sola.
- **La versión del instalador** es la «carcasa» (Electron, un Chrome por dentro). Solo cambia si descargas otro `.dmg`, y es la que decide **qué macOS necesitas**.

Por eso un Mac con Mojave puede tener el instalador 1.5.3 y, dentro, una app más nueva. En el foro de Obsidian hay usuarios de High Sierra y Mojave que trabajan así. Tiene un límite: algunas funciones y complementos piden un instalador más nuevo, y entonces Obsidian te lo dice.

## Instalarlo

1. Descarga el `.dmg` de tu fila.
2. Si ya tienes una copia más nueva que no abre, muévela a la Papelera. **No borres tu bóveda**, que es la carpeta con tus notas.
3. Abre el `.dmg` y arrastra **Obsidian** a **Aplicaciones**.
4. Al abrirlo, elige **Abrir carpeta como bóveda** y señala la carpeta de tus notas.

Si aparece el aviso de que hay un instalador nuevo, no lo descargues: el nuevo pide macOS 13.

## En Catalina, la versión actual

El instalador 1.7.7 es la opción sencilla. Si quieres el Electron nuevo, en esta web hay una [guía para adaptar el Obsidian actual a Catalina](../../macos-catalina/obsidian-actual/), probada en un MacBook Pro de 2013.

## Joplin y Logseq, si los usas

Hicimos la misma comprobación con otras dos apps de notas:

| macOS | Joplin | Logseq |
|---|---|---|
| 10.11 / 10.12 | [2.11.11](https://github.com/laurent22/joplin/releases/tag/v2.11.11) | Sin datos |
| 10.13 / 10.14 | [2.14.22](https://github.com/laurent22/joplin/releases/tag/v2.14.22) | [0.10.1](https://github.com/logseq/logseq/releases/tag/0.10.1) |
| 10.15 Catalina | [3.2.13](https://github.com/laurent22/joplin/releases/tag/v3.2.13) | [0.10.9](https://github.com/logseq/logseq/releases/tag/0.10.9) |
| 11 Big Sur | [3.4.10](https://github.com/laurent22/joplin/releases/tag/v3.4.10) | [0.10.14](https://github.com/logseq/logseq/releases/tag/0.10.14) |
| 12 Monterey | Actual (3.7.27) | Actual (2.0.4) |

En Joplin puede haber alguna versión intermedia un poco más nueva que la de la tabla.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| 1.1.8 universal | `7aaf3124260098a3cce006584946cf1425e49571efa85ddc717de8c33cc5ec10` |
| 1.5.3 universal | `0178f3430671c91688f26314d84b0d2b47d17174bb50d34158f5de2738289a56` |
| 1.7.7 | `bf360c4c7d7268ac70d40c0939755dcef2b2413902326c7b34f3cfffdf7180c4` |
| 1.10.6 | `a7fbd87353d7802933a13e3d90f55c39114c419ac48d459a356bdab73c128a8a` |
| 1.15.1 | `e05c7e3e2262b14c965bb246dcb74a30fc9098bd669e42957c4d9f788d04fdf4` |

## Preguntas frecuentes

**¿Cuál es la última versión de Obsidian para macOS Monterey?**
El instalador 1.15.1. Desde el 1.16.2 pide macOS 13 Ventura.

**¿Cuál es la última versión de Obsidian para macOS Big Sur?**
El instalador 1.10.6. El 1.11.4 ya pide macOS 12.

**¿Funciona Obsidian en macOS Catalina?**
Sí. El último instalador oficial es el 1.7.7, y además hemos adaptado y probado la versión 1.15 en Catalina.

**¿Funciona Obsidian en Mojave o High Sierra?**
El instalador 1.5.3 admite macOS 10.13 y 10.14. La app de dentro se sigue actualizando sola, aunque alguna función puede pedir un instalador más nuevo.

**¿Pierdo mis notas si instalo una versión anterior?**
No. Las notas son archivos de texto en una carpeta de tu Mac. Aun así, haz una copia de esa carpeta antes de cambiar de versión.

## Fuentes

- Instaladores oficiales: [versiones de Obsidian en GitHub](https://github.com/obsidianmd/obsidian-releases/releases). El mínimo de cada uno está en el campo `LSMinimumSystemVersion` de su `Info.plist`, leído el 25 de diciembre de 2026.
- [Obsidian: actualizar Obsidian (versión de la app y del instalador)](https://obsidian.md/help/updates)
- [Foro de Obsidian: qué versión va en 10.13.6](https://forum.obsidian.md/t/what-version-of-obsidian-is-compatible-with-osx-10-13-6/79426)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
