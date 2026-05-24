// Part 4-postlude: §8.5 operational features (placed after §8)
module.exports = function(children, L) {
// ===== Insertion: §8.5 Claude Code operational features =====
// (Placed at the end of §8 in the orchestrator.)
children.push(L.h2('8.5. Claude Code operational features — the enforcement spectrum'));

children.push(L.p('Claude Code ships several operational features beyond skills and CLAUDE.md. They all exist to make agent behavior more reliable, but they offer different reliability guarantees. Picking the right one for a given rule is a real decision.'));

children.push(L.imageWithHeight('../diagrams/png/09-enforcement-tiers.png', 580, 322));
children.push(L.caption('Figure 9. Three enforcement tiers. Match the tier to the stakes — advisory for style, triggered for procedural fences, deterministic for the must-never-fail rules.'));

children.push(L.h3('Why this matters'));

children.push(L.p('User Preferences, project instructions, CLAUDE.md, and in-chat directions are all advisory. They work most of the time — public reporting suggests something like 80% adherence on a well-written rule — but they are not guaranteed. For most rules, 80% is fine. For "never force-push to main" or "always run the linter," 80% is not fine. Different enforcement tiers exist precisely to close that gap.'));

children.push(L.h3('The mechanisms, briefly'));

children.push(L.bullet([L.bold('Hooks '), L.plain('are shell scripts Claude Code runs on specific events — before a tool call (PreToolUse), after a tool call (PostToolUse), or when a session ends (Stop). A hook can block an action by exiting with a specific code. Because they are code, they are deterministic — they happen, every time, regardless of what Claude was asked to do. The cost is that they only work in Claude Code (not claude.ai or Claude Desktop) and they need to be written and maintained as scripts.')]));

children.push(L.bullet([L.bold('Subagents '), L.plain('are reusable agent configurations stored in .claude/agents/ as YAML files. Each subagent has its own system prompt, model selection, and tool permissions. They run in isolated context and report results back to the parent session. Useful when work splits naturally into bounded specialties (code review, test writing, security checks).')]));

children.push(L.bullet([L.bold('Agent teams '), L.plain('extend subagents — multiple worker agents coordinated by an orchestrator, with the ability to share state. Powerful but operationally heavier. Worth knowing about; not the default starting point.')]));

children.push(L.bullet([L.bold('Plan mode '), L.plain('is a Claude Code mode that produces a reviewable plan before any code is executed. It collapses many small decisions into one reviewed spec. Particularly valuable on multi-step tasks where individual mistakes compound.')]));

children.push(L.bullet([L.bold('Slash commands '), L.plain('(/deploy, /pr-review, /test) are user-invoked custom commands. They live in .claude/commands/ per project or in ~/.claude/commands/ globally. Closer to keyboard shortcuts than to enforcement — useful for standardizing how the team triggers common workflows.')]));

children.push(L.bullet([L.bold('Permission lists '), L.plain('in settings.json explicitly allow or deny operations (Read, Write, Bash, etc.). Like hooks, deterministic — Claude Code does not perform an operation that permissions deny.')]));

children.push(L.h3('A practical mapping'));

children.push(L.p('For each kind of rule your team has, the question is: which tier is appropriate?'));

children.push(L.buildTable(
  ['Rule shape', 'Recommended tier', 'Example'],
  [
    ['Style and tone preferences', 'Advisory (User Preferences)', '"Default to concise. Avoid hedging."'],
    ['Domain conventions', 'Advisory (Project instructions)', '"Use camelCase for JS, snake_case for Python."'],
    ['Repo-specific facts and landmines', 'Advisory (CLAUDE.md)', '"Mockito 5 strict mode is required."'],
    ['Procedural workflows that recur', 'Triggered (skill)', '"When deploying, walk through the runbook."'],
    ['Specialized tasks that split off cleanly', 'Triggered (subagent)', '"Code reviews go through the reviewer subagent."'],
    ['"Must happen every time" — formatting, linting', 'Deterministic (hook)', '"Run prettier after every edit."'],
    ['"Must never happen" — destructive commands', 'Deterministic (hook + permission)', '"Block git push --force on protected branches."'],
    ['Team-shared command shortcuts', 'Triggered (slash command)', '"/deploy runs the deployment runbook."'],
  ],
  [3400, 3000, 2960],
));

children.push(L.callout('Lesson learned',
  'Treating all rules as advisory is a common failure mode. Teams write a CLAUDE.md that says "never push to main without review," then are surprised when, in 1 of 5 sessions, Claude does exactly that. The rule belongs in a hook, not in CLAUDE.md. If the cost of one violation is high, escalate the tier.',
  'lesson'));

children.push(L.callout('Watch out',
  'Claude Code features ship fast. Specific feature behavior, file paths, and configuration shapes may have changed since this document was written. The framework — advisory, triggered, deterministic — is durable; the mechanics belong to current Anthropic documentation. Verify before relying on a specific hook event name or settings.json key.',
  'warning'));

children.push(L.callout('Opinion',
  'For organizations starting to adopt Claude Code, the three-layer model plus one or two well-chosen hooks delivers most of the value. Subagents and agent teams are powerful but operationally heavier; they reward investment after the team has a year of Claude Code experience, not on day one.',
  'opinion'));

children.push(L.pageBreak());

}; // end module
