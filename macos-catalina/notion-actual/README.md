# Notion actual (7.48) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona (probado hasta el inicio de sesión).** El Notion oficial de hoy, que pide macOS 13, **adaptado en tu Mac**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app de escritorio de Notion pide **macOS 13 Ventura**. Estos scripts descargan el Notion oficial y lo adaptan **en tu Mac** con dylibs puente, el mismo kit que [Signal actual](../signal-actual/), y un ajuste que evita que la ventana se quede en blanco. Te queda **«Notion»** en Aplicaciones.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Notion 7.48.0 · Electron 45.3 · Chromium 156 · abre y muestra el inicio de sesión a 60 fps · ❔ páginas y modo sin conexión sin probar · ⚠️ sin GPU |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | `.dmg` oficial de `notion.so`, con la firma de Notion Labs (`LBQJ96FQ8D`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Notion. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

El Notion de escritorio actual pide macOS 13. En Catalina puedes usar Notion en el navegador, pero no la app. Hay tres obstáculos:

1. A su Electron 45 le faltan funciones de macOS 11–13.
2. Algunos binarios se quedan sin sitio en la cabecera para la firma después de reenlazarlos.
3. En Catalina, Chromium cree que la ventana está tapada («oclusión»): la página no se dibuja y la app parece congelada.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/notion-actual
bash build.sh                 # unos 4 minutos -> dist/Notion.app
bash install.sh               # -> /Applications/Notion.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh tools/port.sh` (sales con `q`).

Abre **Notion** desde Aplicaciones y pulsa **Continuar en el navegador** para iniciar sesión. El navegador te devuelve a la app al terminar.

## Qué hace `build.sh`

1. Descarga el `.dmg` más reciente de `notion.so/desktop/mac-universal/download` y comprueba la firma de Notion Labs (`LBQJ96FQ8D`).
2. Llama a `tools/port.sh`, el adaptador genérico de apps Electron de este repo:
   - Deja solo la parte Intel.
   - Quita las firmas; si `codesign` no puede, lo hace `tools/unsign.py`.
   - Compila 20 dylibs puente (`compat/`) y reenlaza con `install_name_tool`. Si después no queda sitio en la cabecera para la firma, `tools/relink.py` deshace el cambio y usa nombres cortos.
   - Baja el `minos` a 10.15, cambia el id a `notion.id.actual` y firma en local.
3. **Argumentos fijos** (`PORT_FLAGS`): el puente de AppKit le añade `--disable-features=MacWebContentsOcclusion` al arrancar (`compat/args.c`), el mismo arreglo que en [Chrome actual](../chrome-actual/). Antes era un lanzador, pero con él macOS no reconocía la app abierta y el enlace `notion://` con el que el navegador te devuelve a la app al iniciar sesión se perdía.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones | ✅ |
| Pantalla de inicio de sesión, a 60 fps | ✅ |
| Módulo nativo de Notion (`mac_utils.node`) | ✅ sin errores de carga |
| Avisos del llavero al arrancar | ✅ ninguno |
| Recibir el enlace `notion://` del navegador al iniciar sesión | ✅ arreglado: antes la app se quedaba cargando y volvía atrás |
| Páginas y modo sin conexión con tu cuenta | ❔ sin probar |
| Aceleración GPU | ❌ todo se dibuja por software |
| Actualizaciones automáticas | 🚫 la versión nueva llegaría sin adaptar. Para actualizar, vuelve a ejecutar `build.sh` e `install.sh` |

## Desinstalar

```bash
mv "/Applications/Notion.app" ~/.Trash/
# Opcional: sesión y caché (tus páginas están en la nube de Notion)
mv "$HOME/Library/Application Support/Notion" ~/.Trash/
```

## Preguntas frecuentes

**¿Se puede usar la app de Notion en macOS Catalina?**
Sí. La app oficial de Notion pide macOS 13, pero los scripts de esta carpeta la adaptan en tu Mac con dylibs puente. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7: abre y muestra el inicio de sesión a 60 fps.

**¿No es lo mismo que usar Notion en el navegador?**
Casi. La app añade ventana propia, atajos de teclado, notificaciones y modo sin conexión. Si solo quieres editar páginas, Notion en el navegador también funciona en Catalina.

**¿Por qué ese argumento de más?**
En Catalina, Chromium cree que la ventana está tapada y deja de dibujar la página. El puente de AppKit abre Notion con `--disable-features=MacWebContentsOcclusion`, que desactiva esa detección. Ya no es un script lanzador: con él, el enlace del navegador al iniciar sesión no llegaba a la app.

**¿Cómo se actualiza?**
Vuelve a ejecutar `build.sh` e `install.sh`: siempre descargan el Notion más reciente.
