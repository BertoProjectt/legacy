# Controlar el Mac con Catalina desde el móvil (Claude Remote Control)

[English version](README.en.md)

> **Estado: ⚠️ parcial.** Puedes usar este Mac desde la sección **Code** de la app de Claude, pero no sale en «Dispositivos».

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Desde la app de Claude del móvil (sección **Code**) o claude.ai/code se puede usar este Mac: abrir sesiones nuevas en él y seguir las que están abiertas. **No** aparece en la lista **"Dispositivos"** del chat normal, porque un Mac de 2013 no tiene Secure Enclave.

| Ficha | |
|---|---|
| Estado | ⚠️ Parcial |
| Dificultad | Fácil |
| Origen | Función oficial de Claude Code (Remote Control) |
| Seguridad | Sin riesgos añadidos: no se modifica nada. |
| Requisitos | [Claude Desktop portado](../claude-desktop/) y/o Claude Code en la terminal |
| Mantenerlo despierto | [`claude-despierto.sh`](claude-despierto.sh) + LaunchAgent [`com.usuario.claude-despierto.plist`](com.usuario.claude-despierto.plist) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## Qué funciona y qué no

| Desde | Mac con chip T2 / Apple Silicon | Mac Intel sin T2 (como un MacBook Pro de 2013) |
|---|---|---|
| Chat normal (web/app) → «Dispositivos» | ✅ | ❌ (sin chip de seguridad) |
| Claude Code (web/app) → sesiones abiertas (Remote Control) | ✅ | ✅ |
| Claude Code (web/app) → crear sesión nueva en el Mac (`claude remote-control`) | ✅ | ✅ |

### Por qué no sale en «Dispositivos»

La lista se apoya en un registro de dispositivos que guarda una clave en el **Secure Enclave**. En un Mac sin T2 el log de Claude Desktop muestra:

```
hardwareKey: SecItemCopyMatching failed (OSStatus -34018)
enclave key unavailable
```

y el Mac se conecta sin identificador (`device_id none`). El código tiene un camino de clave por software, pero solo para versiones de desarrollo ("dev software key reached in non-dev build"). Forzarlo sería saltarse un control de seguridad de Anthropic: **no se hace**.

Conectar el Mac al chat normal con un conector propio a través de un túnel a internet sería posible, pero deja el ordenador accesible desde fuera solo para tener lo que Code ya da: no se recomienda.

## 1. Remote Control en las sesiones

- En una sesión de Claude Code (o en la pestaña Code de Claude Desktop) activa **Remote Control**.
- En los ajustes de Claude Desktop activa **«Conectar nuevas sesiones a Remote Control»**: así cada sesión nueva sale en el móvil sin activarla a mano.

En el móvil: app de Claude → **Code** → ahí aparecen las sesiones; puedes escribir y aprobar acciones.

## 2. Abrir sesiones nuevas en el Mac desde el móvil

```bash
mkdir -p ~/claude-movil
cd ~/claude-movil && claude          # acepta una vez la confianza de la carpeta y sal con /exit
claude remote-control --name "Mi MacBook"
```

Al lanzarlo pide una confirmación única para activar Remote Control. Cuando dice `Connected`, en el móvil: **Code → sesión nueva → entorno «Mi MacBook»**.

- La carpeta es `~/claude-movil` y no el Escritorio porque **launchd no puede entrar en `~/Desktop`** (privacidad de Catalina): da `uv_cwd ENOENT`.
- Si matas el servidor y lo relanzas enseguida, sale un error **409**: el registro anterior en Anthropic tarda ~1 minuto en caducar. Reintenta. Mientras tanto pueden salir **dos** entornos con el mismo nombre; usa el más reciente, el viejo desaparece solo.

## 3. Que se active solo mientras Claude Desktop esté abierto

[`claude-despierto.sh`](claude-despierto.sh), lanzado por un LaunchAgent al iniciar sesión, cada 15 s mira si Claude Desktop está abierto y, mientras lo esté:

1. **Mantiene el Mac despierto** con `caffeinate -i -s -w <pid de Claude>` (la pantalla sí puede apagarse).
2. **Mantiene el servidor `claude remote-control`** encendido (como mucho un intento por minuto si falla), con el Claude Code de `~/.local/bin/claude`. Se arranca con `script -q /dev/null` y un `sleep` como entrada para que tenga una terminal.

Al cerrar Claude lo para todo. Detalles de Catalina:

- `pgrep` no ve el proceso de Claude: se detecta con `ps -axo pid=,args=`.
- Si cierras la tapa del portátil, se duerme igualmente.

Instalación:

```bash
mkdir -p ~/bin ~/claude-movil
cp claude-despierto.sh ~/bin/ && chmod +x ~/bin/claude-despierto.sh
# Edita NOMBRE y la ruta de Node (PATH) dentro del script
sed "s|/Users/TU_USUARIO|$HOME|g" com.usuario.claude-despierto.plist > ~/Library/LaunchAgents/com.usuario.claude-despierto.plist
launchctl load -w ~/Library/LaunchAgents/com.usuario.claude-despierto.plist
```

Comprobar:

```bash
tail ~/Library/Logs/claude-despierto.log
pmset -g assertions | grep -i caffeinate      # caffeinate impidiendo el reposo en nombre de Claude
tail ~/Library/Logs/claude-remote-control-server.log
```

Si no conecta, mira el final de `claude-remote-control-server.log` (probado el 2026-12-22 con Claude Code 2.1.355):

| Sale | Causa | Solución |
|---|---|---|
| `Error: Workspace not trusted` | Nadie ha aceptado la confianza de la carpeta | `cd ~/claude-movil && ~/.local/bin/claude`, acepta y sal con `/exit` |
| `Error: You must be logged in to use Remote Control` | No hay sesión iniciada. A nosotros nos salió una vez con la sesión bien, justo cuando se renovaba la clave | Espera al siguiente intento (1 minuto). Si se repite, ejecuta `claude` y usa `/login` |
| Arranca una versión antigua | El `PATH` del script encontraba antes el `claude` de npm o nvm | Usa el script actual: llama a `~/.local/bin/claude` por su ruta completa |

Quitarlo:

```bash
launchctl unload -w ~/Library/LaunchAgents/com.usuario.claude-despierto.plist
rm ~/Library/LaunchAgents/com.usuario.claude-despierto.plist ~/bin/claude-despierto.sh
```

## Otras ideas que se descartaron

- **Widget de uso de Claude en una Mi Band 8:** el cargador magnético solo da corriente (dos pines, sin datos), así que no se puede programar por USB. La única vía sin tocar el firmware sería Android + Gadgetbridge (con la clave de autenticación sacada de Mi Fitness) enviando el % de uso como un falso "tiempo". No se llegó a hacer.

¿Otro macOS? Mira [Claude Code en cada macOS antiguo](../../mac-antiguo/claude-code/).

## Preguntas frecuentes

**¿Puedo controlar un Mac con Catalina desde la app de Claude en el móvil?**
En parte. Desde la sección Code de la app o desde claude.ai/code puedes abrir sesiones nuevas en el Mac y seguir las abiertas con Remote Control. Lo probamos en un MacBook Pro de 2013 con 10.15.7.

**¿Por qué mi Mac antiguo no sale en «Dispositivos» del chat?**
Esa lista guarda una clave en el Secure Enclave, y los Mac Intel sin chip T2 no lo tienen. El Mac se conecta sin dispositivo, así que no aparece.

**¿Cómo abro sesiones nuevas en el Mac desde el móvil?**
Ejecuta claude remote-control --name "Mi MacBook" en el Mac. Cuando diga Connected, abre Code en el móvil, crea una sesión nueva y elige ese entorno.
