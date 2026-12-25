# Photoshop en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** El Photoshop actual pide **macOS 14**. Aquí tienes el último que admite el tuyo, según Adobe.

## Última versión de Photoshop para cada macOS

| macOS | Último Photoshop | Qué decía Adobe |
|---|---|---|
| macOS 10.13 High Sierra | **21** (Photoshop 2020) | La 22 pide Mojave |
| macOS 10.14 Mojave | **22** (Photoshop 2021) | La 23 pide Catalina |
| **macOS 10.15 Catalina** | **23** (Photoshop 2022) | La 24 pide Big Sur |
| macOS 11 Big Sur | **25** (Photoshop 2024) | La 26 no se instala en Big Sur |
| macOS 12 Monterey | **25** (Photoshop 2024) | La 26 (2025) lo admitía al principio, pero ya no aparece en su lista |
| macOS 13 Ventura | **26** (Photoshop 2025) | La 27 lista macOS 14, 15 y 26 |
| macOS 14 o posterior | Actual (28) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, Photoshop 2022 (23.x); en Mojave, Photoshop 2021 (22.x); en Big Sur, Photoshop 2024 (25.x). El problema es conseguirlo: Adobe solo deja instalar la versión actual y la anterior, y las dos piden macOS 14. **Si ya lo tienes instalado, no lo actualices ni lo borres.**

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Adobe Photoshop** admite **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, según los requisitos que publicó Adobe con cada versión. El actual (28) pide macOS 14.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Páginas de requisitos de Adobe, la actual y las de cada año |
| Precio | De pago, con suscripción |
| Revisado | Diciembre de 2026 |

</details>

## Si ya tienes Photoshop instalado

1. Mira tu versión: **Photoshop → Acerca de Photoshop**. O en la Terminal, cambiando el año por el tuyo:

   ```bash
   /usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "/Applications/Adobe Photoshop 2022/Adobe Photoshop 2022.app/Contents/Info.plist"
   ```

2. En la app de **Creative Cloud**, abre sus preferencias y desactiva la actualización automática de las apps.
3. Si algún día actualizas a mano, elige conservar la versión anterior.
4. Guarda una copia de seguridad del Mac con Time Machine: si pierdes esa instalación, Adobe puede no dejarte repetirla.

## Si no lo tienes instalado

Adobe dice que solo se pueden instalar «la versión actual y la anterior» desde Creative Cloud. En diciembre de 2026 son la 28 y la 27, y ninguna admite macOS 12 o anterior. Además, la propia app de Creative Cloud pide macOS 12.

**No descargues Photoshop de webs de «versiones antiguas».** No son de Adobe, suelen venir modificadas y muchas traen programas maliciosos. Aquí no enlazamos ninguna.

## Cuidado con Camera Raw

Photoshop y Camera Raw se actualizan por separado. Adobe avisaba de que **Camera Raw 17 no admite macOS 12**, aunque Photoshop sí abriera. Si tienes una cámara nueva y tus fotos RAW no se abren, suele ser por esto.

## Preguntas frecuentes

**¿Cuál es la última versión de Photoshop para macOS Catalina?**
Photoshop 2022 (23.x). Photoshop 2023 (24.x) pide macOS 11 Big Sur, según los requisitos de Adobe.

**¿Qué Photoshop funciona en Mojave o High Sierra?**
En Mojave, Photoshop 2021 (22.x). En High Sierra, Photoshop 2020 (21.x).

**¿Qué Photoshop instalo en Big Sur o Monterey?**
El último que Adobe listaba para los dos es Photoshop 2024 (25.x). La 26 no se instala en Big Sur, y en Monterey Adobe dejó de listarla.

**¿Puedo descargar todavía Photoshop 2022 desde Creative Cloud?**
Adobe indica que solo ofrece la versión actual y la anterior. Si no lo tenías ya instalado, lo normal es que no aparezca.

**¿Por qué Creative Cloud no se instala en mi Mac?**
Porque la app de Creative Cloud pide macOS 12 Monterey o posterior.

**¿Hay alguna alternativa gratis a Photoshop en un Mac antiguo?**
GIMP 2.10.38 abre desde High Sierra y el Krita actual admite Catalina. Las descargas están en [GIMP, Inkscape y Krita en Mac antiguo](../gimp-inkscape-krita/).

## Fuentes

- [Adobe: requisitos de Photoshop (actual)](https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html)
- [Adobe: versiones de Photoshop que se pueden instalar](https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/photoshop-supported-versions.html)
- [Adobe: requisitos de la app de Creative Cloud](https://helpx.adobe.com/download-install/apps/system-requirements/creative-cloud-desktop-app-system-requirements.html)
- Copias de las páginas de Adobe de cada año: [2020](https://web.archive.org/web/20200528164850/https://helpx.adobe.com/photoshop/system-requirements.html) · [2021](https://web.archive.org/web/20210531211609/https://helpx.adobe.com/photoshop/system-requirements.html) · [2022](https://web.archive.org/web/20250402234643/https://helpx.adobe.com/photoshop/system-requirements/2022.html) · [2023](https://web.archive.org/web/20230708092144/https://helpx.adobe.com/photoshop/system-requirements.html) · [2024](https://web.archive.org/web/20250401072305/https://helpx.adobe.com/photoshop/system-requirements/2024.html) · [2025, en mayo](https://web.archive.org/web/20250531001447/https://helpx.adobe.com/photoshop/system-requirements.html) · [2025, última](https://web.archive.org/web/20260211031319/https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
