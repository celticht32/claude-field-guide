# Skill authoring reference (verified)
# Grounded in Anthropic's official skill-authoring guidance. Drop into your skills
# repo alongside its config. See Implementation Guide §8.5.

## Frontmatter
- `name`: lowercase letters, numbers, hyphens only; max 64 chars; no "anthropic"/
  "claude". Prefer gerund form (processing-pdfs, analyzing-spreadsheets).
- `description`: third person ("Processes X…", never "I can help"), non-empty, max
  1024 chars. Include what it does AND when to use it. Put the key use case first.
  (In the command-line tool, the listing truncates combined description text around
  1,536 chars and lives under a listing budget — front-load trigger words.)
- `license: [LICENSE]` (house convention for skills you author).

## Progressive disclosure — three levels
- L1: name + description (always in context)
- L2: SKILL.md body (keep under 500 lines; loads on trigger)
- L3: reference files under references/ (load on demand; 80–400 lines each,
  self-contained). Keep references ONE level deep from SKILL.md.

## Structure rules
- Tables for decisions, explicit sequential steps for workflows.
- Reference files over ~100 lines get a table of contents.
- Consistent terminology — one term, no synonym drift.
- No time-sensitive info (use an "old patterns" section instead).
- Forward slashes in all paths, even on Windows (backslashes break on Unix runtimes).
  This is the one place a Windows-syntax house rule must NOT apply.
- Set the right degree of freedom: prose when many approaches are valid; exact
  scripts ("run exactly this") when fragile and consistency-critical.

## For skills that bundle scripts
- Solve, don't punt — handle errors in the script, not by failing to Claude.
- No voodoo constants — justify every config value inline.
- List required packages; note environment install limits.
- Fully-qualified MCP tool names (Server:tool_name), never bare.

## Evaluation
- Build ≥3 test scenarios BEFORE the docs. Measure baseline without the skill.
- Fresh session per test — leftover authoring context masks gaps.
- Command-line-tool tooling can automate with-vs-without comparison and A/B two
  versions before committing.

## House conventions (label as house style, not Anthropic-official)
- `license: MIT` (or your license) in frontmatter.
- A "## Pick the right reference" routing table near the top of multi-file skills.
- A "## Related skills" section.
- No empty references/ directories; a single-file skill with no routing table is
  valid when the topic doesn't need splitting.

## Caution on third-party guides
Borrowed skill-writing guides circulate with confident accuracy percentages and
cited papers. Principles are usually sound; specific numbers frequently are not
verifiable. Ground rules in the official docs; treat borrowed stats as illustrative.
