# EducandOS (Linux educativo) · apps modernas en equipos de instituto

🇬🇧 [English version](README.en.md)

> **En preparación.** Aquí irá todo lo instalado en el EducandOS de un instituto: Claude Code y demás apps, con el mismo formato que [macOS Catalina](../macos-catalina). Si tú también lo has hecho, ¡se aceptan contribuciones! (ver [CONTRIBUTING.md](../CONTRIBUTING.md)).

## Sistema

| | |
|---|---|
| Distribución | EducandOS (por completar: versión, base Ubuntu/Guadalinex, escritorio) |
| Hardware | (por completar) |
| Restricciones | (por completar: usuario sin `sudo`, proxy del centro, filtros de red…) |

Comandos para sacar estos datos:

```bash
cat /etc/os-release
uname -a
lsb_release -a 2>/dev/null
ldd --version | head -1          # versión de glibc: decide qué binarios modernos arrancan
node -v; python3 --version
env | grep -i proxy
```

## Apps

| App | Estado | Versión | Guía |
|---|---|---|---|
| Claude Code | (por completar) | | `claude-code/` |

## Plantilla para cada app

Crea `educandos/<app>/README.md` siguiendo [la plantilla](../CONTRIBUTING.md#plantilla).
