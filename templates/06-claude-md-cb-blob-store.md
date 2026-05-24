# CLAUDE.md — `cb-blob-store`

**To use:** rename this file to `CLAUDE.md` and commit it to the root of `github.com/celticht32/cb-blob-store`, alongside the parent `pom.xml`. Claude Code will read it on every session opened in this repo.

---

# Project context for Claude Code

## What this repo is

Java multi-module Maven project. A blob-storage system that uses **Couchbase for metadata** and **S3 (or S3-compatible) for the actual blob bytes**. Metadata documents in Couchbase carry typed top-level fields (id, owner, project, contentType, size, sha256, timestamps, retentionUntil, etc.) plus an extensible `attributes` map.

## Module layout

- `cb-blob-store-core` — the core library: `BlobMetadata`, `MetadataRepository`, the Couchbase + S3 plumbing, Micrometer metrics. Pure Java, no web framework.
- `cb-blob-store-rest` — Javalin-based REST module: handlers, `TokenAuthFilter`, OpenAPI doc generation, prometheus endpoint.
- `cb-blob-store-examples` — runnable examples demonstrating the public API. Tests in here are end-to-end and depend on the rest module compiling.

## Known landmines (encoded from prior debug sessions)

### `BlobMetadata` serialization

There has been a bug class where `BlobMetadata` serialized as literally `{"type":"blob"}` and lost every real field, which then broke deserialization with `NullPointerException` on `id` in the constructor. Root cause has been custom serializers / `@JsonValue` / `@JsonTypeInfo` interacting badly with the property machinery. **Before changing anything related to `BlobMetadata` serialization, read the full current class** — class-level Jackson annotations, any inner serializer class, any `@JsonValue` getter. Don't add a custom serializer without round-tripping through a JUnit test.

### `MetadataRepository` ObjectMapper config

If a write produces a malformed doc but reads fail loudly, the bug is almost certainly on the write side feeding bad input to a normally-configured reader. Inspect what `ObjectMapper` registers — `JavaTimeModule` is expected; custom modules are a red flag.

### Mockito 5 strict mode

Tests run with Mockito 5 default strict stubbing. Every `when()` must be invoked or the test errors with `UnnecessaryStubbingException`. If a code branch (e.g., `disabled = true` in `TokenAuthFilter`) returns early without touching a mock, the corresponding stub must be removed. Use `verify(mock, never()).method()` instead to make the negative assertion explicit. This bit `TokenAuthFilterTest.disabledModePassesEverything` once; don't reintroduce it.

### Micrometer wiring

Metrics are wired through Micrometer in `cb-blob-store-core` and exposed via a Prometheus endpoint in `cb-blob-store-rest`. If you add a new metric, register it through the existing `MeterRegistry` injection — don't instantiate a new registry.

## House rules

- **License:** MIT, Copyright (c) 2026 Chris Ahrendt.
- **Maven build order matters.** A change that breaks `core` will silently skip `rest` and `examples` in CI logs. Always check that the full reactor builds.
- **Don't change the Jackson version** without verifying behavior of `BlobMetadata` serialization. We're sensitive to Jackson's property-discovery rules.
- **Don't add a logging framework** beyond what's already wired. SLF4J + the existing backend is the standard; don't bring in a second backend.

## Standard target platforms

- Couchbase Server 7.x and 8.x (verified)
- S3 (real AWS) and S3-compatible (MinIO for local dev)
- Java 17+ (current target — verify with `pom.xml` before changing)

## Testing

JUnit 5 + Mockito 5 strict + Testcontainers for integration. To run the full reactor:
```bash
mvn -B verify
```

To run just one module's tests:
```bash
mvn -B -pl cb-blob-store-rest test
```
