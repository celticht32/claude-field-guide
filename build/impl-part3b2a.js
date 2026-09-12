// Part 3b2a: Sections 11-14
module.exports = function(children, L) {
// ===== Section 11: Disaster scenarios =====
children.push(L.h1('11. Disaster scenarios — what to do when Claude is wrong'));

children.push(L.p('Models hallucinate. They confidently produce wrong answers. They miss context. They fabricate citations. None of this is news, but a team that has not internalized the consequences will eventually ship something wrong. This section names the failure modes and what to do about them.'));

children.push(L.h2('The core posture'));

children.push(L.p('Treat AI output as a draft requiring review, not an authority. This is the single most important habit. A pull request from Claude gets the same review as a pull request from a junior engineer — actually, more review, because Claude does not know what it does not know.'));

children.push(L.h2('Define review gates for high-stakes work'));

children.push(L.p('Some categories of work should not ship without an explicit human review step:'));

children.push(L.bullet('Production deployments and database changes.'));
children.push(L.bullet('Customer-facing artifacts (emails, contracts, public-facing docs).'));
children.push(L.bullet('Financial calculations and reports.'));
children.push(L.bullet('Security-sensitive code (auth, crypto, access control).'));
children.push(L.bullet('Anything regulated.'));

children.push(L.p('The skill pattern in §8 is a clean way to enforce these gates — a skill can be authored to require explicit confirmation before the high-risk step.'));

children.push(L.h2('Hallucination patterns and their detection'));

children.push(...L.buildTable(
  ['Pattern', 'How to detect', 'What to do'],
  [
    ['Fabricated citation or reference', 'Source cannot be found, or does not contain the claimed content', 'Discard the claim. Ask Claude to re-search and cite properly.'],
    ['Plausible-sounding but wrong technical fact', 'Verification against current docs disagrees', 'Discard, correct, and consider whether the rule "verify version-sensitive facts" needs reinforcing.'],
    ['Confident answer in an area Claude should not know', 'The topic is highly specific (your internal system, an obscure API)', 'Treat as suspect by default. Demand sources.'],
    ['Drift mid-conversation', 'Later turns contradict earlier ones', 'Likely compaction. Start a new chat; see §3.3 on CLAUDE.md surviving compaction.'],
    ['Subtle wrong answer in a long deliverable', 'You spot it on review', 'This is exactly why review gates exist. Do not skip them.'],
  ],
  [2600, 3600, 3160],
));

children.push(L.h2('When Claude says it cannot do something it can'));

children.push(L.p('A well-documented failure mode: Claude refuses or denies a capability it actually has. Most common forms:'));

children.push(L.bullet('"I cannot create Word documents." (Claude can produce docx files.)'));
children.push(L.bullet('"I do not have access to web search." (Claude has search in most surfaces.)'));
children.push(L.bullet('"I cannot remember past conversations." (Claude has past-chat search in most surfaces.)'));
children.push(L.bullet('"I cannot read this file." (Often the file is in context and just needs to be referenced.)'));

children.push(L.p('The User Preferences template included with this guide has an explicit "do not underestimate your capabilities" section to head off these denials. If a denial happens anyway, push back: "you can do this, please use the file-creation tools" or "please search the web for this." The denial almost always evaporates once challenged.'));

children.push(...L.callout('Lesson learned',
  'A prior version of Claude told a user "I can\'t directly create or export Word documents" and offered a copy-paste workaround. The capability denial cost a full round-trip and undermined trust before the user pushed back. After adding the capabilities reminder to User Preferences, the pattern stopped. The takeaway is broader than docx: when Claude claims a capability limit, verify the claim before accepting it.',
  'lesson'));

children.push(L.h2('Catching hallucinations at the source'));

children.push(L.p('If Claude cites a source, the citation should be verifiable. If it quotes a fact you cannot find independently, treat the fact as suspect. This is especially important when:'));

children.push(L.bullet('The fact is version-sensitive (a software version, a price, a feature).'));
children.push(L.bullet('The fact is regulatory or compliance-related.'));
children.push(L.bullet('The fact will be acted on, not just read.'));
children.push(L.bullet('The fact will appear in a customer-facing or external deliverable.'));

children.push(...L.callout('Lesson learned',
  'A specific pattern observed: when a model has been told "do not guess, ask clarifying questions" and the practitioner provides a complex prompt, the model sometimes still produces a large deliverable based on its best interpretation. The cost of asking is much smaller than the cost of throwing away a wrong deliverable. The mitigation is to make the rule firm and to be willing to stop and back up when the rule was not followed.',
  'lesson'));


// ===== Section 12: Output truncation — the named failure mode =====
children.push(L.h1('12. Output truncation that looks like a timeout'));

children.push(L.p('This section exists because a specific failure mode was observed often enough to warrant naming. It is easily misdiagnosed — the symptom looks like a network problem, the actual cause is something else, and the fix is different.'));

children.push(L.h2('The pattern'));

children.push(L.p('When Claude is generating a long response — a large document, a long code file, a long structured data block — it can hit a maximum output length for a single turn. When that happens:'));

children.push(L.bullet('The response stops abruptly, often mid-sentence, mid-string, mid-table, or mid-code-block.'));
children.push(L.bullet('There is no clear error message saying "output too long." The completion just ends.'));
children.push(L.bullet('From the user\'s side, this looks like a timeout, a network glitch, or a tool failure.'));
children.push(L.bullet('From a tool-call perspective, the tool call never completes properly — the file on disk is broken, the structured data is malformed, or the response is half-finished.'));

children.push(L.h2('Why this is so easy to misdiagnose'));

children.push(L.p('The natural reaction to an apparent timeout is to retry. But the underlying cause is not transient — it is a length limit that the same prompt will hit again. Retrying without changing the approach leads to the same failure, which feels like a flaky system rather than a hard limit. Users in this loop frequently spend significant time before figuring out that the right question to ask is "did the output actually finish?"'));

children.push(L.h2('How to detect it'));

children.push(L.p('Look for any of these signals in the response:'));

children.push(L.bullet('A sentence that ends without a period.'));
children.push(L.bullet('A code block, table, or list that does not close properly.'));
children.push(L.bullet('A function call or structured output that ends mid-argument.'));
children.push(L.bullet('A generated file (especially a docx or pptx) that fails to validate, with an error pointing to the end of the file.'));
children.push(L.bullet('A response that simply ends without a summary or closing line.'));

children.push(L.h2('What to do when it happens'));

children.push(L.p('Three steps, in order:'));

children.push(L.numbered([
  L.bold('Confirm it. '),
  L.plain('Ask Claude directly: "Was your previous response complete, or was it truncated?" Claude can check by inspecting the structure of its own output. If truncated, proceed.'),
]));
children.push(L.numbered([
  L.bold('Resume in pieces. '),
  L.plain('Ask Claude to continue from a specific point: "Continue from the line that started with X, and produce only the next 200 lines, then stop." This is more reliable than "continue where you left off," which gives Claude too much rope.'),
]));
children.push(L.bullet([
  L.bold('Split the build. '),
  L.plain('If the failure happens often on the same task, the work is structurally too large for one turn. Split it into pieces deliberately: build the deliverable in chunks of obvious boundaries (sections of a document, modules of code), with each chunk in its own turn.'),
]));

children.push(L.h2('How to prevent it in the first place'));

children.push(L.p('When you are about to ask Claude for a large deliverable, prevent the failure rather than reacting to it:'));

children.push(L.bullet([L.bold('Tell Claude the size up front. '), L.plain('"This will be a ~30-page document. Please plan to build it in sections so we do not hit output limits."')]));
children.push(L.bullet([L.bold('Ask for the outline first. '), L.plain('Build the structure as a plain list before producing any content. The outline is small, fits in one turn, and lets you confirm the structure before committing.')]));
children.push(L.bullet([L.bold('Generate document-by-document or section-by-section. '), L.plain('Especially for multi-document deliverables, treat each document as its own turn or its own chunk.')]));
children.push(L.bullet([L.bold('For generated files, validate immediately. '), L.plain('When Claude builds a docx, pptx, or pdf, run validation right after. A validation failure points at the failure mode reliably.')]));

children.push(...L.callout('Lesson learned',
  'This guide itself was built using the chunked-output approach after an earlier attempt failed mid-build. A single tool call to write the full Implementation Guide script truncated partway through a table cell. The file written to disk was syntactically broken JavaScript with no closing braces. It looked like a network failure or a tool timeout. It was neither — it was the output-length limit on a single turn. The fix was to split the build into three orchestrated parts (introduction + setup, governance + skills, MCP + cost + disasters + close), each well within a single-turn limit. The same script structure is the right pattern for any large deliverable: split by section, build in chunks, pack at the end.',
  'lesson'));

children.push(...L.callout('Watch out',
  'This is the failure mode most commonly mistaken for a transient problem. The symptom looks like a timeout. The cause is a hard limit. Retrying without changing the approach reproduces the failure. If you ever find yourself retrying the same long generation more than twice, stop and ask whether the output was truncated rather than failed.',
  'warning'));


// ===== Section 13: Troubleshooting =====
children.push(L.h1('13. When something does not work — troubleshooting'));

children.push(L.p('Failure modes you are most likely to hit, and what to do about each.'));

children.push(L.h2('Claude is not following a rule from my User Preferences'));

children.push(L.p('Three likely causes, in rough order of frequency:'));

children.push(L.bullet([L.bold('The chat is inside a project whose instructions contradict the rule. '), L.plain('Project instructions override user preferences (see Section 2). Check the project\'s instructions and either remove the conflict or accept that the project is intentionally different.')]));
children.push(L.bullet([L.bold('The rule is too soft or too far down. '), L.plain('Wording matters. "I prefer concise responses" gets ignored more often than "Default to concise. Expand only when I ask \'go deeper.\'" If a rule is not landing, sharpen the wording or move it to the top of the section.')]));
children.push(L.bullet([L.bold('The rule is being asked to do too much. '), L.plain('If you have ten rules under "how I want you to work," any individual one gets diluted. Trim the list to the rules that actually matter.')]));

children.push(L.h2('A project\'s instructions are being ignored'));

children.push(L.bullet([L.bold('Confirm the chat is actually inside the project. '), L.plain('The project name should appear in the breadcrumb at the top of the chat. If it does not, you started the chat from the wrong place.')]));
children.push(L.bullet([L.bold('Check instruction length. '), L.plain('If project instructions have grown past ~1000 words, signal-to-noise drops. Trim to the essentials; move long reference material into knowledge files (the lazy-loading pattern in Section 3.2).')]));
children.push(L.bullet([L.bold('Test with a clean chat. '), L.plain('Long chats can drift after compaction. Start a new chat in the same project; if it works there, the issue was chat length.')]));

children.push(L.h2('Claude Code is not reading CLAUDE.md'));

children.push(L.bullet([L.bold('Are you in the repo root? '), L.plain('Claude Code looks for CLAUDE.md in the current working directory. If you started it from a subdirectory, it will not find a CLAUDE.md at the repo root.')]));
children.push(L.bullet([L.bold('Is the file actually committed? '), L.plain('Check with git status and ls CLAUDE.md.')]));
children.push(L.bullet([L.bold('Did the session start before the file existed? '), L.plain('Claude Code reads CLAUDE.md on session start. If you added the file after launching, restart the session.')]));
children.push(L.bullet([L.bold('Is the filename exact? '), L.plain('Case-sensitive. Claude.md or claude.md will not be read; it must be CLAUDE.md.')]));

children.push(L.h2('Claude keeps asking me to clarify things it should know'));

children.push(L.p('This usually means context that should be in a layer is missing. Diagnose with one question: "Where would this context live if I never wanted to type it again?" Then put it there. The decision tree in Section 2 helps. Common culprits: a domain fact that belongs in the project but is not there yet; a repo convention that belongs in CLAUDE.md but the repo does not have one yet.'));

children.push(L.h2('Claude keeps suggesting a higher tier when I want the default (or vice versa)'));

children.push(L.p('The User Preferences template already includes "do not suggest the switch unless the task is genuinely heavyweight-class." If suggestions are still happening, the assistant is judging the task differently than you are. Two options:'));

children.push(L.bullet([L.bold('If you agree the task is hard: '), L.plain('switch models.')]));
children.push(L.bullet([L.bold('If you do not: '), L.plain('tell it once, in chat, "the default tier is fine for this — stop suggesting a higher one." If it happens across many chats, sharpen the preference rule.')]));

children.push(L.h2('Responses are getting cut off or hitting message limits faster than expected'));

children.push(L.p('On individual plans, message limits scale with the tier (the heavyweight uses your quota faster than the balanced default, which uses it faster than the lightweight). If you are hitting limits more often than you used to:'));

children.push(L.bullet('Check which model you are on. The model picker is in the composer.'));
children.push(L.bullet('If you are on the heavyweight tier by default, switch back to the balanced default for routine work.'));
children.push(L.bullet('If responses are unusually long, the User Preferences rule for concise responses may not be landing — re-check the wording.'));

children.push(L.h2('The generated document looks broken in Google Docs but renders fine in LibreOffice'));

children.push(L.p('docx files that look right in one viewer do not always look right in another. Different viewers tolerate different page-break, numbering, and table behaviors. The remediation:'));

children.push(L.bullet([L.bold('Validate in the viewer that matters. '), L.plain('Whatever viewer the final deliverable will be opened in is the one you have to test against. The PDF preview is not enough.')]));
children.push(L.bullet([L.bold('Watch for blank-page renderings. '), L.plain('A page that renders correctly in LibreOffice but blank in Google Docs usually means a page-break / numbering / table interaction that one viewer tolerates and another does not.')]));
children.push(L.bullet([L.bold('Apply the H3+ convention. '), L.plain('Deep headings (H3, H4, H5) sometimes render inconsistently. The User Preferences template includes a rule to render H3+ as bold sized-up normal text instead. That convention exists specifically because cross-viewer rendering for deep headings is unreliable.')]));

children.push(...L.callout('Lesson learned',
  'This is a case where a Claude-usage rule and a workflow rule converge. As a Claude-usage rule: always tell Claude what viewer you will use to inspect the output, so it can validate against that viewer specifically. As a workflow rule: when generating documents with Claude, run them through your target viewer before considering the work done. Skipping that step has cost real time on real deliverables; checking it adds two minutes. For someone just starting with Claude, this is one of the failure modes you would not know to ask about until you hit it — which is exactly why it needs to be on the list.',
  'lesson'));

children.push(L.h2('I edited a project\'s instructions and the running chat did not pick it up'));

children.push(L.p('Project instructions are loaded at the start of a chat. If you edit them mid-chat, the running chat keeps the old instructions. Open a new chat in the project to pick up the updated instructions.'));

children.push(L.h2('A long generation appears to time out repeatedly'));

children.push(L.p('See Section 12 — this is the output-truncation failure mode and is not actually a timeout. Stop, confirm whether the output was actually complete, and split the generation into chunks if it is too large for a single turn.'));

// ===== 13.5: Techniques that pay off =====
children.push(L.h1('13.5. Techniques that pay off'));

children.push(L.p('Most of this section has been about what to do when something is wrong. This sub-section is the opposite: three concrete moves that consistently produce better results, less expensively, even when nothing is broken. Each of these is small. The aggregate effect is large.'));

children.push(L.h2('Edit, do not stack'));

children.push(L.p('When Claude produces something off-target, scroll up, edit the original prompt, and regenerate. Do not send a correction message. The reasoning is that editing replaces the bad context with a sharper version; sending a correction layers more context on top of the bad first try, which often leaves Claude trying to reconcile two framings of the same problem.'));

children.push(L.p('Practical example. Suppose you asked for "a quick summary of the meeting" and got back a five-paragraph essay with headers. The instinct is to type "shorter, no headers, just three bullets." The better move is to scroll up, edit the original to "Summarize this meeting in three bullets, no headers, under 100 words," and regenerate. The regenerated version is almost always cleaner than the corrected one. The cost is one extra mouse movement; the gain is a noticeably better output and fewer tokens spent.'));

children.push(L.p('This technique compounds with the User Preferences and the project context. The edited prompt re-enters the chat with the full layered context loaded fresh; the corrected prompt enters with the bad first attempt also still in scope.'));

children.push(L.h2('Batch related requests'));

children.push(L.p('"Summarize this document, then list three follow-up questions, then suggest one place where the argument is weakest" works better in a single prompt than as three sequential prompts. Claude reads the document once. The three outputs are coherent with each other because they were produced from the same reading. And the token cost is closer to one read of the document than to three.'));

children.push(L.p('The pattern works for any group of related but distinct asks: code review followed by test suggestions followed by a refactor proposal; meeting notes followed by action items followed by a status-update draft; a draft followed by a list of weak spots followed by alternative phrasings for each weak spot.'));

children.push(L.p('The pattern does not work when the second request depends on a decision you want to make based on the first request. In those cases, sequential is correct. The rule of thumb: if you would do all the steps regardless of the outcome of any one of them, batch them.'));

children.push(L.h2('Targeted edits only'));

children.push(L.p('Do not paste five hundred lines of code when forty lines are broken. Do not paste the whole document when one paragraph needs work. The reason is not just token cost — it is attention. When you give Claude the whole artifact, the attention spreads across the whole artifact. When you give Claude the broken part, the attention concentrates.'));

children.push(L.p('Concrete phrasings that work:'));

children.push(L.bullet('"Fix this function only. Here is the function plus the test that is failing. Do not touch the rest of the file."'));
children.push(L.bullet('"Tighten just the opening paragraph. The rest of the document is fine."'));
children.push(L.bullet('"Replace the error-handling block in this snippet. Everything outside the block stays as-is."'));
children.push(L.bullet('"Rewrite this one bullet to be more specific. Match the voice of the bullets around it."'));

children.push(L.p('The cost of this technique is the small overhead of extracting the relevant chunk before pasting. The gain is meaningfully better edits and the discipline of forcing yourself to identify what is actually broken — which is often the harder part of the work anyway.'));

children.push(...L.callout('Lesson learned',
  'These three techniques look small individually. Practitioners who adopt all three at once report that the texture of their work with Claude changes — fewer dead ends, less correction churn, more first-pass acceptance. The compounding effect is real. Worth introducing to a new team member in Week 1 of the onboarding checklist (Section 7), alongside the structural setup.',
  'lesson'));


// ===== Closing: package contents, rollout, caveats =====
children.push(L.h1('14. What is in this package'));

children.push(L.p('The deliverable bundles this guide together with seven template files and the two companion documents. The templates stay as plain Markdown intentionally — you paste their raw text into claude.ai settings fields, project instructions fields, and repo files. A docx wrapper around them would just get in the way of that copy-paste.'));

children.push(...L.code(`claude-field-guide/
├── Claude_Best_Practices_Leadership_Summary.docx           ← Part 1
├── Claude_Best_Practices_Technical_Lead_Summary.docx       ← Part 2
├── Claude_Best_Practices_Implementation_Guide.docx         ← Part 3 (this document)
├── Claude_Best_Practices_Power_Prompts.docx                ← Addendum (quick reference)
└── templates/
    ├── 01-user-preferences.md                              ← Settings → Profile (Layer 1)
    ├── 02-project-instructions-engineering.md              ← into an "Engineering" project
    ├── 03-project-instructions-customer-work.md            ← into a "Customer work" project
    ├── 04-project-instructions-personal.md                 ← into a "Personal" project (optional)
    ├── 05-claude-md-repo-example.md                        ← rename to CLAUDE.md, commit
    ├── 05-repo-config-template.md                          ← repo-config reference
    ├── 06-skill-authoring-reference.md                     ← verified skill-authoring rules
    ├── 07-state-file-template.md                           ← running-state / checkpoint file
    └── 08-decision-registry-template.md                    ← decision registry`));

children.push(L.h2('Suggested rollout order'));

children.push(L.p('If you want to phase this in instead of doing it all at once:'));

children.push(L.numbered([L.bold('Today (5 minutes): '), L.plain('paste 01-user-preferences.md into Settings → Profile. This alone gets you the "do not guess, ask questions" rule, the licensing convention, the docx formatting rule, the "default to the balanced tier, default to concise, stop when done" rules, and the capability reminders so Claude does not claim it cannot make a Word doc — all on every chat.')]));
children.push(L.numbered([L.bold('Today (15 minutes): '), L.plain('create the Software engineering project (or your team\'s equivalent) and paste in the matching instructions. Start your next domain-specific chat inside it.')]));
children.push(L.numbered([L.bold('This week: '), L.plain('commit the three CLAUDE.md files to their repos. Next Claude Code session in any of them picks up the context automatically.')]));
children.push(L.numbered([L.bold('When convenient: '), L.plain('create the customer-work project, and a personal project if you want one.')]));
children.push(L.bullet([L.bold('Within the first month: '), L.plain('walk through the data-classification matrix (Section 5) with the team, socialize the anti-patterns (Section 6), and identify the first one or two workflows worth turning into fence skills (Section 8).')]));

children.push(L.h2('What is NOT covered by this package'));

children.push(L.p('The three layers cover most of how you interact with Claude — but not all of it. This section maps the rest of the surface area.'));

children.push(L.h3('One-off chats, no project'));
children.push(L.p('If you start a chat from "New chat" at the top of the sidebar without selecting a project, that chat gets Layer 1 (User Preferences) only. For these chats, the round-trip-reducing move is the start-of-task pattern: lead with Task / Constraints / Done when.'));

children.push(L.h3('Search and reference past chats'));
children.push(L.p('A claude.ai feature you toggle in Settings → Feature preview. When on, Claude can search your past conversations across all projects. Your User Preferences already tell Claude to search past chats before claiming no context — worth confirming the feature is on.'));

children.push(L.h3('Anthropic\'s other products'));
children.push(L.p('Worth knowing they exist:'));
children.push(L.bullet([L.bold('Claude for Chrome '), L.plain('— browser extension; a browsing agent.')]));
children.push(L.bullet([L.bold('Claude for Excel and Claude for PowerPoint '), L.plain('— Office app integrations.')]));
children.push(L.bullet([L.bold('Cowork '), L.plain('— desktop tool for non-developer task automation.')]));

children.push(L.p('None of these change how the three layers work. The User Preferences (Layer 1) follow you in, since they are tied to your Anthropic account.'));

children.push(L.h2('Caveats to know'));

children.push(L.p('Three honest notes so you do not get surprised:'));

children.push(...L.callout('Note',
  'The specific technical facts listed in the project instructions (version deltas, default settings, hardware requirements, and the like) come from past chats with the assistant, not from a fresh check of each vendor\'s documentation on the day of this writing. They were accurate as of those chats. Worth a quick sanity-check against current vendor documentation before committing the project instructions, in case anything has shifted.',
  'note'));

children.push(...L.callout('Note',
  'The example CLAUDE.md templates encode specific landmines from a real debugging history (serialization bugs, mocking-framework gotchas, and similar). Those are real because the assistant helped debug them — but if the underlying code has since been refactored, the notes might be obsolete. Adjust if needed.',
  'note'));

children.push(...L.callout('Note',
  'Project-instruction length is a tradeoff. Each project\'s instructions load on every chat in that project, and longer means more tokens per turn. The templates were kept under ~650 words for that reason. If you find a project\'s instructions too thin, lengthen them; if the assistant is ignoring parts, shorten and sharpen.',
  'note'));


}; // end module
