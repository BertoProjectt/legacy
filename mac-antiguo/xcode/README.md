# Xcode y Command Line Tools en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ Command Line Tools 12.4 probadas en Catalina · 📚 el resto, según Apple.** El último Xcode y sus **Command Line Tools** para cada macOS, de High Sierra a Monterey.

## Última versión de Xcode para cada macOS

| macOS | Último Xcode (y sus Command Line Tools) | Qué pide ese Xcode | El siguiente ya no |
|---|---|---|---|
| macOS 10.13 High Sierra | **Xcode 10.1** | macOS 10.13.6 | Xcode 10.2 pide 10.14.3 |
| macOS 10.14 Mojave | **Xcode 11.3.1** | macOS 10.14.4 | Xcode 11.4 pide 10.15.2 |
| **macOS 10.15 Catalina** | **Xcode 12.4** (✅ Command Line Tools 12.4 probadas) | macOS 10.15.4 | Xcode 12.5 pide macOS 11 |
| macOS 11 Big Sur | **Xcode 13.2.1** | macOS 11.3 | Xcode 13.3 pide macOS 12 |
| macOS 12 Monterey | **Xcode 14.2** | macOS 12.5 | Xcode 14.3 pide macOS 13 |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

Fíjate en la versión exacta de tu sistema: Xcode 12.4 pide **10.15.4**, así que en 10.15.0–10.15.3 hay que usar uno anterior.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Xcode** es el último que se instala en cada macOS, de **High Sierra** a **Monterey**, según las notas oficiales de Apple. Las **Command Line Tools** (clang, git, make, Swift) de la misma versión son las que piden Homebrew, MacPorts, Node con módulos nativos o pip al compilar.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Command Line Tools 12.4 en Catalina (las usamos en estas guías) |
| Origen | [Notas de versión de Xcode](https://developer.apple.com/documentation/xcode-release-notes) («requires a Mac running macOS…») y [requisitos de Xcode de Apple](https://developer.apple.com/support/xcode/), leídos en diciembre de 2026 |
| Seguridad | Descarga solo de Apple (developer.apple.com, con un Apple ID gratuito) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Command Line Tools 12.4 · diciembre de 2026 |

</details>

## Lo que trae Catalina con las Command Line Tools 12.4

Comprobado en nuestro Mac con 10.15.7:

```bash
xcode-select -p                                        # /Library/Developer/CommandLineTools
pkgutil --pkg-info=com.apple.pkg.CLTools_Executables   # version: 12.4.0.0.1.1610135815
clang --version                                        # Apple clang version 12.0.0 (clang-1200.0.32.29)
swift --version                                        # Apple Swift version 5.3.2
ls /Library/Developer/CommandLineTools/SDKs            # MacOSX10.15.sdk  MacOSX11.1.sdk
```

Con eso compilan MacPorts, los módulos nativos de Node y los scripts de Swift de estas guías (por ejemplo, el que mide los Hz de un [monitor DisplayLink](../../macos-catalina/displaylink/)). No hace falta instalar Xcode entero, que ocupa muchos gigas.

## Cómo instalar la versión correcta

1. Prueba primero `xcode-select --install` en la Terminal.
2. Si no ofrece una versión para tu sistema, entra con tu Apple ID en [developer.apple.com/download/all](https://developer.apple.com/download/all/) y busca **Command Line Tools for Xcode** con el número de la tabla (por ejemplo, 12.4 para Catalina). Es un `.dmg` de Apple con un instalador firmado.
3. Comprueba la versión instalada con `pkgutil --pkg-info=com.apple.pkg.CLTools_Executables`.

## Preguntas frecuentes

**¿Cuál es el último Xcode para macOS Catalina?**
Xcode 12.4, que pide macOS 10.15.4. Xcode 12.5 ya pide macOS 11 Big Sur. En nuestro Mac con 10.15.7 usamos sus Command Line Tools 12.4: clang 12.0.0 y Swift 5.3.2.

**¿Cuál es el último Xcode para Mojave?**
Xcode 11.3.1, que pide macOS 10.14.4. Xcode 11.4 ya pide Catalina 10.15.2.

**¿Cuál es el último Xcode para High Sierra?**
Xcode 10.1, que pide macOS 10.13.6. Xcode 10.2 ya pide 10.14.3.

**¿Cuál es el último Xcode para Big Sur y para Monterey?**
Xcode 13.2.1 en Big Sur (pide 11.3) y Xcode 14.2 en Monterey (pide 12.5).

**¿Necesito Xcode entero para Homebrew, MacPorts o Node?**
No. Basta con las Command Line Tools de la misma versión, que traen clang, git, make y Swift y ocupan mucho menos.

## Fuentes

- Notas de versión de Apple: Xcode 10.1 (pide 10.13.6), 10.2 (10.14.3), 11.3.1 (10.14.4), 11.4 (10.15.2), 12.4 (10.15.4), 12.5 (macOS 11), 13.2.1 (11.3), 13.3 (macOS 12), 14.2 (12.5) y 14.3 (macOS 13)
- Comprobado aquí: Command Line Tools 12.4 en macOS 10.15.7

[← Apps modernas en un Mac antiguo](../)
