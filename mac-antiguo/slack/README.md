# Slack en un Mac antiguo: qué hacer si la app ya no te deja entrar

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** La app de Slack pide **macOS 14**. En un Mac anterior, úsalo en el **navegador**: aquí tienes cuál vale.

## Slack en cada macOS

| macOS | App de Slack | Slack en el navegador |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | ❌ El último Firefox es el 78 |
| macOS 10.12 a 10.14 (Sierra, High Sierra, Mojave) | ❌ | ❌ Firefox 115 ESR y Chrome 116 no llegan al mínimo |
| **macOS 10.15 Catalina** | ❌ Fin de soporte: antes de 2024 | ✅ Con Firefox actual (Chrome 128 no llega) |
| macOS 11 Big Sur | ❌ Desde el 1 de septiembre de 2024 | ✅ Con Firefox actual (Chrome 138 no llega) |
| macOS 12 Monterey | ❌ Desde el 18 de mayo de 2026 | ✅ Con Firefox actual o Chrome 150 |
| macOS 13 Ventura | ❌ Desde el 9 de noviembre de 2026 | ✅ Con Firefox o Chrome actuales |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** si la app te pide actualizar y tu Mac tiene Catalina, Big Sur o Monterey, instala el **Firefox actual** y entra en [app.slack.com](https://app.slack.com). Es el mismo Slack, con los mismos canales y mensajes.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Desde el **9 de noviembre de 2026** la app de Slack pide **macOS 14**. Aquí está cómo seguir usando Slack en **High Sierra, Mojave, Catalina, Big Sur y Monterey**: qué navegador de cada macOS cumple lo que pide Slack y en cuáles ya no hay forma.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: según el fabricante, sin probar aquí |
| Fuente | Calendario de soporte y requisitos de Slack |
| Mínimo de la app | macOS 14 y Slack 4.47.59 |
| Mínimo en el navegador | Firefox 145 o Chrome 143 |
| Revisado | Diciembre de 2026 |

</details>

## Pasar de la app a Firefox

1. Instala o actualiza Firefox desde [mozilla.org](https://www.mozilla.org/firefox/). En **Firefox → Acerca de Firefox** debe poner 145 o más.
2. Entra en [app.slack.com](https://app.slack.com) y escribe la dirección de tu espacio de trabajo.
3. Cuando Firefox pregunte, permite las **notificaciones**.
4. Deja la pestaña fija: clic derecho en ella → **Fijar pestaña**. Se abrirá sola cada vez.

Las llamadas rápidas (*huddles*) funcionan en el navegador, pero Slack solo las admite en Firefox y Chrome, no en Safari.

## Por qué la app antigua ya no sirve

Con otras apps basta con quedarse en la última versión compatible. Con Slack no: cuando una versión de la app sale del calendario de soporte, **Slack no te deja entrar hasta que actualices**. Por eso no damos aquí un enlace a una versión vieja.

## Cuándo volverá a cambiar

Slack sube los mínimos dos veces al año, en **mayo y noviembre**. Con Firefox en Catalina, Big Sur o Monterey irás bien mientras Mozilla siga publicando Firefox para tu sistema; mira la [tabla de navegadores](../navegadores/).

## Preguntas frecuentes

**¿Funciona Slack en macOS Catalina?**
La app no, pero la web de Slack sí cumple los requisitos con el Firefox actual, que todavía se instala en Catalina. Slack pide Firefox 145 o posterior.

**¿Funciona la app de Slack en macOS Monterey?**
Ya no. Slack terminó el soporte de macOS 12 el 18 de mayo de 2026. En el navegador sí, con Firefox actual o Chrome 150.

**¿Puedo instalar una versión antigua de Slack?**
No sirve: Slack bloquea las versiones sin soporte y pide actualizar para entrar.

**¿Y en Mojave o High Sierra?**
No hay forma admitida: Slack pide Firefox 145 o Chrome 143, y en esos sistemas los últimos son Firefox 115 ESR y Chrome 116.

**¿Pierdo mis mensajes al usar el navegador?**
No. Los mensajes, canales y archivos están en los servidores de Slack y son los mismos.

## Fuentes

- [Slack: support lifecycle for operating systems, app versions and browsers](https://slack.com/help/articles/1500001836081-Slack-support-lifecycle-for-operating-systems-app-versions-and-browsers)
- [Slack: system requirements](https://slack.com/help/articles/115002037526-System-requirements-for-using-Slack)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
