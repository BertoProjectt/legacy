# Coding on Windows 7, 8.1 and 10: last VS Code, Node.js, Python and Git

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a PC.** The last VS Code, Node.js, Python and Git for **Windows 7 and 8.1**. On Windows 10 almost everything is current.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

On **Windows 7**: VS Code 1.70.3, Node.js 13.14.0, Python 3.8.10 and Git 2.46.2. On **Windows 8.1**: VS Code 1.79.2, Node.js 16.20.2, Python 3.12 and Git 2.55.0(5). On **Windows 10** almost everything is still current.

| Facts | |
|---|---|
| Status | 📚 Reference · ❔ untested on a real PC |
| Origin | Each project's official docs and source, checked on 21 December 2026 |
| Security | These versions get no patches: use them to write code, not as a server open to the internet |

</details>

## The table

| Tool | Windows 7 SP1 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **VS Code** | **1.70.3** | **1.79.2** | ✅ Current (64-bit); 1.83 on 32-bit |
| **Node.js** | **13.14.0** (or 12.22.12, an LTS branch) | **16.20.2** | 26; 27, in testing, needs Windows 11 |
| **Python** | **3.8.10** | **3.12** | ✅ Current |
| **Git for Windows** | **2.46.2** | **2.55.0(5)** | ✅ Current |
| **Electron** | **22** | **22** | ✅ Current |
| **uv** | ❌ Needs Windows 10 | ❌ Needs Windows 10 | ✅ Current |

Windows 8 (without the 8.1) stops at VS Code 1.79.2, Git 2.46.2, Python 3.8.10 and Node.js 13.14.0.

## Official downloads

- **VS Code** keeps its old versions. Change the number in this address: `https://update.code.visualstudio.com/1.70.3/win32-x64-user/stable` (64-bit) or `https://update.code.visualstudio.com/1.70.3/win32-user/stable` (32-bit). Then set `"update.mode": "none"` in the settings.
- **Node.js**: [v13.14.0](https://nodejs.org/dist/v13.14.0/), [v12.22.12](https://nodejs.org/dist/v12.22.12/) and [v16.20.2](https://nodejs.org/dist/v16.20.2/). Get the `x64` or `x86` `.msi`.
- **Python**: [3.8.10](https://www.python.org/downloads/release/python-3810/), the last 3.8 with an installer. Later 3.8 releases were source only. For Windows 8.1, look on [python.org](https://www.python.org/downloads/windows/) for the latest 3.12 that has an installer.
- **Git**: [2.46.2](https://github.com/git-for-windows/git/releases/tag/v2.46.2.windows.1) and [2.55.0(5)](https://github.com/git-for-windows/git/releases/tag/v2.55.0.windows.5).

## VS Code extensions

VS Code offers the latest version of each extension that your editor accepts. If one fails, open its page, click the arrow next to "Uninstall" and choose **Install Another Version**. Extensions that ship their own programs can fail even when the editor accepts them. It's the same on the Mac, as we explain in [VS Code on an old Mac](../../mac-antiguo/vscode/README.en.md).

## FAQ

**What is the last VS Code version for Windows 7?**
1.70.3. From 1.71 (August 2022) it no longer starts on Windows 7. On Windows 8 and 8.1 the last one is 1.79.

**What is the last Node.js for Windows 7?**
Node 13.14.0, going by each branch's requirements. Node 14 and later need Windows 8.1, and Node 18 and later need Windows 10.

**Which Python should I install on Windows 7?**
Python 3.8.10. From Python 3.9 you need Windows 8.1.

**Which Python should I install on Windows 8.1?**
Python's documentation recommends 3.12. Python 3.14 needs Windows 10.

**Which Git works on Windows 7 and 8.1?**
Git for Windows 2.46.2 on Windows 7 and 8. On Windows 8.1, up to the 2.55 branch: 2.56 dropped that system.

## Sources

- [VS Code: questions about old Windows](https://code.visualstudio.com/docs/supporting/faq#_can-i-run-vs-code-on-older-windows-versions)
- Node.js: `BUILDING.md` for [v13.14.0](https://github.com/nodejs/node/blob/v13.14.0/BUILDING.md), [v16.20.2](https://github.com/nodejs/node/blob/v16.20.2/BUILDING.md), [v18.20.8](https://github.com/nodejs/node/blob/v18.20.8/BUILDING.md) and [main](https://github.com/nodejs/node/blob/main/BUILDING.md)
- [Python on Windows](https://docs.python.org/3/using/windows.html) · [Git for Windows notes](https://github.com/git-for-windows/build-extra/blob/main/ReleaseNotes.md)
- [Electron 23 changes](https://github.com/electron/electron/blob/main/docs/breaking-changes.md) · [uv platforms](https://github.com/astral-sh/uv/blob/main/docs/reference/policies/platforms.md)

[← Last version of every app for Windows](../README.en.md)
