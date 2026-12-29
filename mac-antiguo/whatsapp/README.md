# WhatsApp en un Mac antiguo: qué funciona en cada macOS

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** La app de WhatsApp pide **macOS 12.1**. En tu Mac puedes usar WhatsApp Web, y en Catalina, en su propia app.

## WhatsApp en cada macOS

| macOS | App oficial | Cómo usar WhatsApp |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | ❔ Firefox 78 es demasiado antiguo; no esperes que funcione |
| macOS 10.12 / 10.13 / 10.14 | ❌ | ❔ WhatsApp Web en [Firefox 115 ESR](../navegadores/), sin probar |
| **macOS 10.15 Catalina** | ❌ | ✅ [WhatsApp en una app propia](../../macos-catalina/whatsapp/), o WhatsApp Web en Firefox actual |
| macOS 11 Big Sur | ❌ Desde 2025 | 📚 WhatsApp Web en Firefox actual · ❔ la app de Catalina debería servir |
| macOS 12 Monterey (12.1 o posterior) | ✅ La actual | 📚 [whatsapp.com/download](https://www.whatsapp.com/download) o la App Store |
| macOS 13 Ventura o posterior | ✅ La actual | 📚 Igual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** de Monterey en adelante, instala la app normal. En Catalina, usa nuestra guía. En Big Sur o anterior, abre [web.whatsapp.com](https://web.whatsapp.com) en Firefox: son los mismos chats.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app de WhatsApp para Mac pide **macOS 12.1 Monterey** o posterior. Aquí está qué puedes usar en **High Sierra, Mojave, Catalina y Big Sur**, y cómo tener una **app de WhatsApp con su icono en el Dock** en Catalina.

| Ficha | |
|---|---|
| Estado | 📚 Según el Centro de ayuda de WhatsApp y el historial de Homebrew · ✅ la app propia, probada en Catalina |
| Mínimo de la app | macOS 12.1 |
| Mínimo de la web | La última versión de Chrome, Firefox, Edge, Opera o Safari, según WhatsApp |
| Revisado | 25 de diciembre de 2026 |

</details>

## La web de WhatsApp todavía dice «macOS 11»

En diciembre de 2026 las páginas de WhatsApp no se ponen de acuerdo: la de descarga aún habla de macOS 11, mientras que [su Centro de ayuda](https://faq.whatsapp.com/451924530376167/?cms_platform=mac-desktop) pide **macOS 12.1**. El archivo también pide macOS 12: Homebrew lo anotó ya en abril de 2025, con la versión 25.8.76. Si tienes Big Sur y la descarga no abre, es por eso.

## Usar WhatsApp Web

1. Abre [web.whatsapp.com](https://web.whatsapp.com) en tu navegador.
2. En el móvil: **WhatsApp → Dispositivos vinculados → Vincular un dispositivo**.
3. Escanea el código QR.
4. Deja marcada la opción de mantener la sesión iniciada.
5. En Firefox, clic derecho en la pestaña → **Fijar pestaña**, y permite las notificaciones.

WhatsApp dice que Safari solo sirve desde macOS 11: en Catalina o anterior, usa Firefox.

## Una app de WhatsApp en Catalina

En esta web hay una [guía para crear una app de WhatsApp en Catalina](../../macos-catalina/whatsapp/). Por dentro es el WhatsApp Web oficial, pero tiene su icono en el Dock, avisos y el número de mensajes sin leer. El script solo usa archivos oficiales y lo puedes leer entero antes de ejecutarlo.

En Big Sur debería funcionar igual, porque su Electron admite macOS 10.15 o posterior. No lo hemos probado.

## Por qué no damos una versión antigua

La WhatsApp de escritorio anterior (la 2.2335.9, de agosto de 2023) era otra app, y Meta la retiró: avisa de que hay que actualizar y no deja seguir. **Desconfía de las webs que ofrecen «WhatsApp para Catalina» o «WhatsApp para Mojave»**: les estarías dando acceso a tus chats.

**¿Tienes un PC con Windows antiguo?** Mira [WhatsApp y otras apps en Windows 7, 8.1 y 10](../../windows-antiguo/README.md).

## Preguntas frecuentes

**¿Funciona WhatsApp en macOS Catalina?**
La app oficial no, porque pide macOS 12.1. Sí funciona WhatsApp Web, en Firefox o como app propia con la guía de esta web.

**¿Funciona la app de WhatsApp en macOS Big Sur?**
Ya no. Desde 2025 pide macOS 12. Usa WhatsApp Web en el Firefox actual.

**¿Qué macOS pide WhatsApp para Mac?**
macOS 12.1 Monterey o posterior, según el Centro de ayuda de WhatsApp.

**¿Puedo descargar una versión antigua de WhatsApp para Mac?**
No sirve: las versiones antiguas dejan de conectar y piden actualizar. Tampoco es seguro bajarlas de otras webs.

**¿Funciona WhatsApp en High Sierra o Mojave?**
La app no. WhatsApp Web podría abrir en Firefox 115 ESR, pero no lo hemos probado y WhatsApp solo garantiza los navegadores actuales.

## Fuentes

- [WhatsApp: sobre WhatsApp para ordenadores](https://faq.whatsapp.com/451924530376167/?cms_platform=mac-desktop)
- [WhatsApp: navegadores compatibles](https://faq.whatsapp.com/803865374003522/?cms_platform=mac-desktop)
- [Historial de WhatsApp en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/w/whatsapp.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
