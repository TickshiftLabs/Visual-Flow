"""Makes the AVIF version of every screenshot the landing page and the README show, and of the README's demo
animation: x.avif beside x.png or x.gif, a quarter of the bytes or less. The landing page offers them through the Picture
component, the README through <picture>; both keep the original as the fallback (e2e/landing.spec.ts and
docs/__tests__/readme-images.test.ts check this). A file is only redone when its original is newer.
The video posters, the share picture (public/opengraph-image.png) and the icons are left alone: posters and link
previews take one file with no fallback.
Run from the repository:  python3 scripts/make-avif.py   (needs Pillow with AVIF, and ffmpeg with SVT-AV1)"""
import pathlib, re, subprocess
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUALITY = 70     # screenshots of an interface: high enough that small text stays crisp

used = {ROOT / 'public/demos' / f for f in ('graph-closeup.png',) + tuple('view-%s%s.png' % (v, t) for v in ('graph', 'tree', '3d') for t in ('', '-tall'))}
used |= {ROOT / m for m in re.findall(r'<img[^>]*src="((?:docs|public)/[^"]+\.(?:png|gif))"', (ROOT / 'README.md').read_text())}
for original in sorted(used):
    avif = original.with_suffix('.avif')
    if avif.exists() and avif.stat().st_mtime >= original.stat().st_mtime:
        print('up to date  ', avif.relative_to(ROOT)); continue
    if original.suffix == '.gif':       # an animation: AV1 keeps every frame and its timing
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(original), '-c:v', 'libsvtav1', '-crf', '30', '-preset', '6',
                        '-pix_fmt', 'yuv420p', '-f', 'avif', str(avif)], check=True, stderr=subprocess.DEVNULL)
    else:
        Image.open(original).convert('RGB').save(avif, 'AVIF', quality=QUALITY, speed=4)
    print('wrote %-36s %4d KB (was %d KB)' % (avif.relative_to(ROOT), avif.stat().st_size // 1024, original.stat().st_size // 1024))
