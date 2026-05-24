// Part 1a: Section 1 only (How this guide is organized)
module.exports = function(children, L) {
// ===== Section 1: How this guide is organized =====
children.push(L.h1('1. How this guide is organized'));

children.push(L.p('This is the long document — the one you keep open while doing the setup, then dip back into when something goes wrong or when a new piece of the puzzle becomes relevant. The first time through, read Sections 1 through 4 linearly: they establish the three layers and walk you through the templates. After that, the document is structured as a reference.'));

children.push(L.h2('What changed from the May 24 Setup Guide'));

children.push(L.p('This Implementation Guide is the successor to the standalone Setup Guide produced on May 24, 2026. The core three-layer model, the User Preferences template, the Project templates, and the CLAUDE.md templates are all retained — they were already strong. The new material this guide adds:'));

children.push(L.bullet([L.bold('A data-classification matrix '), L.plain('(§5) that maps content types to layers and makes the security boundaries explicit.')]));
children.push(L.bullet([L.bold('An anti-patterns chapter '), L.plain('(§6) — the patterns to stop doing, with named examples.')]));
children.push(L.bullet([L.bold('An onboarding checklist '), L.plain('(§7) for bringing new team members on without rediscovering everything.')]));
children.push(L.bullet([L.bold('A skills-as-fences treatment '), L.plain('(§8) — using skills not just for productivity but as enforceable boundaries.')]));
children.push(L.bullet([L.bold('An MCP and connector risk-posture section '), L.plain('(§9) covering the external-data surfaces.')]));
children.push(L.bullet([L.bold('A cost and usage governance section '), L.plain('(§10).')]));
children.push(L.bullet([L.bold('A disaster scenarios section '), L.plain('(§11) for what to do when Claude is wrong.')]));
children.push(L.bullet([L.bold('A named "output truncation" failure mode '), L.plain('(§12) — a real, easily-misdiagnosed failure pattern.')]));
children.push(L.bullet([L.bold('A troubleshooting catalog '), L.plain('(§13) covering common failures and their fixes.')]));
children.push(L.bullet([L.bold('Concrete model-selection scenarios '), L.plain('(§4) — replacing the previous generic guidance.')]));
children.push(L.bullet([L.bold('Lessons learned '), L.plain('woven throughout as inline callouts, drawn from real patterns observed across past sessions.')]));

children.push(L.h2('How to read the callouts'));

children.push(L.p('Four kinds of callouts appear throughout. Each has a distinctive border color and a label:'));

children.push(L.callout('Lesson learned', 'A concrete pattern observed in past use. The story is real; the lesson is the actionable takeaway.', 'lesson'));
children.push(L.callout('Contested recommendation', 'Where this guide takes a position that is at odds with prevailing public guidance. The argument for the position is given inline; you should decide for yourself.', 'contested'));
children.push(L.callout('Opinion', 'A view this document holds that is not strictly required by the evidence. Take or leave; this guide tells you it is an opinion rather than dressing it up as a fact.', 'opinion'));
children.push(L.callout('Watch out', 'A failure mode that has bitten others. Worth knowing about before you hit it.', 'warning'));

children.push(L.p([
  L.bold('On verification. '),
  L.plain('Where this document states a specific version, price, or product fact, that fact was verified against current public documentation as of May 2026. Anywhere you see a specific number — pricing, model name, plan tier — it is worth re-verifying before relying on it more than a few months from now.'),
]));

children.push(L.pageBreak());

}; // end module
