# LibreOffice en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ la 25.8.7 funciona en Catalina · 📚 el resto, según su código.** La web de LibreOffice solo ofrece la versión actual, que pide macOS 11. **Descarga aquí la de tu macOS**, gratis y del archivo oficial.

## Última versión de LibreOffice para cada macOS

| macOS | Última LibreOffice | Descarga oficial (Intel) | En español | Motivo |
|---|---|---|---|---|
| OS X 10.11 El Capitan | **7.2.7** | [Descargar](https://downloadarchive.documentfoundation.org/libreoffice/old/7.2.7.2/mac/x86_64/LibreOffice_7.2.7.2_MacOS_x86-64.dmg) (285 MB) | [Idioma](https://downloadarchive.documentfoundation.org/libreoffice/old/7.2.7.2/mac/x86_64/LibreOffice_7.2.7.2_MacOS_x86-64_langpack_es.dmg) | La 7.3 pide macOS 10.12 |
| macOS 10.12 Sierra | **7.3.7** | [Descargar](https://downloadarchive.documentfoundation.org/libreoffice/old/7.3.7.2/mac/x86_64/LibreOffice_7.3.7.2_MacOS_x86-64.dmg) (288 MB) | [Idioma](https://downloadarchive.documentfoundation.org/libreoffice/old/7.3.7.2/mac/x86_64/LibreOffice_7.3.7.2_MacOS_x86-64_langpack_es.dmg) | La 7.4 pide macOS 10.13 |
| macOS 10.13 High Sierra | **7.4.7** | [Descargar](https://downloadarchive.documentfoundation.org/libreoffice/old/7.4.7.2/mac/x86_64/LibreOffice_7.4.7.2_MacOS_x86-64.dmg) (308 MB) | [Idioma](https://downloadarchive.documentfoundation.org/libreoffice/old/7.4.7.2/mac/x86_64/LibreOffice_7.4.7.2_MacOS_x86-64_langpack_es.dmg) | La 7.5 pide macOS 10.14 |
| macOS 10.14 Mojave | **7.5.9** | [Descargar](https://downloadarchive.documentfoundation.org/libreoffice/old/7.5.9.2/mac/x86_64/LibreOffice_7.5.9.2_MacOS_x86-64.dmg) (317 MB) | [Idioma](https://downloadarchive.documentfoundation.org/libreoffice/old/7.5.9.2/mac/x86_64/LibreOffice_7.5.9.2_MacOS_x86-64_langpack_es.dmg) | La 7.6 pide macOS 10.15 |
| **macOS 10.15 Catalina** | **25.8.7** | [Descargar](https://downloadarchive.documentfoundation.org/libreoffice/old/25.8.7.3/mac/x86_64/LibreOffice_25.8.7.3_MacOS_x86-64.dmg) (311 MB) | [Idioma](https://downloadarchive.documentfoundation.org/libreoffice/old/25.8.7.3/mac/x86_64/LibreOffice_25.8.7.3_MacOS_x86-64_langpack_es.dmg) | La 26.2 pide macOS 11 |
| macOS 11 Big Sur o posterior | Actual (26.8.4) | [libreoffice.org](https://www.libreoffice.org/download/) | En la misma página | — |

**En resumen:** en Catalina, LibreOffice 25.8.7; en Mojave, la 7.5.9; en High Sierra, la 7.4.7. Abren y guardan documentos de Word, Excel y PowerPoint. Descarga la app y, si la quieres en español, también el archivo de idioma de tu fila.

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**¿Tienes licencia de Microsoft Office?** Mira [el último Office (Word, Excel, PowerPoint) para tu macOS](../office/).

<details class="ficha" markdown="1">
<summary>Más apps para tu macOS</summary>

[Navegadores](../navegadores/) · [Spotify](../spotify/) · [Safari](../safari/) · [WhatsApp](../whatsapp/) · [Office](../office/) · [Discord](../discord/) · [Zoom](../zoom/) · [ChatGPT en Mac Intel](../chatgpt-intel/) · [Photoshop](../photoshop/) · [Microsoft Teams](../teams/) · [Slack](../slack/) · [Steam](../steam/) · [Minecraft](../minecraft/) · [OBS Studio](../obs/) · [VLC](../vlc/) · [Notion](../notion/) · [1Password y Bitwarden](../1password-bitwarden/) · [Dropbox y Google Drive](../dropbox-google-drive/) · [todas las demás](../).

</details>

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

## Instalar LibreOffice en tu Mac

1. Descarga el `.dmg` de tu macOS con el enlace de la tabla. Es el archivo oficial de The Document Foundation, que guarda todas las versiones.
2. Ábrelo y arrastra **LibreOffice** a **Aplicaciones**. Si ya tenías una versión anterior, se reemplaza y tus ajustes se mantienen.
3. Abre LibreOffice una vez y ciérralo. El primer arranque tarda cerca de un minuto.
4. Para tenerlo en español, descarga el archivo **Idioma** de tu misma fila, ábrelo y haz doble clic en **LibreOffice Language Pack**. La app y el idioma tienen que ser de la misma versión.
5. Si LibreOffice te avisa de una versión nueva, no la instales: pide un macOS más reciente.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, pega esto en la Terminal:

```bash
shasum -a 256 ~/Downloads/LibreOffice_*.dmg
```

Tiene que salir el código de tu versión, que es el que publica LibreOffice junto a cada descarga:

| Versión | SHA-256 |
|---|---|
| 7.2.7.2 | `9e6215ff612885aa610bb90248d75dc1299b0e45fa80ced862380999381bc16e` |
| 7.3.7.2 | `a239af496b737655032196d0029d57e7bfdf0bddafa73af596bbfba590fec18a` |
| 7.4.7.2 | `c8ae0cbaa043b30718a4ac0ca93369e887fe6a46bb3618cea054bffaafd8b8e2` |
| 7.5.9.2 | `1589115224a9741c046c0052fad2f9afded06b11aaaf9db62e112ab6783b1aab` |
| 25.8.7.3 | `110439f207b5e420d7c8e441180c8374431761d549a1c14b584045ac56cd71c5` |

También puedes comprobar la firma, con el `.dmg` abierto:

```bash
codesign -dv --verbose=2 /Volumes/LibreOffice/LibreOffice.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
spctl -a -vv -t exec /Volumes/LibreOffice/LibreOffice.app
```

Debe decir **Developer ID Application: The Document Foundation (7P5S3ZLCN7)** y `accepted`, `source=Notarized Developer ID`.

**Lo que vimos en Catalina con 25.8.7.3:** `LSMinimumSystemVersion` 10.15.0, firma y notarización correctas, la interfaz abre sin errores y convierte documentos a PDF. El primer arranque tarda cerca de un minuto porque crea el perfil; los siguientes son normales.

## Preguntas frecuentes

**¿Cuál es la última versión de LibreOffice para Catalina?**
La 25.8.7 (25.8.7.3). Desde la 26.2, LibreOffice pide macOS 11 Big Sur. La probamos en un MacBook Pro de 2013 con macOS 10.15.7.

**¿Cuál es la última LibreOffice para Mojave o High Sierra?**
La 7.5.9 en Mojave y la 7.4.7 en High Sierra, según el código fuente de LibreOffice. Las dos se descargan del archivo oficial con los enlaces de la tabla.

**¿Y para El Capitan o Sierra?**
La 7.2.7 en El Capitan y la 7.3.7 en Sierra. Las dos están en el archivo oficial de The Document Foundation.

**¿Dónde descargo una versión antigua de LibreOffice de forma segura?**
Del archivo oficial, downloadarchive.documentfoundation.org/libreoffice/old/. Comprueba la firma con codesign: debe ser de The Document Foundation (7P5S3ZLCN7).

**¿LibreOffice abre archivos de Word y Excel?**
Sí. Abre y guarda documentos de Word (.docx), Excel (.xlsx) y PowerPoint (.pptx). Es gratis y no pide cuenta.

**¿Cómo pongo LibreOffice en español?**
Instala primero la app y después el paquete de idioma español de la misma versión, que está en la tabla de esta página.

**¿Qué LibreOffice descargo en Big Sur, Monterey o Ventura?**
La actual, desde libreoffice.org. La 26.8 pide macOS 11 o posterior.

**¿Es seguro usar una LibreOffice antigua?**
Para tus propios documentos, sí. Las versiones antiguas no reciben parches de seguridad, así que ten cuidado con documentos que te mande gente desconocida.

## Fuentes

- [configure.ac de LibreOffice/core](https://github.com/LibreOffice/core/blob/libreoffice-25-8/configure.ac): valor por defecto de `with_macosx_version_min_required` en cada rama (10.10 en 7.2, 10.12 en 7.3, 10.13 en 7.4, 10.14 en 7.5, 10.15 de 7.6 a 25.8, 11.0 desde 26.2)
- Etiquetas de versión de LibreOffice/core para la última de cada serie (7.2.7.2, 7.3.7.2, 7.4.7.2, 7.5.9.2, 25.8.7.3)
- Comprobado aquí: LibreOffice 25.8.7.3 en macOS 10.15.7 (firma, notarización, `LSMinimumSystemVersion`, apertura y exportación a PDF), diciembre de 2026
