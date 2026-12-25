# 1Password y Bitwarden en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** El 1Password actual pide **macOS 12** y el Bitwarden actual, **macOS 13**. Aquí tienes la última versión que abre en el tuyo.

## Última versión de 1Password y Bitwarden para cada macOS

| macOS | Bitwarden (app) | 1Password (app) |
|---|---|---|
| OS X 10.11 / macOS 10.12 | [2022.12.0](https://github.com/bitwarden/clients/releases/download/desktop-v2022.12.0/Bitwarden-2022.12.0-universal.dmg) | Sin datos |
| macOS 10.13 / 10.14 | [2023.12.1](https://github.com/bitwarden/clients/releases/download/desktop-v2023.12.1/Bitwarden-2023.12.1-universal.dmg) | 1Password 7 |
| **macOS 10.15 Catalina** | [2024.12.1](https://github.com/bitwarden/clients/releases/download/desktop-v2024.12.1/Bitwarden-2024.12.1-universal.dmg) | [8.10.60](https://downloads.1password.com/mac/1Password-8.10.60-x86_64.zip) (Intel) |
| macOS 11 Big Sur | [2025.12.0](https://github.com/bitwarden/clients/releases/download/desktop-v2025.12.0/Bitwarden-2025.12.0-universal.dmg) | [8.10.60](https://downloads.1password.com/mac/1Password-8.10.60-x86_64.zip) (Intel) |
| macOS 12 Monterey | [2026.11.0](https://github.com/bitwarden/clients/releases/download/desktop-v2026.11.0/bit-Bitwarden-2026.11.0-universal.dmg) | Actual (8.12) |
| macOS 13 Ventura o posterior | Actual (2026.11.2) | Actual (8.12) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** tus contraseñas no están en la app, sino en tu cuenta. Si la app ya no abre en tu Mac, entra en la web o usa la extensión en Firefox mientras instalas la versión de tu fila.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El **1Password** actual pide **macOS 12** y el **Bitwarden** actual pide **macOS 13**. Aquí está la última versión de cada uno para **High Sierra, Mojave, Catalina, Big Sur, Monterey y Ventura**, con la descarga oficial.

| Ficha | |
|---|---|
| Estado | 📚 Bitwarden: abrimos cada instalador y leímos qué macOS pide · 1Password: según sus requisitos y el historial de Homebrew |
| Origen | GitHub de Bitwarden y servidor de descargas de 1Password |
| Mínimo actual | 1Password: macOS 12 · Bitwarden: macOS 13 |
| Revisado | 25 de diciembre de 2026 |

</details>

## Antes de cambiar de versión

1. Comprueba que puedes entrar en tu cuenta desde la web: [vault.bitwarden.com](https://vault.bitwarden.com) o [my.1password.com](https://my.1password.com).
2. Ten a mano la **contraseña maestra**. En 1Password hace falta también la **Secret Key**, que está en tu Emergency Kit.
3. No borres la copia que tienes hasta que la otra funcione.

## Instalar Bitwarden

Descarga el `.dmg` de tu fila, ábrelo y arrastra **Bitwarden** a **Aplicaciones**. Si usas un servidor propio, pon su dirección antes de iniciar sesión.

Bitwarden publica la versión actual en su web y conserva las antiguas en GitHub. Una versión de hace años puede fallar al conectar si el servidor cambia: en ese caso, usa la extensión.

## Instalar 1Password

- **Monterey o posterior:** la actual, desde [1password.com/downloads](https://1password.com/downloads/mac).
- **Catalina y Big Sur:** la 8.10.62 ya pide macOS 12. La anterior que tenemos localizada es la **8.10.60** (febrero de 2025). Desactiva las actualizaciones automáticas en **Ajustes → General**, si aparece la opción.
- **High Sierra y Mojave:** 1Password dice que **1Password 7** admite macOS 10.13 o posterior. No publicamos un enlace directo porque no hemos podido comprobar el archivo.

En el historial de Homebrew hay una excepción curiosa: la 8.11.14 (octubre de 2025) volvió a declarar macOS 11, y la 8.11.16 regresó a macOS 12. No contamos con ella hasta poder comprobarla.

## La extensión del navegador

En un macOS antiguo, la extensión es lo que más dura, porque depende del navegador y no del sistema. Con el Firefox actual en Catalina, Big Sur o Monterey tienes la extensión al día. Mira [qué navegador va en tu macOS](../navegadores/).

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| 2022.12.0 | `47cf20f53d7a1edfb4f510391fd9a278ee8111930fb93e7f2568fa464b86a0ec` |
| 2023.12.1 | `31e03e20d7df6a605b78e232010b97c1a26eec8138b26e3b89d0c1c1a5386856` |
| 2024.12.1 | `40d8b0f9a8e69d7932c6f020b712e8a9b203642393be718269448977ee6455f5` |
| 2025.12.0 | `0612790dad9bd98f2af27141154ae1c4e3e5b5918e9edbe1f2cdb01f11bd79b9` |
| 2026.11.0 | `c6d90fe5054874736fb0b59967340f3b911e60cfd502b82d9196c50568bf2bd3` |
| 1Password 8.10.60, Intel | `d8dbf808728b80215b5354de250848abc61d909490257b54c364b5ec1f1c4b8b` |

## Preguntas frecuentes

**¿Cuál es la última versión de Bitwarden para macOS Catalina?**
La 2024.12.1. Desde la 2025.1.0 pide macOS 11.

**¿Cuál es la última versión de Bitwarden para macOS Monterey?**
La 2026.11.0. La 2026.11.1 ya pide macOS 13.

**¿Funciona 1Password 8 en macOS Catalina o Big Sur?**
El actual no: pide macOS 12. La 8.10.60, de febrero de 2025, es la última anterior al cambio que tenemos localizada. No la hemos probado.

**¿Pierdo mis contraseñas si la app no abre?**
No. Están cifradas en tu cuenta. Puedes verlas en la web de Bitwarden o de 1Password con tus datos de acceso.

**¿Es seguro usar una versión antigua de un gestor de contraseñas?**
Es menos seguro que la actual, porque no recibe arreglos. Si puedes, usa la extensión con un Firefox al día y deja la app antigua solo para consultar.

## Fuentes

- [Versiones de Bitwarden en GitHub](https://github.com/bitwarden/clients/releases): mínimo leído en el `Info.plist` de cada instalador el 25 de diciembre de 2026
- [1Password: requisitos del sistema](https://support.1password.com/system-requirements/)
- [1Password 8.10.62: pide macOS 12](https://releases.1password.com/mac/stable/8.10.62/)
- [Historial de 1Password en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/1/1password.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
