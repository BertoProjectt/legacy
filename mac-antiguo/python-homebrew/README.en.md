# Python and Homebrew on an old Mac: what works on each macOS

[Versión en español](README.md)

> **Status: ✅ works.** **Homebrew no longer supports Catalina.** We use `uv` for Python and **MacPorts** for the rest instead.

## Homebrew and Python on each macOS

| macOS | Homebrew | Modern Python | Packages (ffmpeg, Node…) |
|---|---|---|---|
| 10.11 El Capitan / 10.12 Sierra | ❌ Unsupported | `uv` needs 10.12 (its binary's `minos`); on 10.11, the python.org 3.12 installer (10.9+). Untested | MacPorts has installers for both ([ffmpeg](../ffmpeg/README.en.md)). Untested |
| 10.13 High Sierra / 10.14 Mojave | ❌ Unsupported | `uv` (untested on these systems) | MacPorts ([ffmpeg](../ffmpeg/README.en.md); untested) |
| **10.15 Catalina** | ❌ Unsupported | ✅ `uv` + Python 3.12 ([guide](../../macos-catalina/uv-python-graphify/README.en.md)) | ✅ MacPorts ([ffmpeg](../../macos-catalina/ffmpeg/README.en.md)) |
| 11 Big Sur / 12 Monterey (Intel) | ⚠️ Tier 3: may work, almost no prebuilt packages | `uv`, or the python.org installer | MacPorts, or Homebrew building from source |
| macOS 13 or later (Intel) | ⚠️ Tier 3, and Homebrew will drop Intel from September 2027 | Anything | Anything |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

"Tier 3" is what Homebrew calls the systems it doesn't test: in its own words it *"may work, but with a poor and unstable experience"*, and it hardly publishes prebuilt packages (bottles) for them, so many build on your Mac (slow, and sometimes fails). Catalina and older don't even get that: issues from them aren't accepted.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

On **macOS 10.15 Catalina** we installed **Python 3.12** with `uv` and packages with **MacPorts** (ffmpeg, Node 20, Python 3.14), without upgrading the system. **Homebrew no longer supports Catalina** or older systems, and on Intel Macs with Big Sur or later it only works "sort of" (tier 3 support). Here is what to use on each version.

| Fact sheet | |
|---|---|
| Status | ✅ Catalina tested (uv + Python 3.12, MacPorts) · 📚 the rest, official sources |
| Source | Official uv (Astral), official MacPorts, Homebrew and python.org documentation |
| Security | Nothing is patched: these are the official tools |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

## Modern Python: uv (recommended)

The `python3` that comes with Catalina is **3.8.2** from the Command Line Tools, with LibreSSL 2.8.3 and **no TLS 1.3**: many current sites and libraries no longer work with it. `uv` installs a modern Python in your user folder, without touching the system one and without `sudo`. Tested on Catalina:

```bash
curl -LsSf https://astral.sh/uv/install.sh -o "$TMPDIR/uv-install.sh"
sh "$TMPDIR/uv-install.sh"

export PATH="$HOME/.local/bin:$PATH"
uv python install 3.12
P=$(uv python find 3.12)
"$P" -c "import sys,ssl; print(sys.version); print(ssl.OPENSSL_VERSION)"
```

To read the script before running it, stop before the line that runs it and type `less "$TMPDIR/uv-install.sh"` (press `q` to quit).

It should print Python 3.12 and a modern OpenSSL (with TLS 1.3). **Need a specific version?** Change the number: `uv python install 3.11` installed Python 3.11.18 on Catalina in 4 seconds (tested), and `uv venv --python 3.11` creates a project with it. For command-line tools: `uv tool install <package>`; for a project: `uv venv` and `uv pip install <package>`. Full example, with graphify for Claude Code, in the [Catalina guide](../../macos-catalina/uv-python-graphify/README.en.md).

**The python.org installer** is another official option: per the [Python docs](https://docs.python.org/3/using/mac.html), current installers run on Intel and Apple Silicon and usually need **macOS 10.15 Catalina or later**. We haven't tested it; we use `uv`.

## Packages without Homebrew: MacPorts

**MacPorts** is the Homebrew alternative that still supports old macOS versions, with an installer for each one. Tested on Catalina (MacPorts 2.12.7):

1. Install the Command Line Tools if you don't have them: `xcode-select --install` ([which version for your macOS](../xcode/README.en.md)).
2. Download the installer for **your** macOS version from [macports.org/install.php](https://www.macports.org/install.php) and open it.
3. Open a new Terminal (the installer adds `/opt/local/bin` to `PATH` in `~/.profile`) and use `port` the way you'd use `brew`:

```bash
sudo port selfupdate
sudo port install ffmpeg          # tested: ffmpeg 9.0.2
sudo port install nodejs20 npm10  # tested: Node 20.19.5
sudo port install python314       # tested: /opt/local/bin/python3.14
port installed                    # what you have installed
sudo port upgrade outdated        # update everything
```

| Homebrew | MacPorts |
|---|---|
| `brew install x` | `sudo port install x` |
| `brew upgrade` | `sudo port selfupdate && sudo port upgrade outdated` |
| `brew uninstall x` | `sudo port uninstall x` |
| `brew search x` | `port search x` |
| `brew list` | `port installed` |

Everything goes into `/opt/local`, apart from the system. A package with many dependencies can take a lot of space (ffmpeg: about 435 dependencies, 1.1 GB).

## Why `brew install` fails on Catalina

- If you never installed Homebrew: `brew: command not found`.
- If you install it anyway, Homebrew marks Catalina as **unsupported**: there are no prebuilt packages for 10.15, many formulae need a newer Xcode or macOS to build, and issues from those systems aren't accepted.
- The modern "static" Mac binaries going around (ffmpeg, for example) usually need macOS 12 and fail with `dyld: Symbol not found`.

So on Catalina and older: **MacPorts for packages and `uv` for Python**.

**On an old Windows PC?** See the [last Python for Windows 7 and 8.1](../../windows-antiguo/programar/README.en.md).

## FAQ

**Does Homebrew work on macOS Catalina?**
Not officially. Homebrew doesn't support macOS 10.15 Catalina or older on Intel Macs, and on Big Sur or later with Intel it only gives tier 3 support. On Catalina use MacPorts for packages and uv for Python, both tested.

**How do I install a modern Python 3 on an old Mac?**
With uv: install uv with its official script and run uv python install 3.12. We tested it on macOS 10.15 Catalina: it installs Python 3.12 with a modern OpenSSL in your user folder, without sudo and without touching the system Python.

**How do I install a specific Python version (3.11, 3.12…) without Homebrew?**
With uv: uv python install 3.11 (or whichever version you need), then uv python find 3.11 to get its path. We tested it on macOS 10.15 Catalina with uv 0.13.10: it installed Python 3.11.18 with OpenSSL 3.5.9 in 4 seconds, without sudo. Remove it with uv python uninstall 3.11.

**Which Python version comes with macOS Catalina?**
Python 3.8.2, with the Xcode Command Line Tools, with LibreSSL 2.8.3 and no TLS 1.3. For current work, install Python 3.12 with uv.

**What is the Homebrew alternative for an old Mac?**
MacPorts. It publishes an installer for each macOS version, and on Catalina we used it to install ffmpeg 9.0.2, Node 20 and Python 3.14. It works like Homebrew: sudo port install and the package name.

**Does the python.org installer work on Catalina?**
Per the Python docs, current installers usually need macOS 10.15 or later, so they should work on Catalina. We haven't tested it: we use uv.

**Which Command Line Tools do I need for MacPorts or uv on an old Mac?**
Those of the last Xcode for your system: 12.4 on Catalina (the ones we use), 11.3.1 on Mojave, 10.1 on High Sierra. See [Xcode for each macOS](../xcode/README.en.md).

## Sources

- [Homebrew: Support Tiers](https://docs.brew.sh/Support-Tiers): Intel on Big Sur to Tahoe is tier 3, Catalina and older unsupported, Intel removed from September 2027
- [Python: Using Python on macOS](https://docs.python.org/3/using/mac.html): minimum version of the python.org installers
- [MacPorts: installing](https://www.macports.org/install.php)
- [uv (Astral)](https://docs.astral.sh/uv/)
- Tested here: [uv + Python 3.12 on Catalina](../../macos-catalina/uv-python-graphify/README.en.md) and [ffmpeg with MacPorts on Catalina](../../macos-catalina/ffmpeg/README.en.md)

[← Modern apps on an old Mac](../README.en.md)
