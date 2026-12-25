# Installing a Claude Code skills pack (built on Windows) on macOS Catalina

[Versión en español](README.md)

> **Status: ✅ works.** 53 web-design skills installed globally in `~/.claude/skills/`.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Easy |
| Source | Third-party skills pack (text, no binaries) |
| Security | Read each SKILL.md before using it: skills give Claude instructions. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

The pack came from Windows as **flat files with backslashes in their names** (a file literally named `skills\agent-browser\SKILL.md`), plus `INSTALAR.cmd`, so Claude Code couldn't find them. Convert names into a real tree:

```bash
mkdir -p ~/.claude/skills && cd ~/Downloads/Paquete-skills-diseno-web && for f in skills\\*; do
  newpath="${f//\\//}"
  target="$HOME/.claude/${newpath}"
  mkdir -p "$(dirname "$target")"
  cp "$f" "$target"
done && echo "Done" && ls ~/.claude/skills | wc -l
```

Names ending in `\` are folder markers. Verify every skill has `SKILL.md` with YAML frontmatter, `name` and `description`:

```bash
cd ~/.claude/skills && bad=""; for d in */; do
  d="${d%/}"
  grep -q '^name:' "$d/SKILL.md" && grep -q '^description:' "$d/SKILL.md" || bad="$bad $d"
done; echo "missing:$bad"
```

Result: 53 skills, 838 files (some with CRLF line endings — fine). Restart Claude Code and type `/`. To auto-load them for web work, add a `## Webs` block to `~/.claude/CLAUDE.md` listing the skills (see the Spanish guide).

On another macOS? See [Claude Code on every old macOS](../../mac-antiguo/claude-code/README.en.md).

## FAQ

**Why doesn't Claude Code find skills copied from Windows?**
Because they arrive as flat files with backslashes in their names, such as a file literally called skills\agent-browser\SKILL.md. The guide's loop turns those names into real folders inside ~/.claude/skills.

**Where do Claude Code skills go on a Mac?**
In ~/.claude/skills, one folder per skill, each with a SKILL.md that has name and description in its header. Restart Claude Code and type / to see them.

**Are skills from a pack safe?**
They're text, not programs, but they give Claude instructions. Read each SKILL.md before using it.
