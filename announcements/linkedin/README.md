# LinkedIn announcement assets

The hero graphic and post text used to announce v1.0 of the Field Guide on LinkedIn (May 2026).

## Files

- `Claude_Field_Guide_LinkedIn_Hero.png` — the 1200×1200 hero image attached to the post
- `Claude_Field_Guide_LinkedIn_Hero.svg` — the source SVG for the hero
- `make-hero.js` — Node.js script that regenerates the SVG
- `post.txt` — the post text (~2,265 characters, under LinkedIn's 3,000-character limit)

## Design intent

The hero is purpose-built for feed scroll-time, not embedded in the document. The goals
were one-glance comprehension (2-3 seconds), mobile-readable type sizes, and a clear
hierarchy that communicates argument → deliverables → URL in that order. The three-layer
model itself appears as Figure 1 inside the white paper; the hero deliberately uses a
different visual to avoid duplicating what readers will see if they click through.

## To regenerate

```bash
node make-hero.js
python3 -c "import cairosvg; cairosvg.svg2png(url='Claude_Field_Guide_LinkedIn_Hero.svg', write_to='Claude_Field_Guide_LinkedIn_Hero.png', output_width=1200)"
```
