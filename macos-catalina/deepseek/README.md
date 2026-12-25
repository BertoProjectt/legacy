# DeepSeek en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona (probado hasta el inicio de sesión).** El chat oficial de DeepSeek en **una app propia**, con su icono en el Dock.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

DeepSeek no tiene app de Mac para chatear: solo la web y las apps del móvil (su programa de escritorio «DeepSeek Harness» es un agente aparte y solo existe para Mac con Apple Silicon). La solución es la misma que con [WhatsApp](../whatsapp/): **Electron 32.3.3**, el último que arranca en Catalina, con **el chat oficial de DeepSeek** (`chat.deepseek.com`) dentro. Te queda una app «DeepSeek» con su icono original en el Dock, sin actualizar macOS.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Abre chat.deepseek.com y muestra el inicio de sesión (correo/teléfono, Google o Apple) · Electron 32.3.3 (Chromium 128) |
| Dificultad | Fácil: un script |
| Origen | [Electron 32.3.3 oficial](https://github.com/electron/electron/releases/tag/v32.3.3) (SHA-256 comprobado) + `app/main.js` de esta carpeta (unas 100 líneas, léelo antes) |
| Qué ves dentro | `chat.deepseek.com`, la web oficial de DeepSeek: no es un cliente de terceros |
| Icono | El original de la app oficial de DeepSeek para iPhone, bajado de la App Store en tu Mac (no está en el repo) |
| Seguridad | Nada del sistema se toca. La sesión se guarda solo en tu Mac (`~/Library/Application Support/DeepSeek`) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

- **No hay app oficial de DeepSeek para Mac** con el chat. En la App Store de Mac solo hay apps de terceros con «DeepSeek» en el nombre: no son de DeepSeek.
- **DeepSeek Harness** (el escritorio de deepseek.com) es otra cosa, un agente con complementos, y solo se publica para Mac con chip de Apple (`mac-arm64`): en un Mac Intel no arranca.
- La web `chat.deepseek.com` sí funciona en el Chromium 128 que trae Electron 32.

## Instalación

Necesitas las Command Line Tools (para `git` y `clang`): si no las tienes, `xcode-select --install`.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/deepseek
./build.sh
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh app/main.js tools/redondea.m` (sales con `q`).

`build.sh` hace esto:

1. Descarga `electron-v32.3.3-darwin-x64.zip` del GitHub de Electron y comprueba su SHA-256 con el `SHASUMS256.txt` oficial.
2. Hace una copia llamada `DeepSeek.app` con `app/main.js`, el nombre y los permisos de micrófono y cámara.
3. Pone el **icono original**: pregunta a la App Store por la app oficial de DeepSeek para iPhone, comprueba que el vendedor es *Hangzhou DeepSeek Artificial Intelligence Co., Ltd.* y baja su icono a 1024 px. `tools/redondea.m` solo le da la forma de los iconos de Mac (esquinas redondeadas y margen); el dibujo no se toca.
4. La firma en tu Mac (con la identidad local del port de Claude si la tienes; si no, *ad hoc*).
5. La copia a `/Applications/DeepSeek.app`. Si ya hubiera otra `DeepSeek.app` que no sea esta, no la toca y se para.

Abre **DeepSeek** desde Aplicaciones e inicia sesión con tu correo o teléfono, o con Google o Apple.

**Para probar sin instalar:** `./build.sh --test` construye la app, la abre oculta 20 segundos y guarda una captura en `/tmp/ds-test/ventana.png` y lo que muestra en `/tmp/ds-test/info.json`.

## Qué hace `app/main.js`

- Abre `https://chat.deepseek.com/` en una ventana propia, con la sesión guardada (`persist:deepseek`).
- Se presenta como el Chrome actual (`Chrome/150`) para que la web no avise de navegador antiguo. Puedes cambiar la versión con `DS_CHROME`.
- El inicio de sesión con Google o Apple se queda dentro de la app; el resto de enlaces se abren en tu navegador.
- Deja notificaciones, micrófono (dictado) y portapapeles; niega todo lo demás.
- Al cerrar la ventana se queda en el Dock, como las apps de Mac; `Cmd+Q` sale.

## Lo que vimos en Catalina

`./build.sh --test` dio: título «DeepSeek», `https://chat.deepseek.com/sign_in`, la pantalla de inicio de sesión completa (correo o teléfono y contraseña, «Iniciar sesión con Google», «Iniciar sesión con Apple») y sin avisos de navegador antiguo. Electron 32.3.3, Chromium 128.0.6613.186. Los «EGL Driver message … Bad attribute» del registro son ruido normal de Chromium en Catalina.

## Actualizar

No hay que hacer nada: lo que se actualiza es la web de DeepSeek, que se carga cada vez. Si algún día dejara de abrir en Chromium 128, prueba a cambiar `DS_CHROME` en `app/main.js` y vuelve a ejecutar `./build.sh`.

## Desinstalar

```bash
osascript -e 'quit app "DeepSeek"'
mv /Applications/DeepSeek.app ~/.Trash/
mv ~/Library/Application\ Support/DeepSeek ~/.Trash/DeepSeek-datos
```

## ¿Otro macOS?

- **Mac con chip de Apple:** puedes usar la web o DeepSeek Harness de deepseek.com.
- **Mojave o anterior:** Electron 32 no arranca (desde Electron 27 pide 10.15). Mira [qué Electron funciona en cada macOS](../../mac-antiguo/electron/).

## Preguntas frecuentes

**¿Hay app de DeepSeek para macOS Catalina?**
No hay app oficial de DeepSeek para chatear en ningún Mac: solo web y móvil. Lo que funciona en Catalina es el chat oficial (chat.deepseek.com) dentro de una app propia hecha con Electron 32.3.3, que probamos en un MacBook Pro de 2013 con macOS 10.15.7.

**¿Las apps «DeepSeek» de la App Store de Mac son oficiales?**
No. Las que salen al buscar «DeepSeek» en la App Store de Mac son de otros desarrolladores. La única app oficial de DeepSeek en la App Store es la de iPhone y iPad.

**¿Es seguro?**
La ventana carga la web oficial de DeepSeek y nada más. El código propio son unas 100 líneas (`app/main.js`) que puedes leer, y Electron se descarga de su GitHub oficial con el SHA-256 comprobado.

**¿Puedo iniciar sesión con Google?**
La app deja abrir la ventana de Google dentro, que es lo que hace falta. Lo hemos probado hasta la pantalla de inicio de sesión, no con una cuenta.
