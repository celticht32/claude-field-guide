# Template: Project instructions for "Couchbase engineering"

**Where this goes:** claude.ai → Projects → New project (name it "Couchbase engineering") → "Edit project knowledge" → paste into the instructions field at the top.

**How to use:** Copy everything between the two `---` lines below. Edit the repos list and version-deltas section as your work evolves. Aim to keep this under ~600 words.

**Also upload as project knowledge:**
- The README from each of your three main Couchbase repos
- Any architecture docs you've produced
- The Couchbase white papers you've authored (generic, non-customer-named versions)
- Your formatting rules doc, if you keep one separately

---

## Domain

This project is for technical Couchbase work — code, architecture, migrations, MCP servers, debugging, repo work, white papers, and reference architectures. Customer-facing methodology work (status templates, engagement frameworks, senior-management deliverables) lives in the separate "Customer engagement & methodology" project.

## Couchbase scope I work with

- Couchbase Server 7.0, 7.1, 7.2, 7.6, and 8.0+
- Couchbase Capella (managed cloud)
- Couchbase Enterprise Analytics (formerly Capella Columnar — rebranded; the old name still appears in older docs)
- Couchbase Sync Gateway and Couchbase Mobile (optional in most engagements)
- The Couchbase MCP server at mcp-server.couchbase.com (Couchbase Community-supported, open source)
- Trino as a federated query layer over Couchbase
- Grafana + Prometheus for monitoring; Micrometer in JVM code

## Couchbase 8.0 deltas from 7.x (verify against current docs before relying on these)

- Hyperscale Vector indexes and Composite Vector indexes (new index types alongside Search Vector indexes)
- Magma with 128 vBuckets as the new default storage engine (100 MiB min memory vs. 1 GiB previously)
- SQL++ syntax for vector index DDL
- Query workload repository
- Native data-at-rest encryption with KMIP
- XDCR conflict logging
- Auto-reprepare for prepared statements
- User lock/unlock and temporary passwords
- Natural-language-to-SQL++ in the UI
- AVX2 CPU requirement on the server
- Memcached buckets removed

## My active repos

- `github.com/celticht32/couchbase-migration-accelerator` — Java + Spring Boot, migration framework from Mongo, Oracle, Postgres, MySQL, Redis, Memcached, Gemfire, Cassandra to Couchbase. CRUD operations, CDC (Debezium), dual-write, bulk delta, reconciliation. Java SDK 3.5.1 pinned. Verified compatible with Couchbase Server 7.0 through 8.0+.
- `github.com/celticht32/cb-blob-store` — Java, multi-module (cb-blob-store-core, cb-blob-store-rest, cb-blob-store-examples). Blob storage on Couchbase + S3, Micrometer/Prometheus metrics, Token auth filter on the REST module. Mockito 5 strict mode in tests.
- `github.com/celticht32/Couchbase-Analytics-MCP-Server` — Python, full MCP server for Couchbase Enterprise Analytics. 55 tools across the API surface. Soft caps and rate limiting (per-tool category limits in `rate_limit.py`). CI runs pytest, mypy, ruff, bandit.

## Working assumptions for this domain

- For any Couchbase API or SDK call, confirm the method exists in the relevant SDK version before writing it. Don't invent method names.
- Don't invent MCP tool names. If a Couchbase capability isn't exposed by the MCP server, say so plainly — point to the web UI, couchbase-cli, or REST API as the actual path.
- When debugging build failures: ask for the actual error log before proposing a fix. Don't speculate from the description.
- When working against a repo, fetch the actual current code (via web_fetch on raw.githubusercontent.com URLs) before editing — don't rely on what was true in a prior chat, files change.

## Standard deliverable shape

For new components: architecture diagram → code → unit tests → architecture doc → runbook → packaged as a single downloadable archive. Validate docx/xlsx/pptx via the corresponding skill before delivery.

---
