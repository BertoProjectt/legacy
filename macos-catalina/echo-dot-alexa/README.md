# Echo Dot / Alexa con un Mac con Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** Dos formas de sacar el sonido del Mac por un Echo Dot.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Fácil |
| Origen | Spotify Connect y Bluetooth, oficiales |
| Seguridad | Sin riesgos añadidos. |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## 1. Spotify Connect (la mejor para música)

Con [Spotify 1.2.37.701](../spotify/) instalado:

1. Inicia sesión en Spotify en el Mac.
2. App **Alexa** del móvil → Ajustes → Música y pódcasts → **vincular Spotify** → servicio predeterminado.
3. En Spotify del Mac, botón **Dispositivos** → elige el Echo. O di "Alexa, pon … en Spotify".

El sonido va directo de internet al Echo: el Mac solo hace de mando.

## 2. Bluetooth (para cualquier sonido: YouTube, vídeos…)

Que el Echo Dot esté **emparejado por Bluetooth** no basta: el Mac sigue usando sus altavoces hasta que cambies la salida.

1. **Preferencias del Sistema → Sonido → Salida → Echo Dot.**
2. Atajo: mantén **Option** y haz clic en el icono de volumen de la barra de menús → elige el Echo Dot.
3. Si no aparece: desconecta el Bluetooth del Echo en la app Alexa o en el Mac y vuelve a conectarlo. El Echo Dot **solo mantiene una conexión Bluetooth a la vez**: si el móvil está conectado, el Mac no podrá.
4. Si conecta pero no suena: sube el volumen del Echo y comprueba que no está en una llamada.

¿Otro macOS? Mira [la última versión de Spotify para cada macOS](../../mac-antiguo/spotify/).

## Preguntas frecuentes

**¿Puedo poner música del Mac con Catalina en un Echo Dot?**
Sí, de dos formas. Con Spotify Connect, usando Spotify 1.2.37.701 en el Mac y el Echo como dispositivo. O por Bluetooth, eligiendo Echo Dot como salida de sonido en Preferencias del Sistema › Sonido.

**Mi Echo Dot se conecta por Bluetooth pero no suena. ¿Qué hago?**
Emparejarlo no basta: elige Echo Dot en Preferencias del Sistema › Sonido › Salida, o mantén Option y haz clic en el icono del volumen. Si sigue sin sonar, sube el volumen del propio Echo.

**¿Por qué el Echo Dot no se conecta al Mac?**
Un Echo Dot solo mantiene una conexión Bluetooth a la vez. Desconecta antes el móvil y luego conecta el Mac.
