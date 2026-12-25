#!/usr/bin/env python3
"""Tekstur kertas untuk ditumpuk di atas gambar (public/img). Butuh numpy + ffmpeg."""
import numpy as np, subprocess, os
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "public", "img")
r = np.random.default_rng(5); W, H = 1300, 2300
def noise(p, ax=1.0, ay=1.0):
    fy, fx = np.fft.fftfreq(H)[:, None]*ay, np.fft.rfftfreq(W)[None]*ax
    f = np.sqrt(fx**2+fy**2); f[0, 0] = 1; n = np.fft.irfft2(np.fft.rfft2(r.standard_normal((H, W)))/f**p, (H, W)); n -= n.mean(); return n/n.std()
def save(a, n): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{W}x{H}", "-i", "-", "-q:v", "3", os.path.join(O, n)], input=np.clip(a, 0, 255).astype(np.uint8).tobytes(), check=True)
blotch = noise(1.7, 1, .45); fiber = noise(.55, 1, .25)+noise(.55, .25, 1); grain = noise(.1)
g = noise(1.0); emb = np.roll(g, 2, 0)-np.roll(g, -2, 0); emb /= emb.std()
save(214+blotch*13+fiber*5+emb*8+grain*4, "kertas.jpg")
