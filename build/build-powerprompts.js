// Builds the Power Prompts quick-reference docx — the fourth artifact in the set.
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType } = require('docx');
const L = require('./lib');

const AS_OF = 'September 2026';
const DOC_TITLE = 'Claude Best Practices — Power Prompts';
const children = [];

// ===== Cover =====
children.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: 2400, after: 200 },
  children: [new TextRun({ text: 'Claude Best Practices', size: 60, bold: true, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { after: 200 },
  children: [new TextRun({ text: 'Power Prompts — Quick Reference', size: 38, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { after: 1200 },
  children: [new TextRun({ text: 'A copy-paste companion to the Implementation Guide', size: 24, italics: true, color: '555555' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { after: 100 },
  children: [new TextRun({ text: `As of ${AS_OF}`, size: 22, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { after: 100 },
  children: [new TextRun({ text: 'Addendum to a four-document set', size: 20, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'See also: Leadership Summary, Technical Lead Summary, Implementation Guide', size: 20, italics: true, color: '888888' })],
}));

// ===== Intro =====
children.push(L.h1('Power Prompts'));
children.push(L.p('The body of the guide describes the techniques that matter as principles. This reference packages the six that practitioners reach for most often as ready-to-paste prompts. They are the in-chat layer of the three-layer model: the durable context lives in User Preferences, Projects, and CLAUDE.md, and these prompts are what you type once that context is in place.'));
children.push(L.p('Each prompt is a starting point, not a script. Adapt the bracketed fields. The value is the shape of the request, not the exact wording.'));

function promptBlock(title, when, body) {
  children.push(L.h2(title));
  children.push(L.p(when));
  children.push(...L.callout('Prompt', body, 'note'));
}

promptBlock('1. Clean-start handoff',
  'Use when a chat has grown long enough that context rot is a risk and the goal has shifted. Start a fresh chat and seed it with only what still matters, rather than dragging the whole prior conversation forward.',
  'I am starting a fresh chat because the previous one became long. Here is the compressed handoff. Goal: [one sentence]. Current state: [what has already been decided]. Relevant context: [only what still matters]. Constraints: [hard rules]. Output I want now: [name the deliverable and format]. Use only what is included here. If critical context is missing, ask me before proceeding.');

promptBlock('2. Goal, not steps',
  'Use for hard knowledge work where prescribing the method limits the result. Describe the destination and the quality bar; let the model choose the path. For simple mechanical tasks, the reverse is true — give the steps.',
  'Here is the goal: [goal]. Here is the context: [context]. Here is what a great answer must accomplish: [quality bar]. Choose the best method. Do not follow the order I gave if a better approach exists. Produce the final output first, then briefly explain the key decisions you made.');

promptBlock('3. Self-audit',
  'Use before trusting any output that carries downstream cost. The model can sound certain while being wrong; an explicit audit step turns it from a confident assistant into a reviewer of its own work.',
  'Audit your answer before I use it. Identify: unsupported claims; weak assumptions; missing edge cases; likely hallucinations; what would change your conclusion; and the three edits that would most improve this. Be direct. Do not reassure me.');

promptBlock('4. Anti-sycophancy',
  'Use when you need a real critique, not agreement. Asking "is this good?" tends to produce reassurance. Asking the model to argue against the work surfaces the weaknesses while they are still cheap to fix.',
  'Do not agree with me by default. Treat my premise as a hypothesis. Identify where it is strong, where it is weak, and what evidence would prove it wrong. Argue the strongest case against it. If you disagree, say so plainly and be specific. Do not soften the critique.');

promptBlock('5. Quote-first for long documents',
  'Use when working from uploaded documents where accuracy matters. Grounding the answer in extracted quotes before reasoning keeps the model close to the source and makes hallucinations easy to catch. This reflects Anthropic\'s own long-context guidance, which recommends grounding responses in quotes for long-document tasks.',
  'Use the uploaded documents. First, extract the exact quotes that matter for this question, each with its source name. Then answer using only those quotes as evidence. If the documents do not support a claim, say so clearly. Question: [your question]');

promptBlock('6. Five directions',
  'Use early in a problem, before committing to an approach. Forcing genuinely different options prevents the model from locking onto the first plausible path and gives you the shape of the solution space to choose from.',
  'Give me five meaningfully different approaches to this task. Not cosmetic variants — they should lead to different outcomes. For each, state the main tradeoff. Then recommend the one you would actually ship and explain why.');

// ===== Using these well =====
children.push(L.h2('Using these well'));
children.push(L.bullet('Reach for these at the in-chat layer only. If you are pasting the same context into every prompt, that context belongs in a layer (User Preferences, Project, or CLAUDE.md), not in the prompt.'));
children.push(L.bullet('Combine them. A hard task often wants goal-not-steps to produce the draft, then self-audit or anti-sycophancy to pressure-test it.'));
children.push(L.bullet('The self-audit and anti-sycophancy prompts reduce, but do not remove, the need for your own judgment. The first draft is yours to fix, not to ship.'));
children.push(L.bullet('None of these is a substitute for understanding the answer. Use the model to draft, compare, and critique; keep the accountability for the conclusion.'));

children.push(...L.callout('Note',
  'This quick-reference is licensed CC BY-NC-ND 4.0, the same as the rest of the set: share it with attribution, do not sell it, do not remix it into a derivative. If you want to adapt it, take the ideas and write your own.',
  'note'));

// ===== Build =====
const doc = new Document({
  styles: L.STYLES_CONFIG,
  numbering: L.NUMBERING_CONFIG,
  sections: [{
    properties: L.PAGE_PROPS,
    footers: { default: L.makeFooter(DOC_TITLE, AS_OF) },
    children,
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('./Claude_Best_Practices_Power_Prompts.docx', buf);
  console.log('wrote Power Prompts');
});
