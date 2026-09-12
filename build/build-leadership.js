// Builds the Leadership Summary docx.
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, PageBreak, HeadingLevel } = require('docx');
const L = require('./lib');

const AS_OF = 'September 2026';
const DOC_TITLE = 'Claude Best Practices — Leadership Summary';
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
  children: [new TextRun({ text: 'Leadership Summary', size: 40, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 1200 },
  children: [new TextRun({ text: 'A position paper on getting durable value from Claude in an enterprise setting', size: 24, italics: true, color: '555555' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 100 },
  children: [new TextRun({ text: `As of ${AS_OF}`, size: 22, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 100 },
  children: [new TextRun({ text: 'Part 1 of a three-document set', size: 20, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'See also: Technical Lead Summary, Implementation Guide', size: 20, italics: true, color: '888888' })],
}));

// ===== Section 1: The argument in one page =====
children.push(L.h1NewPage('1. The argument in one page'));

children.push(L.p('Claude is an AI assistant from Anthropic. Most organizations adopt it as a productivity tool and stop there. That undersells what it actually is and overspends on what it costs to use well. This document makes three claims and recommends a posture.'));

children.push(L.h2('Three claims'));

children.push(L.p([
  L.bold('First, Claude is most valuable when it is configured, not just used. '),
  L.plain('A user typing one-off prompts into a chat box gets a fraction of the value. A user who has set up persistent context — about themselves, their domain, and their code — gets significantly more, on every interaction, with no extra typing. The difference is mechanical, not magical.'),
]));

children.push(L.p([
  L.bold('Second, the cost worth optimizing is human attention, not tokens. '),
  L.plain('Most paid plans bundle token cost into a subscription, so the per-token price is largely irrelevant to the user. What matters is round-trips: the back-and-forth required to get from question to answer. A configured Claude reduces that round-trip count substantially. An unconfigured Claude burns the user\'s time on the same context every chat.'),
]));

children.push(L.p([
  L.bold('Third, the same configuration mechanism is also a governance mechanism. '),
  L.plain('The persistent-context layers that make Claude productive are the same layers an organization uses to encode standards, security boundaries, and data-handling rules. Configuration and governance share a surface. Treating them separately is a missed opportunity.'),
]));

children.push(L.h2('Recommended posture'));

children.push(L.p('Treat Claude adoption as a configuration project, not a license purchase. Specifically:'));
children.push(L.bullet('Standardize a three-layer persistent-context model (User Preferences, Projects, repo-level configuration) for every team using Claude.'));
children.push(L.bullet('Define a data-classification policy that maps each kind of content to the layer where it may live and where it may not.'));
children.push(L.bullet('Treat skills (reusable, scoped behaviors) as the mechanism for enforcing agent boundaries on sensitive workflows.'));
children.push(L.bullet('Default to the mid-tier model. Reserve the heavyweight model for the work that visibly needs it.'));
children.push(L.bullet('Maintain a short, named list of anti-patterns the organization will not tolerate, and surface them in onboarding.'));


// ===== Section 2: What Claude is, and what changes in 2026 =====
children.push(L.h1('2. What Claude is, and what changed by 2026'));

children.push(L.p('Claude refers to a family of large language models produced by Anthropic, plus the products through which those models are used. The relevant products are claude.ai (the web and mobile chat interface), Claude Desktop (a native app for macOS and Windows), and Claude Code (a command-line tool for software-engineering work). All three share an account model. Configuration done in one surface is partially inherited by the others.'));

children.push(L.p([
  L.plain('The model lineup spans a few tiers rather than one model. At any given time there is a '),
  L.bold('frontier tier'),
  L.plain(' (the most capable, for the hardest reasoning and highest-stakes work), a '),
  L.bold('flagship heavyweight'),
  L.plain(' (for hard reasoning, long agentic sessions, and multi-file work), a '),
  L.bold('balanced default'),
  L.plain(' (the tier most professional work should run on), and a '),
  L.bold('high-volume lightweight'),
  L.plain(' (for latency-sensitive, high-throughput tasks). The tiers are separated by both capability and price: moving up a tier buys more capability at a higher per-token cost, and the gap between adjacent tiers on ordinary knowledge work is usually smaller than the price gap. The specific model names, prices, and where each sits are the fast-moving facts in this space; the current values are recorded in the dated field-notes companion, which is the one file to re-check when the lineup shifts.'),
]));

children.push(L.p('Two changes in 2026 are worth flagging at the leadership level because they affect how the platform should be deployed:'));

children.push(L.bullet([L.bold('Persistent context became a first-class concept. '), L.plain('User Preferences (account-level), Projects (workspace-level), and CLAUDE.md files (repo-level) all load automatically and reduce the need to re-explain context every chat. This is the lever this document recommends pulling.')]));
children.push(L.bullet([L.bold('Connectors and skills matured. '), L.plain('Claude can now read directly from external services (calendars, file stores, ticket systems) via Model Context Protocol connectors, and can be given reusable behavior packages (skills) that trigger only when relevant. Both surfaces have governance implications.')]));

children.push(L.h2('Why this matters now'));

children.push(L.p('Enterprise adoption of AI assistants tends to follow a predictable curve. The first wave is individual experimentation — people try the tool, get some value, and tell their colleagues. The second wave is standardization — the organization realizes that fifteen people configuring the tool fifteen different ways is leaving most of the value on the table. The third wave is integration — the tool stops being a destination and becomes a layer.'));

children.push(L.p('Most organizations are between the first and second wave today. The window to standardize before the configurations diverge is open, but narrowing. This document is intended to support that standardization decision.'));


// ===== Section 3: The three-layer model =====
children.push(L.h1('3. The three-layer model in one diagram'));

children.push(L.p('The core mechanism is simple. Three layers of persistent context stack like concentric rings. Each layer covers what the inner layer cannot. More-specific layers override more-general ones when they conflict, which is rarely.'));

children.push(L.imageWithHeight('../diagrams/png/01-three-layer-model.png', 580, 348));
children.push(L.caption('Figure 1 - The three layers of persistent context'));

children.push(L.h2('What goes in each layer'));

children.push(...L.buildTable(
  ['Layer', 'Holds', 'Loaded by'],
  [
    ['User Preferences',
     'Identity, workflow rules, formatting conventions, intellectual-honesty rules. Things that are true regardless of subject.',
     'Every chat, on every device tied to the account. Web claude.ai, mobile, Claude Desktop, Claude Code all read it.'],
    ['Projects',
     'Domain context. A customer, a product line, a methodology, a body of reference documents. Knowledge files attached at this layer are referenceable on demand.',
     'Every chat started inside that project. Not visible to Claude Code.'],
    ['Project-root config (e.g. CLAUDE.md)',
     'Facts specific to one project or working location: what it is, what versions are pinned, what landmines exist, what the tooling expects.',
     'Whatever Claude surface operates in that location — Claude Code in a repository, or the Claude app working in that project or workspace. Survives the periodic conversation compaction that long sessions experience.'],
  ],
  [1800, 4280, 3280],
));

children.push(L.h2('The first principle the model embodies'));

children.push(L.p('If a user finds themselves typing the same context into Claude across multiple chats, that context belongs in one of the three layers. The rule of thumb the implementation guide uses: if a person has said the same thing to Claude more than three times across different chats, the correction belongs in User Preferences, not in the chat.'));

children.push(...L.callout('Lesson learned',
  'Several teams adopting Claude have reported that the largest single productivity gain came not from a model upgrade but from setting up User Preferences correctly. The most common failure mode is keeping all context in the chat and re-typing it each session.',
  'lesson'));


// ===== Section 4: Governance posture =====
children.push(L.h1('4. The governance posture this enables'));

children.push(L.p('The same layers that make Claude productive also create the boundaries an organization needs around it. Three governance questions get cleaner answers when the layer model is in place.'));

children.push(L.h2('Where can which kind of content live?'));

children.push(L.p('A data-classification matrix maps the kinds of content an organization handles to the layers where each may safely live. Credentials, regulated data, and customer-identifiable information should never appear in any layer that may be shared, synced, or committed to a public repository. Domain context and reference material belong in the project layer. Personal workflow rules belong in the user-preferences layer.'));

children.push(L.imageWithHeight('../diagrams/png/04-data-classification-matrix.png', 580, 320));
children.push(L.caption('Figure 2 - Data-classification matrix'));

children.push(L.h2('What can the agent do, and what must it not do?'));

children.push(L.p('Skills — reusable, scoped packages of behavior that trigger on relevant keywords — are the mechanism for enforcing agent boundaries on specific kinds of work. A skill can specify both what to do (the helpful guidance) and what not to do (the fence). Skills are the right place to encode "before creating a production user, always walk through the RBAC design" or "never reference real customer names in generated artifacts."'));

children.push(L.p('This is a stronger pattern than asking each user to remember the rules each time. The skill loads when relevant, applies the rules consistently, and is versionable in the same way as any other piece of code.'));

children.push(...L.callout('Contested recommendation',
  'Treating skills primarily as security fences (rather than as productivity boosters) is not the dominant framing in current public guidance about Claude. The Implementation Guide adopts this framing because, in an enterprise context, the marginal value of a consistent fence around sensitive workflows is high — higher than the productivity uplift of one more reusable workflow.',
  'contested'));

children.push(L.h2('When is the answer current enough to trust?'));

children.push(L.p('Models do not know facts that postdate their training, and they sometimes know facts that have since changed. The verification posture this document recommends:'));

children.push(L.p('For any fact that is version-sensitive, price-sensitive, or policy-sensitive — software versions, pricing, plan tiers, regulatory specifics — the user (or the configuration) should require the model to verify against current documentation rather than answer from training data.'));

children.push(L.p('This is a cheap rule to apply and a low-cost lesson when it is forgotten.'));


// ===== Section 5: What this commits the organization to =====
children.push(L.h1('5. What this commits the organization to'));

children.push(L.p('Adopting the posture in this document is not free, but the costs are bounded and the work is mostly one-time. A realistic profile:'));

children.push(...L.buildTable(
  ['Effort', 'Who does it', 'How long', 'How often'],
  [
    ['Define the User Preferences template', 'Tech lead + a sample of practitioners', '1–2 hours', 'Once; revise quarterly'],
    ['Stand up the initial set of Projects', 'Tech lead per domain', '2–4 hours per project', 'Once per domain; expand as new domains emerge'],
    ['Author CLAUDE.md for each repository', 'Repo owner', '30–60 minutes per repo', 'Once; revise when architecture changes'],
    ['Publish the data-classification matrix', 'Security and engineering jointly', '4–8 hours', 'Once; revise annually'],
    ['Author the anti-pattern list and onboarding checklist', 'Tech lead', '2–4 hours', 'Once; revise as new patterns emerge'],
    ['Build initial governance skills (where warranted)', 'Tech lead per workflow', '4–8 hours per skill', 'Per high-risk workflow'],
  ],
  [3060, 2200, 1700, 2400],
));

children.push(L.h2('What this does not commit the organization to'));

children.push(L.p('The posture in this document does not require a specific licensing tier, a procurement decision beyond what the organization may already have made, or a custom deployment. It does not require building anything from scratch. The artifacts produced (templates, matrices, skills) are plain text files. They live in the same source-control system the organization already uses for code and documentation.'));

children.push(...L.callout('Opinion',
  'The largest risk in adopting Claude broadly is not technical and not financial. It is letting the configurations diverge across teams until standardization becomes a migration project rather than an editorial decision. Acting before the divergence sets in is materially cheaper than acting after.',
  'opinion'));


// ===== Section 6: Where to go next =====
children.push(L.h1('6. Where to go next'));

children.push(L.p('This document is the leadership-level summary. Two companion documents complete the set:'));

children.push(L.h2('Technical Lead Summary'));
children.push(L.p('A condensed version of the architecture and decisions, written for the person responsible for rolling the standard out to a team. Covers the layer model in more depth, the data-classification matrix, the model-selection decision tree, the skills-as-fences pattern, and the trade-offs that need to be settled at the lead level rather than the individual level. Reading time: roughly 30 minutes. See §1 of that document for the structural overview.'));

children.push(L.h2('Implementation Guide'));
children.push(L.p('A practical handbook for the person actually doing the configuration. Includes step-by-step instructions for setting up each layer, the full set of templates ready to be copied and pasted, the onboarding checklist for new team members, the MCP and connector risk-posture section, the cost and usage governance section, and a catalog of failure modes and what to do when each is hit. Reading time as a reference: not linear; expect 60–90 minutes for the first read.'));

children.push(L.h2('Reading order'));

children.push(L.numbered('Skim this document to confirm posture and sign off on direction.'));
children.push(L.numbered('Hand the Technical Lead Summary to whoever will own the rollout.'));
children.push(L.numbered('The owner uses the Implementation Guide as their working reference.'));
children.push(L.bullet('Templates from the Implementation Guide get adapted to the organization and committed to source control.'));

children.push(L.p('All three documents and the supporting templates are versioned together. The "As of" date on the cover of each document indicates the verification cut-off — the date beyond which any specific claim about pricing, plan tiers, or model availability should be re-verified before being relied upon.'));

children.push(...L.callout('Note',
  'This document is a position paper. It expresses a recommendation grounded in evidence from current public documentation and from observed patterns of use. Where the document expresses a contested view, it is labelled as such. Where it states a fact subject to change, the "As of" date applies. Disagreement on specific recommendations is healthy; the structure is the part worth standardizing on.',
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
  fs.writeFileSync('./Claude_Best_Practices_Leadership_Summary.docx', buf);
  console.log('wrote Leadership Summary');
});
