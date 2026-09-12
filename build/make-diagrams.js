// Generate the diagrams we'll embed in the docs. Each SVG is rasterized to PNG.
const fs = require('fs');
const path = require('path');

const OUT = '../diagrams/svg';
fs.mkdirSync(OUT, { recursive: true });

const STYLE = `
<defs>
  <style>
    .bg { fill: #FBFBF9; }
    .panel { fill: #FFFFFF; stroke: #D5D5D0; stroke-width: 1; }
    .panel-h { fill: #E8F0F8; stroke: #2E75B6; stroke-width: 1.5; }
    .panel-w { fill: #FBE5E5; stroke: #C23B22; stroke-width: 1.5; }
    .panel-g { fill: #E6F2E6; stroke: #3F7B3F; stroke-width: 1.5; }
    .arrow { fill: none; stroke: #1F3A5F; stroke-width: 2; marker-end: url(#arrowhead); }
    .arrow-dotted { fill: none; stroke: #888; stroke-width: 1.5; stroke-dasharray: 4 3; marker-end: url(#arrowhead-light); }
    .text { font-family: Arial, sans-serif; font-size: 13px; fill: #222; }
    .text-bold { font-family: Arial, sans-serif; font-size: 13px; font-weight: bold; fill: #1F3A5F; }
    .text-title { font-family: Arial, sans-serif; font-size: 18px; font-weight: bold; fill: #1F3A5F; }
    .text-small { font-family: Arial, sans-serif; font-size: 11px; fill: #555; }
    .text-mono { font-family: 'Courier New', monospace; font-size: 12px; fill: #222; }
    .layer1 { fill: #FFF4E1; stroke: #D49B3F; stroke-width: 2; }
    .layer2 { fill: #E8F0F8; stroke: #2E75B6; stroke-width: 2; }
    .layer3 { fill: #E6F2E6; stroke: #3F7B3F; stroke-width: 2; }
  </style>
  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
    <polygon points="0 0, 10 3.5, 0 7" fill="#1F3A5F" />
  </marker>
  <marker id="arrowhead-light" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
    <polygon points="0 0, 10 3.5, 0 7" fill="#888" />
  </marker>
</defs>
`;

// =====================================================================
// Diagram 1: Three-layer model — concentric rings
// =====================================================================
const d1 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
${STYLE}
<rect width="800" height="480" class="bg"/>
<text x="400" y="36" class="text-title" text-anchor="middle">The three layers of persistent context</text>

<!-- Three concentric rings -->
<circle cx="400" cy="270" r="180" class="layer1"/>
<circle cx="400" cy="270" r="120" class="layer2"/>
<circle cx="400" cy="270" r="60" class="layer3"/>

<!-- Labels inside rings -->
<text x="400" y="118" class="text-bold" text-anchor="middle">User Preferences</text>
<text x="400" y="134" class="text-small" text-anchor="middle">Layer 1 — universal, every chat</text>

<text x="400" y="178" class="text-bold" text-anchor="middle">Projects</text>
<text x="400" y="194" class="text-small" text-anchor="middle">Layer 2 — per domain</text>

<text x="400" y="266" class="text-bold" text-anchor="middle">CLAUDE.md</text>
<text x="400" y="282" class="text-small" text-anchor="middle">Layer 3 — per repo</text>

<!-- Side labels — when each loads -->
<text x="660" y="100" class="text-bold">Loads</text>
<text x="660" y="118" class="text-small">on every chat,</text>
<text x="660" y="132" class="text-small">every device.</text>

<text x="660" y="170" class="text-bold">Loads</text>
<text x="660" y="188" class="text-small">on every chat inside</text>
<text x="660" y="202" class="text-small">that project.</text>

<text x="660" y="240" class="text-bold">Loads</text>
<text x="660" y="258" class="text-small">on every Claude Code</text>
<text x="660" y="272" class="text-small">session in that repo.</text>

<text x="660" y="310" class="text-bold">Survives</text>
<text x="660" y="328" class="text-small">compaction (refreshed</text>
<text x="660" y="342" class="text-small">every turn).</text>

<!-- Left side: edit cadence -->
<text x="50" y="100" class="text-bold">Edit</text>
<text x="50" y="118" class="text-small">Rarely. Set once,</text>
<text x="50" y="132" class="text-small">tweak quarterly.</text>

<text x="50" y="170" class="text-bold">Edit</text>
<text x="50" y="188" class="text-small">When the project's</text>
<text x="50" y="202" class="text-small">focus shifts.</text>

<text x="50" y="240" class="text-bold">Edit</text>
<text x="50" y="258" class="text-small">When the codebase</text>
<text x="50" y="272" class="text-small">architecture changes.</text>

<text x="400" y="470" class="text-small" text-anchor="middle">More specific beats more general — the inner layer wins when they disagree.</text>
</svg>`;

// =====================================================================
// Diagram 2: Where does this piece of context belong? Decision tree.
// =====================================================================
const d2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 560" width="900" height="560">
${STYLE}
<rect width="900" height="560" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">Where does this piece of context belong?</text>

<!-- Root -->
<rect x="320" y="60" width="260" height="60" rx="8" class="panel-h"/>
<text x="450" y="86" class="text-bold" text-anchor="middle">Will I retype this in another chat?</text>
<text x="450" y="104" class="text-small" text-anchor="middle">(If no, just say it in the chat.)</text>

<line x1="450" y1="120" x2="450" y2="150" class="arrow"/>

<!-- Q1: workflow/identity? -->
<rect x="290" y="150" width="320" height="60" rx="8" class="panel-h"/>
<text x="450" y="176" class="text-bold" text-anchor="middle">Is it true regardless of subject?</text>
<text x="450" y="194" class="text-small" text-anchor="middle">(workflow, identity, formatting, honesty rules)</text>

<line x1="290" y1="180" x2="200" y2="180" class="arrow"/>
<text x="245" y="172" class="text-small" text-anchor="middle">Yes</text>
<rect x="40" y="155" width="160" height="50" rx="8" class="layer1"/>
<text x="120" y="178" class="text-bold" text-anchor="middle">Layer 1</text>
<text x="120" y="194" class="text-small" text-anchor="middle">User Preferences</text>

<line x1="450" y1="210" x2="450" y2="240" class="arrow"/>
<text x="475" y="228" class="text-small">No</text>

<!-- Q2: tied to a specific codebase + Claude Code? -->
<rect x="265" y="240" width="370" height="60" rx="8" class="panel-h"/>
<text x="450" y="264" class="text-bold" text-anchor="middle">Tied to one codebase + I use Claude Code on it?</text>

<line x1="635" y1="270" x2="730" y2="270" class="arrow"/>
<text x="688" y="262" class="text-small" text-anchor="middle">Yes</text>
<rect x="730" y="245" width="160" height="50" rx="8" class="layer3"/>
<text x="810" y="268" class="text-bold" text-anchor="middle">Layer 3</text>
<text x="810" y="284" class="text-small" text-anchor="middle">CLAUDE.md</text>

<line x1="450" y1="300" x2="450" y2="330" class="arrow"/>
<text x="475" y="318" class="text-small">No</text>

<!-- Q3: more than a few chats on this domain? -->
<rect x="290" y="330" width="320" height="60" rx="8" class="panel-h"/>
<text x="450" y="354" class="text-bold" text-anchor="middle">More than a few chats on this domain?</text>

<line x1="290" y1="360" x2="200" y2="360" class="arrow"/>
<text x="245" y="352" class="text-small" text-anchor="middle">Yes</text>
<rect x="40" y="335" width="160" height="50" rx="8" class="layer2"/>
<text x="120" y="358" class="text-bold" text-anchor="middle">Layer 2</text>
<text x="120" y="374" class="text-small" text-anchor="middle">Project instructions</text>

<line x1="610" y1="360" x2="700" y2="360" class="arrow"/>
<text x="655" y="352" class="text-small" text-anchor="middle">No</text>
<rect x="700" y="335" width="180" height="50" rx="8" class="panel"/>
<text x="790" y="358" class="text-bold" text-anchor="middle">Just say it in chat.</text>
<text x="790" y="374" class="text-small" text-anchor="middle">Not worth setting up.</text>

<!-- Bottom decision: procedure repeats? -->
<line x1="120" y1="385" x2="120" y2="430" class="arrow-dotted"/>
<rect x="40" y="430" width="320" height="60" rx="8" class="panel-g"/>
<text x="200" y="454" class="text-bold" text-anchor="middle">Procedure repeats with the same shape?</text>
<text x="200" y="472" class="text-small" text-anchor="middle">Escalate from Project to Skill (lazy-loaded)</text>

<!-- Legend -->
<text x="450" y="540" class="text-small" text-anchor="middle">Skills sit alongside — they trigger on keywords, not always on. See §6.</text>
</svg>`;

// =====================================================================
// Diagram 3: What loads where — surface map (Claude.ai, Desktop, Code)
// =====================================================================
const d3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480" width="900" height="480">
${STYLE}
<rect width="900" height="480" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">What loads where — the three surfaces</text>

<!-- Three columns: claude.ai, Claude Desktop, Claude Code -->
<rect x="40" y="70" width="260" height="380" rx="8" class="panel"/>
<text x="170" y="98" class="text-bold" text-anchor="middle">claude.ai (web/mobile)</text>

<rect x="320" y="70" width="260" height="380" rx="8" class="panel"/>
<text x="450" y="98" class="text-bold" text-anchor="middle">Claude Desktop</text>

<rect x="600" y="70" width="260" height="380" rx="8" class="panel"/>
<text x="730" y="98" class="text-bold" text-anchor="middle">Claude Code (terminal)</text>

<!-- Rows for what each loads -->
<line x1="40" y1="120" x2="860" y2="120" stroke="#CCC" stroke-width="1"/>

<!-- Row: User Preferences -->
<text x="60" y="148" class="text">User Preferences</text>
<text x="58" y="148" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="340" y="148" class="text">User Preferences</text>
<text x="338" y="148" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="620" y="148" class="text">User Preferences</text>
<text x="618" y="148" class="text-bold" fill="#3F7B3F">✓ </text>

<!-- Row: Project instructions -->
<text x="60" y="180" class="text">Project instructions</text>
<text x="58" y="180" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="340" y="180" class="text">Project instructions</text>
<text x="338" y="180" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="620" y="180" class="text">Project instructions</text>
<text x="618" y="180" class="text-bold" fill="#C23B22">✗ </text>

<!-- Row: Project knowledge files -->
<text x="60" y="212" class="text">Project knowledge files</text>
<text x="58" y="212" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="340" y="212" class="text">Project knowledge files</text>
<text x="338" y="212" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="620" y="212" class="text">Project knowledge files</text>
<text x="618" y="212" class="text-bold" fill="#C23B22">✗ </text>

<!-- Row: CLAUDE.md -->
<text x="60" y="244" class="text">CLAUDE.md</text>
<text x="58" y="244" class="text-bold" fill="#C23B22">✗ </text>

<text x="340" y="244" class="text">CLAUDE.md</text>
<text x="338" y="244" class="text-bold" fill="#C23B22">✗ </text>

<text x="620" y="244" class="text">CLAUDE.md</text>
<text x="618" y="244" class="text-bold" fill="#3F7B3F">✓ </text>

<!-- Row: Skills -->
<text x="60" y="276" class="text">Skills (.claude/skills/)</text>
<text x="58" y="276" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="340" y="276" class="text">Skills (.claude/skills/)</text>
<text x="338" y="276" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="620" y="276" class="text">Skills (.claude/skills/)</text>
<text x="618" y="276" class="text-bold" fill="#3F7B3F">✓ </text>

<!-- Row: MCP Connectors -->
<text x="60" y="308" class="text">MCP Connectors</text>
<text x="58" y="308" class="text-bold" fill="#3F7B3F">✓ </text>
<text x="80" y="324" class="text-small">(per account)</text>

<text x="340" y="308" class="text">MCP Servers</text>
<text x="338" y="308" class="text-bold" fill="#3F7B3F">✓ </text>
<text x="360" y="324" class="text-small">(local config.json)</text>

<text x="620" y="308" class="text">MCP Servers</text>
<text x="618" y="308" class="text-bold" fill="#3F7B3F">✓ </text>
<text x="640" y="324" class="text-small">(per-repo or global)</text>

<!-- Row: Past-chat search -->
<text x="60" y="356" class="text">Past-chat search</text>
<text x="58" y="356" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="340" y="356" class="text">Past-chat search</text>
<text x="338" y="356" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="620" y="356" class="text">Past-chat search</text>
<text x="618" y="356" class="text-bold" fill="#C23B22">✗ </text>

<!-- Row: File creation -->
<text x="60" y="388" class="text">File creation</text>
<text x="58" y="388" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="340" y="388" class="text">File creation</text>
<text x="338" y="388" class="text-bold" fill="#3F7B3F">✓ </text>

<text x="620" y="388" class="text">File creation</text>
<text x="618" y="388" class="text-bold" fill="#3F7B3F">✓ </text>
<text x="640" y="404" class="text-small">(direct filesystem)</text>

<!-- Note at bottom -->
<text x="450" y="465" class="text-small" text-anchor="middle">As of May 2026. Capabilities evolve — verify current state before relying on edge cases.</text>
</svg>`;

// =====================================================================
// Diagram 4: Data classification × layer matrix
// =====================================================================
const d4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480" width="900" height="480">
${STYLE}
<rect width="900" height="480" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">What kind of content goes in which layer?</text>
<text x="450" y="58" class="text-small" text-anchor="middle">Use this matrix BEFORE pasting anything into a Claude surface.</text>

<!-- Column headers -->
<rect x="220" y="80" width="160" height="40" class="panel-h"/>
<text x="300" y="105" class="text-bold" text-anchor="middle">User Preferences</text>

<rect x="380" y="80" width="160" height="40" class="panel-h"/>
<text x="460" y="105" class="text-bold" text-anchor="middle">Project (instructions)</text>

<rect x="540" y="80" width="160" height="40" class="panel-h"/>
<text x="620" y="105" class="text-bold" text-anchor="middle">Project (knowledge file)</text>

<rect x="700" y="80" width="160" height="40" class="panel-h"/>
<text x="780" y="105" class="text-bold" text-anchor="middle">CLAUDE.md (repo)</text>

<!-- Rows -->
${[
  ['Public reference info',          'OK', 'OK', 'OK', 'OK'],
  ['Personal preferences/workflow',  'BEST', 'no', 'no', 'no'],
  ['Domain context (shared team)',   'no', 'OK', 'BEST', 'no'],
  ['Repo-specific facts/landmines',  'no', 'no', 'no', 'BEST'],
  ['Customer-identifiable info',     'NEVER', 'NEVER', 'see below', 'NEVER'],
  ['Regulated / PHI / PII / PCI',    'NEVER', 'NEVER', 'NEVER', 'NEVER'],
  ['Credentials / API keys',         'NEVER', 'NEVER', 'NEVER', 'NEVER'],
  ['Internal-only IP',               'caution', 'caution', 'caution', 'NEVER (public git)'],
].map((row, i) => {
  const y = 130 + i * 36;
  const rowBg = i % 2 === 0 ? '#F5F5F0' : '#FFFFFF';
  let html = `<rect x="40" y="${y}" width="820" height="36" fill="${rowBg}"/>`;
  html += `<text x="50" y="${y + 22}" class="text">${row[0]}</text>`;
  for (let c = 1; c < 5; c++) {
    const x = 220 + (c - 1) * 160 + 80;
    const val = row[c];
    let color = '#222';
    let fw = 'normal';
    if (val === 'BEST') { color = '#3F7B3F'; fw = 'bold'; }
    else if (val === 'NEVER' || val.startsWith('NEVER')) { color = '#C23B22'; fw = 'bold'; }
    else if (val === 'OK') { color = '#222'; }
    else if (val === 'no') { color = '#999'; }
    else if (val === 'caution') { color = '#D49B3F'; fw = 'bold'; }
    else { color = '#555'; }
    html += `<text x="${x}" y="${y + 22}" class="text" text-anchor="middle" style="fill:${color};font-weight:${fw}">${val}</text>`;
  }
  return html;
}).join('\n')}

<text x="50" y="460" class="text-small">Notes: "Project (knowledge file)" can hold customer-identifiable info ONLY in Team/Enterprise plans with appropriate data-handling agreements — never in personal Pro/Max.</text>
</svg>`;

// =====================================================================
// Diagram 5: Skills as security fences
// =====================================================================
const d5 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480" width="900" height="480">
${STYLE}
<rect width="900" height="480" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">Skills as agent-behavior fences</text>
<text x="450" y="58" class="text-small" text-anchor="middle">A skill defines the rules the agent operates under for a class of tasks — including what NOT to do.</text>

<!-- Three example skills -->
<rect x="40" y="90" width="260" height="320" rx="8" class="panel"/>
<text x="170" y="118" class="text-bold" text-anchor="middle">internal-api-mcp</text>
<text x="170" y="134" class="text-small" text-anchor="middle">(operational skill)</text>

<text x="60" y="170" class="text-bold">Allows</text>
<text x="60" y="190" class="text-small">• Query, index, sizing tools</text>
<text x="60" y="208" class="text-small">• Admin reads</text>
<text x="60" y="226" class="text-small">• Schema inspection</text>

<text x="60" y="262" class="text-bold" fill="#C23B22">Fences (what NOT to do)</text>
<text x="60" y="282" class="text-small">• No DROP without confirm</text>
<text x="60" y="300" class="text-small">• No bucket flush on prod</text>
<text x="60" y="318" class="text-small">• No user creation without</text>
<text x="60" y="332" class="text-small">  RBAC walkthrough</text>

<text x="60" y="368" class="text-bold">Triggers on</text>
<text x="60" y="386" class="text-small">"query", "index", "slow",</text>
<text x="60" y="402" class="text-small">"explain plan"</text>

<rect x="320" y="90" width="260" height="320" rx="8" class="panel"/>
<text x="450" y="118" class="text-bold" text-anchor="middle">customer-data-handling</text>
<text x="450" y="134" class="text-small" text-anchor="middle">(governance fence)</text>

<text x="340" y="170" class="text-bold">Allows</text>
<text x="340" y="190" class="text-small">• Anonymized examples</text>
<text x="340" y="208" class="text-small">• Schema discussion</text>
<text x="340" y="226" class="text-small">• Pattern-level advice</text>

<text x="340" y="262" class="text-bold" fill="#C23B22">Fences</text>
<text x="340" y="282" class="text-small">• Never include real names</text>
<text x="340" y="300" class="text-small">• Never reference specific</text>
<text x="340" y="316" class="text-small">  customer engagements</text>
<text x="340" y="332" class="text-small">  in generated docs</text>

<text x="340" y="368" class="text-bold">Triggers on</text>
<text x="340" y="386" class="text-small">"customer", "engagement",</text>
<text x="340" y="402" class="text-small">"production data"</text>

<rect x="600" y="90" width="260" height="320" rx="8" class="panel"/>
<text x="730" y="118" class="text-bold" text-anchor="middle">deployment-runbook</text>
<text x="730" y="134" class="text-small" text-anchor="middle">(workflow fence)</text>

<text x="620" y="170" class="text-bold">Allows</text>
<text x="620" y="190" class="text-small">• Pre-flight checks</text>
<text x="620" y="208" class="text-small">• Rollback procedures</text>
<text x="620" y="226" class="text-small">• Health verification</text>

<text x="620" y="262" class="text-bold" fill="#C23B22">Fences</text>
<text x="620" y="282" class="text-small">• Never deploy without</text>
<text x="620" y="300" class="text-small">  rollback plan in chat</text>
<text x="620" y="318" class="text-small">• Never skip pre-flight</text>
<text x="620" y="332" class="text-small">• Confirm before each step</text>

<text x="620" y="368" class="text-bold">Triggers on</text>
<text x="620" y="386" class="text-small">"deploy", "release",</text>
<text x="620" y="402" class="text-small">"rollout"</text>

<text x="450" y="460" class="text-small" text-anchor="middle">The fence isn't enforced by Claude alone — it's a contract you and the agent both check against. The skill makes that contract visible.</text>
</svg>`;

// =====================================================================
// Diagram 6: New-chat workflow — old vs. new
// =====================================================================
const d6 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" width="900" height="420">
${STYLE}
<rect width="900" height="420" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">Starting a new chat — old workflow vs. new workflow</text>

<!-- Left: old workflow -->
<rect x="40" y="60" width="380" height="340" rx="8" class="panel-w"/>
<text x="230" y="86" class="text-bold" text-anchor="middle" fill="#C23B22">Without the three layers</text>

${[
  '1. Open New Chat',
  '2. Type a paragraph: who you are, what repo,',
  '   what versions, licensing, formatting rules,',
  '   "do not guess" reminder...',
  '3. Type the actual question',
  '4. Wait for clarifying questions',
  '5. Answer them',
  '6. Get to work',
].map((line, i) => `<text x="60" y="${130 + i * 28}" class="text">${line}</text>`).join('\n')}

<rect x="60" y="320" width="340" height="60" rx="6" class="panel-w"/>
<text x="230" y="343" class="text-bold" text-anchor="middle" fill="#C23B22">Cost</text>
<text x="230" y="362" class="text-small" text-anchor="middle">~1,500+ input tokens of preamble. 2–3 turns before</text>
<text x="230" y="376" class="text-small" text-anchor="middle">work starts. Repeated every single chat.</text>

<!-- Arrow between -->
<text x="450" y="220" class="text-title" text-anchor="middle" fill="#3F7B3F">→</text>

<!-- Right: new workflow -->
<rect x="480" y="60" width="380" height="340" rx="8" class="panel-g"/>
<text x="670" y="86" class="text-bold" text-anchor="middle" fill="#3F7B3F">With the three layers</text>

${[
  '1. Open the right Project (or open',
  '   Claude Code in the repo)',
  '2. New chat',
  '3. Type the actual question',
  '4. Get to work',
].map((line, i) => `<text x="500" y="${130 + i * 32}" class="text">${line}</text>`).join('\n')}

<rect x="500" y="320" width="340" height="60" rx="6" class="panel-g"/>
<text x="670" y="343" class="text-bold" text-anchor="middle" fill="#3F7B3F">Cost</text>
<text x="670" y="362" class="text-small" text-anchor="middle">The preamble is loaded automatically.</text>
<text x="670" y="376" class="text-small" text-anchor="middle">0–1 clarifying turns. Same context every chat.</text>
</svg>`;

// =====================================================================
// Diagram 7: Model-selection decision tree
// =====================================================================
const d7 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 910 540" width="910" height="540">
${STYLE}
<rect width="900" height="540" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">Which model? — A decision tree with concrete signals</text>

<!-- Root: start with the balanced default -->
<rect x="280" y="64" width="340" height="56" rx="8" class="panel-h"/>
<text x="450" y="88" class="text-bold" text-anchor="middle">Default: balanced tier</text>
<text x="450" y="106" class="text-small" text-anchor="middle">Close to heavyweight quality on routine work; cheaper, faster</text>

<line x1="450" y1="120" x2="450" y2="150" class="arrow"/>

<!-- Q1: short, repetitive, high-volume? -->
<rect x="290" y="150" width="320" height="56" rx="8" class="panel"/>
<text x="450" y="174" class="text-bold" text-anchor="middle">Is this short, well-defined, repetitive?</text>
<text x="450" y="192" class="text-small" text-anchor="middle">(extraction, classification, routing, summarization at scale)</text>

<line x1="610" y1="180" x2="678" y2="180" class="arrow"/>
<text x="655" y="172" class="text-small" text-anchor="middle">Yes</text>
<rect x="678" y="155" width="210" height="56" rx="8" class="panel-g"/>
<text x="783" y="180" class="text-bold" text-anchor="middle">Lightweight tier</text>
<text x="783" y="196" class="text-small" text-anchor="middle">Fastest, lowest cost</text>

<line x1="450" y1="206" x2="450" y2="236" class="arrow"/>
<text x="475" y="224" class="text-small">No</text>

<!-- Q2: hard reasoning? -->
<rect x="290" y="236" width="320" height="56" rx="8" class="panel"/>
<text x="450" y="260" class="text-bold" text-anchor="middle">Genuinely hard reasoning?</text>
<text x="450" y="278" class="text-small" text-anchor="middle">(architecture, multi-file refactor, subtle debugging)</text>

<line x1="610" y1="266" x2="678" y2="266" class="arrow"/>
<text x="655" y="258" class="text-small" text-anchor="middle">Yes</text>
<rect x="678" y="240" width="210" height="56" rx="8" class="panel-w"/>
<text x="783" y="266" class="text-bold" text-anchor="middle">Heavyweight tier</text>
<text x="783" y="282" class="text-small" text-anchor="middle">Most capable reasoning</text>

<line x1="450" y1="292" x2="450" y2="322" class="arrow"/>
<text x="475" y="310" class="text-small">No</text>

<!-- Q3: long agentic Claude Code session? -->
<rect x="290" y="322" width="320" height="56" rx="8" class="panel"/>
<text x="450" y="346" class="text-bold" text-anchor="middle">Long autonomous Claude Code session?</text>
<text x="450" y="364" class="text-small" text-anchor="middle">(many-step refactor, agent-team, build-test-iterate loop)</text>

<line x1="610" y1="352" x2="678" y2="352" class="arrow"/>
<text x="655" y="344" class="text-small" text-anchor="middle">Yes</text>
<rect x="678" y="326" width="210" height="56" rx="8" class="panel-w"/>
<text x="783" y="352" class="text-bold" text-anchor="middle">Heavyweight tier</text>
<text x="783" y="368" class="text-small" text-anchor="middle">heavy lifter</text>

<line x1="450" y1="378" x2="450" y2="410" class="arrow"/>
<text x="475" y="397" class="text-small">No</text>

<!-- Stay on the balanced default -->
<rect x="290" y="410" width="320" height="56" rx="8" class="panel-h"/>
<text x="450" y="434" class="text-bold" text-anchor="middle">Stay on the balanced tier</text>
<text x="450" y="452" class="text-small" text-anchor="middle">Most professional work lives here.</text>

<text x="450" y="510" class="text-small" text-anchor="middle">Switch up only when the default visibly struggles. Switch down when cost adds up on simple work.</text>
</svg>`;

// =====================================================================
// Diagram 8: Anti-patterns — quick visual catalog
// =====================================================================
const d8 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480" width="900" height="480">
${STYLE}
<rect width="900" height="480" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">Anti-patterns to stop doing</text>

${[
  { title: 'Pasting credentials in prompts',
    line1: 'API keys, passwords, customer data into chat history',
    line2: 'that may be retained.' },
  { title: 'Dumping the whole repo as attachments',
    line1: 'Cheap for you, expensive for context. Use Projects',
    line2: 'with targeted file references instead.' },
  { title: 'Using Claude as the system of record',
    line1: 'Chat history is not durable storage. Move decisions',
    line2: 'into committed docs.' },
  { title: 'Letting trailing offers turn into busy-work',
    line1: '"Would you like me to also..." becomes 5 follow-up',
    line2: 'tasks you never asked for.' },
  { title: 'Skipping verification on version-sensitive facts',
    line1: 'Training data ages fast. Search before quoting',
    line2: 'prices, APIs, plan tiers.' },
  { title: 'Same correction in chat over and over',
    line1: 'If you have said it 3+ times, it belongs in User',
    line2: 'Preferences — not the chat.' },
].map((item, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 40 + col * 420;
  const y = 80 + row * 120;
  return `
    <rect x="${x}" y="${y}" width="400" height="100" rx="8" class="panel-w"/>
    <text x="${x + 16}" y="${y + 26}" class="text-bold" fill="#C23B22">${i + 1}. ${item.title}</text>
    <text x="${x + 16}" y="${y + 54}" class="text-small">${item.line1}</text>
    <text x="${x + 16}" y="${y + 72}" class="text-small">${item.line2}</text>
  `;
}).join('\n')}

<text x="450" y="465" class="text-small" text-anchor="middle">Anti-patterns are more valuable than best practices — they prevent self-inflicted wounds.</text>
</svg>`;

// Write each SVG and convert to PNG via librsvg (rsvg-convert) if available, else inkscape
const diagrams = [
  { name: '01-three-layer-model', svg: d1, height: 480 },
  { name: '02-context-decision-tree', svg: d2, height: 560 },
  { name: '03-surface-load-map', svg: d3, height: 480 },
  { name: '04-data-classification-matrix', svg: d4, height: 480 },
  { name: '05-skills-as-fences', svg: d5, height: 480 },
  { name: '06-new-vs-old-workflow', svg: d6, height: 420 },
  { name: '07-model-selection-tree', svg: d7, height: 540 },
  { name: '08-anti-patterns', svg: d8, height: 480 },
];

for (const d of diagrams) {
  fs.writeFileSync(path.join(OUT, `${d.name}.svg`), d.svg);
  console.log(`wrote ${d.name}.svg`);
}
console.log(`\nWrote ${diagrams.length} SVG diagrams to ${OUT}`);
