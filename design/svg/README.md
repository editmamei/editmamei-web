# Editmamei logo SVGs

The logo as vectors: a slab E in light green with engraved lines and a dark side, inside a ring with a spark. Drawn 2026-12-23. `../Editmamei-icon.png` (1024 px) is the same mark as a raster. Never deployed: `design/` is not served.

`npm run build:favicons` makes the site's icons from the two PNGs. Their file names never change: emails, the MCP registry and several directories load them from the site. After a new mark, raise the `?v=` on the icon links in `src/app.html`, the header and the footer.

## Files

| File                                                             | Use                                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------------------- |
| `editmamei-mark.svg`                                             | The mark, transparent. Light backgrounds.                             |
| `editmamei-mark-on-dark.svg`                                     | The mark for dark backgrounds: a lighter side, ring and spark.        |
| `editmamei-mark-disc.svg`                                        | The mark on a white disc, for a background you can't choose.          |
| `editmamei-mark-small{,-on-dark,-disc}.svg`                      | 48 px and below: no engraved lines, a thicker ring, a larger spark.   |
| `editmamei-mark-1c-{evergreen,white,black}.svg`                  | One color. Screen print, single-ink print, laser.                     |
| `editmamei-mark-embroidery-{light,dark}-fabric.svg`              | Embroidery: a solid face on a solid side, nothing too thin to stitch. |
| `editmamei-wordmark-{evergreen,white,black}.svg`                 | The name as outlines.                                                 |
| `editmamei-lockup-{horizontal,stacked}-on-{light,dark}.svg`      | Mark and name.                                                        |
| `editmamei-lockup-{horizontal,stacked}-1c-{white,evergreen}.svg` | Mark and name in one color.                                           |
| `editmamei-lockup-design-studio-on-{light,dark}.svg`             | Mark and name with "Design Studio" below.                             |
| `2026-11/`                                                       | The mark before this one, its build scripts and its explorations.     |

Colors: lime `#92c33e` (frame, lines, spark), light green `#cbea94` (inside the E), evergreen `#143731` (its side). On dark: lime cream `#ceff8c` inside, aqua `#5fb39c` for the side. The ring runs from `#0f2922` through evergreen and `#3f7a4f` to lime; on dark, from aqua through `#a8d3a8` and lime to lime cream.

## Rebuild

Needs Python with shapely.

```sh
python design/svg/build/build_logo.py
```

`build/letters.json` holds the outlines of the E, the name and "Design Studio", taken from the draft of the brand's own typeface. If a letter changes there, pass the font file as an argument (needs fontTools) to read them again. `build/spark.json` is the November spark, unchanged. The build is deterministic.

After a rebuild, render `editmamei-mark.svg` and `editmamei-mark-small.svg` to `../Editmamei-icon.png` and `../Editmamei-icon-small.png`: 984 px, centered on a transparent 1024 px canvas.
