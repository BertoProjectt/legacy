# ChatGPT en macOS Catalina: la app actual (26.12) en un Mac antiguo

[English version](README.en.md) · ¿Solo quieres Codex en la terminal? Ver [Codex en Catalina](../codex/)

> **Estado: ✅ la app actual funciona en Catalina, sin uso del ordenador.** La oficial pide macOS 14 según OpenAI. En Catalina la adaptas en tu Mac con dos scripts, en unos 10 minutos más la descarga (760 MB).

## ChatGPT en cada macOS

| macOS | App de ChatGPT | Qué usar |
|---|---|---|
| macOS 10.12 Sierra a 10.14 Mojave | No abre | [chatgpt.com](https://chatgpt.com) en [Firefox 115 ESR](../../mac-antiguo/navegadores/) |
| **macOS 10.15 Catalina** | **✅ La actual (26.12), adaptada** | [Los dos scripts de esta guía](#instalación) o chatgpt.com en Firefox actual |
| macOS 11 Big Sur / 12 Monterey | La oficial no abre | chatgpt.com en Firefox actual |
| macOS 13 Ventura | El instalador Intel admite 13.0, pero OpenAI pide macOS 14 | [Descarga oficial](https://chatgpt.com/download/), sin soporte, o la web |
| macOS 14 o posterior | Oficial | [Descarga oficial](https://chatgpt.com/download/) |

**En resumen:** para hablar con ChatGPT basta [chatgpt.com](https://chatgpt.com) en un [navegador actual](../../mac-antiguo/navegadores/), sin instalar nada. La app te da su propia ventana en el Dock, avisos y Codex.

> **¿Tu Mac es Intel?** OpenAI deja de dar soporte a ChatGPT y Codex en Intel el 15 de enero de 2027. Qué sigue funcionando y qué guardar ya: [ChatGPT en Mac Intel](../../mac-antiguo/chatgpt-intel/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

La app de escritorio de ChatGPT (ahora la misma que Codex) pide **macOS 13 Ventura**. Estos scripts descargan la app oficial de OpenAI y la adaptan **en tu Mac** con dylibs puente, igual que [Chrome actual](../chrome-actual/). Te queda **«ChatGPT»** en Aplicaciones, que abre ya con tu cuenta si usas Codex.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ ChatGPT 26.1215 (Chromium 159) arranca, inicia sesión y dibuja a 60 fps · ⚠️ sin GPU · ❌ sin uso del ordenador, sin atajo global y sin icono animado del Dock |
| Dificultad | Media: dos scripts. Compila dylibs puente, parchea el sandbox y firma en local (necesita Command Line Tools) |
| Origen | Zip Intel oficial de `persistent.oaistatic.com`, con la firma de OpenAI (`2DC432GLL2`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | El sandbox **sigue activo** (se corrigen dos reglas para 10.15). Pierde la firma de OpenAI. Sin actualizaciones automáticas. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## Instalación

Necesitas unos 3 GB libres y las Command Line Tools de Apple. Si no las tienes, abre **Terminal**, pega esto y acepta la ventana que sale:

```bash
xcode-select --install
```

**1. Descarga los scripts y prepara la app.** Tarda unos 6 minutos, más la descarga de 760 MB: baja ChatGPT de OpenAI, comprueba su firma y la adapta.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/chatgpt-actual
bash build.sh
```

**2. Instálala.** Cuando ponga `Listo`, pega esto en la misma ventana. ChatGPT queda en Aplicaciones:

```bash
bash install.sh
```

**3. Ábrela** desde Aplicaciones y entra con tu cuenta. Si ya usas [Codex en la terminal](../codex/), aprovecha esa sesión (`~/.codex`) y entra directamente.

Si quieres leer los scripts antes de ejecutarlos, están [en GitHub](https://github.com/BertoProjectt/legacy/tree/main/macos-catalina/chatgpt-actual).

## Si algo falla

| Lo que sale | Qué hacer |
|---|---|
| `xcrun: error: invalid active developer path` | Faltan las Command Line Tools: `xcode-select --install` |
| `fatal: destination path 'legacy' already exists` | Ya tienes los scripts. Ponlos al día con `cd ~/legacy && git pull` (si los descargaste en otra carpeta, entra en ella) y sigue con `cd macos-catalina/chatgpt-actual` |
| `build.sh: No such file or directory` | No estás en la carpeta: repite la línea `cd` del paso 1 |
| La descarga se corta o sale `URL inesperada` | Baja tú el [zip Intel oficial](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-x64-26.1218.51550.zip) y dáselo al script: `bash build.sh ~/Downloads/ChatGPT-darwin-x64-26.1218.51550.zip` |
| `Firma no válida` o `No es de OpenAI` | El archivo está incompleto o no es el original. Bórralo y descárgalo otra vez |
| `GPU process isn't usable` | A esa copia le falta el arreglo del sandbox. Vuelve a ejecutar `build.sh` e `install.sh` |

## Por qué la app oficial no abre en Catalina

La app de ChatGPT ya no es nativa: desde finales de 2026 es la misma app que Codex, hecha con el motor Chromium de OpenAI. El núcleo es como Chrome y se puede adaptar. Lo que no se puede son sus ayudantes nativos:

- **Uso del ordenador** (`Codex Computer Use`, `sky.node`) y las ventanitas `Hyperdrive`, `Skydive` y `Spot` piden macOS 26 y están hechos en SwiftUI y Swift moderno. El runtime de Swift de Catalina es el 5.1 y no tiene Swift Concurrency, y eso no se arregla con dylibs puente.
- Otros tres ayudantes pequeños en Swift: el de atajos de teclado, el del espectro de audio y el de Launch Services.

`build.sh` quita esas piezas. Lo demás funciona, pero el sandbox de la GPU usa dos reglas que 10.15 no conoce, como en Chrome: sin corregirlas, la app se cierra con `GPU process isn't usable`.

## Qué hace `build.sh`

1. Busca la última versión Intel, la descarga y comprueba la firma de OpenAI (`2DC432GLL2`).
2. Parchea el sandbox de la GPU en `Codex Framework`, sin cambiar su tamaño: `iokit-open-service` e `iokit-open-user-client` → `iokit-open`.
3. Quita los ayudantes que no pueden ir en 10.15 (`PORT_REMOVE`, lista en el script).
4. Llama a `tools/port.sh`: dylibs puente, reenlazado, `minos` 10.15, id `com.openai.codex.actual` y firma local.
5. Argumentos fijos (`PORT_FLAGS`): el puente de AppKit le añade `--disable-features=MacWebContentsOcclusion` al arrancar (`compat/args.c`), sin lanzador, para que macOS reconozca la app abierta.
6. Firma el ejecutable real con el id de la app: si no, macOS no le deja mandar notificaciones.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones, a 60 fps | ✅ |
| Sesión iniciada (aprovecha la de Codex) | ✅ |
| Pantalla de bienvenida de la app | ✅ |
| Usar la app con tu cuenta | ✅ probado a mano |
| Botones de la ventana (cerrar, minimizar, ampliar) en su sitio | ✅ arreglado en el puente de AppKit |
| Notificaciones con la app abierta | ✅ la primera vez macOS pregunta: pulsa «Permitir» |
| Avisos «push» con la app cerrada | ❌ necesitan el permiso de Apple de OpenAI, que una app adaptada no tiene |
| Uso del ordenador (Computer Use) | ❌ quitado: pide macOS 26 |
| Atajo global de chat rápido e icono animado del Dock | ❌ quitados |
| Aceleración GPU | ❌ todo se dibuja por software |
| Actualizaciones automáticas | 🚫 vuelve a ejecutar `build.sh` e `install.sh` |

## Desinstalar

```bash
mv "/Applications/ChatGPT.app" ~/.Trash/
mv "$HOME/Library/Application Support/Codex" ~/.Trash/
```

La segunda línea es opcional: quita los datos de la app. Tu Codex de terminal no se toca.

## Preguntas frecuentes

**¿Se puede usar la app de ChatGPT en macOS Catalina?**
Sí. La app oficial no abre en Catalina, pero los scripts de esta carpeta la adaptan en tu Mac. En un MacBook Pro de 2013 con macOS 10.15.7 arranca, entra con tu cuenta y va fluida. Solo pierde el uso del ordenador y dos extras nativos.

**¿Puedo usar ChatGPT en un Mac antiguo sin instalar nada?**
Sí. Abre chatgpt.com en un navegador que siga al día: Firefox actual desde Catalina, o Firefox 115 ESR en Sierra, High Sierra y Mojave.

**¿Qué macOS pide la app de ChatGPT?**
OpenAI pide macOS 14. El instalador para Intel declara macOS 13.0 como mínimo, así que en Catalina, Big Sur y Monterey la oficial no abre.

**¿Dejará de funcionar ChatGPT en los Mac Intel?**
El 15 de enero de 2027 acaba el soporte oficial de la app en Intel, pero OpenAI dice que no piensa desactivar lo ya instalado. La web no cambia. Los detalles están en [ChatGPT en Mac Intel](../../mac-antiguo/chatgpt-intel/).

**¿Es seguro?**
El script descarga la app del servidor de OpenAI y comprueba su firma antes de cambiar nada. Todo se hace en tu Mac y no se toca el sistema. La app adaptada pierde la firma de OpenAI y no se actualiza sola.

**¿Y Microsoft Teams?**
No se puede adaptar así: el Teams actual es nativo en SwiftUI y Swift 6, y le faltan unos 200 símbolos del runtime de Swift y de SwiftUI que no existen en 10.15. Úsalo en el navegador, con el [Chrome actual](../chrome-actual/) o el [Brave actual](../brave-actual/).

**¿Por qué no está el uso del ordenador?**
Porque está hecho en SwiftUI para macOS 26 y usa Swift Concurrency, que el runtime de Swift de Catalina no tiene.

## Fuentes

- [OpenAI: requisitos de la app de ChatGPT para Mac](https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app)
- [OpenAI: fin del soporte en Mac Intel](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex)
- Mínimo del instalador Intel: `LSMinimumSystemVersion` 13.0, leído dentro de ChatGPT 26.1218

Más para tu Mac: [Codex en Catalina](../codex/) · [Claude Desktop](../claude-desktop/) · [Chrome actual](../chrome-actual/) · [todas las apps de Catalina](../) · [ChatGPT, Gemini y Claude en otros macOS](../../mac-antiguo/ia/).
