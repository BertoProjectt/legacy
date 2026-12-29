# Microsoft Office en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ instalador de Catalina comprobado · 📚 el resto, según el fabricante.** El último Word, Excel y PowerPoint para cada macOS, con el **instalador oficial de Microsoft**.

## Última versión de Microsoft Office para cada macOS

| macOS | Última versión de Office | Publicada | Desde qué versión ya no |
|---|---|---|---|
| macOS 10.12 Sierra | **16.30** (19101301) | octubre de 2019 | 16.31 pide 10.13 |
| macOS 10.13 High Sierra | **16.43** (20110804) | noviembre de 2020 | 16.44 pide 10.14 |
| macOS 10.14 Mojave | **16.54** (21101001) | octubre de 2021 | 16.55 pide 10.15 |
| **macOS 10.15 Catalina** | **16.66** (22100900) ✅ instalador comprobado | octubre de 2022 | 16.67 pide macOS 11 |
| macOS 11 Big Sur | **16.77** (23091003) | septiembre de 2023 | 16.78 pide macOS 12 |
| macOS 12 Monterey | **16.89.1** (24091630); la 16.88 según Microsoft | septiembre de 2024 | 16.90 pide macOS 13 |
| macOS 13 Ventura | **16.101** (25091314) | septiembre de 2025 | 16.102 pide macOS 14 |

Word, Excel, PowerPoint, Outlook y OneNote llevan siempre el mismo número: Microsoft los publica juntos. Las de Sierra, High Sierra y Mojave las sacamos de Wikipedia y TidBITS, porque la página de soporte de Microsoft ya no habla de sistemas anteriores a Big Sur; sus instaladores siguen en el servidor de Microsoft, pero no los hemos probado en esos sistemas. En Monterey, la página de Microsoft dice que la última es la 16.88, pero publicó después la 16.89.1, que todavía se instala ahí y es la que sirve Homebrew para macOS 12. Abajo enlazamos el instalador de la 16.88, que es el que comprobamos en su servidor.

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué versión de **Microsoft Office** (Word, Excel, PowerPoint, Outlook y OneNote, de Microsoft 365, Office 2021 u Office 2019) es la última que se instala en **macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey y 13 Ventura**, y de dónde descargar su instalador oficial de Microsoft sin actualizar macOS.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ instalador 16.66 para Catalina descargado y comprobado en un Mac con 10.15.7 (firma de Microsoft, notarizado, pide 10.15) |
| Origen | Página de soporte de Microsoft «Upgrade macOS to continue receiving Microsoft 365 and Office for Mac updates» e [historial de actualizaciones de Office para Mac](https://learn.microsoft.com/en-us/officeupdates/update-history-office-for-mac), leídos en diciembre de 2026 |
| Descarga | Servidor oficial de Microsoft: `officecdn.microsoft.com` |
| Licencia | La tuya de siempre (Microsoft 365, Office 2021 u Office 2019): el instalador no trae licencia |
| Seguridad | Las versiones antiguas ya no reciben parches: cuidado con documentos y adjuntos de origen desconocido |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Por qué la descarga de office.com no se instala

La web de Microsoft y la App Store dan siempre la versión actual de Office, que pide uno de los tres últimos macOS. En un Mac más antiguo el instalador dice que necesita una versión más reciente de macOS, y Microsoft AutoUpdate deja de ofrecer actualizaciones. Microsoft lo explica así: tus apps de Office **siguen funcionando**, pero ya no reciben actualizaciones, tampoco de seguridad.

Por eso la solución no es actualizar macOS: es instalar la última versión que Microsoft publicó para tu sistema, que sigue en su servidor.

## Cómo descargar la versión de tu macOS

1. Copia el enlace de tu sistema. Todos empiezan por `https://officecdn.microsoft.com/pr/C1297A47-86C4-4C1F-97FA-950631F94777/MacAutoupdate/` y terminan en:

   | macOS | Archivo |
   |---|---|
   | Sierra | `Microsoft_Office_16.30.19101301_Installer.pkg` (1,58 GB) |
   | High Sierra | `Microsoft_Office_16.43.20110804_Installer.pkg` (1,59 GB) |
   | Mojave | `Microsoft_Office_16.54.21101001_Installer.pkg` (1,86 GB) |
   | Catalina ✅ | `Microsoft_Office_16.66.22100900_Installer.pkg` (2,09 GB) |
   | Big Sur | `Microsoft_365_and_Office_16.77.23091003_Installer.pkg` (2,23 GB) |
   | Monterey | `Microsoft_365_and_Office_16.88.24081116_Installer.pkg` (2,57 GB) |
   | Ventura | `Microsoft_365_and_Office_16.101.25091314_Installer.pkg` (2,62 GB) |

   Es el paquete completo (Word, Excel, PowerPoint, Outlook, OneNote y OneDrive), sin Teams. Para Catalina, por ejemplo:
   ```bash
   cd ~/Downloads
   curl -L -C - -O https://officecdn.microsoft.com/pr/C1297A47-86C4-4C1F-97FA-950631F94777/MacAutoupdate/Microsoft_Office_16.66.22100900_Installer.pkg
   ```
   `-C -` permite reanudar la descarga si se corta (son 2 GB).

2. Antes de instalar, comprueba que es el original de Microsoft:
   ```bash
   pkgutil --check-signature Microsoft_Office_16.66.22100900_Installer.pkg
   spctl --assess --type install -vv Microsoft_Office_16.66.22100900_Installer.pkg
   shasum -a 256 Microsoft_Office_16.66.22100900_Installer.pkg
   ```
   Debe decir **Developer ID Installer: Microsoft Corporation (UBF8T346G9)**, `accepted` y `source=Notarized Developer ID`. El SHA-256 del de Catalina es `a877f4b2ee6816fc335ce6068d3253e44966da90b75f0a6e1f3734edec13dc98`.

3. Abre el `.pkg` con doble clic y sigue el instalador. Al abrir Word, inicia sesión con la cuenta de Microsoft de tu licencia.

4. **No dejes que Microsoft AutoUpdate «actualice» a una versión más nueva:** no la ofrecerá en tu sistema, y si algún día ves una, no se podría abrir.

**Lo que vimos en Catalina con 16.66:** el enlace oficial sigue activo (2.089.740.834 bytes), el paquete pide `os-version min="10.15"`, trae Word, Excel, PowerPoint, OneNote y Outlook 16.66, OneDrive 22.181 y AutoUpdate 4.52, y es universal (Intel y Apple Silicon). El certificado de Microsoft caducó en mayo de 2023, pero el paquete lleva una marca de tiempo de confianza del 9 de octubre de 2022, así que macOS lo sigue aceptando como notarizado.

**¿Tienes un PC con Windows antiguo?** Mira [Office y LibreOffice en Windows 7, 8.1 y 10](../../windows-antiguo/README.md).

## Preguntas frecuentes

**¿Cuál es la última versión de Office para macOS Catalina?**
La 16.66 (build 22100900), de octubre de 2022. Desde la 16.67, Word, Excel y PowerPoint piden macOS 11 Big Sur. Comprobamos su instalador oficial en un Mac con macOS 10.15.7: firma de Microsoft, notarizado y pide 10.15.

**¿Cuál es la última versión de Office para Mojave o High Sierra?**
La 16.54 en Mojave (octubre de 2021) y la 16.43 en High Sierra (noviembre de 2020). En Sierra, la 16.30. No las hemos probado en esos sistemas.

**¿Y para Big Sur, Monterey o Ventura?**
La 16.77 en Big Sur, la 16.89.1 en Monterey (Microsoft cita la 16.88) y la 16.101 en Ventura.

**¿Funciona Microsoft 365 en un Mac antiguo?**
Sí, con la versión que corresponde a tu macOS. Según Microsoft, las apps de Office siguen funcionando aunque tu sistema ya no reciba actualizaciones de Office; lo único que pierdes son las actualizaciones nuevas, también las de seguridad.

**¿Dónde descargo una versión antigua de Office de forma segura?**
Del servidor oficial de Microsoft, officecdn.microsoft.com, con los nombres de archivo de esta página. Comprueba la firma con pkgutil: debe ser de Microsoft Corporation (UBF8T346G9).

**¿El instalador antiguo trae licencia?**
No. Es el mismo instalador para Microsoft 365, Office 2021 y Office 2019: al abrir Word inicias sesión con tu cuenta de Microsoft y usa tu licencia.

**¿Y si no tengo licencia de Office?**
LibreOffice abre y guarda documentos de Word, Excel y PowerPoint, y también tiene versión para cada macOS: mira [la última LibreOffice para tu Mac](../libreoffice/) (la 25.8.7, probada en Catalina).

## Fuentes

- Microsoft, «Upgrade macOS to continue receiving Microsoft 365 and Office for Mac updates» (support.microsoft.com): 16.101 última para Ventura, 16.88 para Monterey; versiones anteriores de la misma página: 16.66 última para Catalina
- [Historial de actualizaciones de Office para Mac](https://learn.microsoft.com/en-us/officeupdates/update-history-office-for-mac) y [notas de versión](https://learn.microsoft.com/en-us/officeupdates/release-notes-office-for-mac): builds, fechas, enlaces a los paquetes completos y «macOS Monterey es necesario para instalar la 16.78 o posterior»
- Últimas versiones para Mojave, High Sierra y Sierra: [Wikipedia (Office 2019)](https://en.wikipedia.org/wiki/Office_2019) y [TidBITS (Office 16.54)](https://tidbits.com/watchlist/microsoft-office-2019-16-54/)
- Comprobado aquí: instalador 16.66 descargado entero en macOS 10.15.7 (`pkgutil`, `spctl`, SHA-256 y `Distribution`), diciembre de 2026
