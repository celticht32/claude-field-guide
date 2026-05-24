// Implementation Guide — Part 3a: Section 9 (MCP & Connectors)
module.exports = function(children, L) {
// ===== Section 9: MCP & Connectors =====
children.push(L.h1('9. MCP servers and connectors — risk posture'));

children.push(L.p('Model Context Protocol (MCP) servers are the mechanism by which Claude can interact with external services. Connectors are the user-facing name for the same idea on claude.ai. Both expose tools to the agent that execute actions in the real world.'));

children.push(L.p('This is the highest-risk surface this guide covers. A misconfigured connector with too-broad scopes is a confused-deputy waiting to happen. A connector to an internal system can leak information that should not have reached the model. A connector with write access can cause real-world side effects the practitioner did not anticipate.'));

children.push(L.h2('Risk stratification'));

children.push(L.buildTable(
  ['Risk band', 'Examples', 'Posture'],
  [
    ['Low — read-only, non-sensitive', 'Weather, public reference data, internal docs that are non-sensitive', 'Enable freely; minimal review'],
    ['Medium — read-only, sensitive', 'Internal wiki, source-code repos, ticketing systems', 'Enable with explicit user-level decision; document what is enabled'],
    ['High — write-capable, sensitive', 'Email send, calendar modify, ticket write, dev DB write', 'Require lead-level approval; document scopes; periodic review'],
    ['Critical — write-capable, regulated or destructive', 'Production DB write, deploy systems, financial systems', 'Default off. Enable only with named-individual approval and a documented runbook. Use skills (§8) to fence specific operations.'],
  ],
  [1800, 3300, 4260],
));

children.push(L.h2('Per-surface deployment notes'));

children.push(L.h3('claude.ai connectors'));
children.push(L.p('Configured at the account level via Settings → Connectors. Authorization happens through the connector vendor\'s OAuth flow. Scopes are visible at connect time; review them before granting. Common low-risk connectors (Google Drive read, GitHub read) are widely deployed. Higher-risk connectors (Calendar modify, email send) warrant team-level discussion before enabling.'));

children.push(L.h3('Claude Desktop MCP servers'));
children.push(L.p([
  L.plain('Configured in the local config file ('),
  L.inlineCode('claude_desktop_config.json'),
  L.plain('). The config is per-machine, not per-account. Different team members may have different MCP configs. Standardize this for team members who do similar work.'),
]));

children.push(L.h3('Claude Code MCP servers'));
children.push(L.p([
  L.plain('Configured per-repo (in '),
  L.inlineCode('.claude/'),
  L.plain(' or via local config), or globally. Per-repo config travels with the codebase; per-machine config does not. For team-wide MCP servers that should be available in every repo, global config is appropriate.'),
]));

children.push(L.h2('The hallucination concern'));

children.push(L.p('A second-order risk with connectors: they amplify hallucination consequences. When Claude reasons over connected enterprise data — much of which is inconsistent, incomplete, or contradictory — it may infer patterns that are not really there. A model that fills in gaps when data is messy will fill in gaps that should have stayed empty.'));

children.push(L.p('The mitigation is process-based: when connectors return data Claude uses to drive a decision, the practitioner is responsible for verifying the data was used correctly. The relevant rule from User Preferences ("flag opinions as opinions, verify version-sensitive facts") applies — but the burden falls on the practitioner to invoke it.'));

children.push(L.callout('Watch out',
  'Connecting a new MCP server or installing a new connector can change the agent\'s behavior in ways that are not immediately obvious. The agent may start using the new surface even when you did not ask it to. Test with low-stakes prompts before relying on the new surface for important work, and document the change somewhere the team will see.',
  'warning'));

children.push(L.callout('Opinion',
  'Connectors and MCP servers are where the largest gains in Claude\'s usefulness will come from in the next year — and also where the largest enterprise risks will materialize. Treat them as the high-leverage, high-risk surface they are. A connector you have not thought about carefully is a connector you should not enable.',
  'opinion'));

children.push(L.pageBreak());

}; // end module
