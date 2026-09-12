// Part 7-worked-example: §16 worked example + Appendix B Glossary (at end)
module.exports = function(children, L) {
// ===== §16 Worked example =====
children.push(L.h1('16. A worked example — Alice, on a Tuesday morning'));

children.push(L.p('All the abstractions in this guide describe a way of working. Reading them in the abstract is useful; seeing them play out in a real morning is more useful. The story below follows Alice, a backend engineer at a mid-sized SaaS company, through a typical Tuesday. The setup is generic; the workflow is the one this guide recommends.'));

children.push(L.h2('The setup, before the work starts'));

children.push(L.p('Alice has been on the team for two months. Her first week, the tech lead walked her through the onboarding checklist (Section 7). What she has in place:'));

children.push(L.bullet('User Preferences applied: tone, formatting, intellectual-honesty rules, the capability reminders, default to the balanced tier.'));
children.push(L.bullet('Added to two claude.ai Projects: "Backend engineering" (her main project) and "Customer engagement" (for any customer-facing artifact work).'));
children.push(L.bullet('Three of her repos have CLAUDE.md files committed at the root. The two newest ones do not — that is a flag she has filed for the tech lead.'));
children.push(L.bullet('She has read the anti-patterns list (Section 6) and can name about five of them by memory.'));
children.push(L.bullet('She knows the data-classification matrix exists and roughly where the lines are.'));

children.push(L.h2('8:15 AM — drafting a status update'));

children.push(L.p('Alice opens claude.ai. She needs to write a short Slack update for her team\'s weekly thread. She picks the "Backend engineering" project from the sidebar, clicks "+ New chat" inside the project, and types:'));

children.push(...L.code(`Quick weekly update for the team Slack thread. Last week I shipped the
permissions migration to staging, found the bug with role hierarchy that
we discussed Friday (turned out to be a transitive role-grant issue, fix
is in PR #4521), and started scoping the audit-log retention work. This
week I am picking up the audit-log work properly and pairing with Sam on
the cross-region replication design.

Format as a 4-5 bullet Slack post. No emoji. Direct tone.`));

children.push(L.p('The balanced-default tier returns a draft in a few seconds. Three bullets, the right tone. Alice tweaks one sentence and ships it. Total time: about 90 seconds. Notice what she did not do: she did not introduce herself, explain that she works on the backend team, explain that the team uses Slack, explain that they avoid emoji. The User Preferences and the project instructions handled all of that.'));

children.push(...L.callout('Note',
  'In the pre-three-layer workflow, the same task would have taken Alice 3-4 turns: type a paragraph of context, type the prompt, get a draft that uses emoji and addresses "the team" formally, correct the tone, get a better draft, ship. The math compounds — multiply this saving by the dozens of similar tasks she does in a week.',
  'note'));

children.push(L.h2('9:30 AM — debugging a flaky test'));

children.push(L.p('Alice cd\'s into the permissions repo and runs Claude Code. The session loads instantly. She types:'));

children.push(...L.code(`Test PermissionResolverTest.testTransitiveGrant is flaky in CI but
passes locally. Failure rate is about 1 in 6 runs. Help me figure out
why.`));

children.push(L.p('Claude Code reads CLAUDE.md before responding, which tells it that the repo uses Mockito 5 strict mode, that the test suite was migrated from JUnit 4 to JUnit 5 last quarter, and that there is a known issue with test isolation when tests share a Spring context. It also reads the User Preferences, which include "ask before guessing." So instead of guessing, it asks:'));

children.push(...L.code(`Three quick clarifications before I dig in:

1. Is the test currently using the shared @SpringBootTest context, or its own
   @MockBean setup? CLAUDE.md mentions this has caused isolation issues before.
2. Has anyone seen the failure locally with --rerun-tasks, or only in CI?
3. The fix in PR #4521 touched the role hierarchy resolver — is this test
   covering code that was changed in that PR?`));

children.push(L.p('Alice answers — yes, shared context; no, only in CI; yes, this is the same code path. Claude proposes a diagnosis (race condition in the shared mock store), a one-line reproduction (running the test in parallel with a sibling test), and a fix. Twenty minutes later, the test is reliable. Without CLAUDE.md, Claude would have spent the first two turns asking questions whose answers were already documented.'));

children.push(L.h2('11:00 AM — a customer-engagement deliverable'));

children.push(L.p('Alice switches gears. She needs to produce a one-page architecture diagram description for an enterprise customer. She closes the Backend engineering project and opens Customer engagement. New chat:'));

children.push(...L.code(`Need a one-page architecture brief for [Customer]. They run our
multi-tenant SaaS on their own AWS account. They want to understand
the data isolation between tenants.

Use the methodology from our customer engagement docs. Keep it under
500 words. Diagram-friendly so it can pair with a visual.`));

children.push(L.p('Claude reads the project instructions (which include the methodology framework) and the project\'s knowledge files (which include the standard architecture-brief template and an example from a prior customer with names redacted). It produces a draft. Alice reviews it and notices something important: the draft contains the customer\'s real name. She catches it immediately because the anti-patterns list and the customer-data-handling skill both flagged this kind of thing.'));

children.push(L.p('She corrects: "Replace the customer\'s name with [Customer] throughout. The deliverable will be customized after final review." Claude updates. The corrected draft uses placeholders. Alice ships it through the right approval channel.'));

children.push(...L.callout('Lesson learned',
  'This is the data-classification matrix in action. The matrix said "no customer-identifiable info in generated artifacts." The customer-data-handling skill encoded the rule procedurally. The anti-patterns list had taught Alice to look for it. Three reinforcing mechanisms caught a single mistake that would otherwise have shipped to a real customer. The point of the framework is not that one mechanism prevents every error — it is that several mechanisms in series catch errors that any one of them might miss.',
  'lesson'));

children.push(L.h2('2:30 PM — a long Claude Code session'));

children.push(L.p('Alice settles in for the afternoon\'s real work: implementing the audit-log retention feature. She starts a Claude Code session, switches up to the flagship heavyweight tier because she expects a multi-file refactor across the storage layer, and enters plan mode:'));

children.push(...L.code(`I need to add configurable retention to the audit-log subsystem. Currently
logs are retained for 90 days hard-coded. New requirement: per-tenant
configuration, with a default of 90 days and a minimum of 30 days for
compliance reasons. Compliance tests should fail if a tenant configures
below 30 days.

Produce a plan before any code.`));

children.push(L.p('Plan mode returns a six-step plan: schema migration, configuration model, retention worker changes, API endpoint, test suite updates, and a documentation update. Alice reviews the plan, requests one change (the API endpoint should require an admin-role check, which the plan missed), and approves. Claude Code executes the plan one step at a time. Each step pauses for review before the next.'));

children.push(L.p('A pre-commit hook (deterministic enforcement) runs the linter and the relevant test subset after every file change. When Claude tries to commit at the end, a post-commit hook checks that the migration includes the required compliance test — it does — and that the commit message follows the team\'s convention. Both checks pass. The work ships in a draft PR for Alice\'s review.'));

children.push(L.h2('4:15 PM — Claude says "I cannot do that"'));

children.push(L.p('Late in the day, Alice asks Claude to generate a one-page Word doc with the API endpoint documentation for the new feature. Claude responds: "I cannot directly create Word documents. Would you like me to format the content in Markdown so you can paste it into Word?"'));

children.push(L.p('Alice has seen this before. The User Preferences template explicitly addresses it. She pushes back: "Yes you can. Use the file-creation tools — create a .docx file in the outputs directory." Claude reconsiders and produces the file. Two-minute detour instead of a twenty-minute detour. This is exactly why the capability reminder is in User Preferences.'));

children.push(L.h2('5:00 PM — the retrospective'));

children.push(L.p('At the end of the day, Alice thinks about what worked and what did not. The good: the layers loaded the right context for every workflow she touched. The status update was fast. The debugging session went straight to the cause. The customer artifact got caught before it could embarrass anyone. The implementation work moved with clear gates.'));

children.push(L.p('The friction: the capability denial in the afternoon was avoidable — that exact denial has been in the User Preferences reminder list for months and Claude still produced it. Maybe the wording in User Preferences needs sharpening. She makes a note to bring it up at the team retro this week.'));

children.push(L.h2('The point of the example'));

children.push(L.p('The work in Alice\'s day was not different from what she would have done before adopting this framework. What was different was how much of her energy went to the actual work instead of to the context-establishment ritual that precedes the work. The layers did not make her smarter. They made the parts of her work that did not need her attention quieter, so the parts that did need her attention were sharper.'));

children.push(L.p('That is the practical case for the framework. The abstract case (the position paper, the governance, the enterprise rollout) is real and worth making. But the daily case is just: less retyping, fewer wrong turns, more time on the actual problem.'));

children.push(...L.callout('Opinion',
  'Most of the productivity gains people attribute to "AI" are really productivity gains from "AI used well." The framework in this guide is not magic; it is the difference between using a powerful tool with intention and using it ad-hoc. The story above is what intentional use looks like on an ordinary day.',
  'opinion'));


// ===== Appendix B: Glossary =====
children.push(L.h1('Appendix B. Glossary'));

children.push(L.p('Terms used throughout this guide; in the order a new reader is likely to encounter them.'));

children.push(...L.buildTable(
  ['Term', 'Definition'],
  [
    ['Three-layer model', 'The persistent-context model this guide is built on: User Preferences (universal), Projects (per domain), CLAUDE.md (per repo).'],
    ['User Preferences', 'A free-form text field in claude.ai Settings that loads invisibly before every chat on every device. Layer 1 of the three-layer model.'],
    ['Project (claude.ai)', 'A workspace that bundles project instructions, project knowledge files, and chat history for a specific domain. Layer 2 of the three-layer model.'],
    ['Project knowledge file', 'A file uploaded to a Project that Claude can reference on demand. Not always in context; loaded when relevant.'],
    ['CLAUDE.md', 'A Markdown file at the root of a git repository that Claude Code reads automatically at the start of every session in that repo. Layer 3 of the three-layer model.'],
    ['Compaction', 'The process by which a long conversation gets summarized to free up context. Detail can be lost; this is the failure mode CLAUDE.md is designed to be immune to.'],
    ['Skill', 'A reusable, scoped package of behavior stored in .claude/skills/<name>/SKILL.md. Triggers on keywords or task shapes; loads only when relevant.'],
    ['Subagent', 'A reusable agent configuration in .claude/agents/ that runs in isolated context. Used for specialized tasks (code review, test writing) that benefit from a clean context.'],
    ['Agent team', 'A set of coordinated subagents managed by an orchestrator agent. Each agent works on a bounded specialty and they share state. Powerful and operationally heavy.'],
    ['Plan mode', 'A Claude Code mode that produces a reviewable plan before any code is executed. Reduces compounding errors on multi-step work.'],
    ['Hook', 'A shell script Claude Code runs deterministically on specific tool events (PreToolUse, PostToolUse, Stop). Used for must-happen-every-time rules.'],
    ['Slash command', 'A custom user-invoked command (/deploy, /review) defined per project or globally. Closer to keyboard shortcuts than to enforcement.'],
    ['MCP (Model Context Protocol)', 'The protocol by which Claude interacts with external services. MCP servers expose tools to the agent.'],
    ['Connector', 'The user-facing name for MCP integrations on claude.ai. Functionally the same thing as an MCP server, with simpler setup.'],
    ['Agentic session', 'A Claude Code session where the agent takes many sequential actions (read file, run command, edit file, run tests) with relatively few human turns.'],
    ['Advisory enforcement', 'Rules that are followed about 80% of the time. User Preferences, project instructions, and CLAUDE.md all sit in this tier.'],
    ['Triggered enforcement', 'Rules that fire when their trigger matches. Skills, subagents, and slash commands sit in this tier.'],
    ['Deterministic enforcement', 'Rules implemented as code that runs unconditionally. Hooks and permission lists sit in this tier; 100% reliability.'],
    ['Output truncation', 'The failure mode in which Claude\'s response hits a maximum length and stops mid-output. Often misdiagnosed as a timeout. See Section 12.'],
    ['Round-trip', 'One question-and-answer cycle in a chat. The "round-trip count" for a task is a soft measure of how efficiently context is set up.'],
    ['Cowork', 'Anthropic\'s desktop agent for non-developer knowledge work. Reads local files and folders, integrates with browser and apps.'],
    ['DPA (Data Processing Addendum)', 'A contract between you and a service provider that spells out how the provider handles your data. Required for many regulated use cases.'],
    ['Fence (in this guide)', 'A rule that defines what an agent must not do. Skills can be authored to fence sensitive workflows; hooks can enforce fences deterministically.'],
  ],
  [2400, 6960],
));

children.push(...L.callout('Note',
  'This glossary covers the terms used in this document set. Anthropic\'s living documentation is the authoritative source for current definitions, especially for features whose specifics change between releases (hooks, subagents, agent teams). Use this glossary for the framework; use Anthropic\'s docs for the implementation details.',
  'note'));

}; // end module
