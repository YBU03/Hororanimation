#!/usr/bin/env python3
"""Sumber tunggal storyboard: menulis ../TREATMENT.md dan sheets.html (sketsa konsep)."""
import json, html, math, os, random
HERE = os.path.dirname(os.path.abspath(__file__))
SKIN, HAIR = "#a9744a", "#1b1614"
DAY, FOG, DUSK, NIGHT, HOME = "day", "fog", "dusk", "night", "home"

# ---------- komponen gambar (kanvas 270x480) ----------
def R(x, y, w, h, f, rx=0, e=""): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" {e}/>'
def C(x, y, r, f, e=""): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" {e}/>'
def E(x, y, a, b, f, e=""): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" {e}/>'
def P(d, f="none", e=""): return f'<path d="{d}" fill="{f}" {e}/>'
def L(d, c, w=2): return P(d, "none", f'stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"')
def T(x, y, s, size=12, f="#222", e='text-anchor="middle" font-weight="700"'): return f'<text x="{x}" y="{y}" font-size="{size}" fill="{f}" {e}>{html.escape(s)}</text>'
def G(s, t="", o=1): return f'<g transform="{t}" opacity="{o}">{s}</g>'
def cut(s): return f'<g filter="url(#cut)">{s}</g>'

SKY = {DAY: "#cdd3bd", FOG: "#b9beb4", DUSK: "#d9792f", NIGHT: "#131a2b", HOME: "#d2a566"}
def bg(m): return R(0, 0, 270, 480, SKY[m])
def hills(m, y=300):
    c = {DAY: ("#93a083", "#6f8060", "#55664a"), FOG: ("#a0a89f", "#87908a", "#5f6b60"),
         DUSK: ("#a8502a", "#75351f", "#452117"), NIGHT: ("#1b2540", "#172036", "#0f1626")}[m]
    return (cut(P(f"M-10 {y} L70 {y-120} L110 {y-85} L165 {y-165} L290 {y-20} V490 H-10Z", c[0])) +
            cut(P(f"M-10 {y+5} Q60 {y-45} 130 {y} T290 {y-10} V490 H-10Z", c[1])) +
            cut(P(f"M-10 {y+50} Q90 {y+25} 160 {y+48} T290 {y+40} V490 H-10Z", c[2])))
def arm(x, y, a, b, sl, skin, w=14):
    """a: sudut lengan atas, b: sudut lengan bawah (0 = lurus ke bawah)."""
    return G(R(-w/2, -4, w, 38, sl, 6) + G(R(-w/2+1, -3, w-2, 34, skin, 6) + C(0, 33, 7, skin), f"translate(0 32) rotate({b})")
             + C(0, 0, 3, "#b98a2e"), f"translate({x} {y}) rotate({a})")
def person(x, y, s=1, shirt="#3d5a80", pants="#2b2f3a", la=(8, 0), ra=(-8, 0), eyes="open", mouth="flat", look=0,
           pack=None, hat=None, scarf=None, faceless=False, skin=SKIN, hair="short", legs=(4, -4), wet=False, flip=False, skirt=None, lean=0, back=False):
    o = ""
    if pack: o += R(-36, -142, 72, 74, pack, 14) + R(-28, -154, 56, 16, "#777057", 8)
    if skirt: o += P("M-22 -72 L22 -72 L28 -8 L-28 -8Z", skirt) + R(-14, -8, 9, 9, skin) + R(5, -8, 9, 9, skin)
    else:
        for dx, a in ((-10, legs[0]), (10, legs[1])):
            o += G(R(-8, 0, 16, 66, pants, 5) + R(-9, 60, 21, 9, "#221d1a", 4), f"translate({dx} -70) rotate({a})")
    o += arm(-22, -128, la[0], la[1], shirt, skin)
    o += P("M-23 -137 Q0 -146 23 -137 L25 -66 L-25 -66Z", shirt) + L("M0 -138 V-68", "#0003", 1.5)
    o += arm(22, -128, ra[0], ra[1], shirt, skin)
    h = R(-7, -148, 14, 14, skin)
    if hair == "bun": h += C(0, -209, 11, "#c9c4b8")
    h += C(-31, -170, 6, skin) + C(31, -170, 6, skin) + E(0, -172, 31, 32, skin)
    hc = "#c9c4b8" if hair == "bun" else HAIR
    if back: h += E(0, -174, 32, 32, hc)
    else: h += P("M-31 -174 Q-32 -207 0 -207 Q32 -207 31 -174 Q18 -190 0 -189 Q-18 -190 -31 -174Z", hc)
    if hat: h += P("M-33 -180 Q-32 -216 0 -216 Q32 -216 33 -180Z", hat) + R(-34, -187, 68, 11, hat, 5, 'stroke="#0003"') + C(0, -218, 6, hat)
    if not faceless and not back:
        for ex in (-11, 11):
            if eyes == "closed": h += L(f"M{ex-6} -170 q6 5 12 0", "#1b1614", 2)
            elif eyes == "side": h += C(ex, -171, 6, "#f3efe4") + C(ex+3.5, -171, 3, "#1b1614")
            else:
                r = 9 if eyes == "wide" else 6
                h += C(ex, -171, r, "#f3efe4") + C(ex+look, -171, 3, "#1b1614")
        br = {"wide": (-5, -5), "side": (2, -3)}.get(eyes, (0, 0))
        if not hat: h += L(f"M-18 {-184+br[0]} L-6 {-184+br[1]}", "#1b1614", 2.5) + L(f"M18 {-184+br[0]} L6 {-184+br[1]}", "#1b1614", 2.5)
        h += {"flat": L("M-6 -153 H6", "#5a2418", 2.5), "smile": P("M-9 -156 Q0 -143 9 -156Z", "#5a2418"),
              "open": E(0, -152, 5, 6, "#5a2418"), "sad": L("M-7 -151 Q0 -157 7 -151", "#5a2418", 2.5)}[mouth]
    if faceless: h += E(0, -168, 26, 23, skin, 'opacity=".5"')
    if scarf:
        h += P("M-37 -150 Q-42 -214 0 -214 Q42 -214 37 -150 L40 -112 L-40 -112 L-37 -150Z M0 -140 Q26 -142 26 -166 Q24 -192 0 -192 Q-24 -192 -26 -166 Q-26 -142 0 -140Z", scarf, 'fill-rule="evenodd"')
        if back: h += E(0, -170, 34, 38, scarf)
    if wet:
        for i, (dx, dy) in enumerate(((-26, -90), (18, -78), (-6, -60), (27, -100), (-15, -112), (24, -40), (-20, -30))):
            h += P(f"M{dx} {dy} q-4 7 0 9 q4 -2 0 -9Z", "#9cc3d6")
    o += h
    return G(cut(o), f"translate({x} {y}) scale({-s if flip else s} {s}) rotate({lean})")

ORANGE, RED = "#d8652a", "#a3231f"
def damar(x, y, s=1, **k): return person(x, y, s, **{"shirt": "#2f6b5b", "pants": "#3a3a40", **k})
def bayu(x, y, s=1, **k): return person(x, y, s, **{"shirt": "#5d6780", "pants": "#4a3f35", "hat": ORANGE, **k})
def prm(x, y, s=1, **k): return person(x, y, s, **{"shirt": "#cfc6b0", "skirt": "#4d3a2c", "scarf": RED, "skin": "#c8b79c", **k})
def ibu(x, y, s=1, **k): return person(x, y, s, **{"shirt": "#8c4a57", "skirt": "#6b3a30", "hair": "short", "scarf": "#7d6a8a", **k})
def mbah(x, y, s=1, **k): return person(x, y, s, **{"shirt": "#4c4038", "skirt": "#6a5236", "hair": "bun", "skin": "#9a6b46", **k})
def ghost(x, y, s=1, c="#3b2a22", **k): return person(x, y, s, **{"shirt": c, "skirt": "#2b1d18", "skin": "#b39a7c", "faceless": True, **k})
def stone(x, y, w=26, h=16, c="#7d7a70"): return cut(P(f"M{x-w/2} {y} q{-w*.06} {-h*.8} {w*.25} {-h} q{w*.35} {-h*.2} {w*.6} {h*.1} q{w*.25} {h*.3} {w*.15} {h*.9}Z", c))
def wall(x0, x1, y, rows=4, c=("#7d7a70", "#6c6a62", "#8b877a"), gap=None):
    o, n = "", 0
    for r in range(rows):
        x = x0 + (13 if r % 2 else 0)
        while x < x1:
            if gap != (r, int((x-x0)//27)): o += stone(x, y-r*14, 28, 16, c[n % 3])
            n += 1; x += 27
    return o
def lamp(x, y): return C(x, y, 34, "url(#glow)") + cut(R(x-5, y-4, 10, 12, "#4a2d18", 2) + P(f"M{x} {y-16} q-6 8 0 12 q6 -4 0 -12Z", "#ffd772"))
def stall(x, y, s=1, c="#5b2d1f"): return G(cut(R(-42, -70, 5, 70, "#2d1a12") + R(37, -70, 5, 70, "#2d1a12") + P("M-52 -68 L-38 -96 H38 L52 -68Z", c) + R(-46, -32, 92, 12, "#4b2f1e")) + lamp(0, -48), f"translate({x} {y}) scale({s})")
def phone(inner, m=NIGHT): return bg(m) + cut(R(42, 88, 186, 330, "#15161a", 18)) + '<g clip-path="url(#scr)">' + R(50, 102, 170, 302, "#0d1119") + inner + "</g>"
def rain(c="#dfe8ea"): return "".join(L(f"M{x} {y} l-4 16", c, 1) for x, y in ((random.randint(0, 270), random.randint(0, 460)) for _ in range(45)))
def room(m=HOME, night=False): return bg(m) + cut(R(-5, 372, 280, 120, "#8a6238")) + (R(0, 0, 270, 480, "#131a2b", 0, 'opacity=".45"') if night else "")
def trail(m): return bg(m) + hills(m) + cut(P("M95 490 Q150 420 118 385 Q100 362 140 346 L152 346 Q125 365 150 390 Q190 430 200 490Z", {DAY: "#8d7350", FOG: "#7b6a54", DUSK: "#6b3b1e", NIGHT: "#2b2a33"}[m]))
def foot(x, y, a=0): return G(E(0, 0, 9, 17, "#33251a") + E(0, 24, 7, 9, "#33251a"), f"translate({x} {y}) rotate({a})")
def tree(x, y, s=1, c="#3f4f37"): return G(cut(R(-4, -60, 8, 60, "#3a2c22") + P("M-34 -40 L0 -130 L34 -40Z", c)), f"translate({x} {y}) scale({s})")
def field(m): return bg(m) + hills(m, 270)
def door(): return cut(R(70, 120, 130, 262, "#4d3320") + R(80, 130, 110, 252, "#0c1220"))

random.seed(4)
D = {}
D[1] = room(night=True) + door() + damar(135, 380, 1, wet=True, eyes="wide", legs=(2, -2)) + E(135, 388, 48, 8, "#4f6b80")
D[2] = room(night=True) + cut(R(180, 90, 66, 80, "#ece4cf") + R(180, 90, 66, 20, RED)) + T(213, 105, "OKTOBER", 9, "#fff") + T(213, 146, "2024", 22) + damar(95, 480, 2, wet=True, eyes="wide") + E(110, 474, 120, 14, "#4f6b80")
D[3] = room(night=True) + damar(135, 700, 2.6, wet=True, eyes="wide", mouth="open")
D[4] = bg(DAY) + C(205, 120, 24, "#eee3b5") + hills(DAY, 330) + tree(40, 440, .9) + tree(240, 450, 1.1) + cut(R(58, 80, 154, 26, "#efe6cf", 2)) + T(135, 98, "GUNUNG SANGKALA, 2019", 11)
D[5] = trail(DAY) + tree(28, 420) + damar(165, 425, .95, pack="#7a4a2c", mouth="smile", legs=(18, -18), la=(25, -20), ra=(-25, -20)) + bayu(78, 440, .95, pack="#39465c", mouth="smile", legs=(-15, 15))
D[6] = trail(FOG) + cut(R(200, 270, 6, 120, "#4a3626") + R(172, 262, 66, 26, "#6b4c30")) + T(205, 279, "POS 5", 12, "#efe6cf") + prm(205, 420, .95, eyes="side", legs=(0, 0)) + bayu(50, 440, .95, pack="#39465c", eyes="side") + damar(120, 440, .95, pack="#7a4a2c", eyes="side")
D[7] = bg(FOG) + hills(FOG, 260) + prm(135, 660, 2.5, eyes="side", mouth="smile")
D[8] = trail(FOG) + tree(245, 400, .9) + prm(222, 322, .5, back=True) + damar(142, 405, .75, pack="#7a4a2c", mouth="smile", legs=(35, -35), la=(60, -70), ra=(-60, -60), lean=8) + bayu(55, 465, 1.05, pack="#39465c", mouth="open", eyes="wide", ra=(-120, -10))
D[9] = R(0, 0, 270, 480, "#6d5238") + "".join(E(random.randint(0, 270), random.randint(0, 480), random.randint(12, 40), random.randint(4, 12), "#5a422c") for _ in range(26)) + "".join(foot(120 + (28 if i % 2 else 0), 400 - i*62, 6) for i in range(6)) + G(R(-14, -20, 28, 60, "#3a2c22", 9), "translate(60 455)") + G(R(-14, -20, 28, 60, "#3a2c22", 9), "translate(215 460)")
D[10] = field(FOG) + "".join(wall(x, x+w, y, r) for x, w, y, r in ((10, 80, 330, 3), (170, 90, 335, 4), (60, 120, 385, 4))) + damar(105, 440, .6, back=True, pack="#7a4a2c") + bayu(160, 442, .6, back=True, pack="#39465c")
D[11] = field(FOG) + wall(-5, 280, 440, 5) + cut(R(130, 230, 10, 160, "#4a3626") + R(45, 170, 180, 78, "#6b4c30", 3)) + T(135, 203, "JANGAN SENTUH", 17, "#efe6cf") + T(135, 227, "BATUNYA", 17, "#efe6cf")
D[12] = phone(G(field(FOG) + wall(20, 270, 380, 4), "translate(50 60) scale(.63 .9)") + damar(135, 385, .95, mouth="smile", ra=(-130, -20), la=(130, 20)) + C(66, 120, 5, "#e02b2b") + T(76, 124, "REC 00:07", 10, "#fff", 'font-weight="700"'), FOG) + cut(R(20, 300, 34, 60, SKIN, 14))
D[13] = field(FOG) + wall(150, 280, 415, 5) + damar(90, 430, 1.05, mouth="smile", legs=(0, -68), la=(50, -30), ra=(-70, -40), lean=-8) + "".join(stone(*p) for p in ((165, 330, 30, 18), (205, 300, 26, 16), (240, 345, 32, 20), (190, 372, 28, 17), (228, 268, 22, 14))) + L("M150 372 l-12 -10 M152 384 l-16 2 M150 360 l-6 -14", "#efe6cf", 3)
D[14] = field(DUSK) + C(60, 190, 24, "#f7c46a") + "".join(G(E(0, 0, 9, 4, "#3a1d12"), f"translate({x} {y}) rotate({a})") for x, y, a in ((60, 250, 20), (110, 200, -30), (190, 230, 50), (220, 170, 10), (150, 290, -10), (90, 320, 70))) + "".join(L(f"M{x} 470 q3 -26 0 -44", "#2a140d", 3) for x in range(5, 270, 11))
D[15] = field(DUSK) + wall(-5, 90, 330, 2) + wall(200, 280, 330, 3) + "".join(G(E(0, -40, 8, 40, "#1c0d08") + C(0, -86, 9, "#1c0d08"), f"translate({x} {y}) skewX(-38)", .75) for x, y in ((70, 440), (110, 415), (150, 450), (195, 420), (235, 445))) + damar(150, 380, .6, eyes="wide", mouth="open")
D[16] = bayu(135, 860, 3.6, eyes="closed", mouth="flat").join((bg(DUSK), "")) + R(0, 0, 270, 105, "#060505") + R(0, 385, 270, 95, "#060505")
D[17] = field(FOG) + wall(-5, 95, 350, 2) + "".join(stone(x, 400+(x % 3)*8, 26, 16) for x in (120, 150, 185, 215)) + bayu(60, 465, .95, back=True, pack="#39465c") + cut(R(170, 412, 34, 40, "#7a4a2c", 9))
D[18] = bg(NIGHT) + hills(NIGHT) + "".join(P(f"M{x} {y} L{x+d} {y-120} L{x+d+50} {y-105}Z", "#f5e9b0", 'opacity=".28"') for x, y, d in ((60, 380, -40), (140, 395, 20), (215, 375, 10))) + "".join(person(x, y, .55, shirt="#c9a227", hat="#e8e2d0", legs=(12, -12), ra=(-60, -30)) for x, y in ((60, 445), (140, 460), (215, 440)))
D[19] = bg(NIGHT) + hills(NIGHT) + cut(P("M130 390 L200 250 L290 390Z", "#8a5a2b")) + person(80, 440, 1.1, shirt="#c9a227", hat="#e8e2d0", ra=(-50, -70)) + cut(R(103, 326, 30, 38, "#efe6cf")) + bayu(195, 440, 1.1, eyes="side", mouth="sad", la=(4, -4))
D[20] = phone(G(field(FOG) + wall(130, 280, 380, 4), "translate(50 60) scale(.63 .7)") + damar(130, 300, .6, legs=(0, -65)) + R(50, 312, 170, 95, "#1d2230") + T(135, 334, "Sembunyikan video?", 11, "#fff") + R(62, 350, 66, 26, "#39415a", 6) + T(95, 367, "Batal", 10, "#fff") + R(142, 350, 66, 26, RED, 6) + T(175, 367, "Sembunyikan", 9, "#fff")) + cut(R(170, 372, 26, 90, SKIN, 13))
D[21] = R(0, 0, 270, 480, "#5e4a35") + cut(R(55, 110, 160, 220, "#e6dcc4") + R(75, 170, 120, 100, "#8fa3a0")) + T(135, 138, "ORANG HILANG", 15, RED) + T(135, 158, "DAMAR", 13) + '<g clip-path="url(#pst)">' + damar(135, 385, .95, mouth="smile") + "</g>" + G(cut(R(-95, -17, 190, 34, RED)) + T(0, 6, "PENCARIAN DIHENTIKAN", 13, "#fff"), "translate(135 300) rotate(-9)") + rain()
D[22] = room() + cut(R(25, 100, 60, 80, "#7e4a2a") + R(32, 107, 46, 66, "#d98a3f")) + ibu(80, 440, 1, eyes="closed", mouth="sad") + cut(R(105, 350, 150, 10, "#5a3a20") + R(118, 358, 8, 90, "#5a3a20") + R(235, 358, 8, 90, "#5a3a20")) + "".join(cut(E(x, 348, 24, 6, "#efe9da") + P(f"M{x-14} 344 Q{x} 322 {x+14} 344Z", "#fffdf5")) for x in (140, 215)) + cut(R(205, 372, 40, 6, "#6b4526") + R(240, 300, 6, 130, "#6b4526"))
D[23] = trail(DUSK) + tree(30, 420, 1, "#371a12") + tree(245, 410, .9, "#371a12") + mbah(130, 430, 1, ra=(-55, -20), legs=(0, 0)) + lamp(182, 335) + cut(R(100, 80, 70, 26, "#efe6cf", 2)) + T(135, 98, "2024", 14)
D[24] = field(DUSK) + "".join(stall(x, y, s) for x, y, s in ((55, 310, .7), (140, 300, .6), (222, 312, .7))) + "".join(ghost(x, y, .5, c) for x, y, c in ((40, 372, "#4b3327"), (95, 366, "#3a2a35"), (170, 370, "#35402f"), (235, 374, "#4b3327"))) + stall(40, 450, 1.15) + stall(235, 455, 1.15) + mbah(137, 470, .75, back=True)
D[25] = field(DUSK) + ghost(45, 480, 1.3, "#3a2a35") + ghost(232, 480, 1.3, "#35402f") + ghost(138, 640, 2.3, "#4b3327") + lamp(240, 150)
D[26] = field(DUSK) + wall(120, 280, 420, 6) + damar(95, 440, 1, ra=(-75, -20), wet=True, eyes="open", mouth="flat", lean=6) + stone(165, 335, 28, 17) + mbah(32, 470, 1.15, back=True) + lamp(20, 330)
D[27] = R(0, 0, 270, 480, "#7a3a20") + wall(-10, 290, 470, 11) + G(cut(R(-18, -10, 36, 190, "#2f6b5b", 14) + C(0, -18, 25, SKIN) + "".join(R(-22+i*11, -52, 9, 32, SKIN, 5) for i in range(4)) + L("M-12 -20 l8 6 M4 -28 l9 5 M-4 -6 l10 -3", RED, 3)), "translate(140 300)") + stone(140, 250, 60, 34, "#8b877a")
D[28] = bg(DUSK) + C(205, 130, 32, "#f7c46a") + damar(120, 680, 2.4, eyes="wide", mouth="open", look=3, wet=True, lean=3)
D[29] = R(0, 0, 270, 480, "#8a4424") + wall(-10, 290, 420, 14, gap=(6, 5)) + C(124, 328, 40, "url(#glow)")
D[30] = field(DUSK) + wall(-5, 280, 450, 3) + prm(135, 560, 1.9, eyes="open", mouth="flat", la=(100, 20)) + stall(20, 260, .5) + stall(250, 260, .5)
D[31] = room(night=True) + door() + damar(152, 390, 1, eyes="closed", mouth="sad", wet=True, la=(50, -20)) + ibu(105, 392, .95, eyes="closed", mouth="sad", ra=(-70, -20)) + E(140, 398, 60, 8, "#4f6b80")
D[32] = room(night=True) + damar(165, 660, 2.3, wet=True, eyes="open", mouth="flat") + ibu(50, 700, 2.3, back=True, eyes="closed")
D[33] = phone(R(50, 102, 170, 60, "#2a3350") + C(135, 172, 34, "#cbd3df") + '<g clip-path="url(#ava)">' + bayu(135, 330, .85, mouth="smile") + "</g>" + T(135, 226, "@bayu.pendaki", 12, "#fff") + T(135, 246, "1,2 jt pengikut", 11, "#9fb0cc") + "".join(R(56+i*54, 262+j*70, 50, 66, "#33405c") + T(81+i*54, 299+j*70, t, 8, "#fff") for j in range(2) for i, t in enumerate(("DAMAR", "HILANG", "PART 9"))))
def live(extra, n): return phone(G(trail(DAY), "translate(50 40) scale(.63 .8)") + extra + R(58, 112, 34, 16, "#e02b2b", 4) + T(75, 124, "LIVE", 10, "#fff") + T(196, 124, n, 10, "#fff"), DAY)
D[34] = live(bayu(135, 520, 1.7, mouth="smile", pack="#39465c"), "48 rb")
D[35] = live(prm(188, 350, .8, eyes="open", mouth="smile") + bayu(105, 560, 1.7, eyes="side", mouth="open", pack="#39465c"), "61 rb")
D[36] = phone(T(135, 225, "Siaran berakhir", 15, "#fff") + T(135, 250, "17.45", 26, "#d9792f") + T(135, 275, "Sinyal terputus", 10, "#8b93a5"), DUSK)
D[37] = bg(DAY) + C(60, 130, 26, "#f6ecc4") + hills(DAY, 260) + wall(-10, 290, 440, 9) + stone(147, 370, 34, 20, "#8d6048")
D[38] = R(0, 0, 270, 480, "#5e5c54") + wall(-20, 300, 482, 34) + stone(135, 320, 130, 84, "#9a5f41") + "".join(L(f"M{x} 225 q-10 -22 0 -40 t0 -40", "#f3efe4", 4) for x in (108, 138, 166)) + cut(P("M92 262 q30 -14 60 0 l-4 14 q-26 -8 -52 0Z", ORANGE))
D[39] = trail(FOG) + tree(30, 440, 1.2, "#4c5a49") + tree(240, 430, 1.1, "#4c5a49") + prm(143, 385, .55, back=True) 
D[40] = field(DUSK) + ghost(35, 420, .9) + ghost(240, 420, .9, "#3a2a35") + ghost(135, 560, 1.8, "#5d6780", hat=ORANGE, la=(60, -110)) + cut(R(-5, 415, 280, 80, "#4b2f1e")) + "".join(stone(x, 418, 40, 24) for x in (55, 215)) + lamp(215, 250)
D[41] = R(0, 0, 270, 480, "#0b0908") + cut(P("M52 200 L216 194 L220 240 L50 246Z", "#dcb98a")) + T(135, 228, "PASAR SURUP", 21, "#2a1a10") + T(135, 278, "Cerita ini fiksi.", 12, "#d8cdb8") + R(75, 310, 120, 34, "none", 17, 'stroke="#d8cdb8"') + T(135, 331, "Logo + ajakan follow", 10, "#d8cdb8")

# ---------- isi: (bagian, suasana, shot, gambar, [baris naskah], gerakan, suara, jeda detik) ----------
N, DM, BY, PR, MB, PT, SS = "Narator", "Damar", "Bayu", "Perempuan", "Mbah Ratmi", "Petugas", "Suara-suara"
SEC = {1: "Pembuka", 2: "Adu cepat", 3: "Pagar batu", 4: "Kebohongan", 5: "Pasar yang selalu senja", 6: "Yang satu lagi", 7: "Penutup"}
S = [
(1,"Lebar","Damar berdiri basah kuyup di ambang pintu rumah, malam",[(N,"Damar hilang lima tahun di gunung.")],"Pintu terbuka, kamera maju pelan","Derit pintu, hujan di luar",.8),
(1,"Medium","Jaket menetes, kalender dinding menunjukkan 2024",[(N,"Waktu pulang, jaketnya masih basah oleh hujan hari itu.")],"Tetesan air jatuh, kamera geser ke kalender","Tetesan air",.6),
(1,"Dekat","Wajah Damar bingung. Label judul PASAR SURUP masuk",[(DM,"Bu... aku cuma pergi sebentar, kan?")],"Mata melebar, label judul menempel lalu tetap ada","Dengung rendah lalu berhenti mendadak",.9),
(2,"Lebar","Gunung Sangkala, siang berawan",[(N,"Gunung Sangkala, 2019.")],"Lapisan gunung bergeser (paralaks), label tempat jatuh","Angin, burung",.8),
(2,"Lebar","Damar dan Bayu mendaki sambil bercanda",[(N,"Damar mendaki berdua dengan sahabatnya, Bayu.")],"Boneka berjalan kaku, latar bergeser","Langkah kaki",.4),
(2,"Medium","Perempuan berselendang merah menyalip di Pos 5",[(N,"Di pos terakhir, seorang perempuan menyalip mereka.")],"Ia meluncur lewat tanpa mengayun kaki, kabut masuk","Burung mendadak diam",.5),
(2,"Dekat","Wajah perempuan, melirik dan tersenyum tipis",[(PR,"Adu cepat ke puncak, Mas?")],"Hanya matanya yang bergerak","Suaranya dekat sekali di telinga",.7),
(2,"Lebar","Damar berlari mengejar, Bayu tertinggal",[(N,"Damar tertawa, lalu mengejarnya."),(BY,"Mar! Tunggu!")],"Damar mengecil ke dalam kabut","Lari di lumpur, tawa menjauh",.5),
(2,"Dari atas","Lumpur: hanya ada satu pasang jejak",[(N,"Hujan baru reda. Jalurnya penuh lumpur."),(N,"Tapi jejak kaki di depan Bayu... cuma satu pasang."),(N,"Jejak Damar.")],"Kamera menyusuri jejak, berhenti di 'satu pasang'","Musik hilang, tinggal napas Bayu",1.3),
(3,"Lebar","Tanah lapang berkabut penuh batu bersusun",[(N,"Mereka tiba di tanah lapang penuh batu bersusun."),(N,"Orang desa menyebutnya Pasar Surup.")],"Kabut membuka perlahan","Angin rendah",.5),
(3,"Medium","Papan kayu tua: JANGAN SENTUH BATUNYA",[(N,"Pantangannya satu: jangan sentuh batunya.")],"Zoom pelan, papan bergoyang","Kayu berderit",.4),
(3,"Layar HP","Rekaman HP Bayu: Damar bergaya di depan batu",[(DM,"Yu, rekam! Biar viral!")],"Titik REC berkedip, gambar goyang","Bunyi mulai merekam",.4),
(3,"Medium","Damar menendang, susunan batu roboh",[(N,"Damar menendangnya sampai roboh.")],"Batu terpental satu per satu, kamera tersentak","Batu berjatuhan",.8),
(3,"Lebar","Langit berubah jingga, daun diam di udara",[(N,"Angin berhenti.")],"Semua gerak membeku, warna merambat ke jingga","Hening total",1.4),
(3,"Lebar","Bayangan orang di tanah, tapi orangnya tidak ada",[(N,"Lalu, di lapangan kosong itu, terdengar suara orang berjualan."),(SS,"Monggo, Mas... tumbas...")],"Bayangan muncul satu per satu mengepung Damar","Gumam pasar, bisikan berlapis",.7),
(3,"Sangat dekat","Mata Bayu terpejam",[(N,"Bayu berkedip.")],"Layar menutup seperti kelopak mata","Satu detak jantung",.6),
(3,"Lebar","Lapangan kembali kelabu, hanya ransel tertinggal",[(N,"Damar sudah tidak ada.")],"Diam, lalu kamera mundur pelan","Angin kembali",1.1),
(4,"Lebar","Tim SAR menyisir gunung di malam hari",[(N,"Tim SAR mencari berminggu-minggu.")],"Sorot senter menyapu, orang bergerak pelan","Peluit dan teriakan jauh",.4),
(4,"Medium","Petugas mencatat, Bayu menghindari tatapan",[(PT,"Terakhir dia di mana?"),(BY,"Saya... nggak lihat, Pak.")],"Mata Bayu melirik ke samping","Radio SAR",.7),
(4,"Layar HP","Jempol menekan tombol Sembunyikan",[(N,"Bayu bohong. Videonya ia sembunyikan.")],"Jempol turun, video mengecil lalu hilang","Klik HP yang terdengar berat",.6),
(4,"Medium","Poster orang hilang luntur kehujanan",[(N,"Pencarian dihentikan.")],"Pita merah menempel, hujan turun","Hujan",.7),
(4,"Medium","Ibu Damar menata dua piring, satu kursi kosong",[(N,"Tapi setiap magrib, Ibu Damar tetap menyiapkan dua piring.")],"Uap nasi naik, cahaya jendela meredup","Denting piring, piano pelan",.9),
(5,"Lebar","Mbah Ratmi naik membawa lampu minyak saat senja",[(N,"Lima tahun kemudian, Mbah Ratmi, sang juru kunci, naik sendirian.")],"Lampu berayun, label 2024 jatuh","Tongkat, jangkrik",.4),
(5,"Lebar","Pasar terbuka: warung, lampu, dan keramaian",[(N,"Tepat saat senja, pasar itu buka."),(N,"Lampu minyak menyala. Pembelinya ramai.")],"Warung berdiri seperti buku pop-up, lampu menyala berurutan","Gamelan samar, gumam pasar",.5),
(5,"Dekat","Para pembeli menoleh, wajahnya kosong",[(N,"Tidak ada satu pun yang punya wajah.")],"Semua kepala menoleh bersamaan","Keramaian berhenti serentak",1.2),
(5,"Medium","Damar menyusun batu, Mbah Ratmi di belakangnya",[(N,"Di ujung pasar, Damar sedang menyusun batu."),(MB,"Pulang, Le.")],"Damar mengangkat batu berulang, jaket tetap menetes","Batu beradu batu",.6),
(5,"Dekat","Tangan Damar lecet memegang batu",[(DM,"Belum boleh, Mbah. Yang saya robohkan itu pagar rumah orang."),(DM,"Hukuman saya lima tahun.")],"Tangan gemetar menaruh batu","Batu bergesek",.5),
(5,"Dekat","Damar menatap matahari yang tidak pernah turun",[(DM,"Tapi kok... dari tadi masih senja, ya?")],"Mata naik ke matahari yang diam","Dengung rendah naik",1.0),
(5,"Dekat","Pagar hampir utuh, ada satu lubang",[(N,"Pagarnya hampir utuh. Kurang satu batu.")],"Zoom pelan ke lubang","Hening",.6),
(5,"Medium","Perempuan berselendang berdiri di balik pagar",[(PR,"Yang ini boleh pulang."),(PR,"Yang satu lagi... belum dihukum.")],"Tangannya menunjuk ke luar, lampu padam satu per satu","Api lampu padam",1.2),
(6,"Lebar","Kembali ke pintu di S01: Ibu memeluk Damar",[(N,"Damar pulang. Ibunya memeluknya erat.")],"Pelukan pelan, air menggenang","Hujan, piano pelan",.5),
(6,"Dekat","Wajah Damar datar dari balik bahu Ibu",[(N,"Damar hanya bertanya satu hal."),(DM,"Bayu sudah mengaku, Bu?")],"Kamera mendekat, Damar tidak berkedip","Musik terputus",1.0),
(6,"Layar HP","Akun Bayu, penuh konten tentang Damar",[(N,"Bayu sudah terkenal, dari cerita sahabatnya yang hilang.")],"Layar bergulir, angka pengikut naik","Bunyi notifikasi",.4),
(6,"Layar HP","Siaran langsung Bayu di jalur gunung",[(BY,"Guys, sore ini saya balik ke gunung tempat Damar hilang!")],"Gambar goyang, komentar mengalir","Suara HP yang tipis",.3),
(6,"Layar HP","Selendang merah muncul di belakang Bayu",[(N,"Di pos terakhir, seseorang menyalipnya."),(PR,"Adu cepat ke puncak, Mas?")],"Komentar berhenti, Bayu menoleh","Suara perempuan jernih, bukan dari HP",.7),
(6,"Layar HP","Layar: Siaran berakhir, 17.45",[(N,"Siarannya mati tepat saat senja.")],"Gambar pecah lalu hitam","Dengung sinyal lalu senyap",1.0),
(6,"Lebar","Pagi hari, pagar batu utuh",[(N,"Paginya, pagar batu itu sudah utuh.")],"Kabut tipis, kamera maju ke batu baru","Burung pagi",.5),
(6,"Sangat dekat","Batu terakhir mengepul, terjepit potongan topi oranye",[(N,"Batu terakhirnya... masih hangat.")],"Uap naik seperti napas","Napas pelan dari dalam batu",1.4),
(7,"Lebar","Perempuan berdiri jauh di jalur, memunggungi kita",[(N,"Kalau di gunung ada orang asing mengajakmu adu cepat..."),(N,"lihat dulu jejak kakinya.")],"Kamera maju, turun ke tanah: jejaknya tidak ada","Angin",.8),
(7,"Medium","Penjual tanpa wajah memakai topi oranye Bayu",[("Suara Bayu (berbisik)","Monggo, Mas... tumbas...")],"Kepalanya menoleh ke penonton, lampu padam","Bisikan, lalu hening",1.2),
(7,"Kartu akhir","Judul, keterangan fiksi dan ajakan mengikuti (logo belum ada)",[],"Label judul menempel di layar gelap","Satu pukulan gong pelan",2.5),
]
assert len(S) == 41 == len(D)

# Waktu final dari audio (data/timing.json ditulis suara/mix.py).
WAKTU = json.load(open(os.path.join(HERE, "..", "data", "timing.json")))
rows = []
for i, ((sec, shot, pic, lines, move, snd, _), w) in enumerate(zip(S, WAKTU["shots"]), 1):
    assert w["id"] == f"S{i:02}"
    rows.append((i, sec, shot, pic, lines, move, snd, w["mulai"], w["selesai"]))
t = WAKTU["total"]
mm = lambda x: f"{int(x//60)}:{x%60:05.2f}"

md = ["# TREATMENT: PASAR SURUP (Storyboard final)", "", "- **Status:** storyboard ACC, waktu final", "- **Format:** 1080x1920 (9:16), 30 fps",
 f"- **Durasi:** {mm(t)}, {len(S)} shot. Waktu dikunci dari audio final (`data/timing.json`), dipakai langsung oleh `timeline.ts`.",
 "- **Sketsa:** `storyboard/bagian-1.png` sampai `bagian-7.png` (konsep, bukan gambar final)",
 "- Dibuat oleh `storyboard/build.py`; ubah isi di sana, bukan di file ini.", "",
 "## Aturan gaya", "- Boneka kertas potong: tekstur kertas, bayangan tipis, sendi paku kuningan, gerak kaku.",
 "- Warna: gunung 2019 kelabu-hijau, alam gaib jingga senja, malam biru gelap, rumah kuning hangat.",
 "- Merah hanya untuk selendang perempuan dan hal penting. Oranye topi khusus penanda Bayu (petunjuk di S38 dan S40).",
 "- Jaket Damar selalu basah, di alam gaib maupun sesudah pulang, karena baginya waktu tidak berjalan.",
 "- Perempuan tidak pernah mengayun kaki dan tidak meninggalkan jejak.", "- Label judul di atas mulai S03; subtitle putih pendek di bawah tengah.", ""]
for sec, name in SEC.items():
    rs = [r for r in rows if r[1] == sec]
    md += [f"## {sec}. {name} ({mm(rs[0][7])} - {mm(rs[-1][8])})", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Gerakan | Suara |", "|---|---|---|---|---|---|---|"]
    md += [f"| S{i:02} | {mm(a)}-{mm(b)} | {sh} | {pic} | {'<br>'.join(f'**{w}:** {l}' for w, l in ls) or '-'} | {mv} | {sn} |" for i, _, sh, pic, ls, mv, sn, a, b in rs] + [""]
open(os.path.join(HERE, "..", "TREATMENT.md"), "w").write("\n".join(md))

DEFS = """<svg width="0" height="0" style="position:absolute"><defs>
<filter id="cut" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="1.5" dy="2.5" stdDeviation="1.6" flood-opacity=".45"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .02" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 -.33"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 .9 0 0 -.38"/></filter>
<radialGradient id="glow"><stop offset="0" stop-color="#ffd772" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" r=".8"><stop offset=".5" stop-opacity="0"/><stop offset="1" stop-opacity=".55"/></radialGradient>
<clipPath id="scr"><rect x="50" y="102" width="170" height="302" rx="6"/></clipPath><clipPath id="pst"><rect x="75" y="170" width="120" height="100"/></clipPath><clipPath id="ava"><circle cx="135" cy="172" r="32"/></clipPath>
</defs></svg>"""
def panel(i):
    tag = "" if i < 3 or i == 41 else P("M84 50 L186 47 L188 63 L83 66Z", "#d9b384") + T(135, 60, "PASAR SURUP", 9, "#2a1a10", 'text-anchor="middle" font-weight="700" letter-spacing="1.5"')
    return f'<svg viewBox="0 0 270 480">{D[i]}<rect width="270" height="480" filter="url(#paper)" opacity=".5"/><rect width="270" height="480" filter="url(#grain)" opacity=".25"/><rect width="270" height="480" fill="url(#vig)"/>{tag}</svg>'
h = ["<!doctype html><meta charset=utf-8><style>*{box-sizing:border-box}body{margin:0;background:#1a1613;color:#efe6d6;font:17px/1.35 'Liberation Sans',Arial,sans-serif}section{width:1500px;padding:36px}h1{font-size:34px;margin:0 0 4px}.m{color:#c9b89c;margin:0 0 24px;font-size:19px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:28px 22px}.c svg{width:100%;display:block;border-radius:6px}.h{display:flex;justify-content:space-between;margin:10px 0 6px;font-weight:700;font-size:19px}.h span:last-child{color:#e0a15f}.l{margin:0 0 5px}.l b{color:#e0a15f}.x{color:#b9ab95;font-size:15px;margin:3px 0}</style>", DEFS]
for sec, name in SEC.items():
    rs = [r for r in rows if r[1] == sec]
    h.append(f'<section id="b{sec}"><h1>{sec}. {name}</h1><p class=m>Pasar Surup, storyboard final &nbsp;|&nbsp; {mm(rs[0][7])} - {mm(rs[-1][8])} &nbsp;|&nbsp; sketsa konsep, bukan gambar final</p><div class=g>')
    for i, _, sh, pic, ls, mv, sn, a, b in rs:
        h.append(f'<div class=c>{panel(i)}<div class=h><span>S{i:02} {sh}</span><span>{b-a:.1f} dtk</span></div>' + "".join(f"<p class=l><b>{w}:</b> {html.escape(l)}</p>" for w, l in ls) + f"<p class=x>Gerak: {mv}</p><p class=x>Suara: {sn}</p></div>")
    h.append("</div></section>")
open(os.path.join(HERE, "sheets.html"), "w").write("\n".join(h))
print(mm(t), len(S))
