# Obsidian actual (1.15) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** El Obsidian oficial de hoy, **adaptado en tu Mac**. Abre tus bóvedas de siempre.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

El Obsidian actual pide **macOS 12 Monterey** (su Electron 43 está compilado para macOS 12). Estos scripts descargan el Obsidian oficial y lo adaptan **en tu Mac** con dylibs puente, el mismo kit que [Discord actual](../discord-actual/). Te queda **«Obsidian»** en Aplicaciones, que abre tus bóvedas de siempre.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Obsidian 1.15.1 · Electron 43.8.9 · Chromium 150 · abre bóvedas, edita y guarda notas · ⚠️ sin vista previa en el Finder (QuickLook) · ⚠️ sin GPU |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | `.dmg` oficial de [GitHub de Obsidian](https://github.com/obsidianmd/obsidian-releases/releases), con la firma de Dynalist Inc. (`6JSW4SJWN9`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Obsidian. Las actualizaciones internas de Obsidian (firmadas) siguen activas. No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

El Obsidian que descargas hoy pide macOS 12. En Catalina, el Finder dice que la app «no es compatible con esta versión de macOS». Al Electron 43 que lleva dentro le faltan unas decenas de funciones de macOS 11–13, las mismas que a [VS Code actual](../vscode-actual/).

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/obsidian-actual
bash build.sh                 # unos 3 minutos -> dist/Obsidian.app
bash install.sh               # -> /Applications/Obsidian.app
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh tools/port.sh` (sales con `q`).

Abre **Obsidian** desde Aplicaciones y elige tu bóveda. Si ya usabas Obsidian en otro Mac, la bóveda es una carpeta normal: ábrela con «Abrir carpeta como bóveda».

## Sincronizar la bóveda con GitHub (como en el móvil)

Si tu bóveda vive en un repositorio de GitHub (por ejemplo, la usas en el móvil con Obsidian Git), el Mac puede sincronizarla solo:

1. Clónala en una carpeta normal: `git clone https://github.com/<usuario>/<repo>.git ~/Documents/<Bóveda>` (con `gh auth login` hecho, git usa tu sesión de `gh`).
2. En Obsidian: «Abrir carpeta como bóveda» → esa carpeta.
3. Ajustes → Complementos de la comunidad → activa **Git** (Obsidian Git, de Vinzent03).
4. En sus ajustes: *Auto commit-and-sync interval* = 5, *Auto pull interval* = 5 y *Pull on startup* activado.

Así, al abrir Obsidian trae los cambios del móvil, y cada 5 minutos guarda y sube los tuyos. Probado en 10.15.7 con Obsidian Git 2.45: una nota creada en el Mac llegó a GitHub y su borrado también.

## Qué hace `build.sh`

1. Pregunta a GitHub cuál es la última versión, descarga el `.dmg` y comprueba la firma de Dynalist Inc. (`6JSW4SJWN9`).
2. Quita la vista previa de QuickLook (`ObsidianQuickLook.appex`): está escrita en Swift y pide `libswiftos` de macOS 11.
3. Llama a `tools/port.sh`, el adaptador genérico de apps Electron de este repo:
   - Deja solo la parte Intel.
   - Compila 20 dylibs puente (`compat/`) que reexportan las librerías del sistema y añaden lo que falta.
   - Reenlaza cada Mach-O con `install_name_tool` y baja el `minos` a 10.15.
   - Cambia el id a `md.obsidian.actual` y firma en local.

**¿Y las actualizaciones?** Obsidian solo se actualiza por dentro: descarga un `obsidian-X.asar` con el JavaScript nuevo, comprueba su hash y su firma RSA, y lo guarda en `~/Library/Application Support/obsidian`. Eso no toca la app adaptada, así que no hace falta bloquearlo. Cuando Obsidian pida «reinstalar manualmente» (Electron nuevo), vuelve a ejecutar `build.sh` e `install.sh`.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones y muestra el selector de bóvedas | ✅ |
| Abrir una bóveda, ver y editar notas | ✅ |
| Crear una nota y que se guarde en disco | ✅ |
| Interfaz a 60 fps | ✅ |
| Vista previa de notas en el Finder (QuickLook) | ❌ quitada |
| Aceleración GPU | ❌ todo se dibuja por software, como en [Chrome actual](../chrome-actual/) |
| Sincronización (Obsidian Sync), plugins de la comunidad | ❔ sin probar |

## Desinstalar

```bash
mv "/Applications/Obsidian.app" ~/.Trash/
# Opcional: ajustes de la app (tus bóvedas son carpetas aparte y no se tocan)
mv "$HOME/Library/Application Support/obsidian" ~/.Trash/
```

## Preguntas frecuentes

**¿Se puede usar el Obsidian actual en macOS Catalina?**
Sí. El Obsidian 1.15 oficial pide macOS 12, pero los scripts de esta carpeta lo adaptan en tu Mac con dylibs puente. Lo probamos en un MacBook Pro de 2013 con macOS 10.15.7: abre bóvedas, edita y guarda notas.

**¿Se actualizará solo y dejará de abrir?**
No. Obsidian solo actualiza su JavaScript, que va aparte de la app adaptada. Cuando salga un Electron nuevo, Obsidian te pedirá reinstalar: entonces vuelve a ejecutar `build.sh` e `install.sh`.

**¿Mis notas corren algún riesgo?**
No. Las notas son archivos Markdown en la carpeta de tu bóveda y la app adaptada las lee y escribe igual que la oficial. Como siempre, haz copia de seguridad de la bóveda antes de cambiar de versión.

**¿Es seguro?**
Se usa el Obsidian oficial, con la firma comprobada antes de tocarlo. Pierde la firma de Obsidian porque se vuelve a firmar en tu Mac, pero no se toca SIP, Gatekeeper ni nada del sistema.
