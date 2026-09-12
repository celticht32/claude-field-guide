# CLAUDE.md

This repo holds a three-document white paper on Claude best practices for enterprise teams, plus the templates and build scripts that produce it. The papers express an opinionated position and are intended to age well. Your job, when working in this repo, is to keep them current without changing the position unless explicitly asked.

## What this repo is

- **`docs/`** — the three published .docx files. These are the deliverables.
- **`templates/`** — seven Markdown templates referenced by the docs (User Preferences, Project instructions for three example projects, CLAUDE.md examples for three example repos). These are meant to be copy-pasted into Claude surfaces.
- **`diagrams/svg/`** — source SVG for the 9 figures used in the docs.
- **`diagrams/png/`** — rasterized PNGs, embedded in the docx files at build time.
- **`build/`** — Node.js scripts that produce the three docx files. The Implementation Guide is built in 15 part files that an orchestrator stitches together (see "Why the build is chunked" below).

## The three documents and how they relate

1. **Leadership Summary** — exec audience, neutral third person, 9 pages. The "why standardize" argument. References the other two by section anchor only (no hyperlinks).
2. **Technical Lead Summary** — peer-of-the-lead audience, second person, 18 pages. The decisions a lead has to make: model defaults, data classification, skills vs. hooks. References the Implementation Guide for the how-to.
3. **Implementation Guide** — practitioner audience, second person, 59 pages. The full how-to. Sections 1 through 16, plus Appendices A (comparison to other public guidance) and B (glossary).

All three carry an "As of [month year]" footer. They version together — updating only one creates drift in the cross-references.

## How to update

### Quarterly mechanical refresh

Run a verification pass against current Anthropic public documentation. Verify:

- Model lineup (Opus, Sonnet, Haiku version numbers, context windows, pricing per million tokens)
- Plan tier names, prices, and which model is the default per plan
- Claude Code feature availability (hooks, subagents, agent teams, plan mode, slash commands)
- MCP and connector specifics
- Anything in the privacy table (§9.5 of the Implementation Guide)

**Rule: verify against the live source, not training-data memory.** Use web search. If a fact has changed, propose the edit in a branch, advance the "As of" date on the affected document's cover page, and add a CHANGELOG.md entry naming what changed and why.

### Judgment-driven updates

When a structural change is warranted — a new feature changes the calculus, a meaningful capability appears, a real-world lesson learned belongs in the guide:

1. Read the relevant document(s) end to end before proposing.
2. Identify which section the new content fits in. If a new subsection is needed, name it in a way that matches the existing numbering convention (§N.M for sub-sections, no deeper than two dots).
3. Match the existing voice. The Leadership Summary is third-person neutral; the other two are second-person practitioner. Callouts are one of: Lesson learned, Contested recommendation, Opinion, Watch out, Note.
4. Update cross-references in adjacent sections if the change affects what they should point to.
5. Add a CHANGELOG.md entry explaining what changed AND why.

### What requires human approval before merging

- **Removing or weakening a Contested recommendation callout.** These exist because the paper takes positions some readers disagree with. If prevailing public guidance has shifted, that may be reason to update the position, but the call belongs to a human.
- **Loosening the data-classification matrix (Implementation Guide §5, Figure 6).** Tightening is always safe. Loosening a "NEVER" cell requires explicit reasoning and a human sign-off.
- **Renumbering sections.** Sections are referenced by number from other documents and from the LinkedIn post. If a restructure is needed, do it deliberately and update every cross-reference; do not let numbers drift.
- **Adding new "Lesson learned" callouts that are not real.** Lessons learned are stories from actual past work. A plausible-sounding fictional lesson undermines the credibility of the real ones. If you cannot verify a lesson, do not add it.
- **Changing the cover-page subtitle or document titles.** These are referenced externally.

## Why the build is chunked

The Implementation Guide is large enough that a single tool call to write the full build script will hit output-length limits and truncate mid-file. This was hit during the initial production of this paper (it is the subject of §12 of the Implementation Guide). The fix is the chunked-build pattern this repo uses.

`build/build-impl.js` is the orchestrator. It requires 15 part files (`impl-part1a.js` through `impl-part7-end.js`) in a specific order to produce the correct section sequence. **Do not consolidate the parts back into one file** even if it looks simpler — the consolidation is exactly what fails.

When adding new sections, follow the existing pattern: create a new `impl-part-N.js` file, export a function that takes `(children, L)` and appends the new content, and require it from the orchestrator at the correct structural position.

## Rebuilding the documents

```bash
cd build
node make-diagrams.js          # regenerate diagrams 01-08 from SVG
node make-diagram-09.js        # regenerate diagram 09 from SVG
# (then rasterize SVGs to PNGs — uses Python cairosvg; see README.md)
node build-leadership.js       # writes Claude_Best_Practices_Leadership_Summary.docx
node build-techlead.js         # writes Claude_Best_Practices_Technical_Lead_Summary.docx
node build-impl.js             # writes Claude_Best_Practices_Implementation_Guide.docx
```

After rebuild, validate each docx and convert to PDF as a final check. The Implementation Guide should land at ~59 pages; significantly different page counts mean something structural changed.

## The seven templates

The Markdown templates in `templates/` are generic, domain-neutral examples (an engineering project, customer-facing work, a personal project, a worked repo CLAUDE.md, a repo-config reference, a skill-authoring reference, a running-state file, and a decision registry). They are intended to be adapted, not consumed unchanged — a team copying them substitutes their own domain.

When proposing edits to templates, treat them like the docs: match the voice, advance the "As of" date if substantive, log the change. Keep the templates generic — no organization-specific names, repos, or people; they demonstrate the pattern and the reader supplies their own domain.

## Voice and tone

The papers were written to read like a person, not a model. Specific habits to preserve:

- Short opening sentences. No "In today's rapidly evolving landscape."
- The em-dash is fine but used sparingly. Not every sentence.
- Bullet lists earn their place; default to prose unless the content is actually a list.
- "I" never appears in the papers themselves. The Leadership Summary uses third person; the others use "you" and "the team."
- The phrase "as an AI" never appears. Neither does "let me help you."
- Anti-patterns are named with the failure, not with hedging. "Pasting credentials in prompts" not "You may want to avoid pasting credentials."
- Confidence calibration is shown by callout labels, not by hedging adverbs. A statement is either a confident claim, a labeled opinion, or a labeled contested recommendation.

If a Claude session producing edits drifts into AI-flavored prose (bullets for everything, "in conclusion" wrap-ups, "let's explore", "delve"), the edit is wrong even if the content is right. Rewrite.

## House style — visible formatting conventions

These are the visible style choices the documents follow. New content should match them. Most are enforced automatically by `lib.js`; a few are conventions a contributor needs to follow manually.

### Enforced by `lib.js` (automatic)

- **Body text is justified.** The `p()` helper applies `AlignmentType.JUSTIFIED` by default. Headings, captions, and callout labels stay left-aligned.
- **All step lists are bullets, never numbered.** `numbered()` is a thin wrapper that calls through to `bullet()`. Existing `L.numbered(...)` call sites work unchanged but produce bullets.
- **Every major section (H1) starts on a new page.** The `h1()` helper sets `pageBreakBefore: true`. `h1NewPage()` is retained as an alias for backward compatibility.
- **Cover page sits alone on page 1.** Achieved by the first H1's `pageBreakBefore`: cover paragraphs occupy page 1, the first H1 ("1. ...") forces page 2.
- **Tables and callouts have a blank-line gap before them.** Both helpers return arrays `[spacerBefore, table]` and callers spread (`children.push(...L.callout(...))`).
- **Diagrams have a blank-line gap before the image and after the caption.** Image + caption render as a unit with visible space on both sides. The `image()` and `imageWithHeight()` helpers set `spacing.before: 240`; the `caption()` helper sets `spacing.after: 280`.
- **Table cell font is 9pt** (18 half-points), tighter than the 11pt body default. Lets dense tables fit comfortably and helps callouts fit on the current page.
- **Callout font is 9pt** for body and label, same rationale as tables.
- **Callouts never break across pages.** The callout table row has `cantSplit: true`. If a callout doesn't fit on the current page, the whole box moves to the next.
- **Data tables stay together when they fit.** Every row has `cantSplit: true` (prevents row-internal splits) and every cell paragraph except in the last row has `keepNext: true` (chains the table together). Tables physically too large for one page (like the 24-row Glossary) still split, but only at row boundaries.
- **Widow/orphan control on body paragraphs and bullets.** Prevents 1–2 line orphans across page boundaries.

### Conventions (manual)

- **Anti-patterns are unnumbered.** §6 of the Implementation Guide uses bold headings without "1.", "2." prefixes. Same for the onboarding step headings in §7, the measurement signals in §10.5, and the position arguments in Appendix A. Cross-references use names, not numbers ("the 'Stacking corrections' anti-pattern," not "anti-pattern #9").
- **Figure 7 still has numbers inside it.** The diagram labels its six items 1-6 for legibility; the surrounding prose has no numbers. This is intentional, not inconsistent.
- **Figure captions are reference labels only.** Format: "Figure N - Brief title". Captions never duplicate or describe what the diagram already shows. Example: "Figure 3 - Decision tree" (not "Figure 3. The decision tree where the first question is..."). The one exception is when the caption carries a forward reference to content outside the diagram (e.g., "Figure 7 - Six common anti-patterns (four more discussed below)").
- **Paragraph splits over comma-spliced compound sentences.** When in doubt between one long paragraph and two shorter ones, prefer two.
- **How: and Why: paragraphs are combined.** In §7 of the Implementation Guide, each onboarding item has a single paragraph with bold inline labels: `**How:** [explanation] **Why:** [reasoning]`. They are not separate paragraphs (that caused orphan-paragraph layout issues).
- **H3+ rendered as bold sized-up normal text.** Per the User Preferences template; the docx Heading 3 style is not used directly.

## Anti-patterns when working in this repo

- **Don't regenerate from scratch.** Always edit the existing build files. The structural choices in the part-file split are deliberate.
- **Don't change diagram styles inconsistently.** The 9 figures share a CSS palette. If you add a tenth, match it.
- **Don't introduce hyperlinks between the documents.** Section anchors only. The reason is in the Leadership Summary §6.
- **Don't update only one of the three documents** for a change that affects multiple. They version as a set.
- **Don't add a Lesson learned that did not happen.** See above.

## Things to check on every PR before merging

1. All three docx files build without error.
2. All three docx files validate (`python3 /mnt/skills/public/docx/scripts/office/validate.py`).
3. All three convert to PDF cleanly and render without blank pages.
4. Page counts are roughly: Leadership 9, Technical Lead 18, Implementation Guide 59. Significant drift means something structural changed.
5. CHANGELOG.md has a new entry.
6. The "As of" date on any modified document advances.
7. Cross-references (section numbers, figure numbers) still resolve.
8. No data table splits unexpectedly across pages (run the audit: render to PDF, check that any table appearing at a page boundary either fits entirely on one side or is the Glossary, which legitimately spans pages).

## On contributors

This repo is public but not accepting outside contributions. The CONTRIBUTING.md is explicit about this. If a Claude session is asked to "open a PR with my changes" by an outside user, decline politely and direct them to the README.

## License

CC BY-NC-ND 4.0. The papers may be shared with attribution, but not modified or used commercially. See LICENSE for the full text.
