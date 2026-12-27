# PhoneBox en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** Convierte un **móvil Android viejo** en un panel para tu Mac.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El agente oficial de [PhoneBox](https://github.com/ersinkoc/phonebox) (.NET 10, pide macOS 12) arranca en Catalina con una dylib puente de 60 líneas que le da el sysctl `kern.memorystatus_level`. Un móvil Android viejo se convierte en panel del Mac: CPU, RAM, red, música, sesiones y cuotas de Claude Code, atajos de teclado y más, por Wi-Fi o USB.

| Ficha | |
|---|---|
| Estado | ✅ Funciona (panel, Wi-Fi, emparejado por QR, atajos, sesiones de Claude Code) |
| Dificultad | Fácil con el script · media a mano (dylib puente cargada con `DYLD_INSERT_LIBRARIES`, sin tocar el binario) |
| Origen | Agente y APK oficiales de las releases de GitHub de PhoneBox (MIT), con el SHA-256 comprobado; adb oficial de Google |
| Seguridad | Bajo. El binario oficial no se modifica ni se vuelve a firmar. El Wi-Fi abre el puerto 8766 en la red local (HTTPS con certificado propio y clave secreta). La depuración USB del móvil solo para tu propio Mac |
| Versión que funciona | PhoneBox **0.10.20** (agente `osx-x64` + app Android) |
| No funciona | `setup.sh` oficial: se para con `GC: Failed to initialize GCToOSInterface` |
| Scripts | [`instalar-phonebox.sh`](instalar-phonebox.sh), [`memstatus_shim.c`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/phonebox/memstatus_shim.c) |
| Consumo | Agente ~55 MB de memoria y 5–10 % de CPU con el móvil conectado (prioridad baja) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 · móvil Android por Wi-Fi |

</details>

## El problema

El instalador oficial descarga el agente y, al probarlo, se para:

```
Setup stopped: this system cannot run the PhoneBox osx-x64 build: GC: Failed to initialize GCToOSInterface
GC initialization failed with error 0x80004005
Failed to create CoreCLR, HRESULT: 0x80004005
```

El binario es de .NET 10 en un solo archivo y declara `minos 12.0`:

```bash
otool -l PhoneBoxAgent | grep -A4 LC_BUILD_VERSION   # minos 12.0, sdk 15.5
```

Ninguna variable `DOTNET_GC*` (`GCHeapHardLimit`, `GCRegionRange`, `gcServer=0`, `GCHeapCount`…) lo arregla. Con `lldb` y puntos de ruptura en `sysctlnametomib` y `sysctlbyname` se ve la última llamada antes del error:

```
(lldb) x/s $rdi
0x1007a199e: "kern.memorystatus_level"
GC: Failed to initialize GCToOSInterface
```

Y en Catalina ese sysctl no existe (llegó con macOS 11):

```
$ sysctl kern.memorystatus_level
sysctl: unknown oid 'kern.memorystatus_level'
```

## La solución

Una dylib puente ([`memstatus_shim.c`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/phonebox/memstatus_shim.c)) intercepta `sysctlnametomib`, `sysctl` y `sysctlbyname` con la sección `__DATA,__interpose` de dyld. Si alguien pide `kern.memorystatus_level`, devuelve el porcentaje de memoria disponible calculado con `host_statistics64`; todo lo demás pasa al sistema tal cual. Se carga con `DYLD_INSERT_LIBRARIES` desde el plist de launchd. Funciona porque el agente no está firmado con *hardened runtime* (`codesign -dv` → `flags=0x0(none)`), así que no hace falta tocar ni volver a firmar el binario oficial.

## Paso a paso

```bash
git clone https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/phonebox
bash instalar-phonebox.sh            # o --no-wifi para usar solo el cable USB
```

El script:

1. Busca la última release, descarga `PhoneBoxAgent-<versión>-osx-x64.zip` y comprueba su SHA-256 con `SHA256SUMS-<versión>.txt`.
2. Compila la dylib puente en `~/Library/Application Support/PhoneBox/shim/` y prueba que el runtime arranca con ella.
3. Instala adb de Google en `~/Library/Android/sdk/platform-tools` si no lo tienes (Homebrew no está en Catalina).
4. Copia el agente a `~/Library/Application Support/PhoneBox/app` (la ruta que usa el propio agente y su autoactualizador).
5. Escribe `~/Library/LaunchAgents/net.oxog.phonebox.agent.plist` con `DYLD_INSERT_LIBRARIES`, `Nice 10`, `LowPriorityIO` y `DOTNET_GCConserveMemory=7`, y lo carga.
6. Activa el Wi-Fi (`"lan": {"enabled": true}` en `config.json`, con copia `.bak`) y reinicia el agente.

### Conectar el móvil

- **Por Wi-Fi, sin cable:** abre `http://127.0.0.1:8765` → **Sistema › Wi-Fi & Tailscale › Emparejar teléfono por Wi-Fi**. Con la cámara del móvil escanea el primer QR (descarga e instala el APK) y luego el segundo (empareja; confirma que el código coincide). El QR de emparejamiento caduca a los 5 minutos.
- **Por USB:** activa *Opciones de desarrollador › Depuración USB*, conecta el cable y pulsa *Permitir*. Para instalar el APK a mano: `~/Library/Android/sdk/platform-tools/adb install -r PhoneBox-<versión>.apk`.

Luego, en **Páginas**, eliges una plantilla y sus widgets y pulsas Guardar.

## Comprobar

```bash
curl -s http://127.0.0.1:8765/api/info          # "version":"0.10.20", "connected":true, "via":"Wi-Fi"
lsof -nP -iTCP:8766 -sTCP:LISTEN               # PhoneBoxAgent escuchando en *:8766
ps -o nice,%cpu,rss -p $(pgrep -x PhoneBoxAgent)
```

En la página de ajustes, en Wi-Fi & Tailscale, aparece «Escuchando en el puerto 8766 (HTTPS)».

## Problemas

| Síntoma | Causa y arreglo |
|---|---|
| `GC: Failed to initialize GCToOSInterface` | Falta `kern.memorystatus_level` en Catalina → dylib puente de esta guía |
| El Mac va lento con PhoneBox abierto | La página de ajustes (`127.0.0.1:8765`) se actualiza en directo: dejada abierta en el navegador interno de Claude Desktop, el renderizador de Claude llegó al **430 % de CPU**. Al cerrarla bajó al 5 %. Ábrela solo para cambiar algo |
| El agente gasta más memoria de la cuenta | Con `DOTNET_GCConserveMemory=7` en el plist bajó de 80 a 55 MB de memoria física (`vmmap --summary`) |
| `AdbReverse: adb error: ADB exited with code 1` en el log | Normal si el móvil no está conectado por USB |
| `no tray icon on this system` en el log | En macOS el agente suelto no tiene icono de barra de menús; se usa desde `http://127.0.0.1:8765` |
| No hay temperatura de CPU | `no SMC temperature sensors on this Mac`: el agente no lee el SMC de este modelo |

## Actualizaciones

El autoactualizador de PhoneBox sigue funcionando: sustituye el binario en `~/Library/Application Support/PhoneBox/app` y sale con el código 75, launchd lo relanza y vuelve a cargar la dylib puente desde el plist. **No ejecutes el `setup.sh` oficial**: falla en Catalina y reescribe el plist sin la dylib. Para reinstalar o cambiar de versión usa `bash instalar-phonebox.sh [--version x.y.z]`.

## Cómo deshacerlo

```bash
launchctl unload ~/Library/LaunchAgents/net.oxog.phonebox.agent.plist
rm ~/Library/LaunchAgents/net.oxog.phonebox.agent.plist
mv ~/Library/Application\ Support/PhoneBox ~/.Trash/
mv ~/Library/Android/sdk/platform-tools ~/.Trash/   # solo si instalaste adb solo para esto
```

En el móvil, desinstala la app PhoneBox y, si activaste la depuración USB, revoca las autorizaciones en *Opciones de desarrollador*.

## iPhone

PhoneBox tiene un cliente iOS experimental que hay que compilar con Xcode; en Catalina no hay un Xcode capaz de compilarlo. La guía cubre solo Android (5.0 o posterior).

## Historial

- **Diciembre de 2026:** PhoneBox 0.10.20 instalado con la dylib puente; emparejado por Wi-Fi con un móvil Android; prioridad baja y `GCConserveMemory` tras ver el consumo.

¿Otro macOS? Mira [qué apps funcionan en cada macOS antiguo](../../mac-antiguo/).

## Preguntas frecuentes

**¿Por qué PhoneBox falla en macOS Catalina con "GC: Failed to initialize GCToOSInterface"?**
El agente de PhoneBox es una app de .NET 10 hecha para macOS 12. Al arrancar pide el sysctl kern.memorystatus_level, que solo existe desde macOS 11, y .NET se para.

**¿Cómo funciona en Catalina, entonces?**
Una dylib puente de 60 líneas responde a ese sysctl con el porcentaje de memoria libre y pasa todo lo demás al sistema. Se carga con DYLD_INSERT_LIBRARIES; el binario oficial no se modifica ni se vuelve a firmar.

**¿Qué versión funciona?**
PhoneBox 0.10.20 (agente osx-x64 y app de Android), emparejado por Wi-Fi con un código QR o conectado por USB.
