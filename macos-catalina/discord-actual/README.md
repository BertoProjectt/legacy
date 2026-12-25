# Discord actual (0.0.421) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Prefieres el último Discord oficial para Catalina sin parches? Es el 0.0.336: ver [Discord en Mac antiguo](../../mac-antiguo/discord/)

> **Estado: ✅ funciona (probado hasta el inicio de sesión).** El Discord oficial de hoy, que pide macOS 13, **adaptado en tu Mac**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Desde la 0.0.420, Discord pide **macOS 13 Ventura**. Estos scripts descargan el Discord oficial y lo adaptan **en tu Mac** con las mismas dylibs puente que [Chrome actual](../chrome-actual/), y añaden un lanzador que adapta los módulos nativos que Discord se descarga después (voz, notificaciones…). Te queda **«Discord»** en Aplicaciones.

| Ficha | |
|---|---|
| Estado | ✅ Discord 0.0.421 · Electron 44.10 · Chromium 152 · arranca, muestra el inicio de sesión con QR y carga los módulos de voz y notificaciones · ⚠️ sin GPU · ⚠️ supresión de ruido Krisp sin probar |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | Paquete completo oficial de Discord (`stable.dl2.discordapp.net`, el mismo que usa su actualizador), con la firma de Discord, Inc. (`53Q6R32WPB`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Discord. Sin actualización de la app (los módulos sí se actualizan). No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

- El último Discord oficial para Catalina es el **0.0.336** (febrero de 2025). Funciona, pero Discord ya no da soporte a ese sistema.
- El **Discord actual** pide macOS 13. Lo que baja hoy discord.com ya ni siquiera es la app entera: es un lanzador de 17 MB que se descarga el resto.
- La app completa es un Electron 44 compilado para macOS 13. Al arrancar, además, Discord descarga **módulos nativos** (`discord_voice`, `discord_utils`, `discord_intents`…) en `~/Library/Application Support/discord`, compilados para macOS 11–13.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/discord-actual
bash build.sh                 # unos 3 minutos -> dist/Discord.app
bash install.sh               # -> /Applications/Discord.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh compat/fixdata.sh` (sales con `q`).

Abre **Discord** desde Aplicaciones e inicia sesión con tu correo o con el código QR desde la app del móvil.

## Qué hace `build.sh`

1. **Descarga** el paquete completo de la versión actual (pregunta a `discord.com/api/updates/stable?platform=osx`). Comprueba la firma de Discord, Inc. y copia solo la parte Intel.
2. **Dylibs puente** (`compat/`): 20 librerías, las mismas que en [Chrome actual](../chrome-actual/) y además `sm.m`, que añade `SMAppService` (macOS 13, elementos de inicio). `uti.m` exporta también `UTTypeContact` y carga Intents.framework, porque `discord_intents` busca esos símbolos de forma dinámica.
3. **Reenlaza** cada Mach-O con `install_name_tool`, baja el `minos` a 10.15 y cambia el id a `com.hnc.Discord.actual`.
4. **Lanzador** (`compat/launcher.sh`): en cada arranque ejecuta `fixdata.sh` y abre Discord. `fixdata.sh` recorre los módulos que Discord ha descargado:
   - Deja cada uno solo en x86_64.
   - Si le falta alguna función, le baja el `minos`, lo reenlaza con las dylibs de la app y lo firma.
   - Marca cada fichero con el atributo `com.legacy.catalina` para no volver a tocarlo.
   - Los módulos que no necesitan cambios conservan la firma de Discord.
5. **Firma** cada Mach-O y luego la app (identidad local «Claude Port Local Signing» o *ad hoc*).

`install.sh` copia la app a `/Applications` (si ya había otra, la manda a la Papelera) y pone `"SKIP_HOST_UPDATE": true` en `~/Library/Application Support/discord/settings.json`: si no, Discord se «actualizaría» a una versión sin adaptar que no abriría.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones y muestra el inicio de sesión (correo y QR) | ✅ |
| Animaciones de la interfaz a 60 fps | ✅ |
| Módulos nativos: voz, notificaciones, utils, intents, erlpack, zstd, cloudsync, game_utils, corrector | ✅ cargan |
| Avisos del llavero al arrancar | ✅ ninguno |
| Aviso naranja de «macOS obsoleto» | ✅ quitado: `compat/osrelease.py` hace que el módulo central le diga a la web que el sistema es macOS 13 (solo para ese aviso). El lanzador lo vuelve a aplicar cuando Discord actualiza sus módulos |
| Chat con una cuenta real | ✅ validado a mano: sesión iniciada, servidores y mensajes |
| Supresión de ruido **Krisp** | ⚠️ Krisp comprueba su propia firma (`KRISP_INIT_ERROR_UNSIGNED` si se toca). `fixdata.sh` ya la deja intacta, pero no lo hemos podido comprobar |
| Aceleración GPU | ❌ igual que en Chrome actual: todo se dibuja por software |
| Actualización de la app | 🚫 desactivada a propósito; para actualizar, vuelve a ejecutar `build.sh` e `install.sh` |

## Problemas que vimos y cómo se arreglaron

| Error | Causa | Arreglo |
|---|---|---|
| `SIN PUENTE: …/ServiceManagement` al reenlazar | Electron 44 usa `SMAppService` (macOS 13) | `compat/sm.m` |
| `discord_intents setup failed … Symbol not found: _UTTypeContact` | El módulo busca `UTType*` e `INPerson` de forma dinámica | `UTTypeContact` en `uti.m` y la dylib enlazada con Intents.framework |
| `Failed to setup Krisp module, error code: -3` / `KRISP_INIT_ERROR_UNSIGNED` | Krisp se había vuelto a firmar | `fixdata.sh` solo firma los módulos que reenlaza |
| `task_policy_set TASK_CATEGORY_POLICY: (os/kern) invalid argument` | Política de procesos de macOS 11+ | Solo es un aviso: no afecta |

## Desinstalar

```bash
mv "/Applications/Discord.app" ~/.Trash/
# Opcional, borra también la sesión y los módulos descargados:
mv "$HOME/Library/Application Support/discord" ~/.Trash/
```

## ¿Otro macOS?

En macOS 11 y 12, el último Discord oficial es el 0.0.402 y el 0.0.419 (ver [Discord en Mac antiguo](../../mac-antiguo/discord/)). Para tener el actual hace falta el mismo método con menos dylibs: sigue [la guía para adaptar](../../mac-antiguo/adaptar/).

## Preguntas frecuentes

**¿Se puede usar el Discord actual en macOS Catalina?**
Sí. El último oficial para Catalina es el 0.0.336, pero los scripts de esta carpeta adaptan en tu Mac el Discord actual (0.0.421, que pide macOS 13) con dylibs puente, y un lanzador adapta los módulos que Discord descarga después. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7 hasta la pantalla de inicio de sesión.

**¿Funcionan las llamadas de voz?**
El módulo de voz de Discord (`discord_voice`) carga y el motor de voz arranca. No hemos probado una llamada real con una cuenta. La supresión de ruido Krisp puede no estar disponible.

**¿Es seguro?**
El script descarga el paquete oficial de Discord, comprueba que lo firma Discord, Inc. y lo adapta en tu Mac. Pierde la firma de Discord y no se actualiza solo, pero no se toca SIP, Gatekeeper ni nada del sistema.

**¿Por qué no se actualiza solo?**
Porque la versión nueva llegaría sin adaptar y no abriría en Catalina. Para actualizar, vuelve a ejecutar `build.sh` e `install.sh`. Los módulos internos de Discord sí se actualizan, y el lanzador los adapta al arrancar.
