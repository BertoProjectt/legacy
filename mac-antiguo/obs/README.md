# OBS Studio en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 referencia, sin probar en un Mac.** Qué **OBS Studio** funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, según la tabla del propio OBS. El actual (33.0.3) pide macOS 13.

## Última versión de OBS Studio para cada macOS

| macOS | Último OBS Studio | Motivo |
|---|---|---|
| OS X 10.11 El Capitan | **21.1.1** | OBS 24 pide Sierra según su tabla |
| macOS 10.12 Sierra | **24.0.6** | Las siguientes piden 10.13 |
| macOS 10.13 High Sierra | **27.2.4** | OBS 28 pasó a Qt 6, que ya no admite 10.13 ni 10.14 |
| macOS 10.14 Mojave | **27.2.4** | Igual que High Sierra |
| **macOS 10.15 Catalina** | **29.0.2** | Es la que OBS indica para Catalina |
| macOS 11 Big Sur | **31.0.4** | OBS 31.1 pide macOS 12 |
| macOS 12 Monterey | **32.1.2** | OBS 33 pide macOS 13 |
| macOS 13 o posterior | Actual (33.0.3) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, OBS 29.0.2; en Mojave y High Sierra, OBS 27.2.4. OBS ya no da soporte a esas versiones, pero siguen siendo descargas oficiales.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Tabla oficial de OBS «macOS Versions» y descargas del proyecto |
| Precio | Gratis, código abierto |
| Revisado | Diciembre de 2026 |

## Cómo instalarlo

1. Abre la [tabla de versiones de OBS](https://obsproject.com/kb/macos-versions) y entra en la versión de tu macOS (o búscala en las [descargas del proyecto](https://github.com/obsproject/obs-studio/releases)).
2. Descarga el `.dmg` de macOS. Desde OBS 28 hay dos: en un Mac Intel, el que lleva `x86_64` o *Intel*; en un Mac M1 o posterior, el de *Apple Silicon* o `arm64`.
3. Abre el `.dmg` y arrastra **OBS** a **Aplicaciones**.
4. La primera vez, da permiso en **Preferencias del Sistema → Seguridad y privacidad → Privacidad**: **Grabación de pantalla** (desde Catalina), **Cámara** y **Micrófono** (desde Mojave). Después cierra OBS y ábrelo otra vez.
5. Si OBS te ofrece actualizarse, di que no: la versión nueva no se abriría en tu macOS.

## Grabar el sonido del Mac

Antes de macOS 13, el sistema no deja que OBS grabe por sí solo el sonido del Mac: solo el micrófono. Hace falta un dispositivo de audio virtual, como explica la ayuda de OBS. Si solo grabas pantalla y voz, no necesitas nada más.

## Si va a tirones

- En **Ajustes → Salida**, elige el codificador de hardware de Apple (**VideoToolbox**) si aparece: descarga trabajo del procesador.
- En **Ajustes → Vídeo**, baja la resolución de salida a 1280×720 y a 30 fps.
- Los complementos de OBS 28 o posterior no sirven en OBS 27: busca la versión del complemento hecha para la tuya.

## Preguntas frecuentes

**¿Cuál es la última versión de OBS para macOS Catalina?**
OBS Studio 29.0.2, según la tabla oficial de versiones de OBS para macOS.

**¿Qué OBS funciona en Mojave o High Sierra?**
OBS Studio 27.2.4. OBS 28 pasó a Qt 6, que ya no admite macOS 10.13 ni 10.14.

**¿Qué OBS instalo en macOS Big Sur o Monterey?**
OBS 31.0.4 en Big Sur y 32.1.2 en Monterey. OBS 33 pide macOS 13.

**¿Por qué OBS no graba el sonido del Mac?**
Porque antes de macOS 13 el sistema no ofrece a OBS la captura del audio del ordenador. Hace falta un dispositivo de audio virtual.

**¿Tengo que actualizar macOS para usar OBS?**
No. Instala la última versión que OBS indica para tu macOS y no aceptes la actualización.

## Fuentes

- [OBS: macOS Versions](https://obsproject.com/kb/macos-versions)
- [OBS: download page](https://obsproject.com/download)
- [OBS Studio releases](https://github.com/obsproject/obs-studio/releases)
- [OBS 28.0: why macOS 10.13 and 10.14 were dropped](https://obsproject.com/forum/threads/obs-studio-28-0-release-candidate.158248/)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
