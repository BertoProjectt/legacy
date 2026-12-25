# Postman actual (12.41) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** El Postman oficial de hoy, **adaptado en tu Mac**. Funciona incluso sin cuenta.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Postman actual pide **macOS 12 Monterey**. Estos scripts descargan el Postman oficial y lo adaptan **en tu Mac** con dylibs puente, el mismo kit que [Notion actual](../notion-actual/). Te queda **«Postman»** en Aplicaciones, y con él puedes enviar peticiones incluso sin cuenta.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Postman 12.41.2 · Electron 38.8 · abre, entra sin cuenta (cliente ligero) y envía peticiones HTTP · ⚠️ sin GPU |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | Zip Intel oficial de `dl.pstmn.io`, con la firma de Postman, Inc. (`H7H8Q7M5CK`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Postman. Sin actualizaciones automáticas. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

El Postman que descargas hoy pide macOS 12. En Catalina hay dos obstáculos:

1. A su Electron le faltan funciones de macOS 11–12. Una de ellas es un método de Objective-C, `-[NSScreen minimumRefreshInterval]`, y sin él la app se cierra al arrancar con `unrecognized selector`. Como no es un símbolo, el enlazador no lo detecta: por eso `tools/relink.py` pone siempre el puente de AppKit, que añade esos métodos, a cualquier binario que use AppKit.
2. En Catalina, Chromium cree que la ventana está tapada y no la dibuja.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/postman-actual
bash build.sh                 # unos 4 minutos -> dist/Postman.app
bash install.sh               # -> /Applications/Postman.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh tools/port.sh` (sales con `q`).

Abre **Postman** desde Aplicaciones. Inicia sesión o pulsa **Continue without an account → Open Lightweight API Client** para usarlo sin cuenta.

## Qué hace `build.sh`

1. Descarga el zip Intel más reciente (`dl.pstmn.io/download/latest/osx_64`) y comprueba la firma de Postman (`H7H8Q7M5CK`).
2. Llama a `tools/port.sh`, el adaptador genérico de apps Electron de este repo:
   - Deja solo la parte Intel y quita las firmas (`tools/unsign.py` si `codesign` no puede).
   - Compila 20 dylibs puente (`compat/`), reenlaza y baja el `minos` a 10.15.
   - Cambia el id a `com.postmanlabs.mac.actual` y firma en local.
3. **Argumentos fijos** (`PORT_FLAGS`): el puente de AppKit abre Postman con `--disable-features=MacWebContentsOcclusion` (`compat/args.c`), sin lanzador.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones, a 60 fps | ✅ |
| Cliente ligero sin cuenta | ✅ |
| Enviar un GET a `postman-echo.com` y ver la respuesta (200 OK) | ✅ |
| Iniciar sesión, colecciones, espacios de trabajo, Postbot | ❔ sin probar: no iniciamos sesión |
| Aceleración GPU | ❌ todo se dibuja por software |
| Actualizaciones automáticas | 🚫 la versión nueva llegaría sin adaptar. Para actualizar, vuelve a ejecutar `build.sh` e `install.sh` |

## Desinstalar

```bash
mv "/Applications/Postman.app" ~/.Trash/
# Opcional: ajustes e historial de este ordenador
mv "$HOME/Library/Application Support/Postman" ~/.Trash/
```

## Preguntas frecuentes

**¿Se puede usar Postman en macOS Catalina?**
Sí. El Postman oficial pide macOS 12, pero los scripts de esta carpeta lo adaptan en tu Mac con dylibs puente. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7: abre, entra sin cuenta y envía peticiones HTTP.

**¿Hace falta una cuenta de Postman?**
No. Sin cuenta puedes usar el cliente ligero (Lightweight API Client) para enviar peticiones y ver las respuestas. Las colecciones y los espacios de trabajo sí piden cuenta.

**¿Por qué se cerraba nada más abrirlo?**
Porque Postman llama a `-[NSScreen minimumRefreshInterval]`, que no existe hasta macOS 12. El puente de AppKit (`compat/appkit.m`) lo añade, y `tools/relink.py` lo carga en todos los binarios que usan AppKit.

**¿Cómo se actualiza?**
Vuelve a ejecutar `build.sh` e `install.sh`: siempre descargan el Postman más reciente.
