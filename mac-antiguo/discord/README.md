# Discord en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ Discord 0.0.336 probado en Catalina · 📚 el resto, según el fabricante.** El Discord que se descarga hoy no abre en macOS 12 o anterior. Aquí tienes la versión del tuyo, del propio Discord.

> **¿Quieres el Discord actual en Catalina?** Con dylibs puente también se puede: [Discord actual (0.0.421) en Catalina](../../macos-catalina/discord-actual/), probado.

## Última versión de Discord para cada macOS

| macOS | Último Discord | Descarga oficial | Primera versión que ya no abre |
|---|---|---|---|
| macOS 10.13 High Sierra / 10.14 Mojave | **0.0.297** (marzo de 2024) | [Descargar](https://dl.discordapp.net/apps/osx/0.0.297/Discord.dmg) | La 0.0.298 pide 10.15 |
| **macOS 10.15 Catalina** | **0.0.336** ✅ probada (febrero de 2025) | [Descargar](https://dl.discordapp.net/apps/osx/0.0.336/Discord.dmg) | La 0.0.337 pide macOS 11 |
| macOS 11 Big Sur | **0.0.402** (julio de 2026) | [Descargar](https://dl.discordapp.net/apps/osx/0.0.402/Discord.dmg) | La 0.0.403 pide macOS 12 |
| macOS 12 Monterey | **0.0.419** (octubre de 2026) | [Descargar](https://dl.discordapp.net/apps/osx/0.0.419/Discord.dmg) | La 0.0.420 pide macOS 13 |
| macOS 13 o posterior | La actual (0.0.427) | [discord.com/download](https://discord.com/download) | — |

**¿Y el resto de apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** el botón de discord.com siempre te da el Discord actual, que pide **macOS 13**. En un Mac más antiguo, `open` falla con el error -10825 o macOS dice que la app necesita un sistema más nuevo. Descarga en su lugar la versión de tu macOS de la tabla: es el mismo Discord, del servidor del propio Discord.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Por qué el Discord que descargas hoy no abre en **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur ni 12 Monterey**, cuál es la última versión para cada uno y el enlace de descarga del propio Discord, firmado y notarizado.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ 0.0.336 probado en Catalina: se abre, carga y dice *Host is up to date* |
| Fuente | Servidor de descargas oficial de Discord (`dl.discordapp.net/apps/osx/<versión>/Discord.dmg`) y el `LSMinimumSystemVersion` de cada versión |
| Firma | Developer ID Application: Discord, Inc. (53Q6R32WPB), notarizado, universal (Intel y Apple Silicon) |
| Seguridad | Discord ya no da soporte a estos sistemas: la app funciona, pero Discord no promete arreglos |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Por qué no abre lo que bajas de discord.com

Discord ha ido dejando los macOS antiguos por etapas: **10.13 y 10.14** en marzo de 2024, **10.15 Catalina** en enero de 2025, **11 Big Sur** en junio de 2026 y **12 Monterey** en septiembre de 2026. Cada vez, la versión nueva sube el `LSMinimumSystemVersion` y macOS se niega a abrirla. Las compilaciones antiguas siguen en `dl.discordapp.net`, firmadas y notarizadas por Discord.

## Cómo instalarlo en Catalina (o en tu macOS)

1. Descarga el `.dmg` de tu sistema de la tabla. En Catalina:
   ```bash
   cd ~/Downloads
   curl -fL -o Discord.dmg https://dl.discordapp.net/apps/osx/0.0.336/Discord.dmg
   shasum -a 256 Discord.dmg
   # 470fc7ad490d7ad42f01632af16dee69fbec6e3db7e3f79af4f2ee246e382398
   ```
   (También puedes pegar el enlace en Safari o Firefox.)
2. Abre el `.dmg` y arrastra **Discord** a **Aplicaciones**.
3. Opcional, comprueba que es de Discord:
   ```bash
   codesign -dv --verbose=2 /Applications/Discord.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
   spctl -a -vv /Applications/Discord.app
   ```
   Tiene que decir **Developer ID Application: Discord, Inc. (53Q6R32WPB)**, `accepted` y `source=Notarized Developer ID`.
4. Abre Discord desde Aplicaciones y acepta el aviso de *«descargada de Internet»*. Descarga sus módulos, muestra la pantalla de carga y luego la de inicio de sesión.

**Lo que vimos en Catalina con la 0.0.336:** `LSMinimumSystemVersion 10.15`, firma y notarización válidas, sin fallos tras 50 segundos. Su registro dice que descargó sus 7 módulos y *«Host is up to date»*: Discord no intenta actualizarse a una versión que no abriría en Catalina.

**SHA-256 de las otras versiones:** 0.0.297 `0115ca2e97c1df1a5af02ff5ee9ece3490324a7b7cfc0fb080e31ef49f61163f` · 0.0.402 `568293a1f65fab2244b5acdac282b88b6f00efd87defd76cc77185d1b9caba64` · 0.0.419 `f19b31eaf6b97dc1d16e54d99438a637a5cedf22841fff7e2b27dd17d4cf8c12`. Comprobamos su firma y su macOS mínimo, pero solo probamos la 0.0.336 en un Mac real.

## Preguntas frecuentes

**¿Discord funciona en macOS Catalina?**
Sí, con Discord 0.0.336, la última versión hecha para macOS 10.15. La actual (0.0.427) pide macOS 13 y no abre. Probamos la 0.0.336 en un MacBook Pro de 2013 con Catalina. Si quieres un Discord reciente (0.0.421), se puede adaptar en Catalina con dylibs puente: [Discord actual en Catalina](../../macos-catalina/discord-actual/), también probado.

**¿Cuál es el último Discord para Mojave o High Sierra?**
Discord 0.0.297 (marzo de 2024), en dl.discordapp.net/apps/osx/0.0.297/Discord.dmg. Desde la 0.0.298 pide macOS 10.15.

**¿Y para Big Sur o Monterey?**
Big Sur: 0.0.402. Monterey: 0.0.419. Las dos en el servidor de descargas del propio Discord.

**¿Es seguro usar un Discord antiguo?**
Es la compilación original de Discord, firmada y notarizada (compruébalo con spctl como arriba). Discord ya no da soporte a estos macOS, así que algún día podría dejar de funcionar; de momento abre y carga.

**¿Por qué Discord dice que necesito un macOS más nuevo?**
Porque discord.com solo ofrece la versión actual, que pide macOS 13. Descarga la versión de tu macOS de la tabla.

## Fuentes

- Servidor de descargas de Discord: `dl.discordapp.net/apps/osx/<versión>/Discord.dmg`, `LSMinimumSystemVersion` leído en cada versión alrededor de cada corte, diciembre de 2026
- [Discord: soporte para macOS 10.13 y 10.14](https://support.discord.com/hc/articles/20900540446231) · [macOS 11](https://support.discord.com/hc/en-us/articles/41117240080151--Known-Issue-Support-for-macOS-11) · [macOS 12](https://support.discord.com/hc/da/articles/42846930613783--Known-Issue-Support-for-macOS-12)
- Comprobado aquí: Discord 0.0.427 (no abre, error -10825) y 0.0.336 (abre) en macOS 10.15.7
