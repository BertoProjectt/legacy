# Spotify en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: ✅ probado en Catalina · 📚 el resto, según el fabricante.** El instalador actual no abre en un Mac antiguo. **Descarga aquí la versión del tuyo.**

## Última versión de Spotify para cada macOS

**De El Capitan a Catalina hay un `.dmg` oficial de Spotify**: ábrelo, arrastra Spotify a Aplicaciones y [bloquea las actualizaciones](#con-el-dmg-original-de-el-capitan-a-catalina). Para Big Sur y Monterey, usa el script.

| macOS | Última Spotify | Cómo conseguirla | Estado |
|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **1.1.89.862** | [**Descargar la 1.1.89** (`.dmg` original)](https://web.archive.org/web/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg) o [script](#instalarla-con-un-comando-de-el-capitan-a-monterey) | Firma de Spotify comprobada; pide OS X 10.11. Sin probar en un Mac con estos sistemas |
| macOS 10.13 High Sierra / 10.14 Mojave | **1.2.20.1218** | [**Descargar la 1.2.20** (`.dmg` original)](https://web.archive.org/web/20240315193616id_/https://download.scdn.co/Spotify-10.13-14.dmg) (1.2.20.1216), [script](#instalarla-con-un-comando-de-el-capitan-a-monterey) o [archivo original](https://web.archive.org/web/20260131133647id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz) | La 1.2.20.1218, según SpotX-Bash. Firma del `.dmg` comprobada; pide 10.13 |
| **macOS 10.15 Catalina** | **1.2.37.701** | [**Descargar la 1.2.37** (`.dmg` original)](https://web.archive.org/web/20240823123425id_/https://download.scdn.co/Spotify-10.15.dmg) o [guía y script](../../macos-catalina/spotify/) | ✅ Versión probada; firma del `.dmg` comprobada |
| macOS 11 Big Sur | **1.2.66.447** | [Script](#instalarla-con-un-comando-de-el-capitan-a-monterey) o [archivo original](https://web.archive.org/web/20260131145810id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz) | Según SpotX-Bash. La 1.2.38.720 ya pide 11.0 (comprobado) |
| macOS 12 Monterey | **1.2.98.301** (la más nueva que se puede descargar es la **1.2.83.461**) | [Script](#instalarla-con-un-comando-de-el-capitan-a-monterey) o archivo original: [Intel](https://web.archive.org/web/20260228112455id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz) · [M1 o posterior, 1.2.82.428](https://web.archive.org/web/20260131152802id_/https://upgrade.scdn.co/upgrade/client/osx-arm64/spotify-autoupdate-1.2.82.428.g0ac8be2b-1212.tbz) | La 1.2.98.301, según SpotX-Bash. Las dos descargas piden macOS 12.0 (comprobado) |
| macOS 13 o posterior | La actual (1.3.x) | [spotify.com](https://www.spotify.com/es/download/mac/) | La 1.3.11 pide macOS 13.0 (comprobado) |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una. Si vas a reinstalar el Mac, aquí está [el instalador de Catalina y de otros macOS](../../macos-catalina/descargar-catalina/).

<details class="ficha" markdown="1">
<summary>Más apps para tu macOS</summary>

[Navegadores](../navegadores/) · [Safari](../safari/) · [WhatsApp](../whatsapp/) · [Office](../office/) · [Discord](../discord/) · [Zoom](../zoom/) · [ChatGPT en Mac Intel](../chatgpt-intel/) · [Photoshop](../photoshop/) · [Microsoft Teams](../teams/) · [Slack](../slack/) · [Steam](../steam/) · [Minecraft](../minecraft/) · [OBS Studio](../obs/) · [VLC](../vlc/) · [Notion](../notion/) · [1Password y Bitwarden](../1password-bitwarden/) · [Dropbox y Google Drive](../dropbox-google-drive/) · [todas las demás](../).

</details>

> **¿Tienes Catalina? No solo Spotify:** también funcionan las versiones **actuales** de [Chrome (159)](../../macos-catalina/chrome-actual/), [Discord](../../macos-catalina/discord-actual/), [la app de ChatGPT](../../macos-catalina/chatgpt-actual/), [Claude Desktop](../../macos-catalina/claude-desktop/), [WhatsApp](../../macos-catalina/whatsapp/) y [VS Code](../../macos-catalina/vscode-actual/), adaptadas en tu Mac sin actualizar macOS. [Ver todas](../../macos-catalina/).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Qué versión de **Spotify** funciona en **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur y 12 Monterey**, por qué el instalador actual no sirve y cómo instalar la versión correcta sin actualizar macOS.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ✅ Catalina probado ([guía con script](../../macos-catalina/spotify/)) |
| Origen | Versiones oficiales antiguas de Spotify (firmadas por Spotify), copiadas de su CDN por el Internet Archive |
| Seguridad | Una versión antigua no recibe parches, y Spotify puede bloquear el inicio de sesión de versiones muy viejas |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · Spotify 1.2.37.701 · diciembre de 2026 |

</details>

## Con el .dmg original (de El Capitan a Catalina)

1. Descarga con Firefox el de tu macOS: [El Capitan y Sierra](https://web.archive.org/web/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg) · [High Sierra y Mojave](https://web.archive.org/web/20240315193616id_/https://download.scdn.co/Spotify-10.13-14.dmg) · [**Catalina**](https://web.archive.org/web/20240823123425id_/https://download.scdn.co/Spotify-10.15.dmg). El Internet Archive va lento: puede tardar 20 minutos.
2. Si ya tienes Spotify, ciérralo y arrástralo a la Papelera.
3. Abre el `.dmg` y arrastra **Spotify** a **Aplicaciones**. No lo abras todavía.
4. En **Terminal**, bloquea las actualizaciones. Si no, Spotify se actualiza solo a una versión que ya no abre:

   ```bash
   U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
   mkdir -p "$U" && chflags uchg "$U"
   ```

5. Abre Spotify.

Son los instaladores que Spotify tenía en `download.scdn.co` para cada sistema. Ya no están allí, pero el Internet Archive los guardó. Los hemos descargado y conservan la firma completa de Spotify (equipo `2FNC3A47ZF`). Para comprobar que el tuyo es el auténtico, `shasum -a 256` seguido del archivo tiene que dar:

| Archivo | Versión | SHA-256 |
|---|---|---|
| `Spotify-10.11-12.dmg` | 1.1.89.862 | `31a71c3da86d819955a12903f6404a47448a1ee711e7e42974a67eff6fb6b928` |
| `Spotify-10.13-14.dmg` | 1.2.20.1216 | `91fea9b90391c5d59647c3160cdefedf869528a5fed6d6701de59094540e50b1` |
| `Spotify-10.15.dmg` | 1.2.37.701 | `9c09ba57ea646e49a094e2982930ff02186dd54b273989e7a87b2187dc2e412b` |

## Instalarla con un comando (de El Capitan a Monterey)

En un Mac Intel, abre **Terminal** y pega:

```bash
curl -fLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/mac-antiguo/spotify/instalar-spotify.sh
bash instalar-spotify.sh
```

[`instalar-spotify.sh`](instalar-spotify.sh) mira qué macOS tienes, descarga el archivo original de Spotify del Internet Archive, comprueba la firma de Spotify, lo instala y bloquea las actualizaciones. Si ya tenías Spotify, lo deja en la Papelera.

> ✅ **Probado en Catalina** el 22 de diciembre de 2026: descarga, instala y la firma queda bien. ❔ En los demás macOS está sin probar. Si lo ejecutas en El Capitan, Sierra, High Sierra, Mojave, Big Sur o Monterey, [cuéntanos si ha funcionado](https://github.com/BertoProjectt/legacy/issues/new?template=pregunta.yml).

Si la descarga falla en Terminal (puede pasar en El Capitan y Sierra, que no reconocen los certificados nuevos), baja el archivo de la tabla con Firefox y dáselo al script: `bash instalar-spotify.sh ~/Downloads/Spotify-10.11-12.dmg`, con el nombre del tuyo. El Internet Archive va lento: la descarga puede tardar 20 minutos.

## Por qué el instalador de Spotify no funciona en un Mac antiguo

- El instalador oficial (`download.scdn.co/Spotify.dmg`) **siempre trae la versión actual**, que en diciembre de 2026 pide **macOS 13**. En un Mac más antiguo dice *"Unsupported Platform"* o la app no abre.
- Spotify **ya no sirve las versiones antiguas**: `upgrade.scdn.co` responde **403 Forbidden** a todos los `.tbz`.
- El `Spotify-10.15.dmg` oficial **tampoco está ya en la web de Spotify** (da error 404). El auténtico es el de la tabla de arriba: desconfía de los que ofrecen otras webs.

## Instalarla a mano

1. **En Catalina**: usa la [guía de Catalina](../../macos-catalina/spotify/). Su script descarga la 1.2.37.701 original del Internet Archive, comprueba la firma de Spotify, la instala (con el icono nuevo solo si lo pides) y bloquea las actualizaciones.
2. **De El Capitan a Mojave**, lo más fácil es [el `.dmg` original](#con-el-dmg-original-de-el-capitan-a-catalina).
3. **En High Sierra, Mojave, Big Sur o Monterey**: descarga con Firefox el archivo de tu macOS. Estos son los nombres oficiales de los archivos de Spotify para Mac Intel (de la lista de [TBZify](https://github.com/jetfir3/TBZify)):

   | macOS | Archivo (`upgrade.scdn.co/upgrade/client/osx-x86_64/…`) | Copia en el Internet Archive (comprobado el 22-12-2026) |
   |---|---|---|
   | High Sierra / Mojave | `spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260131133647id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz) |
   | Catalina ✅ | `spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260131143352id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz) |
   | Big Sur | `spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260131145810id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz) |
   | Monterey, Intel | `spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz` | ✅ [Descargar el original](https://web.archive.org/web/20260228112455id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz) |
   | Monterey, M1 o posterior | `spotify-autoupdate-1.2.82.428.g0ac8be2b-1212.tbz` (carpeta `osx-arm64`) | ✅ [Descargar el original](https://web.archive.org/web/20260131152802id_/https://upgrade.scdn.co/upgrade/client/osx-arm64/spotify-autoupdate-1.2.82.428.g0ac8be2b-1212.tbz) |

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

**¿Tienes un PC con Windows antiguo?** Mira el [último Spotify y otras apps para Windows 7, 8.1 y 10](../../windows-antiguo/README.md).

## Preguntas frecuentes

**¿Por qué Spotify dice «Tu sistema operativo está desactualizado»?**
Spotify muestra ese aviso al abrir versiones antiguas. En Catalina, el script [`quitar-aviso-sistema-spotify.sh`](../../macos-catalina/spotify/quitar-aviso-sistema-spotify.sh) lo quita sin tocar nada más ([cómo funciona](../../macos-catalina/spotify/#quitar-el-aviso-tu-sistema-operativo-está-desactualizado)). En otras versiones de Spotify el código puede ser distinto y el script no cambia nada.

**¿Cuál es la última versión de Spotify para mi Mac?**
Depende de tu macOS: 1.1.89.862 en El Capitan y Sierra, 1.2.20.1218 en High Sierra y Mojave, 1.2.37.701 en Catalina, 1.2.66.447 en Big Sur y 1.2.98.301 en Monterey. Desde macOS 13 vale la versión actual.

**¿Por qué Spotify dice "Unsupported Platform" en mi Mac?**
Porque el instalador de su web siempre trae la última versión, que pide macOS 13. Hay que instalar la última versión que admite tu sistema, de la tabla de arriba.

**¿Cómo instalo Spotify en Monterey, Big Sur, Mojave, High Sierra o Sierra?**
En Sierra, High Sierra y Mojave, con el .dmg original de Spotify de la tabla: arrastra la app a Aplicaciones y bloquea las actualizaciones. En Big Sur y Monterey, con el script instalar-spotify.sh de esta página, en un Mac Intel: comprueba la firma de Spotify y bloquea las actualizaciones. Lo hemos probado en Catalina; en los demás sistemas, todavía no.

**¿Hay un Spotify-10.15.dmg oficial?**
Sí. Spotify lo tuvo en su servidor (download.scdn.co) y el Internet Archive guardó una copia en agosto de 2024. Lo hemos descargado y comprobado: trae la 1.2.37.701, pide macOS 10.15 y conserva la firma completa de Spotify (equipo 2FNC3A47ZF). El enlace está en la tabla de arriba; no te fíes de los que ofrecen otras webs.

**¿Qué Spotify funciona en macOS Big Sur?**
Spotify 1.2.66.447. La 1.2.38.720 es la primera que pide macOS 11, y desde la 1.3 pide macOS 13, así que en Big Sur quédate con la 1.2.66.447 y bloquea las actualizaciones.

**¿Qué Spotify funciona en macOS Monterey?**
La última es la 1.2.98.301, según la lista de SpotX-Bash, pero no hay copia guardada. La más nueva que se puede descargar es la 1.2.83.461 para Mac Intel (1.2.82.428 para M1 o posterior), original de Spotify; los enlaces están en la tabla de arriba. Las 1.3 piden macOS 13.

**¿Qué Spotify funciona en Mojave o High Sierra?**
Spotify 1.2.20.1218, según la lista de SpotX-Bash. La 1.2.37.701 de Catalina ya pide 10.15 (comprobado).

**¿Seguirá funcionando?**
Mientras Spotify no bloquee esa versión. Ha cortado versiones muy antiguas otras veces (mayo de 2023). Esta página dirá si pasa con alguna de la tabla.

**¿Cómo evito que Spotify se actualice solo en un Mac antiguo?**
Bloquea su carpeta de actualizaciones para que Spotify no pueda escribir la versión nueva: ejecuta U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"; mkdir -p "$U" && chflags uchg "$U". Para deshacerlo, chflags nouchg "$U". Es el paso 5 de la [guía de Catalina](../../macos-catalina/spotify/).

**¿Dónde descargo Spotify 1.2.20.1218 para Mojave o High Sierra?**
Spotify ya no lo sirve, pero el Internet Archive guardó el archivo original, spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz, que instala el script de esta página. Más fácil: el Spotify-10.13-14.dmg oficial, con la 1.2.20.1216, se instala arrastrando la app a Aplicaciones. Los dos enlaces están en la tabla de arriba.

**¿Hay descarga de Spotify 1.1.89.862 para El Capitan o Sierra?**
Sí. El Internet Archive guardó en marzo de 2023 el instalador oficial de Spotify para esos sistemas, Spotify-10.11-12.dmg (enlace en la tabla de arriba). Lo hemos descargado y comprobado: trae la 1.1.89.862, pide OS X 10.11 y conserva la firma completa de Spotify (equipo 2FNC3A47ZF).

## Fuentes

- [SpotX-Bash FAQ: versión máxima por macOS](https://github.com/SpotX-Official/SpotX-Bash/wiki/SpotX%E2%80%90Bash-FAQ)
- [Cronología de versiones de Spotify (SpotX-Bash)](https://github.com/SpotX-Official/SpotX-Bash/wiki/Spotify-Desktop-Client-Version-Timeline)
- [TBZify](https://github.com/jetfir3/TBZify): URLs oficiales de cada versión
- Comprobado aquí: `LSMinimumSystemVersion` de la 1.1.89.862 (10.11.0), la 1.2.37.701 (10.15.0), la 1.2.38.720 (11.0.0), la 1.2.83.461 de Intel y la 1.2.82.428 de Apple Silicon (12.0) y la 1.3.11.2657 (13.0)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
