# Microsoft Edge en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Edge pide **macOS 13** desde la versión 151. Aquí tienes la última para tu macOS y cómo volver a ella.

## Última versión de Microsoft Edge para cada macOS

| macOS | Último Edge | Descarga de Microsoft |
|---|---|---|
| OS X 10.11 / macOS 10.12 | 103 | Sin enlace comprobado |
| macOS 10.13 / 10.14 | **116.0.1938.81** | [.pkg](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/c88cf1ac-b566-4541-b160-048cb0fefadc/MicrosoftEdge-116.0.1938.81.pkg) |
| **macOS 10.15 Catalina** | **128.0.2739.79** | [.pkg](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/28b1932d-413c-4868-b79f-f72482800efb/MicrosoftEdge-128.0.2739.79.pkg) |
| macOS 11 Big Sur | **138.0.3351.121** | [Descargar](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/157da964-2596-4b50-a0fb-b959727db5ae/MicrosoftEdge-138.0.3351.121.dmg) |
| macOS 12 Monterey | **150.0.4078.105** | [Descargar](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/91f7c352-7e04-44c0-bafe-101ee6d44bba/MicrosoftEdge-150.0.4078.105.dmg) |
| macOS 13 Ventura o posterior | Actual | [microsoft.com/edge](https://www.microsoft.com/edge/download) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** si Edge ha dejado de abrir, se ha actualizado a una versión que tu macOS no admite. Instala encima la de tu fila. Como volverá a buscar actualizaciones, para el día a día te irá mejor un [Firefox con parches](../navegadores/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Edge pide **macOS 13 Ventura** desde la versión 151. Hay usuarios de Monterey a los que **se les actualizó solo y dejó de abrir**. Aquí está la última versión de Edge para **High Sierra, Mojave, Catalina, Big Sur y Monterey** y cómo volver a ella.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: Big Sur y Monterey según Microsoft; Catalina y anteriores, según Chromium y el historial de Homebrew |
| Origen | Servidor de descargas de Microsoft |
| Mínimo actual | macOS 13 Ventura (desde Edge 151) |
| Revisado | 25 de diciembre de 2026 |

</details>

## Edge se ha actualizado y ya no abre

Le pasa a gente con Monterey desde el verano de 2026: el actualizador de Edge instaló la 151 o la 152 sin comprobar el macOS. Para arreglarlo:

1. Descarga la versión de tu fila.
2. Arrastra la copia de **Microsoft Edge** que no abre a la Papelera. Tus favoritos no se borran: están en `~/Library/Application Support/Microsoft Edge`. Haz antes una copia de esa carpeta.
3. Instala la versión descargada y ábrela.
4. Activa la sincronización con tu cuenta de Microsoft, o exporta los favoritos a un archivo, por si vuelve a pasar.

**Aviso:** Edge puede volver a actualizarse solo. En el [hilo del foro de Microsoft](https://learn.microsoft.com/en-us/answers/questions/5988994/microsoft-edge-auto-updates-to-151-152-on-macos-12) un usuario lo frenó bloqueando las carpetas del actualizador. No lo ponemos como paso porque no lo hemos probado.

## Por qué deja de funcionar

Edge está hecho con **Chromium**, igual que Chrome, y abandona cada macOS a la vez. Microsoft lo publica así: macOS 11 tuvo soporte de Edge 129 a 138 y macOS 12, de Edge 139 a 150. Una versión congelada **no recibe parches de seguridad**.

## Pasar tus favoritos a Firefox

En Firefox: **Archivo → Importar desde otro navegador… → Microsoft Edge**. Copia favoritos, historial y contraseñas. En Catalina, Big Sur y Monterey todavía se instala el Firefox actual; en Sierra, High Sierra y Mojave, el 115 ESR.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| 116.0.1938.81 | `98fd52cbf1c290914b85339853056643cdf8cc114b1c630fa119d3394c00d49f` |
| 128.0.2739.79 | `8bcdd29a37414136e46860acb6c151d3ae1f9ef1ee62464a0d00a7eda71b5e29` |
| 138.0.3351.121 | `0dd83f8a8e7840a82bda170da48114364060e4287abfdbf006b56d35e2e9685d` |
| 150.0.4078.105 | `ad068a173f76c3f0b9183418fdda344fde7e61fe369416fdb307c502b01bf5d1` |

## Preguntas frecuentes

**¿Por qué Microsoft Edge no abre en macOS Monterey?**
Porque se ha actualizado a la versión 151 o posterior, que pide macOS 13. La última para Monterey es la 150: instálala encima.

**¿Cuál es la última versión de Edge para macOS Big Sur?**
La 138. Según Microsoft, macOS 11 tuvo soporte de Edge 129 a Edge 138.

**¿Cuál es la última versión de Edge para macOS Catalina?**
La 128, porque Chromium 129 ya pide macOS 11.

**¿Pierdo los favoritos al instalar una versión anterior?**
No deberías: están en una carpeta aparte de tu usuario. Haz una copia antes, porque un Edge antiguo puede no abrir un perfil creado por uno más nuevo.

**¿Es seguro seguir con Edge 150 en Monterey?**
Funciona, pero ya no recibe parches. Para el banco o las compras es más seguro el Firefox actual, que sigue admitiendo Monterey.

## Fuentes

- [Microsoft: sistemas compatibles con Edge](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-supported-operating-systems)
- [Foro de Microsoft: Edge se actualiza a la 151/152 en Monterey y no abre](https://learn.microsoft.com/en-us/answers/questions/5988994/microsoft-edge-auto-updates-to-151-152-on-macos-12)
- [Historial de Edge en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/m/microsoft-edge.rb): versiones, enlaces y SHA-256

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
