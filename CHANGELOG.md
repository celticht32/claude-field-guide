# Changelog — Claude Field Guide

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
