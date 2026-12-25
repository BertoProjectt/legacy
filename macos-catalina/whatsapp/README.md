# WhatsApp en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona (probado hasta el código QR).** El WhatsApp Web oficial en **una app propia**, con su icono, avisos y mensajes sin leer.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app oficial de WhatsApp para Mac pide **macOS 12.1**, y no hay ninguna versión oficial que se instale en Catalina. La solución es la misma idea que con [Claude Desktop](../claude-desktop/): usar **Electron 32.3.3**, el último que arranca en Catalina, y meter dentro **WhatsApp Web, el oficial de WhatsApp**. Te queda una app «WhatsApp» con su icono en el Dock, notificaciones y el número de mensajes sin leer, sin actualizar macOS.

| Ficha | |
|---|---|
| Estado | ✅ Abre WhatsApp Web y muestra el código QR para vincular · Electron 32.3.3 (Chromium 128) |
| Dificultad | Fácil: un script |
| Origen | [Electron 32.3.3 oficial](https://github.com/electron/electron/releases/tag/v32.3.3) (SHA-256 comprobado) + `app/main.js` de esta carpeta (unas 100 líneas, léelo antes) |
| Qué ves dentro | `web.whatsapp.com`, el WhatsApp Web oficial: no es un cliente modificado ni de terceros |
| Seguridad | Nada del sistema se toca. Tus chats siguen cifrados de extremo a extremo; la sesión se guarda solo en tu Mac (`~/Library/Application Support/WhatsApp`) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

- La **app nativa de WhatsApp** (la de whatsapp.com y la App Store) pide **macOS 12.1 o posterior**. En Catalina no se instala.
- La **antigua WhatsApp Desktop** (la de Electron) la retiró Meta y, si la recuperas de una copia de seguridad, se intenta actualizar sola y deja de funcionar.
- Los **instaladores «WhatsApp para Catalina»** que circulan por internet no son oficiales: no los uses.

WhatsApp Web, en cambio, sigue funcionando en un Chromium 128, que es justo lo que trae Electron 32.

## Instalación

Necesitas las Command Line Tools (para `git`): si no las tienes, `xcode-select --install`.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/whatsapp
./build.sh
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh app/main.js` (sales con `q`).

`build.sh` hace esto:

1. Descarga `electron-v32.3.3-darwin-x64.zip` del GitHub de Electron y comprueba su SHA-256 con el `SHASUMS256.txt` oficial (`0499216f…f465a6`).
2. Hace una copia llamada `WhatsApp.app`, le pone `app/main.js`, el nombre, el permiso de micrófono y cámara, y el **icono original** de la última versión de WhatsApp para Mac: lo saca del instalador oficial (firma de WhatsApp comprobada, unos 400 MB que se guardan en `dl/`) con `tools/icono.m`. El icono no está en el repo.
3. La firma en tu Mac (con la identidad local del port de Claude si la tienes; si no, firma *ad hoc*).
4. La copia a `/Applications/WhatsApp.app`. Si ya hubiera otra `WhatsApp.app` que no sea esta, no la toca y se para.

Abre **WhatsApp** desde Aplicaciones y, en el móvil: **WhatsApp > Dispositivos vinculados > Vincular un dispositivo**, y escanea el código QR. Deja marcada «Mantener la sesión iniciada» para no tener que escanearlo cada vez.

**Para probar sin instalar:** `./build.sh --test` construye la app, la abre oculta 25 segundos y guarda una captura de la ventana en `/tmp/wa-test/ventana.png` y lo que muestra en `/tmp/wa-test/info.json`.

## Qué hace `app/main.js`

- Abre `https://web.whatsapp.com/` en una ventana propia, con la sesión guardada (`persist:whatsapp`).
- Se presenta como el Chrome actual (`Chrome/150`, con «Mac OS X 10_15_7», que es lo que dice cualquier Chrome de Mac) para que WhatsApp no avise de navegador antiguo. Puedes cambiar la versión con `WA_CHROME`.
- Pone en el icono del Dock el número de mensajes sin leer (lo saca del título, «(3) WhatsApp»).
- Deja notificaciones, micrófono (notas de voz) y portapapeles; niega todo lo demás.
- Los enlaces de los chats se abren en tu navegador, no dentro de la app.
- Al cerrar la ventana se queda en el Dock, como las apps de Mac; `Cmd+Q` sale.

## Lo que vimos en Catalina

`./build.sh --test` dio: título «WhatsApp», `https://web.whatsapp.com/`, la página «Escanea para iniciar sesión» con el código QR completo y sin avisos de navegador antiguo. Electron 32.3.3, Chromium 128.0.6613.186. En el registro salen muchos «EGL Driver message … Bad attribute»: es ruido normal de Chromium en Catalina y no afecta.

## Actualizar

No hay que hacer nada: lo que se actualiza es WhatsApp Web, que se carga cada vez desde los servidores de WhatsApp. Si algún día WhatsApp Web dejara de abrir en Chromium 128, prueba a cambiar `WA_CHROME` en `app/main.js` y vuelve a ejecutar `./build.sh`.

## Desinstalar

```bash
osascript -e 'quit app "WhatsApp"'
rm -rf /Applications/WhatsApp.app ~/Library/Application\ Support/WhatsApp
```

Y en el móvil, en **Dispositivos vinculados**, cierra la sesión del Mac.

## ¿Otro macOS?

- **macOS 12.1 Monterey o posterior:** usa la app oficial de whatsapp.com.
- **Mojave o anterior:** Electron 32 no arranca (desde Electron 27 pide 10.15). Mira [qué Electron funciona en cada macOS](../../mac-antiguo/electron/).

## Preguntas frecuentes

**¿Hay WhatsApp para macOS Catalina?**
No hay versión oficial: la app de WhatsApp para Mac pide macOS 12.1. Lo que sí funciona en Catalina es WhatsApp Web oficial dentro de una app propia hecha con Electron 32.3.3, que probamos en un MacBook Pro de 2013 con macOS 10.15.7.

**¿Es seguro? ¿Es un WhatsApp modificado?**
No es un cliente modificado: la ventana carga web.whatsapp.com, el WhatsApp Web oficial, con su cifrado de extremo a extremo. El código propio son unas 100 líneas (app/main.js) que puedes leer, y Electron se descarga de su GitHub oficial con el SHA-256 comprobado.

**¿Por qué no funciona la app de whatsapp.com en Catalina?**
Porque es una app nativa nueva que exige macOS 12.1 o posterior. La antigua WhatsApp Desktop de Electron ya no existe y las copias viejas se actualizan solas y dejan de abrir.

**¿Tengo notificaciones y contador de mensajes?**
Sí. La app pide permiso de notificaciones la primera vez y pone el número de mensajes sin leer en el icono del Dock.

**¿Puedo mandar notas de voz?**
Sí, la app deja usar el micrófono; macOS te pedirá permiso la primera vez.
