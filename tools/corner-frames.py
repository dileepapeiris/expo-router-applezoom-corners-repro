#!/usr/bin/env python3
"""Count the frames of a simulator recording where the dark destination is at full size
but the top corners still show the light list screen.

usage: python3 tools/corner-frames.py media/zoom-with-target.mp4
Needs ffmpeg and ffprobe. The recording must be 1206 px wide (iPhone 17 Pro, 3x).
"""
import subprocess
import sys
import tempfile

W, H = 1206, 300
DARK = 90

video = sys.argv[1]
with tempfile.NamedTemporaryFile(suffix='.gray') as raw:
    subprocess.run(['ffmpeg', '-v', 'fatal', '-y', '-i', video, '-fps_mode', 'passthrough',
                    '-vf', f'crop={W}:{H}:0:0', '-f', 'rawvideo', '-pix_fmt', 'gray', raw.name], check=True)
    gray = open(raw.name, 'rb').read()
pts = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'frame=pts_time',
                      '-of', 'csv=p=0', video], capture_output=True, text=True, check=True).stdout
pts = [float(line.strip().rstrip(',')) for line in pts.splitlines() if line.strip()]


def px(f, x, y):
    return gray[f * W * H + y * W + x]


def mean(f, x0, x1, y0, y1):
    return sum(px(f, x, y) for x in range(x0, x1) for y in range(y0, y1)) / ((x1 - x0) * (y1 - y0))


rounded = []
first_full = None
for f in range(len(gray) // (W * H)):
    top_row = all(px(f, x, 2) < DARK for x in (300, 400, 800, 900))
    edges = px(f, 3, 250) < DARK and px(f, W - 4, 250) < DARK
    if not (top_row and edges):
        continue
    first_full = first_full if first_full is not None else pts[f]
    corners = max(mean(f, 0, 12, 0, 12), mean(f, W - 12, W, 0, 12))
    if corners > 150:
        rounded.append(f)

if not rounded:
    print('no frame is both full size and rounded')
    sys.exit(0)
span = pts[rounded[-1]] - pts[rounded[0]]
intercept = next((x for x in range(W // 2) if px(rounded[-1], x, 0) < DARK), 0)
print(f'first full-size frame at {first_full:.3f}s')
print(f'rounded at full size: {len(rounded)} frames, {span:.3f}s '
      f'({pts[rounded[0]]:.3f}s to {pts[rounded[-1]]:.3f}s)')
print(f'corner intercept on the last rounded frame: {intercept} px = {intercept / 3:.0f} pt')
