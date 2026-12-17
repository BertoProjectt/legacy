# Transcribe un WAV mono de 16 kHz con Vosk y genera un .srt agrupando palabras en bloques cortos.
# Uso: python make_srt.py <modelo_vosk> <audio.wav> <salida.srt> [hueco_seg] [max_palabras] [max_caracteres]
# Valores usados: modelo pequeño -> 0.7 8 42 · modelo grande (lgraph) -> 0.6 12 60
import json
import sys
import wave

from vosk import KaldiRecognizer, Model, SetLogLevel

model_dir, wav_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
GAP = float(sys.argv[4]) if len(sys.argv) > 4 else 0.7
MAX_WORDS = int(sys.argv[5]) if len(sys.argv) > 5 else 8
MAX_CHARS = int(sys.argv[6]) if len(sys.argv) > 6 else 42

SetLogLevel(-1)
wf = wave.open(wav_path, "rb")
rec = KaldiRecognizer(Model(model_dir), wf.getframerate())
rec.SetWords(True)
words = []
while True:
    data = wf.readframes(4000)
    if not data:
        break
    if rec.AcceptWaveform(data):
        words += json.loads(rec.Result()).get("result", [])
words += json.loads(rec.FinalResult()).get("result", [])


def ts(t):
    h, m = int(t // 3600), int(t % 3600 // 60)
    s, ms = int(t % 60), int(round((t - int(t)) * 1000))
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


blocks, cur = [], []
for w in words:
    if cur:
        gap = w["start"] - cur[-1]["end"]
        text_len = len(" ".join(x["word"] for x in cur + [w]))
        if gap > GAP or len(cur) >= MAX_WORDS or text_len > MAX_CHARS:
            blocks.append(cur)
            cur = []
    cur.append(w)
if cur:
    blocks.append(cur)

with open(out_path, "w", encoding="utf-8") as f:
    for i, b in enumerate(blocks, 1):
        f.write(f"{i}\n{ts(b[0]['start'])} --> {ts(b[-1]['end'])}\n{' '.join(x['word'] for x in b)}\n\n")
print(len(words), "palabras,", len(blocks), "bloques")
