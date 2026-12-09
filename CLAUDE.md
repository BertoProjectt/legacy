# CLAUDE.md

Lee y sigue [AGENTS.md](AGENTS.md): explica la estructura del repo, las reglas para instalar apps en sistemas antiguos y cómo documentarlas.

Resumen para Claude Code:

- **Nunca** propongas actualizar el sistema operativo; parchea la app, busca una versión antigua compatible o rellena las APIs que faltan.
- **Nunca** te saltes controles de seguridad (SIP, Secure Enclave, firmas).
- Antes de instalar algo, lee `<sistema>/<app>/README.md` si existe.
- Al documentar una app nueva: carpeta propia, `README.md` (español) + `README.en.md` (inglés), scripts exactos, sin datos personales, y añade la app a las tablas de `<sistema>/README*.md` y de `README.md` / `README.es.md`.
- Si cambias una regla de AGENTS.md (universal), cambia lo mismo en AGENTS.override.md (versión para Codex).
- Responde en el idioma del usuario.
