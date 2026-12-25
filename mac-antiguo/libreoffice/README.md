# LibreOffice en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ LibreOffice 25.8.7 probado en Catalina · 📚 el resto, según su código.** La última LibreOffice para cada macOS, desde **El Capitan**, con su descarga oficial.

## Última versión de LibreOffice para cada macOS

| macOS | Última LibreOffice | Desde qué versión ya no |
|---|---|---|
| OS X 10.11 El Capitan | **7.2.7** | 7.3 pide 10.12 |
| macOS 10.12 Sierra | **7.3.7** | 7.4 pide 10.13 |
| macOS 10.13 High Sierra | **7.4.7** | 7.5 pide 10.14 |
| macOS 10.14 Mojave | **7.5.9** | 7.6 pide 10.15 |
| **macOS 10.15 Catalina** | **25.8.7** ✅ probado | 26.2 pide macOS 11 |
| macOS 11 Big Sur | La actual (26.8) | — |
| macOS 12 Monterey | La actual (26.8) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**¿Tienes licencia de Microsoft Office?** Mira [el último Office (Word, Excel, PowerPoint) para tu macOS](../office/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué versión de **LibreOffice** (Writer, Calc, Impress) es la última que funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, sacada del código fuente oficial de LibreOffice, y cómo descargarla de su archivo oficial sin actualizar macOS.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ 25.8.7.3 probado en Catalina (abre, crea y exporta a PDF) |
| Origen | `configure.ac` de cada rama de [LibreOffice/core](https://github.com/LibreOffice/core) (la versión mínima de macOS con la que se compila), leído en diciembre de 2026 |
| Descarga | Archivo oficial de The Document Foundation: `downloadarchive.documentfoundation.org/libreoffice/old/` |
| Seguridad | Las versiones antiguas no reciben parches: cuidado con documentos de origen desconocido |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Por qué la descarga de la web no abre

La web de LibreOffice ofrece siempre la versión actual. Desde la **26.2** (febrero de 2026), LibreOffice para Mac pide **macOS 11 Big Sur**; antes, cada versión fue subiendo el mínimo: 7.3 dejó El Capitan, 7.4 Sierra, 7.5 High Sierra y 7.6 Mojave. En un Mac más antiguo, la app nueva no abre o el sistema dice que necesita una versión más reciente de macOS.

## Cómo descargar la versión de tu macOS

Todas las versiones antiguas siguen en el archivo oficial de The Document Foundation, firmadas y notarizadas:

1. Entra en `https://downloadarchive.documentfoundation.org/libreoffice/old/` y abre la carpeta de tu versión:

   | macOS | Carpeta |
   |---|---|
   | El Capitan | `7.2.7.2/mac/x86_64/` |
   | Sierra | `7.3.7.2/mac/x86_64/` |
   | High Sierra | `7.4.7.2/mac/x86_64/` |
   | Mojave | `7.5.9.2/mac/x86_64/` |
   | Catalina ✅ | `25.8.7.3/mac/x86_64/` (archivo `LibreOffice_25.8.7.3_MacOS_x86-64.dmg`, 311 MB) |

2. Descarga el `.dmg` (no el `langpack` ni el `helppack`; esos son opcionales, para el idioma de la interfaz y la ayuda sin conexión).
3. Antes de instalar, comprueba la firma:
   ```bash
   codesign -dv --verbose=2 /Volumes/LibreOffice/LibreOffice.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
   spctl -a -vv -t exec /Volumes/LibreOffice/LibreOffice.app
   ```
   Debe decir **Developer ID Application: The Document Foundation (7P5S3ZLCN7)** y `accepted`, `source=Notarized Developer ID`.
4. Arrastra LibreOffice a Aplicaciones, como siempre. Si ya tenías una versión anterior, se reemplaza y tus ajustes se mantienen.

**Lo que vimos en Catalina con 25.8.7.3:** `LSMinimumSystemVersion` 10.15.0, firma y notarización correctas, la interfaz abre sin errores y convierte documentos a PDF. El primer arranque tarda cerca de un minuto porque crea el perfil; los siguientes son normales.

## Preguntas frecuentes

**¿Cuál es la última versión de LibreOffice para Catalina?**
La 25.8.7 (25.8.7.3). Desde la 26.2, LibreOffice pide macOS 11 Big Sur. La probamos en un MacBook Pro de 2013 con macOS 10.15.7.

**¿Cuál es la última LibreOffice para Mojave o High Sierra?**
La 7.5.9 en Mojave y la 7.4.7 en High Sierra, según el código fuente de LibreOffice. No las hemos probado en esos sistemas.

**¿Y para El Capitan o Sierra?**
La 7.2.7 en El Capitan y la 7.3.7 en Sierra. Las dos están en el archivo oficial de The Document Foundation.

**¿Dónde descargo una versión antigua de LibreOffice de forma segura?**
Del archivo oficial, downloadarchive.documentfoundation.org/libreoffice/old/. Comprueba la firma con codesign: debe ser de The Document Foundation (7P5S3ZLCN7).

**¿Es seguro usar una LibreOffice antigua?**
Para tus propios documentos, sí. Las versiones antiguas no reciben parches de seguridad, así que ten cuidado con documentos que te mande gente desconocida.

## Fuentes

- [configure.ac de LibreOffice/core](https://github.com/LibreOffice/core/blob/libreoffice-25-8/configure.ac): valor por defecto de `with_macosx_version_min_required` en cada rama (10.10 en 7.2, 10.12 en 7.3, 10.13 en 7.4, 10.14 en 7.5, 10.15 de 7.6 a 25.8, 11.0 desde 26.2)
- Etiquetas de versión de LibreOffice/core para la última de cada serie (7.2.7.2, 7.3.7.2, 7.4.7.2, 7.5.9.2, 25.8.7.3)
- Comprobado aquí: LibreOffice 25.8.7.3 en macOS 10.15.7 (firma, notarización, `LSMinimumSystemVersion`, apertura y exportación a PDF), diciembre de 2026
