// Part 6-versioning: §15.5 + §15.6 (after §15, before appendices)
module.exports = function(children, L) {
// ===== §15.5 How to ask Claude to keep these documents fresh =====
// (Appended to §15 delta-from-Setup-Guide.)
children.push(L.h2('15.5. How to ask Claude to keep these documents fresh'));

children.push(L.p('These documents are intended to live in source control and to be updated periodically. Some of that updating is mechanical (the "As of" date, pricing, model availability). Some of it is judgment-driven (a new operational feature changes the calculus; a lesson learned needs to be incorporated). The CLAUDE.md at the root of the repo encodes the rules for both.'));

children.push(L.h3('The mechanical updates'));

children.push(L.p('On a quarterly cadence, ask Claude to verify the version-sensitive content:'));

children.push(...L.code(`Verify the version-sensitive content in this document set against current Anthropic
documentation. Specifically check:

- Model lineup (current tier names, version numbers, context windows, pricing) — verify against Anthropic docs and update the dated field-notes companion
- Plan tier names and prices
- Default-model-per-plan rules
- Claude Code feature availability (hooks, subagents, agent teams, plan mode)
- MCP and connector specifics

For anything that has changed, propose the edit. Update the "As of" date on each
document's cover page. Add an entry to CHANGELOG.md describing what changed and why.`));

children.push(L.p('Three rules govern the mechanical updates:'));

children.push(L.bullet('The verification must be against current public Anthropic documentation, not training-data memory. Ask Claude to search before answering.'));
children.push(L.bullet('Changes get logged in CHANGELOG.md with the date and the reason. "Updated heavyweight-tier pricing per Anthropic docs, September 2026" is the right shape.'));
children.push(L.bullet('The "As of" date on each document\'s cover page advances only when at least one substantive change was made.'));

children.push(L.h3('The judgment-driven updates'));

children.push(L.p('When something changes that affects the position the paper takes — a new operational feature, a meaningful capability gap that closes, a new failure mode worth naming — the update is bigger than a date change.'));

children.push(L.p('Ask Claude to:'));

children.push(L.numbered('Read the existing document set end to end so it has the structural context.'));
children.push(L.numbered('Propose where the new content fits — usually a specific section, sometimes a new subsection.'));
children.push(L.numbered('Draft the addition in the existing voice (the documents are written in a particular register; new content should not jar against it).'));
children.push(L.numbered('Update cross-references in adjacent sections if the new content changes what they should point to.'));
children.push(L.bullet('Add a CHANGELOG.md entry that explains both what changed and why the change is worth making.'));

children.push(L.h3('What to never let Claude do unsupervised'));

children.push(L.p('Some changes need human judgment regardless of how confident Claude sounds:'));

children.push(L.bullet([L.bold('Removing a "contested recommendation." '), L.plain('The contested-recommendation callouts exist because the paper takes positions some people disagree with. Claude may, when verifying against external sources, find that the prevailing view has shifted. Whether the paper should shift too is your call, not Claude\'s.')]));

children.push(L.bullet([L.bold('Loosening the data-classification matrix. '), L.plain('Tightening is always safe; loosening needs explicit reasoning. If Claude proposes loosening a "NEVER" cell, treat that as a flag, not a recommendation.')]));

children.push(L.bullet([L.bold('Changing the structure. '), L.plain('Sections and section numbers are referenced by other documents and by the LinkedIn post. Renumbering breaks links. If a restructure is genuinely needed, do it deliberately and update all cross-references.')]));

children.push(L.bullet([L.bold('Adding new "lessons learned" that did not actually happen. '), L.plain('Lessons learned are real stories. If Claude generates a plausible-but-fictional lesson, that undermines the credibility of the others. Lessons added later should be real.')]));

children.push(L.h3('The chunked-build rule'));

children.push(L.p('When regenerating any of the three docx files, follow the chunked-build pattern documented in Section 12. The Implementation Guide is large enough that a single tool call to regenerate it will hit output-length limits. The build orchestrator splits the work into multiple part files for exactly this reason. The CLAUDE.md at the root of the repo encodes this rule explicitly.'));

children.push(...L.callout('Lesson learned',
  'The pattern of "let Claude do mechanical updates, keep human judgment on structural ones" is itself a lesson from this document\'s production. When the build script for the Implementation Guide grew past a certain size, attempting to regenerate it in one tool call failed silently mid-output. The mechanical fix was to chunk the build. The human-judgment piece was deciding what counted as a "chunk boundary" — that decision had to be made by a person who understood the document\'s structure, not by automation alone.',
  'lesson'));

children.push(L.h2('15.6. Versioning'));

children.push(L.p('The version policy for this document set is simple:'));

children.push(L.bullet([L.bold('Each document has an "As of" date on its cover. '), L.plain('The date moves forward when at least one substantive change is made.')]));
children.push(L.bullet([L.bold('The repo carries a CHANGELOG.md '), L.plain('that lists what changed in each update, with the date.')]));
children.push(L.bullet([L.bold('Semantic versioning '), L.plain('is intentionally not used. Documents are not software; trying to decide whether a typo fix is a patch and an added section is a minor bump is not worth the overhead.')]));
children.push(L.bullet([L.bold('The three documents version together. '), L.plain('Cross-references between them assume the same vintage; updating only one creates drift.')]));


}; // end module
