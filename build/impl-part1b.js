// Part 1b: Sections 2-4 (Layers, Setup, Model selection)
module.exports = function(children, L) {
// ===== Section 2: The three layers, operationally =====
children.push(L.h1('2. The three layers, operationally'));

children.push(L.p('The mechanism is three stacked layers of persistent context. Each layer covers what the inner layer cannot. More-specific layers override more-general ones when they conflict, which is rare. Treat the three as concentric circles.'));

children.push(L.imageWithHeight('../diagrams/png/01-three-layer-model.png', 580, 348));
children.push(L.caption('Figure 1 - The three layers'));

children.push(L.h2('The layer table'));

children.push(...L.buildTable(
  ['Layer', 'Where it lives', 'Scope', 'Loads when', 'Edit cadence'],
  [
    ['1. User Preferences', 'claude.ai → Settings → Profile', 'Every chat, every device', 'Every message', 'Rarely — set once, tweak quarterly'],
    ['2. Projects (instructions + knowledge)', 'claude.ai → Projects', 'Only chats inside that project', 'Every message in that project', 'When the project\'s focus shifts'],
    ['3. Project-root config (e.g. CLAUDE.md)', 'Root of a project or working location', 'Only sessions of the Claude surface operating in that location', 'Every session that opens in that location', 'When the project changes'],
  ],
  [2200, 2600, 1800, 1380, 1380],
));

children.push(L.h2('What loads where, across surfaces'));

children.push(L.p('This is the asymmetry that trips up most teams the first time. Read Figure 2 carefully; the rest of this guide assumes you have internalized it.'));

children.push(L.imageWithHeight('../diagrams/png/03-surface-load-map.png', 580, 320));
children.push(L.caption('Figure 2 - What loads where, across surfaces'));

children.push(...L.callout('Lesson learned',
  'A common confusion: "I edited my project instructions but another surface is not picking them up." The principle is simple — a surface applies a layer only if it can reach where that layer lives. A claude.ai Project lives in the claude.ai workspace, so a surface not working inside that Project does not see it unless something bridges them. Connectors change this: with the Google Drive connector, for instance, a claude.ai session can read a project-root config file (Layer 3) placed at a Drive root, the same way Claude Code reads a CLAUDE.md at a repo root. The fix for the confusion is to put durable context where the surfaces you actually use can reach it.',
  'lesson'));

children.push(L.h2('The decision tree: where does this piece of context belong?'));

children.push(L.imageWithHeight('../diagrams/png/02-context-decision-tree.png', 580, 360));
children.push(L.caption('Figure 3 - Decision tree'));

children.push(L.h2('Which layer wins when they conflict'));

children.push(L.p('In practice, conflicts are rare — the layers usually reinforce each other. When they do conflict, the rule is more-specific beats more-general:'));

children.push(...L.buildTable(
  ['When this conflict happens', 'What wins', 'Why'],
  [
    ['User Preferences vs project instructions', 'Project instructions', 'The project is the more specific context. User prefs set a baseline; projects override for that domain.'],
    ['Project instructions vs project-root config', 'Project-root config', 'It is the most specific — it is about this exact project or location. Whether Project instructions also apply depends on whether the surface you are using can reach that Project.'],
    ['User Preferences vs CLAUDE.md', 'CLAUDE.md', 'Same reason — repo-specific beats universal.'],
    ['Anything you typed in the chat vs any of the above', 'What you typed', 'Direct instructions in the active turn always win. If you say "give me a detailed answer this time," Claude follows that, even if a layer above said "default to concise."'],
  ],
  [3060, 2200, 4100],
));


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
children.push(L.bullet('Click Save.'));

children.push(L.h3('What belongs here'));
children.push(L.p('Things that are true regardless of subject:'));
children.push(L.bullet('Identity — who you are, GitHub username, license terms for code you produce.'));
children.push(L.bullet('Intellectual-honesty rules — "ask before guessing," "flag opinions as opinions," "verify version-sensitive facts."'));
children.push(L.bullet('Workflow preferences — tone, length, when to stop.'));
children.push(L.bullet('Capabilities reminder — "you can produce Word docs and tar.gz packages, do not claim otherwise."'));
children.push(L.bullet('Formatting conventions — any house style for documents, code, lists.'));
children.push(L.bullet('Tier defaults — "default to the balanced tier; reach up a tier only when the work needs it."'));

children.push(L.h3('What does not belong here'));
children.push(L.bullet('Domain-specific facts (technology versions, customer engagement methodology, repo conventions). Those go in Projects.'));
children.push(L.bullet('Anything customer-identifiable, regulated, or secret. See §5.'));

children.push(L.h3('Length guidance'));
children.push(L.p('Around 400–550 words. Long enough to cover the universal stuff and the round-trip-saving rules, short enough not to bloat every unrelated chat. If you find yourself adding domain-specific facts, stop — those go in a Project.'));

children.push(...L.callout('Lesson learned',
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

children.push(L.bullet([L.bold('Software engineering '), L.plain('(or your equivalent core technical domain) — for code, architecture, migrations, debugging, repo work. This is where most chats start.')]));
children.push(L.bullet([L.bold('Customer engagement & methodology '), L.plain('(or your equivalent customer-facing work) — for status templates, white papers, methodology, two-tier framings.')]));
children.push(L.bullet([L.bold('Personal / side-project '), L.plain('— anything that does not fit the first two, kept separate so its context does not leak into work chats.')]));

children.push(L.h3('Setting up a project'));
children.push(L.numbered('claude.ai → left sidebar → Projects.'));
children.push(L.numbered('Click + New project.'));
children.push(L.numbered('Name it.'));
children.push(L.numbered('Click Edit project knowledge.'));
children.push(L.numbered('Paste the appropriate template (02, 03, 04 from this guide\'s template set) into the instructions field.'));
children.push(L.numbered('Drag files into the upload area to attach project knowledge (architecture docs, README files, methodology docs).'));
children.push(L.bullet('Save.'));

children.push(L.h3('What to upload as knowledge per project'));
children.push(L.p('Knowledge files are referenced on demand, not always-loaded. Use them for reference material that does not need to be in context every chat, but should be available when the topic comes up.'));

children.push(...L.buildTable(
  ['Project', 'Knowledge to upload'],
  [
    ['Software engineering', 'README from each main repo. Any architecture documents you have produced. Generic versions of white papers (without customer names). Formatting conventions document if you keep one.'],
    ['Customer engagement & methodology', 'The customer engagement status template (xlsx). The implementation methodology doc. Generic versions of white papers. Reference architecture documents.'],
    ['Personal / side-project', 'Any rule documents, character sheets, world-building notes, or other project-specific reference material.'],
  ],
  [3060, 6300],
));

children.push(L.h3('Lazy-loading: keep instructions small, reference files on demand'));
children.push(L.p('Project instructions load on every chat in the project — longer instructions mean more context burned per turn before you even type. Knowledge files, by contrast, are referenceable but not always-loaded.'));

children.push(L.p('This gives you a useful trick: instead of pasting a long architecture document into the instructions, leave it as a knowledge file and add a one-line reference in the instructions:'));

children.push(...L.code(`## Reference files in this project's knowledge

- library-README.md — overview of the main library repo,
  read when I ask about that codebase.
- service-architecture.docx — full architecture for the example service,
  read when I ask about its internals. Don't read otherwise.
- mcp-tool-reference.pdf — list of MCP tools and their contracts.`));;

children.push(L.p('This pattern keeps the always-loaded context lean while preserving Claude\'s ability to pull in the heavy reference material on demand. Use this when a project\'s instructions are starting to bloat past ~600 words.'));

children.push(L.h3('When to update project instructions'));
children.push(L.p('When the domain genuinely shifts:'));
children.push(L.bullet('A major version of a core technology ships — update the version-deltas section.'));
children.push(L.bullet('You start a new repo — add it to the repos list.'));
children.push(L.bullet('A methodology gets revised — update the methodology summary.'));

// Layer 3
children.push(L.h2('3.3. Layer 3: CLAUDE.md (Claude Code)'));

children.push(L.p([
  L.plain('A plain Markdown file you place at the root of a project or working location, named '),
  L.inlineCode('CLAUDE.md'),
  L.plain('. Whatever Claude surface operates in that location reads it automatically when a session starts there — Claude Code in a code repository is the most common case, but the same file works at the root of any project or workspace a Claude surface opens. Think of it as a system prompt that lives with the project.'),
]));

children.push(L.h3('Why this matters more in long sessions'));
children.push(L.p('You run long Claude Code sessions that hit compaction. When compaction triggers, the conversation gets summarized to free up context — and details get lost. Things you told the assistant earlier in a long session (LICENSE owner, test framework requirements, SDK pin) can quietly disappear after compaction.'));
children.push(L.p([
  L.inlineCode('CLAUDE.md'),
  L.plain(' is '),
  L.bold('reloaded fresh on every turn'),
  L.plain('. It does not get summarized away. Anything in there is permanent for the duration of any session opened in that location.'),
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
  L.plain('. A surface reads a layer only if it can reach where the layer lives: a Claude Code session with no connector to your claude.ai Projects will not see those Project instructions, though a connector (such as Google Drive) can bridge that gap. If you want domain context available regardless, put a short version at the top of your project-root config, before the location-specific section. The starter templates in this guide do this already.'),
]));

children.push(L.h3('When to update CLAUDE.md'));
children.push(L.p('Treat it like any other doc in the repo. Update when:'));
children.push(L.bullet('You add a major component or module.'));
children.push(L.bullet('A dependency version changes.'));
children.push(L.bullet('You hit a recurring bug and want to encode the lesson so it does not bite you twice.'));
children.push(L.bullet('A house rule changes (e.g., bumping to Java 21).'));

children.push(...L.callout('Lesson learned',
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
children.push(L.caption('Figure 4 - Old workflow vs. new workflow'));

children.push(L.h3('How to start a chat that picks up the right context'));
children.push(L.numbered('Open the appropriate Project from the sidebar (or open Claude Code in the right repo).'));
children.push(L.numbered([L.plain('Click '), L.italic('+ New chat'), L.plain(' from inside the project (not the main "New chat" button — that creates a chat with no project context).')]));
children.push(L.numbered('Type the actual question.'));
children.push(L.bullet('Get to work.'));

children.push(L.p('The context that used to take a paragraph to type — and used 1,500+ tokens of input every time — is already loaded.'));


// ===== Section 4: Model selection =====
children.push(L.h1('4. Choosing a model'));

children.push(L.p('The lineup spans several tiers, described here by role so the guidance holds across releases (current names and prices are in the dated field-notes companion):'));
children.push(L.bullet('Frontier tier — the most capable, for the hardest reasoning and highest-stakes work'));
children.push(L.bullet('Flagship heavyweight — hard reasoning, agentic coding, long-horizon autonomous tasks'));
children.push(L.bullet('Balanced default — the tier most professional work should run on'));
children.push(L.bullet('High-volume lightweight — high volume, low latency, simple tasks'));
children.push(L.p('They differ in capability, speed, context window, and cost. Picking the right one for a given chat is a small lever with a real payoff.'));

children.push(L.h2('The lineup at a glance'));

children.push(...L.buildTable(
  ['Tier', 'Relative cost', 'Best for'],
  [
    ['Frontier', 'Highest', 'The hardest reasoning and highest-stakes work, where a capability edge is worth a premium'],
    ['Flagship heavyweight', 'High', 'Hardest reasoning, agentic coding, long-horizon autonomous tasks'],
    ['Balanced default', 'Medium', 'The default for most work; close to heavyweight quality on routine coding at a lower cost'],
    ['High-volume lightweight', 'Lowest', 'High volume, low latency, simple tasks'],
  ],
  [2600, 1800, 4960],
));

children.push(L.p([
  L.italic('Model names, context windows, and prices are deliberately kept out of this table; the current values, verified against Anthropic documentation, live in the dated field-notes companion.'),
]));

children.push(L.h2('The decision tree'));

children.push(L.imageWithHeight('../diagrams/png/07-model-selection-tree.png', 580, 348));
children.push(L.caption('Figure 5 - Model-selection decision tree'));

children.push(L.h2('Concrete scenarios, mapped to model'));

children.push(L.p('Generic guidance ("the default tier for most things") is not specific enough to be useful in practice. Here is a more concrete mapping based on the kinds of work technical teams actually do:'));

children.push(...L.buildTable(
  ['Scenario', 'Tier', 'Why'],
  [
    ['Drafting a status update or short doc', 'Balanced default', 'Fast and capable; cost irrelevant on subscription'],
    ['Implementing a feature in a known codebase', 'Balanced default', "Routine coding is in the default tier's sweet spot"],
    ['Multi-file refactor across an unfamiliar codebase', 'Flagship heavyweight', 'High reasoning load; the heavyweight holds more state coherently'],
    ['Debugging a non-obvious bug', 'Flagship heavyweight', 'Quality difference most visible on subtle problems'],
    ['Long agentic coding session', 'Flagship heavyweight', 'Sustained reasoning over many steps'],
    ['Architecture review or design', 'Flagship heavyweight or frontier', 'Hard reasoning, multi-constraint trade-offs'],
    ['Generating thousands of short summaries', 'High-volume lightweight', 'Cost and latency dominate'],
    ['Classifying or routing inbound items', 'High-volume lightweight', 'Short, well-defined task'],
    ['"What does this acronym mean"', 'Lightweight or default', 'Either works; the lightweight is faster'],
    ['Tutorial-style explanation', 'Balanced default', 'Quality matters, not at heavyweight levels'],
    ['Reviewing a long PDF', 'Balanced default', 'Long-context handling equivalent across the upper tiers'],
    ['Writing tests for known code', 'Balanced default', 'Routine'],
    ['Summarizing your past chat history', 'Balanced default', 'Retrieval-shaped work'],
    ['Writing customer-facing copy', 'Balanced default', 'Instruction-following matters; not heavyweight-hard'],
    ['Generating a large structured document', 'Balanced default', 'The default tier handles it well; the constraint is output length per turn — see §12'],
  ],
  [3800, 1980, 3580],
));

children.push(...L.callout('Contested recommendation',
  'There is a real decision here, and it is yours to make because you know your own work. The axis is cost against capability: moving up a tier buys more capability at a higher cost, in subscription quota burn and in per-token spend, and the capability gain is largest on hard reasoning and long agentic sessions, smallest on routine work. Anthropic\'s own guidance is to start with the heavyweight tier. This guide\'s suggestion, for standardizing across many people, leans the other way: make the balanced-default tier the standing default for cost-at-scale reasons, and reach up a tier when a task visibly needs it. Both are defensible. Decide on how reasoning-heavy your typical work is, whether you are on a fixed subscription or metered API, and how many people inherit the default.',
  'contested'));

children.push(L.h2('A decision rule that holds up'));

children.push(L.p('If you want one simple rule: start chats on the balanced-default tier. Reach up a tier when you hit a task it visibly struggles with (it gives a wrong answer, misses a corner case, or asks you to clarify something it should have figured out). Drop to the high-volume lightweight tier when you find yourself doing the same kind of short, simple task over and over and the cost adds up. If your own work skews heavily toward hard reasoning, defaulting a tier higher is a legitimate personal calibration — you know your work; the field-notes companion records the author\'s own such choice as an example.'));

children.push(L.p('Do not default to the heavyweight tier on every chat just because it is the most capable. The cost difference is real, and on routine work you will not see a quality difference that justifies it.'));

children.push(...L.callout('Lesson learned',
  'When you switch tiers mid-session, the new model picks up the existing conversation but does not necessarily reproduce the prior model\'s reasoning style. If a session on one tier has been working well, switching to a higher tier partway through usually changes the texture of responses noticeably. This is not a bug; it is the model swap doing what you asked. The lesson: switch at chat boundaries when possible. If you must switch mid-session, expect a slight discontinuity.',
  'lesson'));

children.push(L.h2('Pricing context'));

children.push(L.p('Pricing is per million tokens via the Anthropic API. Inside claude.ai and Claude Desktop the per-token cost is bundled into your subscription, but message limits scale with the tier: the heavyweight uses your message quota faster than the balanced default, which uses it faster than the lightweight. Even on a flat-rate plan, the same logic applies: pick the tier that fits the task.'));

children.push(L.p('If you use Claude Code, the tier selection happens via the model argument or the in-session switcher. Long agentic sessions on the heavyweight tier burn quota fast, so for an exploratory session it can be worth starting on the balanced default, then switching up once you have nailed down the plan and need the heavyweight on the implementation.'));

children.push(L.h2('Older models'));

children.push(L.p('Older model versions remain in the API but are usually no longer the right default; newer releases are generally better and often cheaper. If you have hardcoded a specific model name in a script (a CLAUDE.md, a config file, a CI workflow), it is worth a periodic check to see whether you should upgrade — and the dated field-notes companion is where the current names live.'));


}; // end module
