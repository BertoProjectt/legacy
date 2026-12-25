# Notion en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante · ✅ la actual, adaptada, en Catalina.** La app de Notion pide **macOS 13**. Aquí tienes la última para tu macOS y qué hacer si no hay.

## Última versión de Notion para cada macOS

| macOS | Última app (Intel) | En el navegador |
|---|---|---|
| macOS 10.13 / 10.14 | Sin datos fiables | ❔ [Firefox 115 ESR](../navegadores/), sin probar |
| **macOS 10.15 Catalina** | **[4.1.2](https://desktop-release.notion-static.com/Notion-4.1.2.dmg)** · o la [7.48 adaptada](../../macos-catalina/notion-actual/) ✅ | Firefox actual |
| macOS 11 Big Sur | **[6.4.0](https://desktop-release.notion-static.com/Notion-6.4.0.dmg)** | Firefox actual |
| macOS 12 Monterey | **[7.37.1](https://desktop-release.notion-static.com/Notion-7.37.1.dmg)** | Firefox actual |
| macOS 13 Ventura o posterior | Actual (7.48) | Cualquiera |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** todo lo que tienes en Notion está en su nube. Si la app no abre, entra en [notion.so](https://www.notion.so) con Firefox y sigue donde lo dejaste. Si prefieres la app, instala la de tu fila.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app de Notion para Mac pide **macOS 13 Ventura** desde octubre de 2026. Aquí está la última versión para **Catalina, Big Sur y Monterey**, y qué hacer en **High Sierra y Mojave**.

| Ficha | |
|---|---|
| Estado | 📚 Referencia: Notion para el mínimo actual; el historial de Homebrew para las versiones anteriores · ✅ la adaptada, probada en Catalina |
| Origen | Servidor de descargas de Notion |
| Mínimo actual | macOS 13 Ventura |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalar la versión de tu macOS

1. Descarga el `.dmg` de tu fila. Los enlaces son para **Mac Intel**. En un Mac con M1 o posterior, el archivo tiene el mismo nombre acabado en `-arm64.dmg`.
2. Ábrelo y arrastra **Notion** a **Aplicaciones**.
3. Inicia sesión con tu cuenta.

La app puede avisar de que hay una actualización. No la aceptes: la nueva pide macOS 13. No sabemos hasta cuándo dejará Notion entrar con versiones antiguas; si un día te lo impide, usa el navegador.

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
| 4.1.2, Intel | `7c3a8356f5da4c0d4ab8b1ebcb6ee81a11cd246ac9dadb544ffe9636a38d129a` |
| 6.4.0, Intel | `778fabecce284735e1eb5a2463b776b080bfc2a857511fe4a56f1cbe993d7858` |
| 7.37.1, Intel | `2d1d7916290b6f093098d424a565fc8cf00eff0c9d8f9f0f3b4b000f3d205b81` |

## Preguntas frecuentes

**¿Cuál es la última versión de Notion para macOS Monterey?**
La 7.37.1, de octubre de 2026. La 7.38.1 ya pide macOS 13.

**¿Cuál es la última versión de Notion para macOS Big Sur?**
La 6.4.0. La 7.0.0, de enero de 2026, pide macOS 12.

**¿Funciona Notion en macOS Catalina?**
Sí. La última app oficial es la 4.1.2, en Firefox va la web, y además hemos adaptado la 7.48 en Catalina.

**¿Pierdo mis páginas si cambio de versión?**
No. Están en los servidores de Notion. Solo asegúrate de que lo último que escribiste sin conexión se haya sincronizado.

**¿Y Notion Calendar?**
Es otra app con otros requisitos: Notion dice que admite macOS 11 o posterior.

## Fuentes

- [Notion: requisitos del sistema](https://www.notion.com/help/system-requirements-for-notion)
- [Notion Calendar: apps](https://www.notion.com/help/notion-calendar-apps)
- [Historial de Notion en Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/n/notion.rb): versiones, mínimos y SHA-256

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
