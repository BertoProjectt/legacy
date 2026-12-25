# Contribuir · Contributing

¿Has conseguido que una app moderna funcione en un sistema antiguo? Añádela.
Got a modern app running on an old system? Add it.

1. Crea la carpeta `<sistema>/<app>/` (por ejemplo `macos-catalina/obs/` o `educaandos/claude-code/`).
2. Escribe `README.md` (español) y `README.en.md` (inglés) con la plantilla de abajo. *Write `README.md` (Spanish) and `README.en.md` (English) using the template below.*
3. Añade los scripts exactos que usaste, con rutas genéricas (`$HOME`) y **sin datos personales**.
4. Añade la app a la tabla de `<sistema>/README.md`, `<sistema>/README.en.md`, `README.md` y `README.es.md`.
5. Abre un pull request indicando sistema, versión y modelo de equipo.

Reglas: nada de actualizar el sistema como "solución", nada de saltarse controles de seguridad (SIP, firmas, claves de hardware), nada de binarios de origen dudoso. Documenta también lo que **no** funcionó y los mensajes de error exactos.

## Plantilla

````markdown
# <App> en <sistema y versión>

> **Estado: ✅ funciona / ⚠️ parcial / ❌ no se pudo.** Una frase corta con el resultado (dos líneas como mucho).

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Aquí, lo que haga falta explicar con más calma.

| Ficha | |
|---|---|
| Estado | ✅ Funciona / ⚠️ Parcial / ❌ No funcionó / 📚 Referencia |
| Dificultad | Fácil / Media / Reconstrucción (y si hace falta firma ad-hoc o dylibs puente) |
| Origen | Binario oficial / versión antigua oficial / reconstrucción propia / terceros |
| Seguridad | Qué riesgo tiene usarlo (sin parches, firma ad-hoc, puede bloquearse…) |
| Versión que funciona | |
| No funciona | |
| Scripts | |
| Probado en | Modelo · sistema y versión · mes y año |

</details>

## El problema
Mensajes de error exactos (en bloque de código).

## La solución
Idea general en 2–4 líneas.

## Paso a paso
```bash
# comandos exactos
```

## Problemas que nos encontramos
| Síntoma | Causa | Solución |
|---|---|---|

## Qué puede romperlo
## Revertir
## Cómo llegamos aquí (intentos fallidos)
## Fuentes
````
