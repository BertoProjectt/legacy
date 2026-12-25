# Telegram en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ Telegram 7.5.3 probado en Catalina · 📚 el resto, según el fabricante.** Qué Telegram abre en tu Mac, desde **Mountain Lion**, con el enlace del propio Telegram.

## Última versión de Telegram para cada macOS

| macOS | Último Telegram Desktop | Descarga oficial |
|---|---|---|
| OS X 10.6 Snow Leopard / 10.7 Lion | 1.8.15 (32 bits) | `updates.tdesktop.com/tmac32/tsetup32.1.8.15.dmg` |
| OS X 10.8 Mountain Lion / 10.9 Mavericks | 1.8.15 | `updates.tdesktop.com/tmac/tsetup.1.8.15.dmg` |
| OS X 10.10 Yosemite / 10.11 El Capitan | 2.4.4 | `updates.tdesktop.com/tosx/tsetup-osx.2.4.4.dmg` |
| macOS 10.12 Sierra | 4.9.9 | `td.telegram.org/tmac/tsetup.4.9.9.dmg` |
| macOS 10.13 High Sierra / 10.14 Mojave | **La actual** (7.5.3) | [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) |
| **macOS 10.15 Catalina** | **La actual (7.5.3)** ✅ probada | [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) |
| macOS 11 Big Sur / 12 Monterey | La actual | [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) |

**¿Y el resto de apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** desde High Sierra funciona el Telegram normal de telegram.org (pide macOS 10.13, `LSMinimumSystemVersion 10.13`). En Sierra y anteriores, el propio Telegram guarda en sus servidores la última versión para tu sistema; los enlaces de arriba son los de su [historial de versiones](https://telegram.org/desktop/changelog?setln=es). Esas versiones antiguas no se actualizan; nosotros solo probamos la actual, en Catalina.

**El otro cliente oficial, *Telegram para macOS*** (la app nativa de [macos.telegram.org](https://macos.telegram.org)): la versión 13.5.0 también pide macOS 10.13 (`LSMinimumSystemVersion 10.13`), firmada por TELEGRAM MESSENGER LLP (6N38VWS5BX) y notarizada. Leímos sus datos, pero probamos Telegram Desktop.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Telegram Desktop** funciona en cada Mac antiguo, de **OS X 10.8 Mountain Lion a macOS 12 Monterey**, con los enlaces del propio Telegram a las versiones antiguas, y cómo arreglar el mensaje *«can't start from here… App Translocation»*.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ 7.5.3 probado en Catalina: se instala, se abre y muestra *Start Messaging* |
| Fuente | [Historial de versiones de Telegram Desktop](https://telegram.org/desktop/changelog?setln=es) (enlaces oficiales a versiones antiguas) y el `Info.plist` de la app |
| Firma | Developer ID Application: Telegram FZ-LLC (C67CF9S4VU), notarizada, universal (Intel y Apple Silicon) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Cómo instalarlo en Catalina (y en cualquier macOS 10.13 o posterior)

1. Descárgalo de [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) (en diciembre de 2026 es `td-setup-mac-7.5.3.dmg`, 194 MB).
2. Abre el `.dmg` y **arrastra Telegram a la carpeta Aplicaciones** en la ventana que aparece.
3. Abre **Telegram desde Aplicaciones** (no desde la ventana del disco). La primera vez macOS pregunta *«Telegram es una app descargada de Internet. ¿Seguro que quieres abrirla?»*: pulsa **Abrir**.
4. Verás *Telegram Desktop — Start Messaging* (o *Continuar en español*). Inicia sesión con tu móvil como siempre.

Opcional, comprueba que es de Telegram:
```bash
codesign -dv --verbose=2 /Applications/Telegram.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
spctl -a -vv /Applications/Telegram.app
```
Tiene que decir **Developer ID Application: Telegram FZ-LLC (C67CF9S4VU)**, `accepted` y `source=Notarized Developer ID`.

## «Telegram Desktop can't start from here» (App Translocation)

Si Telegram muestra *«can't start from here… read-only temporary location (App Translocation)… Please reinstall the app»* con un solo botón **Quit**, macOS la está abriendo desde una copia oculta porque no la moviste tú. **Solución:** ciérrala, arrastra Telegram del disco a Aplicaciones con el Finder, expulsa el disco y ábrela desde Aplicaciones aceptando el aviso *Abrir*. A nosotros nos salió ese mensaje cuando la app la copió un script; instalada a mano como arriba, se abrió normal.

## Preguntas frecuentes

**¿Telegram funciona en macOS Catalina?**
Sí. El Telegram Desktop actual (7.5.3 en diciembre de 2026) admite macOS 10.13 y posteriores. Lo instalamos y abrimos en un MacBook Pro de 2013 con Catalina.

**¿Cuál es el último Telegram para macOS Sierra?**
Telegram Desktop 4.9.9. Telegram lo enlaza en su propio historial de versiones: td.telegram.org/tmac/tsetup.4.9.9.dmg.

**¿Y para El Capitan o Yosemite?**
Telegram Desktop 2.4.4 (updates.tdesktop.com/tosx/tsetup-osx.2.4.4.dmg). Para 10.8 y 10.9, la 1.8.15.

**¿Por qué Telegram dice «can't start from here»?**
Porque macOS la está abriendo desde una copia temporal de solo lectura (App Translocation). Arrastra Telegram a Aplicaciones con el Finder y ábrela desde allí.

**¿Tengo que actualizar macOS para usar Telegram?**
No. Desde High Sierra funciona la versión actual, y para sistemas más antiguos Telegram guarda la última versión compatible.

## Fuentes

- [Historial de versiones de Telegram Desktop](https://telegram.org/desktop/changelog?setln=es): las versiones actuales piden macOS 10.13 o posterior, y enlaces oficiales a la v4.9.9 (10.12), v2.4.4 (10.10–10.11) y v1.8.15 (10.6–10.9)
- Comprobado aquí: `telegram.org/dl/desktop/mac` → `td.telegram.org/mac/td-setup-mac-7.5.3.dmg`, SHA-256 `b8a20a21bb48ec9d67aada4435dbe420e540dcbfd5745dae6987ba61cee8fc65`, `LSMinimumSystemVersion 10.13`, abierto en macOS 10.15.7 en diciembre de 2026
