#!/usr/bin/env python3
"""Frame-by-frame review sheet: for every shot, frames from the video next to the narration spoken
at that moment (German + Portuguese translation).
usage: python3 revisao.py VIDEO --lines lines.txt --timing timing.json [--pt lines_pt.txt] [--shots shots.json] --out DIR
  lines.txt   one narration sentence per line (as sent to the TTS)
  timing.json {"starts": [...], "durs": [...]}  start/duration in seconds of each line
  lines_pt    same lines translated to Portuguese (optional)
  shots.json  [[name, start_s], ...] shot list; without it cuts are detected with ffmpeg
Writes DIR/revisao-NN.png (6 shots per page) and DIR/revisao.md (one row per shot, to fill in)."""
import argparse, json, os, subprocess, textwrap
from PIL import Image, ImageDraw, ImageFont
a = argparse.ArgumentParser(); a.add_argument('video'); a.add_argument('--lines', required=True); a.add_argument('--timing', required=True)
a.add_argument('--pt'); a.add_argument('--shots'); a.add_argument('--out', required=True); o = a.parse_args()
os.makedirs(o.out, exist_ok=True)
de = [l.strip() for l in open(o.lines, encoding='utf-8') if l.strip()]
pt = [l.strip() for l in open(o.pt, encoding='utf-8') if l.strip()] if o.pt else [''] * len(de)
tm = json.load(open(o.timing)); st, du = tm['starts'], tm['durs']
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o.video]))
if o.shots:
    shots = [(n, float(t)) for n, t in json.load(open(o.shots))]
else:  # detect hard cuts
    r = subprocess.run(['ffmpeg', '-i', o.video, '-vf', "select='gt(scene,0.3)',showinfo", '-f', 'null', '-'], capture_output=True, text=True).stderr
    cuts = [0.0] + [float(x.split('pts_time:')[1].split()[0]) for x in r.splitlines() if 'pts_time:' in x]
    shots = [(f'Cena {i + 1}', t) for i, t in enumerate(cuts)]
def fmt(t): return f'{int(t // 60)}:{t % 60:04.1f}'
F = '/usr/share/fonts/truetype/dejavu/'
fb, fr, fi = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 26), ImageFont.truetype(F + 'DejaVuSans.ttf', 24), ImageFont.truetype(F + 'DejaVuSerif-Italic.ttf', 23) if os.path.exists(F + 'DejaVuSerif-Italic.ttf') else ImageFont.truetype(F + 'DejaVuSans.ttf', 23)
rows, md = [], ['| # | Tempo | Cena | Narração (DE) | Tradução (PT) | Bate? | Problema / ajuste |', '|---|---|---|---|---|---|---|']
TW, TH = 420, 236
for i, (name, t0) in enumerate(shots):
    t1 = shots[i + 1][1] if i + 1 < len(shots) else dur
    said = [k for k in range(len(de)) if st[k] < t1 and st[k] + du[k] > t0]
    frames = []
    for j, f in enumerate([0.15, 0.5, 0.85]):
        p = os.path.join(o.out, f'_s{i:02d}_{j}.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t0 + (t1 - t0) * f), '-i', o.video, '-frames:v', '1', '-vf', f'scale={TW}:{TH}', '-y', p])
        frames.append(Image.open(p).convert('RGB')); os.remove(p)
    rows.append((i, name, t0, t1, said, frames))
    md.append(f"| {i + 1} | {fmt(t0)}–{fmt(t1)} | {name} | {' / '.join(de[k] for k in said) or '—'} | {' / '.join(pt[k] for k in said) or '—'} |  |  |")
open(os.path.join(o.out, 'revisao.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
PER = 6
for page in range(0, len(rows), PER):
    W, RH = 3 * TW + 30 + 760, TH + 30
    img = Image.new('RGB', (W, RH * len(rows[page:page + PER]) + 10), '#f4efe4'); d = ImageDraw.Draw(img)
    for r, (i, name, t0, t1, said, frames) in enumerate(rows[page:page + PER]):
        y = 10 + r * RH
        for j, fimg in enumerate(frames): img.paste(fimg, (10 + j * (TW + 5), y))
        x = 3 * TW + 30
        d.text((x, y), f'{i + 1}. {name}   {fmt(t0)}–{fmt(t1)}', font=fb, fill='#1f1a1d')
        yy = y + 38
        for k in said:
            for line in textwrap.wrap('DE: ' + de[k], 54): d.text((x, yy), line, font=fr, fill='#1f1a1d'); yy += 28
            if pt[k]:
                for line in textwrap.wrap('PT: ' + pt[k], 56): d.text((x, yy), line, font=fi, fill='#6a4a2a'); yy += 27
            yy += 6
        if not said: d.text((x, yy), '(sem narração)', font=fi, fill='#888')
        d.line((10, y + RH - 12, W - 10, y + RH - 12), fill='#c8bc9f', width=2)
    img.save(os.path.join(o.out, f'revisao-{page // PER + 1:02d}.png'))
print(f'{len(rows)} cenas -> {o.out}')
