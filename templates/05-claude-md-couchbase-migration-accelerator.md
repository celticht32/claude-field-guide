# CLAUDE.md — `couchbase-migration-accelerator`

**To use:** rename this file to `CLAUDE.md` and commit it to the root of `github.com/celticht32/couchbase-migration-accelerator`, alongside `README.md`. Claude Code will read it automatically on every session opened in this repo.

---

# Project context for Claude Code

## What this repo is

Java + Spring Boot framework that accelerates migration from other data and caching platforms into Couchbase. Provides a connector layer for sources, a migration engine, and a Couchbase CRUD layer with config-driven schema mapping. Designed to be modular and extensible — adding a new source is a connector implementation, not a framework change.

## Sources supported

MongoDB, PostgreSQL, MySQL, Oracle, SQL Server, Redis, Memcached, Gemfire, Cassandra, plus dual-write and CDC patterns (Debezium) and bulk-delta / reconciliation flows.

## Target platforms (verified compatible)

- Couchbase Server 7.0, 7.1, 7.2, 7.6, 8.0+
- Couchbase Capella (managed)
- Java SDK 3.5.1 is currently pinned. Upgrade path to 3.7+ is documented in `README.md`. Do not bump the SDK version without flagging it and checking the SDK compatibility matrix against the target Couchbase Server versions.

## Couchbase Server 8.0 notes that affect this repo

Verified non-impacting (see `README.md` compatibility section):

- Memcached bucket removal — we only use regular Couchbase buckets via `bucket.scope().collection()`
- Magma 128-vBucket default — we never query vBucket count
- AVX2 CPU requirement — server-side hardware concern
- Warmup REST API rename — we don't touch cbepctl
- Memcached metric rename — we use local Prometheus metrics
- OOTB CA certs need regeneration — only affects pre-7.6 deployments

The code uses only stable data-plane APIs: `Cluster.connect`, `bucket.scope().collection()`, KV ops (upsert/insert/replace/remove/get/exists/mutateIn), N1QL `query`, `disconnect`. None of these have changed across 3.5–3.11.

## House rules

- **License:** MIT, Copyright (c) 2026 Chris Ahrendt. Don't change the holder or year without an explicit instruction.
- **Don't introduce new dependencies without flagging them first.** Especially Couchbase or Spring family dependencies.
- **Verify before writing Couchbase SDK calls.** Confirm the method exists in the pinned SDK version. Don't invent method names from memory.
- **Don't speculate from a build error description.** If a build is failing, ask for the actual log before proposing a fix.
- **README compatibility matrix is the source of truth** for which Couchbase versions are supported. If a change affects compatibility, update the matrix.

## Testing

Standard JUnit 5 + Mockito 5. Mockito 5 runs in strict mode by default — every `when()` stub must actually be invoked, or the test errors with `UnnecessaryStubbingException`. If a code path doesn't exercise a stub, either remove the stub or replace it with `verify(mock, never()).method()` to make the assertion explicit.

## Working in this repo

- When fetching the current state of a file, use `raw.githubusercontent.com/celticht32/couchbase-migration-accelerator/main/<path>` — don't rely on what was in a prior chat.
- The default branch is `main`.
- CI runs on push; check it before declaring a fix complete.
