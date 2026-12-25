# Minecraft Java en un Mac antiguo: qué versión elegir en cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Si puedes jugar a **Minecraft Java** en tu macOS y qué versión elegir si la actual no arranca.

## Minecraft Java en cada macOS

| macOS | Lanzador | Juego actual (26.4.1) |
|---|---|---|
| macOS 10.14 Mojave o anterior | ❌ Ya no recibe actualizaciones | ❌ Por debajo del mínimo |
| **macOS 10.15 Catalina** | ✅ Es su mínimo | ❔ Por debajo del mínimo: puede arrancar, sin garantía |
| macOS 11 Big Sur | ✅ | ❔ Por debajo del mínimo: puede arrancar, sin garantía |
| macOS 12 Monterey | ✅ | ✅ Es el mínimo, si la gráfica es compatible con Vulkan 1.3 |
| macOS 14 o posterior | ✅ | ✅ Lo recomendado |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** el lanzador se instala desde Catalina. La versión actual del juego pide macOS 12, pero Mojang dice que en equipos por debajo del mínimo «debería arrancar», sin prometer rendimiento. Si no arranca o va a tirones, elige en el mismo lanzador una versión anterior a la 26.1.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Si puedes jugar a **Minecraft: Java Edition** en **High Sierra, Mojave, Catalina, Big Sur y Monterey**, qué pide el lanzador, qué pide el juego y qué versión elegir si la actual no arranca. Datos de Mojang.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Requisitos de Minecraft y archivos oficiales de versiones de Mojang |
| Mínimo del lanzador | macOS 10.15 |
| Mínimo del juego | macOS 12 y gráfica con Vulkan 1.3 (desde el 21 de julio de 2026) |
| Revisado | Diciembre de 2026 |

</details>

## Elegir una versión más antigua del juego

El lanzador oficial deja jugar a cualquier versión publicada. No hace falta descargar nada de otra web.

1. Descarga el lanzador desde [minecraft.net](https://www.minecraft.net/download) y entra con tu cuenta.
2. En **Minecraft: Java Edition**, abre la pestaña **Instalaciones** y pulsa **Nueva instalación**.
3. En **Versión**, elige una de la tabla de abajo y guarda.
4. Pulsa **Jugar** en esa instalación. El lanzador baja solo la versión de Java que necesita.

Para jugar en un servidor, tu versión tiene que ser una de las que admite ese servidor. Y no abras un mundo de una versión nueva con una más antigua: haz antes una copia, porque se puede estropear.

## Qué Java usa cada versión

Cuanto más antiguo es el Java, más fácil es que funcione en un macOS antiguo. Esta tabla sale de los archivos oficiales de Mojang:

| Versión de Minecraft | Java |
|---|---|
| 1.0 a 1.16.5 | 8 |
| 1.17 y 1.17.1 | 16 |
| 1.18 a 1.20.4 | 17 |
| 1.20.5 hasta antes de la 26.1 | 21 |
| 26.1 a 26.4.1 (la actual) | 25 |

Prueba de abajo arriba: la actual, después una con Java 21, después la **1.20.4** (Java 17) y, si nada arranca, la **1.16.5** (Java 8).

## Si va a tirones

- En **Opciones → Gráficos**, baja la distancia de renderizado a 6–8 y pon los gráficos en rápidos.
- Juega en ventana pequeña: en una pantalla Retina el juego dibuja muchos más puntos.
- Cierra el navegador. En un Mac con 4 u 8 GB de memoria se nota.

## Preguntas frecuentes

**¿Funciona Minecraft en macOS Catalina?**
El lanzador sí: macOS 10.15 es su mínimo. La versión actual del juego pide macOS 12; Mojang dice que en equipos por debajo debería arrancar, sin garantía. Si falla, elige una versión anterior en el lanzador.

**¿Funciona Minecraft en Mojave o High Sierra?**
El lanzador ya no recibe actualizaciones por debajo de macOS 10.15, así que no hay una forma admitida.

**¿Qué versión de Minecraft elijo en un Mac antiguo?**
Prueba primero la actual. Si no arranca, una con Java 21 (desde la 1.20.5 hasta antes de la 26.1), luego la 1.20.4 y por último la 1.16.5.

**¿Tengo que instalar Java en el Mac?**
No. El lanzador oficial descarga la versión de Java que necesita cada versión del juego.

**¿Y Minecraft Bedrock?**
No hay versión de Bedrock para Mac. En un Mac se juega a Java Edition.

## Fuentes

- [Minecraft: requisitos del lanzador](https://help.minecraft.net/hc/en-us/articles/42090028703245)
- [Minecraft: requisitos nuevos de Java Edition, julio de 2026](https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements)
- [Minecraft: página de la tienda, con los mínimos](https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc)
- [Mojang: lista oficial de versiones](https://launchermeta.mojang.com/mc/game/version_manifest_v2.json)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
