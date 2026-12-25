# Steam en un Mac antiguo: qué macOS sigue funcionando y qué hacer si no

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Steam pide hoy **macOS 12**. Aquí tienes qué puedes hacer si el tuyo es anterior.

## Steam en cada macOS

| macOS | ¿Funciona Steam? | Fin del soporte |
|---|---|---|
| OS X 10.7 a 10.10 | ❌ No | 1 de enero de 2019 |
| OS X 10.11 y macOS 10.12 | ❌ No | Antes de 2024 |
| macOS 10.13 High Sierra | ❌ Sin soporte ni actualizaciones | 15 de febrero de 2024 |
| macOS 10.14 Mojave | ❌ Sin soporte ni actualizaciones | 15 de febrero de 2024 |
| **macOS 10.15 Catalina** | ❌ No: Valve dice que el cliente ya no se ejecuta | 15 de febrero de 2025 |
| macOS 11 Big Sur | ❌ No: Valve dice que el cliente ya no se ejecuta | 15 de octubre de 2025 |
| macOS 12 Monterey | ✅ Sí, el Steam actual | Sin fecha anunciada que hayamos encontrado |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** con Monterey, instala el Steam normal. Con Big Sur o anterior, el cliente de Steam ya no tiene soporte y no hay una versión antigua oficial que descargar: el programa se actualiza solo desde los servidores de Valve.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En qué macOS funciona todavía **Steam** (High Sierra, Mojave, Catalina, Big Sur y Monterey), desde qué fecha dejó de funcionar en cada uno y qué puedes hacer con los juegos que ya tienes descargados. Hoy Steam pide **macOS 12 Monterey**.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Páginas de soporte de Steam (Valve) |
| Mínimo actual | macOS 12 Monterey |
| Revisado | Diciembre de 2026 |

</details>

## Por qué dejó de funcionar

La tienda, la biblioteca y el chat de Steam se dibujan con un **Chrome incorporado**. Cuando Chrome deja un macOS, Steam lo deja poco después. Es lo mismo que pasa con [Chrome](../navegadores/), Spotify o Discord.

## Jugar a lo que ya tienes descargado

Los juegos se quedan en tu disco aunque Steam no abra. Algunos no llevan protección de Steam y se abren solos:

1. En el Finder, pulsa **Ir → Ir a la carpeta…** y pega:
   ```
   ~/Library/Application Support/Steam/steamapps/common
   ```
2. Entra en la carpeta del juego y haz doble clic en la app.
3. Si el juego pide Steam, es que lleva su protección y sin el cliente no arranca.

**Antes de tocar nada, haz una copia de esa carpeta** en un disco externo: si la borras, en tu macOS no podrás volver a descargar los juegos.

## Si tu Steam todavía abre

En High Sierra o Mojave Valve avisó de que podía seguir abriendo un tiempo, sin garantías. Si es tu caso, no lo desinstales ni lo muevas, y copia tus juegos y partidas cuanto antes.

Tu cuenta y tus compras no se pierden: entra en [store.steampowered.com](https://store.steampowered.com) con [un navegador que funcione en tu macOS](../navegadores/) para ver tu biblioteca, comprar o gestionar la cuenta.

## Juegos de 32 bits

macOS Catalina quitó las apps de 32 bits, así que muchos juegos antiguos de Steam para Mac solo abren en **Mojave o anterior**. Si juegas a esos, conserva Mojave.

## Preguntas frecuentes

**¿Funciona Steam en macOS Catalina?**
No. Valve dejó de dar soporte a macOS 10.15 el 15 de febrero de 2025 y avisó de que el cliente ya no se ejecutaría en ese sistema.

**¿Funciona Steam en macOS Big Sur?**
No. El soporte terminó el 15 de octubre de 2025. Steam pide ahora macOS 12 Monterey o posterior.

**¿Hay una versión antigua de Steam para Mac?**
Valve no publica instaladores antiguos: el cliente se actualiza solo. No descargues versiones de otras webs, porque ahí escribes la contraseña de tu cuenta.

**¿Pierdo mis juegos si Steam no abre?**
No pierdes las compras. Los juegos descargados siguen en la carpeta steamapps/common, y los que no llevan protección de Steam se abren con doble clic.

**¿Steam funciona en macOS Monterey?**
Sí. macOS 12 es el mínimo que pide el Steam actual.

## Fuentes

- [Steam Support: macOS 11](https://help.steampowered.com/en/faqs/view/659D-A19E-018A-81A6)
- [Steam Support: macOS 10.15](https://help.steampowered.com/en/faqs/view/736A-892E-4F03-CA38)
- [Steam Support: macOS 10.13 and 10.14](https://help.steampowered.com/en/faqs/view/743F-2E0E-C9A5-C375)
- [MacRumors: Steam requires macOS 12 from October 15, 2025](https://www.macrumors.com/2025/08/06/steam-client-requires-macos-12-october-15/)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
