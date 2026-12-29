# Coding on Windows 7, 8.1 and 10: last VS Code, Node.js, Python and Git

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a PC.** The last VS Code, Node.js, Python and Git for **Windows 7 and 8.1**. On Windows 10 almost everything is current.

## Last VS Code, Node.js, Python and Git for each Windows

| Tool | Windows 7 SP1 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **VS Code** | **1.70.3** · you can download 1.70.2: [64-bit](https://update.code.visualstudio.com/1.70.2/win32-x64-user/stable) · [32-bit](https://update.code.visualstudio.com/1.70.2/win32-user/stable) | **1.79.2** · [64-bit](https://update.code.visualstudio.com/1.79.2/win32-x64-user/stable) · [32-bit](https://update.code.visualstudio.com/1.79.2/win32-user/stable) | ✅ Current (64-bit); [1.83.1 on 32-bit](https://update.code.visualstudio.com/1.83.1/win32-user/stable) |
| **Node.js** | **13.14.0** · [64-bit](https://nodejs.org/dist/v13.14.0/node-v13.14.0-x64.msi) · [32-bit](https://nodejs.org/dist/v13.14.0/node-v13.14.0-x86.msi) | **16.20.2** · [64-bit](https://nodejs.org/dist/v16.20.2/node-v16.20.2-x64.msi) · [32-bit](https://nodejs.org/dist/v16.20.2/node-v16.20.2-x86.msi) | 26; 27, in testing, needs Windows 11 |
| **Python** | **3.8.10** · [64-bit](https://www.python.org/ftp/python/3.8.10/python-3.8.10-amd64.exe) · [32-bit](https://www.python.org/ftp/python/3.8.10/python-3.8.10.exe) | **3.12.10** · [64-bit](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe) · [32-bit](https://www.python.org/ftp/python/3.12.10/python-3.12.10.exe) | ✅ Current |
| **Git for Windows** | **2.46.2** · [64-bit](https://github.com/git-for-windows/git/releases/download/v2.46.2.windows.1/Git-2.46.2-64-bit.exe) · [32-bit](https://github.com/git-for-windows/git/releases/download/v2.46.2.windows.1/Git-2.46.2-32-bit.exe) | **2.55.0(5)** · [64-bit](https://github.com/git-for-windows/git/releases/download/v2.55.0.windows.5/Git-2.55.0.5-64-bit.exe) | ✅ Current |
| **Electron** | **22** | **22** | ✅ Current |
| **uv** | ❌ Needs Windows 10 | ❌ Needs Windows 10 | ✅ Current |

Windows 8 (without the 8.1) stops at VS Code 1.79.2, Git 2.46.2, Python 3.8.10 and Node.js 13.14.0.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

On **Windows 7**: VS Code 1.70.3, Node.js 13.14.0, Python 3.8.10 and Git 2.46.2. On **Windows 8.1**: VS Code 1.79.2, Node.js 16.20.2, Python 3.12.10 and Git 2.55.0(5). On **Windows 10** almost everything is still current.

| Facts | |
|---|---|
| Status | 📚 Reference · ❔ untested on a real PC |
| Origin | Each project's official docs and source, checked on 21 and 29 December 2026 |
| Security | These versions get no patches: use them to write code, not as a server open to the internet |

</details>

## Official downloads

The links in the table go to each project's own servers. To check a file, open the **Command Prompt** and compare the result with this list (change the name to yours):

```bat
certutil -hashfile "%USERPROFILE%\Downloads\VSCodeUserSetup-x64-1.70.2.exe" SHA256
```

| File | Official SHA-256 |
|---|---|
| VSCodeUserSetup-x64-1.70.2.exe | `b38443bf18424d77fc3ed2fa062eec3f219fbef652d89be6b157c6cb1ce0580b` |
| VSCodeUserSetup-ia32-1.70.2.exe | `ff8c5f38fa3f29bb97370a9d397b89ffe0c4b78ccb8720d8cf427a13f44edeca` |
| VSCodeUserSetup-x64-1.79.2.exe | `2074a5bbcd470c68f09fc6e08cf9f66ffca07cce8d02d2365b45c12f5dbe702a` |
| VSCodeUserSetup-ia32-1.79.2.exe | `3dc85b977c0f159ae77bf1095caec66662b4e7e9f597a6f8e2df0d3929ddbef6` |
| node-v13.14.0-x64.msi | `4413ade3aa25c2efec47e6b2819455a7bcda86c0b9a8d245748280549c05b103` |
| node-v13.14.0-x86.msi | `3ee8964e399e98ec4f6a430922c1713041251e4f7c8a24285d9cc2d36bab0b15` |
| node-v16.20.2-x64.msi | `8f78f8cea29743f9bfd4544b9c01106929e62e5211f019dd1f0a4b02916683d2` |
| node-v16.20.2-x86.msi | `5cdabf8c2d117da96f5238930df6e06d18d30f2b21c1dd91f84fb1098422b74a` |
| Git-2.55.0.5-64-bit.exe | `d065a4e23c3d9a6b5073d609b5be0830227ec3ca053c083ba385061ddfaf94c6` |

- **VS Code 1.70.3 can't be downloaded.** Microsoft released it for Windows 7 only, but its server answers "Not Found" (29 December 2026). The one it does hand out is 1.70.2. After installing, set `"update.mode": "none"` in the settings.
- **Node.js on Windows 7:** if you prefer an LTS branch, the last one is [12.22.12](https://nodejs.org/dist/v12.22.12/).
- **Python:** 3.8.10 and 3.12.10 are the last of their branches with an installer. Later ones were source only.
- **Git 2.55.0(5)** only has a 64-bit installer.

## VS Code extensions

VS Code offers the latest version of each extension that your editor accepts. If one fails, open its page, click the arrow next to "Uninstall" and choose **Install Another Version**. Extensions that ship their own programs can fail even when the editor accepts them. It's the same on the Mac, as we explain in [VS Code on an old Mac](../../mac-antiguo/vscode/README.en.md).

## FAQ

**What is the last VS Code version for Windows 7?**
1.70.3, though Microsoft now only lets you download 1.70.2. From 1.71 (August 2022) it no longer starts on Windows 7. On Windows 8 and 8.1 the last one is 1.79.

**What is the last Node.js for Windows 7?**
Node 13.14.0, going by each branch's requirements. Node 14 and later need Windows 8.1, and Node 18 and later need Windows 10.

**Which Python should I install on Windows 7?**
Python 3.8.10. From Python 3.9 you need Windows 8.1.

**Which Python should I install on Windows 8.1?**
Python's documentation recommends 3.12; the last one with an installer is 3.12.10. Python 3.14 needs Windows 10.

**Which Git works on Windows 7 and 8.1?**
Git for Windows 2.46.2 on Windows 7 and 8. On Windows 8.1, up to the 2.55 branch: 2.56 dropped that system.

## Sources

- [VS Code: questions about old Windows](https://code.visualstudio.com/docs/supporting/faq#_can-i-run-vs-code-on-older-windows-versions)
- Node.js: `BUILDING.md` for [v13.14.0](https://github.com/nodejs/node/blob/v13.14.0/BUILDING.md), [v16.20.2](https://github.com/nodejs/node/blob/v16.20.2/BUILDING.md), [v18.20.8](https://github.com/nodejs/node/blob/v18.20.8/BUILDING.md) and [main](https://github.com/nodejs/node/blob/main/BUILDING.md)
- [Python on Windows](https://docs.python.org/3/using/windows.html) · [Git for Windows notes](https://github.com/git-for-windows/build-extra/blob/main/ReleaseNotes.md)
- [Electron 23 changes](https://github.com/electron/electron/blob/main/docs/breaking-changes.md) · [uv platforms](https://github.com/astral-sh/uv/blob/main/docs/reference/policies/platforms.md)

[← Last version of every app for Windows](../README.en.md)
