// Part 6-appendix-a: Appendix A Comparison to other guidance
module.exports = function(children, L) {
// ===== Appendix A: Comparison to other guidance =====
children.push(L.h1('Appendix A. Comparison to other guidance'));

children.push(L.p('This guide takes positions that disagree with prevailing public guidance in several places. The "contested recommendation" callouts mark each one inline; this appendix collects them in one place for the reader who wants to compare positions directly.'));

children.push(L.h2('Position 1: Sonnet as the default, not Opus'));

children.push(L.p('Many publications recommend defaulting to Opus on the argument that the cost difference is small and the quality difference is real. The argument has merit on the API side, where every 1.67x multiplier compounds, but it is even more pointed inside subscription plans, where Opus burns the message quota faster.'));

children.push(L.p('This guide\'s position: Sonnet is the default; Opus is the escalation. The signals for when to escalate are concrete (Section 4). Defaulting to Opus across the board is paying for capability you usually do not use. '));

children.push(L.p('The position is contested. A team that does very hard work most of the time (architecture, multi-file refactors, novel debugging) may find Opus pays for itself. The signals in Section 4 help you decide.'));

children.push(L.p([
  L.italic('Note on plan defaults: '),
  L.plain('As of April 2026, Anthropic\'s plan-level defaults align Opus 4.7 with Max, Team Premium, and Enterprise; Sonnet 4.6 remains the default on Pro and Team Standard. This guide\'s recommendation is to follow the plan default and escalate or downgrade per-task using the signals in Section 4 — the plan default is roughly right for the typical user of that tier.'),
]));

children.push(L.h2('Position 2: Skills as fences, not just productivity tools'));

children.push(L.p('Most public guidance frames skills as productivity tools — encode a procedure once, reuse across chats. That framing is correct but incomplete. This guide adds a second framing: skills are also the cleanest mechanism for enforcing what an agent must not do on sensitive workflows.'));

children.push(L.p('The contested part is whether this framing is worth the additional design overhead. Authoring a skill that explicitly fences a workflow takes more thought than authoring one that just encodes a procedure. The argument for doing it anyway: the marginal value of a consistent fence around a sensitive workflow is high, and the same mechanism does both jobs.'));

children.push(L.h2('Position 3: The three-layer model, not the four-folder pattern'));

children.push(L.p('Some popular guidance recommends a four-folder structure inside one parent folder (About-me, Projects, Templates, Outputs) as a substitute for using claude.ai Projects. The substitute is real — it works in deployments without project support — but it is a workaround, not an architecture.'));

children.push(L.p('This guide\'s position: use claude.ai Projects when they are available (Pro and up). They are the first-class mechanism for what the four-folder pattern is trying to approximate. The four-folder pattern is the right fallback for users who do not have access to Projects, or for organizations that have not yet standardized on a workspace mechanism.'));

children.push(L.h2('Position 4: Hooks for "must never fail" rules'));

children.push(L.p('Public guidance on CLAUDE.md is enthusiastic but does not always make the advisory nature explicit. CLAUDE.md instructions are followed roughly 80% of the time. For most rules, that is fine. For "never push to main" or "always run the linter," it is not.'));

children.push(L.p('This guide\'s position: match the enforcement tier to the cost of one violation. Style and tone get advisory mechanisms (User Preferences, CLAUDE.md). Procedural work gets triggered mechanisms (skills, subagents). Must-never-fail rules get deterministic mechanisms (hooks, permission lists). The diagram in Section 8.5 is the summary.'));

children.push(L.h2('Position 5: Context engineering matters more than prompt engineering'));

children.push(L.p('This is one this guide agrees with, with caveats. The general claim — that structuring persistent context matters more than wordsmithing individual prompts — is correct. The implementation in this guide is the three-layer model.'));

children.push(L.p('Where this guide adds nuance: prompt engineering still matters at the in-chat layer. The three layers reduce how much you need to type per chat; they do not eliminate the value of asking clear questions. The relationship is "context engineering for the durable parts, prompt engineering for the in-chat parts."'));

children.push(L.h2('Position 6: Agent teams and elaborate subagent orchestration are usually premature'));

children.push(L.p('A growing genre of guidance promotes parallel subagent orchestrations, agent teams, and "orchestrators of orchestrators" as the future of Claude Code. The capabilities are real. The recommendation that organizations adopt them on day one is premature.'));

children.push(L.p('This guide\'s position: the three-layer model plus one or two well-chosen hooks delivers most of the value. Subagents are worth adopting after a team has a year of Claude Code experience and has identified specific recurring specialties. Agent teams are heavier still. Start simple. Add complexity only when the simpler approach has visibly run out.'));

children.push(L.callout('Note',
  'These positions are contested in the sense that other thoughtful practitioners take different positions. They are not contested in the sense of "controversial" — most of them are defensible from first principles, and a reader who walks away with a different position than this guide takes is engaging with the material as intended.',
  'note'));

children.push(L.pageBreak());

}; // end module
