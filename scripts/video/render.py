#!/usr/bin/env python3
"""Render narrated explainer videos for indiaspora.ch.
Usage: python3 scripts/video/render.py [slug ...]   (run from repo root)
Needs: ffmpeg, edge-tts (set EDGE_TTS env var to its path)."""
import json, os, re, subprocess, sys, textwrap
ROOT = os.getcwd()
TTS = os.environ.get("EDGE_TTS", "edge-tts")
WORK = os.environ.get("VIDEO_WORK", "/tmp/indiaspora-video")
OUT = os.path.join(ROOT, "public/videos")
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
GOLD, CREAM, DARK = "0xD4B47A", "0xF5EDE0", "0x140f0a"
FPS, TITLE_S, END_S = 25, 3.0, 3.5

def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode())

def esc(s):
    return s.replace("\\", "\\\\").replace(":", "\\:").replace("'", "’").replace(",", "\\,").replace("%", "\\%")

def card(path, lines, sub, secs):
    y0 = 330 if len(lines) > 1 else 350
    dt = "".join(f"drawtext=fontfile={SERIF_B}:text='{esc(l)}':fontcolor={GOLD}:fontsize=52:x=(w-text_w)/2:y={y0 + k*68}," for k, l in enumerate(lines))
    vf = (f"[1:v]scale=-1:150[lg];[0:v][lg]overlay=(W-w)/2:120,{dt}"
          f"drawbox=x=(iw-160)/2:y=ih-170:w=160:h=2:color={GOLD}@0.8:t=fill,"
          f"drawtext=fontfile={SERIF}:text='{esc(sub)}':fontcolor={CREAM}:fontsize=30:x=(w-text_w)/2:y=h-140,"
          f"fade=in:0:12,fade=out:st={secs-0.5}:d=0.5,format=yuv420p")
    run(["ffmpeg", "-y", "-f", "lavfi", "-i", f"color=c={DARK}:s=1280x720:r={FPS}:d={secs}", "-i", os.path.join(ROOT, "public/logo.png"),
         "-filter_complex", vf, "-t", str(secs), "-c:v", "libx264", "-preset", "medium", "-crf", "20", path])

def scene(path, img, cap, secs, i):
    n = int(secs * FPS)
    zin = i % 2 == 0
    z = f"1.0+0.10*on/{n}" if zin else f"1.10-0.10*on/{n}"
    x = "iw/2-(iw/zoom/2)" if i % 3 else f"(iw-iw/zoom)*on/{n}"
    vf = (f"scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,"
          f"zoompan=z='{z}':x='{x}':y='ih/2-(ih/zoom/2)':d={n}:s=1280x720:fps={FPS},"
          f"drawbox=x=0:y=ih-118:w=iw:h=118:color=0x140f0a@0.62:t=fill,"
          f"drawbox=x=60:y=ih-88:w=4:h=58:color={GOLD}:t=fill,"
          f"drawtext=fontfile={SERIF_B}:text='{esc(cap)}':fontcolor={CREAM}:fontsize=36:x=82:y=h-82,"
          f"drawtext=fontfile={SERIF}:text='indiaspora.ch':fontcolor={GOLD}@0.85:fontsize=20:x=w-tw-40:y=h-62,"
          f"fade=in:0:10,fade=out:st={secs-0.4}:d=0.4,format=yuv420p")
    run(["ffmpeg", "-y", "-loop", "1", "-i", os.path.join(ROOT, img), "-vf", vf, "-frames:v", str(n), "-c:v", "libx264", "-preset", "medium", "-crf", "20", path])

def srt_cues(f, off):
    out = []
    for b in re.split(r"\n\s*\n", open(f, encoding="utf-8").read().strip()):
        ls = b.strip().splitlines()
        if len(ls) < 3: continue
        a, c = [t.strip() for t in ls[1].split("-->")]
        def s(t):
            h, m, r = t.replace(",", ".").split(":"); return int(h)*3600 + int(m)*60 + float(r)
        out.append((s(a)+off, s(c)+off, " ".join(ls[2:])))
    return out

def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"

def build(v):
    slug = v["slug"]; w = os.path.join(WORK, slug); os.makedirs(w, exist_ok=True)
    clips, auds, cues, t = [], [], [], TITLE_S
    title_lines = textwrap.wrap(v["title"], 30)
    card(f"{w}/title.mp4", title_lines, "A guide by indiaspora.ch", TITLE_S); clips.append(f"{w}/title.mp4")
    auds.append(("sil", TITLE_S))
    for i, s in enumerate(v["scenes"]):
        mp3, srt = f"{w}/s{i}.mp3", f"{w}/s{i}.srt"
        if not os.path.exists(mp3):
            run([TTS, "--voice", v["voice"], "--rate=+0%", "--text", s["text"], "--write-media", mp3, "--write-subtitles", srt])
        a = dur(mp3); secs = round(a + 0.6, 2)
        cues += srt_cues(srt, t + 0.2)
        scene(f"{w}/c{i}.mp4", s["img"], s["cap"], secs, i); clips.append(f"{w}/c{i}.mp4")
        auds.append((mp3, secs)); t += secs
    card(f"{w}/end.mp4", ["More at indiaspora.ch"], "Guides for Indians in Switzerland", END_S); clips.append(f"{w}/end.mp4")
    auds.append(("sil", END_S)); total = t + END_S
    open(f"{w}/v.txt", "w").write("".join(f"file '{c}'\n" for c in clips))
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", f"{w}/v.txt", "-c", "copy", f"{w}/video.mp4"])
    # audio track
    ins, fl = [], []
    for k, (src, secs) in enumerate(auds):
        if src == "sil":
            ins += ["-f", "lavfi", "-t", str(secs), "-i", "anullsrc=r=24000:cl=mono"]
            fl.append(f"[{k}:a]aresample=24000,aformat=channel_layouts=mono[a{k}]")
        else:
            ins += ["-i", src]
            fl.append(f"[{k}:a]aresample=24000,aformat=channel_layouts=mono,adelay=200,apad,atrim=0:{secs}[a{k}]")
    fl.append("".join(f"[a{k}]" for k in range(len(auds))) + f"concat=n={len(auds)}:v=0:a=1[out]")
    run(["ffmpeg", "-y", *ins, "-filter_complex", ";".join(fl), "-map", "[out]", "-c:a", "aac", "-b:a", "64k", f"{w}/audio.m4a"])
    os.makedirs(OUT, exist_ok=True)
    mp4 = f"{OUT}/{slug}.mp4"
    run(["ffmpeg", "-y", "-i", f"{w}/video.mp4", "-i", f"{w}/audio.m4a", "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "slow",
         "-crf", "27", "-maxrate", "700k", "-bufsize", "1400k", "-profile:v", "high", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", "-shortest", mp4])
    run(["ffmpeg", "-y", "-ss", str(TITLE_S + 1.5), "-i", mp4, "-frames:v", "1", "-q:v", "3", f"{OUT}/{slug}.jpg"])
    with open(f"{OUT}/{slug}.en.vtt", "w", encoding="utf-8") as f:
        f.write("WEBVTT\n\n" + "".join(f"{n+1}\n{ts(a)} --> {ts(b)}\n{x}\n\n" for n, (a, b, x) in enumerate(cues)))
    with open(f"{OUT}/{slug}.txt", "w", encoding="utf-8") as f:
        f.write(v["title"] + "\n\n" + "\n\n".join(s["text"] for s in v["scenes"]) + "\n")
    print(slug, round(total, 1), "s", os.path.getsize(mp4) // 1024, "KB")

if __name__ == "__main__":
    vids = json.load(open(os.path.join(ROOT, "scripts/video/videos.json")))
    want = sys.argv[1:]
    for v in vids:
        if not want or v["slug"] in want: build(v)
