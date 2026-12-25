# Subtítulos automáticos (Vosk) en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** Subtítulos sin conexión con **Vosk**. Whisper no se instaló en este Mac.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Funciona con **Vosk** (reconocimiento de voz sin conexión). Whisper, faster-whisper y mlx-whisper **no** se instalaron en este Mac Intel con Catalina.

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Fácil |
| Origen | Vosk oficial (pip) y modelos oficiales de alphacephei |
| Seguridad | Bajo: todo funciona sin conexión. |
| Motor | `vosk` (pip) dentro de un entorno virtual con Python 3.14 de MacPorts |
| Modelos | `vosk-model-small-es-0.42` (58 MB), `vosk-model-small-en-us-0.15` (68 MB), `vosk-model-en-us-0.22-lgraph` (204 MB, el bueno) |
| Audio | ffmpeg de MacPorts ([`../ffmpeg`](../ffmpeg/)) |
| Script | [`make_srt.py`](make_srt.py) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## Lo que no funcionó

| Intento | Error |
|---|---|
| `faster-whisper` con el Python del sistema (3.8.2, pip 19.2.3) | `pip._vendor.pytoml.core.TomlError: …/tokenizers/pyproject.toml(60, 1)` (pip demasiado viejo) |
| `faster-whisper` con Python 3.14 (MacPorts) | `ERROR: Failed to build 'av' when getting requirements to build wheel` |
| `--only-binary=:all: av` | `ERROR: No matching distribution found for av` (no hay wheel de `av` para 3.14 en macOS Intel antiguo) |
| `mlx-whisper` | `ResolutionImpossible`: MLX es solo para Apple Silicon (este Mac es `x86_64`) |
| `brew install whisper-cpp` | Homebrew no está instalado |

> Alternativa no probada: crear el entorno con el Python 3.12 de `uv` ([`../uv-python-graphify`](../uv-python-graphify/)), que sí tiene ruedas para más paquetes.

## Paso a paso

```bash
# 1. Entorno aislado (no toca el Python del sistema)
/opt/local/bin/python3.14 -m venv /tmp/whisper-env
/tmp/whisper-env/bin/pip install -q vosk
/tmp/whisper-env/bin/python -c "import vosk; print('ok')"

# 2. Audio a WAV mono 16 kHz
/opt/local/bin/ffmpeg -y -loglevel error -i "video.mp4" -ac 1 -ar 16000 /tmp/audio.wav

# 3. Modelos (elige idioma; el grande en inglés da mucho mejor resultado)
cd /tmp
curl -sL -o vosk-es.zip https://alphacephei.com/vosk/models/vosk-model-small-es-0.42.zip && unzip -q -o vosk-es.zip
curl -sL -o vosk-en.zip https://alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip && unzip -q -o vosk-en.zip
curl -sL -o vosk-en-lg.zip https://alphacephei.com/vosk/models/vosk-model-en-us-0.22-lgraph.zip && unzip -q -o vosk-en-lg.zip

# 4. Transcribir a .srt
/tmp/whisper-env/bin/python make_srt.py /tmp/vosk-model-small-en-us-0.15 /tmp/audio.wav /tmp/en.srt
/tmp/whisper-env/bin/python make_srt.py /tmp/vosk-model-en-us-0.22-lgraph /tmp/audio.wav /tmp/en_lg.srt 0.6 12 60
```

### Consejos

- **Comprueba el idioma.** Con el modelo en español un vídeo en inglés dio 73 palabras sin sentido en 1:47; con el modelo inglés, 119 palabras coherentes.
- El **modelo pequeño** pierde mucho; el `lgraph` (204 MB) mejora bastante. Vosk no pone puntuación y al final puede inventar palabras sueltas ("it it", "the"): revisa el último bloque.
- **Traducción:** se hizo a mano (Claude traduciendo el `.srt` en inglés y manteniendo los tiempos), guardando el resultado como `video ES.srt`.
- **CapCut:** importa el `.srt` desde **Texto → Subtítulos → Importar**.

## Limpieza

Todo queda en `/tmp` (unos 600 MB):

```bash
rm -rf /tmp/whisper-env /tmp/vosk-model-* /tmp/vosk-*.zip /tmp/audio.wav /tmp/en.srt /tmp/en_lg.srt
```

¿Otro macOS? Mira [ffmpeg sin Homebrew en cada macOS antiguo](../../mac-antiguo/ffmpeg/).

## Preguntas frecuentes

**¿Puedo hacer subtítulos automáticos en macOS Catalina sin internet?**
Sí, con Vosk, que reconoce la voz sin conexión. En nuestro MacBook Pro de 2013 con 10.15.7 sacamos archivos .srt con Vosk, el ffmpeg de MacPorts y el script make_srt.py de la guía.

**¿Funciona Whisper en un Mac Intel con Catalina?**
A nosotros no. faster-whisper no pudo compilar sus dependencias con Python 3.8 ni 3.14, mlx-whisper solo va en Apple Silicon y no hay Homebrew para whisper-cpp.

**¿Qué modelo de Vosk uso?**
En inglés, vosk-model-en-us-0.22-lgraph (204 MB), mucho mejor que el pequeño. En español, vosk-model-small-es-0.42. Mira antes el idioma del vídeo: con el modelo equivocado sale un texto sin sentido.
