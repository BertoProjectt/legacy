# Que el Mac no se duerma con la tapa cerrada mientras Claude trabaja

[English version](README.en.md)

> **Estado: ✅ funciona.** Cierra la tapa y **Claude Code sigue trabajando**. Cuando termina, el Mac vuelve a dormirse.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Mientras una sesión de Claude Code está trabajando, puedes cerrar la tapa del portátil (por ejemplo, para llevarlo en la mochila compartiendo los datos del móvil) y el Mac **no se duerme**. Cuando Claude termina, aguanta despierto **30 minutos más** (para que puedas mandarle otra tarea desde el móvil) y después todo vuelve a lo normal: la tapa vuelve a dormirlo.

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Fácil (un script, hooks de Claude Code y un LaunchAgent) |
| Origen | Herramientas del sistema (`pmset`) + hooks oficiales de Claude Code |
| Seguridad | Una regla de `sudo` que deja ejecutar sin contraseña **solo** `pmset -a disablesleep 0` y `pmset -a disablesleep 1`. Nada más. |
| Requisitos | Claude Code (terminal o pestaña Code de [Claude Desktop](../claude-desktop/)) |
| Scripts | [`claude-tapa.sh`](claude-tapa.sh) · [`instalar.sh`](instalar.sh) · [`com.usuario.claude-tapa.plist`](com.usuario.claude-tapa.plist) · [`claude-tapa.sudoers`](claude-tapa.sudoers) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

- `caffeinate` y la opción «mantener despierto» de Claude Desktop solo evitan el reposo **por inactividad**. Si cierras la tapa, el Mac se duerme igual y Claude se para.
- El modo «clamshell» oficial de macOS (tapa cerrada sin dormir) exige **cargador + monitor externo + teclado/ratón**. En una mochila no hay nada de eso.
- `sudo pmset -a disablesleep 1` sí lo consigue, pero se queda puesto para siempre si se te olvida quitarlo, y pide contraseña.

## La solución

[`claude-tapa.sh`](claude-tapa.sh) se engancha a Claude Code con **hooks** globales (`~/.claude/settings.json`), así que vale para **todas las sesiones** de ese Mac: terminal, pestaña Code y las que abras desde el móvil con Remote Control.

| Momento | Hook | Qué hace |
|---|---|---|
| Le escribes a Claude | `UserPromptSubmit` | `on`: apunta la sesión y activa `disablesleep 1` |
| Claude usa una herramienta | `PreToolUse` (asíncrono) | `on`: refresca la hora de la sesión |
| Claude termina el turno, falla o se cierra la sesión | `Stop`, `StopFailure`, `SessionEnd` | `off`: borra la sesión y apunta la hora; si no queda ninguna, empieza el margen de 30 min |
| Cada 2 minutos | LaunchAgent | `check`: limpia sesiones caducadas, revisa las protecciones y, si el margen se acabó, `disablesleep 0` |

Cada sesión deja un fichero en `~/.claude/tapa/`. Con varias sesiones a la vez, el margen empieza cuando terminan **todas**.

**Por qué el margen:** sin él, en cuanto Claude acaba una tarea el Mac se duerme dentro de la mochila, se apaga el wifi y ya no le puedes mandar nada desde el móvil (Remote Control). En el registro se ve así: `Entering Sleep state due to 'Clamshell Sleep'`.

### Protecciones (pensadas para la mochila)

| Protección | Valor por defecto | Variable en el script |
|---|---|---|
| Una sesión sin actividad deja de contar (por si Claude se cuelga o lo interrumpes) | 30 min | `CADUCA_MIN` |
| Si el Mac se calienta (`CPU_Speed_Limit` de `pmset -g therm` por debajo de…) se desactiva | 70 % | `LIMITE_CPU` |
| Si la batería baja de… sin cargador, se desactiva | 15 % | `BATERIA_MIN` |
| Tras terminar Claude, sigue despierto… (para mandarle otra tarea desde el móvil) | 30 min | `GRACIA_MIN` |
| Si lleva… horas seguidas sin poder dormir, se desactiva y **no vuelve a activarse** hasta que paren todas las sesiones | 10 h | `MAX_HORAS` |

En cuanto salta una protección el Mac **se duerme con la tapa cerrada**, como siempre.

## Instalación

```bash
cd macos-catalina/tapa-cerrada
bash instalar.sh
```

Lo que hace [`instalar.sh`](instalar.sh), paso a paso:

1. Copia `claude-tapa.sh` a `~/bin/`.
2. Añade los 5 hooks a `~/.claude/settings.json` sin tocar los que ya tengas (guarda antes una copia en `settings.json.bak`; si los hooks ya están, no los duplica).
3. Instala y carga el LaunchAgent `com.usuario.claude-tapa` (revisión cada 2 minutos).
4. Crea `/etc/sudoers.d/claude-tapa` con tu usuario, después de validarlo con `visudo -cf`. Aquí te pide **tu contraseña** (no se ve al escribirla):

   ```
   TU_USUARIO ALL=(root) NOPASSWD: /usr/bin/pmset -a disablesleep 0, /usr/bin/pmset -a disablesleep 1
   ```

Las sesiones que ya estén abiertas suelen coger los hooks nuevos solas. Si alguna no lo hace, ábrela de nuevo.

## Comprobar

```bash
~/bin/claude-tapa.sh estado     # si está activo, desde cuándo, cuántas sesiones y si hay bloqueo
pmset -g | grep SleepDisabled   # 1 = la tapa no duerme el Mac; 0 = normal
tail ~/Library/Logs/claude-tapa.log
```

## Problemas

| Síntoma | Causa | Solución |
|---|---|---|
| En el log: `ERROR: no puedo ejecutar pmset sin contraseña` | Falta `/etc/sudoers.d/claude-tapa` | Repite el paso 4 de `instalar.sh` |
| Con un `sed` de macOS una línea `…mediasnnCADUCA_MIN=30` | El `sed` de BSD no entiende `\n` en el reemplazo: la variable acaba dentro de un comentario y el script falla por `set -u` | Edita el script con un editor o con `python3`, no con `sed 's/…/…\n…/'` |
| Se quedó activo y Claude ya no hace nada | Claude se cerró sin pasar por `Stop` | Se quita solo en ≤ 30 min (`CADUCA_MIN`); o ahora: `~/bin/claude-tapa.sh reset` |
| Con la tapa cerrada «se desactiva el wifi» | El Mac se durmió: Claude había terminado y pasó el margen (`pmset -g log \| grep 'Clamshell Sleep'`) | Manda otra tarea antes de que pase `GRACIA_MIN` o súbelo. Si el Mac sigue despierto y aun así se cae, es la zona wifi del móvil: en Android, desactiva «Apagar zona wifi automáticamente» |
| Una tarea en segundo plano sigue tras acabar el turno | El hook `Stop` salta al acabar el turno, no la tarea | La cubre el margen de 30 min; si dura más, el Mac se dormirá |

## Ojo con el calor

Un portátil cerrado dentro de una mochila disipa mal el calor. Las protecciones de temperatura y de 10 horas lo limitan, pero mejor una mochila que respire y no dejarlo encima de algo blando.

## Quitarlo

```bash
~/bin/claude-tapa.sh reset
launchctl unload -w ~/Library/LaunchAgents/com.usuario.claude-tapa.plist
rm ~/Library/LaunchAgents/com.usuario.claude-tapa.plist ~/bin/claude-tapa.sh
sudo rm /etc/sudoers.d/claude-tapa
# Y borra de ~/.claude/settings.json los hooks que llaman a claude-tapa.sh (o restaura settings.json.bak)
```

## Historial

- **Diciembre de 2026:** primera versión, con caducidad de sesiones, protección de calor y batería, y límite de 10 horas.
- **Diciembre de 2026:** margen de 30 minutos tras terminar Claude: sin él, el Mac se dormía en la mochila nada más acabar una tarea y se cortaba el wifi.

¿Otro macOS? Mira [Claude Code en cada macOS antiguo](../../mac-antiguo/claude-code/).

## Preguntas frecuentes

**¿Se puede tener un MacBook despierto con la tapa cerrada sin pantalla externa?**
Sí, con pmset -a disablesleep 1. Esta guía lo activa solo mientras Claude Code trabaja y lo quita sola 30 minutos después de que termine.

**¿Por qué no basta con caffeinate?**
caffeinate y la opción "mantener despierto" de Claude Desktop solo evitan el reposo por inactividad. Al cerrar la tapa el Mac se duerme igual y Claude se para.

**¿Es seguro llevar así el Mac en la mochila?**
El script tiene protecciones: se apaga si el Mac se calienta (CPU limitada por debajo del 70 %), si la batería baja del 15 % sin cargador o tras 10 horas seguidas. Entonces, al cerrar la tapa, el Mac se duerme como siempre.
