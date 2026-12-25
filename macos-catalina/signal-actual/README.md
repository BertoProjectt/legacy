# Signal actual (8.38) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona (probado hasta vincular el móvil).** El Signal oficial de hoy, que pide macOS 13, **adaptado en tu Mac**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Signal Desktop actual pide **macOS 13 Ventura**. Estos scripts descargan el Signal oficial y lo adaptan **en tu Mac** con dylibs puente, el mismo kit que [Obsidian actual](../obsidian-actual/), y un parche de una línea para que la ventana no se quede en el logo. Te queda **«Signal»** en Aplicaciones.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Signal 8.38.0 · Electron 45.4 · Chromium 156 · abre su base de datos cifrada, conecta con Signal y muestra el QR para vincular · ❔ chats y llamadas sin probar · ⚠️ sin GPU |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | Zip oficial de `updates.signal.org`, con el SHA-512 que publica Signal y la firma de Signal Messenger, LLC (`U68MSDN6DR`) comprobados antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Signal. El cifrado de extremo a extremo no cambia: es el mismo código de Signal. Sin actualizaciones automáticas. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

- Signal Desktop pide macOS 13. En Catalina, el Finder dice que no es compatible.
- Las versiones antiguas que sí abrían en Catalina **caducan**: Signal obliga a actualizar cada pocos meses y una versión vieja deja de conectar. Por eso no basta con guardar un Signal antiguo.
- Hay tres obstáculos para el Signal actual:
  1. A su Electron 45 le faltan funciones de macOS 11–13.
  2. Sus binarios están enlazados con el linker nuevo de Apple, que deja la firma en un sitio que las herramientas de Catalina no aceptan («code signature data out of place»).
  3. Signal espera a que Electron le avise de que la ventana se ha mostrado, y en Catalina ese aviso no llega nunca: la app se queda en el logo con tres puntos.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/signal-actual
bash build.sh                 # unos 4 minutos -> dist/Signal.app
bash install.sh               # -> /Applications/Signal.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh tools/port.sh tools/asarpatch.py` (sales con `q`).

Abre **Signal** desde Aplicaciones. En el móvil ve a **Ajustes → Dispositivos vinculados → Vincular un nuevo dispositivo** y escanea el QR.

## Qué hace `build.sh`

1. Lee `updates.signal.org/desktop/latest-mac.yml`, descarga el zip Intel de la última versión y comprueba su **SHA-512** y la firma de Signal (`U68MSDN6DR`).
2. Llama a `tools/port.sh`, el adaptador genérico de apps Electron de este repo:
   - Deja solo la parte Intel.
   - Quita la firma de cada binario. Si `codesign` no puede, lo hace `tools/unsign.py`: borra `LC_CODE_SIGNATURE`, recorta el fichero y ajusta `__LINKEDIT`.
   - Compila 20 dylibs puente (`compat/`), reenlaza con `install_name_tool` y baja el `minos` a 10.15.
   - Cambia el id a `org.whispersystems.signal-desktop.actual` y firma en local.
3. **Parche de la ventana** (`tools/asarpatch.py`): en `app.asar` cambia `Z.info(\`showing main window\`)` por `x(),Z.info(\`showing window\`)`.
   - Así Signal recibe el aviso `activate` al mostrar la ventana, que es lo mismo que hace en sus pruebas automáticas.
   - El parche tiene el mismo tamaño, y el script recalcula los hashes de integridad del asar y de `ElectronAsarIntegrity` en `Info.plist`, que Electron comprueba al arrancar.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones | ✅ |
| Base de datos cifrada (SQLCipher 4.18) | ✅ |
| Conexión con los servidores de Signal (libsignal 0.108) | ✅ |
| Pantalla de vincular con QR | ✅ |
| Avisos del llavero al arrancar | ✅ ninguno |
| Chats, adjuntos, llamadas y videollamadas | ❔ sin probar: no lo vinculamos a ninguna cuenta |
| Aceleración GPU | ❌ todo se dibuja por software |
| Actualizaciones automáticas | 🚫 Signal ve que el sistema es antiguo y no se actualiza. Para actualizar, vuelve a ejecutar `build.sh` e `install.sh` |

> ⚠️ Signal Desktop caduca unos 90 días después de cada versión. Cuando avise de que hay que actualizar, repite `build.sh` e `install.sh`: siempre descargan la última versión.

## Desinstalar

```bash
mv "/Applications/Signal.app" ~/.Trash/
# Opcional: borra los mensajes de este ordenador (en el móvil siguen)
mv "$HOME/Library/Application Support/Signal" ~/.Trash/
```

## Preguntas frecuentes

**¿Se puede usar Signal en macOS Catalina?**
Sí. El Signal Desktop oficial pide macOS 13, pero los scripts de esta carpeta lo adaptan en tu Mac con dylibs puente y un parche de una línea. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7: abre su base de datos cifrada, conecta con Signal y muestra el QR para vincular el móvil.

**¿Sigue siendo seguro el cifrado de Signal?**
El cifrado es el mismo: el script no toca el código de Signal que cifra los mensajes (libsignal), solo el enlazado de los binarios y una línea que muestra la ventana. Lo que pierde es la firma de Signal, porque la app se vuelve a firmar en tu Mac.

**¿Por qué no usar una versión antigua de Signal que sí funcionaba en Catalina?**
Porque Signal Desktop caduca: cada versión deja de funcionar unos 90 días después de publicarse y obliga a actualizar. Con estos scripts siempre tienes la última versión.

**¿Cómo se actualiza?**
Vuelve a ejecutar `build.sh` e `install.sh`. Tus mensajes se quedan en `~/Library/Application Support/Signal` y no se pierden.
