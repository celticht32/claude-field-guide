# CLAUDE.md — `Couchbase-Analytics-MCP-Server`

**To use:** rename this file to `CLAUDE.md` and commit it to the root of `github.com/celticht32/Couchbase-Analytics-MCP-Server`. Claude Code will read it on every session opened in this repo.

---

# Project context for Claude Code

## What this repo is

A full Model Context Protocol (MCP) server for **Couchbase Enterprise Analytics** (formerly Capella Columnar). Written in Python. Exposes the analytics API surface to MCP clients (Claude Desktop, VS Code, custom agents) as a set of tools.

## Current state (verify with the codebase before claiming any number)

- **Tool count:** 55 tools — see the assertion `assert len(tools) == 55` in `tests/unit/test_server.py`. If you add or remove tools, update that assertion.
- **Rate limiting:** `src/cb_analytics_mcp/rate_limit.py` defines per-tool-category limits via a `RateLimiter` class and `TOOL_CATEGORY` map. The server wires it in via the `RateLimiter` instance passed alongside `cache=cache` in `server.py`.
- **Soft caps:** `max_rows` cap on query results is sourced from `cfg.limits.max_query_rows`.
- **CI:** GitHub Actions runs `pytest`, `mypy`, `ruff`, and `bandit` (see `.github/workflows/ci.yml`).
- **Skills bundled:** the `skills/` directory ships SKILL.md files (e.g., `cb-analytics-query`) that guide Claude on tool selection when this MCP is connected.

## Authoritative facts about Couchbase Analytics relevant to this server

- It was rebranded from "Capella Columnar" to "Couchbase Enterprise Analytics" / "Capella Analytics" — both names appear in older docs. Use the current name in new content.
- Available as managed Capella Analytics (AWS, Google Cloud) and as self-managed Enterprise Analytics.
- SQL++ is the query dialect. UNNEST, IS MISSING, and object constructors are common idioms.
- Storage is LSM-tree with column encoding (dictionary, RLE, bit-packing, LZ4/Zstd). MPP execution. Cost-based optimizer with sample-based statistics — `ANALYZE` is sometimes needed manually.
- Data lands via DCP (from Couchbase operational buckets) or Kafka CDC connectors (Debezium for relational sources, MongoDB Kafka Connector for Mongo). `COPY TO` for write-back.

## House rules

- **License:** MIT, Copyright (c) 2026 Chris Ahrendt.
- **Don't invent tool names.** If a Couchbase Analytics capability isn't exposed by an existing tool in this server, say so plainly. Point to the web UI, REST API, or CLI as the actual path. Don't pretend a tool exists.
- **Tool surface is intentional.** Adding a tool requires: implementation, schema definition, registration in `server.py`, unit test, update to the `assert len(tools) == 55` count, and an entry in the relevant SKILL.md if it changes user-visible workflows.
- **Soft caps are intentional.** Don't remove the row cap or rate limit to make a request "work" — those exist to protect the analytics cluster from runaway queries. If a legitimate use case needs higher limits, configure them in `cfg.limits`, don't bypass them.
- **Verify against current docs.** When implementing or documenting a tool, search `docs.couchbase.com/enterprise-analytics/current/` rather than answering from memory.

## Testing

Run the suite:
```bash
pytest
```

For a specific module:
```bash
pytest tests/unit/test_server.py -v
```

Lint / type-check before pushing:
```bash
ruff check src/ tests/
mypy src/
bandit -r src/
```

## Working in this repo

- When fetching the current state of a file, use `raw.githubusercontent.com/celticht32/Couchbase-Analytics-MCP-Server/main/<path>`.
- Skills in `skills/` are versioned alongside the code — if a tool's behavior changes, the matching skill section probably needs to change too.
