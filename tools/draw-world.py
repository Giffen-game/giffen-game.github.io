"""Draw the world below the skyline at native resolution (1 px = 1 art pixel; CSS scales it 3x/4x, pixelated).
Run from anywhere with Pillow:  python3 tools/draw-world.py
Order down the page: embankment street -> exchange floors (repeat) -> vault. Plus the brass board frame and podium medals.
Palette: the skyline's night colours (index.html NIGHTP) and the game's amber, green, red and gold."""
from pathlib import Path
from PIL import Image, ImageDraw
import math
import random

OUT = Path(__file__).resolve().parents[1] / "art"
OUT.mkdir(exist_ok=True)
INK, NAVY, NAVY2, SLATE, IRON, EDGE = "#06090f", "#0b111c", "#111a29", "#1e2a3a", "#2c3a4c", "#46566a"
STONE, STONE2, STONE3 = "#3a3a40", "#4a4950", "#5d5b60"
OAKD, OAK, GRAIN = "#1e1714", "#2e221c", "#45322a"
BRASSD, BRASS, GOLD, CREAM = "#6b4b22", "#aa793e", "#e6b85d", "#f3dfae"
AMBER, GREEN, RED, GLOW = "#ffb000", "#39d353", "#ff5a4f", "#ffcf5a"
GREEND, REDD, AMBERD = "#1d5a2a", "#6a2724", "#6b4a06"


def canvas(w, h, bg):
    im = Image.new("RGB", (w, h), bg)
    d = ImageDraw.Draw(im)
    def box(x, y, w_, h_, c):
        if w_ > 0 and h_ > 0: d.rectangle((x, y, x + w_ - 1, y + h_ - 1), fill=c)
    def px(x, y, c):
        if 0 <= x < w and 0 <= y < h: im.putpixel((x % w, y), Image.new("RGB", (1, 1), c).getpixel((0, 0)))
    return im, box, px


def street(strip=False):
    """Embankment: granite parapet at the river's edge, lamps, railings and a bench on paving, the road, then the ground cut away to the exchange ceiling.
    strip=True: the home page's street strip (strip.png), without the phone box and cab, which index.html draws and animates."""
    W, H = 192, 84
    im, box, px = canvas(W, H, NAVY)
    R = random.Random(7)
    # granite parapet (its top meets the river at the bottom of the skyline)
    box(0, 0, W, 2, STONE3); box(0, 2, W, 1, STONE2)
    for y0 in (3, 8):
        box(0, y0, W, 5, STONE)
        off = 0 if y0 == 3 else 8
        for x in range(off, W, 16): box(x, y0, 1, 5, "#2b2b31")
        box(0, y0 + 4, W, 1, "#2b2b31")
        for i in range(10): px(R.randrange(W), y0 + 1 + R.randrange(3), STONE2)
    box(0, 13, W, 1, INK)
    # pavement, back to front
    box(0, 14, W, 10, "#262a33")
    for y in (17, 21):
        box(0, y, W, 1, "#1d2129")
    for x in range(0, W, 12):
        box(x, 14, 1, 3, "#1d2129"); box(x + 6, 17, 1, 4, "#1d2129"); box(x + 3, 21, 1, 3, "#1d2129")
    # railings along the parapet
    box(0, 8, W, 1, IRON)
    for x in range(1, W, 3): box(x, 8, 1, 6, IRON); px(x, 7, EDGE)
    # bench
    def bench(x):
        box(x, 15, 18, 1, GRAIN); box(x, 17, 18, 2, OAK); box(x, 17, 18, 1, GRAIN)
        for xx in (x + 1, x + 16): box(xx, 19, 1, 3, INK)
    bench(60); bench(158)
    # lamp posts: dolphin base, fluted post, lantern with a warm dithered glow
    def lamp(x):
        for dy in range(-7, 8):
            for dx in range(-7, 8):
                r = dx * dx + dy * dy
                if r < 49 and (dx + dy) % 2 == 0 and r > 6:
                    c = "#3a3326" if r > 20 else "#5a4a2a"
                    if 3 + dy >= 0: px((x + dx) % W, 3 + dy, c)
        box(x - 1, 1, 3, 5, GLOW); px(x, 2, "#fff3c4"); box(x - 2, 0, 5, 1, INK); box(x - 2, 6, 5, 1, INK)
        box(x, 7, 1, 15, INK); px(x - 1, 8, INK); px(x + 1, 8, INK)
        box(x - 1, 19, 3, 3, INK); box(x - 2, 22, 5, 1, INK)
        for yy in range(23, 26): px(x - 3 + (yy - 23), yy, "#3a3326")
    for x in (24, 120): lamp(x)
    # red telephone box
    if not strip: box(92, 4, 9, 20, "#8f1d22"); box(92, 4, 9, 1, "#b8282d"); box(93, 5, 7, 2, "#ffcf5a")
    if not strip:
        box(93, 8, 7, 13, "#6a1519")
        for yy in range(9, 20, 3): box(94, yy, 5, 2, "#d9b46a")
        box(91, 23, 11, 1, INK)
    # kerb and road
    box(0, 24, W, 2, STONE2); box(0, 26, W, 1, INK)
    box(0, 27, W, 13, "#14171d")
    for x in range(6, W, 24): box(x, 33, 12, 1, "#c9a02e")
    for i in range(30): px(R.randrange(W), 28 + R.randrange(11), "#1b1f27")
    # a black cab and a bus wheel arch passing (static)
    def cab(x):
        box(x + 2, 29, 10, 3, "#111"); box(x, 32, 16, 4, "#151820"); box(x + 3, 30, 4, 2, "#2c3a4c"); box(x + 8, 30, 3, 2, "#2c3a4c")
        px(x + 15, 33, GLOW); px(x, 33, RED); box(x + 2, 36, 3, 2, INK); box(x + 11, 36, 3, 2, INK)
    if not strip: cab(140)
    box(0, 40, W, 1, STONE2); box(0, 41, W, 1, INK)
    if strip:  # far kerb, then a stone cornice where the strip meets the exchange below
        out = im.crop((0, 0, W, 48)); d = ImageDraw.Draw(out)
        d.rectangle((0, 42, W - 1, 43), fill=STONE3); d.rectangle((0, 44, W - 1, 44), fill=STONE)
        for x in range(0, W, 4): d.rectangle((x, 45, x + 1, 46), fill=STONE2); d.rectangle((x + 2, 45, x + 3, 46), fill="#2b2b31")
        d.rectangle((0, 47, W - 1, 47), fill=INK)
        out.save(OUT / "strip.png", optimize=True)
        return
    # ground cut away: soil and brick with pipes and a cable
    for y in range(42, 62):
        for x in range(W):
            n = (x * 7 + y * 13 + (x * y) % 5) % 23
            px(x, y, "#18130f" if n < 15 else "#21190f" if n < 21 else "#2a2015")
    for x in range(0, W, 2): px(x, 42, "#2a2015")
    box(0, 47, W, 3, IRON); box(0, 47, W, 1, EDGE); box(0, 50, W, 1, INK)
    for x in range(10, W, 40): box(x, 46, 3, 5, EDGE)
    box(0, 54, W, 1, "#3a1d14")
    for x in range(0, W, 2): px(x, 55, "#3a1d14")
    # brick arch line of the exchange roof
    for y in range(58, 66):
        off = 0 if (y // 2) % 2 else 3
        for x in range(W):
            mortar = y % 2 == 1 or (x + off) % 6 == 0
            px(x, y, "#2a1a16" if mortar else "#4a2a22")
    # cornice: stone mouldings and dentils
    box(0, 66, W, 2, STONE3); box(0, 68, W, 1, STONE); box(0, 69, W, 3, STONE2)
    for x in range(0, W, 4): box(x, 72, 2, 2, STONE2); box(x + 2, 72, 2, 2, "#2b2b31")
    box(0, 74, W, 1, STONE); box(0, 75, W, 1, INK)
    # hall frieze: the exchange's lit name board in amber pips
    box(0, 76, W, 8, OAKD); box(0, 76, W, 1, GRAIN); box(0, 83, W, 1, INK)
    for x in range(2, W, 4): px(x, 79, AMBERD); px(x + 1, 80, AMBERD)
    im.save(OUT / "street.png", optimize=True)


def floor():
    """One storey of the exchange, repeating down the page: quote boards between stone pilasters, panelled dado, parquet."""
    W, H = 96, 64
    im, box, px = canvas(W, H, "#0e1219")
    R = random.Random(3)
    # back wall: dark plaster with a faint vertical stripe
    for x in range(0, W, 6): box(x, 0, 1, 40, "#121721")
    # quote board between pilasters
    box(14, 6, 68, 28, INK); box(14, 6, 68, 1, BRASS); box(14, 33, 68, 1, BRASSD); box(14, 6, 1, 28, BRASSD); box(81, 6, 1, 28, BRASSD)
    rows = [[(R.random() < .6, [(k, R.randrange(2)) for k in range(R.randrange(2, 5))]) for i in range(8)] for j in range(4)]
    def quotes(f):
        for j in range(4):
            y = 9 + j * 6
            for i, (up, ks) in enumerate(rows[(j + f) % 4]):
                x = 17 + i * 8
                col = GREEND if up else REDD
                box(x, y, 6, 4, "#0c0f14")
                for k, dy in ks: px(x + k + 1, y + 1 + dy, col)
                px(x + 5, y + (0 if up else 3), GREEN if up else RED)
            box(16, y + 4, 64, 1, "#0d1016")
    quotes(0)
    # pilasters with capitals and bases
    for x in (2, 86):
        box(x, 2, 8, 38, STONE); box(x + 1, 2, 1, 38, STONE2); box(x + 6, 2, 1, 38, "#2b2b31")
        for xx in range(x + 2, x + 6, 2): box(xx, 6, 1, 30, "#323238")
        box(x - 1, 0, 10, 3, STONE3); box(x - 1, 3, 10, 1, STONE)
        box(x - 1, 38, 10, 2, STONE3)
    # wall sconces
    for x in (12, 84):
        px(x, 14, GLOW); px(x, 15, BRASS); px(x, 16, BRASS)
    # dado rail and panelling
    box(0, 40, W, 1, BRASS); box(0, 41, W, 1, BRASSD)
    box(0, 42, W, 14, OAK)
    for x in range(0, W, 24):
        box(x + 2, 44, 20, 10, OAKD); box(x + 2, 44, 20, 1, GRAIN); box(x + 2, 44, 1, 10, GRAIN)
        box(x + 3, 53, 19, 1, "#120d0b")
    box(0, 56, W, 1, INK)
    # parquet floor, herringbone hint
    box(0, 57, W, 7, "#3a2a1c")
    for x in range(W):
        for y in range(57, 64):
            if (x + (y - 57) * 2) % 8 == 0 or (x - (y - 57) * 2) % 8 == 4: px(x, y, "#2a1e15")
    box(0, 57, W, 1, "#5a4430")
    box(0, 63, W, 1, INK)
    im.save(OUT / "floor.png", optimize=True)
    for f in (1, 2, 3):  # styles.css swaps these in on the home page so the prices scroll
        quotes(f); im.save(OUT / f"floor{f}.png", optimize=True)


def wall():
    """Embankment wall tile behind the Daily card on the home page, down to the street strip."""
    W, H = 32, 12
    im, box, px = canvas(W, H, "#24242a")
    for y0, off in ((0, 0), (6, 16)):
        box(0, y0 + 5, W, 1, "#18181d")
        for x in range(off, off + W, 32): box(x % W, y0, 1, 5, "#18181d")
        box(0, y0, W, 1, "#2c2c33")
    for x, y in ((5, 2), (21, 8), (12, 3), (27, 9)): px(x, y, "#1d1d22")
    im.save(OUT / "wall.png", optimize=True)


def vault():
    """The vault at the bottom of the page: a concrete slab, steel deposit boxes, a round vault door and gold on the floor."""
    W, H = 160, 96
    im, box, px = canvas(W, H, NAVY)
    # reinforced slab
    for y in range(0, 10):
        for x in range(W):
            n = (x * 5 + y * 11) % 17
            px(x, y, "#2e3036" if n < 12 else "#36383f")
    for x in range(3, W, 8): px(x, 4, "#7a5a3a"); px(x + 1, 4, "#7a5a3a")
    box(0, 10, W, 1, INK)
    # steel wall with deposit boxes
    box(0, 11, W, 66, "#1a222d")
    for x in range(0, W, 2): px(x, 11, "#26303c")
    for j in range(6):
        for i in range(8):
            x, y = 3 + i * 10, 14 + j * 10
            box(x, y, 9, 9, "#263140"); box(x, y, 9, 1, "#3a4a5c"); box(x, y, 1, 9, "#3a4a5c")
            box(x + 8, y, 1, 9, INK); box(x, y + 8, 9, 1, INK)
            box(x + 3, y + 3, 3, 2, BRASSD); px(x + 4, y + 3, GOLD)
    # round vault door on the right half
    cx, cy, r = 122, 44, 28
    for y in range(cy - r - 3, cy + r + 4):
        for x in range(cx - r - 3, cx + r + 4):
            d2 = (x - cx) ** 2 + (y - cy) ** 2
            if d2 <= (r + 3) ** 2:
                c = INK if d2 > (r + 2) ** 2 else "#3c4a5a" if d2 > r * r else "#2c3846" if d2 > (r - 4) ** 2 else "#344252"
                if (r - 4) ** 2 >= d2 > (r - 5) ** 2: c = "#1a222d"
                if d2 <= 36: c = "#46566a"
                px(x, y, c)
    for a in range(12):  # bolts round the rim
        t = a * math.pi / 6
        bx, by = round(cx + math.cos(t) * (r - 2)), round(cy + math.sin(t) * (r - 2))
        box(bx - 1, by - 1, 2, 2, "#6e7f92"); px(bx - 1, by - 1, "#9aa8b6")
    for t in range(0, 6):  # spoked wheel
        ang = t * math.pi / 3
        for s in range(6, 18):
            px(round(cx + math.cos(ang) * s), round(cy + math.sin(ang) * s), BRASS)
    for y in range(cy - 2, cy + 3):
        for x in range(cx - 2, cx + 3): px(x, y, GOLD)
    px(cx - 1, cy - 1, CREAM)
    # floor and gold bars
    box(0, 77, W, 1, "#46566a"); box(0, 78, W, 18, "#14181f")
    for x in range(0, W, 10): box(x, 78, 1, 18, "#0f1218")
    def bars(x, rows):
        for j, n in enumerate(rows):
            for i in range(n):
                bx, by = x + i * 7 + j * 3, 76 - j * 3
                box(bx, by, 7, 3, BRASS); box(bx + 1, by, 5, 1, GOLD); px(bx + 2, by, CREAM); box(bx, by + 2, 7, 1, BRASSD)
    bars(10, [5, 4, 3]); bars(70, [3, 2])
    for x in range(0, W, 3): px(x, 95, INK)
    im.save(OUT / "vault.png", optimize=True)


def frame():
    """9-slice brass board frame: 4 px border with a rivet in each corner (CSS border-image-slice: 4)."""
    S = 12
    im, box, px = canvas(S, S, "#0d1118")
    box(0, 0, S, S, INK)
    box(1, 1, S - 2, S - 2, BRASS)
    box(1, 1, S - 2, 1, GOLD); box(1, 1, 1, S - 2, GOLD)
    box(1, S - 2, S - 2, 1, BRASSD); box(S - 2, 1, 1, S - 2, BRASSD)
    box(2, 2, S - 4, S - 4, BRASSD)
    box(3, 3, S - 6, S - 6, INK)
    box(4, 4, S - 8, S - 8, "#0d1118")
    for x, y in ((1, 1), (S - 3, 1), (1, S - 3), (S - 3, S - 3)):
        box(x, y, 2, 2, BRASSD); px(x, y, CREAM)
    im.save(OUT / "frame.png", optimize=True)


def medals():
    """Podium medals 12x16: ribbon and disc for gold, silver, bronze, side by side."""
    W, H = 36, 16
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    sets = [("#ffd84a", "#c98f1c", "#fff3b0", "#7a4b0c"), ("#d6dee6", "#8d9aa8", "#ffffff", "#4a5560"), ("#d9905a", "#9a5a2e", "#f4c39a", "#5a3016")]
    ribbons = [("#c8252b", "#2b5bb8"), ("#2b5bb8", "#c8252b"), ("#2f8f4e", "#c8252b")]
    for k, (base, dark, light, ink) in enumerate(sets):
        o = k * 12
        a, b = ribbons[k]
        for y in range(0, 6):
            d.point((o + 3 + y // 2, y), fill=a); d.point((o + 4 + y // 2, y), fill=a)
            d.point((o + 8 - y // 2, y), fill=b); d.point((o + 7 - y // 2, y), fill=b)
        for y in range(5, 16):
            for x in range(0, 12):
                dx, dy = x - 5.5, y - 10.5
                r = dx * dx + dy * dy
                if r <= 26:
                    c = ink if r > 20 else dark if (dx + dy) > 3 else base
                    if r <= 20 and (dx + dy) < -4: c = light
                    d.point((o + x, y), fill=c)
        # rank number in the disc
        digits = {0: ["..#", ".##", "..#", "..#", ".###"], 1: [".##.", "...#", "..#.", ".#..", ".###"], 2: [".##.", "...#", "..#.", "...#", ".##."]}[k]
        for yy, row in enumerate(digits):
            for xx, ch in enumerate(row):
                if ch == "#": d.point((o + 3 + xx, 8 + yy), fill=ink)
    im.save(OUT / "medals.png", optimize=True)


for f in (street, lambda: street(strip=True), floor, wall, vault, frame, medals):
    f()
print("drew", ", ".join(p.name for p in sorted(OUT.glob("*.png"))))
