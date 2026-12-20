"""Siapkan WAV mono 48 kHz per adegan dari rekaman lokal yang sudah disetujui."""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path)
    parser.add_argument("takes", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if args.output.exists():
        parser.error("Pilih folder WAV baru.")
    project = json.loads(args.project.read_text(encoding="utf-8"))
    limit = project["slots"] - 0.8
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".voice-", dir=args.output.parent) as stage:
        ready = Path(stage) / "wav"
        ready.mkdir()
        for index, _ in enumerate(project["scenes"], start=1):
            label = f"{index:02}"
            candidates = (args.takes / f"{label}.{suffix}" for suffix in ("wav", "mp3", "m4a", "ogg"))
            source = next((path for path in candidates if path.is_file()), None)
            if source is None:
                parser.error(f"Rekaman {label} belum ada.")
            result = ready / f"{label}.wav"
            subprocess.run([
                "ffmpeg", "-nostdin", "-v", "error", "-protocol_whitelist", "file",
                "-i", str(source.resolve()), "-map", "0:a:0", "-ac", "1", "-ar", "48000", str(result),
            ], check=True)
            measured = subprocess.check_output([
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=nw=1:nk=1", str(result),
            ], text=True)
            seconds = float(measured)
            if not 0 < seconds <= limit:
                parser.error(f"Rekaman {label}: {seconds:.2f} detik, batas {limit:.1f} detik.")
            print(f"{label}: {seconds:.2f} detik")
        ready.rename(args.output)
    print(f"Siap: --voice natural --voice-dir {args.output}")


if __name__ == "__main__":
    main()
