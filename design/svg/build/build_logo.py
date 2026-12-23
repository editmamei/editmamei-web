"""Draw the Editmamei logo set as SVG.

    python design/svg/build/build_logo.py [font.ttf]

The letters come from letters.json. Give a font to read them again from it, for example after its E changes.
Every shape is a plain filled outline: no masks, clips or strokes, except the ring's strokes in the color marks.
"""
import json
import math
import sys
from pathlib import Path

from shapely import LineString, MultiPolygon, Polygon, union_all
from shapely.geometry.polygon import orient

HERE = Path(__file__).resolve().parent
OUT = HERE.parent
LETTERS = HERE / "letters.json"

EVER, LIME, CREAM, PALE, WHITE, BLACK = "#143731", "#92c33e", "#ceff8c", "#cbea94", "#ffffff", "#000000"
DEEP, MID, AQUA, MINT, CLAY = "#0f2922", "#3f7a4f", "#5fb39c", "#a8d3a8", "#a8512f"

# inside: the panel within the E's frame. side: the depth behind it.
LIGHT = dict(inside=PALE, side=EVER, frame=LIME, spark=LIME, ring=(DEEP, EVER, MID, LIME, LIME))
DARK = dict(inside=CREAM, side=AQUA, frame=LIME, spark=CREAM, ring=(AQUA, AQUA, MINT, LIME, CREAM))

C = 511.5
OUTER = 488.15  # the ring's outer edge
A0, A1 = 57.87, 391.73  # the ring runs from its dark end beside the spark round to its light end
FRAME, AIR, LINE, GAP = 13.5, 9, 9, 9.5  # the lime edge, the space inside it, one engraved line, the space before the side
DX, DY = 53, 44.7  # how far back the side goes
VB = (20, 20, 984, 984)


# ---------------------------------------------------------------- letters
def read_letters(path):
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.ttLib import TTFont

    sys.path.insert(0, str(OUT / "2026-11" / "build"))
    from wordmark import _kern_value

    font = TTFont(path)
    gs, cmap = font.getGlyphSet(), font.getBestCmap()
    pen = DecomposingRecordingPen(gs)
    gs[cmap[ord("E")]].draw(pen)
    e, n = [], 14
    for op, a in pen.value:
        if op == "moveTo":
            if e:
                raise SystemExit("the E should be one outline")
            e = [a[0]]
        elif op == "lineTo":
            e.append(a[0])
        elif op == "qCurveTo":
            p, pts = e[-1], list(a)
            for i in range(len(pts) - 1):
                c = pts[i]
                q = pts[-1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                e += [tuple((1 - t) ** 2 * p[j] + 2 * (1 - t) * t * c[j] + t * t * q[j] for j in (0, 1)) for t in (k / n for k in range(1, n + 1))]
                p = q
        elif op == "curveTo":
            p, (b, c, q) = e[-1], a
            e += [tuple((1 - t) ** 3 * p[j] + 3 * (1 - t) ** 2 * t * b[j] + 3 * (1 - t) * t * t * c[j] + t**3 * q[j] for j in (0, 1)) for t in (k / n for k in range(1, n + 1))]

    def line(text, tracking=0):
        out, x = SVGPathPen(gs, ntos=lambda v: f"{v:g}"), 0
        names = [cmap[ord(ch)] for ch in text]
        for g, after in zip(names, names[1:] + [None]):
            gs[g].draw(TransformPen(out, (1, 0, 0, -1, x, 0)))
            x += gs[g].width + ((_kern_value(font, g, after) + tracking) if after else 0)
        return {"d": out.getCommands(), "width": x}

    u = font["head"].unitsPerEm
    data = {
        "cap": max(y for _, y in e),
        "E": [[round(x, 2), round(-y, 2)] for x, y in e],
        "name": line("Editmamei"),
        "studio": line("DESIGN STUDIO", 0.17 * u),
    }
    LETTERS.write_text(json.dumps(data) + "\n", encoding="utf-8", newline="\n")


# ---------------------------------------------------------------- shapes
def path(shape):
    """An outline as SVG path data. Holes run the other way, so the default fill rule leaves them open."""
    if shape.geom_type == "Polygon":
        shape = MultiPolygon([shape])
    rings = []
    for g in shape.geoms:
        if g.geom_type == "Polygon" and g.area > 0.5:
            g = orient(g)
            rings += [g.exterior, *g.interiors]
    return "".join("M" + "L".join(f"{round(x, 2):g} {round(y, 2):g}" for x, y in list(r.coords)[:-1]) + "Z" for r in rings)


def inset(shape, by):
    return shape.buffer(-by, join_style="mitre", mitre_limit=4)


def crossings(e, x):
    """Where the outline crosses the vertical at x, top to bottom."""
    pts = list(e.exterior.coords)
    return sorted(ay + (by - ay) * (x - ax) / (bx - ax) for (ax, ay), (bx, by) in zip(pts, pts[1:]) if (ax <= x) != (bx <= x))


def engraving(e):
    """Two lines along each arm, following its slope, and even lines down the stem between them."""
    left, _, right, _ = e.bounds
    x = left
    while len(crossings(e, x + 1)) < 6:  # the stem ends where three arms begin
        x += 1
        if x > right:
            raise SystemExit("this E does not have three arms")
    root = x + 0.18 * (right - left)  # past the cut under the top arm
    tip = root
    while len(crossings(e, tip + 2)) == 6:
        tip += 1
    xs = [root + (tip - 12 - root) * i / 16 for i in range(17)]  # stops short of the arms' slanted ends
    rows = [crossings(e, q) for q in xs]
    lines, levels = [], []
    off = FRAME + AIR + LINE / 2
    for edge in range(6):
        ys = [r[edge] + (off if edge % 2 == 0 else -off) for r in rows]
        run = ys[-1] + (ys[-1] - ys[-2]) / (xs[-1] - xs[-2]) * (right + 20 - xs[-1])
        lines.append([(left, ys[0]), *zip(xs, ys), (right + 20, run)])
        levels.append(ys[0])
    for a, b in ((levels[1], levels[2]), (levels[3], levels[4])):
        n = round((b - a) / 25)
        lines += [[(left, a + (b - a) * k / n), (x + 1, a + (b - a) * k / n)] for k in range(1, n)]
    drawn = union_all([LineString(q).buffer(LINE / 2, cap_style="flat", join_style="mitre") for q in lines])
    return drawn.intersection(inset(e, FRAME + AIR))


def letter():
    """The E in the 1024 canvas, and its side: the shape swept back by (DX, DY), without the E itself."""
    pts = data["E"]
    left, top = min(x for x, _ in pts), min(y for _, y in pts)
    wide, high = max(x for x, _ in pts) - left, max(y for _, y in pts) - top
    k = (622 - DY) / high
    ox, oy = 504 - (wide * k + DX) / 2, 207
    pts = [((x - left) * k + ox, (y - top) * k + oy) for x, y in pts]
    e = Polygon(pts)
    panels = [Polygon([a, b, (b[0] + DX, b[1] + DY), (a[0] + DX, a[1] + DY)]) for a, b in zip(pts, pts[1:] + pts[:1])]
    swept = union_all([e, Polygon([(x + DX, y + DY) for x, y in pts]), *(p.buffer(0) for p in panels if p.area > 0)])
    return e, swept


def mix(stops, t):
    i = min(int(t * (len(stops) - 1)), len(stops) - 2)
    f = t * (len(stops) - 1) - i
    a, b = ([int(s[k : k + 2], 16) for k in (1, 3, 5)] for s in stops[i : i + 2])
    return "#" + "".join(f"{round(x + (y - x) * f):02x}" for x, y in zip(a, b))


def at(deg, r):
    return C + r * math.cos(math.radians(deg)), C - r * math.sin(math.radians(deg))


def ring(col, w, n=120):
    """One color: a single outline. Several: SVG has no gradient that follows a circle, so 120 short arcs, each with its own."""
    r = OUTER - w / 2
    if isinstance(col, str):
        arc = LineString([at(A0 + (A1 - A0) * i / 720, r) for i in range(721)])
        return "", f'<path d="{path(arc.buffer(w / 2, quad_segs=24))}" fill="{col}"/>'
    defs = arcs = ""
    for i in range(n):
        a, b = A0 + (A1 - A0) * i / n, A0 + (A1 - A0) * (i + 1) / n
        (x0, y0), (x1, y1) = at(a, r), at(b + (0.15 if i < n - 1 else 0), r)  # a hair of overlap hides the seams
        defs += (f'<linearGradient id="r{i}" gradientUnits="userSpaceOnUse" x1="{x0:.2f}" y1="{y0:.2f}" x2="{x1:.2f}" y2="{y1:.2f}">'
                 f'<stop stop-color="{mix(col, i / n)}"/><stop offset="1" stop-color="{mix(col, (i + 1) / n)}"/></linearGradient>')
        arcs += f'<path d="M{x0:.2f} {y0:.2f}A{r:.2f} {r:.2f} 0 0 0 {x1:.2f} {y1:.2f}" stroke="url(#r{i})"/>'
    caps = "".join(f'<circle cx="{at(a, r)[0]:.2f}" cy="{at(a, r)[1]:.2f}" r="{w / 2}" fill="{c}"/>' for a, c in ((A0, col[0]), (A1, col[-1])))
    return defs, f'<g fill="none" stroke-width="{w}">{arcs}</g>{caps}'


def spark(col, small=False):
    grow = ' transform="translate(856 167) scale(1.12) translate(-856 -167)"' if small else ""
    return f'<path d="{data["spark"]}" fill="{col}"{grow}/>'


def fill(shape, col):
    return f'<path d="{path(shape)}" fill="{col}"/>'


# ---------------------------------------------------------------- the mark
def color(t, disc=None):
    defs, body = ring(t["ring"], 32)
    if disc:
        body = f'<circle cx="{C}" cy="{C}" r="{OUTER - 16}" fill="{disc}"/>' + body
    frame = E.difference(inset(E, FRAME))
    side = SWEPT.difference(E.buffer(GAP, join_style="mitre", mitre_limit=4))
    return defs, body + spark(t["spark"]) + fill(side, t["side"]) + fill(inset(E, FRAME / 2), t["inside"]) + fill(frame, t["frame"]) + fill(engraving(E), t["frame"])


def small(t, disc=None):
    """For 48 px and below: no engraved lines, a thicker ring, a larger spark, and no gap before the side."""
    defs, body = ring(t["ring"], 44)
    if disc:
        body = f'<circle cx="{C}" cy="{C}" r="{OUTER - 22}" fill="{disc}"/>' + body
    # without the lime lines the panel would look paler than on the full mark, so it takes some of their color
    return defs, body + spark(t["spark"], True) + fill(SWEPT, t["side"]) + fill(E, t["frame"]) + fill(inset(E, FRAME), mix((t["inside"], LIME), 0.45))


def one(col):
    shapes = union_all([E.difference(inset(E, FRAME)), engraving(E), SWEPT.difference(E.buffer(GAP, join_style="mitre", mitre_limit=4))])
    return "", ring(col, 32)[1] + spark(col) + fill(shapes, col)


def stitched(back):
    """A solid face on a solid side: nothing too thin to stitch."""
    return "", ring(back, 32)[1] + spark(LIME) + fill(SWEPT, back) + fill(E, LIME)


# ---------------------------------------------------------------- the files
def doc(defs, body, vb):
    x, y, w, h = vb
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:g} {y:g} {w:g} {h:g}" width="{w:.0f}" height="{h:.0f}">'
            + (f"<defs>{defs}</defs>" if defs else "") + body + "</svg>\n")


def words(key, x, baseline, cap, col):
    k = cap / data["cap"]
    return f'<path transform="translate({x:.1f} {baseline:.1f}) scale({k:.5f})" d="{data[key]["d"]}" fill="{col}"/>', data[key]["width"] * k


def lockup(kind, mark, col, second=None):
    defs, body = mark
    m = VB[2]

    def placed(x, y):
        return f'<g transform="translate({x - VB[0]:.1f} {y - VB[1]:.1f})">{body}</g>'

    if kind == "horizontal":
        cap = 0.40 * m
        text, w = words("name", 1.13 * m, (m + cap) / 2, cap, col)
        return doc(defs, placed(0, 0) + text, (0, 0, 1.13 * m + w + 10, m))
    if kind == "stacked":
        cap = 0.25 * m
        w = words("name", 0, 0, cap, col)[1]
        width = max(m, w)
        base = 1.12 * m + cap
        return doc(defs, placed((width - m) / 2, 0) + words("name", (width - w) / 2, base, cap, col)[0], (0, 0, width, base + 0.07 * m))
    # design studio: the name over spaced capitals, with room round the edge
    cap, cap2, pad = 0.317 * m, 0.142 * m, 0.14 * m
    x = pad + 1.175 * m
    top = pad + (m - cap - 0.19 * m - cap2) / 2
    a, w = words("name", x, top + cap, cap, col)
    b, w2 = words("studio", x, top + cap + 0.19 * m + cap2, cap2, second)
    return doc(defs, placed(pad, pad) + a + b, (0, 0, x + max(w, w2) + pad, m + 2 * pad))


if __name__ == "__main__":
    if len(sys.argv) > 1:
        read_letters(sys.argv[1])
    data = json.loads(LETTERS.read_text(encoding="utf-8")) | json.loads((HERE / "spark.json").read_text(encoding="utf-8"))
    E, SWEPT = letter()
    out = {
        "mark": doc(*color(LIGHT), VB),
        "mark-on-dark": doc(*color(DARK), VB),
        "mark-disc": doc(*color(LIGHT, WHITE), VB),
        "mark-small": doc(*small(LIGHT), VB),
        "mark-small-on-dark": doc(*small(DARK), VB),
        "mark-small-disc": doc(*small(LIGHT, WHITE), VB),
        "mark-embroidery-light-fabric": doc(*stitched(EVER), VB),
        "mark-embroidery-dark-fabric": doc(*stitched(CREAM), VB),
    }
    cap, wide = data["cap"], data["name"]["width"]
    for name, col in (("evergreen", EVER), ("white", WHITE), ("black", BLACK)):
        out[f"mark-1c-{name}"] = doc(*one(col), VB)
        out[f"wordmark-{name}"] = doc("", f'<path transform="scale(.5)" d="{data["name"]["d"]}" fill="{col}"/>', (-10, -cap / 2 - 40, wide / 2 + 20, cap / 2 + 80))
    for kind in ("horizontal", "stacked"):
        out[f"lockup-{kind}-on-light"] = lockup(kind, color(LIGHT), EVER)
        out[f"lockup-{kind}-on-dark"] = lockup(kind, color(DARK), WHITE)
        out[f"lockup-{kind}-1c-white"] = lockup(kind, one(WHITE), WHITE)
        out[f"lockup-{kind}-1c-evergreen"] = lockup(kind, one(EVER), EVER)
    out["lockup-design-studio-on-light"] = lockup("studio", color(LIGHT), EVER, CLAY)
    out["lockup-design-studio-on-dark"] = lockup("studio", color(DARK), WHITE, CREAM)
    for name, svg in out.items():
        (OUT / f"editmamei-{name}.svg").write_text(svg, encoding="utf-8", newline="\n")
    print(f"wrote {len(out)} files to {OUT}")
