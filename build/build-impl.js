// Implementation Guide build orchestrator.
// Each part module exports a function that appends Paragraphs/Tables to the given children array.
// We build in chunks to stay well under any single-turn output limits — this is itself one of the
// lessons learned (see §12 of the guide).
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType } = require('docx');
const L = require('./lib');

const AS_OF = 'September 2026';
const DOC_TITLE = 'Claude Best Practices — Implementation Guide';
const children = [];

// ===== Cover (kept here, small) =====
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 2400, after: 200 },
  children: [new TextRun({ text: 'Claude Best Practices', size: 60, bold: true, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 200 },
  children: [new TextRun({ text: 'Implementation Guide', size: 40, color: L.COLORS.heading })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 1200 },
  children: [new TextRun({ text: 'A practical handbook for setting up persistent context, governance, and durable habits', size: 24, italics: true, color: '555555' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 100 },
  children: [new TextRun({ text: `As of ${AS_OF}`, size: 22, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 100 },
  children: [new TextRun({ text: 'Part 3 of a three-document set', size: 20, color: '666666' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 600 },
  children: [new TextRun({ text: 'See also: Leadership Summary, Technical Lead Summary', size: 20, italics: true, color: '888888' })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'This document absorbs and supersedes the May 24, 2026 Claude setup guide.', size: 20, italics: true, color: '888888' })],
}));

// ===== Pull in each part, in final structural order =====
require('./impl-part1a')(children, L);           // §1
require('./impl-part4-prelude')(children, L);    // §1.5
require('./impl-part1b')(children, L);           // §2, §3, §4
require('./impl-part2')(children, L);            // §5, §6, §7, §8
require('./impl-part4-postlude')(children, L);   // §8.5
require('./impl-part4-steering')(children, L);    // §8.6, §8.7
require('./impl-part3a')(children, L);           // §9
require('./impl-part5a')(children, L);           // §9.5
require('./impl-part3b1')(children, L);          // §10
require('./impl-part5b')(children, L);           // §10.5
require('./impl-part3b2a')(children, L);         // §11, §12, §13, §14
require('./impl-part7-cowork')(children, L);     // §14.1
require('./impl-part3b2b')(children, L);         // §15
require('./impl-part6-versioning')(children, L); // §15.5, §15.6
require('./impl-part7-end')(children, L);        // §16 + Appendix B (glossary)
require('./impl-part6-appendix-a')(children, L); // Appendix A (note: comes after B for build simplicity)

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
  fs.writeFileSync('./Claude_Best_Practices_Implementation_Guide.docx', buf);
  console.log(`wrote Implementation Guide (${children.length} children)`);
});
