# Claude Desktop con su Electron original (19.39) en macOS 10.15 Catalina

[English version](README.en.md) · ¿Buscas la reconstrucción completa sobre Electron 32? Ver [Claude Desktop en Catalina](../claude-desktop/)

> **Estado: ✅ arranca y carga claude.ai, sin uso del ordenador.** La versión 19 con su motor original, **al lado de tu Claude de siempre**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Claude Desktop pide **macOS 13 Ventura**. Esta carpeta es otro camino distinto de [la guía de siempre](../claude-desktop/): en vez de pasar el código de la app a Electron 32, deja la app **tal cual, con su Electron 45 (Chromium 156)**, y la adapta con dylibs puente, igual que [Chrome actual](../chrome-actual/). Te queda **«Claude Actual»** al lado de tu Claude de siempre, con su propia carpeta de datos.

✅ **Validada por el usuario en su Mac** (MacBook Pro de 2013 con macOS 10.15.7): la ha usado a mano y funciona.

| Ficha | |
|---|---|
| Estado | ✅ Claude 19.39161.4 arranca desde Aplicaciones, abre su ventana y carga claude.ai · ❌ sin uso del ordenador ni extras nativos en Swift · ❔ sesión iniciada sin probar |
| Diferencia con [claude-desktop](../claude-desktop/) | Aquel lleva la app a Electron 32, ya sin parches de seguridad, y conserva el uso del ordenador. Este conserva el Electron 45 original, que sí recibe parches, pero pierde lo que está hecho en Swift |
| Dificultad | Media: dos scripts. Compila dylibs puente y firma en local (necesita Command Line Tools) |
| Origen | Zip oficial de `downloads.claude.ai`, con la firma de Anthropic (`Q6L2SF6YDW`) comprobada antes de tocarlo. No se redistribuye ningún binario |
| Seguridad | Pierde la firma de Anthropic. Sin actualizaciones automáticas (se quita el actualizador). No toca SIP, Gatekeeper ni el sistema |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · diciembre de 2026 |

</details>

## El problema

Claude Desktop 19 es Electron 45 y pide macOS 13. El núcleo de Electron se adapta con el kit de este repo. Lo que no se puede adaptar son sus módulos nativos en Swift moderno:

- `@ant/claude-swift` (`swift_addon.node`, `computer_use.node`, `usernet.node`): uso del ordenador y otros extras nativos.
- `Claude iOS Sim.app`, el simulador de iOS de la pestaña Code.

Usan el runtime de Swift 5.5+ y `UniformTypeIdentifiers`, que no existen en 10.15. `build.sh` los quita. La app ya está preparada para arrancar sin ellos: lo anota en su registro y sigue.

## Instalación

Necesitas las Command Line Tools (`xcode-select --install`) y unos 2 GB libres.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/claude-desktop-actual
bash build.sh                 # unos 5 minutos -> dist/Claude Actual.app
bash install.sh               # -> /Applications/Claude Actual.app (no toca Claude.app)
```

Si quieres leer los scripts antes de ejecutarlos, para antes de la línea que los ejecuta y escribe `less build.sh install.sh` (sales con `q`).

Abre **Claude Actual** e inicia sesión. Si ya usas el Claude de siempre, puede que macOS te pregunte una vez si «Claude Actual» puede usar la clave «Claude Safe Storage» del llavero: es la clave de tu Claude, y eres tú quien decide.

## Qué hace `build.sh`

1. Busca la última versión, la descarga de `downloads.claude.ai` y comprueba la firma de Anthropic (`Q6L2SF6YDW`).
2. Quita `@ant/claude-swift` y el simulador de iOS (`PORT_REMOVE`).
3. Llama a `tools/port.sh`, que deja solo la parte Intel y hace esto:
   - Compila los dylibs puente y reenlaza.
   - Baja el `minos` a 10.15.
   - Cambia el id a `com.anthropic.claudefordesktop.actual`.
   - Quita el actualizador `ShipIt`: una versión nueva llegaría sin adaptar y la app dejaría de abrir.
   - Firma en local.
4. **Lanzador** (`PORT_FLAGS`): «Claude Actual» abre la app con dos opciones:
   - `--disable-features=MacWebContentsOcclusion`.
   - Su propia carpeta de datos, `~/Library/Application Support/Claude Actual`. Así no comparte perfil con tu Claude de siempre y los dos pueden estar abiertos a la vez.

## Qué funciona y qué no

| Probado en 10.15.7 | |
|---|---|
| Arranca desde Aplicaciones y abre su ventana | ✅ |
| Carga claude.ai (pantalla de inicio de sesión) | ✅ |
| Convive con el Claude de siempre abierto | ✅ |
| Iniciar sesión, chats, pestaña Code, MCP | ❔ sin probar: no iniciamos sesión |
| Uso del ordenador y extras nativos en Swift | ❌ quitados |
| Simulador de iOS | ❌ quitado |
| Actualizaciones automáticas | 🚫 quitadas; vuelve a ejecutar `build.sh` e `install.sh` |

## Desinstalar

```bash
mv "/Applications/Claude Actual.app" ~/.Trash/
mv "$HOME/Library/Application Support/Claude Actual" ~/.Trash/   # opcional: sus datos
```

## Preguntas frecuentes

**¿Cuál uso, esta o [claude-desktop](../claude-desktop/)?**
Si usas el uso del ordenador, la de siempre. Si prefieres el Electron original, con parches de seguridad al día, esta. Puedes tener las dos.

**¿Toca mi Claude de siempre?**
No. Tiene otro nombre, otro identificador y otra carpeta de datos. `install.sh` solo sustituye «Claude Actual.app».

**¿Por qué no se actualiza sola?**
Porque la actualización oficial llegaría sin adaptar y no abriría en Catalina. Para actualizar, vuelve a ejecutar `build.sh` e `install.sh`.
