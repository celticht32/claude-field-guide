# Changelog — Claude Field Guide

## September 12, 2026 — diagram fixes, project-root reframe, heading keep-with-next
- FIXED Figure 7: widened the three tier-result boxes so their subtitles fit inside
  with margin; arrows re-landed on the new box edges.
- FIXED Figure 10: text now wraps inside every box; the dotted connectors route
  cleanly from the durable root into the two cold-reference tiers without crossing
  boxes or text.
- REFRAMED the Layer-3 / durable-config definition throughout: it lives at the root
  of a project or working LOCATION (a repository, a project folder, a synced
  workspace), not specifically a git repository, and it is read by whatever Claude
  surface operates in that location — Claude Code, the desktop app, mobile, or web —
  not Claude Code alone. The genuine surface asymmetry (Projects and project-root
  config are different layers read by different surfaces) is preserved.
- Headings now keep with the text that follows them (keepNext + keepLines on all
  heading levels), so a section or subsection title no longer sits alone at the
  bottom of a page with its body starting on the next.
- CORRECTED a now-false claim: earlier editions stated a hard boundary that "Claude
  Code reads CLAUDE.md and claude.ai does not, and vice versa." Connectors have made
  that false — with the Google Drive connector, a claude.ai session reads a
  project-root config file at a Drive root exactly as Claude Code reads a CLAUDE.md
  at a repo root. Replaced the hard-boundary framing throughout with the accurate
  rule: a surface applies a layer only when it can reach where that layer lives, and
  connectors extend that reach. The surface-load map is now the default picture, not
  an absolute one.


## September 12, 2026 — genericized refresh, architecture section, fourth artifact
- GENERICIZED the model and pricing content across all three core documents. Model
  tables and the model-selection scenario tables now describe tiers by ROLE
  (frontier / flagship heavyweight / balanced default / high-volume lightweight)
  rather than by name or price, so the durable bodies survive Anthropic's model
  releases. Figure 7 (model-selection tree) regenerated the same way. The specific
  names, prices, and effort levels now live ONLY in the dated field-notes companion.
- Reframed the model-default contested recommendation (Technical Lead Summary and
  Implementation Guide Appendix A) to a "show the work, the reader decides" framing:
  the cost-vs-capability axis, Anthropic's start-with-the-heavyweight guidance, this
  guide's cost-aware org default, and the signals that decide it — with an individual's
  higher default recorded as a legitimate personal calibration.
- NEW Implementation Guide §8.6 "The seven ways to steer Claude Code" — CLAUDE.md
  (root and subdirectory), rules (path-scoped), skills, subagents, hooks, output
  styles / system-prompt append, rated on load timing, context cost, and authority;
  plus the decision list and managed-settings as the org-wide enforcement surface.
  Verified against Anthropic's own steering guidance.
- NEW Implementation Guide §8.7 "The operating-discipline file chain" — the durable-
  config / running-state split with the boundary rule, the decision registry
  (supersede-not-contradict), the people/reference directory, named workflow prompts,
  and the parallel-session lineage discipline. Generalized from a working system;
  fully genericized. New Figure 10 (the file chain).
- NEW fourth artifact: Power Prompts quick-reference is now built from source
  (build-powerprompts.js) rather than existing only as a stray document, and its
  license is corrected from MIT to CC BY-NC-ND to match the set.
- Genericized the templates: dropped the organization-specific examples that had
  generic equivalents, replaced the three domain-specific CLAUDE.md examples with one
  generic worked example (05-claude-md-repo-example.md), removed the personal-project
  template. Package-contents tree and Figure 5 updated to match.
- Superseded sonnet5-field-notes.md with model-field-notes-2026-09.md: current lineup,
  the cancelled Sonnet price increase (introductory rate now permanent), Claude Code's
  current surface (plugins, managed settings, auto permission mode), and the author's
  personal heavyweight-default calibration.
- "As of" dates advanced to September 2026 across all documents. All facts re-verified
  against current Anthropic documentation.


## June 30, 2026 — operating discipline promoted to a fourth pillar
- Restructured so the operating discipline is a first-class element alongside the
  three layers, not a back-of-guide example. New Implementation Guide §2.5 "The
  operating discipline — the fourth pillar" (right after the three layers): split
  durable config from running state with the 60-day boundary rule; keep a decision
  registry consulted before acting; keep a people/reference directory; define named
  workflow prompts; hold the mechanical-vs-structural update line. Includes a table
  mapping each discipline artifact onto the three layers.
- Old §14 repurposed as "The operating discipline in practice" — a short running
  example pointing back to §2.5 (no content duplicated, section numbers stable so
  cross-references don't break).
- Leadership Summary and Technical Lead Summary both updated to name the fourth
  pillar (a posture recommendation in the former, a lead-level stand-up decision in
  the latter), so all three documents are consistent.
- Two new templates: 07-state-file-template.md (running state / checkpoint sequence)
  and 08-decision-registry-template.md (ID'd, supersede-not-contradict).

## June 30, 2026 — effort-level guidance + Sonnet 5 field notes
- Added §4.5 to the Implementation Guide and an effort-level subsection to the
  Technical Lead Summary §3: effort level is a second axis alongside model choice,
  a strong mid-tier model at a middle effort matches a flagship at lower settings
  on knowledge work but is flakier on hard coding/complex reasoning, and the lowest
  effort setting trades away reliable instruction-following (advisory/configured
  mandates are the first thing it drops). Written generically — no model names in
  the durable bodies.
- Added sonnet5-field-notes.md: a dated, named addendum capturing current-generation
  specifics (Sonnet 5 launch, effort levels, pricing) and a first-hand low-effort
  adherence field observation flagged as not-yet-independently-confirmed. Kept
  separate from the durable docs on purpose.

## June 2026 — genericized refresh
- Model lineup corrected to the current generation (flagship heavyweight now
  supports user-level effort control and adaptive thinking; a newer specialized
  top tier added, flagged as still-settling). Pricing verified against current
  Anthropic documentation. Prior editions named a superseded flagship version.
- Genericized throughout: removed all customer names, vendor-specific and
  proprietary details, and product-specific operational content. Named workflow
  prompts abstracted to generic workflow patterns; account/engineering machinery
  abstracted to "domain-specific operational context."
- New §8.5 "Skill authoring — a verified reference": skill-file rules reconciled
  against Anthropic's official skill-authoring documentation, with unverifiable
  third-party statistics deliberately excluded.
- New §14 "A worked operating discipline": generalizes a real, proven daily
  practice — versioned durable config + a running state file, a decision registry,
  a people/context directory, and named workflow prompts — with the 60-day
  boundary rule for keeping durable config from bloating.
- Enforcement spectrum (§8.6) updated to reflect current command-line-tool
  features, including dynamic-workflow / parallel-subagent capability flagged as
  research-preview.
- "As of" dates advanced to June 2026 across all three documents.
- Templates refreshed and fully genericized (User Preferences, three project
  templates, a repo-config template, and the verified skill-authoring reference).

## (prior) — original three-document set
- Established the three-layer model, data-classification matrix, anti-patterns,
  onboarding, skills-as-fences, MCP risk posture, cost governance, disaster
  scenarios, output-truncation failure mode, and troubleshooting catalog.
