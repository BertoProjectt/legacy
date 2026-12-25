# Zoom en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ Zoom 7.2.5 probado en Catalina · 📚 el resto, según el fabricante.** El Zoom actual funciona en **Catalina**. En Mojave y anteriores la app ya no entra en las reuniones.

## Última versión de Zoom para cada macOS

| macOS | Última app de Zoom | ¿Entra hoy en reuniones? |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | Zoom los dejó en noviembre de 2024 | ❌ No: la app es demasiado antigua |
| macOS 10.13 High Sierra / 10.14 Mojave | **6.7.6** (febrero de 2026) | ❌ No: Zoom pide la app 7.1.5 o posterior desde agosto de 2026 |
| **macOS 10.15 Catalina** | **La actual (7.2.5)** ✅ probada | ✅ Sí |
| macOS 11 Big Sur | La actual | ✅ Sí |
| macOS 12 Monterey | La actual | ✅ Sí |

**¿Y el resto de apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, Big Sur y Monterey instala el Zoom normal de zoom.us: todavía los admite. En Mojave o anteriores la app ya no entra en las reuniones; entra desde el navegador con el cliente web del propio Zoom (el enlace *Join from your browser* de la invitación).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué **Zoom Workplace** (la app de reuniones de Zoom) funciona en **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, por qué en Mojave y anteriores la app ya no entra en las reuniones y cómo instalarla en Catalina con el instalador de Zoom.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ 7.2.5 (90525) probado en Catalina: se instala, se abre y muestra *Sign in / Join a meeting* |
| Fuente | Instalador oficial de Zoom (`zoom.us/client/latest/Zoom.pkg`) y notas de versión de Zoom |
| Firma | Developer ID Installer y Application: Zoom Communications, Inc. (BJ4HAAB9B3), notarizado |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Por qué importa la versión que tienes

- **Zoom 7.0** (marzo de 2026) subió el mínimo a **macOS 10.15 Catalina**. Zoom 6.7.6 fue la última para High Sierra y Mojave.
- Además, Zoom fija cada pocos meses una **versión mínima de la app**. Desde agosto de 2026 es la **7.1.5**: una app más antigua (como la 6.7.6) tiene que actualizarse o pasar al cliente web antes de entrar. Por eso en Mojave la app ya no basta, aunque se abra.
- En Catalina la app actual sigue hecha para 10.15 (`LSMinimumSystemVersion 10.15`), así que recibe actualizaciones y las reuniones funcionan.

## Cómo instalarlo en Catalina

1. Descarga el instalador oficial de Zoom: `https://zoom.us/client/latest/Zoom.pkg` (o desde [zoom.us/download](https://zoom.us/download)).
2. Opcional, antes de instalar, comprueba que es de Zoom:
   ```bash
   spctl -a -vv -t install ~/Downloads/Zoom.pkg
   ```
   Tiene que decir `accepted`, `source=Notarized Developer ID` y **Developer ID Installer: Zoom Communications, Inc. (BJ4HAAB9B3)**.
3. Abre el `.pkg`, pulsa **Continuar** e **Instalar** y escribe la contraseña de tu Mac. Zoom la pide porque instala un ayudante para el audio y para compartir pantalla.
4. Abre **zoom.us** desde Aplicaciones. Verás *The installation was successful* y la pantalla *Sign in / Join a meeting*.

**Lo que vimos en Catalina:** Zoom Workplace 7.2.5 (90525), `LSMinimumSystemVersion 10.15`, versión Intel, firma y notarización válidas. Se abrió sin errores ni avisos de «necesitas un macOS más nuevo» y siguió funcionando.

**Para desinstalarlo:** en la barra de menús, **zoom.us › Desinstalar Zoom** (pide tu contraseña).

## Preguntas frecuentes

**¿Zoom sigue funcionando en macOS Catalina?**
Sí. El Zoom Workplace actual (7.2.5 en diciembre de 2026) sigue admitiendo macOS 10.15. Lo instalamos y abrimos en un MacBook Pro de 2013 con Catalina.

**¿Cuál es la última versión de Zoom para Mojave o High Sierra?**
Zoom Workplace 6.7.6 (febrero de 2026). Desde la 7.0, Zoom pide macOS 10.15. Pero desde agosto de 2026 Zoom exige la app 7.1.5 o posterior para entrar en reuniones, así que en Mojave y High Sierra usa el cliente web desde el enlace de la invitación.

**¿Por qué Zoom dice que tengo que actualizar para entrar en una reunión?**
Porque Zoom sube la versión mínima de la app cada pocos meses. Si tu macOS no puede instalar esa versión, entra con *Join from your browser*.

**¿Zoom pide la contraseña al instalarlo?**
Sí, el instalador .pkg de Zoom pide la contraseña del Mac porque instala un ayudante del sistema. Es el instalador del propio Zoom, firmado y notarizado.

**¿Tengo que actualizar macOS para usar Zoom en Catalina?**
No. Zoom sigue admitiendo Catalina, así que la descarga normal de zoom.us se instala y funciona.

## Fuentes

- Instalador oficial de Zoom: `zoom.us/client/latest/Zoom.pkg` → `cdn.zoom.us/prod/7.2.5.90525/Zoom.pkg` (`Distribution` exige macOS 10.15), comprobado aquí en diciembre de 2026
- [TidBITS: Zoom Workplace 6.7.6](https://talk.tidbits.com/t/zoom-workplace-6-7-6/32896), la última para macOS 10.13 y 10.14, según las notas de Zoom
- [UW–Madison: versión mínima de Zoom 7.1.5 desde el 21 de agosto de 2026](https://kb.wisc.edu/news/real-estate-news/zoom.us/kb.wisc.edu/helpdesk/news.php?id=14281)
- [UC Riverside: Zoom deja macOS 10.12 y anteriores (noviembre de 2024)](https://lists.ucr.edu/pipermail/tech-bulletin/2024-October/000198.html)
