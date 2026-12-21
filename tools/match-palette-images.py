#!/usr/bin/env python3
"""
Bring the palette images onto one studio look -- without restyling them.

Usage:  python3 tools/match-palette-images.py <src-dir> <dest-dir>

The set was rendered at different exposures, wall colours and contrast
(background luma 117-183, R-B cast -2 to -48, stdev 26-60), so side by side
the arrangements read as separate shoots rather than one collection. Re-run
this on a new season's renders to fold them into the same look.

A full correction over-corrected badly on the first attempt: a wall-sampled
white balance pushed Dusty Romantic's burgundy to magenta, and an unclamped
contrast solve crushed Soft Garden's foliage to black. So every move here is
bounded -- each image travels toward the common look and keeps its character.

  1. sample the wall band above the arrangement (y 3-12%, full width)
  2. white balance, solved per image so every wall lands on TARGET_RB
  3. shadow lift (SHADOW_LIFT), so nothing bottoms out at true black
  4. contrast curve, solved to TARGET_SD and hard-clamped at CURVE_CLAMP
  5. exposure, solved to TARGET_BG, highlight-protected (soft rolloff, no clip)
Steps 4 and 5 disturb each other, so they alternate until they settle.

An earlier pass set a true black point for depth. It matched the set, but on
a light site it read dim and heavy -- the opposite of this brand -- so the
black point became a shadow lift and TARGET_BG went up to 196. Going further
(209) blew 3.8% of Citrus Sculptural to pure white, so 196 is the ceiling
that costs no highlight detail.

TARGET_BG, TARGET_SD and SHADOW_LIFT can be overridden from the environment
to sweep a look before committing to one.
No hue remap and no saturation push: the palettes stay the palettes. The
printed "flowers drift" column is a guard -- it samples the arrangement box,
so a large number there is worth eyeballing before shipping.
"""
import os

import numpy as np
from PIL import Image

TARGET_BG = float(os.environ.get('TARGET_BG', 196.0))   # wall luma
TARGET_SD = float(os.environ.get('TARGET_SD', 36.0))    # contrast
SHADOW_LIFT = float(os.environ.get('SHADOW_LIFT', 0.055))  # shadows stop short of black
TARGET_RB = -5.0     # wall R-B: a whisper cool, the same whisper in every frame
EXP_STRENGTH = 1.0   # how far to travel toward TARGET_BG
CURVE_CLAMP = 0.36   # hard cap on the contrast curve, either direction
WB_CLAMP = 1.10      # hard cap on how much cast removal is allowed
WALL_TINT = 0.036    # linear R/B split that lands the wall on TARGET_RB in sRGB

# All three palettes at all three scales. The shop pages show petite and
# statement, so grading only the homepage trio would just move the mismatch.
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


def soft_gain(x, g):
    """Multiply, then roll the top off instead of clipping it flat."""
    y = x * g
    knee = 0.86
    hi = y > knee
    y[hi] = knee + (1.0 - knee) * np.tanh((y[hi] - knee) / (1.0 - knee))
    return np.clip(y, 0, 1)


def solve(f, lo, hi, target, iters=20):
    """Bisect f -> target over [lo, hi], whichever way f runs.

    f is monotonic in each use here, but its DIRECTION varies by image: a cool
    wall needs white-balance strength raised to reach the target, a warm one
    needs it lowered. Assuming one direction silently pinned half the set to a
    clamp instead of solving, so work out the orientation from the endpoints.
    If the target lies outside the range, return the nearer end.
    """
    flo, fhi = f(lo), f(hi)
    if flo <= fhi:                       # increasing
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
    else:                                # decreasing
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


def flower_hue(rgb, w, h):
    """Mean hue/sat of the arrangement box, as a guard against palette drift."""
    box = rgb[int(h * 0.10):int(h * 0.62), int(w * 0.28):int(w * 0.72)]
    mx = box.max(axis=-1)
    mn = box.min(axis=-1)
    sat = np.where(mx > 1e-6, (mx - mn) / np.maximum(mx, 1e-6), 0)
    m = sat > 0.18
    if m.sum() < 100:
        return 0.0, 0.0
    px = box[m]
    return px.mean(axis=0), sat[m].mean()


def grade(path, out):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    a = np.asarray(im).astype(np.float64) / 255.0
    y0, y1 = int(h * 0.03), int(h * 0.12)
    x0, x1 = int(w * 0.02), int(w * 0.98)

    before_rgb, before_sat = flower_hue(a, w, h)

    lin = srgb_to_lin(a)

    # 2. white balance: solve how much of the cast to remove so every image
    #    lands on the same wall R-B, instead of guessing one strength for all.
    bg = lin[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0)
    # Aim at the wall colour we actually want, not at plain gray. Balancing to
    # the wall's own mean can only ever neutralise, so an image that is already
    # warmer than TARGET_RB has nowhere to go; aiming at a tinted target lets
    # the same solve cool a warm wall and warm a cool one.
    full = (bg.mean() * np.array([1.0 - WALL_TINT, 1.0, 1.0 + WALL_TINT])) / bg

    def rb_at(s):
        b = lin_to_srgb(lin[y0:y1, x0:x1] * (1.0 + (full - 1.0) * s))
        m = b.reshape(-1, 3).mean(axis=0) * 255
        return m[0] - m[2]

    wb = solve(rb_at, 0.0, WB_CLAMP, TARGET_RB)
    rgb = lin_to_srgb(lin * (1.0 + (full - 1.0) * wb))

    # 3. shadow lift, not a black point. Setting a true black gave the set
    #    depth but read as heavy and dim on a light site, which is the
    #    opposite of what this brand wants, so lift the floor instead: the
    #    darkest tones stop short of black and the whole frame feels airy.
    rgb = SHADOW_LIFT + (1.0 - SHADOW_LIFT) * rgb

    # 4+5. contrast and exposure disturb each other, so alternate to converge
    k = g = 0.0
    cur = rgb
    for _ in range(3):
        # One solve over the whole clamp range: stdev rises with k, so the
        # orientation-aware bisect picks the sign and lands on TARGET_SD.
        k = solve(lambda t: luma(scurve(rgb, t)).std() * 255,
                  -CURVE_CLAMP, CURVE_CLAMP, TARGET_SD)
        c = scurve(rgb, k)
        g = solve(lambda t: luma(soft_gain(c.copy(), t))[y0:y1, x0:x1].mean() * 255,
                  0.4, 2.2, TARGET_BG)
        g = 1.0 + (g - 1.0) * EXP_STRENGTH
        cur = soft_gain(c.copy(), g)
    rgb = cur

    res = Image.fromarray((rgb * 255.0 + 0.5).astype(np.uint8))
    res.save(out, 'WEBP', quality=82, method=6)

    chk = np.asarray(Image.open(out).convert('RGB')).astype(np.float64) / 255.0
    bb = chk[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0) * 255
    af_rgb, af_sat = flower_hue(chk, w, h)
    drift = np.abs(np.array(af_rgb) - np.array(before_rgb)).max() * 255
    print('%-40s bg %5.1f  R-B %+5.1f  sd %4.1f  | flowers drift %4.1f  sat %.2f->%.2f  (wb %.2f curve %+.2f gain %.2f)'
          % (path.split('/')[-1], bb.mean(), bb[0] - bb[2], luma(chk).std() * 255,
             drift, before_sat, af_sat, wb, k, g))


if __name__ == '__main__':
    import sys, os
    src, dst = sys.argv[1], sys.argv[2]
    for f in FILES:
        grade(os.path.join(src, f), os.path.join(dst, f))
