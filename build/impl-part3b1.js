// Part 3b1: Section 10 (Cost & usage)
module.exports = function(children, L) {
// ===== Section 10: Cost & usage =====
children.push(L.h1('10. Cost and usage governance'));

children.push(L.p('Subscription plans bundle token cost into a fixed monthly cost. What varies with usage is the message quota, which scales with the tier: the heavyweight burns quota faster than the balanced default, which burns it faster than the lightweight.'));

children.push(L.p([
  L.italic('Plan tier names are relatively stable; the exact prices drift. The structure below is the durable part. Current prices, verified against Anthropic documentation, live in the dated field-notes companion — verify there or at the pricing page before relying on a number.'),
]));

children.push(L.h2('Plan tiers and what they include'));

children.push(...L.buildTable(
  ['Plan', 'Relative price', 'Best for'],
  [
    ['Free', 'None', 'Trying Claude, occasional casual use'],
    ['Pro', 'Entry', 'Individual professional use, occasional Claude Code'],
    ['Max (mid)', 'Several times Pro', 'Daily-driver Claude Code use, heavier workflows'],
    ['Max (top)', 'Highest individual', 'Heavy agentic use, multiple parallel sessions'],
    ['Team', 'Per-seat, standard and premium bands', 'Small teams sharing projects'],
    ['Enterprise', 'Custom', 'Regulated industries, large deployments, SSO, audit, compliance controls'],
  ],
  [1800, 2700, 4860],
));

children.push(L.h2('Governance recommendations'));

children.push(L.bullet([L.bold('Match plan to usage. '), L.plain('Pro is appropriate for occasional Claude Code use. Max becomes worthwhile when Claude Code is a daily-driver tool. Team adds shared projects and admin features for groups; Enterprise adds the security, audit, and procurement features regulated industries need.')]));
children.push(L.bullet([L.bold('Default to the right tier. '), L.plain('See §4. Defaulting to the balanced tier rather than the heavyweight is the single largest lever on quota burn.')]));
children.push(L.bullet([L.bold('Watch for repeated-context inflation. '), L.plain('A user who types a 500-word preamble into every chat is paying for that preamble in tokens (on the API) or quota (on a subscription). The three-layer model eliminates this cost — User Preferences alone may pay for itself within a week.')]));
children.push(L.bullet([L.bold('Audit periodically. '), L.plain('Once a quarter, look at which model team members are defaulting to, what their average session length looks like, and where quota is being burned. Adjust the team\'s defaults if patterns are off.')]));

children.push(L.h2('When to escalate the plan'));

children.push(L.p('Signs you have outgrown your current plan:'));

children.push(L.bullet('Hitting the 5-hour message-window limit more than once a week (Pro → Max).'));
children.push(L.bullet('Multiple team members independently maintaining the same templates (individual → Team).'));
children.push(L.bullet('Compliance team requests audit logs that the current plan does not provide (Team → Enterprise).'));
children.push(L.bullet('Procurement requirements (SSO, custom retention, named contracts) that the current plan does not support (Team → Enterprise).'));


}; // end module
