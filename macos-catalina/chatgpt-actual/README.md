# ChatGPT para Mac (app actual, 26.12) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Solo quieres Codex en la terminal? Ver [Codex en Catalina](../codex/)

> **Estado: ✅ funciona, sin uso del ordenador.** La app oficial de ChatGPT, que pide macOS 13, **adaptada en tu Mac**.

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

## El problema

La app de ChatGPT ya no es nativa: desde finales de 2026 es la misma app que Codex, hecha con el motor Chromium de OpenAI. El núcleo es como Chrome y se puede adaptar. Lo que no se puede son sus ayudantes nativos:

- **Uso del ordenador** (`Codex Computer Use`, `sky.node`) y las ventanitas `Hyperdrive`, `Skydive` y `Spot` piden macOS 26 y están hechos en SwiftUI y Swift moderno. El runtime de Swift de Catalina es el 5.1 y no tiene Swift Concurrency, y eso no se arregla con dylibs puente.
- Otros tres ayudantes pequeños en Swift: el de atajos de teclado, el del espectro de audio y el de Launch Services.

`build.sh` quita esas piezas. Lo demás funciona, pero el sandbox de la GPU usa dos reglas que 10.15 no conoce, como en Chrome: sin corregirlas, la app se cierra con `GPU process isn't usable`.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 3 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/chatgpt-actual
bash build.sh                 # unos 6 minutos -> dist/ChatGPT.app
bash install.sh               # -> /Applications/ChatGPT.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh` (sales con `q`).

Si ya usas [Codex en la terminal](../codex/), la app aprovecha esa sesión (`~/.codex`) y entra directamente con tu cuenta.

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
mv "$HOME/Library/Application Support/Codex" ~/.Trash/   # opcional: datos de la app (tu Codex de terminal no se toca)
```

## Preguntas frecuentes

**¿Se puede usar la app de ChatGPT en macOS Catalina?**
Sí. La app oficial pide macOS 13, pero los scripts de esta carpeta la adaptan en tu Mac. La probamos en un MacBook Pro de 2013 con macOS 10.15.7: arranca, entra con tu cuenta y va fluida. Solo pierde el uso del ordenador y dos extras nativos.

**¿Y Microsoft Teams?**
No se puede adaptar así: el Teams actual es nativo en SwiftUI y Swift 6, y le faltan unos 200 símbolos del runtime de Swift y de SwiftUI que no existen en 10.15. Úsalo en el navegador, con el [Chrome actual](../chrome-actual/) o el [Brave actual](../brave-actual/).

**¿Por qué no está el uso del ordenador?**
Porque está hecho en SwiftUI para macOS 26 y usa Swift Concurrency, que el runtime de Swift de Catalina no tiene.
