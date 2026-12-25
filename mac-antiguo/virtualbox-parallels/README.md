# VirtualBox, Parallels, VMware y UTM en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** Para usar **Windows o Linux dentro de tu Mac**. Los de hoy piden macOS 13, pero hay versiones anteriores.

## Última versión para cada macOS

| macOS | VirtualBox | Parallels Desktop | VMware Fusion | UTM |
|---|---|---|---|---|
| macOS 10.13 High Sierra | 6.1 | 17 | Sin datos | ❌ No |
| macOS 10.14 Mojave | 6.1 | **[18.3.2](https://download.parallels.com/desktop/v18/18.3.2-53621/ParallelsDesktop-18.3.2-53621.dmg)** | Sin datos | ❌ No |
| **macOS 10.15 Catalina** | **7.0** · [7.0.10a](https://download.virtualbox.org/virtualbox/7.0.10/VirtualBox-7.0.10a-158379-OSX.dmg) (la que servía Homebrew) | **[18.3.2](https://download.parallels.com/desktop/v18/18.3.2-53621/ParallelsDesktop-18.3.2-53621.dmg)** | **12.1.2** | ❌ No |
| macOS 11 Big Sur | **7.1** | **[18.3.2](https://download.parallels.com/desktop/v18/18.3.2-53621/ParallelsDesktop-18.3.2-53621.dmg)** | **12.2** | **[4.7.5](https://github.com/utmapp/UTM/releases/download/v4.7.5/UTM.dmg)** (pide 11.3) · [3.2.4](https://github.com/utmapp/UTM/releases/download/v3.2.4/UTM.dmg) |
| macOS 12 Monterey | **7.1** | **[20.4.1](https://download.parallels.com/desktop/v20/20.4.1-55996/ParallelsDesktop-20.4.1-55996.dmg)** | **13.5.2** | Actual ([5.0.9](https://github.com/utmapp/UTM/releases/download/v5.0.9-2/UTM.dmg)) |
| macOS 13 Ventura | Actual (7.2) | **[26.4.1](https://download.parallels.com/desktop/v26/26.4.1-57516/ParallelsDesktop-26.4.1-57516.dmg)** | **13.6.4** | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en un Mac Intel con Catalina, Parallels 18 (de pago) o VirtualBox 7.0 (gratis). En Big Sur o Monterey, UTM y VirtualBox 7.1 son gratis.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Una máquina virtual te deja usar **Windows, Linux u otro macOS dentro de tu Mac**. Los programas de hoy piden macOS 13 o más, pero todos tienen una versión para sistemas anteriores.

| Ficha | |
|---|---|
| Estado | 📚 Guías oficiales de VirtualBox, documentación de VMware, archivos de UTM e historial de Homebrew; no los hemos instalado |
| Precio | VirtualBox y UTM: gratis · VMware Fusion: gratis desde la 13.5.2; la 12 pide licencia · Parallels: de pago |
| Sirve para | Sobre todo Mac Intel; en Apple Silicon, UTM y Parallels |
| Revisado | 25 de diciembre de 2026 |

</details>

## Cuál elegir

- **VirtualBox**: gratis, de Oracle. Va bien con Linux. Con Windows va justo de gráficos.
- **Parallels Desktop**: el más cómodo y rápido para Windows. **Tu licencia manda**: una licencia de compra única sirve para su versión; con la suscripción puedes instalar versiones anteriores.
- **VMware Fusion**: gratis desde 2024 también para trabajar (la 13.5.2 y posteriores). Hay que descargarlo de la web de Broadcom con una cuenta.
- **UTM**: gratis y de código abierto. Pide Big Sur o posterior.

## Qué Windows poner dentro

En un Mac Intel, **Windows 10** es el que menos exige. Windows 11 pide un chip TPM: Parallels y VMware lo simulan, y VirtualBox también desde la versión 7. En esta web tienes [qué apps funcionan aún en Windows 10](../../windows-antiguo/).

En un Mac con chip de Apple solo sirven los sistemas para ARM.

## Instalar VirtualBox en Catalina, Big Sur o Monterey

1. Descarga la versión de tu fila. Las anteriores están en [las descargas antiguas de VirtualBox](https://www.virtualbox.org/wiki/Download_Old_Builds).
2. Abre el `.dmg` y ejecuta el instalador.
3. Si macOS dice que ha bloqueado software de **Oracle America, Inc.**, ve a **Preferencias del Sistema → Seguridad y privacidad → General** y pulsa **Permitir**.
4. Reinicia el Mac.
5. No aceptes el aviso de versión nueva: la 7.2 pide macOS 13.

## Memoria: lo que de verdad limita

La máquina virtual comparte la memoria con tu Mac. Con 8 GB, dale 3 o 4 y cierra el navegador mientras la usas. Con 4 GB no compensa.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| VirtualBox 7.0.10a | `f3f25870bc7988c35f77eb370402623a1facf7405128fe86f0583fa07a5fff1b` |
| Parallels 18.3.2 | `98f113662088fe2eb1277fa8ba8b8329a570ac0c4ae5cafa2fa035ea812022a9` |
| Parallels 20.4.1 | `084c8ff1864f2f38d50008ce694ab0438225ce4f726c0b534d950665b491aca4` |
| Parallels 26.4.1 | `f32a4ff2bf5d522392a9d28c133b0c768dd09b757634f33f301c7cb21d243b1f` |
| UTM 3.2.4 | `7a351f2fa507a8cbac55f6a094694e0cab457ca6cdc336752e6464712ce27aca` |
| UTM 4.7.5 | `a8435c93cfb5f8bbfeea4b134cfad1ac66b67632b75e438c63b1a8ae043bef0e` |
| UTM 5.0.9 | `1a76ddcf61ab424a5ae1d1b68a16a9b2e84b748716afce905ee77740d8e86127` |

## Preguntas frecuentes

**¿Cuál es la última versión de VirtualBox para macOS Catalina?**
La rama 7.0. La guía oficial de VirtualBox 7.1 ya empieza en macOS 11 Big Sur.

**¿Qué VirtualBox funciona en Monterey o Big Sur?**
La 7.1. Su guía incluye macOS 11 y 12 en Mac Intel; la de la 7.2 empieza en macOS 13.

**¿Qué Parallels funciona en macOS Catalina?**
Parallels Desktop 18. La versión 19 pide macOS 12 Monterey.

**¿Qué Parallels funciona en Monterey?**
Parallels Desktop 20. La 26 pide macOS 13 y la 27, macOS 14.

**¿VMware Fusion es gratis?**
Sí, desde 2024. En Monterey sirve la 13.5.2 y en Ventura la 13.6.4.

**¿Puedo usar una app moderna de Mac dentro de una máquina virtual?**
En teoría sí, con un macOS más nuevo dentro, pero va lento porque no hay aceleración gráfica. Suele salir mejor buscar la versión que abre en tu sistema.

## Fuentes

- [Guía de VirtualBox 7.1: sistemas anfitriones](https://docs.oracle.com/en/virtualization/virtualbox/7.1/user/Introduction.html) (macOS 11 a 14 en Intel), [la de 7.0](https://docs.oracle.com/en/virtualization/virtualbox/7.0/user/Introduction.html) (desde 10.15) y [la de 7.2](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/installation.html) (desde 13)
- Historial de [Parallels](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/p/parallels.rb) y [VirtualBox](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/v/virtualbox.rb) en Homebrew
- [Versiones de UTM en GitHub](https://github.com/utmapp/UTM/releases): mínimo leído en cada archivo
- [Documentación de VMware Fusion Pro 13](https://techdocs.broadcom.com/content/dam/broadcom/techdocs/us/en/pdf/vmware/desktop-hypervisors/fusion/vmware-fusion-pro-13.pdf) y [VMware Fusion en Wikipedia](https://en.wikipedia.org/wiki/VMware_Fusion)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
