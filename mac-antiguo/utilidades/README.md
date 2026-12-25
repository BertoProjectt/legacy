# iTerm2, Rectangle, Karabiner, Stats, BetterDisplay e IINA en un Mac antiguo

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** iTerm2, Rectangle, Stats y otras: **qué versión abre en tu macOS**, desde su web oficial.

## Última versión de cada utilidad para cada macOS

| App | High Sierra | Mojave | Catalina | Big Sur | Monterey | Ventura |
|---|---|---|---|---|---|---|
| **iTerm2** (Terminal con pestañas) | [3.3.12](https://iterm2.com/downloads/stable/iTerm2-3_3_12.zip) | [3.4.16](https://iterm2.com/downloads/stable/iTerm2-3_4_16.zip) | [3.4.16](https://iterm2.com/downloads/stable/iTerm2-3_4_16.zip) | [3.5.14](https://iterm2.com/downloads/stable/iTerm2-3_5_14.zip) | [3.6.11](https://iterm2.com/downloads/stable/iTerm2-3_6_11.zip) | Actual (3.7) |
| **Rectangle** (ventanas en su sitio) | [0.74](https://github.com/rxhanson/Rectangle/releases/download/v0.74/Rectangle0.74.dmg) | [0.74](https://github.com/rxhanson/Rectangle/releases/download/v0.74/Rectangle0.74.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) |
| **Karabiner-Elements** (cambiar teclas) | [12.10.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v12.10.0/Karabiner-Elements-12.10.0.dmg) | [12.10.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v12.10.0/Karabiner-Elements-12.10.0.dmg) | [13.7.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v13.7.0/Karabiner-Elements-13.7.0.dmg) | [14.13.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v14.13.0/Karabiner-Elements-14.13.0.dmg) | [14.13.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v14.13.0/Karabiner-Elements-14.13.0.dmg) | Actual (17.0) |
| **Stats** (CPU, memoria y temperatura) | Sin datos | [2.8.26](https://github.com/exelban/stats/releases/download/v2.8.26/Stats.dmg) | [2.11.67](https://github.com/exelban/stats/releases/download/v2.11.67/Stats.dmg) | [2.12.16](https://github.com/exelban/stats/releases/download/v2.12.16/Stats.dmg) (11.5) | Actual ([3.1.5](https://github.com/exelban/stats/releases/download/v3.1.5/Stats.dmg)) | Actual |
| **BetterDisplay** (monitores externos) | Sin datos | [1.4.15](https://github.com/waydabber/BetterDisplay/releases/download/v1.4.15/BetterDisplay-v1.4.15.dmg) (10.14.6) | [1.4.15](https://github.com/waydabber/BetterDisplay/releases/download/v1.4.15/BetterDisplay-v1.4.15.dmg) | [1.4.15](https://github.com/waydabber/BetterDisplay/releases/download/v1.4.15/BetterDisplay-v1.4.15.dmg) | [2.3.9](https://github.com/waydabber/BetterDisplay/releases/download/v2.3.9/BetterDisplay-v2.3.9.dmg) (12.4) | [4.3.7](https://github.com/waydabber/BetterDisplay/releases/download/v4.3.7/BetterDisplay-v4.3.7.dmg) (13.2) |
| **IINA** (vídeo) | [1.3.5](https://github.com/iina/iina/releases/download/v1.3.5/IINA.v1.3.5.dmg) | [1.3.5](https://github.com/iina/iina/releases/download/v1.3.5/IINA.v1.3.5.dmg) | [1.4.2](https://github.com/iina/iina/releases/download/v1.4.2/IINA.v1.4.2.dmg) | [1.4.2](https://github.com/iina/iina/releases/download/v1.4.2/IINA.v1.4.2.dmg) | Actual (1.5.2) | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** busca tu columna, descarga y desactiva las actualizaciones automáticas dentro de cada app.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Las utilidades más usadas del Mac también dejan atrás los sistemas antiguos. Todas guardan sus versiones anteriores en su sitio oficial, y aquí está cuál abre en tu macOS.

| Ficha | |
|---|---|
| Estado | 📚 Rectangle, Stats, BetterDisplay e IINA: mínimo leído en cada archivo · Karabiner: sus notas de versión · iTerm2: historial de Homebrew |
| Origen | GitHub de cada proyecto e iterm2.com |
| Precio | Gratis; BetterDisplay tiene funciones de pago |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalarlas

Descarga el archivo, arrastra la app a **Aplicaciones** y ábrela. Karabiner-Elements es distinto: trae un instalador, y macOS te pedirá permitir su controlador en **Preferencias del Sistema → Seguridad y privacidad**.

## Permisos

Rectangle y Karabiner necesitan permiso de **Accesibilidad** o de **Monitorización de entrada** (Preferencias del Sistema → Seguridad y privacidad → Privacidad). Sin él, la app abre pero no hace nada.

## Notas de cada una

- **Rectangle**: la 2.0 pide macOS 14. La 1.100 va desde Catalina hasta Ventura sin perder nada importante.
- **Karabiner-Elements**: la 13.0 dejó Mojave y anteriores, la 14.2 dejó Catalina y la 15.0 dejó Big Sur y Monterey. Al cambiar de versión, reinicia.
- **Stats**: en Macs con chip T2 o muy nuevos, los sensores pueden variar.
- **BetterDisplay**: la 1.4.15 pide 10.14.6. Si tu problema es un adaptador USB, mira [DisplayLink](../displaylink/).
- **IINA**: si un vídeo no abre, prueba [VLC](../vlc/), que sigue al día en todos estos sistemas.
- **Raycast**: Homebrew conserva la 1.50.0 para Catalina, la 1.94.4 para Big Sur y la 1.104.39 para Monterey, pero es un programa que depende de su servidor y no sabemos si siguen entrando.

## Y para programar con IA

**Ollama** pide hoy macOS 14. En Ventura, la última que abre es la **0.12.3** ([descarga en GitHub](https://github.com/ollama/ollama/releases/tag/v0.12.3)). En Mac Intel va solo con el procesador, así que usa modelos pequeños. Para un asistente en un Mac antiguo es más práctico [Claude Code](../claude-code/).

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| iTerm2 3.3.12 | `6811b520699e8331b5d80b5da1e370e0ed467e68bc56906f08ecfa986e318167` |
| iTerm2 3.4.16 | `b0941a008ead9f680e9f4937698b9b849acbb4e30ed1f3f100e3616cd6d49c0b` |
| iTerm2 3.5.14 | `585bd119e4cf3a5e6bfa6f3b6afecf416f02e28f8d81a3a1e949855da058cbdd` |
| iTerm2 3.6.11 | `36e78c5049560eaa8e122224f6652eb4b229c61cd5e7332d6d25b5c36f7398e7` |
| Rectangle 0.64 | `cf8c638b4ef68465059f1c0298c1371715be759bb334aa0cbcc435ee8459a1c7` |
| Rectangle 0.74 | `1117f3830f11dfd74e73d17f76072008a6c4545342842e4ba831410f36d2f968` |
| Rectangle 1.100 | `5cfbe9b68a558458302c5305cb7060491f68029338e2a4561c54a2981eb8622f` |
| Karabiner-Elements 12.10.0 | `53252f7d07e44f04972afea2a16ac595552c28715aa65ff4a481a1c18c8be2f4` |
| Karabiner-Elements 13.7.0 | `9ac5e53a71f3a00d7bdb2f5f5f001f70b6b8b7b2680e10a929e0e4c488c8734b` |
| Karabiner-Elements 14.13.0 | `826270a21b7f4df9b9a8c79c9aad4de8f48021f58eaacbee1d4f150c963c6cbc` |
| Stats 2.8.26 | `1a4b44ba02520683b0a6c192388f593c36dde4d15c784a22dccf0caefe81e8b7` |
| Stats 2.11.67 | `ea26a695ef2b5b690aeb117896867fc82e11d6b82ef96b917257ef2ec6510561` |
| Stats 2.12.16 | `8beab818b582d057e763c6b5537b8b8515427f942990a1a83906da92e607c29d` |
| BetterDisplay 1.4.15 | `26a75c3a4e95b076dcb7468e6ce9f9493675e4a9676fd267e5b32459db900077` |
| BetterDisplay 2.3.9 | `3ee043fd5893ab354efbc4c9a92295a21b365e55af34cc64612255878b746722` |
| BetterDisplay 4.3.7 | `be3ce2d57702156e1263e320a1868e6313818a78aa1b0b9ad4aee26d6e999928` |
| IINA 1.3.5 | `3b8b9199f41a18c2aa8b30e5824d0c9daccc1d59176832ea650f533fcbdc6a38` |
| IINA 1.4.2 | `2e0fd89fbba1c92a6c115171e5b51904883bb497fbe513a6961d080fbab08ff6` |

## Preguntas frecuentes

**¿Cuál es la última versión de Rectangle para macOS Catalina?**
La 1.100, que también sirve para Big Sur, Monterey y Ventura. La 2.0 pide macOS 14.

**¿Cuál es la última versión de iTerm2 para Catalina o Mojave?**
La 3.4.16, según Homebrew. En High Sierra, la 3.3.12.

**¿Qué Karabiner-Elements funciona en macOS Monterey?**
La 14.13.0. La 15 dejó de admitir macOS 11 y 12.

**¿Qué Karabiner-Elements funciona en Catalina?**
La 13.7.0. En High Sierra y Mojave, la 12.10.0.

**¿Funciona Stats en macOS Catalina?**
Sí, la 2.11.67. En Mojave, la 2.8.26.

**¿Funciona BetterDisplay en Catalina o Big Sur?**
Sí, la 1.4.15, que admite macOS 10.14.6 o posterior.

## Fuentes

- Versiones en GitHub: [Rectangle](https://github.com/rxhanson/Rectangle/releases), [Stats](https://github.com/exelban/stats/releases), [BetterDisplay](https://github.com/waydabber/BetterDisplay/releases), [IINA](https://github.com/iina/iina/releases) y [Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements/blob/main/NEWS.md)
- Historial de [iTerm2](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/i/iterm2.rb) y [Raycast](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/r/raycast.rb) en Homebrew

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
