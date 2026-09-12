// Part 5b: §10.5 measurement (placed inside §10, before §11 — append after §10 body)
module.exports = function(children, L) {
// ===== §10 addition: Measurement subsection =====
// (This gets appended to the cost & usage governance section.)
children.push(L.h2('10.5. How to tell whether this is working'));

children.push(L.p('A team that has adopted the three-layer model and the governance posture is in better shape than a team that has not — but how do you know it is actually working? Five signals are worth watching. None of them require a dashboard; a brief monthly review is enough.'));

children.push(L.h3('Round-trip count per task'));
children.push(L.p('The biggest lever the three-layer model pulls is reducing the number of back-and-forth turns required to get from a prompt to a useful answer. Before adoption, a typical task takes 4–7 turns (clarifying questions, scope corrections, re-framing). After adoption, the same task should take 1–3 turns. If your team is still spending most chats in the "clarify and correct" phase, the layers are not loading the right context.'));

children.push(L.p([
  L.italic('How to measure: '),
  L.plain('informal. Ask team members at a retrospective: "for the work you do most often, how many turns does it take?" If the number has not dropped, find out why.'),
]));

children.push(L.h3('Same context not being re-typed'));
children.push(L.p('If a team member is typing the same paragraph of context into multiple chats, a layer is empty or wrong. The "three-times rule" applies: if anyone has typed the same thing three times this month, it belongs in a layer.'));

children.push(L.p([L.italic('How to measure: '), L.plain('observe. Pair with a team member for an hour and watch what they type at the start of chats.')]));

children.push(L.h3('Default model choice'));
children.push(L.p('Where is the team defaulting? If everyone is on the heavyweight tier regardless of task, you are paying a quota tax. If everyone is on the lightweight tier regardless of task, you are leaving capability on the table. The right default is the balanced tier for most work, with explicit deviations for clear-signal cases.'));

children.push(L.p([L.italic('How to measure: '), L.plain('on Team/Enterprise, the usage dashboard exposes this. On individual plans, ask.')]));

children.push(L.h3('New-chat-into-the-right-project rate'));
children.push(L.p('Chats started from the global "+ New chat" button get no project context. Chats started from inside a project do. If team members are routinely starting chats outside any project, the project setup is not paying off — either the projects are not useful, or the workflow is not making it natural to enter through them.'));

children.push(L.p([L.italic('How to measure: '), L.plain('observe and ask. The fix is usually pinning the project to the sidebar or documenting "always enter through the project."')]));

children.push(L.h3('Anti-patterns observed and named'));
children.push(L.p('Are team members recognizing anti-patterns when they happen? The signal of healthy adoption is people saying things like "I just hit that \'trailing-offers turn into busywork\' pattern" — not because they read the doc once, but because the pattern has a name and the name is sticky.'));

children.push(L.p([L.italic('How to measure: '), L.plain('listen. If the anti-patterns from Section 6 are being referenced by name in conversation, adoption is working. If they are not, they are not.')]));

children.push(L.h2('When the signals show trouble'));

children.push(L.p('Three common failure modes and their fixes:'));

children.push(...L.buildTable(
  ['Signal', 'Likely cause', 'Fix'],
  [
    ['Round-trips still high after a month', 'Layers are too short, too long, or wrong', 'Pair with the team member and review the layer setup together. Often the User Preferences are missing the "ask before guessing" rule or are stuffed with domain context that belongs elsewhere.'],
    ['Team defaulting to a higher tier when the balanced default would do', 'No explicit rule about tier choice', 'Add an explicit rule to User Preferences. A line like "Default to the balanced tier; reach up only when the work needs it" works.'],
    ['Project context being re-typed in chat', 'Either the project does not have the context, or the team member is not starting chats inside the project', 'Investigate which one. The fix differs.'],
  ],
  [2680, 2480, 4200],
));

children.push(...L.callout('Opinion',
  'Measurement here is qualitative. A team obsessing over precise round-trip metrics will optimize for the metric and miss the point — which is that work feels different when the layers are right. Trust the qualitative signal. If the team says it feels better, it is. If it does not, the layers need work.',
  'opinion'));


}; // end module
