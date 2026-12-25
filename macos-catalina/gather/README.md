# Gather (Gather Town) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ❌ no se pudo.** La app no sirve para **Gather 2.0**. Úsalo en el navegador: **app.gather.town**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Las versiones de escritorio que abren en Catalina no sirven para las salas **Gather 2.0**. Alternativa que sí funciona: **app.gather.town en el navegador** (Chrome 128 / Firefox actualizados). Se dejó todo como estaba.

| Ficha | |
|---|---|
| Estado | ❌ No funcionó |
| Dificultad | — |
| Origen | — |
| Seguridad | Se dejó todo como estaba; la alternativa es la web oficial. |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

| Versión | macOS mínimo | Resultado |
|---|---|---|
| GatherV2 0.66.2 (universal) | 13.0 | No abre (`-10825`) ni bajando el mínimo en `Info.plist` |
| 0.2.2 (marzo 2022, Intel) | 10.11 | Abre, pero se queda en **carga infinita** |
| 1.6.2 (abril 2024, Intel) | 10.15 | Abre; "para la sala 2.0 necesitas una más reciente" |
| **1.18.0** (Intel) | 10.15 | La más nueva Intel para 10.15; tampoco entra en salas 2.0 |
| 1.10.0 / 1.14.0 | 10.15 | Compatibles |
| 1.11–1.13, 1.16, 1.17, 1.19 | — | Sin build Intel (`-mac.zip` da 404) |
| 1.20.0 / 1.35.1 | 11.0 | |
| 1.41.3 (noviembre 2026) | 13.0 | |

## Lo que se probó

### 1. Bajar el requisito de la versión nueva (no funciona)

```bash
hdiutil attach "$HOME/Downloads/GatherV2-0.66.2-universal.dmg" -nobrowse
plutil -p "/Volumes/GatherV2 0.66.2-universal/GatherV2.app/Contents/Info.plist" | grep -iE "minimum|LSMinimum|BundleShort|BundleVersion|BundleIdentifier"
# "CFBundleIdentifier" => "com.gather.GatherV2"
# "CFBundleShortVersionString" => "0.66.2"
# "LSMinimumSystemVersion" => "13.0"
cp -R "/Volumes/GatherV2 0.66.2-universal/GatherV2.app" /Applications/
plutil -replace LSMinimumSystemVersion -string "10.15" /Applications/GatherV2.app/Contents/Info.plist
xattr -dr com.apple.quarantine /Applications/GatherV2.app
codesign --force --deep --sign - /Applications/GatherV2.app
open /Applications/GatherV2.app
# LSOpenURLsWithRole() failed with error -10825
```

El `-10825` indica que el propio ejecutable usa APIs de macOS que Catalina no tiene: no basta con cambiar el `Info.plist`.

> Si `hdiutil attach` dice `Recurso ocupado`, el DMG ya está montado: mira `ls /Volumes`.

### 2. Buscar versiones antiguas en GitHub

Las versiones de escritorio están en [gathertown/gather-town-desktop-releases](https://github.com/gathertown/gather-town-desktop-releases/releases) (unas 270, de 2020 a 2026):

```bash
for p in 1 2 3; do
  curl -sL "https://api.github.com/repos/gathertown/gather-town-desktop-releases/releases?per_page=100&page=$p" |
  python3 -c "import json,sys; [print(r['tag_name'], r['published_at'][:10], [a['name'] for a in r['assets'] if 'mac' in a['name'].lower() or 'dmg' in a['name'].lower()][:3]) for r in json.load(sys.stdin)]"
done
```

Comprobar el mínimo de macOS de cada versión Intel:

```bash
cd /tmp
for v in 1.19.0 1.18.0 1.17.0 1.16.0 1.14.0 1.13.0 1.12.0 1.11.0; do
  url="https://github.com/gathertown/gather-town-desktop-releases/releases/download/v${v}/Gather-${v}-mac.zip"
  if curl -sfL -o g.zip "$url"; then
    rm -rf gtmp && unzip -q -o g.zip -d gtmp
    min=$(plutil -p gtmp/Gather.app/Contents/Info.plist 2>/dev/null | grep LSMinimum | awk -F'"' '{print $4}')
    echo "v$v -> min $min"
  else
    echo "v$v -> no intel"
  fi
done
```

### 3. Instalar la 1.18.0 (la más nueva Intel para 10.15)

```bash
cd /tmp
curl -sL -o G118.zip "https://github.com/gathertown/gather-town-desktop-releases/releases/download/v1.18.0/Gather-1.18.0-mac.zip"
rm -rf g118 && unzip -q G118.zip -d g118
rm -rf /Applications/Gather.app && cp -R g118/Gather.app /Applications/
xattr -dr com.apple.quarantine /Applications/Gather.app
codesign --force --deep --sign - /Applications/Gather.app
open /Applications/Gather.app
```

Arranca, pero las salas Gather 2.0 piden una versión más reciente, que ya no existe para Catalina.

## Conclusión

El servidor de Gather exige una versión mínima de escritorio que no se compila para macOS 10.15. Usa **https://app.gather.town** en Chrome o Firefox.

## Deshacer

```bash
pkill -f "/Applications/Gather.app" 2>/dev/null
rm -rf /Applications/Gather.app /Applications/GatherV2.app
rm -rf /tmp/Gather-0.2.2.dmg /tmp/Gather-1.6.2-mac.zip /tmp/gather162 /tmp/G118.zip /tmp/g118 /tmp/g.zip /tmp/gtmp
```

¿Otro macOS? Mira [qué apps funcionan en cada macOS antiguo](../../mac-antiguo/).

## Preguntas frecuentes

**¿Cuál es la última app de Gather que abre en macOS Catalina?**
Gather 1.18.0, la versión Intel más nueva para 10.15. Abre, pero no entra en las salas Gather 2.0: pide una versión más nueva.

**¿Puedo bajar el requisito de la app nueva de Gather?**
No. Cambiar LSMinimumSystemVersion en GatherV2 0.66.2 no basta: falla con el error -10825 porque la propia app usa funciones que Catalina no tiene.

**¿Cómo uso Gather en Catalina, entonces?**
En app.gather.town desde un navegador al día, como Chrome 128 o Firefox.
