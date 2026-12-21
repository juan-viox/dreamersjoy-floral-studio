#!/usr/bin/env python3
"""
Bring the palette images onto one studio look -- without restyling them.

Usage:  python3 tools/match-palette-images.py <src-dir> <dest-dir>

The set was rendered at different exposures, wall colours and contrast
(background luma 117-183, R-B cast -2 to -48, stdev 26-60), so side by side
the arrangements read as separate shoots rather than one collection. Re-run
this on a new season's renders to fold them into the same look.

Three things this got wrong before, each fixed here:

  * A wall-sampled white balance at full strength pushed Dusty Romantic's
    burgundy to magenta, and an unclamped contrast solve crushed Soft
    Garden's foliage to black. Hence TARGET_RB, CURVE_CLAMP, WB_CLAMP.
  * A true black point plus a mid-range wall read dim and heavy on a site
    this light.
  * Lifting the shadows to fix that was worse: it floated the black floor
    (Citrus Sculptural's darkest 1% went from 53 to 90, so nothing in frame
    was dark at all) and the images looked like a dirty lens. That lift was
    veiling glare, which is the actual optics of a dirty lens.

Brightness and black depth are independent, so the fix is to set both
explicitly rather than trading one against the other:

  1. sample the wall band above the arrangement (y 3-12%, full width)
  2. white balance, solved per image so every wall lands on TARGET_RB
  3. contrast curve, solved to TARGET_SD and hard-clamped at CURVE_CLAMP
  4. levels LAST: one linear map that puts the darkest tones on TARGET_BLACK
     and the wall on TARGET_BG at the same time
  5. soft highlight rolloff, so a bright wall never clips flat

Step 4 has to come last. Earlier versions set the black point and then
applied an exposure gain, which multiplied the floor straight back up.
Steps 3 and 4 still disturb each other, so they alternate until they settle.

No hue remap and no saturation push: the palettes stay the palettes. The
printed "flowers drift" column is a guard -- it samples the arrangement box,
so a large number there is worth eyeballing before shipping.

TARGET_BG, TARGET_SD and TARGET_BLACK can be overridden from the
environment to sweep a look before committing to one.
"""
import os

import numpy as np
from PIL import Image

TARGET_BG = float(os.environ.get('TARGET_BG', 196.0))      # wall luma
TARGET_SD = float(os.environ.get('TARGET_SD', 44.0))       # contrast
TARGET_BLACK = float(os.environ.get('TARGET_BLACK', 6.0))  # where BLACK_P lands
BLACK_P = 0.001      # the darkest 0.1% of pixels define "black"
TARGET_RB = -5.0     # wall R-B: a whisper cool, the same whisper in every frame
CURVE_CLAMP = 0.36   # hard cap on the contrast curve, either direction
WB_CLAMP = 1.10      # hard cap on how much cast removal is allowed
WALL_TINT = 0.036    # linear R/B split that lands the wall on TARGET_RB in sRGB
KNEE = 0.88          # highlights above this roll off instead of clipping

FILES = os.environ.get('FILES', '').split() or [
    'winter-%s-%s.webp' % (p, s)
    for p in ('softgarden', 'dustyromantic', 'citrussculptural')
    for s in ('petite', 'signature', 'statement')
]


def srgb_to_lin(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)


def lin_to_srgb(x):
    x = np.clip(x, 0.0, 1.0)
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - 0.055)


def luma(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def scurve(x, k):
    if abs(k) < 1e-6:
        return x
    return np.clip(x + k * (x - 0.5) * (1.0 - np.abs(2.0 * x - 1.0)) * 1.6, 0, 1)


def rolloff(y):
    """Compress above KNEE instead of clipping, so a bright wall keeps detail."""
    hi = y > KNEE
    y = y.copy()
    y[hi] = KNEE + (1.0 - KNEE) * np.tanh((y[hi] - KNEE) / (1.0 - KNEE))
    return np.clip(y, 0, 1)


def levels(rgb, black_in, scale):
    return rolloff((rgb - black_in) * scale)


def solve(f, lo, hi, target, iters=20):
    """Bisect f -> target over [lo, hi], whichever way f runs.

    f is monotonic in each use here, but its DIRECTION varies by image: a cool
    wall needs white-balance strength raised to reach the target, a warm one
    needs it lowered. Assuming one direction silently pinned half the set to a
    clamp instead of solving, so work out the orientation from the endpoints.
    """
    flo, fhi = f(lo), f(hi)
    if flo <= fhi:
        if target <= flo:
            return lo
        if target >= fhi:
            return hi
        for _ in range(iters):
            mid = (lo + hi) / 2.0
            if f(mid) < target:
                lo = mid
            else:
                hi = mid
    else:
        if target >= flo:
            return lo
        if target <= fhi:
            return hi
        for _ in range(iters):
            mid = (lo + hi) / 2.0
            if f(mid) > target:
                lo = mid
            else:
                hi = mid
    return (lo + hi) / 2.0


def flower_box(rgb, w, h):
    """Mean colour of the saturated pixels in the arrangement, as a drift guard."""
    box = rgb[int(h * 0.10):int(h * 0.62), int(w * 0.28):int(w * 0.72)]
    mx, mn = box.max(axis=-1), box.min(axis=-1)
    sat = np.where(mx > 1e-6, (mx - mn) / np.maximum(mx, 1e-6), 0)
    m = sat > 0.18
    if m.sum() < 100:
        return np.zeros(3), 0.0
    return box[m].mean(axis=0), sat[m].mean()


def grade(path, out):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    a = np.asarray(im).astype(np.float64) / 255.0
    y0, y1 = int(h * 0.03), int(h * 0.12)
    x0, x1 = int(w * 0.02), int(w * 0.98)

    before_rgb, before_sat = flower_box(a, w, h)
    lin = srgb_to_lin(a)

    # 2. white balance. Aim at the wall colour we want, not at plain grey:
    #    balancing to the wall's own mean can only neutralise, so an image
    #    already warmer than TARGET_RB would have nowhere to go.
    bg = lin[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0)
    full = (bg.mean() * np.array([1.0 - WALL_TINT, 1.0, 1.0 + WALL_TINT])) / bg

    def rb_at(s):
        b = lin_to_srgb(lin[y0:y1, x0:x1] * (1.0 + (full - 1.0) * s))
        m = b.reshape(-1, 3).mean(axis=0) * 255
        return m[0] - m[2]

    wb = solve(rb_at, 0.0, WB_CLAMP, TARGET_RB)
    rgb = lin_to_srgb(lin * (1.0 + (full - 1.0) * wb))

    # 3+4. contrast, then levels. Each disturbs the other, so alternate.
    tb, tw = TARGET_BLACK / 255.0, TARGET_BG / 255.0
    k, cur = 0.0, rgb
    for _ in range(4):
        k = solve(lambda t: luma(fit(scurve(rgb, t), y0, y1, x0, x1, tb, tw)).std() * 255,
                  -CURVE_CLAMP, CURVE_CLAMP, TARGET_SD)
        cur = fit(scurve(rgb, k), y0, y1, x0, x1, tb, tw)

    res = Image.fromarray((cur * 255.0 + 0.5).astype(np.uint8))
    res.save(out, 'WEBP', quality=82, method=6)

    chk = np.asarray(Image.open(out).convert('RGB')).astype(np.float64) / 255.0
    bb = chk[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0) * 255
    af_rgb, af_sat = flower_box(chk, w, h)
    gl = luma(chk) * 255
    print('%-40s bg %5.1f  R-B %+5.1f  sd %4.1f  black %4.1f  clip %.2f%%  | drift %4.1f  sat %.2f->%.2f'
          % (path.split('/')[-1], bb.mean(), bb[0] - bb[2], gl.std(),
             np.quantile(gl, BLACK_P),
             100 * (np.asarray(res) >= 254).all(axis=-1).mean(),
             np.abs(af_rgb - before_rgb).max() * 255, before_sat, af_sat))


def fit(rgb, y0, y1, x0, x1, tb, tw):
    """Put the darkest tones on tb and the wall on tw.

    Doing this as one linear stretch blew 5.9% of Citrus Sculptural to white:
    its wall is dim but it has a sunlit patch, so pulling the wall up to 196
    while pushing black down to 6 meant a 2.2x expansion that drove the
    highlights off the end. So lift the wall with a gamma first -- gamma
    fixes 0 and 1, so it brightens midtones and can never clip -- and leave
    the linear step only the small job of setting the exact endpoints.
    """
    rgb = np.clip(rgb, 0.0, 1.0)
    wall = float(np.clip(luma(rgb)[y0:y1, x0:x1].mean(), 1e-4, 0.999))
    rgb = rgb ** (np.log(tw) / np.log(wall))    # wall -> tw, white stays white

    l = luma(rgb)
    blk = float(np.quantile(l, BLACK_P))
    wall = float(l[y0:y1, x0:x1].mean())
    if wall - blk < 1e-6:
        return rgb
    s = (tw - tb) / (wall - blk)                # now very close to 1
    return levels(rgb, blk - tb / s, s)


if __name__ == '__main__':
    import sys
    src, dst = sys.argv[1], sys.argv[2]
    for f in FILES:
        grade(os.path.join(src, f), os.path.join(dst, f))
