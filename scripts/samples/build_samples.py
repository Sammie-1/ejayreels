"""Turn chosen downloads into site clips and covers.

Usage: python -I build_samples.py <download-dir> <site-dir> <spec-file>
Spec lines:  Extractor|id|cover_seconds[|start_seconds]
Clips of 50 seconds or less are kept whole (see WHOLE_MAX); longer ones become a 30 second excerpt with a fade.
Sound is always kept.
"""
import subprocess
import sys
from pathlib import Path

FF = "C:/Users/HP/AppData/Roaming/Python/Python311/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe"
src, site, spec = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
force = "--force" in sys.argv
WHOLE_MAX = 65.0
EXCERPT = 30.0


def probe(path: Path) -> tuple[float, float]:
    r = subprocess.run([FF, "-hide_banner", "-i", str(path)], capture_output=True, text=True, errors="replace")
    dur, rate = 0.0, 0.0
    for line in r.stderr.splitlines():
        if "Duration:" in line:
            h, m, s = line.split("Duration:")[1].split(",")[0].strip().split(":")
            dur = int(h) * 3600 + int(m) * 60 + float(s)
            if "bitrate:" in line:
                rate = float(line.split("bitrate:")[1].strip().split(" ")[0])
    return dur, rate


for line in spec.read_text(encoding="utf-8").splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    parts = line.split("|")
    key, vid, cover_at = parts[0], parts[1], float(parts[2])
    start = float(parts[3]) if len(parts) > 3 and parts[3] else 0.0
    f = src / f"{key}_{vid}.mp4"
    if not f.exists():
        print("MISSING", f.name)
        continue
    dur, rate = probe(f)
    clip = site / "public" / "clips" / f"{vid}.mp4"
    cover = site / "public" / "covers" / f"{vid}.webp"

    if force or not cover.exists():
        subprocess.run(
            [FF, "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{cover_at:.2f}", "-i", str(f), "-frames:v", "1",
             "-vf", "scale=576:1024:force_original_aspect_ratio=increase,crop=576:1024", "-c:v", "libwebp", "-quality", "72", str(cover)],
            check=False,
        )

    excerpt = dur > WHOLE_MAX
    if force or not clip.exists():
        if not excerpt and key == "TikTok" and rate and rate < 1100:
            cmd = [FF, "-hide_banner", "-loglevel", "error", "-y", "-i", str(f), "-c", "copy", "-movflags", "+faststart", str(clip)]
        else:
            length = EXCERPT if excerpt else dur
            vf = "scale=576:1024:force_original_aspect_ratio=increase,crop=576:1024"
            af = "anull"
            if excerpt:
                vf += f",fade=t=out:st={length - 0.8:.2f}:d=0.8"
                af = f"afade=t=out:st={length - 1.5:.2f}:d=1.5"
            cmd = [FF, "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{start:.2f}", "-i", str(f), "-t", f"{length:.2f}",
                   "-vf", vf, "-af", af, "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-maxrate", "800k", "-bufsize", "1600k",
                   "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-ac", "2", "-movflags", "+faststart", str(clip)]
        subprocess.run(cmd, check=False)
    size = clip.stat().st_size // 1024 if clip.exists() else -1
    print(f"{key} {vid} src={dur:.0f}s {'EXCERPT' if excerpt else 'whole'} -> {size}KB cover={'ok' if cover.exists() else 'NO'}")
