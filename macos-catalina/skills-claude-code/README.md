# Instalar un paquete de skills en Claude Code (macOS Catalina)

[English version](README.en.md)

> **Estado: ✅ funciona.** 53 skills de diseño web instaladas de forma global en `~/.claude/skills/`, a partir de un paquete preparado en Windows.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Fácil |
| Origen | Paquete de skills de terceros (texto, sin binarios) |
| Seguridad | Lee cada SKILL.md antes de usarlo: las skills le dan instrucciones a Claude. |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## El problema

El paquete (`Paquete-skills-diseno-web`) venía de Windows: en vez de carpetas traía **archivos planos con barras invertidas en el nombre**, por ejemplo un archivo llamado literalmente `skills\agent-browser\SKILL.md`, además de `INSTALAR.cmd` (script de Windows), `TODAS-LAS-SKILLS-diseno-web.md` y `skill.md`. En macOS eso no se ve como carpetas, así que Claude Code no encontraba las skills.

## La solución

Convertir cada nombre `skills\<skill>\<ruta>` en el árbol real `~/.claude/skills/<skill>/<ruta>`:

Ver qué skills trae el paquete:

```bash
cd ~/Downloads/Paquete-skills-diseno-web
ls | wc -l
ls | grep '^skills' | awk -F'\\' '{print $2}' | sort -u
```

Instalar (los comandos exactos que se usaron):

```bash
mkdir -p ~/.claude/skills && cd ~/Downloads/Paquete-skills-diseno-web && for f in skills\\*; do
  newpath="${f//\\//}"
  target="$HOME/.claude/${newpath}"
  mkdir -p "$(dirname "$target")"
  cp "$f" "$target"
done && echo "Done" && ls ~/.claude/skills | wc -l
```

Los nombres que acaban en `\` son marcadores de carpeta, no archivos (`ls | grep '\\$'`). Comparar recuentos:

```bash
src_count=$(ls ~/Downloads/Paquete-skills-diseno-web | grep '^skills\\' | grep -v '\\$' | wc -l)
dst_count=$(find ~/.claude/skills -type f | wc -l)
echo "source files: $src_count"; echo "installed files: $dst_count"
```

Comprobar que cada skill tiene `SKILL.md` con frontmatter YAML, `name` y `description`:

```bash
cd ~/.claude/skills && count=0; missing=""; for d in */; do
  d="${d%/}"
  if [ -f "$d/SKILL.md" ]; then count=$((count+1)); else missing="$missing $d"; fi
done; echo "SKILL.md present in: $count skills"; echo "Missing: $missing"

cd ~/.claude/skills && bad=""; for d in */; do
  d="${d%/}"
  head -1 "$d/SKILL.md" | grep -q '^---$' || bad="$bad $d"
done; echo "Skills sin frontmatter YAML:$bad"

cd ~/.claude/skills && bad=""; for d in */; do
  d="${d%/}"
  grep -q '^name:' "$d/SKILL.md" && grep -q '^description:' "$d/SKILL.md" || bad="$bad $d"
done; echo "Skills con name+description:$([ -z "$bad" ] && echo " TODAS OK" || echo " faltan:$bad")"
```

Si alguna parece no tener frontmatter, mira si es CRLF: `file SKILL.md; head -c 10 SKILL.md | od -c`.

Resultado: **53 skills, 838 archivos** (SKILL.md + `references/`, `assets/`, `examples/`, `scripts/`, `data/`…). Algunos `SKILL.md` tienen finales de línea CRLF (Windows); Claude Code los lee bien.

Reinicia Claude Code y escribe `/` para verlas (`/impeccable`, `/dogfood`, `/gsap-core`…).

## Cargarlas solas al pedir una web

Bloque añadido a `~/.claude/CLAUDE.md`:

```markdown
## Webs
Cuando te pida una web, landing o rediseño, carga antes (Skill tool) las skills de diseño:
design-taste-frontend, frontend-design, high-end-visual-design, impeccable, ui-ux-pro-max,
frontend-ui-engineering, theme-factory, motionsites-web-builder, gsap-core, gsap-scrolltrigger,
lenis, copywriting. Al terminar, revisa con web-design-guidelines y dogfood.
```

## Problemas

| Síntoma | Causa | Solución |
|---|---|---|
| `Permission to use Bash has been denied because Claude Code is running in don't ask mode` | Modo de permisos «no preguntar» | Cambiar el modo (Shift+Tab o `/config` → `defaultPermissionMode`) |
| La sesión pide confirmación en cada comando | Modo por defecto | Autorizar la carpeta `~/.claude/skills/` o usar `acceptEdits` |

¿Otro macOS? Mira [Claude Code en cada macOS antiguo](../../mac-antiguo/claude-code/).

## Preguntas frecuentes

**¿Por qué Claude Code no encuentra las skills copiadas desde Windows?**
Porque llegan como archivos sueltos con barras invertidas en el nombre, como un archivo que se llama literalmente skills\agent-browser\SKILL.md. El bucle de la guía convierte esos nombres en carpetas de verdad dentro de ~/.claude/skills.

**¿Dónde van las skills de Claude Code en un Mac?**
En ~/.claude/skills, una carpeta por skill, cada una con un SKILL.md que lleva name y description en la cabecera. Reinicia Claude Code y escribe / para verlas.

**¿Son seguras las skills de un paquete?**
Son texto, no programas, pero le dan instrucciones a Claude. Lee cada SKILL.md antes de usarla.
