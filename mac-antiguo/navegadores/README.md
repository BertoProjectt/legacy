# Chrome para Catalina, Mojave y otros Mac antiguos: última versión en cada macOS

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** El último Chrome y Firefox para tu macOS, y **cuál sigue recibiendo parches de seguridad**.

> **¿Quieres el Chrome actual en Catalina?** Con dylibs puente se puede usar el Chrome 159: [Chrome actual en Catalina](../../macos-catalina/chrome-actual/), probado con YouTube.

## Última versión de Chrome y Firefox para cada macOS

| macOS | Último Chrome, de Google | Firefox | Recomendación |
|---|---|---|---|
| **10.11 El Capitan** | 103.0.5060.134 · [Descargar](https://dl.google.com/release2/chrome/fnc67wptv5dybsdbrounkk36mu_103.0.5060.134/GoogleChrome-103.0.5060.134.dmg) | 78.15 ESR · [Descargar](https://releases.mozilla.org/pub/firefox/releases/78.15.0esr/mac/es-ES/Firefox%2078.15.0esr.dmg) (sin parches desde 2021) | **Firefox 78.15 ESR**, con cuidado ([ver](../sierra/)) |
| **10.12 Sierra** | 103.0.5060.134 · [Descargar](https://dl.google.com/release2/chrome/fnc67wptv5dybsdbrounkk36mu_103.0.5060.134/GoogleChrome-103.0.5060.134.dmg) | 115 ESR · [Descargar](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/es-ES/Firefox%20115.47.0esr.dmg) | **Firefox 115 ESR** |
| **10.13 High Sierra** | 116.0.5845.187 · [Descargar](https://dl.google.com/release2/chrome/acmm55cy3sg73rcub4rfcdfjjmza_116.0.5845.187/GoogleChrome-116.0.5845.187.dmg) | 115 ESR · [Descargar](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/es-ES/Firefox%20115.47.0esr.dmg) | **Firefox 115 ESR** |
| **10.14 Mojave** | 116.0.5845.187 · [Descargar](https://dl.google.com/release2/chrome/acmm55cy3sg73rcub4rfcdfjjmza_116.0.5845.187/GoogleChrome-116.0.5845.187.dmg) | 115 ESR · [Descargar](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/es-ES/Firefox%20115.47.0esr.dmg) | **Firefox 115 ESR** |
| **10.15 Catalina** | 128.0.6613.138 · [Descargar](https://dl.google.com/release2/chrome/gtm24cqmnwgcp7dtscvlmsbrwa_128.0.6613.138/GoogleChrome-128.0.6613.138.dmg) · ✅ [159 adaptado](../../macos-catalina/chrome-actual/) | Actual (162) | **Firefox actual** |
| **11 Big Sur** | 138.0.7204.184 · [Descargar](https://dl.google.com/release2/chrome/acvbvqaeyyrjo6kygs27pc5y27ea_138.0.7204.184/GoogleChrome-138.0.7204.184.dmg) | Actual | **Firefox actual** |
| **12 Monterey** | 150.0.7871.125 · [Descargar](https://dl.google.com/release2/chrome/kjpfr4hhda65lyoxi6u4o42bke_150.0.7871.125/GoogleChrome-150.0.7871.125.dmg) | Actual | **Firefox actual** (o Chrome 150 mientras sirva) |
| 13 Ventura o superior | Actual | Actual | La que prefieras |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

<details class="ficha" markdown="1">
<summary>Más apps para tu macOS</summary>

[Safari](../safari/) · [WhatsApp](../whatsapp/) · [Office](../office/) · [Discord](../discord/) · [Zoom](../zoom/) · [ChatGPT en Mac Intel](../chatgpt-intel/) · [Photoshop](../photoshop/) · [Microsoft Teams](../teams/) · [Slack](../slack/) · [Steam](../steam/) · [Minecraft](../minecraft/) · [OBS Studio](../obs/) · [VLC](../vlc/) · [Notion](../notion/) · [1Password y Bitwarden](../1password-bitwarden/) · [Dropbox y Google Drive](../dropbox-google-drive/) · [todas las demás](../).

</details>

**En resumen: en un Mac antiguo, Firefox.** Mozilla sigue sacando Firefox para macOS 10.15 o superior, y para 10.12–10.14 mantiene **Firefox 115 ESR** con parches de seguridad **hasta marzo de 2027**. Chrome, en cambio, se queda congelado en la última versión que admitía tu macOS y deja de recibir parches.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La última versión de **Google Chrome** y **Firefox** que funciona en **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, y cuál conviene usar en cada uno para seguir teniendo parches de seguridad. Datos de las notas oficiales de Google y Mozilla (enlazadas abajo); Chrome 128 y Firefox actual comprobados en Catalina.

| Ficha | |
|---|---|
| Estado | 📚 Referencia |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Chrome 128.0.6613.138 y Firefox 161 · diciembre de 2026 |
| Revisado | Diciembre de 2026 |

</details>

## Google Chrome

Cuando Chrome deja de admitir tu macOS, se queda en la última versión compatible y muestra un aviso de que necesitas un macOS más nuevo para recibir futuras actualizaciones. **Sigue abriendo**, pero ya no recibe arreglos de seguridad.

- **10.13 y 10.14 → Chrome 116.** La última fue la 116.0.5845.187 (septiembre de 2023). La 117 ya pide macOS 10.15.
- **10.15 → Chrome 128.** La M128 fue la última de Chromium para Catalina. Es la que usamos en el Mac de pruebas.
- **11 Big Sur → Chrome 138.**
- **12 Monterey → Chrome 150.** La 151 ya no lo admite (julio de 2026).

### Descargar Chrome 128, 138, 150 o 116 desde Google

La página de descarga de Google solo muestra el Chrome actual, que no se instala en un macOS antiguo. Pero su servidor de actualizaciones sigue dando la última versión de cada sistema. Estos son los archivos que ofrece a cada macOS, preguntado el 25 de diciembre de 2026:

| macOS | Instalador oficial | SHA-256 que da Google |
|---|---|---|
| OS X 10.10 Yosemite | [GoogleChrome-87.0.4280.88.dmg](https://dl.google.com/release2/chrome/fTu1vgNsG3M-ZXoynxnQUA_87.0.4280.88/GoogleChrome-87.0.4280.88.dmg) | `bf1fe9c0809833f13e558029f6e01d5ec8c1761b405b3b19e3f1cd2cdc4aea1a` |
| 10.11 El Capitan, 10.12 Sierra | [GoogleChrome-103.0.5060.134.dmg](https://dl.google.com/release2/chrome/fnc67wptv5dybsdbrounkk36mu_103.0.5060.134/GoogleChrome-103.0.5060.134.dmg) | `cec46f072974f5eb82f660328d395cde5c3e6b2056e5ccba628a7af1c722123a` |
| 10.13 High Sierra, 10.14 Mojave | [GoogleChrome-116.0.5845.187.dmg](https://dl.google.com/release2/chrome/acmm55cy3sg73rcub4rfcdfjjmza_116.0.5845.187/GoogleChrome-116.0.5845.187.dmg) | `9c338299144c8eabe355e2cfb740dfd1f3d8fe42732f2e015e9901c0b9c499aa` |
| **10.15 Catalina** | [GoogleChrome-128.0.6613.138.dmg](https://dl.google.com/release2/chrome/gtm24cqmnwgcp7dtscvlmsbrwa_128.0.6613.138/GoogleChrome-128.0.6613.138.dmg) | `c1dea7dc078ac4a773fb95fd5f14e2d501f3981cb329180859c7378811e1b59b` |
| 11 Big Sur (Intel, M1) | [GoogleChrome-138.0.7204.184.dmg](https://dl.google.com/release2/chrome/acvbvqaeyyrjo6kygs27pc5y27ea_138.0.7204.184/GoogleChrome-138.0.7204.184.dmg) | `28cf5f2b9cda5cd09d55f09137d6f447122f1fb5710a59f8128f5880e11df0f6` |
| 12 Monterey (Intel, M1) | [GoogleChrome-150.0.7871.125.dmg](https://dl.google.com/release2/chrome/kjpfr4hhda65lyoxi6u4o42bke_150.0.7871.125/GoogleChrome-150.0.7871.125.dmg) | `ba531ef803fae5df550763bbbe12e7497f9d51f0bb5ea59de0668e1105c605a7` |

1. Descarga el archivo de tu macOS y comprueba que es el auténtico. Si el resultado coincide con el de la tabla, no se ha modificado:

```bash
shasum -a 256 ~/Downloads/GoogleChrome-*.dmg
```

2. Abre el `.dmg` y arrastra **Google Chrome** a **Aplicaciones**.

No hemos instalado estos archivos: los enlaces y los SHA-256 salen de la respuesta de Google. **Estas versiones ya no reciben parches de seguridad**, así que úsalas solo para lo que Firefox no haga bien. Y no instales Chrome de webs de descargas no oficiales.

Para ver tu versión: menú **Chrome → Acerca de Google Chrome**, o en la Terminal:

```bash
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "/Applications/Google Chrome.app/Contents/Info.plist"
```

## Firefox

- **10.15 Catalina, 11 Big Sur, 12 Monterey:** el **Firefox actual** (162 en diciembre de 2026) pide macOS 10.15 o superior. Descárgalo de [firefox.com](https://www.firefox.com).
- **10.12 Sierra, 10.13 High Sierra, 10.14 Mojave:** **Firefox 115 ESR**. Mozilla lo ofrece automáticamente al descargar desde esos sistemas y le da parches de seguridad hasta marzo de 2027. Descarga directa de Mozilla: [115.47.0 ESR](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/es-ES/Firefox%20115.47.0esr.dmg), la de diciembre de 2026. Después se actualiza sola.

## Safari, Edge, Brave, Opera y Vivaldi en cada macOS

| macOS | [Safari](../safari/) | [Edge](../edge/) | [Brave](../brave/) | [Opera](../opera-vivaldi/) | [Vivaldi](../opera-vivaldi/) |
|---|---|---|---|---|---|
| 10.13 High Sierra | 13.1.2 | 116 | 1.57.64 | 102 | 6.2 |
| 10.14 Mojave | 14.1.2 | 116 | 1.57.64 | 102 | 6.2 |
| **10.15 Catalina** | 15.6.1 | 128 | 1.69.168 · [1.101 adaptado](../../macos-catalina/brave-actual/) ✅ | 114 | 6.9 |
| 11 Big Sur | 16.6.1 | 138 | 1.80.125 | 122 | 7.5 |
| 12 Monterey | 17.6 | 150 | 1.92.144 | 134 | 8.1 |
| 13 Ventura | 18.6 | Actual | Actual | Actual | Actual |

Todos menos Safari son Chromium por dentro: dejan tu macOS a la vez que Chrome. Safari va con el sistema y no se puede actualizar aparte: si las webs te fallan en él, mira [qué hacer con Safari en un Mac antiguo](../safari/).

## ¿Y las apps hechas con Chromium?

Claude Desktop, VS Code, Spotify, Slack, Discord y WhatsApp usan Chromium/Electron por dentro, así que dejan tu macOS al mismo tiempo que Chrome. Ver la [tabla de apps por versión de macOS](../), [Claude Desktop](../claude-desktop/) y [VS Code](../vscode/).

**¿Tienes un PC con Windows antiguo?** Mira [Chrome 109 y Firefox 115 para Windows 7 y 8.1](../../windows-antiguo/navegadores/README.md).

## Preguntas frecuentes

**¿Cuál es la última versión de Chrome para Catalina?**
La última oficial es Chrome 128 (128.0.6613.138); desde la 129 pide macOS 11. Si quieres el Chrome actual (159), se puede adaptar en tu Mac con [esta guía](../../macos-catalina/chrome-actual/), probada con YouTube.

**¿Cuál es la última versión de Chrome para Mojave o High Sierra?**
Chrome 116.0.5845.187. Desde la 117 pide macOS 10.15.

**¿Cuál es la última versión de Chrome para Big Sur? ¿Y para Monterey?**
Big Sur: Chrome 138.0.7204.184. Monterey: Chrome 150.0.7871.125. Los dos se pueden descargar aún del servidor de Google, con los enlaces de esta página.

**¿Qué navegador es más seguro en un Mac antiguo?**
Firefox: el actual en 10.15 o superior, y Firefox 115 ESR (parches hasta marzo de 2027) en 10.12–10.14.

**¿Cuál es la última versión de Microsoft Edge para Monterey o Big Sur?**
Edge 150 en Monterey y Edge 138 en Big Sur. Los instaladores oficiales están en la [página de Edge](../edge/).

**¿Cuál es la última versión de Brave para Catalina?**
La oficial es la 1.69.168. También puedes adaptar la actual con [la guía de Brave en Catalina](../../macos-catalina/brave-actual/).

**¿Hasta cuándo funcionará Chrome en macOS Ventura?**
Google no ha dado fecha. En diciembre de 2026 la versión actual sigue pidiendo macOS 13, así que en Ventura se actualiza con normalidad.

**¿Funciona claude.ai en un Mac antiguo?**
Sí, en cualquiera de estos navegadores. Para la app de escritorio, ver [Claude Desktop en un Mac antiguo](../claude-desktop/).

**¿Puedo descargar todavía Chrome 128 para Catalina (o Chrome 138 para Big Sur)?**
Sí, del propio servidor de Google. Su página de descarga solo enseña el Chrome actual, pero su servicio de actualizaciones sigue dando la 128 para Catalina, la 138 para Big Sur, la 150 para Monterey y la 116 para High Sierra y Mojave. Los enlaces y sus SHA-256 están en la tabla de arriba. Ya no reciben parches: para el día a día es más seguro Firefox.

**Chrome dice que necesito un macOS más nuevo para recibir actualizaciones. ¿Sigue funcionando?**
Sí. Chrome sigue abriendo en la última versión de tu sistema (128 en Catalina, 138 en Big Sur, 150 en Monterey, 116 en High Sierra y Mojave), pero ya no recibe parches de seguridad. Para navegar a diario en un Mac antiguo, Firefox es la opción más segura.

## Fuentes

- Chrome 116.0.5845.187, la última para 10.13/10.14 — [TidBITS](https://talk.tidbits.com/t/final-google-chrome-for-macos-10-13-and-10-14/24382)
- Versión, enlace y SHA-256 de cada instalador — servicio de actualizaciones de Google (`update.googleapis.com`), preguntado el 25 de diciembre de 2026 con cada versión de macOS
- M128, la última para 10.15 — [Chromium embedder-dev](https://groups.google.com/a/chromium.org/g/embedder-dev/c/7krCQcXLq1Y)
- Chrome 138, la última para Big Sur — [MacRumors](https://www.macrumors.com/2025/07/16/google-chrome-138-last-version-support-mac-big-sur/)
- Chrome 150, la última para Monterey — [PiunikaWeb](https://piunikaweb.com/2026/07/01/chrome-151-rolling-out-end-of-support-macos-monterey/) · [9to5Google](https://9to5google.com/2026/01/23/google-chrome-ending-support-for-macos-monterey-in-july-2026/)
- Requisitos de Chrome — [Google](https://support.google.com/chrome/a/answer/7100626)
- Firefox 115 ESR para 10.12–10.14 — [Mozilla](https://support.mozilla.org/kb/firefox-users-macos-1012-1013-1014-moving-to-extended-support)
- Requisitos de Firefox (macOS 10.15 o superior) — [firefox.com](https://www.firefox.com/firefox/system-requirements)
- Safari 15.6.1 para Catalina y Big Sur — [MacRumors](https://www.macrumors.com/2022/08/18/safari-security-update-macos-big-sur-catalina/)

[← Todas las apps por versión de macOS](../)
