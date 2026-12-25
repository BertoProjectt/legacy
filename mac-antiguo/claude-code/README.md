# Claude Code en un Mac antiguo (Big Sur, Monterey, Catalina, Mojave, High Sierra)

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, comprobado en los archivos.** Claude Code pide **macOS 13**, pero se puede usar en sistemas anteriores. Busca el tuyo en la tabla.

## Qué hacer según tu macOS

| macOS | Qué hacer | Estado |
|---|---|---|
| **13 Ventura o superior** | El instalador oficial, sin nada más | Oficial |
| **12 Monterey** | El oficial, sin parches: `npm install -g @anthropic-ai/claude-code`. A las versiones actuales no les falta nada en Monterey. Evita la 2.1.257 | 📚 Comprobado en el archivo y por [un usuario](https://github.com/anthropics/claude-code/issues/91381), no en nuestro Mac |
| **11 Big Sur** | [`actualizar-claude-code.sh`](../../macos-catalina/claude-code/actualizar-claude-code.sh), en Intel y en M1. Al oficial le faltan 17 funciones y el script las añade. Sin script, la última que abre es la **2.1.112** | ❔ Comprobado en el archivo, sin probar en un Mac |
| **10.15 Catalina** | La [guía de Catalina](../../macos-catalina/claude-code/): 2.1.112 y que se actualice sola al nativo actual con dylibs puente | ✅ Probado con la 2.1.355 y Opus 5.6, Sonnet 5.6 y Opus 5.5 |
| **10.14 Mojave** | La **2.1.112** con **Node 20** instalado con nvm: no le falta ninguna función del sistema, aunque sus notas pidan 10.15. Solo con modelos anteriores | ❔ Comprobado en el archivo, sin probar en un Mac |
| **10.13 High Sierra** | Node 18 y 20 fallan (`___chkstk_darwin`) y la 2.1.112 pide Node 18. Habría que compilar Node | ❌ Difícil |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Claude Code pide oficialmente **macOS 13.0 o superior**, pero en **Monterey** el oficial puede abrir tal cual y en **Big Sur** le faltan 17 funciones que añade nuestro script. En **macOS 10.15 Catalina** lo tenemos funcionando con el binario oficial actual y Claude Opus 5.6, sin actualizar el sistema ([guía completa](../../macos-catalina/claude-code/)). Aquí está qué hacer en cada versión anterior a Ventura y qué está probado y qué no.

| Ficha | |
|---|---|
| Estado | ✅ Catalina (probado) · 📚 Monterey, Big Sur y Mojave (comprobado en los archivos oficiales, sin probar en un Mac) |
| Requisito oficial | macOS 13.0+ ([documentación de Claude Code](https://code.claude.com/docs/en/setup)) |
| Dificultad | Media · dylibs puente o versión antigua en JavaScript |
| Origen | npm oficial de Anthropic (2.1.112 y binario nativo `@anthropic-ai/claude-code-darwin-x64`) |
| Seguridad | El binario reenlazado pierde la firma de Anthropic y se firma ad-hoc en tu Mac |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

### Monterey: el oficial, sin parches

Anthropic pide macOS 13, pero eso es lo que admite, no lo que necesita el programa para abrir. Hemos leído el archivo oficial de 21 versiones, de la 2.1.113 a la 2.1.358, y **en Monterey solo falla la 2.1.257**. Necesitas [Node 18 o posterior](../node/):

```bash
npm install -g @anthropic-ai/claude-code
claude --version
```

Si te sale `dyld: Symbol not found: _DNSServiceGetAddrInfoEx`, tienes una de las versiones malas (la 2.1.255 o la 2.1.257). Instala la actual con la misma orden. Como Anthropic no da soporte a Monterey, puede volver a pasar. En ese caso, vuelve a la que te funcionaba y apaga las actualizaciones:

```bash
npm install -g @anthropic-ai/claude-code@2.1.355
export DISABLE_AUTOUPDATER=1
```

### Big Sur: con dylibs puente (sin probar)

El script compila tres librerías pequeñas con lo que le falta a tu sistema, descarga el binario **oficial** de npm, lo enlaza a ellas y lo firma en tu Mac. Desde el 25 de diciembre de 2026 está preparado también para Big Sur y para los Mac M1. Hacen falta Node 18 o posterior y las herramientas de Xcode (`xcode-select --install`):

```bash
git clone https://github.com/BertoProjectt/legacy.git
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh
~/.local/bin/claude --version
```

No toca el sistema y se deshace con `rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude`. Hemos comprobado que las librerías compilan para Big Sur y que cubren todo lo que falta. **No lo hemos ejecutado en un Mac con Big Sur**: si te funciona, o te da otro error, abre un [issue](https://github.com/BertoProjectt/legacy/issues) con `sw_vers` y el mensaje exacto.

Si prefieres no usar el script, la última versión oficial que abre en Big Sur es la 2.1.112, que solo admite modelos anteriores:

```bash
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6
```

### Catalina (probado)

Todo el detalle, con las librerías puente y el plan B, está en la [guía de Claude Code en Catalina](../../macos-catalina/claude-code/).

### Mojave: la 2.1.112 con Node 20 (sin probar)

La 2.1.112 es la última hecha solo en JavaScript, así que lo que manda es Node. Node 20 pide macOS 10.15, pero al leer su archivo no falta nada en Mojave (tampoco en Node 18). Es lo mismo que pasa con Node 22 en Catalina: sus notas piden macOS 11 y allí lo tenemos probado.

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
```

Abre otra ventana de Terminal:

```bash
nvm install 20
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6
```

Para los modelos nuevos hace falta el binario nativo, y en Mojave le faltan 53 funciones: nuestras librerías puente no llegan a cubrirlas.

### High Sierra

Node 18 y Node 20 se cierran con `___chkstk_darwin`, y la 2.1.112 no admite Node 16. Lo práctico es usar **[claude.ai](https://claude.ai) en Firefox 115 ESR** (ver [navegadores](../navegadores/)).

## Cuántas funciones le faltan a cada macOS

Cada programa pide funciones al sistema. Si falta una, macOS lo cierra al abrir con `Symbol not found`. Hemos comparado lo que piden los archivos oficiales con lo que ofrece cada macOS:

| Archivo oficial (Intel) | 10.13 | 10.14 | 10.15 | 11 | 12 |
|---|---|---|---|---|---|
| Claude Code 2.1.358 | 62 | 53 | 26 | 17 | **0** |
| Claude Code 2.1.257 | 57 | 48 | 23 | 17 | 2 |
| Node 20.19.6 | 3 | **0** | **0** | **0** | **0** |
| Node 18.20.8 | 3 | **0** | **0** | **0** | **0** |

Las 26 de Catalina las cubre el script, y ahí sí está probado. La tabla acierta los fallos que ya han contado otros usuarios: la [2.1.113 en Big Sur](https://github.com/anthropics/claude-code/issues/50383), la [2.1.257 en Monterey](https://github.com/anthropics/claude-code/issues/91309) y Node 18 en High Sierra. Que no falte ninguna función significa que el programa puede abrir, no que todo esté probado.

## Qué error sale

El instalador oficial (`curl -fsSL https://claude.ai/install.sh | bash`) y `npm install -g @anthropic-ai/claude-code` bajan un **binario nativo compilado para macOS 13**. En Monterey debería abrir. En Big Sur y anteriores no arranca. En Catalina el error es este:

```
dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
  Referenced from: .../claude (which was built for Mac OS X 13.0)
  Expected in: /usr/lib/libc++.1.dylib
```

En los demás sistemas cambia el nombre:

| Mensaje | Dónde sale | Qué hacer |
|---|---|---|
| `Symbol not found: _ubrk_clone` | Big Sur, desde la 2.1.113 | El script de arriba, o la 2.1.112 |
| `Symbol not found: _DNSServiceGetAddrInfoEx` | Monterey, con la 2.1.255 o la 2.1.257 | Instala la versión actual |
| `cannot load 'claude…'` | Mojave, con cualquier versión nativa | La 2.1.112 con Node 20 |

Y si usas la última versión que aún es JavaScript puro (2.1.112) con un modelo nuevo, el servidor responde `claude_code_version_too_old` (pide la 2.1.280 o superior).

## No hagas esto

- **No ejecutes `claude update`** ni el `install.sh` oficial en Big Sur, Catalina o anteriores: instalan un binario sin reenlazar que no arranca.
- **No desactives SIP** ni te saltes controles de seguridad: no hace falta.
- **No instales binarios de Claude Code de fuentes no oficiales.** El script descarga el de npm de Anthropic y hace los cambios en tu Mac.

## Preguntas frecuentes

**¿Qué versión de macOS necesita Claude Code?**
Oficialmente macOS 13.0 o superior. En Catalina (10.15) funciona con el método de esta web, probado. En Monterey el oficial puede abrir sin cambios, y en Big Sur necesita las librerías puente; en esos dos no lo hemos probado.

**¿Cuál es la última versión de Claude Code para macOS Big Sur?**
La 2.1.112 es la última oficial que abre sin cambios. Desde la 2.1.113 sale `Symbol not found: _ubrk_clone`. Para usar la actual, enlázala con el script de esta página.

**¿Funciona el Claude Code oficial en macOS Monterey?**
Anthropic no le da soporte, pero a la 2.1.358 no le falta ninguna función de Monterey y hay usuarios que lo tienen funcionando. La 2.1.257 es la excepción: se cierra con `_DNSServiceGetAddrInfoEx`.

**¿Se puede usar Claude Code en macOS Mojave?**
La 2.1.112 con Node 20, y solo con modelos anteriores como Opus 4.6. Lo hemos comprobado leyendo los archivos, no en un Mac con Mojave.

**¿Funciona Claude Code con Opus 5.5 en un Mac antiguo?**
Sí en Catalina, con el binario nativo actual (2.1.355) enlazado a dylibs puente. La 2.1.112 sola solo sirve para modelos anteriores, porque el servidor pide la 2.1.280 o superior para los nuevos.

**¿Y Claude Opus 5.6 y Sonnet 5.6?**
Llegan con Claude Code 2.1.354 (21 de diciembre de 2026). En Catalina lo instala el mismo script de la [guía de Catalina](../../macos-catalina/claude-code/), y los dos están probados allí con la 2.1.355.

**¿Y la extensión de VS Code?**
Ver [VS Code en un Mac antiguo](../vscode/): la extensión 2.x trae el mismo binario para macOS 13.

**¿Y la app Claude Desktop?**
Ver [Claude Desktop en un Mac antiguo](../claude-desktop/).

[← Todas las apps por versión de macOS](../)
