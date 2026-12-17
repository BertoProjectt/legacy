# EducaandOS (educational Linux) · modern apps on school computers

🇪🇸 [Versión en español](README.md)

> **In progress.** This section will cover everything installed on a school's EducaandOS machine (Claude Code and other apps), in the same format as [macOS Catalina](../macos-catalina/README.en.md). Done it yourself? Contributions welcome — see [CONTRIBUTING.md](https://github.com/BertoProjectt/legacy/blob/main/CONTRIBUTING.md).

## System

| | |
|---|---|
| Distribution | EducaandOS (to fill in: version, Ubuntu/Guadalinex base, desktop) |
| Hardware | (to fill in) |
| Restrictions | (to fill in: user without `sudo`, school proxy, network filters…) |

Commands to collect this data:

```bash
cat /etc/os-release
uname -a
lsb_release -a 2>/dev/null
ldd --version | head -1          # glibc version: decides which modern binaries can run
node -v; python3 --version
env | grep -i proxy
```

## Apps

| App | Status | Version | Guide |
|---|---|---|---|
| Claude Code | (to fill in) | | `claude-code/` |
