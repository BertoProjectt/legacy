# uv + Python 3.12 + graphify en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona sin parches.** `uv` instala un Python moderno en Catalina, y con él **graphify** (grafo de código para que Claude Code gaste menos tokens), montado a nivel global y automático.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Fácil |
| Origen | uv oficial (Astral) y paquetes de PyPI |
| Seguridad | Bajo: nada se parchea. |
| Python del sistema | 3.8.2 (`/Library/Developer/CommandLineTools/usr/bin/python3`), pip 19.2.3, LibreSSL 2.8.3, sin TLS 1.3 |
| uv | 0.13.10 (`x86_64-apple-darwin`) en `~/.local/bin` |
| Python nuevo | 3.12 de `uv python install` (OpenSSL moderno) |
| graphify | paquete **`graphifyy`** (con dos `y`), versión 0.9.127, en `~/.local/bin/graphify` y `graphify-mcp` |
| Archivos | [`auto.sh`](auto.sh), [`sync.sh`](sync.sh), [`settings-hooks.json`](settings-hooks.json) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## 1. uv y Python 3.12

```bash
curl -LsSf https://astral.sh/uv/install.sh -o "$TMPDIR/uv-install.sh"
grep -n "x86_64-apple-darwin" "$TMPDIR/uv-install.sh" | head -3     # comprueba que hay build para Intel
sh "$TMPDIR/uv-install.sh"
~/.local/bin/uv --version

export PATH="$HOME/.local/bin:$PATH"
uv python install 3.12
P=$(uv python find 3.12)
"$P" -c "import sys,ssl,sqlite3; print(sys.version); print(ssl.OPENSSL_VERSION)"
```

Funciona sin dylibs puente. Úsalas solo si un binario falla con `dyld: Symbol not found` (ver [`../claude-code`](../claude-code/)).

## 2. graphify

```bash
export PATH="$HOME/.local/bin:$PATH"
uv tool install --python 3.12 graphifyy
graphify --version
graphify --help
```

Instalar la skill para Claude Code a nivel global (guarda antes tu `CLAUDE.md` y `settings.json`, porque los modifica):

```bash
cp ~/.claude/CLAUDE.md "$TMPDIR/CLAUDE.md.bak"
cp ~/.claude/settings.json "$TMPDIR/settings.json.bak"
cd "$TMPDIR" && graphify install --platform claude
ls ~/.claude/skills/graphify
```

Probar en un proyecto:

```bash
cd ~/mi-proyecto
graphify update .
ls -a graphify-out        # graph.json, GRAPH_REPORT.md…
graphify query "formulario de solicitud"
graphify global add graphify-out/graph.json
graphify benchmark
```

> ⚠️ **No** uses `graphify claude install` en cada proyecto: duplica hooks y reglas. Y `graphify claude uninstall` borra también la skill global; si lo ejecutas, reinstálala con `graphify install --platform claude` y restaura tu `CLAUDE.md`.

## 3. Automático en todos los proyectos

Se quería que ahorrase tokens "sin hacer nada". Se montó así:

1. **[`auto.sh`](auto.sh)** en `~/.graphify/auto.sh` (`chmod +x`):
   - `auto.sh start` (al empezar una sesión): crea el grafo si la carpeta es un proyecto (tiene `package.json`, `pyproject.toml`, `.git`…) con como mucho 5000 archivos de código, o lo actualiza si ya existe. Nunca en `$HOME`, Escritorio, Documentos, Descargas ni `Library`.
   - `auto.sh edit` (tras cada edición): actualiza el grafo si el proyecto ya tiene uno.
   - Solo análisis local (AST): no gasta tokens. Usa un candado `graphify-out/.auto.lock` (se quita solo a los 10 minutos).
2. **[`sync.sh`](sync.sh)** en `~/claude-memoria/sync.sh`: copia todas las memorias de Claude (`~/.claude/projects/*/memory`) y `~/.claude/CLAUDE.md` a `~/claude-memoria/memorias` y regenera su grafo, para consultarlas con `graphify query "<tema>" --graph ~/claude-memoria/graphify-out/graph.json`.
3. **Hooks** en `~/.claude/settings.json`: fusiona [`settings-hooks.json`](settings-hooks.json) con tu configuración (haz copia antes: `cp ~/.claude/settings.json ~/.claude/settings.json.bak-graphify`).
4. **Reglas** en `~/.claude/CLAUDE.md`:

```markdown
## graphify (ahorro de tokens, automático)
- Los hooks globales crean y actualizan solos `graphify-out/graph.json` en cada proyecto (no hace falta `graphify update`).
- Si existe `graphify-out/graph.json`: antes de grep, buscar o leer código, usa `graphify query "<pregunta>"`, `graphify explain "<X>"` o `graphify path "<A>" "<B>"`, y lee solo las líneas que señale. Para secciones de .md: `graphify section "<título>"`. Incluye esta regla en los prompts de subagentes que exploren código. `GRAPH_REPORT.md` solo para revisión de arquitectura.
- `/graphify` → usa la skill `~/.claude/skills/graphify/SKILL.md`.
- Memorias y decisiones pasadas: `graphify query "<tema>" --graph ~/claude-memoria/graphify-out/graph.json`.
```

Comprobar el hook a mano:

```bash
cd ~/mi-proyecto
echo '{"session_id":"x","cwd":"'"$PWD"'","hook_event_name":"PreToolUse","tool_name":"Grep","tool_input":{"pattern":"foo"}}' | graphify hook-guard search
```

## Nota sobre el PATH

`~/.local/bin` no está en el `$PATH` de bash por defecto en Catalina. Los hooks usan rutas absolutas (`$HOME/.local/bin/graphify`), así que funcionan igual. Para usarlo a mano: `export PATH="$HOME/.local/bin:$PATH"` en `~/.profile`.

## Actualizar graphify

```bash
~/.local/bin/uv tool upgrade graphifyy
~/.local/bin/graphify install --platform claude   # refresca la skill /graphify a la misma versión
```

Comprobado el 2026-12-05: de 0.9.124 a 0.9.127 sin tocar los hooks.

¿Otro macOS? Mira [Python y Homebrew en cada macOS antiguo](../../mac-antiguo/python-homebrew/).

## Preguntas frecuentes

**¿Cómo tengo Python 3.12 en macOS Catalina?**
Instala uv con el script oficial de Astral y ejecuta uv python install 3.12. Funcionó en nuestro MacBook Pro de 2013 con 10.15.7 sin parches.

**¿Por qué no usar el Python que trae Catalina?**
Es Python 3.8.2 con LibreSSL 2.8.3, sin TLS 1.3, así que algunas descargas fallan con "tlsv1 alert protocol version". El Python 3.12 de uv trae su propio OpenSSL moderno.

**¿Dónde se instala uv en Catalina?**
En ~/.local/bin. Esa carpeta no está en el PATH de bash en Catalina: añade export PATH="$HOME/.local/bin:$PATH" a tu perfil.
