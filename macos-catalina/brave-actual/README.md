# Brave actual (1.101) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona, sin aceleración GPU.** El Brave de hoy en Catalina, **al lado del tuyo** y sin tocarlo.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Brave actual pide **macOS 13 Ventura**. Estos scripts descargan el Brave oficial y lo adaptan **en tu Mac** con el mismo método que [Chrome actual](../chrome-actual/): dylibs puente, dos reglas del sandbox corregidas para 10.15 y un lanzador. Te queda **«Brave Actual»** al lado de tu Brave de siempre, con perfil y clave de llavero propios y sin actualizador.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Brave 1.101.66 (Chromium 159) abre webs, reproduce vídeo VP9 y anima a 60 fps · ⚠️ sin GPU: todo se dibuja por software |
| Dificultad | Media: dos scripts. Compila dylibs puente, parchea el binario y firma en local (necesita Command Line Tools) |
| Origen | `.dmg` Intel oficial de `updates-cdn.bravesoftware.com`, con la firma de Brave Software (`KL8N8XSYF4`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | El sandbox **sigue activo** (se corrigen dos reglas para 10.15). Pierde la firma de Brave. **No se actualiza solo**: para tener los parches de seguridad, vuelve a ejecutar `build.sh`. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

El Brave actual pide macOS 13. Es Chromium 159, igual que Chrome, así que tiene los mismos tres obstáculos:

1. Al binario le faltan funciones de macOS 11–14. Brave, además, usa una que Chrome no: `-[NSMenuItem allowsAutomaticKeyEquivalentLocalization]`, de macOS 14, y sin ella se cierra al montar el menú.
2. Su sandbox usa dos operaciones que el kernel de 10.15 no conoce.
3. En Catalina, Chromium cree que la ventana está tapada y congela las animaciones y el vídeo.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 3 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/brave-actual
bash build.sh                 # unos 5 minutos -> dist/Brave Actual.app
bash install.sh               # -> /Applications/Brave Actual.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh compat/launcher.c` (sales con `q`).

## Qué hace `build.sh`

1. Busca la última versión Intel, la descarga y comprueba la firma de Brave Software (`KL8N8XSYF4`).
2. Quita el actualizador (`BraveUpdater.app`) y las claves de actualización de `Info.plist`.
3. Parchea cadenas en el framework, sin cambiar su tamaño:
   - `Brave-Browser` → `BraveActual`: perfil propio en `~/Library/Application Support/BraveSoftware/BraveActual`.
   - `Brave Safe Storage` → `BrAct Safe Storage`: clave de llavero propia, para no tocar la de tu Brave.
   - `iokit-open-service` e `iokit-open-user-client` → `iokit-open`: las reglas del sandbox que 10.15 entiende.
4. Llama a `tools/port.sh`: 20 dylibs puente (`compat/`, con `NSMenuItem` añadido en `appkit.m`), reenlazado, `minos` 10.15 y firma local.
5. Compila `compat/launcher.c`: «Brave Actual» abre Brave con `--disable-features=MacWebContentsOcclusion`.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones y abre webs | ✅ |
| Animaciones a 60 fps | ✅ |
| Vídeo VP9 (Wikimedia) | ✅ |
| Tu Brave de siempre y su perfil | ✅ no se tocan |
| Avisos del llavero al arrancar | ✅ ninguno |
| Brave Shields, cartera, VPN, Leo | ❔ sin probar |
| Aceleración GPU | ❌ todo se dibuja por software |
| Actualización automática | 🚫 quitada; vuelve a ejecutar `build.sh` e `install.sh` |

## Desinstalar

```bash
mv "/Applications/Brave Actual.app" ~/.Trash/
mv "$HOME/Library/Application Support/BraveSoftware/BraveActual" ~/.Trash/   # opcional: su perfil
```

## Preguntas frecuentes

**¿Se puede usar el Brave actual en macOS Catalina?**
Sí. El Brave oficial pide macOS 13, pero los scripts de esta carpeta lo adaptan en tu Mac con dylibs puente. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7: abre webs, reproduce vídeo y anima a 60 fps, sin aceleración GPU.

**¿Toca mi Brave de siempre?**
No. «Brave Actual» usa otro perfil (`BraveSoftware/BraveActual`), otra clave de llavero y otro identificador, así que los dos conviven.

**¿Es seguro?**
Se usa el Brave oficial, con la firma comprobada, y el sandbox sigue activo. Lo que pierde es la firma de Brave y las actualizaciones automáticas. Para tener los parches de seguridad, vuelve a ejecutar `build.sh` de vez en cuando.
