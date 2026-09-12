# Template: CLAUDE.md for a repository (worked example)

**Where this goes:** the root of a git repository, named exactly `CLAUDE.md`. Claude Code reads it at the start of every session opened in that repo, and re-reads it after the conversation compacts.

**How to use:** copy the block between the two `---` lines, then replace the bracketed parts with your repo's real facts. Keep it short — aim well under 200 lines. If it grows past that, push procedures into skills and path-specific rules into `.claude/rules/`, so the always-loaded file stays lean. Give it an owner and review changes to it like code.

This is a worked example for a small service. The point is the *shape*: what belongs in an always-loaded repo file, and what does not.

---

# CLAUDE.md — [service-name]

## What this is
A [one-line description: e.g. "small HTTP service that stores and serves binary blobs"]. Language: [e.g. Go 1.22]. Entry point: [path]. It is deployed to [where], and it depends on [the one or two services it cannot run without].

## Build, test, run
- Build: `[exact command]`
- Test: `[exact command]` — the suite must pass before any change ships.
- Run locally: `[exact command]`
- Lint/format: `[exact command]` — run before committing.

## Layout
- `[dir]/` — [what lives here]
- `[dir]/` — [what lives here]
- `[dir]/` — [what lives here]

## Conventions this repo follows
- [e.g. "Errors are wrapped with context, never swallowed."]
- [e.g. "Public functions are documented; internal helpers need not be."]
- [e.g. "Configuration comes from environment variables, never hard-coded."]

## Landmines — things that look wrong but are deliberate
- [e.g. "The retry loop in client.go is intentionally capped at 3; do not raise it — the upstream rate-limits hard."]
- [The kind of fact a long session loses at compaction and then violates. Put it here so it survives.]

## Pinned versions that matter
- [e.g. "Test framework is pinned to X major version; the strict-mode API changed in that version."]
- [Anything where guessing the version leads to wrong code.]

## What NOT to do here
- Do not put credentials, tokens, or connection strings in this file or any file in the repo.
- [Any repo-specific prohibition — but remember: a prohibition that MUST hold belongs in a hook or a permission, not only here. An instruction is followed most of the time, not always.]

---

## Notes on adapting this

- The **landmines** section is the highest-value part. It is where the hard-won, non-obvious facts go — the ones a fresh session (or a compacted one) will otherwise get wrong. Every real landmine you record here is a debugging session you do not repeat.
- Keep facts, not procedures. "The build command is X" belongs here. "Here is our twelve-step release process" belongs in a skill, where it loads only when a release is actually happening.
- If the same correction comes up in chat more than a couple of times, it belongs in this file (or a rule, or a skill) rather than being re-typed each session.
