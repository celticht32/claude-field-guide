// Part 7-cowork: §14.1 Cowork (inserted after §14)
module.exports = function(children, L) {
// ===== §14 addition: Cowork =====
// (Inserted after the existing "Anthropic's other products" bullets.)
children.push(L.h2('14.1. A note on Claude Cowork'));

children.push(L.p('Cowork is Anthropic\'s desktop agent for non-developer knowledge work — analysts, lawyers, account executives, marketers, and the rest. It reads local files and folders, connects to apps like Slack and Google Drive, and operates in the browser. The same three-layer model applies: User Preferences load there too, and Cowork is the surface where many of the lessons in this guide (model selection, anti-patterns, data classification, the "be specific about your domain" rule) extend beyond engineering teams.'));

children.push(L.p('Cowork is worth knowing about for two reasons. First, if Claude adoption is spreading beyond an engineering team in your organization, Cowork is where the non-engineers will land — and they should land with the same three-layer foundation you are setting up for engineering. Second, Cowork brings document editing into the Claude workflow more naturally than the chat interface does, which may shift where some workflows live.'));

children.push(L.p('This guide does not cover Cowork in depth — it is a fast-moving surface and the specifics will age. The structural rules in this guide apply to Cowork as they apply to claude.ai. The data-classification matrix (Section 5) is particularly relevant: Cowork\'s local-file access expands the surface where sensitive data can leak into context, and the matrix is the right starting point for thinking about that.'));

children.push(L.callout('Note',
  'If your team is rolling out Cowork alongside (or instead of) Claude Code, the User Preferences template from this guide is still the right starting point. The other layers may need adaptation — Projects work the same way; the "CLAUDE.md" equivalent for Cowork is whatever local-file conventions you adopt.',
  'note'));

children.push(L.pageBreak());

}; // end module
