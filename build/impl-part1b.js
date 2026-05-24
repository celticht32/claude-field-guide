// Part 1b: Sections 2-4 (Layers, Setup, Model selection)
module.exports = function(children, L) {
// ===== Section 2: The three layers, operationally =====
children.push(L.h1('2. The three layers, operationally'));

children.push(L.p('The mechanism is three stacked layers of persistent context. Each layer covers what the inner layer cannot. More-specific layers override more-general ones when they conflict, which is rare. Treat the three as concentric circles.'));

children.push(L.imageWithHeight('../diagrams/png/01-three-layer-model.png', 580, 348));
children.push(L.caption('Figure 1. The three layers. The labels on the left describe edit cadence; the labels on the right describe load timing.'));

children.push(L.h2('The layer table'));

children.push(L.buildTable(
  ['Layer', 'Where it lives', 'Scope', 'Loads when', 'Edit cadence'],
  [
    ['1. User Preferences', 'claude.ai → Settings → Profile', 'Every chat, every device', 'Every message', 'Rarely — set once, tweak quarterly'],
    ['2. Projects (instructions + knowledge)', 'claude.ai → Projects', 'Only chats inside that project', 'Every message in that project', 'When the project\'s focus shifts'],
    ['3. CLAUDE.md', 'Root of a git repository', 'Only Claude Code sessions in that repo', 'Every Claude Code session', 'When the codebase changes'],
  ],
  [2200, 2600, 1800, 1380, 1380],
));

children.push(L.h2('What loads where, across surfaces'));

children.push(L.p('This is the asymmetry that trips up most teams the first time. Read Figure 2 carefully; the rest of this guide assumes you have internalized it.'));

children.push(L.imageWithHeight('../diagrams/png/03-surface-load-map.png', 580, 320));
children.push(L.caption('Figure 2. What loads where. claude.ai and Claude Desktop share account-level context (User Preferences, Projects). Claude Code lives in the filesystem and reads CLAUDE.md.'));

children.push(L.callout('Lesson learned',
  'The most common confusion: "I edited my project instructions but Claude Code is not picking them up." Claude Code does not read Projects. Project context for Claude Code goes in CLAUDE.md (Layer 3), not in a project. This pattern has cost several first-time users a few hours of frustrated debugging.',
  'lesson'));

children.push(L.h2('The decision tree: where does this piece of context belong?'));

children.push(L.imageWithHeight('../diagrams/png/02-context-decision-tree.png', 580, 360));
children.push(L.caption('Figure 3. The decision tree. The first question is always "will I retype this?" — if no, do not bother setting it up.'));

children.push(L.h2('Which layer wins when they conflict'));

children.push(L.p('In practice, conflicts are rare — the layers usually reinforce each other. When they do conflict, the rule is more-specific beats more-general:'));

children.push(L.buildTable(
  ['When this conflict happens', 'What wins', 'Why'],
  [
    ['User Preferences vs project instructions', 'Project instructions', 'The project is the more specific context. User prefs set a baseline; projects override for that domain.'],
    ['Project instructions vs CLAUDE.md (in Claude Code)', 'CLAUDE.md', 'CLAUDE.md is the most specific — it is about this exact repo. Project instructions do not apply in Claude Code anyway.'],
    ['User Preferences vs CLAUDE.md', 'CLAUDE.md', 'Same reason — repo-specific beats universal.'],
    ['Anything you typed in the chat vs any of the above', 'What you typed', 'Direct instructions in the active turn always win. If you say "give me a detailed answer this time," Claude follows that, even if a layer above said "default to concise."'],
  ],
  [3060, 2200, 4100],
));

children.push(L.pageBreak());

// ===== Section 3: Step by step setup =====
children.push(L.h1('3. Setting up each layer, step by step'));

children.push(L.h2('3.1. Layer 1: User Preferences'));

children.push(L.p('A free-form text box in claude.ai Settings. Whatever you put there is prepended invisibly to every conversation, on every device signed into your account. It applies to web claude.ai, the mobile app, Claude Desktop, and Claude Code — they all read the same setting.'));

children.push(L.h3('Steps'));
children.push(L.numbered('Open claude.ai in a browser. (The Settings flow is the same on mobile, but the field is easier to edit on desktop.)'));
children.push(L.numbered('Click your initials in the bottom-left corner of the sidebar, then choose Settings.'));
children.push(L.numbered('Go to the Profile tab.'));
children.push(L.numbered([L.plain('Find the field titled '), L.italic('What personal preferences should Claude consider in responses?')]));
children.push(L.numbered([L.plain('Paste the contents of '), L.inlineCode('templates/01-user-preferences.md'), L.plain(' into that field.')]));
children.push(L.numbered('Click Save.'));

children.push(L.h3('What belongs here'));
children.push(L.p('Things that are true regardless of subject:'));
children.push(L.bullet('Identity — who you are, GitHub username, license terms for code you produce.'));
children.push(L.bullet('Intellectual-honesty rules — "ask before guessing," "flag opinions as opinions," "verify version-sensitive facts."'));
children.push(L.bullet('Workflow preferences — tone, length, when to stop.'));
children.push(L.bullet('Capabilities reminder — "you can produce Word docs and tar.gz packages, do not claim otherwise."'));
children.push(L.bullet('Formatting conventions — any house style for documents, code, lists.'));
children.push(L.bullet('Model defaults — "default to Sonnet 4.6, do not lobby for Opus."'));

children.push(L.h3('What does not belong here'));
children.push(L.bullet('Domain-specific facts (Couchbase versions, customer engagement methodology, repo conventions). Those go in Projects.'));
children.push(L.bullet('Anything customer-identifiable, regulated, or secret. See §5.'));

children.push(L.h3('Length guidance'));
children.push(L.p('Around 400–550 words. Long enough to cover the universal stuff and the round-trip-saving rules, short enough not to bloat every unrelated chat. If you find yourself adding domain-specific facts, stop — those go in a Project.'));

children.push(L.callout('Lesson learned',
  'A prior version of Claude told a user "I can\'t directly create or export Word documents," wrong, and made the user copy-paste content out of a chat manually. This is the kind of capability denial that wastes a full round-trip and erodes trust. The "Your capabilities — do not underestimate them" section in the User Preferences template exists specifically to make this not happen.',
  'lesson'));

children.push(L.h3('When to update'));
children.push(L.p('Quarterly is plenty. Update when a workflow preference genuinely changes, when a rule is not landing (sharpen the wording), or when identity changes (year rolls over, GitHub username changes).'));

// Layer 2
children.push(L.h2('3.2. Layer 2: Projects (claude.ai)'));

children.push(L.p('A Project is a workspace in claude.ai that bundles three things: project instructions (a system prompt that loads on every chat in the project), project knowledge (files Claude can reference), and chat history (every conversation in that project). The instructions and knowledge are loaded into context for every new chat in the project.'));

children.push(L.h3('When a project pays off'));
children.push(L.p('Use a project when all three are true: you will have more than a handful of chats on the topic over time; there is stable context that applies to all of them; you are tired of re-typing it. If you will only have one chat on a topic, skip the project.'));

children.push(L.h3('Suggested projects to create'));
children.push(L.p('The pattern that has worked: one project per durable domain. For most technical teams, three projects cover the vast majority of work:'));

children.push(L.bullet([L.bold('Couchbase engineering '), L.plain('(or your equivalent core technical domain) — for code, architecture, migrations, debugging, repo work. This is where most chats start.')]));
children.push(L.bullet([L.bold('Customer engagement & methodology '), L.plain('(or your equivalent customer-facing work) — for status templates, white papers, methodology, two-tier framings.')]));
children.push(L.bullet([L.bold('Personal / side-project '), L.plain('— anything that does not fit the first two, kept separate so its context does not leak into work chats.')]));

children.push(L.h3('Setting up a project'));
children.push(L.numbered('claude.ai → left sidebar → Projects.'));
children.push(L.numbered('Click + New project.'));
children.push(L.numbered('Name it.'));
children.push(L.numbered('Click Edit project knowledge.'));
children.push(L.numbered('Paste the appropriate template (02, 03, 04 from this guide\'s template set) into the instructions field.'));
children.push(L.numbered('Drag files into the upload area to attach project knowledge (architecture docs, README files, methodology docs).'));
children.push(L.numbered('Save.'));

children.push(L.h3('What to upload as knowledge per project'));
children.push(L.p('Knowledge files are referenced on demand, not always-loaded. Use them for reference material that does not need to be in context every chat, but should be available when the topic comes up.'));

children.push(L.buildTable(
  ['Project', 'Knowledge to upload'],
  [
    ['Couchbase engineering', 'README from each main repo. Any architecture documents you have produced. Generic versions of white papers (without customer names). Formatting conventions document if you keep one.'],
    ['Customer engagement & methodology', 'The customer engagement status template (xlsx). The implementation methodology doc. Generic versions of white papers. Reference architecture documents.'],
    ['Personal / side-project', 'Any rule documents, character sheets, world-building notes, or other project-specific reference material.'],
  ],
  [3060, 6300],
));

children.push(L.h3('Lazy-loading: keep instructions small, reference files on demand'));
children.push(L.p('Project instructions load on every chat in the project — longer instructions mean more context burned per turn before you even type. Knowledge files, by contrast, are referenceable but not always-loaded.'));

children.push(L.p('This gives you a useful trick: instead of pasting a long architecture document into the instructions, leave it as a knowledge file and add a one-line reference in the instructions:'));

children.push(...L.code(`## Reference files in this project's knowledge

- migration-accelerator-README.md — overview of the migration accelerator repo,
  read when I ask about that codebase.
- cb-blob-store-architecture.docx — full architecture for cb-blob-store,
  read when I ask about blob storage internals. Don't read otherwise.
- analytics-mcp-tool-reference.pdf — list of MCP tools and their contracts.
  Read when I'm debugging an MCP tool issue or designing a new one.`));

children.push(L.p('This pattern keeps the always-loaded context lean while preserving Claude\'s ability to pull in the heavy reference material on demand. Use this when a project\'s instructions are starting to bloat past ~600 words.'));

children.push(L.h3('When to update project instructions'));
children.push(L.p('When the domain genuinely shifts:'));
children.push(L.bullet('A major version of a core technology ships — update the version-deltas section.'));
children.push(L.bullet('You start a new repo — add it to the repos list.'));
children.push(L.bullet('A methodology gets revised — update the methodology summary.'));

// Layer 3
children.push(L.h2('3.3. Layer 3: CLAUDE.md (Claude Code)'));

children.push(L.p([
  L.plain('A plain Markdown file you place at the root of a git repository, named '),
  L.inlineCode('CLAUDE.md'),
  L.plain('. Claude Code reads it automatically when you start a session in that directory. Think of it as a system prompt that lives with the code.'),
]));

children.push(L.h3('Why this matters more in long sessions'));
children.push(L.p('You run long Claude Code sessions that hit compaction. When compaction triggers, the conversation gets summarized to free up context — and details get lost. Things you told the assistant earlier in a long session (LICENSE owner, test framework requirements, SDK pin) can quietly disappear after compaction.'));
children.push(L.p([
  L.inlineCode('CLAUDE.md'),
  L.plain(' is '),
  L.bold('reloaded fresh on every turn'),
  L.plain('. It does not get summarized away. Anything in there is permanent for the duration of any session in that repo.'),
]));

children.push(L.h3('What belongs in CLAUDE.md'));
children.push(L.p('Repo-specific facts. The stuff that makes this codebase different from any other:'));
children.push(L.bullet('What this repo is, what it does.'));
children.push(L.bullet('Which versions of dependencies are pinned, and why.'));
children.push(L.bullet('What the test framework expects (e.g., Mockito 5 strict mode).'));
children.push(L.bullet('House rules for this codebase (licensing, what not to touch, what requires extra care).'));
children.push(L.bullet('Known landmines — bugs that have bitten before, with a note on what to look for.'));
children.push(L.bullet('Build and test commands, if non-obvious.'));

children.push(L.h3('What does NOT belong in CLAUDE.md'));
children.push(L.bullet('General domain knowledge — that goes in the Project.'));
children.push(L.bullet('Universal workflow rules — those go in User Preferences.'));
children.push(L.bullet([L.bold('Anything secret '), L.plain('— CLAUDE.md is committed to the repo and pushed to GitHub. No API keys, credentials, or internal customer data.')]));

children.push(L.h3('How CLAUDE.md stacks with the other layers'));
children.push(L.p([
  L.plain('When you use Claude Code on your laptop, you get '),
  L.bold('User Preferences + CLAUDE.md'),
  L.plain('. Claude Code does not read claude.ai project instructions — those are a claude.ai feature, separate from Claude Code. If you want domain context in Claude Code too, put a short version of it at the top of CLAUDE.md, before the repo-specific section. The starter templates in this guide do this already.'),
]));

children.push(L.h3('When to update CLAUDE.md'));
children.push(L.p('Treat it like any other doc in the repo. Update when:'));
children.push(L.bullet('You add a major component or module.'));
children.push(L.bullet('A dependency version changes.'));
children.push(L.bullet('You hit a recurring bug and want to encode the lesson so it does not bite you twice.'));
children.push(L.bullet('A house rule changes (e.g., bumping to Java 21).'));

children.push(L.callout('Lesson learned',
  'In a real Claude Code session, a long debugging chain hit compaction and lost the "LICENSE holder is X, year 2026" rule along with the "Mockito 5 strict mode" rule. The rest of the chat continued under wrong assumptions until the user noticed. After this incident, the CLAUDE.md for that repo encoded both rules permanently. Since then, the same context survives every compaction.',
  'lesson'));

children.push(L.h2('3.4. Claude Desktop'));

children.push(L.p('Claude Desktop (the macOS/Windows native app) is essentially claude.ai in a window. It reads:'));
children.push(L.bullet([L.bold('User Preferences '), L.plain('(Layer 1)')]));
children.push(L.bullet([L.bold('Projects and project instructions '), L.plain('(Layer 2)')]));
children.push(L.bullet([L.bold('It does NOT read CLAUDE.md '), L.plain('(that is Claude Code only)')]));

children.push(L.p('If you connect MCP servers to Claude Desktop, the MCP tools become available inside Desktop chats — but the configuration of which MCP servers to load lives in Claude Desktop\'s config file, not in projects.'));

children.push(L.p('On macOS:'));
children.push(...L.code('~/Library/Application Support/Claude/claude_desktop_config.json'));
children.push(L.p('On Windows:'));
children.push(...L.code('%APPDATA%\\Claude\\claude_desktop_config.json'));

children.push(L.p('This is a separate concern from the three layers above. MCP server config is plumbing, not context.'));

children.push(L.h2('3.5. Starting a new chat: the new workflow'));

children.push(L.imageWithHeight('../diagrams/png/06-new-vs-old-workflow.png', 580, 270));
children.push(L.caption('Figure 4. Old workflow vs. new workflow. The preamble that used to take a paragraph to type is now loaded automatically.'));

children.push(L.h3('How to start a chat that picks up the right context'));
children.push(L.numbered('Open the appropriate Project from the sidebar (or open Claude Code in the right repo).'));
children.push(L.numbered([L.plain('Click '), L.italic('+ New chat'), L.plain(' from inside the project (not the main "New chat" button — that creates a chat with no project context).')]));
children.push(L.numbered('Type the actual question.'));
children.push(L.numbered('Get to work.'));

children.push(L.p('The context that used to take a paragraph to type — and used 1,500+ tokens of input every time — is already loaded.'));

children.push(L.pageBreak());

// ===== Section 4: Model selection =====
children.push(L.h1('4. Choosing a model'));

children.push(L.p('Anthropic offers three current-generation models as of May 2026: Claude Opus 4.7, Claude Sonnet 4.6, and Claude Haiku 4.5. They differ in capability, speed, context window, and cost. Picking the right one for a given chat is a small lever with a real payoff.'));

children.push(L.h2('The lineup at a glance'));

children.push(L.buildTable(
  ['Model', 'Context window', 'Price (in/out per Mtok)', 'Best for'],
  [
    ['Claude Opus 4.7', '1M tokens', '$5 / $25', 'Hardest reasoning, agentic coding, long-horizon autonomous tasks'],
    ['Claude Sonnet 4.6', '1M tokens', '$3 / $15', 'The default for most work. ~98% of Opus coding quality at ~60% the cost'],
    ['Claude Haiku 4.5', '200K tokens', '$1 / $5', 'High volume, low latency, simple tasks. 5x cheaper than Opus'],
  ],
  [2200, 1800, 2200, 3160],
));

children.push(L.p([
  L.italic('Pricing and capability data verified against current Anthropic-related publications, May 2026.'),
]));

children.push(L.h2('The decision tree'));

children.push(L.imageWithHeight('../diagrams/png/07-model-selection-tree.png', 580, 348));
children.push(L.caption('Figure 5. The model-selection decision tree. Start at the top with Sonnet and only deviate when one of the signals at the right is present.'));

children.push(L.h2('Concrete scenarios, mapped to model'));

children.push(L.p('Generic guidance ("Sonnet for most things") is not specific enough to be useful in practice. Here is a more concrete mapping based on the kinds of work technical teams actually do:'));

children.push(L.buildTable(
  ['Scenario', 'Model', 'Why'],
  [
    ['Drafting a status update or short doc', 'Sonnet 4.6', 'Fast and capable; cost irrelevant on subscription'],
    ['Implementing a feature in a known codebase', 'Sonnet 4.6', 'Routine coding is in Sonnet\'s sweet spot'],
    ['Multi-file refactor across an unfamiliar codebase', 'Opus 4.7', 'High reasoning load; Opus holds more state coherently'],
    ['Debugging a non-obvious bug', 'Opus 4.7', 'Quality difference most visible on subtle problems'],
    ['Long Claude Code agentic session', 'Opus 4.7', 'Sustained reasoning over many steps'],
    ['Architecture review or design', 'Opus 4.7', 'Hard reasoning, multi-constraint trade-offs'],
    ['Generating thousands of short summaries', 'Haiku 4.5', 'Cost and latency dominate'],
    ['Classifying or routing inbound items', 'Haiku 4.5', 'Short, well-defined task'],
    ['"What does this acronym mean"', 'Haiku 4.5 or Sonnet', 'Either works; Haiku is faster'],
    ['Tutorial-style explanation', 'Sonnet 4.6', 'Quality matters, not at Opus levels'],
    ['Reviewing a long PDF', 'Sonnet 4.6', 'Long-context handling now equivalent on Opus and Sonnet'],
    ['Writing tests for known code', 'Sonnet 4.6', 'Routine'],
    ['Summarizing your past chat history', 'Sonnet 4.6', 'Retrieval-shaped work'],
    ['Writing customer-facing copy', 'Sonnet 4.6', 'Instruction-following matters; not Opus-hard'],
    ['Generating a large structured document', 'Sonnet 4.6', 'Sonnet handles it well; the constraint is output length per turn — see §12'],
  ],
  [3600, 1700, 4060],
));

children.push(L.callout('Contested recommendation',
  'A meaningful number of public sources recommend defaulting to Opus on the grounds that the cost difference is small and the quality difference is real. This guide disagrees. On a subscription plan, the message-quota cost of Opus is real (Opus burns the quota faster), and on the API the 1.67x cost gap accumulates fast at scale. Sonnet is the right default for most professional work; reach for Opus when the task visibly needs it.',
  'contested'));

children.push(L.h2('A decision rule that holds up'));

children.push(L.p('If you want one simple rule: start chats on Sonnet 4.6. Switch to Opus 4.7 when you hit a task that Sonnet visibly struggles with (it gives a wrong answer, misses a corner case, or asks you to clarify something it should have figured out). Switch to Haiku 4.5 when you find yourself doing the same kind of short, simple task over and over and the cost adds up.'));

children.push(L.p('Do not default to Opus on every chat just because it is the most capable. The cost difference is real (1.67x Sonnet), and on routine work you will not see a quality difference that justifies it.'));

children.push(L.callout('Lesson learned',
  'When you switch models mid-session, the new model picks up the existing conversation but does not necessarily reproduce the prior model\'s reasoning style. If a Sonnet session has been working well, switching to Opus partway through usually changes the texture of responses noticeably. This is not a bug — it is the model swap doing what you asked. The lesson: switch at chat boundaries when possible. If you must switch mid-session, expect a slight discontinuity.',
  'lesson'));

children.push(L.h2('Pricing context'));

children.push(L.p('Pricing is per million tokens via the Anthropic API. Inside claude.ai and Claude Desktop the per-token cost is bundled into your subscription, but message limits scale with the model — Opus uses your message quota faster than Sonnet, which uses it faster than Haiku. Even on a flat-rate plan, the same logic applies: pick the model that fits the task.'));

children.push(L.p('If you use Claude Code, the model selection happens via the model argument or in the in-session model switcher. Long agentic sessions on Opus burn quota fast, so for an exploratory session it can be worth starting in Sonnet, then switching to Opus once you have nailed down the plan and need the heavyweight on the implementation.'));

children.push(L.h2('Older models'));

children.push(L.p('Older Opus, Sonnet, and Haiku versions remain in the API but are no longer the right default — newer 4.x models are better and, in most cases, cheaper. If you have hardcoded an older model name in a script (a CLAUDE.md, a config file, a CI workflow), it is worth a periodic check to see whether you should upgrade.'));

children.push(L.pageBreak());

}; // end module
