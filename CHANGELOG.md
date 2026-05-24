# Changelog

All notable changes to the white paper and its supporting materials.

The white paper does not use semantic versioning. Documents are dated; each release advances the "As of" date on the cover page and lands an entry here. The three documents version together — changes to one trigger a date advance on all three when the change affects cross-references.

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
