// Part 4-steering: §8.6 (seven ways to steer Claude Code) and §8.7 (operating-discipline file chain).
// Placed after §8.5 in the orchestrator. Genericized; no vendor-confidential or personal data.
module.exports = function(children, L) {

// ===== §8.6 The seven ways to steer Claude Code =====
children.push(L.h2('8.6. The seven ways to steer Claude Code'));

children.push(L.p('The enforcement spectrum in the previous section — advisory, triggered, deterministic — is the mental model. This section is the concrete menu. Anthropic documents seven distinct methods for instructing Claude Code, and the reason there are seven rather than one is that each trades two things against each other: how much context it costs to keep loaded, and how much authority it carries over the model. A rule placed in the wrong method is either ignored under pressure or paid for on every session whether it is relevant or not.'));

children.push(L.p('The seven methods, from most always-on to most surgical:'));

children.push(...L.buildTable(
  ['Method', 'When it loads', 'Context cost', 'Use it for'],
  [
    ['Root CLAUDE.md', 'Session start; stays all session; re-read after compaction', 'High — every line costs tokens whether relevant or not', 'Build commands, layout, conventions, team norms — facts Claude should hold the whole time'],
    ['Subdirectory CLAUDE.md', 'On demand, when a file under that directory is read', 'Low — only when that area is worked on', 'Conventions specific to one part of the codebase'],
    ['Rules', 'Session start, or only when matching paths are touched', 'Medium — always-on unless path-scoped', 'Specific constraints; path-scope them so they stay out of unrelated work'],
    ['Skills', 'Name and description at start; full body only when invoked', 'Low — body loads on invoke, within a shared budget', 'Procedures: deploy checklists, review playbooks, multi-step workflows'],
    ['Subagents', 'Name and tool list at start; body only when called', 'Low — runs in its own isolated context, returns only a summary', 'Side tasks whose intermediate work should not clutter the main thread'],
    ['Hooks', 'Fire on lifecycle events', 'Low — configuration lives outside the main context', 'Deterministic automation: run a linter, block a command, post on completion'],
    ['Output style / system-prompt append', 'Session start; injected into the system prompt', 'High to moderate — highest authority', 'Broad tone or role changes; use judiciously'],
  ],
  [1900, 2300, 2400, 2760],
));

children.push(L.h3('The decision, in one move'));

children.push(L.p('Most steering mistakes are the same mistake: putting something in CLAUDE.md that belongs somewhere with a different guarantee. Four patterns are worth memorizing, because they cover the majority of cases.'));

children.push(L.p([L.bold('"Every time X, always do Y" in CLAUDE.md. '), L.plain('If the behavior must happen reliably — run the formatter after every edit, post to the channel on completion — an instruction is the wrong tool. The model choosing to run a formatter is not the formatter running. Use a hook.')]));

children.push(L.p([L.bold('"Never do this" in CLAUDE.md. '), L.plain('This is the important one, and it is the strongest independent support for the skills-as-fences argument this guide makes. A prompted prohibition is followed most of the time and fails exactly when it matters: in a long session, an ambiguous situation, or when a prompt injection arrives in a file the task touches. A real guardrail has to be deterministic. The enforcement methods are hooks and permissions, and — for an organization — managed settings, which are admin-deployed, cannot be overridden by a user\'s local config, and are the only way to enforce a genuinely organization-wide boundary.')]));

children.push(L.p([L.bold('A multi-step procedure in CLAUDE.md. '), L.plain('Procedures belong in skills, where the body loads only when the procedure is actually invoked. CLAUDE.md is for facts held all the time, not runbooks read once a week.')]));

children.push(L.p([L.bold('A rule that only applies to one area, with no path scope. '), L.plain('An unscoped rule is mechanically identical to putting the content in CLAUDE.md: always loaded, always costing tokens. Scope it to the paths it governs and it stays out of unrelated work.')]));

children.push(...L.callout('Note',
  'Once several of these are working, they can be bundled as a plugin — a single installable unit that carries skills, subagents, hooks, and settings together. A plugin is how a coherent setup travels across a team or is shared publicly, rather than each person re-assembling the pieces by hand.',
  'note'));

children.push(...L.callout('Contested recommendation',
  'This guide treats managed settings and hooks as the load-bearing governance surface for an enterprise, not skills alone. Skills are where a boundary is described; hooks, permissions, and managed settings are where a boundary is enforced. The distinction matters because the dominant public framing still treats skills primarily as productivity features. For an organization, the enforceable boundary is worth more than the reusable workflow — and the vendor\'s own guidance now agrees that a prompted "never" is not a guardrail. Adopt managed settings for the rules that must not be overridable; leave the rest advisory.',
  'contested'));

// ===== §8.7 The operating-discipline file chain =====
children.push(L.h2('8.7. The operating-discipline file chain'));

children.push(L.p('Section 2.5 named the operating discipline as the fourth pillar and mapped it onto the three layers. This section makes it concrete: the specific chain of files a mature setup uses, what each one holds, and — the part that is hard-won rather than obvious — how they relate so the whole thing does not rot. The pattern below is generalized from a working system that has been run daily; the file names are roles, not prescriptions, and a team adopting this should name them however their tooling prefers.'));

children.push(L.imageWithHeight('../diagrams/png/10-file-chain.png', 580, 360));
children.push(L.caption('Figure 10 - The operating-discipline file chain'));

children.push(L.h3('The tiers'));

children.push(L.p([L.bold('Durable config (the always-loaded root). '), L.plain('The stable facts and rules that are true for months: identity, conventions, the routing table for where things go, the definitions of the named workflows. This is the file that loads every session, so it is kept lean on purpose — every line is paid for on every session. The discipline that keeps it lean is the boundary rule below.')]));

children.push(L.p([L.bold('Running state (the volatile companion). '), L.plain('The things that are true this week and false next week: what is in flight, current status, open items, the working checkpoint. This is deliberately a separate file from durable config, because mixing the two is what makes the always-loaded file bloat until the model starts ignoring half of it.')]));

children.push(L.p([L.bold('The decision registry (cold reference). '), L.plain('A log of standing decisions, each with an identifier, the reasoning behind it, and a status. The rule that makes it work is supersede-do-not-contradict: a decision that changes is not edited in place and not deleted; it is marked superseded, the replacement is added with a back-reference, and the history stays legible. This is read when a question arises about why something is the way it is, not every session.')]));

children.push(L.p([L.bold('The people-and-reference directory (cold reference). '), L.plain('Stable lookup data — who owns what, roles, reporting lines, the durable identifiers a workflow needs — separated from volatile status. Loaded on demand when a lookup is needed, not every session. Keeping it out of the always-loaded file is another application of the same leanness rule.')]));

children.push(L.p([L.bold('Named workflow prompts (the invokable procedures). '), L.plain('The recurring jobs, defined once and triggered by name rather than re-described each time. These are the operating-discipline equivalent of skills: a procedure captured so it runs the same way every time.')]));

children.push(L.h3('The rule that holds it together'));

children.push(L.p('The single most important rule in this whole pattern is the boundary between durable config and running state. Before any line is written into the always-loaded file, ask one question: will this still be true in a couple of months? If the answer is no, it belongs in the running-state file, not the durable one. Without this rule, the always-loaded file accretes status updates and in-flight detail until it is large, expensive, and diluted — and a diluted instruction file is one the model follows less reliably. This is the same failure the vendor guidance warns about when it says to keep the root instruction file short, give it an owner, and review changes to it like code.'));

children.push(...L.callout('Lesson learned',
  'The failure that named this rule was a long session that hit compaction and silently lost a load-bearing fact — a rule that had been kept in the conversation rather than in a file. The work continued under the wrong assumption until a human noticed. The fix was to move the fact into the durable file, where it survives compaction. The general lesson: anything the model must not forget across a long session belongs in a file that reloads, not in the chat.',
  'lesson'));

children.push(L.h3('The hard-won part: lineage under parallel work'));

children.push(L.p('This is the piece that is not obvious until it bites, and it bites specifically when more than one session can write state at the same time. If two sessions each advance a running-state checkpoint independently, they can both claim the same version and produce a silent collision — two files that each believe they are the current one. The discipline that prevents it is narrow and worth stating precisely: there is one main lineage that owns the version sequence; any secondary or background lineage uses its own namespace and never advances the main sequence; and before any session writes a checkpoint, it searches for the current state live, reads the newest result rather than trusting a snapshot from earlier in its own run, and only then writes. A search result that was not actually opened does not count as having checked.'));

children.push(...L.callout('Watch out',
  'The parallel-session collision is invisible until you go looking for a decision and find two versions of the truth. If your setup ever runs more than one session against the same shared state — a background job plus an interactive session, two people, or two machines — adopt the one-main-lineage rule before you need it, not after the first collision. Recovering from a divergent state costs far more than the discipline of always reading the newest state before writing.',
  'warning'));

children.push(L.p('Most teams will not need the parallel-lineage rule on day one. It is included because it is the kind of lesson that is cheap to adopt in advance and expensive to learn by experience, and because a guide that only covered the happy path would be less honest than this one intends to be.'));

};
