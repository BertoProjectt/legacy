# Notion en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el propio instalador de cada versión.** La app de Notion actual pide **macOS 13**. **Descarga aquí la última para tu macOS**, directa del servidor de Notion.

## Última versión de Notion para cada macOS

| macOS | Última Notion | Mac Intel | Mac M1 o posterior | Motivo |
|---|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **2.1.15** | [Descargar](https://desktop-release.notion-static.com/Notion-2.1.15.dmg) | — | La 2.1.17 pide macOS 10.13 |
| macOS 10.13 High Sierra / 10.14 Mojave | **2.3.2** | [Descargar](https://desktop-release.notion-static.com/Notion-2.3.2.dmg) | — | La 3.0.0 pide macOS 10.15 |
| **macOS 10.15 Catalina** | **3.18.0** · o la [7.48 adaptada](../../macos-catalina/notion-actual/) | [Descargar](https://desktop-release.notion-static.com/Notion-3.18.0.dmg) | — | La 4.0.0 pide macOS 11 |
| macOS 11 Big Sur | **6.4.0** | [Descargar](https://desktop-release.notion-static.com/Notion-6.4.0.dmg) | [Descargar](https://desktop-release.notion-static.com/Notion-6.4.0-arm64.dmg) | La 7.0.0 pide macOS 12 |
| macOS 12 Monterey | **7.37.1** | [Descargar](https://desktop-release.notion-static.com/Notion-7.37.1.dmg) | [Descargar](https://desktop-release.notion-static.com/Notion-7.37.1-arm64.dmg) | La 7.38.1 pide macOS 13 |
| macOS 13 Ventura o posterior | Actual (7.48) | [notion.com](https://www.notion.com/desktop) | [notion.com](https://www.notion.com/desktop) | — |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Monterey, Notion 7.37.1; en Big Sur, la 6.4.0; en Catalina, la 3.18.0; en Mojave y High Sierra, la 2.3.2. Tus páginas están en la nube de Notion: si la app antigua no te deja entrar, abre [notion.so](https://www.notion.so) en [Firefox](../navegadores/) y sigue donde lo dejaste.

<details class="ficha" markdown="1">
<summary>Más apps para tu macOS</summary>

[Navegadores](../navegadores/) · [Spotify](../spotify/) · [Safari](../safari/) · [WhatsApp](../whatsapp/) · [Office](../office/) · [Discord](../discord/) · [Zoom](../zoom/) · [ChatGPT en Mac Intel](../chatgpt-intel/) · [Photoshop](../photoshop/) · [Microsoft Teams](../teams/) · [Slack](../slack/) · [Steam](../steam/) · [Minecraft](../minecraft/) · [OBS Studio](../obs/) · [VLC](../vlc/) · [1Password y Bitwarden](../1password-bitwarden/) · [Dropbox y Google Drive](../dropbox-google-drive/) · [todas las demás](../).

</details>

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app de Notion para Mac pide **macOS 13 Ventura** desde octubre de 2026. Aquí está la última versión para **El Capitan, Sierra, High Sierra, Mojave, Catalina, Big Sur y Monterey**, y qué hacer si no te deja entrar.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: el macOS mínimo que declara cada versión dentro de la app (`LSMinimumSystemVersion`) |
| Origen | Servidor de descargas de Notion |
| Mínimo actual | macOS 13 Ventura |
| Revisado | 29 de diciembre de 2026: enlaces, mínimos y SHA-256 |

</details>

## Instalar la versión de tu macOS

1. Descarga el `.dmg` de tu fila. Mira qué Mac tienes en el menú Apple → **Acerca de este Mac**: si pone **Intel**, usa la primera columna de descargas; si pone **Apple M1** o posterior, la segunda.
2. Ábrelo y arrastra **Notion** a **Aplicaciones**.
3. Inicia sesión con tu cuenta.

La app puede avisar de que hay una actualización. No la aceptes: la nueva pide un macOS más reciente. Notion decide hasta cuándo deja entrar con versiones antiguas, y no lo ha publicado. Cuanto más antigua es la tuya, más fácil es que te pida actualizar: si pasa, usa el navegador.

**«No puedes usar esta versión de la aplicación Notion con esta versión de macOS»** significa que has bajado la versión actual o una de otra fila. Bórrala e instala la de tu macOS.

## Notion en Firefox, como si fuera una app

1. Abre [notion.so](https://www.notion.so) e inicia sesión.
2. Clic derecho en la pestaña → **Fijar pestaña**. Se abrirá sola cada vez.
3. Antes de quedarte sin conexión, ten en cuenta que en el navegador necesitas internet.

## La versión actual en Catalina

La [guía de Notion actual en Catalina](../../macos-catalina/notion-actual/) adapta la app oficial en tu Mac. Está probada en un MacBook Pro de 2013 hasta el inicio de sesión.

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| 2.1.15, Intel | `cd04c42533342a1ba2c1bfb345ce1ab3106842a5aa250bf04eeae56068c5b755` |
| 2.3.2, Intel | `4d9125c672fc48baba7c86ccdc40feafb7dbfc1e8739d4318dbac63422ad0ecb` |
| 3.18.0, Intel | `9721342ab5e19fbd66a3d5403c6c76767d1550d7469de28afce180f7cb6d1f62` |
| 6.4.0, Intel | `778fabecce284735e1eb5a2463b776b080bfc2a857511fe4a56f1cbe993d7858` |
| 6.4.0, M1 | `49200a779cd4b8f1eadbe7e901ae14216689337d7db2b7ceba616be178b925a4` |
| 7.37.1, Intel | `2d1d7916290b6f093098d424a565fc8cf00eff0c9d8f9f0f3b4b000f3d205b81` |
| 7.37.1, M1 | `730773ed44c78010968fa3af9ec5d4e5b91021149cbf04b729799091ca785a51` |

## Preguntas frecuentes

**¿Cuál es la última versión de Notion para macOS Monterey?**
La 7.37.1, de octubre de 2026. La 7.38.1 ya pide macOS 13.

**¿Cuál es la última versión de Notion para macOS Big Sur?**
La 6.4.0, de enero de 2026. La 7.0.0, de una semana después, pide macOS 12.

**¿Funciona Notion en macOS Catalina?**
Sí. La última app oficial es la 3.18.0, de octubre de 2024: la 4.0.0 ya pide macOS 11. En Firefox va la web, y con nuestra [guía de Notion actual](../../macos-catalina/notion-actual/) puedes adaptar la 7.48 en tu Mac.

**¿Qué Notion funciona en Mojave o High Sierra?**
La 2.3.2, de noviembre de 2023. La 3.0.0 pide macOS 10.15.

**¿Y en Sierra o El Capitan?**
La 2.1.15, de abril de 2023, que pide OS X 10.11.

**¿Pierdo mis páginas si cambio de versión?**
No. Están en los servidores de Notion. Solo asegúrate de que lo último que escribiste sin conexión se haya sincronizado.

**¿Y Notion Calendar?**
Es otra app con otros requisitos: Notion dice que admite macOS 11 o posterior.

## Fuentes

- [Notion: requisitos del sistema](https://www.notion.com/help/system-requirements-for-notion)
- [Notion Calendar: apps](https://www.notion.com/help/notion-calendar-apps)
- [Historial de Notion en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/n/notion.rb): versiones, fechas y SHA-256. El mínimo de macOS que apunta para la 4.0 a la 4.1.2 (Catalina) no coincide con el de la propia app, que pide macOS 11: aquí usamos el de la app
- Servidor de descargas de Notion (`desktop-release.notion-static.com`): `LSMinimumSystemVersion` y versión de Electron leídos dentro de cada instalador

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
