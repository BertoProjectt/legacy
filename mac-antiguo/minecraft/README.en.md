# Minecraft Java on an old Mac: which version to pick on each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Whether you can play **Minecraft Java** on your macOS, and which version to pick if the current one won't start.

## Minecraft Java on each macOS

| macOS | Launcher | Current game (26.4.1) |
|---|---|---|
| macOS 10.14 Mojave or earlier | ❌ No longer gets updates | ❌ Below the minimum |
| **macOS 10.15 Catalina** | ✅ Its minimum | ❔ Below the minimum: may start, no guarantee |
| macOS 11 Big Sur | ✅ | ❔ Below the minimum: may start, no guarantee |
| macOS 12 Monterey | ✅ | ✅ The minimum, if the graphics card supports Vulkan 1.3 |
| macOS 14 or later | ✅ | ✅ Recommended |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** the launcher installs from Catalina on. The current game asks for macOS 12, but Mojang says that on computers below the minimum it "should still launch", with no promise about performance. If it doesn't start or it stutters, pick a version before 26.1 in the same launcher.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Whether you can play **Minecraft: Java Edition** on **High Sierra, Mojave, Catalina, Big Sur and Monterey**, what the launcher needs, what the game needs, and which version to pick if the current one won't start. Data from Mojang.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Minecraft's requirements and Mojang's official version files |
| Launcher minimum | macOS 10.15 |
| Game minimum | macOS 12 and a graphics card with Vulkan 1.3 (since July 21, 2026) |
| Reviewed | December 2026 |

</details>

## Picking an older version of the game

The official launcher lets you play any released version. You don't need to download anything from another site.

1. Download the launcher from [minecraft.net](https://www.minecraft.net/download) and sign in.
2. Under **Minecraft: Java Edition**, open the **Installations** tab and click **New installation**.
3. Under **Version**, pick one from the table below and save.
4. Click **Play** on that installation. The launcher downloads the Java version it needs by itself.

To play on a server, your version must be one that server accepts. And don't open a world from a newer version with an older one: make a copy first, because it can get damaged.

## Which Java each version uses

The older the Java, the better the odds on an old macOS. This table comes from Mojang's official files:

| Minecraft version | Java |
|---|---|
| 1.0 to 1.16.5 | 8 |
| 1.17 and 1.17.1 | 16 |
| 1.18 to 1.20.4 | 17 |
| 1.20.5 up to before 26.1 | 21 |
| 26.1 to 26.4.1 (current) | 25 |

Try from the bottom up: the current one, then one with Java 21, then **1.20.4** (Java 17) and, if nothing starts, **1.16.5** (Java 8).

## If it stutters

- In **Options → Video Settings**, lower the render distance to 6–8 and set graphics to fast.
- Play in a small window: on a Retina display the game draws many more pixels.
- Quit the browser. On a Mac with 4 or 8 GB of memory you'll notice.

## FAQ

**Does Minecraft work on macOS Catalina?**
The launcher does: macOS 10.15 is its minimum. The current game asks for macOS 12; Mojang says it should still launch on computers below that, with no guarantee. If it fails, pick an earlier version in the launcher.

**Does Minecraft work on Mojave or High Sierra?**
The launcher no longer gets updates below macOS 10.15, so there is no supported way.

**Which Minecraft version should I pick on an old Mac?**
Try the current one first. If it won't start, one with Java 21 (from 1.20.5 up to before 26.1), then 1.20.4 and finally 1.16.5.

**Do I have to install Java on the Mac?**
No. The official launcher downloads the Java version each game version needs.

**What about Minecraft Bedrock?**
There is no Bedrock version for the Mac. On a Mac you play Java Edition.

## Sources

- [Minecraft: launcher requirements](https://help.minecraft.net/hc/en-us/articles/42090028703245)
- [Minecraft: new Java Edition requirements, July 2026](https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements)
- [Minecraft: store page with the minimums](https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc)
- [Mojang: official version list](https://launchermeta.mojang.com/mc/game/version_manifest_v2.json)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
