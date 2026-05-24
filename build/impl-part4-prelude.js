// Part 4-prelude: §1.5 out-of-scope (placed after §1)
module.exports = function(children, L) {
// ===== Insertion: §1.5 What's deliberately out of scope =====
// (Placed after §1 in the orchestrator.)
children.push(L.h1('1.5. What is deliberately out of scope'));

children.push(L.p('A position paper is more useful when it names what it is not going to cover. The set of things this document set deliberately leaves out, and why:'));

children.push(L.bullet([L.bold('Prompt-engineering tactics. '), L.plain('Zero-shot, few-shot, chain-of-thought, and the rest of the prompt-engineering body of knowledge are well covered elsewhere. The position this guide takes — that context engineering (the three layers) matters more than prompt wordsmithing — does not invalidate that work; it just operates at a different layer.')]));

children.push(L.bullet([L.bold('Domain-specific customizations. '), L.plain('Finance, healthcare, legal, and other regulated domains have legitimate needs that go beyond what this guide covers. The framework here is industry-agnostic on purpose. Your compliance team and your domain experts should layer on top of it, not be replaced by it.')]));

children.push(L.bullet([L.bold('Detailed Claude Code feature tutorials. '), L.plain('Claude Code ships fast. Features that exist in May 2026 may behave differently in November. Section 8.5 names the operational surface and the durable patterns; tactical depth on each feature belongs with Anthropic\'s living documentation.')]));

children.push(L.bullet([L.bold('Specific tool and connector recommendations. '), L.plain('"Connect Notion / Slack / Linear" advice ages poorly and depends on what your organization already runs. Section 9 covers the risk-stratification posture; the specific tool list is yours to build.')]));

children.push(L.bullet([L.bold('Performance and benchmark deep-dives. '), L.plain('Whether Opus 4.7 outperforms a competing model by 2.3 points on a specific benchmark is not actionable for the readers this paper is written for. The recommendations on model selection (Section 4) are based on the relative shape of the lineup, not the absolute numbers.')]));

children.push(L.bullet([L.bold('Multi-model orchestration. '), L.plain('Some publications recommend routing between Claude, GPT, and Gemini based on task type. This is genuinely useful at scale, and genuinely premature for most organizations. The case for sticking with one tool and configuring it well is stronger than the case for orchestrating three tools poorly.')]));

children.push(L.bullet([L.bold('Local / self-hosted alternatives. '), L.plain('Open models running on local infrastructure are a valid choice for some workloads. They are a different conversation than this one, with different trade-offs around capability, cost, and operational burden.')]));

children.push(L.p('If your work crosses into any of these areas, this guide is still a useful foundation — but you will need to bring additional documentation for the specific topic.'));

children.push(L.callout('Note',
  'The decision to keep this paper opinionated and narrow is itself a position. A 200-page comprehensive reference would cover all of the above and be read by nobody. A 50-page focused document gets read.',
  'note'));

children.push(L.pageBreak());

}; // end module
