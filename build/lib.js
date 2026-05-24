// Shared helpers for Claude Best Practices doc set.
const {
  Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  PageNumber, PageBreak, ImageRun, TabStopType, TabStopPosition
} = require('docx');
const fs = require('fs');

// Brand-ish colors used consistently across docs.
const COLORS = {
  heading: '1F3A5F',     // dark navy for H1/H2
  rule: '2E75B6',        // blue rule under H1
  tableHead: 'D5E8F0',   // light blue table header
  callout: 'FFF4E1',     // soft yellow for callouts
  calloutBorder: 'D49B3F',
  warning: 'FBE5E5',     // soft red
  warningBorder: 'C23B22',
  contested: 'EEE5F8',   // soft purple for "contested recommendation"
  contestedBorder: '6B3FA0',
  lesson: 'E6F2E6',      // soft green for "lesson learned"
  lessonBorder: '3F7B3F',
  opinion: 'F0F0F0',     // soft grey for opinion callouts
  opinionBorder: '666666',
  code: 'F5F5F5',
};

const border1 = (color = 'CCCCCC') => ({ style: BorderStyle.SINGLE, size: 4, color });
const borders = (color = 'CCCCCC') => ({
  top: border1(color), bottom: border1(color), left: border1(color), right: border1(color),
});

// Paragraph helpers.
function _toRun(c) {
  if (c instanceof TextRun) return c;
  if (typeof c === 'string') return new TextRun(c);
  // assume it's a TextRun options object
  return new TextRun(c);
}

function p(textOrChildren, opts = {}) {
  const children = Array.isArray(textOrChildren)
    ? textOrChildren.map(_toRun)
    : [_toRun(textOrChildren)];
  return new Paragraph({
    children,
    spacing: { after: 120, ...(opts.spacing || {}) },
    ...opts.props,
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, color: COLORS.heading })],
    spacing: { before: 280, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: COLORS.rule, space: 4 } },
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, color: COLORS.heading })],
    spacing: { before: 220, after: 140 },
  });
}

// H3+ rendered as bold sized-up normal text per user preferences.
function h3(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 26 })],
    spacing: { before: 160, after: 100 },
  });
}

function h4(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 24 })],
    spacing: { before: 140, after: 80 },
  });
}

function bullet(textOrChildren, level = 0) {
  const children = Array.isArray(textOrChildren)
    ? textOrChildren.map(_toRun)
    : [_toRun(textOrChildren)];
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    children,
    spacing: { after: 80 },
  });
}

function numbered(textOrChildren, level = 0) {
  const children = Array.isArray(textOrChildren)
    ? textOrChildren.map(_toRun)
    : [_toRun(textOrChildren)];
  return new Paragraph({
    numbering: { reference: 'numbers', level },
    children,
    spacing: { after: 80 },
  });
}

function code(text) {
  // Monospace block. Handle multi-line by splitting into separate paragraphs.
  const lines = text.split('\n');
  return lines.map((line, idx) => new Paragraph({
    children: [new TextRun({ text: line, font: 'Courier New', size: 20 })],
    spacing: { after: idx === lines.length - 1 ? 120 : 0 },
    shading: { type: ShadingType.CLEAR, fill: COLORS.code },
  }));
}

function bold(text) { return new TextRun({ text, bold: true }); }
function italic(text) { return new TextRun({ text, italics: true }); }
function plain(text) { return new TextRun(text); }
function inlineCode(text) { return new TextRun({ text, font: 'Courier New', size: 20 }); }

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

// Tables.
function tableCell(content, opts = {}) {
  const children = Array.isArray(content) ? content : [
    typeof content === 'string' ? new Paragraph({ children: [new TextRun(content)] }) : content
  ];
  return new TableCell({
    borders: borders(opts.borderColor || 'CCCCCC'),
    width: { size: opts.width, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children,
  });
}

function buildTable(headers, rows, columnWidths) {
  const totalWidth = columnWidths.reduce((a, b) => a + b, 0);
  const headerRow = new TableRow({
    children: headers.map((h, i) => tableCell(
      new Paragraph({ children: [new TextRun({ text: h, bold: true })] }),
      { width: columnWidths[i], fill: COLORS.tableHead }
    )),
  });
  const bodyRows = rows.map(row => new TableRow({
    children: row.map((cellContent, i) => tableCell(
      typeof cellContent === 'string'
        ? new Paragraph({ children: [new TextRun(cellContent)], spacing: { after: 0 } })
        : cellContent,
      { width: columnWidths[i] }
    )),
  }));
  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths,
    rows: [headerRow, ...bodyRows],
  });
}

// Callout box (single-cell table with a coloured fill).
function callout(label, body, type = 'lesson') {
  const colorMap = {
    lesson:    { fill: COLORS.lesson,    border: COLORS.lessonBorder,    labelText: 'Lesson learned' },
    contested: { fill: COLORS.contested, border: COLORS.contestedBorder, labelText: 'Contested recommendation' },
    opinion:   { fill: COLORS.opinion,   border: COLORS.opinionBorder,   labelText: 'Opinion' },
    warning:   { fill: COLORS.warning,   border: COLORS.warningBorder,   labelText: 'Watch out' },
    note:      { fill: COLORS.callout,   border: COLORS.calloutBorder,   labelText: 'Note' },
  };
  const c = colorMap[type] || colorMap.note;
  const labelToUse = label || c.labelText;

  const bodyParas = Array.isArray(body) ? body : [body];
  const cellChildren = [
    new Paragraph({
      children: [new TextRun({ text: labelToUse, bold: true, color: c.border })],
      spacing: { after: 80 },
    }),
    ...bodyParas.map(b => {
      if (b instanceof Paragraph) return b;
      if (typeof b === 'string') {
        return new Paragraph({ children: [new TextRun(b)], spacing: { after: 60 } });
      }
      return new Paragraph({ children: [b], spacing: { after: 60 } });
    }),
  ];

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        borders: {
          top: { style: BorderStyle.SINGLE, size: 8, color: c.border },
          bottom: { style: BorderStyle.SINGLE, size: 8, color: c.border },
          left: { style: BorderStyle.SINGLE, size: 24, color: c.border },
          right: { style: BorderStyle.SINGLE, size: 4, color: c.border },
        },
        width: { size: 9360, type: WidthType.DXA },
        shading: { fill: c.fill, type: ShadingType.CLEAR },
        margins: { top: 160, bottom: 160, left: 200, right: 160 },
        children: cellChildren,
      })],
    })],
  });
}

function image(filepath, widthPx = 600) {
  // Read png from disk and embed with explicit dimensions.
  const data = fs.readFileSync(filepath);
  // assume 96 DPI for SVG-converted PNGs; height = 0 lets caller set, fall back to 9/16 ratio if not given
  return new Paragraph({
    children: [new ImageRun({
      data,
      type: 'png',
      transformation: { width: widthPx, height: Math.round(widthPx * 0.6) },
    })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
  });
}

function imageWithHeight(filepath, widthPx, heightPx) {
  const data = fs.readFileSync(filepath);
  return new Paragraph({
    children: [new ImageRun({
      data,
      type: 'png',
      transformation: { width: widthPx, height: heightPx },
    })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
  });
}

function caption(text) {
  return new Paragraph({
    children: [new TextRun({ text, italics: true, size: 20, color: '666666' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
  });
}

// Page setup shared across all three docs.
const PAGE_PROPS = {
  page: {
    size: { width: 12240, height: 15840 }, // US Letter
    margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
  },
};

// Standard numbering config — same across all docs so bullets/numbers behave consistently.
const NUMBERING_CONFIG = {
  config: [
    { reference: 'bullets',
      levels: [
        { level: 0, format: LevelFormat.BULLET, text: '\u2022', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
        { level: 1, format: LevelFormat.BULLET, text: '\u25E6', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 1440, hanging: 360 } } } },
      ]},
    { reference: 'numbers',
      levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
      ]},
  ],
};

// Standard styles config.
const STYLES_CONFIG = {
  default: { document: { run: { font: 'Arial', size: 22 } } }, // 11pt default body
  paragraphStyles: [
    { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
      run: { size: 36, bold: true, font: 'Arial', color: COLORS.heading },
      paragraph: { spacing: { before: 280, after: 200 }, outlineLevel: 0 } },
    { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
      run: { size: 28, bold: true, font: 'Arial', color: COLORS.heading },
      paragraph: { spacing: { before: 220, after: 140 }, outlineLevel: 1 } },
  ],
};

function makeFooter(docTitle, asOfDate) {
  return new Footer({
    children: [new Paragraph({
      tabStops: [
        { type: TabStopType.CENTER, position: TabStopPosition.MAX / 2 },
        { type: TabStopType.RIGHT, position: 9360 },
      ],
      children: [
        new TextRun({ text: `${docTitle} — ${asOfDate}`, size: 18, color: '666666' }),
        new TextRun({ children: ['\t'] }),
        new TextRun({ text: 'Page ', size: 18, color: '666666' }),
        new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '666666' }),
        new TextRun({ text: ' of ', size: 18, color: '666666' }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: '666666' }),
      ],
    })],
  });
}

module.exports = {
  COLORS,
  borders,
  p, h1, h2, h3, h4,
  bullet, numbered, code,
  bold, italic, plain, inlineCode,
  pageBreak,
  tableCell, buildTable, callout,
  image, imageWithHeight, caption,
  PAGE_PROPS, NUMBERING_CONFIG, STYLES_CONFIG, makeFooter,
};
