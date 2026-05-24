# Contributing

Thank you for the interest. The short answer is that this repo does not accept outside contributions. Pull requests will be closed without review. The reasoning is below; it isn't personal.

## Why not

This is a position paper, not a community project. The three documents argue a coherent set of positions, in a single voice, with a small number of contested recommendations the author stands behind. The mechanics of accepting and reviewing PRs from other authors would dilute both — the voice would drift, the positions would soften toward consensus, and the document would become the kind of comprehensive-but-bland reference the paper was specifically written *not* to be.

There are plenty of community-driven references on this topic. This one is opinionated on purpose.

## What you can do instead

**Open an issue** if any of the following is true:

- You found a factual error. (Prices, model versions, plan tiers, feature names, anything verifiable against current Anthropic documentation.)
- A piece of guidance has aged poorly because the underlying product changed.
- A cross-reference is broken (e.g., "§5 says X" but §5 says Y).
- The build scripts in `build/` fail to reproduce the documents.
- A diagram renders incorrectly in your viewer.

Issues are read. Not all of them result in changes — sometimes the right call is "noted, but the position stands" — but you'll get a response.

**Fork freely** if you want to write your own version. The CC BY-NC-ND license permits sharing the documents with attribution, but does not permit derivative works. If you want to take the framework and write a different paper, the framework itself is just ideas — those aren't licensed. Take them. Build something. Just don't redistribute a modified version of *this* document.

**Open an issue first** if you want to discuss commercial reuse, translation into another language, or anything else that the license doesn't cover. Most of those conversations end in "yes, with these conditions." None of them end with a PR getting merged here.

## Reporting security issues

If you find something genuinely sensitive — a credential accidentally committed, a build script that writes to an unsafe location, anything along those lines — please don't file a public issue. Email the repo owner directly. The GitHub profile has contact information.

## Tone of issues

Be direct. Hedging makes issues harder to read, not easier. "The price for Opus on page 14 is wrong, the current price is X" is a perfect issue. "I was thinking maybe the price might possibly need checking?" is harder to act on.

Disagreement is welcome and gets engaged on its merits. If you think a contested recommendation is wrong, an issue arguing your case is a better way to surface it than a PR that just makes the change. The contested-recommendation callouts exist precisely because reasonable people disagree, and an issue thread can capture that disagreement in a way the paper itself cannot.
