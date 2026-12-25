# DisplayLink en un Mac antiguo: el driver para cada macOS (10.6 a 26)

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** El driver oficial para tu monitor o dock USB, desde **Snow Leopard** hasta **macOS 26**.

## El driver DisplayLink en cada macOS

| macOS | Driver que se instala | Descargar | Sistemas que acepta el instalador | En la práctica |
|---|---|---|---|---|
| 10.6.8 Snow Leopard / 10.7 Lion | **DisplayLink 2.2** (2.2.55481) | [Descargar 2.2](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-22?filetype=exe) | Desde 10.6.8 | ❔ Sin probar |
| 10.8 Mountain Lion / 10.9 Mavericks | **DisplayLink 2.6.0** (75598) | [Descargar 2.6](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-26?filetype=exe) | Desde 10.8 (en 10.8 pide 10.8.3) | ❔ Sin probar |
| 10.10 Yosemite | **DisplayLink 3.1.1** (o 2.6.0) | [Descargar 3.1.1](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-311?filetype=exe) · [Descargar 2.6](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-26?filetype=exe) | 3.1.1: de 10.10 a 10.12, según sus notas · 2.6.0: desde 10.8 | ❔ Sin probar. Según DisplayLink, la última para Yosemite fue la 3.1 |
| 10.11 El Capitan / 10.12 Sierra / 10.13 High Sierra | **DisplayLink 4.3.1** | [Descargar 4.3.1](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-and-macos-431?filetype=exe) | De 10.11 a 10.13 (no se instala en 10.10 ni en 10.14) | ❔ Sin probar. Según DisplayLink, la 4.3 fue la última para 10.13 |
| 10.14 Mojave | **DisplayLink 5.2.6** (o 5.2.5) | [Descargar 5.2.6](https://www.synaptics.com/products/displaylink-graphics/downloads/macos-5.2.6?filetype=exe) | Desde 10.14 | ❔ Sin probar |
| **10.15 Catalina** | **DisplayLink Manager 1.4.0** | 1.4: [StarTech](https://www.startech.com/es-es/products/usb32dp4k) · [Descargar 1.5](https://www.synaptics.com/products/displaylink-manager-graphics-connectivity-15?filetype=exe) | Desde 10.15 | ✅ **Probado**: 1920×1080 a 60 Hz, con tirones si la CPU está ocupada ([guía](../../macos-catalina/displaylink/)) |
| 10.15 Catalina con la tapa cerrada | **DisplayLink 5.2.5** | [Descargar 5.2.6](https://www.synaptics.com/products/displaylink-graphics/downloads/macos-5.2.6?filetype=exe) | Desde 10.14 | ❔ Sin probar. Las notas de la 1.4 dicen que en Intel no hay modo «clamshell»; el driver clásico 5.2.5 sí lo tenía y está probado por DisplayLink en 10.15.4 |
| 11 Big Sur / 12.0–12.2 Monterey | **DisplayLink Manager 1.9.0** | [Descargar 1.9](https://www.synaptics.com/products/displaylink-graphics/downloads/macos-connectivity-1.9?filetype=exe) | Desde 11.0 | ❔ Sin probar. Sus notas dicen 11, 12 y 13 |
| 12.3–13.4 | **DisplayLink Manager 1.11.0** | [Descargar 1.11](https://www.synaptics.com/products/displaylink-manager-graphics-connectivity-111?filetype=exe) | Desde 12.3 | ❔ Sin probar |
| 13.5 Ventura, 14 Sonoma, 15 Sequoia y 26 Tahoe | **DisplayLink Manager 14.2.0** | [Descargar 14.2](https://www.synaptics.com/products/displaylink-manager-graphics-connectivity-142?filetype=exe) | Desde 12.3 | ❔ Sin probar. Sus notas dicen 13, 14, 15 y 26 |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**En resumen:** en Catalina, instala **DisplayLink Manager 1.4.0**. Es el que usamos. Del 10.11 al 10.13 el bueno es el **4.3.1** y en Mojave el **5.2.6**. Los instaladores recientes de DisplayLink piden macOS 12.3 o posterior, así que en un Mac antiguo hay que usar el de su sistema.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué driver oficial de **DisplayLink** (monitores, docks y adaptadores USB) se instala en cada macOS, desde **Snow Leopard 10.6.8** hasta **macOS 26 Tahoe**. Los datos salen de los propios instaladores oficiales, sin modificar: el sistema que acepta cada uno, su versión, su firma y su huella SHA-256, para que compruebes que tu copia es la buena.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ DisplayLink Manager 1.4.0 probado en Catalina ([guía](../../macos-catalina/displaylink/)) |
| Origen | Instaladores oficiales de DisplayLink Corp. Revisados en diciembre de 2026 con `pkgutil --check-signature` y leyendo el sistema mínimo y máximo de cada instalador |
| Seguridad | Todos están firmados por **Developer ID Installer: DisplayLink Corp (73YQY62QM3)** y macOS da la firma por buena. No instales ninguno que no pase esa comprobación |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · monitor USB ASUS MB169B+ · diciembre de 2026 |

</details>

## Los archivos oficiales y su huella

Comprueba tu copia antes de instalarla:

```bash
shasum -a 256 "archivo.pkg"                 # tiene que coincidir con la tabla
pkgutil --check-signature "archivo.pkg"     # Developer ID Installer: DisplayLink Corp (73YQY62QM3)
```

En los `.dmg`, abre la imagen y comprueba el `.pkg` que trae dentro con `pkgutil --check-signature`.

| Versión | Archivo | Tamaño (bytes) | SHA-256 | Firmado |
|---|---|---|---|---|
| 2.2 | `DisplayLink_Mac_2.2.dmg` | 6204639 | `5c9a97a476b5ff27811491eebb653a03c96f899562b67566c24100d8593b1daa` | 16-05-2014 |
| 2.6.0 | `DisplayLink Installer 75598.dmg` | 4843438 | `e92c345243acb8fc9fb0e269f77b814d1614bee364706b04bf335e950a7b4ad1` | 12-09-2016 |
| 4.3.1 | `DisplayLink USB Graphics Software for Mac OS X and macOS 4.3.1.dmg` | 9441436 | `d5cd6787d6c4ca6a2425984bcbab607e618e9803335455e24196e14e35657b97` | 27-09-2018 |
| 5.2.5 | `DisplayLink USB Graphics Software for macOS 5.2.5.dmg` | 11995759 | `aa061f65ffb613c5138b88051f56da12825cfe217fa6ae589f7d5125981f76b7` | 30-07-2020 |
| 5.2.6 | `DisplayLink USB Graphics Software for macOS5.2.6-EXE.dmg` | 12769613 | `9f1854cd5720105d6d45c91172419c503358543e4a23d7113387aedf16a39cbb` | 12-05-2021 |
| Manager 1.4.0 | `DisplayLink Manager Graphics Connectivity 1.4.pkg` | 7340699 | `7839fe5200ecb8f83c714a3195d54dffd2eb2969ee443f2cbc386ff28aeb93fc` | 24-05-2021 |
| Manager 1.9.0 | `DisplayLink Manager Graphics Connectivity1.9-EXE.pkg` | 6760428 | `cd7f7c7c313b0699bfa187f7112a45e5c5441264447b381569839318676208aa` | 10-07-2023 |
| Manager 1.11.0 | `DisplayLink Manager Graphics Connectivity1.11-EXE.pkg` | 7423542 | `e154588f340aefe887d10e3566703ac381592eefc0175b7f1a53569fcc315a3f` | 08-10-2024 |
| Manager 14.2.0 | `DisplayLinkManager-14.2.0-34.pkg` | 7774688 | `6db5e08ae8661be5de9e0f292da9433dc20b6efbcc0222d7f87697a65ce00ac6` | 13-11-2025 |

Los enlaces **Descargar** de la primera tabla abren la página oficial de DisplayLink de esa versión exacta: acepta allí la licencia y se descarga el archivo. No alojamos copias porque la licencia de DisplayLink no permite redistribuirlas. Todas las versiones están en la [página oficial de DisplayLink para macOS](https://www.synaptics.com/products/displaylink-graphics/downloads/macos).

- **La 2.6 y la 14.2** vienen en un `.zip`, así que su huella no es la de esta tabla: compara la del archivo que trae dentro.
- **La 1.4** ya no está en la web de DisplayLink. Viene dentro de `(displaylink) mac usb display adapter.zip` (77,5 MB), en el apartado Controladores de la [página del adaptador USB32DP4K de StarTech](https://www.startech.com/es-es/products/usb32dp4k), con una carpeta por cada macOS. Comprobado en diciembre de 2026.
- **La 5.2.5** no sale en la lista actual de StarTech, que para 10.14 indica la 5.2.6. Una copia anterior de ese paquete la traía en la carpeta `OS 10.14`, en `Previous Driver Version`.
- **La 1.5 (septiembre de 2021)** está en la web oficial y sus notas incluyen Catalina 10.15. No la hemos probado.

## Lo que dicen las notas oficiales

- **Manager 1.4 (mayo de 2021):** para 10.15 y 11. Empieza con el aviso *"this is not production quality build"*. En 10.15 no hay rotación de pantalla y en los Mac Intel no hay modo con la tapa cerrada.
- **5.2.5 (julio de 2020):** probado por DisplayLink en 10.14.6 y 10.15.4. Dice que la 4.3 fue la última para 10.13 y la 3.1 la última para 10.10.
- **Manager 1.9 (julio de 2023):** para macOS 11, 12 y 13.
- **Manager 14.2.0 (noviembre de 2025):** para macOS 13, 14, 15 y 26 Tahoe.
- En todos los DisplayLink Manager hay que dar permiso de **Grabación de pantalla** en Preferencias del Sistema › Seguridad y privacidad.

## Preguntas frecuentes

**¿Qué driver de DisplayLink funciona en macOS Catalina?**
DisplayLink Manager 1.4.0, que pide macOS 10.15. Lo probamos en un MacBook Pro de 2013 con 10.15.7 y un monitor USB: va a 1920×1080 a 60 Hz, con tirones del ratón cuando la CPU está ocupada.

**¿Cuál es el último driver de DisplayLink para High Sierra, Sierra o El Capitan?**
DisplayLink 4.3.1. Su instalador acepta de 10.11 a 10.13 y DisplayLink dice que la 4.3 fue la última para 10.13.

**¿Cuál es el último driver de DisplayLink para Mojave?**
DisplayLink 5.2.6, que pide macOS 10.14. La versión anterior, 5.2.5, también sirve.

**¿Por qué no se instala el DisplayLink de la web en mi Mac antiguo?**
Porque los instaladores recientes, como DisplayLink Manager 14.2.0, piden macOS 12.3 o posterior. En un Mac antiguo hay que usar el driver de su sistema, de la tabla de arriba.

**¿Dónde descargo los drivers antiguos de DisplayLink para Mac?**
En la web oficial de DisplayLink, que aún guarda la 2.2, 2.6, 3.1.1, 4.3.1, 5.2.6 y las Manager 1.5, 1.9 y 1.11. La tabla de arriba enlaza a cada una. La 1.4 viene en el paquete de drivers para Mac de StarTech.

**¿Cómo sé que mi instalador antiguo de DisplayLink es auténtico?**
Comprueba que su SHA-256 coincide con el de esta página y que pkgutil --check-signature dice Developer ID Installer: DisplayLink Corp (73YQY62QM3).

[← Apps modernas en un Mac antiguo](../)
