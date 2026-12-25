# Signal Desktop en un Mac antiguo: qué funciona en cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante · ✅ la actual, adaptada, en Catalina.** Signal pide **macOS 13** y sus versiones antiguas **caducan**. Aquí tienes qué opción te queda.

## Signal Desktop en cada macOS

| macOS | Última versión que lo admitía | ¿Sigue conectando? |
|---|---|---|
| macOS 10.13 / 10.14 | 6.41.0 (diciembre de 2023) | ❌ Caducada |
| **macOS 10.15 Catalina** | 7.30.0 (octubre de 2024) | ❌ Caducada · ✅ [Signal 8.38 adaptado](../../macos-catalina/signal-actual/) |
| macOS 11 Big Sur | 7.71.0 (septiembre de 2025) | ❌ Caducada · ❔ el método de Catalina debería servir |
| macOS 12 Monterey | 8.27.0 (septiembre de 2026) | ❌ Caducada desde mediados de diciembre de 2026 · ❔ el método de Catalina debería servir |
| macOS 13 Ventura o posterior | Actual | ✅ Sí, desde [signal.org](https://signal.org/download/) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** con Ventura o posterior, instala el Signal normal. En Catalina, adapta el actual con nuestra guía. En los demás, sigue con Signal en el móvil: tus mensajes no se pierden.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Signal Desktop pide **macOS 13 Ventura** desde septiembre de 2026. Y aquí no sirve quedarse en una versión vieja: **las versiones de Signal caducan** y dejan de conectar. Te contamos cuál fue la última para cada macOS y qué opción queda.

| Ficha | |
|---|---|
| Estado | 📚 Mínimos leídos en el código de Signal · ✅ el adaptado, probado en Catalina hasta vincular el móvil |
| Mínimo actual | macOS 13 Ventura (desde la 8.28.0) |
| Caducidad | 60 días por versión en las actuales, según su código |
| Revisado | 25 de diciembre de 2026 |

</details>

## Por qué no basta con guardar un Signal antiguo

Cada versión de Signal lleva dentro una **fecha de caducidad**. En el código de la 8.27.0, la última para Monterey, eran 91 días; en el de la 8.39 son **60**. Cuando pasa, la app avisa de que está caducada y deja de enviar y recibir hasta que la actualices. Lo hacen por seguridad, para que nadie hable con cifrado viejo.

Por eso en esta página no enlazamos instaladores antiguos: los descargarías para nada.

## Qué cambió en cada salto

Signal está hecho con **Electron**, que lleva un Chrome dentro. Estos son los saltos, leídos en el archivo `package.json` de cada versión:

| Versión de Signal | Electron | macOS que pide |
|---|---|---|
| 6.42.0 | 27 | macOS 10.15 |
| 7.31.0 | 33 | macOS 11 |
| 7.72.0 | 38 | macOS 12, por su Electron |
| 8.28.0 | 44 | macOS 13 |

## En Catalina, el Signal actual

La [guía de Signal actual en Catalina](../../macos-catalina/signal-actual/) descarga el Signal oficial, comprueba su firma y lo adapta en tu Mac. Está probada en un MacBook Pro de 2013. Como cada versión caduca, hay que repetir el proceso de vez en cuando.

En Big Sur y Monterey al Signal actual le faltan menos funciones que en Catalina, así que el método debería servir. [El prompt para adaptar](../adaptar/) le explica el trabajo a tu asistente de IA.

## Tus mensajes

La copia principal está en el móvil. La del Mac está en `~/Library/Application Support/Signal`. No borres esa carpeta: si más adelante vuelves a usar Signal en ese Mac, puede reutilizarla.

## Preguntas frecuentes

**¿Funciona Signal en macOS Monterey?**
La versión actual no: desde la 8.28.0 pide macOS 13. La última para Monterey fue la 8.27.0, de septiembre de 2026, que caducó a los 91 días.

**¿Funciona Signal en macOS Catalina?**
El oficial no. Con la guía de esta web, el Signal 8.38 funciona en Catalina hasta vincular el móvil; no hemos probado las llamadas.

**¿Por qué Signal dice que mi versión ha caducado?**
Porque cada versión tiene fecha de caducidad. Hay que instalar una más nueva, y la nueva puede pedir un macOS que tú no tienes.

**¿Puedo cambiar la fecha del Mac para que no caduque?**
No lo recomendamos: con la fecha mal fallan las páginas web seguras y otras apps.

**¿Pierdo mis chats si Signal deja de abrir en el Mac?**
No. Los tienes en el móvil, que es el dispositivo principal.

## Fuentes

- [Código de Signal Desktop 8.28.0: macOS mínimo y Electron](https://github.com/signalapp/Signal-Desktop/blob/v8.28.0/package.json)
- [Código de Signal Desktop 8.39.3: caducidad de cada versión](https://github.com/signalapp/Signal-Desktop/blob/v8.39.3/ts/util/buildExpiration.std.ts)
- [Historial de Signal en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/s/signal.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
