#!/usr/bin/env python3
"""Compare a local still, animated image or video with its delivery spec."""
import argparse
from fractions import Fraction
import json
from pathlib import Path
import re
import subprocess
import sys


def positive(value):
    try:
        x = Fraction(value)
        if x > 0:
            return x
    except (ValueError, ZeroDivisionError):
        pass
    raise argparse.ArgumentTypeError("expected a positive number or fraction")


def probe(path, count):
    args = ["ffprobe", "-v", "error", "-protocol_whitelist", "file,pipe",
            "-of", "json", "-show_format", "-show_streams"]
    if count:
        args.append("-count_frames")
    proc = subprocess.run(args + [str(path.resolve())], capture_output=True, text=True, timeout=300)
    if proc.returncode or proc.stderr.strip():
        raise ValueError(proc.stderr.strip()[:500] or "ffprobe failed")
    data = json.loads(proc.stdout)
    videos = [s for s in data["streams"] if s["codec_type"] == "video" and
              not s.get("disposition", {}).get("attached_pic")]
    if not videos:
        raise ValueError("no image or video stream")
    v = videos[0]
    audio = [s["codec_name"] for s in data["streams"] if s["codec_type"] == "audio"]
    rotation = next((s["rotation"] for s in v.get("side_data_list", []) if "rotation" in s),
                    v.get("tags", {}).get("rotate", 0))
    rotation = int(rotation) % 360
    w, h = v["width"], v["height"]
    if rotation in (90, 270):
        w, h = h, w
    fps = v.get("avg_frame_rate", "0/0")
    duration = v.get("duration") or data["format"].get("duration")
    if data["format"].get("format_name", "").endswith("_pipe"):
        fps, duration = "0/0", None
    frames = v.get("nb_read_frames" if count else "nb_frames")
    return dict(width=w, height=h, rotation=rotation, pixelAspect=v.get("sample_aspect_ratio"),
                videoStreams=len(videos), codec=v["codec_name"], audio=audio,
                fps=float(Fraction(fps)) if fps not in ("0/0","N/A") else None,
                duration=float(duration) if duration else None, frames=int(frames) if frames else None,
                frameCountSource="decoded" if count else "metadata",
                format=data["format"].get("format_name"), bytes=path.stat().st_size)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--size", help="expected pixel dimensions after right-angle rotation")
    parser.add_argument("--fps", type=positive)
    parser.add_argument("--seconds", type=positive)
    parser.add_argument("--tolerance", type=positive, help="duration tolerance in seconds, default 0.05")
    parser.add_argument("--frames", type=int, help="required frame count, decodes the stream")
    parser.add_argument("--audio", choices=["yes", "no"])
    parser.add_argument("--codec", help="ffprobe video codec name")
    parser.add_argument("--max-bytes", type=int)
    args = parser.parse_args()
    if args.size and not re.fullmatch(r"[1-9]\d*x[1-9]\d*", args.size):
        parser.error("size must be WIDTHxHEIGHT")
    if any(n is not None and n < 1 for n in (args.frames, args.max_bytes)):
        parser.error("frame and byte limits must be positive")
    report = dict(tool="media-check", file=args.file.name, failures=[], errors=[], checks=[])
    try:
        if not args.file.is_file():
            raise ValueError("input must be a regular local file")
        m = probe(args.file, args.frames is not None)
        report["observed"] = m
        def check(name, expected, actual, compare=lambda a,b:a == b):
            if expected is None:
                return
            report["checks"].append(name)
            if actual is None:
                report["errors"].append(f"Unavailable {name}")
            elif not compare(actual,expected):
                report["failures"].append(f"{name}: expected {expected}, observed {actual}")
        check("size", args.size, f"{m['width']}x{m['height']}")
        check("average fps", args.fps, m["fps"], lambda a,b:abs(a-float(b)) <= .001)
        tolerance = float(args.tolerance or .05)
        check("seconds", args.seconds, m["duration"], lambda a,b:abs(a-float(b)) <= tolerance+1e-9)
        check("frames", args.frames, m["frames"])
        check("audio", args.audio, "yes" if m["audio"] else "no")
        check("codec", args.codec, m["codec"])
        check("max bytes", args.max_bytes, m["bytes"], lambda a,b:a <= b)
        if m["rotation"] not in (0,90,180,270):
            report["errors"].append("Confirm arbitrary rotation manually")
        if not report["checks"]:
            report["errors"].append("Inspection only. No expected properties supplied.")
    except (ValueError, KeyError, OSError, subprocess.TimeoutExpired) as exc:
        report["errors"].append(str(exc))
    print(json.dumps(report,indent=2))
    return 2 if report["errors"] else int(bool(report["failures"]))


if __name__ == "__main__":
    sys.exit(main())
