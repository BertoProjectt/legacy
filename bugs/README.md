# Bugs: errores encontrados y cómo se corrigen

Aquí se documentan los fallos que aparecen al usar apps modernas en sistemas antiguos: cómo se ven, por qué pasan y cómo se arreglan. Cada bug tiene foto, causa y solución exacta.

[English version](README.en.md)

| # | Bug | App | Sistema | Estado |
|---|---|---|---|---|
| 1 | [Paneles, menús y vistas previas en negro](#1-paneles-menús-y-vistas-previas-en-negro) | Claude Desktop | macOS 10.15 · Intel Iris | Corregido (2026-12-05) |
| 2 | [Claude Desktop 18 no transpila: "Maximum call stack size exceeded"](#2-claude-desktop-18-no-transpila-maximum-call-stack-size-exceeded) | Claude Desktop | macOS 10.15 | Corregido (2026-12-05) |
| 3 | [Claude Desktop 18 falla al arrancar: APIs que no existen en Electron 32](#3-claude-desktop-18-falla-al-arrancar-apis-que-no-existen-en-electron-32) | Claude Desktop | macOS 10.15 | Corregido (2026-12-05) |

¿Has encontrado otro? Abre un [issue](https://github.com/BertoProyect/legacy/issues/new?labels=bug) con una captura, el sistema, la versión de la app y lo que sale en el log.

---

## 1. Paneles, menús y vistas previas en negro

**App:** Claude Desktop (port sobre Electron 32) · **Sistema:** macOS 10.15.7 Catalina, MacBook Pro con Intel Iris · **Versiones:** 6.28899.6 y 18.35363.2

### Cómo se ve

Con el navegador integrado abierto, en cuanto un menú, un tooltip o un submenú tapa parte de la página, el panel entero se queda **en negro**. También pasaba en vistas previas de archivos y en algunos desplegables (por ejemplo el de plugins).

![Antes: el navegador integrado sale en negro bajo el submenú de modelos](img/paneles-negros-antes.png)

### Por qué pasa

1. Las páginas del navegador integrado son una vista nativa (`WebContentsView`) que siempre queda por encima de la interfaz de Claude. Para que un menú pueda pintarse encima, la app **oculta la vista** y en su lugar pone una **foto de la página en un `<canvas>`** dentro de claude.ai.
2. Leyendo los píxeles de ese canvas (`getImageData`), la imagen estaba bien: la página de GitHub completa. Pero en pantalla se veía negro.
3. El fallo está en la composición del **canvas 2D acelerado por GPU** en la gráfica Intel Iris con Catalina: el contenido del canvas existe, pero a veces el compositor no lo presenta y queda el fondo negro. Es intermitente (sobre todo la primera vez que aparece esa foto).
4. El vigilante anterior de `main-shim.js` (detectar vistas sin fotogramas con `requestAnimationFrame` y reiniciarlas) no saltaba nunca: el renderer sí pintaba, el problema estaba un paso después, en la GPU.

### Cómo se corrige

Una línea al principio de [`shims/main-shim.js`](../macos-catalina/claude-desktop/shims/main-shim.js), antes de que la app esté lista:

```js
app.commandLine.appendSwitch("disable-accelerated-2d-canvas");
```

Con esto el canvas 2D se dibuja por software y se compone como el resto de la página, que siempre se ve bien. El coste es mínimo: solo afecta a los `<canvas>` 2D, no al scroll ni al vídeo.

![Después: el submenú se ve encima y la página sigue visible debajo](img/paneles-negros-despues.png)

Para probarlo sin reconstruir: cierra Claude y ábrelo con `open -a Claude --args --disable-accelerated-2d-canvas`.

---

## 2. Claude Desktop 18 no transpila: "Maximum call stack size exceeded"

**Síntoma:** al portar la versión 18.35363.2, `build.sh` mostraba cientos de `FAIL … The service is no longer running` y después `fixBin anchor not found`.

**Causa:** el primer error real era `RangeError: Maximum call stack size exceeded` dentro de esbuild-wasm. Los archivos nuevos de la app (uno de 8 MB) tienen expresiones tan anidadas que el parser se queda sin pila. esbuild-wasm lanza un proceso `node` hijo con la pila por defecto; al caer, todos los archivos siguientes quedan sin transpilar y los parches posteriores no encuentran su código.

**Arreglo:** [`tools/transpile.js`](../macos-catalina/claude-desktop/tools/transpile.js) añade `--stack-size=56000` al proceso hijo de esbuild y [`build.sh`](../macos-catalina/claude-desktop/build.sh) sube el límite con `ulimit -s 65520`. Resultado: 999 de 999 archivos sin errores.

---

## 3. Claude Desktop 18 falla al arrancar: APIs que no existen en Electron 32

**Síntoma:** en `~/Library/Logs/Claude/main.log`, con `Sentry caught`:

- `RegExp.escape is not a function`
- `BNr.get(...)?.isDestroyed is not a function`
- `u.app.isActive is not a function`
- `Cannot read properties of undefined (reading 'setSharedTextureReceiver')`

**Causa:** la versión 18 está hecha para Electron 45 (Node 24, Chrome 156). En Electron 32 (Node 20) faltan funciones recientes de JavaScript y algunas APIs de Electron. La última cortaba a medias el preload de la ventana principal, así que lo que venía detrás no se cargaba.

**Arreglo:**

| Falta | Dónde se rellena |
|---|---|
| `RegExp.escape`, `Promise.withResolvers`, `Promise.try`, `Error.isError`, `Map.groupBy`/`Object.groupBy`, `Array.fromAsync`, métodos de `Set` (`union`, `isSubsetOf`…), `Uint8Array` base64/hex | [`shims/node-shim.js`](../macos-catalina/claude-desktop/shims/node-shim.js) |
| `app.isActive()`, `WebFrameMain.isDestroyed()` | [`shims/main-shim.js`](../macos-catalina/claude-desktop/shims/main-shim.js) |
| `sharedTexture` (solo lo usa el simulador) | Stub en [`shims/preload-shim.js`](../macos-catalina/claude-desktop/shims/preload-shim.js) |

También cambió el clic en el icono de la barra de menús (ahora abre la ventana rápida, que exige macOS 14): [`inject.js`](../macos-catalina/claude-desktop/inject.js) reconoce el código nuevo y el clic sigue abriendo el menú de uso.
