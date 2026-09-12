// Part 5a: §9.5 privacy (placed after §9)
module.exports = function(children, L) {
// ===== §9.5 Privacy and data retention =====
children.push(L.h1('9.5. Privacy and data retention'));

children.push(L.p('Enterprise readers ask early: what does Anthropic do with the content we put into Claude? The honest summary is that the answer depends on the plan tier and the surface. This section gives the shape of the current policies and points to the places where the specifics need verification.'));

children.push(...L.callout('Watch out',
  'Privacy policies, data retention windows, and training opt-outs change. The summaries below are accurate to the best of this guide\'s knowledge as of September 2026, but the specifics need to be re-verified against Anthropic\'s current privacy documentation before being relied upon in a compliance context. Where a number matters for your decision, get it from the source on the day you need it.',
  'warning'));

children.push(L.h2('The shape of the policy, by plan tier'));

children.push(...L.buildTable(
  ['Plan tier', 'Used for training by default?', 'Retention window (typical)', 'Notes'],
  [
    ['Free', 'Yes (opt-out available)', '~30 days for deleted content; longer if flagged for safety', 'Most permissive plan for Anthropic, most restrictive for you on data use.'],
    ['Pro', 'No by default', '~30 days for deleted content; longer if flagged for safety', 'Personal use; standard retention.'],
    ['Max', 'No by default', '~30 days for deleted content; longer if flagged for safety', 'Same data terms as Pro; higher quota.'],
    ['Team', 'No', '~30 days for deleted content; admin controls available', 'Workspace-level data; admin visibility.'],
    ['Enterprise', 'No', 'Configurable; zero-retention options available', 'Custom DPAs, SSO, audit logs, configurable retention.'],
  ],
  [1500, 2080, 2400, 3380],
));

children.push(L.h2('Where the boundaries actually sit'));

children.push(L.p('Three principles hold across plans:'));

children.push(L.bullet([L.bold('Content you delete is generally retained briefly, then removed. '), L.plain('Brief enough that it does not function as an indefinite archive, long enough that accidental deletes can be recovered through support and that safety review can run. The specifics vary; treat deletion as "gone soon" rather than "gone instantly."')]));

children.push(L.bullet([L.bold('Content flagged for safety review may be retained longer. '), L.plain('This is universal across providers. If a conversation triggers safety classifiers, it may be retained for review regardless of plan. Do not paste anything you would not want a human reviewer to see.')]));

children.push(L.bullet([L.bold('Training-data use is plan-dependent and opt-able. '), L.plain('Free tier defaults to training-data use with an opt-out; paid tiers default to no training use. Even on paid tiers, this is a default that can be changed; check your settings.')]));

children.push(L.h2('What this means for the data-classification matrix'));

children.push(L.p('The data-classification matrix in Section 5 is conservative on purpose.'));

children.push(L.p('The reason is that even on plan tiers with strong privacy terms:'));

children.push(L.bullet('Safety-flagged content may be retained beyond your normal window.'));
children.push(L.bullet('Plan terms can change; what is true today may not be true at renewal.'));
children.push(L.bullet('A misconfigured opt-in setting can quietly send content into training that you did not intend.'));
children.push(L.bullet('Regulated data has compliance requirements that go beyond the provider\'s defaults — your organization may need a signed DPA, audit logging, or zero-retention before it is permitted regardless of what the plan offers.'));

children.push(L.p('The matrix policy ("no credentials, no regulated data, no customer-identifiable data") protects against all of these failure modes simultaneously, regardless of which specific number is true on a given day.'));

children.push(L.h2('For compliance teams'));

children.push(L.p('If your organization needs to make a formal compliance determination about Claude usage, the artifacts that typically matter are:'));

children.push(L.bullet([L.bold('The Data Processing Addendum (DPA). '), L.plain('Available on paid plans; required for most regulated industries. Spells out controller/processor relationships, sub-processors, and breach-notification commitments.')]));

children.push(L.bullet([L.bold('SOC 2 Type II report. '), L.plain('Anthropic publishes this; your security team should review it as part of vendor assessment.')]));

children.push(L.bullet([L.bold('Regional data-residency commitments. '), L.plain('If your organization has data-residency requirements (EU, UK, specific jurisdictions), confirm what residency options the plan supports.')]));

children.push(L.bullet([L.bold('Zero-retention configurations. '), L.plain('Available on Enterprise; turns off the retention window entirely for plan-eligible content. Worth pursuing for high-sensitivity use cases.')]));

children.push(L.bullet([L.bold('Audit and admin controls. '), L.plain('Team and Enterprise plans surface usage data, member management, and content access controls that personal plans do not.')]));

children.push(...L.callout('Note',
  'This section is a starting point, not legal advice. A compliance team that needs to formally approve Claude for a sensitive use case will need to review Anthropic\'s current Trust Center materials, request the DPA, and likely have an exchange with sales or legal before making a determination. The framework here helps you ask the right questions; it does not answer them.',
  'note'));


}; // end module
