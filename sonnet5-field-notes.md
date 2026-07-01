# Sonnet 5 field notes — dated addendum
# As of 30 June 2026 (Sonnet 5 launch day)
#
# This file is intentionally SEPARATE from the three genericized Field Guide
# documents. Those are written to stay version-durable and vendor-neutral; this
# file names specific models, prices, and effort levels that will age fast, plus
# a first-hand field observation that leads the published coverage. Keep the two
# apart: mine this for current specifics, but do not fold model names into the
# durable docs.

## What Sonnet 5 is (verified against Anthropic's launch post + third-party coverage)
- Released 30 June 2026. Model ID: claude-sonnet-5. 1M context, 128k max output.
- New default model for Free and Pro; available to Max, Team, Enterprise, in Claude
  Code and via the API.
- Effort levels: low / medium / high / xhigh. Adaptive thinking always on;
  default effort is high.
- Uses the newer tokenizer (same one introduced with Opus 4.7): the same text can
  map to roughly 1.0–1.35x more tokens, so effective cost can rise even at an
  unchanged sticker rate.
- Pricing: introductory $2 / $10 per Mtok through 31 Aug 2026, then $3 / $15
  (same standard rate as Sonnet 4.6). Cheaper than Opus 4.8 ($5 / $25).

## Where it sits vs Opus 4.8 (published consensus)
- Anthropic and independent coverage frame Sonnet 5 and Opus 4.8 as covering ONE
  overlapping cost-performance range, not a clean ranking. Sonnet 5 offers lower
  cost; Opus 4.8 offers higher accuracy at the top.
- Agentic coding: Sonnet 5 ~63.2% vs Opus 4.8 ~69.2% vs Sonnet 4.6 ~58.1% on the
  benchmark Anthropic published. Opus 4.8 remains the coding/accuracy leader.
- Knowledge work: essentially at parity — Sonnet 5 slightly edges Opus 4.8 on one
  knowledge-work benchmark (GDPval-AA v2: ~1,618 vs ~1,615). For analysis,
  research, and writing it is genuinely Opus-class.
- At xhigh effort Sonnet 5 reaches roughly Opus 4.8's medium-to-high performance,
  but the cost advantage narrows there, so it is not a free substitute at the top.
- Published routing consensus: send most agentic coding, tool use, and knowledge
  work to Sonnet 5; reserve Opus 4.8 for accuracy-critical tasks; keep Haiku 4.5
  for high-volume, latency-sensitive calls.

## My field observations (30 June 2026) — reconciled against coverage
1. Sonnet 5 at MEDIUM effort is on par with Opus at its lower settings.
   → SUPPORTED by coverage. The two models are framed as one cost-performance
     band; on knowledge work they are at parity.
2. Sonnet 5 at medium is a little flakier than Opus at medium.
   → CONSISTENT with coverage. Sonnet 5 trails Opus 4.8 on hard coding/complex
     reasoning even where knowledge-work scores are level; "flakier on the hard
     stuff" matches the ~6-point coding gap.
3. Sonnet 5 medium is solid for day-to-day work but NOT for coding and complex
   tasks.
   → SUPPORTED. Matches the coding-gap consensus and the published routing advice.
4. LOW effort shows a lot of NOT following mandates / instructions in settings.
   → NOT YET INDEPENDENTLY CONFIRMED. This is first-hand field observation that
     leads the published launch coverage — day-one reporting is benchmark- and
     pricing-focused and drawn heavily from Anthropic's own materials, with no
     independent low-effort adherence testing found. It is PLAUSIBLE and
     mechanistically coherent: coverage attributes Sonnet 5's reliability gains to
     adaptive thinking + the high effort default spending more compute reasoning
     before acting. Dropping to low removes exactly that deliberation, which is
     consistent with looser instruction-following. Treat as a real field finding,
     not established fact, until independent evals confirm it.

## Practical policy I'm running
- Day-to-day knowledge work (status, summaries, analysis, writing): Sonnet 5,
  medium. Solid and cheap.
- Coding, multi-file refactors, subtle debugging, complex reasoning: Opus 4.8
  (or Sonnet 5 stepped up to high/xhigh only if cost matters more than accuracy).
- Never run low effort on anything that depends on the model honoring configured
  mandates (User Preferences, project instructions, repo config). If a rule MUST
  hold, don't trust any effort level to enforce it — move it to a triggered or
  deterministic mechanism (a skill, a hook, a permission list).

## Re-verify before relying
- Everything above is dated 30 June 2026 launch-day information. Model specifics,
  pricing (esp. the Aug 31 intro-price expiry), and per-plan defaults change.
  Independent long-term evals — especially on low-effort instruction adherence —
  had not landed at time of writing. Check current docs before treating any number
  here as durable.
