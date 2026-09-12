# Model field notes — dated addendum
# As of 12 September 2026
# Supersedes sonnet5-field-notes.md (30 June 2026), which is now out of date on the
# lineup and on the pricing schedule (the scheduled Sonnet price increase was cancelled).
#
# This file is intentionally SEPARATE from the four genericized Field Guide documents.
# Those are written to stay version-durable and vendor-neutral; this file names the
# specific models, prices, and effort levels that age fast. It is the ONE file to
# re-check when Anthropic ships a new model. Do not fold model names into the durable
# docs — when this file changes, the durable docs should not need to.

## Current lineup (verified against Anthropic platform docs, Sept 2026)
Lowest to highest cost and capability:
- Claude Haiku 4.5 — high-volume lightweight tier. Model ID: claude-haiku-4-5.
  $1 / $5 per Mtok. Fastest, cheapest.
- Claude Sonnet 5 — balanced default tier. Model ID: claude-sonnet-5.
  $2 / $10 per Mtok. 1M context. The default for most professional work.
- Claude Opus 5 — flagship heavyweight tier. Model ID: claude-opus-5.
  $5 / $25 per Mtok. 1M context. Anthropic's recommended starting point for complex
  agentic coding and enterprise work.
- Claude Fable 5.1 — frontier tier. Model ID: claude-fable-5-1.
  $10 / $50 per Mtok. The most capable generally-available model; priced above Opus.
- Claude Mythos 5.1 — frontier, RESTRICTED. Offered only to approved customers under
  Project Glasswing; not generally available. Same underlying model as Fable 5.1 with
  different safety measures.

Map these onto the guide's tier-roles:
- Frontier → Fable 5.1 (Mythos 5.1 where access is granted)
- Flagship heavyweight → Opus 5
- Balanced default → Sonnet 5
- High-volume lightweight → Haiku 4.5

## Pricing notes that will bite if you miss them
- Sonnet 5 launched at an introductory $2 / $10 per Mtok. That rate is now PERMANENT —
  the increase to $3 / $15 that was scheduled for 1 Sept 2026 was cancelled. Do not
  quote the old $3 / $15 figure.
- Every Opus release since 4.6 has held $5 / $25. Fable 5 / 5.1 is the first tier
  priced above the Opus line, at $10 / $50.
- Tokenizer: the tokenizer introduced with Opus 4.7 is still in use. The same text can
  map to roughly 1.0–1.35x more tokens than older models, so effective cost can rise
  even at an unchanged sticker rate. Cache reads are 0.1x standard input on current
  models (Fable 5.1 / Mythos 5.1 cache reads are cheaper still, 0.025x).
- Effort levels (low / high / xhigh / max on the current flagship line) and adaptive
  thinking are the second cost/capability dial alongside model choice.

## Per-plan defaults (verify at claude.com/pricing on the day)
- Pro and Team Standard default to Sonnet 5 (the balanced tier).
- Max, Team Premium, Enterprise, and the API default to Opus 5 (the heavyweight tier).
- Plan tiers: Free, Pro, Max (5x and 20x), Team (standard and premium seats),
  Enterprise (custom). Exact prices drift; the structure is stable.

## Claude Code — current operational surface (Sept 2026)
- Seven steering methods, per Anthropic's own guidance: root and subdirectory CLAUDE.md,
  rules (path-scopable), skills, subagents, hooks, output styles / system-prompt append.
- Plugins bundle skills + subagents + hooks + settings + MCP as one installable unit.
- Managed settings are admin-deployed and cannot be overridden by a user's local config —
  the only way to enforce a genuinely org-wide deterministic guardrail.
- Auto permission mode is the default on paid plans.
- Slash commands are being merged into skills; skills take priority over same-named commands.
- These are the perishable specifics behind the durable §8.6 / §8.7 sections in the
  Implementation Guide. The framework there is durable; these mechanics move — verify
  against current Anthropic docs before relying on a specific hook name or settings key.

## Personal calibration (the author's own default — an example, not a mandate)
The Implementation Guide's suggested ORGANIZATIONAL default is the balanced tier, for
cost-at-scale reasons, with the heavyweight as the escalation. As an individual whose
work skews heavily toward hard reasoning, multi-file refactors, and complex analysis,
the author personally defaults to the HEAVYWEIGHT tier (currently Opus 5), because it
produces better answers for that specific work distribution and the cost trade is worth
it at an individual scale. This is exactly the "you know your own work" calibration the
guide's contested-recommendation callout describes: a legitimate personal choice that
differs from the org default without departing from the framework. It is recorded here,
in the perishable layer, rather than in the durable body — because both the model name
and the personal call may change.

## Field observations carried forward (from the June notes, still directionally true)
- The balanced tier at a middle effort setting is at rough parity with the heavyweight
  on knowledge work, and noticeably flakier on hard coding / complex reasoning.
- The lowest effort setting is where instruction-following degrades first: configured
  mandates (User Preferences, project instructions, repo config) are the first thing it
  drops. Treat low effort as unsafe for anything that depends on the model honoring a
  configured rule. If a rule MUST hold, do not trust any effort level to enforce it —
  move it to a triggered or deterministic mechanism (a skill, a hook, a permission,
  or managed settings). This remains a first-hand field finding; treat as real but not
  established fact until independent evals confirm it.

## Re-verify before relying
Everything above is dated 12 September 2026. Model specifics, pricing, per-plan defaults,
and Claude Code mechanics change. This is the perishable file by design — check current
Anthropic documentation before treating any number here as durable, and when it changes,
update THIS file, not the durable Field Guide documents.
