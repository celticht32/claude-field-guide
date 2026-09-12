// Builds the Technical Lead Summary docx.
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, PageBreak, HeadingLevel } = require('docx');
const L = require('./lib');

const AS_OF = 'September 2026';
const DOC_TITLE = 'Claude Best Practices — Technical Lead Summary';
const children = [];

// ===== Cover =====
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 2400, after: 200 },
  children: [new TextRun({ text: 'Claude Best Practices', size: 60, bold: true, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 200 },
  children: [new TextRun({ text: 'Technical Lead Summary', size: 40, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 1200 },
  children: [new TextRun({ text: 'Decisions, trade-offs, and the boundaries that need to be set at the lead level', size: 24, italics: true, color: '555555' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 100 },
  children: [new TextRun({ text: `As of ${AS_OF}`, size: 22, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 100 },
  children: [new TextRun({ text: 'Part 2 of a three-document set', size: 20, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'See also: Leadership Summary, Implementation Guide', size: 20, italics: true, color: '888888' })],
}));

// ===== Section 1: Structural overview =====
children.push(L.h1NewPage('1. Structural overview'));

children.push(L.p('This document is the bridge between the Leadership Summary and the Implementation Guide. It assumes you have read the Leadership Summary, or that you can skip the "why" and want the "what to decide" and "what to watch for." If you have not read the Leadership Summary, the short version: Claude becomes substantially more valuable when configured rather than just used; the configuration mechanism is also the governance mechanism; standardizing now is materially cheaper than standardizing later.'));

children.push(L.p('Your job, reading this document, is to make a handful of decisions that the team will live with for a year or more. Most of them have a defensible default. A few require organization-specific judgment. This document marks which is which.'));

children.push(L.h2('What you will decide here'));

children.push(L.bullet([L.bold('How wide to draw the persistent-context net. '), L.plain('Three layers, or fewer if the organization is small? Per-team policies or organization-wide ones?')]));
children.push(L.bullet([L.bold('Which tier is the default. '), L.plain('The balanced-default tier is the documented default; this section gives the concrete signals for when to deviate up or down.')]));
children.push(L.bullet([L.bold('Where data may live, and where it may not. '), L.plain('The data-classification matrix needs to be approved at the lead level before the team is asked to use it.')]));
children.push(L.bullet([L.bold('What gets enforced as a skill versus what gets documented as guidance. '), L.plain('The fence pattern is powerful but adds maintenance overhead. The choice of which workflows to fence belongs at the lead level.')]));
children.push(L.bullet([L.bold('What the on-ramp looks like for a new team member. '), L.plain('The onboarding checklist needs to be calibrated to the team\'s skill level and the existing tooling.')]));

children.push(L.h2('What this document does not decide'));

children.push(L.p('Three things stay with the Implementation Guide because they are practitioner concerns, not lead-level decisions: the precise wording of templates (a starting point is provided, and the team will adapt), the step-by-step setup instructions (those are mechanical), and the troubleshooting catalog (those are reactive — read them when something breaks).'));


// ===== Section 2: The three-layer model, in operational detail =====
children.push(L.h1('2. The three-layer model, in operational detail'));

children.push(L.p('The Leadership Summary introduced the layers conceptually. This section adds the operational facts you need to make decisions about them.'));

children.push(L.imageWithHeight('../diagrams/png/01-three-layer-model.png', 580, 348));
children.push(L.caption('Figure 1 - The three layers'));

children.push(L.h2('Where the content actually lives'));

children.push(...L.buildTable(
  ['Layer', 'Storage location', 'Persistence', 'Sharing model'],
  [
    ['User Preferences', 'claude.ai account profile field', 'Synced to Anthropic, follows the account across devices', 'Per-user only; not shared with team'],
    ['Project instructions', 'claude.ai project workspace', 'Synced to Anthropic, scoped to the project', 'Visible to project members on Team/Enterprise plans'],
    ['Project knowledge files', 'claude.ai project workspace, file uploads', 'Synced to Anthropic, scoped to the project', 'Visible to project members on Team/Enterprise plans'],
    ['Project-root config (e.g. CLAUDE.md)', 'A file at the root of a project or working location (a repository, a project folder, a synced workspace)', 'Wherever that location is stored (source control, a synced drive, local disk)', 'Visible to anyone with access to that location'],
  ],
  [1800, 2880, 2600, 2080],
));

children.push(L.p('Note the second-order implication: the data-classification matrix derives directly from this table. Project-root config lives wherever the project lives, so it is readable by everyone with access to that location. If the project is a public repository, that means the world. User Preferences are personal to the account holder, but they are still uploaded to Anthropic. None of these layers is appropriate for secrets, regulated data, or customer-identifiable information.'));

children.push(L.h2('The decision tree for placing context'));

children.push(L.imageWithHeight('../diagrams/png/02-context-decision-tree.png', 580, 360));
children.push(L.caption('Figure 2 - Context-placement decision tree'));

children.push(L.h2('What loads where, across the three product surfaces'));

children.push(L.imageWithHeight('../diagrams/png/03-surface-load-map.png', 580, 320));
children.push(L.caption('Figure 3 - Surface-load map'));

children.push(L.p('The asymmetry in Figure 3 is the most common source of confusion when teams first adopt the model. The mental model that makes it stick:'));

children.push(L.p('Persistent context lives in a location, and a surface applies it if it can reach that location.'));

children.push(L.p('By default, claude.ai and the desktop app share an account-level surface (so they share Projects), and Claude Code works in the filesystem (so it reads a CLAUDE.md at a repo root). User Preferences cross every surface because they are account-level. But "by default" is the key phrase: a connector changes what a surface can reach. With the Google Drive connector, a claude.ai session can read a project-root config file placed at a Drive root — so the same durable-config pattern that Claude Code uses in a repo works in the web app over a connected drive. The durable rule is not which surface owns which file; it is that a surface applies a layer only when it can reach where that layer lives.'));

children.push(...L.callout('Lesson learned',
  'A common failure mode: "I edited the project instructions and another surface does not know about them." The rule is that a surface applies a layer only if it can reach where that layer lives. A claude.ai Project is stored in the claude.ai workspace; a surface that is not working inside that Project (for example a Claude Code session with no connector to it) will not see it. The reverse is changing: with a connector — such as Google Drive — a claude.ai session can reach a project-root config file the same way Claude Code reaches a CLAUDE.md in a repo. Put durable context where the surfaces you use can reach it. This is discussed in Section 3.5 of the Implementation Guide.',
  'lesson'));


// ===== Section 3: Model selection =====
children.push(L.h1('3. Model selection — when to use what'));

children.push(L.p('The model lineup spans several tiers. Moving up a tier buys more capability at a higher per-token cost, and the capability gap between adjacent tiers on ordinary knowledge work is usually smaller than the price gap. The lightweight tier is materially less capable than the middle tiers but materially faster and cheaper. The specific model names and prices move with each Anthropic release; the current values live in the dated field-notes companion, which is the one file to re-check when the lineup shifts. This section describes the tiers by role so the guidance holds across releases.'));

children.push(...L.buildTable(
  ['Tier', 'Relative cost', 'Best at'],
  [
    ['Frontier', 'Highest', 'The hardest reasoning and highest-stakes work, where a capability edge is worth a premium'],
    ['Flagship heavyweight', 'High', 'Hard reasoning, long agentic coding sessions, multi-file refactoring, sustained multi-step work'],
    ['Balanced default', 'Medium', 'The default for the vast majority of professional work'],
    ['High-volume lightweight', 'Lowest', 'High-volume short tasks, classification, routing, latency-sensitive workflows'],
  ],
  [2600, 1800, 4960],
));

children.push(L.p([
  L.italic('Model names, context windows, and prices are the fast-moving facts in this space and are deliberately kept out of this table. The current values, verified against Anthropic documentation, live in the dated field-notes companion. Re-check that file when the lineup changes.'),
]));

children.push(L.h2('The decision tree, with concrete signals'));

children.push(L.imageWithHeight('../diagrams/png/07-model-selection-tree.png', 580, 348));
children.push(L.caption('Figure 4 - Model-selection decision tree'));

children.push(L.h2('Concrete scenarios, mapped to model'));

children.push(L.p('Generic guidance ("use the default tier for most things") is not specific enough to be useful in practice. Here is a more concrete mapping based on the kinds of work technical teams actually do:'));

children.push(...L.buildTable(
  ['Scenario', 'Recommended tier', 'Why'],
  [
    ['Drafting a status update, summary, or short doc', 'Balanced default', 'Fast, capable, and the cost is irrelevant on a subscription'],
    ['Implementing a feature in a known codebase', 'Balanced default', "Routine coding is in the default tier's sweet spot"],
    ['Multi-file refactor across an unfamiliar codebase', 'Flagship heavyweight', 'The reasoning load is high; the heavyweight holds more state coherently'],
    ['Debugging a non-obvious bug with subtle root cause', 'Flagship heavyweight', 'The reasoning-quality difference is most visible on subtle problems'],
    ['Long agentic coding session (many tool calls in sequence)', 'Flagship heavyweight', 'Sustained reasoning over many steps is where the heavyweight pulls ahead'],
    ['Architecture review or design discussion', 'Flagship heavyweight or frontier', 'Hard reasoning, multi-constraint trade-offs'],
    ['Generating thousands of short summaries', 'High-volume lightweight', 'Cost and latency dominate; the quality difference is rarely worth several times the cost'],
    ['Classifying or routing inbound items at scale', 'High-volume lightweight', 'Short, well-defined task; the lightweight tier is built for this'],
    ['Quick lookup, "what does this acronym mean"', 'Lightweight or default', 'Either works; the lightweight is faster'],
    ['Tutorial-style explanation of a concept', 'Balanced default', 'Quality matters but not at heavyweight levels'],
    ['Reviewing a long PDF or document', 'Balanced default', 'Long-context handling is equivalent across the middle and upper tiers'],
    ['Writing tests for known code', 'Balanced default', 'Routine'],
    ['Reading and summarizing your past chat history', 'Balanced default', 'Capable enough; the work is largely retrieval'],
  ],
  [3800, 1980, 3580],
));

children.push(...L.callout('Contested recommendation',
  'There is a real decision here, and it is yours to make because you know your own work. The axis is cost against capability. Moving up a tier buys more capability at a higher cost, in subscription quota burn and in per-token spend across a team; the capability gain is largest on hard reasoning and long agentic sessions and smallest on routine knowledge work. Anthropic\'s own guidance is to start with the heavyweight tier. This paper\'s suggestion, for an organization standardizing across many people, leans the other way: make the balanced-default tier the standing default for cost-at-scale reasons, and reach up a tier when a task visibly needs it. Both are defensible. The signals that should decide it for you: how reasoning-heavy your typical work is, whether you are on a fixed subscription or metered API, and how many people inherit the default. An individual or a small reasoning-heavy team may rightly default higher; that is a legitimate calibration, not a departure from the framework. The point is to choose deliberately rather than drift.',
  'contested'));

children.push(...L.callout('Lesson learned',
  'When you switch tiers mid-session, the new model picks up the existing conversation but does not necessarily reproduce the prior model\'s reasoning style. If a session on one tier has been working well, switching to a higher tier partway through usually changes the texture of responses noticeably. This is not a bug; it is the model swap doing what you asked. The lesson: switch at chat boundaries when possible.',
  'lesson'));


// ===== Section 4: Data classification matrix =====
children.push(L.h1('4. Data classification — what may live where'));

children.push(L.p('This matrix is the single most important governance artifact this document set produces. It needs to be approved at the lead level before being asked of the team. The default values in Figure 5 are conservative; the lead may make them stricter, but should not loosen them without a documented reason.'));

children.push(L.imageWithHeight('../diagrams/png/04-data-classification-matrix.png', 580, 320));
children.push(L.caption('Figure 5 - Data-classification matrix'));

children.push(L.h2('How to apply this in practice'));

children.push(L.p('Before pasting anything into a Claude surface — User Preferences, project instructions, project knowledge upload, or a new line in CLAUDE.md — ask the question the matrix asks: what kind of content is this, and which layer is it eligible for? If the answer is "none of them," the content does not belong in Claude at all.'));

children.push(L.p('Three categories deserve special attention:'));

children.push(L.bullet([L.bold('Credentials. '), L.plain('Never. Not in any layer. Not as a "temporary" paste in a chat. If Claude needs to perform an action that requires credentials, those credentials live in a credential store and are referenced by the action, not pasted into the prompt.')]));
children.push(L.bullet([L.bold('Customer-identifiable information. '), L.plain('Generally never. The only narrow exception is uploading a sanitized engagement deliverable to a project knowledge file in a Team or Enterprise workspace where the data-handling terms have been verified to permit it. Default to anonymization.')]));
children.push(L.bullet([L.bold('Internal-only IP. '), L.plain('Tolerable in User Preferences and Projects on appropriate plans. Not tolerable in CLAUDE.md if the repository is or might become public. The test: would you be comfortable if this CLAUDE.md ended up in the wild?')]));

children.push(...L.callout('Note',
  'The matrix uses the word "NEVER" for hard restrictions. The word means what it says. A practitioner who finds themselves arguing for an exception should treat that as a signal that the workflow needs redesigning rather than the rule loosening.',
  'note'));


// ===== Section 5: Skills as agent-behavior fences =====
children.push(L.h1('5. Skills as agent-behavior fences'));

children.push(L.p('A skill is a reusable, scoped package of behavior. The skill is a directory containing a SKILL.md file (which Claude reads when the skill triggers) and any number of reference files (which load on demand, lazily). Skills trigger on keywords or task shapes — they are not always-on the way User Preferences and project instructions are.'));

children.push(L.p('The conventional framing of skills, visible across most public guidance, is productivity-focused: a skill lets you encode a procedure once and reuse it across chats. That is true and worth doing. But there is a second framing that is more valuable in an enterprise context, and that this document recommends: skills are also the cleanest mechanism for enforcing what an agent must not do on sensitive workflows.'));

children.push(L.imageWithHeight('../diagrams/png/05-skills-as-fences.png', 580, 320));
children.push(L.caption('Figure 6 - Three example skills (fence pattern)'));

children.push(L.h2('Why this framing matters for enterprises'));

children.push(L.p('Enterprises have a class of operations that need consistent guardrails regardless of who is invoking them. Examples: deploying to production, creating database users, accessing customer data, generating customer-facing artifacts. The cost of getting any one of these wrong is high. The cost of writing the rules down once is low.'));

children.push(L.p('A skill is a natural home for those rules because it triggers on the relevant work. When a practitioner asks Claude to "deploy the new release," the deployment skill loads, and the rules in that skill apply — including the rules about what not to do. The fence is not a wall the practitioner has to remember to put up; it is a property of the work itself.'));

children.push(L.h2('When to make something a skill'));

children.push(...L.buildTable(
  ['Use a project when', 'Use a skill when'],
  [
    ['The context is broad — a whole domain', 'The context is procedural — a specific kind of task'],
    ['Should always be available inside the project', 'Should only trigger when relevant'],
    ['Is shared across many chat topics inside the domain', 'Is the same shape with different inputs each time'],
    ['Has no specific failure mode you need to fence against', 'Has specific failure modes — operations you must not skip or do wrong'],
    ['Reference material fits in a few project knowledge files', 'Reference material is large or detailed enough that lazy loading matters'],
  ],
  [4680, 4680],
));

children.push(...L.callout('Lesson learned',
  'The concrete trigger for "this needs to be a skill, not a project" is when you find common standards repeating across multiple projects, or when you need a verifiable boundary on what an agent may and may not do. Skills give you a concrete contract for both — what the agent is being asked to do, and what it is being asked not to do. They are particularly valuable around data access and security on sensitive workflows.',
  'lesson'));

children.push(L.h2('What this does not give you'));

children.push(L.p('A skill is not a runtime sandbox. It does not prevent Claude from doing something out-of-scope at the system level. It is a contract — a set of rules the agent has agreed to follow, and a set of rules the practitioner can check the agent against. Combined with appropriate access controls on the underlying systems (database users with the right scopes, file permissions that prevent overreach, network rules that limit blast radius), skills are a strong layer in defense in depth. They are not, by themselves, a security boundary.'));

children.push(L.h2('The enforcement spectrum, in one paragraph'));

children.push(L.p('Skills are one of three enforcement tiers. Advisory mechanisms (User Preferences, project instructions, CLAUDE.md) are followed about 80% of the time — fine for style, tone, and conventions. Triggered mechanisms (skills, subagents, slash commands) fire when their trigger matches — right for procedural fences. Deterministic mechanisms (Claude Code hooks, permission lists) run unconditionally — required for "must never fail" rules like "never push to main" or "always lint after edit." The Implementation Guide (§8.5) elaborates this with concrete examples; for the lead-level decision, the rule is: match the enforcement tier to the cost of one violation.'));


// ===== Section 6: MCP and connector risk posture =====
children.push(L.h1('6. MCP and connector risk posture'));

children.push(L.p('Model Context Protocol (MCP) is the mechanism by which Claude can interact with external services — calendars, file stores, ticket systems, internal APIs. Connectors are the user-facing name for the same idea on claude.ai. Both expose tools to the agent, and tools execute actions in the real world.'));

children.push(L.p('This is the highest-risk surface this document set covers. A misconfigured connector with too-broad scopes is a confused-deputy waiting to happen. A connector to an internal system can leak information that should not have reached the model. A connector with write access can cause real-world side effects the practitioner did not anticipate. The posture this document recommends is risk-stratified.'));

children.push(L.h2('A simple stratification'));

children.push(...L.buildTable(
  ['Risk band', 'Examples', 'Recommended posture'],
  [
    ['Low — read-only, public or non-sensitive data', 'Weather, public reference data, internal documentation that is non-sensitive', 'Enable freely; minimal review'],
    ['Medium — read-only, sensitive', 'Internal wiki with customer info, source-code repository, ticketing system', 'Enable with explicit user-level decision; document what is enabled'],
    ['High — write capable, sensitive', 'Email send, calendar modify, ticketing system write, database write', 'Require lead-level approval before enabling; document scopes; periodic review'],
    ['Critical — write capable, regulated or destructive', 'Production database write, deploy systems, financial systems', 'Default off. Enable only with named-individual approval and a documented runbook. Use skills (see §5) to fence specific operations.'],
  ],
  [1800, 3580, 3980],
));

children.push(L.h2('The hallucination concern'));

children.push(L.p('A second-order risk with connectors is that they amplify hallucination consequences. When Claude is reasoning over connected enterprise data — much of which is inconsistent, incomplete, or contradictory — it may infer patterns that are not really there. A model that fills in gaps when data is messy will fill in gaps that should have stayed empty.'));

children.push(L.p('The mitigation is process-based, not technical. When connectors return data Claude uses to drive a decision or generate an artifact, the practitioner is responsible for verifying the data was used correctly. This is one of the places where the "review the output" rule (see §7 disaster scenarios) earns its keep.'));

children.push(...L.callout('Watch out',
  'When connecting a new MCP server or installing a new connector, the agent\'s behavior may change in ways that are not obvious until you hit them. Test with low-stakes prompts before relying on the new surface for important work. Document the change in a place the team will see.',
  'warning'));


// ===== Section 7: Anti-patterns and disaster scenarios =====
children.push(L.h1('7. Anti-patterns and disaster scenarios'));

children.push(L.p('The single highest-leverage governance artifact, after the data-classification matrix, is a short list of named anti-patterns. People remember rules better when they have a name and a story. The Implementation Guide expands on each of these with concrete remediation; this section names them at the lead level so they can be socialized.'));

children.push(L.imageWithHeight('../diagrams/png/08-anti-patterns.png', 580, 320));
children.push(L.caption('Figure 7 - Six anti-patterns'));

children.push(L.h2('Disaster scenarios — what happens when Claude is wrong'));

children.push(L.p('Models hallucinate. They confidently produce wrong answers. They miss context. They fabricate citations. None of this is news, but a team that has not internalized the consequences will eventually ship something wrong. The lead-level posture this document recommends:'));

children.push(L.bullet([L.bold('Treat AI output as a draft requiring review, not an authority. '), L.plain('This is the single most important habit. A pull request from Claude gets the same review as a pull request from a junior engineer — actually, more review, because Claude does not know what it does not know.')]));
children.push(L.bullet([L.bold('Define review gates for high-stakes work. '), L.plain('Production deploys, customer-facing artifacts, financial calculations, and security-sensitive code should not ship without a human review step. The skill pattern in §5 is a clean way to enforce this — the skill instructs the agent to stop and ask before the high-risk step.')]));
children.push(L.bullet([L.bold('Verify against current documentation when the stakes are version-sensitive. '), L.plain('Pricing, plan tiers, API surfaces, regulatory specifics, model availability — none of these are reliably current in a model. The cost of asking the model to verify is small. The cost of acting on stale information can be large.')]));
children.push(L.bullet([L.bold('Catch hallucinations at the source. '), L.plain('If Claude cites a source, the citation should be verifiable. If it quotes a fact you cannot find independently, treat the fact as suspect.')]));

children.push(...L.callout('Lesson learned',
  'A specific pattern observed: when a model has been told "do not guess, ask clarifying questions" and the practitioner provides a complex prompt, the model sometimes still produces a large deliverable based on its best interpretation. The cost of asking is much smaller than the cost of throwing away a wrong deliverable. The mitigation is to make the rule firm and to be willing to stop and back up when the rule was not followed.',
  'lesson'));


// ===== Section 8: Onboarding =====
children.push(L.h1('8. Onboarding — what Day 1 and Week 1 look like'));

children.push(L.p('A new team member should not have to discover any of this on their own. The onboarding checklist below is intended to be adapted to the organization and given to every new practitioner. The Implementation Guide elaborates each step with the actual mechanics; this section captures the structure.'));

children.push(L.h2('Day 1 (under 30 minutes)'));

children.push(L.numbered('Receive the User Preferences template and paste it into Settings → Profile.'));
children.push(L.numbered('Be added to the relevant team Projects (Software engineering, Customer engagement, or whatever applies).'));
children.push(L.numbered('Read the Leadership Summary and skim Sections 1, 2, and 4 of the Technical Lead Summary.'));
children.push(L.numbered('Walk through the data-classification matrix with the lead. Confirm understanding.'));
children.push(L.bullet('Read the anti-patterns list and acknowledge it.'));

children.push(L.h2('Week 1 (under 4 hours)'));

children.push(L.numbered('For each repository the new member will work in, confirm CLAUDE.md exists. Read it. If it does not exist, that is signal — flag to the lead.'));
children.push(L.numbered('Install Claude Code if their work includes Claude Code use. Test that User Preferences are loading and CLAUDE.md is being read.'));
children.push(L.numbered('Run a starter task in each surface they will use, with the lead reviewing. Goal: surface any setup issues before they get baked in.'));
children.push(L.bullet('Identify one workflow the new member does repeatedly and discuss whether it warrants a skill.'));

children.push(L.h2('Month 1 (ongoing, async)'));

children.push(L.numbered('Hold a brief retrospective. What rules from the User Preferences template are not landing? What context keeps getting re-typed? Where is configuration drift starting?'));
children.push(L.numbered('Update the team\'s templates based on what was learned. Push the updated versions to source control.'));
children.push(L.bullet('Identify any new anti-patterns observed and add them to the list.'));


// ===== Section 9: Cost and usage governance =====
children.push(L.h1('9. Cost and usage governance'));

children.push(L.p('Subscription plans (an entry individual plan, mid and top individual plans at several times the entry price, per-seat Team standard and premium bands, and custom Enterprise pricing) bundle token cost into a fixed monthly cost. What varies with usage is the message quota, which scales with the tier: the heavyweight burns quota faster than the balanced default, which burns it faster than the lightweight. Current plan prices are in the dated field-notes companion.'));

children.push(L.p([
  L.italic('Plan structure verified May 2026. Specific pricing changes periodically; verify before relying on numbers more than a few months from the "As of" date.'),
]));

children.push(L.h2('What costs what'));

children.push(...L.buildTable(
  ['Surface', 'Cost mechanic', 'What to watch'],
  [
    ['claude.ai (Pro, Max, Team, Enterprise)', 'Fixed monthly subscription. Per-token cost is bundled. Usage limited by rolling message-window quotas.', 'Quota burn rate. Heavyweight-tier-heavy users hit quotas faster than balanced-default users.'],
    ['Claude Code on subscription', 'Same subscription, but tool-heavy sessions consume the quota fast.', 'Long agentic sessions can exhaust a 5-hour quota in less than 5 hours.'],
    ['Claude API (direct)', 'Per-token pricing. $1/$5, $3/$15, or $5/$25 per million tokens depending on model.', 'Output tokens cost 5x input tokens. Long outputs are expensive.'],
  ],
  [3000, 3680, 2680],
));

children.push(L.h2('Governance recommendations'));

children.push(L.bullet([L.bold('Match plan to usage. '), L.plain('Pro is appropriate for occasional Claude Code use. Max becomes worthwhile when Claude Code is a daily-driver tool. Team adds shared projects and admin features for groups; Enterprise adds the security, audit, and procurement features regulated industries need.')]));
children.push(L.bullet([L.bold('Default to the right tier. '), L.plain('See §3. Defaulting to the balanced tier rather than the heavyweight is the single largest lever on quota burn.')]));
children.push(L.bullet([L.bold('Watch for repeated-context inflation. '), L.plain('A user who types a 500-word preamble into every chat is paying for that preamble in tokens (on the API) or quota (on a subscription). The three-layer model eliminates this cost — Users Preferences alone may pay for itself within a week.')]));
children.push(L.bullet([L.bold('Audit periodically. '), L.plain('Once a quarter, look at which model team members are defaulting to, what their average session length looks like, and where quota is being burned. Adjust the team\'s defaults if patterns are off.')]));


// ===== Section 10: Tool comparison appendix =====
children.push(L.h1('10. Appendix — when to use Claude vs. alternatives'));

children.push(L.p('This appendix exists because the comparison question comes up at the lead level. The answer here is shorter than the comparison-content that dominates marketing material, and it is opinionated.'));

children.push(L.h2('What the major alternatives are good at'));

children.push(...L.buildTable(
  ['Tool', 'Particular strength', 'Where Claude is the better choice'],
  [
    ['ChatGPT (OpenAI)', 'Native image generation, broadest plugin ecosystem, more voice-mode polish', 'When you need long-form reasoning, code, or document work where instruction-following matters more than ecosystem breadth.'],
    ['Gemini (Google)', 'Tight integration with Google Workspace (Docs, Sheets, Gmail), strong multimodal handling', 'When you are not in the Google ecosystem, and when you want a more conservative, less confidently-wrong baseline.'],
    ['Perplexity', 'Search-first design with built-in citations', 'When the work is generation or reasoning rather than retrieval; Claude\'s research mode covers most of Perplexity\'s sweet spot.'],
  ],
  [1800, 3600, 3960],
));

children.push(L.h2('The honest case for Claude'));

children.push(L.p('Claude\'s differentiator is instruction-following — its willingness to take a complex set of constraints and act on them coherently rather than wandering. For teams doing meaningful written work, code work, or document work, that quality compounds. For teams using AI primarily for image generation, voice assistants, or general-purpose lookup, the differentiator matters less and any modern model will do the job.'));

children.push(...L.callout('Opinion',
  'Most enterprises will end up using more than one tool, because no single tool is best at everything. The strategic decision is which tool is the daily driver for serious work. The case this document makes for Claude is grounded in instruction-following, the maturity of the three-layer configuration model, and the governance hooks (skills, the layer model) that other tools do not have as cleanly.',
  'opinion'));


// ===== Section 11: Where to go next =====
children.push(L.h1('11. Where to go next'));

children.push(L.p('You are now equipped to make the decisions. The Implementation Guide is where those decisions become artifacts.'));

children.push(L.p('The next step:'));

children.push(L.numbered('Approve the data-classification matrix (Section 4) for the team. Adjust the row labels to match the organization\'s actual categories if needed.'));
children.push(L.numbered('Decide which model is your team\'s default (Section 3). Document the deviations that justify upgrading or downgrading.'));
children.push(L.numbered('Decide which workflows warrant skills as fences (Section 5). Plan to author the high-priority ones first.'));
children.push(L.numbered('Identify what your team\'s anti-pattern list looks like (Section 7). Add organization-specific patterns to the generic list.'));
children.push(L.bullet('Hand the Implementation Guide to the practitioner who will own the rollout.'));

children.push(L.p('The Implementation Guide is structured as both a how-to and a reference. The reading order it expects: read Sections 1–4 linearly to get the templates set up and the layer model in place, then dip into the remaining sections as the team encounters the problems they cover.'));

children.push(...L.callout('Note',
  'Where this document and the Implementation Guide make recommendations that conflict with public guidance you have seen elsewhere (the tier-default question, the skills-as-fences framing, the strictness of the data-classification matrix), this document set is the authoritative version for your team. The Leadership Summary explains why standardizing matters; this document explains what to standardize on; the Implementation Guide explains how.',
  'note'));

// ===== Build =====
const doc = new Document({
  styles: L.STYLES_CONFIG,
  numbering: L.NUMBERING_CONFIG,
  sections: [{
    properties: L.PAGE_PROPS,
    footers: { default: L.makeFooter(DOC_TITLE, AS_OF) },
    children,
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('./Claude_Best_Practices_Technical_Lead_Summary.docx', buf);
  console.log('wrote Technical Lead Summary');
});
