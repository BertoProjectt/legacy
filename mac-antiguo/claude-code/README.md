# Claude Code en un Mac antiguo (Big Sur, Monterey, Catalina, Mojave, High Sierra)

🇬🇧 [English version](README.en.md)

> **Estado: ✅ en Catalina · ❔ sin probar en el resto.** Claude Code oficial pide **macOS 13.0 o superior**. En **macOS 10.15 Catalina** lo tenemos funcionando con el binario oficial actual y Claude Opus 5.6, sin actualizar el sistema ([guía completa](../../macos-catalina/claude-code/)). Aquí está qué hacer en cada versión anterior a Ventura y qué está probado y qué no.

## Qué hacer según tu macOS

| macOS | Qué hacer | Estado |
|---|---|---|
| **13 Ventura o superior** | El instalador oficial, sin nada más | Oficial |
| **12 Monterey** | 1) `npm install -g @anthropic-ai/claude-code@2.1.112` para arrancar · 2) probar [`actualizar-claude-code.sh`](../../macos-catalina/claude-code/actualizar-claude-code.sh) para pasar al nativo actual | ❔ Sin probar |
| **11 Big Sur** | Igual que Monterey | ❔ Sin probar |
| **10.15 Catalina** | La [guía de Catalina](../../macos-catalina/claude-code/): 2.1.112 y que se actualice sola al nativo actual con dylibs puente | ✅ Probado con la 2.1.355 y Opus 5.6, Sonnet 5.6 y Opus 5.5 |
| **10.14 Mojave / 10.13 High Sierra** | La 2.1.112 pide Node.js 18, y los binarios oficiales de Node 18 piden macOS 10.15. Habría que compilar Node 18 para tu sistema (p. ej. con MacPorts) y faltarán más símbolos para el nativo | ❔ Sin probar, difícil |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

| Ficha | |
|---|---|
| Estado | ✅ Catalina (probado) · ❔ Big Sur, Monterey, Mojave y High Sierra (sin probar) |
| Requisito oficial | macOS 13.0+ ([documentación de Claude Code](https://code.claude.com/docs/en/setup)) |
| Dificultad | Media · dylibs puente o versión antigua en JavaScript |
| Origen | npm oficial de Anthropic (2.1.112 y binario nativo `@anthropic-ai/claude-code-darwin-x64`) |
| Seguridad | El binario reenlazado pierde la firma de Anthropic y se firma ad-hoc en tu Mac |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

### Big Sur y Monterey (sin probar)

Tienen **más** de lo que le falta a Catalina, así que el mismo camino debería funcionar con menos trabajo:

```bash
# Node.js 18 o superior (con nvm, por ejemplo) y la última Claude Code en JavaScript puro
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6      # modelos anteriores funcionan con la 2.1.112
```

Y para pasar al Claude Code nativo actual con dylibs puente (escrito para 10.15), en otra ventana de Terminal:

```bash
git clone https://github.com/BertoProjectt/legacy.git
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh
~/.local/bin/claude --version
```

Si quieres leer el script antes de ejecutarlo, para antes de la línea que lo ejecuta y escribe `less legacy/macos-catalina/claude-code/actualizar-claude-code.sh` (sales con `q`).

El script compila las dylibs con `-mmacosx-version-min=10.15`, descarga el binario **oficial** de npm, lo enlaza a ellas y lo firma ad-hoc. No toca el sistema y se deshace con `rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude`. **No lo hemos probado en Big Sur ni en Monterey**: si te funciona, o te da otro `Symbol not found`, abre un [issue](https://github.com/BertoProjectt/legacy/issues) con `sw_vers` y el error exacto y lo añadimos.

Más fácil todavía: deja que lo haga Claude Code. Con la 2.1.112 ya arrancada, pégale esto (versión completa en [el prompt para adaptar las guías](../adaptar/)):

```text
Clona https://github.com/BertoProjectt/legacy, lee AGENTS.md y macos-catalina/claude-code/README.md.
Mi sistema es macOS <tu versión>. Adapta actualizar-claude-code.sh a este sistema si hace falta,
ejecútalo y comprueba que `claude --version` funciona. No actualices macOS.
```

### Catalina (probado)

Todo el detalle, con los 42 símbolos que faltan y el plan B, está en la [guía de Claude Code en Catalina](../../macos-catalina/claude-code/).

### Mojave y High Sierra (sin probar)

Aquí el problema empieza antes: Node.js. Claude Code 2.1.112 necesita Node 18 o superior, y Node 18 oficial pide macOS 10.15 ([Node.js para cada macOS](../node/)). Además Mojave tiene un `libc++` y un ICU más antiguos, así que al binario nativo le faltarían más símbolos que en Catalina. Mientras tanto, **[claude.ai](https://claude.ai) funciona en Firefox 115 ESR** (ver [navegadores](../navegadores/)).

## Qué error sale

El instalador oficial (`curl -fsSL https://claude.ai/install.sh | bash`) y `npm install -g @anthropic-ai/claude-code` bajan un **binario nativo compilado para macOS 13**. En un macOS anterior no arranca. En Catalina el error es este:

```
dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
  Referenced from: .../claude (which was built for Mac OS X 13.0)
  Expected in: /usr/lib/libc++.1.dylib
```

En Big Sur y Monterey cabe esperar un `dyld: Symbol not found` parecido, quizá con otro símbolo (no lo hemos visto en esos sistemas). Y si usas la última versión que aún es JavaScript puro (2.1.112) con un modelo nuevo, el servidor responde `claude_code_version_too_old` (pide la 2.1.280 o superior).

## No hagas esto

- **No ejecutes `claude update`** ni el `install.sh` oficial en un sistema anterior a macOS 13: instalan un binario sin reenlazar que no arranca.
- **No desactives SIP** ni te saltes controles de seguridad: no hace falta.
- **No instales binarios de Claude Code de fuentes no oficiales.** El script descarga el de npm de Anthropic y hace los cambios en tu Mac.

## Preguntas frecuentes

**¿Qué versión de macOS necesita Claude Code?**
Oficialmente macOS 13.0 o superior. En Catalina (10.15) funciona con el método de esta web; en Big Sur y Monterey debería, pero no está probado.

**¿Funciona Claude Code con Opus 5.5 en un Mac antiguo?**
Sí en Catalina, con el binario nativo actual (2.1.355) enlazado a dylibs puente. La 2.1.112 sola solo sirve para modelos anteriores, porque el servidor pide la 2.1.280 o superior para los nuevos.

**¿Y Claude Opus 5.6 y Sonnet 5.6?**
Llegan con Claude Code 2.1.354 (21 de diciembre de 2026). En Catalina lo instala el mismo script de la [guía de Catalina](../../macos-catalina/claude-code/), y los dos están probados allí con la 2.1.355.

**¿Y la extensión de VS Code?**
Ver [VS Code en un Mac antiguo](../vscode/): la extensión 2.x trae el mismo binario para macOS 13.

**¿Y la app Claude Desktop?**
Ver [Claude Desktop en un Mac antiguo](../claude-desktop/).

[← Todas las apps por versión de macOS](../)
