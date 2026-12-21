#!/usr/bin/env python3
"""Check measured design-layer bounds against crop, exclusion and timing constraints."""
import argparse
import json
import math
from pathlib import Path
import sys


def require(ok, message):
    if not ok:
        raise ValueError(message)


def rect(box):
    require(isinstance(box, list) and len(box) == 4 and
            all(type(n) in (float, int) and math.isfinite(n) for n in box) and
            min(box[2:]) > 0, "box must be [left, top, positive width, positive height]")
    x, y, w, h = box
    return (x, y, x + w, y + h)


def inside(a, b):
    return a[0] >= b[0] and a[1] >= b[1] and a[2] <= b[2] and a[3] <= b[3]


def intersects(a, b):
    return all(a[i] < b[i+2] and b[i] < a[i+2] for i in (0, 1))


def check(spec, failures):
    require(isinstance(spec, dict), "expected an object")
    require(not set(spec) - {"size","safe","avoid","layers","frames"}, "unexpected spec key")
    size = spec["size"]
    require(isinstance(size, list) and len(size) == 2, "expected size [width, height]")
    canvas = rect([0, 0] + size)
    safe = rect(spec.get("safe", [0, 0] + size))
    require(inside(safe,canvas), "safe area outside canvas")
    avoid = [rect(box) for box in spec.get("avoid", [])]
    frames = spec.get("frames", 1)
    require(type(frames) is int and frames > 0, "frames must be a positive integer")
    layers = spec["layers"]
    require(isinstance(layers,list) and layers, "no layers")
    items = {}
    for layer in layers:
        require(isinstance(layer, dict) and not set(layer) - {"id","box","span","minFrames","separate"},
                "unexpected layer or key")
        name, box = layer["id"], rect(layer["box"])
        require(isinstance(name,str) and name.strip() and name not in items, "invalid or duplicate layer id")
        start, end = layer.get("span", [0,frames])
        minimum = layer.get("minFrames", 1)
        require(all(type(n) is int for n in (start,end,minimum)) and minimum > 0 and end > start,
                "invalid frame interval or minimum")
        if start < 0 or end > frames:
            failures.append(f"{name} outside timeline")
        if end - start < minimum:
            failures.append(f"{name} holds {end-start} frames, needs {minimum}")
        if not inside(box,safe):
            failures.append(f"{name} outside safe area")
        for i, mask in enumerate(avoid):
            if intersects(box,mask):
                failures.append(f"{name} overlaps exclusion {i+1}")
        items[name] = (box,start,end)
    for layer in layers:
        name = layer["id"]
        box,start,end = items[name]
        peers = layer.get("separate", [])
        require(isinstance(peers,list), "separate must be an array of layer IDs")
        for peer in peers:
            require(peer in items and peer != name, "unknown or self-referencing peer")
            other,a,b = items[peer]
            if start < b and a < end and intersects(box,other):
                failures.append(f"{name} overlaps {peer} during frames [{max(start,a)}, {min(end,b)})")
    return len(items)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("spec", type=Path)
    args = parser.parse_args()
    report = dict(tool="layout-check", failures=[], errors=[])
    try:
        report["layers"] = check(json.loads(args.spec.read_text(encoding="utf-8")), report["failures"])
    except (ValueError, KeyError, TypeError, OSError, OverflowError) as exc:
        report["errors"].append(str(exc))
    print(json.dumps(report,indent=2))
    sys.exit(2 if report["errors"] else int(bool(report["failures"])))
