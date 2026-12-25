# Adapta las guías a tu Mac con Claude Code: el prompt

[English version](README.en.md)

> **Estado: 📚 método.** ¿Tu sistema no es Catalina? Copia uno de estos textos y **Claude Code adapta la guía a tu ordenador**.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Las guías de esta web están probadas en **macOS 10.15 Catalina**. Si tu Mac tiene **Big Sur, Monterey, Mojave, High Sierra** (o tu ordenador es otro sistema antiguo), no copies los pasos tal cual: deja que **Claude Code los adapte a tu sistema**. Aquí tienes los prompts para pegar.

| Ficha | |
|---|---|
| Estado | 📚 Método · lo que salga en tu sistema está sin probar hasta que lo pruebes |
| Necesitas | Un Claude Code que arranque en tu sistema (aunque sea antiguo) y una cuenta de Claude con Claude Code |
| Seguridad | El prompt prohíbe actualizar el sistema, desactivar SIP o bajar binarios de fuentes no oficiales |
| Revisado | Diciembre de 2026 |

</details>

## Cómo funciona

1. **Instala un Claude Code que arranque en tu sistema.** No hace falta que sea el último: basta con que abra.
2. **Pégale el prompt 1.** Lee este repositorio, compara lo que se hizo en Catalina con tu sistema y adapta el script para pasar al **Claude Code actual** (y así poder usar los modelos nuevos).
3. **Con el Claude Code actual, pégale el prompt 2** para cada app que quieras: adapta la guía de Catalina de esa app a tu sistema.
4. **Si te funciona, compártelo.** El prompt le pide que lo deje documentado para que puedas abrir un *issue* o un *pull request* y la próxima persona con tu sistema lo tenga hecho.

## Paso 1: un Claude Code que arranque

| Sistema | Qué instalar |
|---|---|
| macOS 12 Monterey | Node.js 18 o superior y el oficial: `npm install -g @anthropic-ai/claude-code` (sin probar en un Mac, ver [Claude Code en un Mac antiguo](../claude-code/)). Puedes saltarte el prompt 1 |
| macOS 11 Big Sur | Node.js 18 o superior y `npm install -g @anthropic-ai/claude-code@2.1.112`. Para la actual, prueba antes [el script](../claude-code/) |
| macOS 10.15 Catalina | Lo mismo ✅ probado ([guía](../../macos-catalina/claude-code/)) |
| macOS 10.14 Mojave | Node.js 20 con nvm y la 2.1.112: en el archivo no falta nada, sin probar en un Mac |
| macOS 10.13 High Sierra | Node.js 18 no abre. Habría que compilarlo para tu sistema (por ejemplo, con MacPorts). Sin probar |
| Otro sistema (Linux, Windows antiguos) | La 2.1.112 de npm si Node.js 18 funciona en tu sistema |

```bash
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6     # la 2.1.112 funciona con modelos anteriores
```

## Prompt 1: que Claude Code se adapte y se actualice en tu sistema

Pégalo tal cual en Claude Code:

```text
Clona https://github.com/BertoProjectt/legacy y lee AGENTS.md (sobre todo "When the user's system is not Catalina"),
mac-antiguo/README.md y macos-catalina/claude-code/README.md.

Ese repo está probado en macOS 10.15 Catalina y yo tengo otro sistema. Primero comprueba cuál
(sw_vers y uname -m, o el equivalente si no es macOS) y dime en una línea qué cambia respecto a Catalina.

Después adapta macos-catalina/claude-code/actualizar-claude-code.sh a mi sistema para instalar el Claude Code
nativo actual: copia el script y las fuentes de las dylibs puente a una carpeta nueva antes de tocarlos,
averigua qué símbolos faltan de verdad en MI sistema (no los de Catalina), ajusta -mmacosx-version-min a mi versión,
ejecútalo y comprueba que `claude --version` funciona y que las actualizaciones automáticas quedan desactivadas.

Reglas: no actualices el sistema operativo, no desactives SIP ni ningún control de seguridad, descarga solo de
fuentes oficiales y verifica firmas y hashes, y haz copia de seguridad antes de sobrescribir nada.
Si algo no funciona, dime el error exacto y qué has probado.

Al terminar, escribe lo que has hecho como README.md (español) y README.en.md (inglés) en una carpeta
<mi-sistema>/claude-code/ siguiendo CONTRIBUTING.md, con los comandos exactos y sin datos personales,
para que pueda compartirlo en el repo.
```

Cuando acabe, abre una terminal nueva y prueba `claude --model opus`.

## Prompt 2: adaptar cualquier guía a tu sistema

Con el Claude Code actual ya funcionando, cambia `<app>` por lo que quieras (por ejemplo `claude-desktop`, `vscode`, `spotify`, `ffmpeg`):

```text
En el repo legacy (https://github.com/BertoProjectt/legacy), lee AGENTS.md, mac-antiguo/README.md
y la guía macos-catalina/<app>/README.md. Está probada en macOS 10.15 Catalina.

Adáptala a mi sistema: comprueba qué pide de verdad la app aquí (LSMinimumSystemVersion, minos, frameworks),
busca la última versión compatible con MI sistema, revisa cada paso de la guía y cambia lo que dependa de Catalina,
copia los scripts a una carpeta nueva antes de modificarlos, verifica firmas, bloquea las actualizaciones automáticas
e instálala. No actualices el sistema ni desactives controles de seguridad.

Al terminar, dime qué ha funcionado y qué no, con los errores exactos, y documéntalo como README.md + README.en.md
en <mi-sistema>/<app>/ siguiendo CONTRIBUTING.md, sin datos personales.
```

¿Una app que no está en el repo? Usa este:

```text
Instala <app> en este ordenador sin actualizar el sistema, siguiendo AGENTS.md del repo
https://github.com/BertoProjectt/legacy: mira qué pide de verdad, busca la última versión que funcione aquí,
comprueba su firma, bloquea las actualizaciones y documenta lo que hagas.
```

## Compartir lo que te funcione

Si Claude Code lo ha conseguido en tu sistema, tendrás una carpeta con la guía en español e inglés. Súbela con un [pull request](https://github.com/BertoProjectt/legacy/pulls) o, si no sabes cómo, abre un [issue](https://github.com/BertoProjectt/legacy/issues) con tu `sw_vers`, el modelo de Mac y lo que pasó. Así la tabla de [qué funciona en cada macOS](../) deja de decir «sin probar».

## Preguntas frecuentes

**¿Por qué no ejecutar directamente los scripts de Catalina?**
Porque cada versión de macOS trae librerías distintas. A Catalina le faltaban unos símbolos concretos; a Big Sur o Monterey les faltarán otros (o menos), y a Mojave más. El script hay que ajustarlo a lo que falta en tu sistema.

**¿Necesito saber programar?**
No. Claude Code hace el trabajo y te explica cada paso. Tú solo tienes que pegar el prompt y aceptar o rechazar lo que te proponga.

**¿Puede romper mi Mac?**
El prompt le prohíbe actualizar el sistema, desactivar SIP o tocar archivos del sistema, y le pide copias de seguridad. Todo se instala en tu carpeta de usuario y se puede deshacer.

**¿Sirve para Linux o Windows?**
El método sí (mirar qué pide la app, buscar la última versión compatible, verificar la firma, bloquear actualizaciones). Las herramientas cambian, y AGENTS.md le indica a Claude Code cuáles usar.

[← Todas las apps por versión de macOS](../)
