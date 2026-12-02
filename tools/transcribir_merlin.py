"""Transcribe los videos de Merlín (privados) con faster-whisper en CPU.
Uso: python -I tools/transcribir_merlin.py <carpeta_videos> <carpeta_salida> [modelo]
Deduplica por tamaño, prioriza respiratorio → cardio → resto. Salida .txt con marcas [mm:ss]."""
import os, sys, subprocess
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
model_name = sys.argv[3] if len(sys.argv) > 3 else "small"
prio = ["asma","epoc","derrame","neumon","atelect","neumot","respirat","insuficiencia card","hipertension","valvulo","motivos de consulta cardio","signos vitales","semiologia hc"]
seen, files = set(), []
for f in sorted(os.listdir(src)):
    p = os.path.join(src, f); sz = os.path.getsize(p)
    if sz in seen: continue
    seen.add(sz); files.append(f)
def rank(f):
    l = f.lower()
    for i, k in enumerate(prio):
        if k in l: return i
    return 99
files.sort(key=lambda f: (rank(f), f.lower()))
os.makedirs(os.path.join(out, "audio"), exist_ok=True); os.makedirs(os.path.join(out, "txt"), exist_ok=True)
m = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=12)
for f in files:
    base = os.path.splitext(f)[0]
    txt = os.path.join(out, "txt", base + ".txt")
    if os.path.exists(txt): continue
    wav = os.path.join(out, "audio", base + ".wav")
    if not os.path.exists(wav):
        subprocess.run(["ffmpeg","-v","error","-y","-i",os.path.join(src,f),"-vn","-ac","1","-ar","16000",wav], check=True)
    segs, info = m.transcribe(wav, language="es", beam_size=1, vad_filter=True,
        initial_prompt="Clase de semiología médica: asma, EPOC, espirometría, VEF1, derrame pleural, neumonía, auscultación, soplo, insuficiencia cardíaca.")
    with open(txt + ".part", "w", encoding="utf-8") as fh:
        for s in segs:
            fh.write(f"[{int(s.start//60):02d}:{int(s.start%60):02d}] {s.text.strip()}\n"); fh.flush()
    os.replace(txt + ".part", txt)
    print("OK", f, flush=True)
