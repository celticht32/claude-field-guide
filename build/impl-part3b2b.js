// Part 3b2b: Section 15 (Delta from prior guide) plus close
module.exports = function(children, L) {
// ===== Delta from May 24 Setup Guide =====
children.push(L.h1('15. Delta from the May 24, 2026 Setup Guide'));

children.push(L.p('For reference: here is what changed in this Implementation Guide relative to the standalone Setup Guide produced on May 24, 2026. Most of the prior content is preserved; the additions reflect lessons learned and the broader enterprise scope.'));

children.push(L.h2('Preserved with minor edits'));

children.push(L.bullet('The three-layer model itself — User Preferences, Projects, CLAUDE.md.'));
children.push(L.bullet('All seven templates (User Preferences, three Project templates, three CLAUDE.md templates).'));
children.push(L.bullet('The "where does this piece of context belong" decision tree.'));
children.push(L.bullet('The conflict-resolution table (Section 2).'));
children.push(L.bullet('The starting-a-new-chat workflow comparison (Section 3.5).'));
children.push(L.bullet('The Claude Desktop specifics (Section 3.4).'));
children.push(L.bullet('Most of the troubleshooting catalog (Section 13), expanded.'));

children.push(L.h2('Substantially expanded'));

children.push(L.bullet([L.bold('Model selection (Section 4). '), L.plain('Generic guidance replaced with a 15-row concrete-scenario mapping. Decision tree added.')]));
children.push(L.bullet([L.bold('Skills treatment (Section 8). '), L.plain('Expanded from a brief callout to a full section. The skills-as-fences framing is new.')]));
children.push(L.bullet([L.bold('Troubleshooting catalog (Section 13). '), L.plain('More failure modes, plus a new entry on cross-viewer docx rendering inconsistencies and on output truncation.')]));

children.push(L.h2('New content not in the prior guide'));

children.push(L.bullet([L.bold('Data classification matrix (Section 5). '), L.plain('Maps content types to layer eligibility. The most important governance artifact in the package.')]));
children.push(L.bullet([L.bold('Anti-patterns chapter (Section 6). '), L.plain('Eight named anti-patterns with examples.')]));
children.push(L.bullet([L.bold('Onboarding checklist (Section 7). '), L.plain('Day 1 / Week 1 / Month 1 structure.')]));
children.push(L.bullet([L.bold('MCP and connector risk posture (Section 9). '), L.plain('Risk stratification, per-surface notes, the hallucination concern.')]));
children.push(L.bullet([L.bold('Cost and usage governance (Section 10). '), L.plain('Plan tier mapping, governance recommendations, when to escalate.')]));
children.push(L.bullet([L.bold('Disaster scenarios (Section 11). '), L.plain('Hallucination patterns and their detection; capability-denial recovery.')]));
children.push(L.bullet([L.bold('Output truncation as a named failure mode (Section 12). '), L.plain('A specific, easily-misdiagnosed failure pattern that does not appear in the prior guide.')]));
children.push(L.bullet([L.bold('Companion documents. '), L.plain('Leadership Summary and Technical Lead Summary — neither existed in the prior guide.')]));
children.push(L.bullet([L.bold('Lessons learned callouts '), L.plain('throughout, surfaced from real past-chat patterns.')]));

children.push(L.h2('What you should update in your existing setup'));

children.push(L.p('If you have already applied the prior Setup Guide, you do not need to redo the layer setup. The templates are unchanged in spirit. What you should do:'));

children.push(L.numbered('Add the data-classification matrix (Section 5) as a team artifact, even informally — a wiki page or a doc in source control.'));
children.push(L.numbered('Socialize the anti-patterns list (Section 6) with the team. Five minutes per person.'));
children.push(L.numbered('When onboarding the next team member, use Section 7\'s checklist rather than ad-hoc.'));
children.push(L.numbered('Consider whether any of your current workflows would benefit from a fence skill (Section 8). The customer-data-handling pattern is a particularly common fit.'));
children.push(L.numbered('Bookmark Section 12 for the next time a long generation appears to time out.'));

children.push(L.callout('Note',
  'The companion Leadership Summary and Technical Lead Summary are designed to be shared independently of this Implementation Guide. The Leadership Summary is appropriate to share with non-technical stakeholders to align on direction. The Technical Lead Summary is appropriate to share with peers who will own rollout in their own teams. Both reference back to this Implementation Guide for practitioner-level detail.',
  'note'));

}; // end module
