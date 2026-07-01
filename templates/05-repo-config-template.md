# Repo-level config template (Layer 3)
# Rename to your tool's repo-config filename and commit at the repo root.
# Read automatically at the start of every command-line-tool session in this repo.
# NEVER put secrets here — this file is committed and pushed.

## What this repo is
[One or two sentences: what it does, what it is.]

## Short domain context (optional)
[If you want a little domain context available in the command-line tool too, put a
short version here — the tool does not read project instructions.]

## Pinned versions and why
- [dependency: version — reason it's pinned]
- [Verify version-sensitive symbols against these pinned versions, never inferred
  from training data. If a symbol can't be verified, flag the line rather than guess.]

## Test framework expectations
- [e.g. strict-mode mocking is required; specific runner flags.]

## House rules for this codebase
- [Licensing/owner, what not to touch, what needs extra care.]

## Known landmines
- [Bug that has bitten before + what to look for. Encode the lesson so it doesn't
  bite twice.]

## Build / test commands (if non-obvious)
- [build: ...]
- [test: ...]
