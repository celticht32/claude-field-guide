# Claude Best Practices — A Three-Document White Paper

An opinionated position paper on getting durable value from Claude in an enterprise setting. Written for the technical leaders and practitioners who are tired of one-off productivity blog posts and want a coherent framework they can actually standardize on.

The three documents in `docs/` make one argument across three altitudes:

| Document | Audience | Length | What it answers |
|---|---|---|---|
| **Leadership Summary** | Executives, sponsors | ~9 pages | Why standardize? What does this commit us to? |
| **Technical Lead Summary** | The person rolling it out | ~20 pages | What decisions do I need to make? Where are the trade-offs? |
| **Implementation Guide** | Practitioners doing the work | ~57 pages | How do I actually do this, on Monday morning? |

They version together. Read them top down or bottom up — neither order is wrong.

## What the paper argues

Three claims, in one paragraph: Claude is most valuable when it is *configured*, not just used. The cost worth optimizing is human attention, not tokens. And the same configuration mechanism that makes Claude productive is also the mechanism that makes it governable. Most organizations are leaving that on the table.

The implementation is a three-layer model — User Preferences, Projects, repo-level configuration — plus a data-classification matrix, a treatment of skills as agent-behavior fences, and a set of named anti-patterns. The Implementation Guide also covers privacy and data retention, cost governance, MCP and connector risk, Claude Code's enforcement spectrum (advisory vs. triggered vs. deterministic), and a worked example of an ordinary Tuesday using the framework.

## What's in this repo

- **`docs/`** — the four .docx files (the three-document argument set plus the Power Prompts quick-reference addendum). The current published version.
- **`templates/`** — seven Markdown templates referenced throughout the Implementation Guide. Copy-paste into your Claude surfaces and adapt.
- **`diagrams/svg/`** and **`diagrams/png/`** — source and rendered figures.
- **`build/`** — Node.js scripts that produce the four .docx files. Mostly useful if you want to verify reproducibility.
- **`CLAUDE.md`** — instructions for using Claude (specifically, Claude Code) to keep this paper fresh.
- **`CHANGELOG.md`** — what changed and when.

## How to read

If you have 15 minutes, read the Leadership Summary.

If you have an hour, read the Leadership Summary and the Technical Lead Summary.

If you are about to do the rollout, the Implementation Guide is the working reference. Sections 1 through 4 establish the model; the rest of the document is structured to be dipped into when a specific situation comes up.

## How current is this?

Each document carries an "As of" date on its cover. The framework — the three-layer model, the data-classification approach, the enforcement spectrum — is built to age well. The specific facts that age fast (pricing, model availability, plan tiers, Claude Code feature details) are verified against current Anthropic public documentation at each release.

Check the date on the cover before relying on any specific number.

## Contributions

This repo is public but not accepting outside contributions. If you find a factual error, an idea worth incorporating, or content that has aged poorly, you're welcome to open an issue describing what you saw — but pull requests will be closed unread. See `CONTRIBUTING.md` for the reasoning.

If you want to write your own version, take the framework and run with it. The license permits sharing with attribution; see `LICENSE`.

## License

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) — Attribution, NonCommercial, NoDerivatives.

You may share the documents with credit. You may not sell them, you may not remix them into something else, you may not strip the attribution. The intent is "read this, link to it, use the ideas in your own work — but the document itself stays the document itself."

If you want to use any part of this commercially, or you want to adapt it for a derivative work, open an issue and let's talk.

## Acknowledgements

The framework was developed across an extended back-and-forth with Claude (Anthropic). The paper is the result of that work; the chunked-build pattern in `build/` is itself a lesson learned from producing it. Section 12 of the Implementation Guide tells the story of how that lesson got named.

The "infographic" genre of Claude content circulating in 2025–2026 was a useful contrasting reference. Where this paper disagrees with prevailing public guidance, it labels the disagreement (see Appendix A of the Implementation Guide).

---

*Last updated: see the "As of" date on each document's cover page.*

*Repository: [github.com/celticht32/claude-field-guide](https://github.com/celticht32/claude-field-guide)*
