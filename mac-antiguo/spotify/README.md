# Spotify en un Mac antiguo: la última versión para cada macOS

🇬🇧 [English version](README.en.md)

> **Estado: 📚 referencia (✅ probado en Catalina).** Qué versión de **Spotify** funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, por qué el instalador actual no sirve y cómo instalar la versión correcta sin actualizar macOS.

## Última versión de Spotify para cada macOS

En El Capitan y Sierra es un `.dmg` normal: ábrelo y arrastra Spotify a Aplicaciones. En los demás el archivo original es un `.tbz`: cuando lo tengas, sigue [los pasos para instalarlo a mano](#instalarla-a-mano).

| macOS | Última Spotify | Cómo conseguirla | Estado |
|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **1.1.89.862** | [**Descargar el `.dmg` original**](https://web.archive.org/web/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg) o [script](#instalarla-con-un-comando-de-el-capitan-a-big-sur) | Firma de Spotify comprobada; pide OS X 10.11. Sin probar en un Mac con estos sistemas |
| macOS 10.13 High Sierra / 10.14 Mojave | **1.2.20.1218** | [Script](#instalarla-con-un-comando-de-el-capitan-a-big-sur) o [archivo original](https://web.archive.org/web/20260131133647id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz) | Según SpotX-Bash |
| **macOS 10.15 Catalina** | **1.2.37.701** | [**Guía y script**](../../macos-catalina/spotify/) | ✅ Probado |
| macOS 11 Big Sur | **1.2.66.447** | [Script](#instalarla-con-un-comando-de-el-capitan-a-big-sur) o [archivo original](https://web.archive.org/web/20260131145810id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz) | Según SpotX-Bash. La 1.2.38.720 ya pide 11.0 (comprobado) |
| macOS 12 Monterey | **1.2.98.301** | No conocemos ninguna copia guardada | Según SpotX-Bash |
| macOS 13 o posterior | La actual (1.3.x) | [spotify.com](https://www.spotify.com/es/download/mac/) | La 1.3.11 pide macOS 13.0 (comprobado) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

**También para tu macOS:** [Photoshop](../photoshop/) · [Microsoft Teams](../teams/) · [Minecraft Java](../minecraft/) · [Docker Desktop](../docker/) · [OBS Studio](../obs/) · [Steam](../steam/) · [Slack](../slack/) · [Blender](../blender/) · [Audacity](../audacity/) · [VLC y HandBrake](../vlc/) · [Dropbox y Google Drive](../dropbox-google-drive/).

> **¿Tienes Catalina? No solo Spotify:** también funcionan las versiones **actuales** de [Chrome (159)](../../macos-catalina/chrome-actual/), [Discord](../../macos-catalina/discord-actual/), [la app de ChatGPT](../../macos-catalina/chatgpt-actual/), [Claude Desktop](../../macos-catalina/claude-desktop/), [WhatsApp](../../macos-catalina/whatsapp/) y [VS Code](../../macos-catalina/vscode-actual/), adaptadas en tu Mac sin actualizar macOS. [Ver todas](../../macos-catalina/).

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía con script](../../macos-catalina/spotify/)) |
| Origen | Versiones oficiales antiguas de Spotify (firmadas por Spotify), copiadas de su CDN por el Internet Archive |
| Seguridad | Una versión antigua no recibe parches, y Spotify puede bloquear el inicio de sesión de versiones muy viejas |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Spotify 1.2.37.701 · diciembre de 2026 |

## Instalarla con un comando (de El Capitan a Big Sur)

En un Mac Intel, abre **Terminal** y pega:

```bash
curl -fLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/mac-antiguo/spotify/instalar-spotify.sh
bash instalar-spotify.sh
```

[`instalar-spotify.sh`](instalar-spotify.sh) mira qué macOS tienes, descarga el archivo original de Spotify del Internet Archive, comprueba la firma de Spotify, lo instala y bloquea las actualizaciones. Si ya tenías Spotify, lo deja en la Papelera.

> ❔ **Script sin probar todavía en un Mac.** Repite los pasos del [instalador de Catalina](../../macos-catalina/spotify/), que sí está probado; en Catalina usa ese. Si lo ejecutas en El Capitan, Sierra, High Sierra, Mojave o Big Sur, [cuéntanos si ha funcionado](https://github.com/BertoProjectt/legacy/issues/new?template=pregunta.yml).

Si la descarga falla en Terminal (puede pasar en El Capitan y Sierra, que no reconocen los certificados nuevos), baja el archivo de la tabla con Firefox y dáselo al script: `bash instalar-spotify.sh ~/Downloads/Spotify-10.11-12.dmg`, con el nombre del tuyo. En Monterey no conocemos una copia guardada, así que ahí el script solo sirve si ya tienes el archivo.

## Por qué el instalador de Spotify no funciona en un Mac antiguo

- El instalador oficial (`download.scdn.co/Spotify.dmg`) **siempre trae la versión actual**, que en diciembre de 2026 pide **macOS 13**. En un Mac más antiguo dice *"Unsupported Platform"* o la app no abre.
- Spotify **ya no sirve las versiones antiguas**: `upgrade.scdn.co` responde **403 Forbidden** a todos los `.tbz`.
- Circulan "instaladores para 10.15" como un supuesto `Spotify-10.15.dmg`. **Para Catalina no hemos encontrado ninguno oficial**: desconfía de cualquier `.dmg` de Spotify que no salga de sus servidores.

## Instalarla a mano

1. **En Catalina**: usa la [guía de Catalina](../../macos-catalina/spotify/). Su script descarga la 1.2.37.701 original del Internet Archive, comprueba la firma de Spotify, la instala con el icono nuevo y bloquea las actualizaciones.
2. **En El Capitan o Sierra**: descarga con Firefox el [`Spotify-10.11-12.dmg` original](https://web.archive.org/web/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg), ábrelo y arrastra **Spotify** a **Aplicaciones**. Antes puedes comprobar que es el auténtico:

   ```bash
   shasum -a 256 ~/Downloads/Spotify-10.11-12.dmg
   ```

   Tiene que salir `31a71c3da86d819955a12903f6404a47448a1ee711e7e42974a67eff6fb6b928`. Antes de abrir Spotify, bloquea las actualizaciones:

   ```bash
   U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
   mkdir -p "$U" && chflags uchg "$U"
   ```

3. **En High Sierra, Mojave o Big Sur**: descarga con Firefox el archivo de tu macOS. Estos son los nombres oficiales de los archivos de Spotify para Mac Intel (de la lista de [TBZify](https://github.com/jetfir3/TBZify)):

   | macOS | Archivo (`upgrade.scdn.co/upgrade/client/osx-x86_64/…`) | Copia en el Internet Archive (comprobado el 16-12-2026) |
   |---|---|---|
   | High Sierra / Mojave | `spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260131133647id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz) |
   | Catalina ✅ | `spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260131143352id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz) |
   | Big Sur | `spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260131145810id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz) |

   Si ya tienes Spotify, ciérralo y arrástralo a la Papelera. Después abre **Terminal** y pega esto, con el `.tbz` en tu carpeta Descargas:

   ```bash
   cd ~/Downloads
   mkdir Spotify.app
   tar -xpf spotify-autoupdate-*.tbz -C Spotify.app      # el archivo trae el interior de la app
   codesign -dv Spotify.app 2>&1 | grep TeamIdentifier   # tiene que decir 2FNC3A47ZF (Spotify)
   ```

   Si sale `TeamIdentifier=2FNC3A47ZF`, el archivo es de Spotify. Si sale otra cosa, para y bórralo. Después instala la app y bloquea las actualizaciones:

   ```bash
   ditto Spotify.app /Applications/Spotify.app
   codesign --force --deep --sign - /Applications/Spotify.app   # el .tbz pierde parte de la firma
   U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
   mkdir -p "$U" && chflags uchg "$U"                    # para deshacerlo: chflags nouchg "$U"
   open /Applications/Spotify.app
   ```

   Si no bloqueas las actualizaciones, Spotify se actualiza solo a una versión que ya no abre. Son los mismos pasos que probamos en Catalina; en los demás sistemas están sin probar.
4. **Con Claude Code**: pega el [prompt para adaptar las guías](../adaptar/) y pídele que adapte la guía de Spotify a tu sistema.

## Preguntas frecuentes

**¿Por qué Spotify dice «Tu sistema operativo está desactualizado»?**
Spotify muestra ese aviso al abrir versiones antiguas. En Catalina, el script [`quitar-aviso-sistema-spotify.sh`](../../macos-catalina/spotify/quitar-aviso-sistema-spotify.sh) lo quita sin tocar nada más ([cómo funciona](../../macos-catalina/spotify/#quitar-el-aviso-tu-sistema-operativo-está-desactualizado)). En otras versiones de Spotify el código puede ser distinto y el script no cambia nada.

**¿Cuál es la última versión de Spotify para mi Mac?**
Depende de tu macOS: 1.1.89.862 en El Capitan y Sierra, 1.2.20.1218 en High Sierra y Mojave, 1.2.37.701 en Catalina, 1.2.66.447 en Big Sur y 1.2.98.301 en Monterey. Desde macOS 13 vale la versión actual.

**¿Por qué Spotify dice "Unsupported Platform" en mi Mac?**
Porque el instalador de su web siempre trae la última versión, que pide macOS 13. Hay que instalar la última versión que admite tu sistema, de la tabla de arriba.

**¿Cómo instalo Spotify en Big Sur, Mojave, High Sierra o Sierra?**
Con el script instalar-spotify.sh de esta página, en un Mac Intel: elige la versión de tu macOS, comprueba la firma de Spotify y bloquea las actualizaciones. Aún no lo hemos probado en esos sistemas; los mismos pasos sí funcionan en Catalina.

**¿Hay un Spotify-10.15.dmg oficial?**
No hemos encontrado ninguno. El que sí es oficial es Spotify-10.11-12.dmg, para El Capitan y Sierra. Para Catalina, la [guía con script](../../macos-catalina/spotify/) instala la 1.2.37.701 original de Spotify y comprueba su firma.

**¿Qué Spotify funciona en macOS Big Sur?**
Spotify 1.2.66.447. La 1.2.38.720 es la primera que pide macOS 11, y desde la 1.3 pide macOS 13, así que en Big Sur quédate con la 1.2.66.447 y bloquea las actualizaciones.

**¿Qué Spotify funciona en macOS Monterey?**
Spotify 1.2.98.301, según la lista de SpotX-Bash. Las 1.3 piden macOS 13 (comprobado con la 1.3.11).

**¿Qué Spotify funciona en Mojave o High Sierra?**
Spotify 1.2.20.1218, según la lista de SpotX-Bash. La 1.2.37.701 de Catalina ya pide 10.15 (comprobado).

**¿Seguirá funcionando?**
Mientras Spotify no bloquee esa versión. Ha cortado versiones muy antiguas otras veces (mayo de 2023). Esta página dirá si pasa con alguna de la tabla.

**¿Cómo evito que Spotify se actualice solo en un Mac antiguo?**
Bloquea su carpeta de actualizaciones para que Spotify no pueda escribir la versión nueva: ejecuta U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"; mkdir -p "$U" && chflags uchg "$U". Para deshacerlo, chflags nouchg "$U". Es el paso 5 de la [guía de Catalina](../../macos-catalina/spotify/).

**¿Dónde descargo Spotify 1.2.20.1218 para Mojave o High Sierra?**
Spotify ya no lo sirve, pero el Internet Archive guardó el archivo original, spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz (enlace en la tabla de arriba, comprobado el 16 de diciembre de 2026). Comprueba la firma de Spotify antes de abrirlo: codesign -dvv tiene que mostrar el equipo 2FNC3A47ZF.

**¿Hay descarga de Spotify 1.1.89.862 para El Capitan o Sierra?**
Sí. El Internet Archive guardó en marzo de 2023 el instalador oficial de Spotify para esos sistemas, Spotify-10.11-12.dmg (enlace en la tabla de arriba). Lo hemos descargado y comprobado: trae la 1.1.89.862, pide OS X 10.11 y conserva la firma completa de Spotify (equipo 2FNC3A47ZF).

## Fuentes

- [SpotX-Bash FAQ: versión máxima por macOS](https://github.com/SpotX-Official/SpotX-Bash/wiki/SpotX%E2%80%90Bash-FAQ)
- [Cronología de versiones de Spotify (SpotX-Bash)](https://github.com/SpotX-Official/SpotX-Bash/wiki/Spotify-Desktop-Client-Version-Timeline)
- [TBZify](https://github.com/jetfir3/TBZify): URLs oficiales de cada versión
- Comprobado aquí: `LSMinimumSystemVersion` de la 1.1.89.862 (10.11.0), la 1.2.37.701 (10.15.0), la 1.2.38.720 (11.0.0) y la 1.3.11.2657 (13.0)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Big Sur](../big-sur/) · [Monterey](../monterey/).

[← Apps modernas en un Mac antiguo](../)
