// Implementation Guide — Part 2: Sections 5–8
module.exports = function(children, L) {

// ===== Section 5: Data classification =====
children.push(L.h1('5. Data classification — what may live where'));

children.push(L.p('This is the single most important governance artifact in the guide. It needs to be reviewed and approved at the team-lead level before being asked of the team. The defaults below are conservative; you can make them stricter, but you should not loosen them without a documented reason.'));

children.push(L.imageWithHeight('/home/claude/work/diagrams/04-data-classification-matrix.png', 580, 320));
children.push(L.caption('Figure 6. The data-classification matrix. The default policy: no credentials, no regulated data, no customer-identifiable data in any layer.'));

children.push(L.h2('How to apply this'));

children.push(L.p('Before pasting anything into a Claude surface, ask: what kind of content is this, and which layer is it eligible for? If the answer is "none of them," the content does not belong in Claude at all.'));

children.push(L.h2('Special-attention categories'));

children.push(L.h3('Credentials'));
children.push(L.p('Never. Not in any layer. Not as a "temporary" paste in a chat. If Claude needs to perform an action that requires credentials, those credentials live in a credential store and are referenced by the action — not pasted into the prompt.'));

children.push(L.h3('Customer-identifiable information (CII / PII)'));
children.push(L.p('Generally never. The only narrow exception is uploading a sanitized engagement deliverable to a project knowledge file in a Team or Enterprise workspace where the data-handling terms have been verified to permit it. Default to anonymization. If you cannot anonymize, do not upload.'));

children.push(L.h3('Regulated data (PHI, PCI, etc.)'));
children.push(L.p('Never. Not in any layer, not in any plan tier. Even Enterprise plans with strong data-handling terms may not be appropriate for regulated data — that determination belongs with your compliance team, not with this document.'));

children.push(L.h3('Internal-only intellectual property'));
children.push(L.p('Tolerable in User Preferences and Projects on appropriate plans. Not tolerable in CLAUDE.md if the repository is or might become public. The test: would you be comfortable if this CLAUDE.md ended up in a public Gist? If no, it does not belong there.'));

children.push(L.h3('Domain context (shared with team)'));
children.push(L.p('Project instructions are the right home for short, frequently-referenced domain context. Project knowledge files are the right home for longer reference material. Both are appropriate for non-sensitive technical context.'));

children.push(L.callout('Note',
  'The matrix uses the word NEVER for hard restrictions. It means what it says. A practitioner who finds themselves arguing for an exception should treat that as signal that the workflow needs redesigning rather than the rule loosening.',
  'note'));

children.push(L.callout('Watch out',
  'Project knowledge files are uploaded to Anthropic. Even on Enterprise plans, this is a data-handling decision your organization needs to have made consciously. If your compliance team has not approved Claude for a particular category of content, do not upload it on the assumption that the plan tier protects you.',
  'warning'));

children.push(L.pageBreak());

// ===== Section 6: Anti-patterns =====
children.push(L.h1('6. Anti-patterns — what to stop doing'));

children.push(L.p('Anti-patterns are more valuable to socialize than best practices. A team that knows what not to do prevents self-inflicted wounds. A team that only knows what to do still walks into the same failure modes the next person walked into.'));

children.push(L.imageWithHeight('/home/claude/work/diagrams/08-anti-patterns.png', 580, 320));
children.push(L.caption('Figure 7. The six anti-patterns shown in the diagram are the most common. Four more, named below, are worth knowing about too.'));

children.push(L.h2('1. Pasting credentials in prompts'));
children.push(L.p('API keys, passwords, tokens, customer data, anything sensitive — none of it belongs in a chat. Chat history may be retained for longer than you think. Even ephemeral pastes leak. If Claude needs access to something credential-protected, the credential lives in a credential store and the action loads it, not the prompt.'));

children.push(L.h2('2. Dumping the whole repo as attachments'));
children.push(L.p('Some practitioners attach a 50MB zip of their codebase to every chat. This is cheap for you and expensive for context. The signal-to-noise ratio drops and Claude\'s ability to focus on the relevant parts degrades. The Project pattern (Layer 2) is the right answer for repo-scale context — upload the README and architecture docs as project knowledge, reference them when needed.'));

children.push(L.h2('3. Using Claude as the system of record'));
children.push(L.p('Chat history is not durable storage. Decisions made in a chat that you need to act on next month should be moved into a committed document — a wiki page, a README, a docs page, an issue. The chat is the thinking surface; the doc is the record. Treating chat history as the record is a recipe for losing important decisions to the next search-and-summarize.'));

children.push(L.h2('4. Letting trailing offers turn into busy-work'));
children.push(L.p('Claude often ends a response with "Would you like me to also..." or a menu of next steps. Without explicit pushback, this turns one task into five. The User Preferences template included with this guide has a rule against trailing offers — if you find Claude still doing it, sharpen the wording.'));

children.push(L.h2('5. Skipping verification on version-sensitive facts'));
children.push(L.p('Training data ages. Pricing, plan tiers, API surfaces, model availability, regulatory specifics — all of these change. Asking Claude to verify against current docs is cheap; acting on stale information can be expensive. This guide has a rule about verification in the User Preferences template specifically because the failure mode is so common.'));

children.push(L.callout('Lesson learned',
  'Even when the underlying information is genuinely changing, verification is a small ask. The cost of asking is "one more web search." The cost of acting on stale information is, in some cases, a decision you have to walk back. The trade is overwhelmingly worth making — make verification the default for version-sensitive facts, not the exception.',
  'lesson'));

children.push(L.h2('6. Same correction in chat over and over'));
children.push(L.p('If you find yourself correcting Claude the same way across multiple chats — "stop apologizing," "do not ask before searching," "just give me the answer" — that correction belongs in User Preferences. The rule of thumb: if you have said the same thing three times across different chats, write it down in User Preferences.'));

children.push(L.h2('Four more, often-overlooked'));

children.push(L.h3('7. Letting context drift across projects'));
children.push(L.p('It is tempting to start a chat about a side project in your main work project because it is convenient. Don\'t. The cross-contamination shows up later as Claude referencing the wrong domain. Maintain the projects as separate worlds even when it is a few extra clicks to open the right one.'));

children.push(L.h3('8. Editing rules into the chat instead of into the layer'));
children.push(L.p('"Actually, for this chat, ignore the bit about concise responses and go thorough." Fine for one chat. If you find yourself doing it repeatedly, the rule belongs in the project (if it is domain-specific) or in User Preferences (if it is general). Editing rules into chats is the temporary workaround; editing them into the layer is the durable fix.'));

children.push(L.h3('9. Stacking corrections instead of editing'));
children.push(L.p('When Claude produces something wrong, the natural impulse is to send a correction message ("no, do it this way instead"). The better move is to scroll up, edit the original prompt, and regenerate from there. Editing replaces the bad context; correcting layers more context on top of it. The regenerated response is usually noticeably better, costs fewer tokens, and burns less of your message quota. The instinct to keep typing forward is wrong; the instinct to go back and fix the question is right.'));

children.push(L.h3('10. "Make it better" loops'));
children.push(L.p('Asking Claude to "make this better" produces something different but not measurably better. Asking again produces something different from that, also not better. The loop converges to noise because the request is not actionable. The fix is specificity: "tighten the opening paragraph," "remove the hedging language," "shorten by 30%," "rewrite the second example as a contrast to the first." Each of these is a concrete instruction Claude can act on. "Make it better" is not.'));

children.push(L.pageBreak());

// ===== Section 7: Onboarding =====
children.push(L.h1('7. Onboarding a new team member'));

children.push(L.p('A new team member should not have to discover any of this on their own. The checklist below is intended to be adapted to your team and given to every new practitioner. Each step has a "how" and a "why" — the why matters because new practitioners ignore the rules they do not understand.'));

children.push(L.h2('Day 1 (under 30 minutes)'));

children.push(L.h3('1. Apply the User Preferences template'));
children.push(L.p([
  L.plain('How: Open claude.ai → Settings → Profile. Paste the team\'s '),
  L.inlineCode('01-user-preferences.md'),
  L.plain(' template into the field. Save.'),
]));
children.push(L.p('Why: Without this, every chat starts from zero. The new member will burn quota retyping the same context every session for months until they figure out the pattern. Day 1 is the right time to put the pattern in place.'));

children.push(L.h3('2. Be added to the relevant Projects'));
children.push(L.p('How: The lead adds the new member to existing team Projects. The new member opens each project and reads the instructions to confirm they understand the scope.'));
children.push(L.p('Why: Projects encode the team\'s domain context. A new member who works outside the projects produces work that diverges from the team\'s conventions. Better to start inside the boundaries.'));

children.push(L.h3('3. Read the Leadership Summary'));
children.push(L.p('How: 15 minutes, top to bottom. Skim if needed.'));
children.push(L.p('Why: New members should understand why the team has the conventions it has, not just what they are. The Leadership Summary frames the model; without it, the practices look like arbitrary rules.'));

children.push(L.h3('4. Walk through the data-classification matrix'));
children.push(L.p('How: 5–10 minutes with the lead, looking at Figure 6 of this guide together. Confirm the new member can answer "where would this kind of content live?" for each row.'));
children.push(L.p('Why: This is the most important governance artifact. A new member who has not internalized the matrix will eventually paste something they should not have.'));

children.push(L.h3('5. Read the anti-patterns list'));
children.push(L.p('How: 5 minutes reading §6 of this guide.'));
children.push(L.p('Why: A new member who can name the anti-patterns avoids them more reliably than one who only has a general "be careful" instinct.'));

children.push(L.h2('Week 1 (under 4 hours total, spread across the week)'));

children.push(L.h3('1. For each repository, confirm CLAUDE.md exists'));
children.push(L.p('How: The new member opens each repo they will work in. If CLAUDE.md exists, they read it. If it does not exist, that is signal — they flag to the lead and the lead decides whether to author one.'));
children.push(L.p('Why: A repo without CLAUDE.md is missing the Layer 3 part of the model. The new member will hit avoidable problems until it exists.'));

children.push(L.h3('2. Install Claude Code (if applicable)'));
children.push(L.p('How: Follow the Claude Code install instructions. Run a starter session in a repo with CLAUDE.md. Verify the User Preferences are loading (ask Claude to confirm).'));
children.push(L.p('Why: First-session quirks are easier to fix at install time than at "I have a deadline" time.'));

children.push(L.h3('3. Run a starter task in each surface'));
children.push(L.p('How: With the lead reviewing, the new member runs a small task in each surface they will use — a claude.ai chat in a project, a Claude Code session in a repo. The lead reviews the output and the workflow.'));
children.push(L.p('Why: Setup issues that escape the previous steps tend to surface here. Better caught with a lead in the loop.'));

children.push(L.h3('4. Identify one workflow worth standardizing'));
children.push(L.p('How: Watch the new member work. Identify one task they do repeatedly that would benefit from a skill, a template, or a knowledge file.'));
children.push(L.p('Why: Onboarding is the moment of highest plasticity. The conventions you set in the first week stick.'));

children.push(L.h3('5. Introduce the three pay-off techniques'));
children.push(L.p('How: Walk through Section 13.5 with the new member. The three techniques (edit don\'t stack, batch related requests, targeted edits only) are small individually but compound noticeably when adopted together. Five minutes of explanation, then watch them try each one on a real task.'));
children.push(L.p('Why: These are the tactical-level habits that separate "uses Claude" from "uses Claude well." Introducing them in Week 1 is faster than waiting for the new member to discover them by trial-and-error over months.'));

children.push(L.h2('Month 1 (ongoing, async)'));

children.push(L.h3('1. Hold a brief retrospective'));
children.push(L.p('How: 15–30 minutes between the new member and the lead. What rules from User Preferences are not landing? What context keeps getting re-typed? Where is configuration drift starting?'));
children.push(L.p('Why: Templates that worked for the previous member may not work for this one. Catch the divergence early.'));

children.push(L.h3('2. Update the team\'s templates'));
children.push(L.p('How: Lead and new member jointly update the templates based on what was learned. Push the updated versions to source control. Roll out to other team members.'));
children.push(L.p('Why: A template that improves stays improved. A template that gets corrected in one head and not in source control degrades over time.'));

children.push(L.h3('3. Add any new anti-patterns observed'));
children.push(L.p('How: The new member adds any anti-patterns they observed (in themselves or in the documentation) to a running list. Lead reviews quarterly.'));
children.push(L.p('Why: The set of anti-patterns is not closed. Teams discover new ones as their tooling and workflows evolve.'));

children.push(L.pageBreak());

// ===== Section 8: Skills =====
children.push(L.h1('8. Skills — productivity boost and behavior fence'));

children.push(L.p('Skills sit alongside the three layers, not instead of them. User preferences cover identity and workflow; Projects cover domain context; CLAUDE.md covers per-repo specifics; Skills cover repeatable procedural tasks.'));

children.push(L.p('The conventional framing of skills is productivity-focused — encode a procedure once, reuse across chats. That framing is correct and worth doing. But this guide recommends a second framing that is more valuable in an enterprise context: skills as enforceable boundaries on sensitive workflows.'));

children.push(L.h2('What a skill actually is'));

children.push(L.p([
  L.plain('A skill is a directory containing a '),
  L.inlineCode('SKILL.md'),
  L.plain(' file (which Claude reads when the skill triggers) and any number of reference files (which load on demand, lazily). Skills trigger on keywords or task shapes — they are not always-on the way User Preferences and project instructions are.'),
]));

children.push(L.p('The triggering behavior is what makes skills powerful and different from projects: a skill only loads when the work matches it. This means you can have many skills available without any one of them inflating context for unrelated work.'));

children.push(L.h2('When to use a project vs. a skill'));

children.push(L.buildTable(
  ['Use a project when', 'Use a skill when'],
  [
    ['The context is broad — a whole domain', 'The context is procedural — a specific kind of task'],
    ['Should always be available inside the project', 'Should only trigger when relevant'],
    ['Is shared across many chat topics inside the domain', 'Is the same shape with different inputs each time'],
    ['Has no specific failure mode to fence against', 'Has specific failure modes — things you must not skip or do wrong'],
    ['Reference material fits in a few project knowledge files', 'Reference material benefits from lazy loading'],
  ],
  [4680, 4680],
));

children.push(L.h2('Skills as fences'));

children.push(L.p('Enterprises have a class of operations that need consistent guardrails regardless of who is invoking them: deploying to production, creating database users, accessing customer data, generating customer-facing artifacts. The cost of getting any of these wrong is high. The cost of writing the rules down once is low.'));

children.push(L.p('A skill is a natural home for those rules because it triggers on the relevant work. When a practitioner asks Claude to "deploy the new release," the deployment skill loads, and the rules in that skill apply — including the rules about what not to do. The fence is not a wall the practitioner has to remember to put up; it is a property of the work itself.'));

children.push(L.imageWithHeight('/home/claude/work/diagrams/05-skills-as-fences.png', 580, 320));
children.push(L.caption('Figure 8. Three example skills illustrating the fence pattern. Each specifies both what to do (allows) and what not to do (fences) for a class of tasks.'));

children.push(L.callout('Lesson learned',
  'The concrete trigger for "this needs to be a skill, not a project" is when you find common standards repeating across multiple projects, or when you need a verifiable boundary on what an agent may and may not do. Skills give you a concrete contract for both — what the agent is being asked to do, and what it is being asked not to do. They are particularly valuable around data access and security on sensitive workflows: a customer-data-handling skill can specify that anonymization is always applied before reference, that real names never appear in generated artifacts, and that schema discussion happens without specific customer engagement names. Those are rules a generic "be careful" instruction would not enforce reliably.',
  'lesson'));

children.push(L.h2('A starter pattern for a fence skill'));

children.push(L.p('A skill that fences a workflow needs three things:'));

children.push(L.numbered([L.bold('A clear trigger description. '), L.plain('What keywords or task shapes activate this skill. The trigger should be specific enough that the skill loads when it should and not when it should not.')]));
children.push(L.numbered([L.bold('A list of what the skill allows. '), L.plain('The helpful guidance, the procedure, the steps.')]));
children.push(L.numbered([L.bold('A list of what the skill forbids. '), L.plain('The fences. Each fence should be a concrete rule with a clear violation criterion.')]));

children.push(L.p('Example shape:'));

children.push(...L.code(`# customer-data-handling

description: When discussing or producing artifacts that involve customer data,
references, or engagement specifics.

## Triggers on
- "customer data", "customer engagement", "production data"
- Generating customer-facing deliverables
- Schema discussion that touches real customer scenarios

## Allowed
- Anonymized examples (replace real names with placeholders)
- Pattern-level discussion (techniques, not specifics)
- Schema reasoning over scrubbed structures

## Forbidden (fences)
- Including real customer names in any generated artifact
- Referencing specific engagement IDs, contract numbers, or financial figures
- Storing customer-identifying data in any committed file (CLAUDE.md, etc.)
- Using customer logos, screenshots, or branding in examples`));

children.push(L.h2('What skills do not give you'));

children.push(L.p('A skill is not a runtime sandbox. It does not prevent Claude from doing something out-of-scope at the system level. It is a contract — a set of rules the agent has agreed to follow, and a set of rules the practitioner can check against. Combined with appropriate access controls on the underlying systems (database users with the right scopes, file permissions that prevent overreach, network rules), skills are a strong layer in defense in depth. They are not, by themselves, a security boundary.'));

children.push(L.callout('Opinion',
  'The skills-as-fences pattern is, in this guide\'s view, under-emphasized in current public guidance about Claude. The dominant framing treats skills as productivity tools. That framing is correct but incomplete. For enterprises, the boundary-enforcement use case is arguably more valuable than the productivity use case — and the same mechanism does both.',
  'opinion'));

children.push(L.pageBreak());

}; // end module
