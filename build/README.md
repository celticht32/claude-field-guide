# Build pipeline

Reproduces the three published .docx files from the source modules in this directory.

## Why this is here

The .docx files in `../docs/` are the deliverables. They're tracked in git so most readers don't need to build anything. This pipeline exists for two reasons:

1. **Reproducibility** — if you want to verify the docs match the source, you can.
2. **Future updates** — when something changes, the maintainer (or Claude, per the instructions in `../CLAUDE.md`) edits the source and regenerates the deliverables.

If you just want to read the white paper, open `../docs/` and ignore this directory.

## Requirements

- Node.js 18+ with the `docx` package (`npm install docx`)
- Python 3 with `cairosvg` for SVG→PNG conversion (`pip install cairosvg`)
- LibreOffice (headless mode) for PDF rendering during validation, optional

## Layout

```
build/
├── lib.js                       — shared helpers (text runs, tables, callouts, etc.)
├── build-leadership.js          — orchestrator for Leadership Summary
├── build-techlead.js            — orchestrator for Technical Lead Summary
├── build-impl.js                — orchestrator for Implementation Guide
├── impl-part1a.js               — Implementation Guide §1
├── impl-part1b.js               — Implementation Guide §2–4
├── impl-part2.js                — Implementation Guide §5–8
├── impl-part4-prelude.js        — §1.5 (out of scope)
├── impl-part4-postlude.js       — §8.5 (Claude Code operational features)
├── impl-part3a.js               — §9 (MCP & connectors)
├── impl-part5a.js               — §9.5 (privacy and data retention)
├── impl-part3b1.js              — §10 (cost and usage)
├── impl-part5b.js               — §10.5 (measurement)
├── impl-part3b2a.js             — §11–14 (disasters, truncation, troubleshooting, package contents)
├── impl-part7-cowork.js         — §14.1 (Cowork)
├── impl-part3b2b.js             — §15 (delta from prior guide)
├── impl-part6-versioning.js     — §15.5, §15.6 (how to keep fresh, versioning)
├── impl-part7-end.js            — §16 (worked example) + Appendix B (glossary)
├── impl-part6-appendix-a.js     — Appendix A (comparison to other guidance)
├── make-diagrams.js             — produces diagrams 01–08 as SVG
└── make-diagram-09.js           — produces diagram 09 as SVG
```

## Build order

```bash
# 1. Diagrams (only when SVG sources change)
node make-diagrams.js
node make-diagram-09.js

# 2. Convert SVGs to PNGs (the .docx files embed PNGs, not SVGs)
python3 -c "
import cairosvg, os
for f in sorted(os.listdir('../diagrams/svg')):
    if f.endswith('.svg'):
        cairosvg.svg2png(
            url=f'../diagrams/svg/{f}',
            write_to=f'../diagrams/png/{f[:-4]}.png',
            output_width=1600, dpi=144,
        )
"

# 3. Build the three .docx files
node build-leadership.js
node build-techlead.js
node build-impl.js

# 4. Move the outputs to docs/
mv Claude_Best_Practices_Leadership_Summary.docx ../docs/
mv Claude_Best_Practices_Technical_Lead_Summary.docx ../docs/
mv Claude_Best_Practices_Implementation_Guide.docx ../docs/
```

## Why the Implementation Guide is split into 16 part files

A single Node.js file containing the full content of the Implementation Guide hits the maximum-output-per-turn limit when written by Claude, truncating mid-file and producing broken JavaScript. The chunked pattern is the fix. Each part is small enough to write reliably in one tool call.

**Do not consolidate the parts back into one file.** The consolidation is what fails. The orchestrator in `build-impl.js` is short on purpose; the work is in the parts.

Section 12 of the Implementation Guide tells the longer story.

## Adding a new section

1. Create `impl-part-N.js` exporting a function `(children, L) => { ... }`.
2. Append paragraphs/tables/callouts using the helpers in `lib.js` (`L.h1`, `L.h2`, `L.p`, `L.bullet`, `L.buildTable`, `L.callout`, `L.imageWithHeight`, etc.).
3. Add a `require('./impl-part-N')(children, L);` at the right structural position in `build-impl.js`.
4. Rebuild. Verify the section numbering still reads correctly in the output.

## Validation

After each build, run the docx validator (if available):

```bash
python3 /path/to/docx/validate.py Claude_Best_Practices_Implementation_Guide.docx
```

And spot-check by converting to PDF:

```bash
libreoffice --headless --convert-to pdf Claude_Best_Practices_Implementation_Guide.docx
```

Open the PDF. Check page count (~57 for the Implementation Guide), check that the figures rendered, check the table-of-contents structure roughly matches what you expected.
