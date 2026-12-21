#!/usr/bin/env python3
"""Check pairs of solid sRGB colors with the WCAG 2.2 contrast ratio."""
import argparse
import re


def rgb(code):
    value = code[1:] if code.startswith("#") else code
    if len(value) not in (3, 6) or not re.fullmatch(r"[a-fA-F0-9]+", value):
        raise argparse.ArgumentTypeError(f"Expected RGB or RRGGBB hex, got {code!r}")
    if len(value) == 3:
        value = "".join(c * 2 for c in value)
    return tuple(int(value[i:i + 2], 16) / 255 for i in (0, 2, 4))


def linear(channel):
    if channel <= 0.04045:
        return channel / 12.92
    return ((channel + 0.055) / 1.055) ** 2.4


def luminance(color):
    r, g, b = map(linear, color)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    low, high = sorted((luminance(a), luminance(b)))
    return (high + 0.05) / (low + 0.05)


def main():
    parser = argparse.ArgumentParser(description=__doc__, epilog=(
        "Use final opaque colors. Default threshold 4.5 for ordinary text. "
        "Use --minimum 3 for large text or required non-text details. "
        "Exit 1 if any pair falls below the requested threshold."))
    parser.add_argument("foreground", type=rgb)
    parser.add_argument("background", type=rgb, nargs="+")
    parser.add_argument("--minimum", type=float, default=4.5)
    args = parser.parse_args()
    if not 1 <= args.minimum <= 21:
        parser.error("minimum must be between 1 and 21")

    def label(color):
        return "#" + "".join(f"{round(c * 255):02X}" for c in color)

    failed = False
    for bg in args.background:
        ratio = contrast(args.foreground, bg)
        meets = ratio >= args.minimum
        failed |= not meets
        print(f"{label(args.foreground)} on {label(bg)}  {ratio:.5f}:1  "
              f"{'meets' if meets else 'below'} {args.minimum:g}:1")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
