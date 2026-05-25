# Changelog

All notable changes to the white paper and its supporting materials.

The white paper does not use semantic versioning. Documents are dated; each release advances the "As of" date on the cover page and lands an entry here. The three documents version together — changes to one trigger a date advance on all three when the change affects cross-references.

---

## [v1.2.0] — May 2026

Formatting house style baked into the build pipeline. Future regenerations from source will produce documents with these conventions automatically.

### Changed
- **`lib.js`: `numbered()` redirects to `bullet()`.** All step lists in all documents are bullets, never numbered. Existing `L.numbered(...)` call sites work unchanged; they now produce bullets.
- **`lib.js`: `buildTable()` now returns `[spacerBefore, table, spacerAfter]`.** Tables get a blank-line gap before and after. All 23 call sites updated to use spread syntax (`children.push(...L.buildTable(...))`).
- **`lib.js`: `callout()` now returns `[spacerBefore, table, spacerAfter]`.** Callouts (Lesson learned, Contested recommendation, Opinion, Watch out, Note) get a blank-line gap before and after. All 53 call sites updated to use spread syntax (`children.push(...L.callout(...))`).
- **`lib.js`: `image()` and `imageWithHeight()` use `spacing.before: 240`.** Diagrams get a blank-line gap before the image.
- **`lib.js`: `caption()` uses `spacing.after: 280`.** Captions have visible gap before body text resumes (image + caption render as a unit with space on both sides).
- **All inter-section `L.pageBreak()` calls removed (40 total).** Content flows naturally without forced page breaks between sections.
- **New `h1NewPage()` helper.** Same styling as `h1()` but with `pageBreakBefore: true`. Used for the first H1 in each of the three documents so the cover sits alone on page 1. Regular `h1()` flows inline.

### Notes
- Page counts: Leadership Summary 8 pages, Technical Lead Summary 16 pages, Implementation Guide 52 pages.
- The build pipeline is now the source of truth. Editing the .docx files directly in Word will not survive the next rebuild. Future content edits should happen in the JavaScript source files in `build/`.
- Architecture: the rules above produce documents whose visible formatting matches the user-edited Word versions, but the build pipeline now generates them from source code rather than requiring the Word files as input.

---

## [v1.1.0] — May 2026

Editorial pass applied from user-edited docx versions. Establishes the house style going forward and removes Couchbase-specific framing from the body of the documents (templates retain their real-world specificity as examples).

### Changed
- **Body text is now justified.** New `lib.js` `p()` helper default. Visible across all three documents. This is the new house style.
- **Anti-pattern numbering removed (§6).** The ten anti-patterns are now bold headings without "1.", "2." prefixes. Cross-references updated to use names. Figure 7 retains its 1-6 labels inside the diagram (intentional — the caption explains).
- **Onboarding step numbering removed (§7).** Day 1, Week 1, Month 1 sub-headings unchanged; the individual steps under each are now unnumbered.
- **Measurement signal numbering removed (§10.5).** Five signals are now bold headings without numeric prefixes.
- **Appendix A position numbering removed.** The six positions are now standalone headings.
- **Couchbase → Software generic-ification.** "Couchbase engineering" project name, the §3.1 domain-facts example, and the §14 rollout instruction all updated to use generic phrasing. Template filenames preserved (they are real-world examples and the specificity is the value).
- **§14 caveats reworded generically.** The Couchbase 8.0 sanity-check note and the cb-blob-store landmines note are now framed as the generic patterns they illustrate, not as specific Couchbase commitments. Both notes preserved.
- **§15 title and intro rewritten.** "Delta from the May 24, 2026 Setup Guide" → "Lifecycle of this document so far." Intro framing is now generic rather than Setup-Guide-specific.
- **Paragraph splits throughout.** Several long paragraphs in the Leadership Summary (§4), Technical Lead Summary (§2 and closing), and Implementation Guide (§1, §3.5, §4, §9.5, §10.5, §15.5) split into shorter ones for readability.
- **"In the wild" replaces "in a public Gist"** as the metaphor for accidental CLAUDE.md exposure. TechLead §4 and IG §5.
- **§3.5 chat example wording.** "go thorough" → "go detailed" in the anti-pattern #8 example.
- **§4 model list reformatted as bullets** rather than inline list.
- **§16 worked example minor wording.** "customer name" → "customer's name" (possessive); "Customer engagement docs" → "customer engagement docs" (lowercase).
- **Glossary intro punctuation.** Comma → semicolon per user preference.

### Fixed
- **Several typos silently corrected** during the editorial pass (these appeared in the user-edited version but were not intended): "they sometimes know facts" (not "known"), "verification posture" (not "postures"), "uploaded to Anthropic" (not "too"), "switch models mid-session" (not "models'"), "skim Sections 1, 2, and 4" (lowercase, not "Skim"), "Multi-file refactor" (singular), "many tool calls" (not "tools call"), "Quick lookup" (one word), "Email send" / "database write" (singular), "If it quotes a fact you cannot find independently" (no extra comma), "long structured data block" (no hyphen), "None of these change" (correct subject-verb agreement).

### Notes
- Filenames remain `Claude_Best_Practices_*` even though the repo is `claude-field-guide`. This is deliberate — the document titles read "Claude Best Practices" and the filenames are more searchable when downloaded standalone.
- The User Preferences template (`templates/01-user-preferences.md`) stays personal to its author. The value of the template is showing a real person's real setup; genericizing it would gut what makes it instructive.
- Implementation Guide page count: 60 (unchanged from v1.0.2).
- A "House style" section was added to `CLAUDE.md` so future Claude sessions maintaining this document set follow the new visible conventions.

---

## [v1.0.2] — May 2026

Sync-pass fixes caught during a full repo verification.

### Fixed
- **Absolute paths in build scripts.** `build/impl-part2.js` referenced `/home/claude/work/diagrams/` for three diagram embeds (data classification matrix, anti-patterns, skills-as-fences). These were originally fixed in v1.0 but were silently reintroduced during the v1.0.1 sync when an updated working-directory file overwrote the corrected repo file. Now uses `../diagrams/png/` consistently.
- **LinkedIn hero generator path.** `announcements/linkedin/make-hero.js` had an absolute write path; now writes to `./Claude_Field_Guide_LinkedIn_Hero.svg` relative to the script.
- **Anti-pattern count in §15 of the Implementation Guide.** The delta-from-Setup-Guide section said "Eight named anti-patterns" but the actual count is now ten (after v1.0.1 added #9 and #10). Corrected.

### Notes
- All three documents rebuild byte-identical (Implementation Guide) or within 3-byte metadata variance (Leadership Summary, Technical Lead Summary) when built from inside the repo.
- All cross-references (Section N, §N, Figure N) verified to resolve to sections that exist.
- No remaining absolute paths anywhere in the repo.

---

## [v1.0.1] — May 2026

Tactical refinements to the Implementation Guide based on coverage review against widely-circulated public guidance.

### Added
- **Two new anti-patterns** in Implementation Guide §6:
  - #9 "Stacking corrections instead of editing" — the failure mode of sending a correction message instead of editing the original prompt and regenerating.
  - #10 "Make it better loops" — the failure mode of asking Claude for non-specific improvements, which converges to noise rather than improvement.
- **New §13.5 "Techniques that pay off"** — three positive tactical moves that consistently produce better results: edit don't stack, batch related requests, targeted edits only. Each is small individually; the aggregate effect is meaningful.
- **New Week 1 onboarding item** in §7 — "Introduce the three pay-off techniques." Cross-references §13.5.

### Changed
- Figure 7 caption (the anti-patterns diagram) updated to clarify that the diagram shows the six most common anti-patterns and the text below lists four additional ones.
- Sub-heading in §6 changed from "Two more, often-overlooked" to "Four more, often-overlooked" to reflect the additions.

### Notes
- These tactical-level moves were deliberately kept inline rather than spun out into a separate "daily reference" document, to avoid duplicating content and to keep the paper as a single source of truth.
- The Leadership Summary and Technical Lead Summary did not change; these additions are practitioner-altitude.
- Implementation Guide page count: 60 (was 57).

---

## [v1.0] — May 2026

First public release.

### Added
- Leadership Summary (9 pages, third person, executive audience)
- Technical Lead Summary (20 pages, second person, lead-of-team audience)
- Implementation Guide (57 pages, second person, practitioner audience), with sections covering:
  - The three-layer model (User Preferences, Projects, CLAUDE.md)
  - Step-by-step setup for each layer
  - Model selection (Opus 4.7, Sonnet 4.6, Haiku 4.5) with concrete scenario mappings
  - Data classification matrix
  - Anti-patterns catalog
  - Onboarding checklist (Day 1, Week 1, Month 1)
  - Skills as productivity tools and as enforceable behavior fences
  - Claude Code operational features (advisory vs. triggered vs. deterministic enforcement)
  - MCP and connector risk posture
  - Privacy and data retention
  - Cost and usage governance with measurement signals
  - Disaster scenarios and recovery
  - The named "output truncation that looks like a timeout" failure mode
  - Troubleshooting catalog
  - Cowork as a parallel surface for non-developer work
  - Documented workflow for keeping the documents fresh
  - Versioning policy
  - Worked example (a typical Tuesday)
  - Appendix A: Comparison to other public guidance
  - Appendix B: Glossary
- Seven Markdown templates (`templates/`):
  - User Preferences
  - Three example Project instruction templates
  - Three example CLAUDE.md templates for different repository types
- Nine figures (`diagrams/`)
- Build pipeline (`build/`) that produces the three documents reproducibly
- This CHANGELOG.md, README.md, CONTRIBUTING.md, CLAUDE.md, LICENSE, .gitignore

### Notes
- All version-sensitive facts (pricing, model availability, plan tiers, Claude Code feature names) verified against current Anthropic public documentation as of release date.
- Build pipeline uses a chunked-orchestration pattern documented in CLAUDE.md and explained in §12 of the Implementation Guide. This pattern is not optional — collapsing the build back into a single file is the failure mode the section is named after.

---

## Template for future entries

```
## [vN.M] — Month YYYY

### Changed
- [What changed, in which document, and why. Cite the source for facts that
  were re-verified.]

### Added
- [New section, new template, new figure — what and why.]

### Removed
- [What was removed and why. Removing a Contested recommendation callout
  needs a human sign-off; note that here.]

### Fixed
- [Typos, broken cross-references, build issues.]
```
