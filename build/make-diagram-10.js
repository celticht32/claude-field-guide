// Figure 10: the operating-discipline file chain.
// Text wraps inside boxes; connectors are simple and cross nothing.
const fs = require('fs');
const path = require('path');
const OUT = '../diagrams/svg';
fs.mkdirSync(OUT, { recursive: true });

const STYLE = `
<defs>
  <style>
    .bg { fill: #FBFBF9; }
    .panel { fill: #FFFFFF; stroke: #D5D5D0; stroke-width: 1; }
    .layer1 { fill: #FFF4E1; stroke: #D49B3F; stroke-width: 2; }
    .layer2 { fill: #E8F0F8; stroke: #2E75B6; stroke-width: 2; }
    .layer3 { fill: #E6F2E6; stroke: #3F7B3F; stroke-width: 2; }
    .panel-w { fill: #FBE5E5; stroke: #C23B22; stroke-width: 1.5; }
    .arrow { fill: none; stroke: #1F3A5F; stroke-width: 2; marker-end: url(#arrowhead); }
    .arrow-dotted { fill: none; stroke: #999; stroke-width: 1.5; stroke-dasharray: 4 3; marker-end: url(#arrowhead-light); }
    .band { fill: none; stroke: #CCC; stroke-width: 1; stroke-dasharray: 3 3; }
    .text { font-family: Arial, sans-serif; font-size: 13px; fill: #222; }
    .text-bold { font-family: Arial, sans-serif; font-size: 13px; font-weight: bold; fill: #1F3A5F; }
    .text-title { font-family: Arial, sans-serif; font-size: 18px; font-weight: bold; fill: #1F3A5F; }
    .text-small { font-family: Arial, sans-serif; font-size: 11px; fill: #555; }
    .text-label { font-family: Arial, sans-serif; font-size: 12px; font-weight: bold; fill: #888; }
  </style>
  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
    <polygon points="0 0, 10 3.5, 0 7" fill="#1F3A5F" />
  </marker>
  <marker id="arrowhead-light" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
    <polygon points="0 0, 10 3.5, 0 7" fill="#999" />
  </marker>
</defs>`;

// Layout: two clear zones separated by a thin band label. Top zone = always-loaded
// (durable config + running state). Bottom zone = cold reference (registry, directory,
// workflows). One solid arrow durable->running. Boundary-rule box sits in the open
// space between the zones. Dotted connectors drop straight down from durable config
// into the two cold-tier boxes, in the clear vertical channels, crossing nothing.
const d10 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 640" width="900" height="640">
${STYLE}
<rect width="900" height="640" class="bg"/>
<text x="450" y="34" class="text-title" text-anchor="middle">The operating-discipline file chain</text>
<text x="450" y="54" class="text-small" text-anchor="middle">What loads every session, what loads on demand, and the rule that keeps them separate</text>

<!-- ZONE LABEL: always loaded -->
<text x="40" y="92" class="text-label">LOADED EVERY SESSION</text>

<!-- Durable config (left) -->
<rect x="40" y="104" width="360" height="104" rx="8" class="layer1"/>
<text x="58" y="130" class="text-bold" fill="#8B6914">Durable config — the always-loaded root</text>
<text x="58" y="154" class="text-small">Stable facts, conventions, the routing</text>
<text x="58" y="170" class="text-small">table, the named-workflow definitions.</text>
<text x="58" y="186" class="text-small">Kept lean on purpose; reloaded after</text>
<text x="58" y="202" class="text-small">compaction, so nothing load-bearing is lost.</text>

<!-- Running state (right) -->
<rect x="500" y="104" width="360" height="104" rx="8" class="layer2"/>
<text x="518" y="130" class="text-bold">Running state — the volatile companion</text>
<text x="518" y="154" class="text-small">True this week: in-flight work, status,</text>
<text x="518" y="170" class="text-small">open items, the working checkpoint.</text>
<text x="518" y="186" class="text-small">A separate file on purpose. Owns the</text>
<text x="518" y="202" class="text-small">version sequence (one main lineage).</text>

<!-- Solid arrow durable -> running -->
<line x1="400" y1="156" x2="500" y2="156" class="arrow"/>

<!-- Boundary rule, centered in the open space below the gap -->
<rect x="330" y="244" width="240" height="56" rx="6" class="panel-w"/>
<text x="450" y="268" class="text-bold" text-anchor="middle" fill="#C23B22">The boundary rule</text>
<text x="450" y="288" class="text-small" text-anchor="middle">"True in two months?" No -&gt; running state.</text>

<!-- ZONE LABEL: on demand -->
<text x="430" y="352" class="text-label" text-anchor="middle">LOADED ON DEMAND (COLD REFERENCE)</text>

<!-- Decision registry (left) -->
<rect x="40" y="366" width="360" height="104" rx="8" class="layer3"/>
<text x="58" y="392" class="text-bold" fill="#3F7B3F">Decision registry</text>
<text x="58" y="416" class="text-small">Standing decisions: id, reasoning, status.</text>
<text x="58" y="432" class="text-small">Supersede-do-not-contradict — the</text>
<text x="58" y="448" class="text-small">history stays legible. Read when</text>
<text x="58" y="464" class="text-small">"why is it this way?" comes up.</text>

<!-- People / reference directory (right) -->
<rect x="500" y="366" width="360" height="104" rx="8" class="layer3"/>
<text x="518" y="392" class="text-bold" fill="#3F7B3F">People and reference directory</text>
<text x="518" y="416" class="text-small">Stable lookup: who owns what, roles,</text>
<text x="518" y="432" class="text-small">durable identifiers. Separated from</text>
<text x="518" y="448" class="text-small">volatile status. Read only when a</text>
<text x="518" y="464" class="text-small">lookup is needed.</text>

<!-- Named workflows (full width bottom) -->
<rect x="40" y="500" width="820" height="64" rx="8" class="panel"/>
<text x="58" y="526" class="text-bold">Named workflow prompts — the invokable procedures</text>
<text x="58" y="548" class="text-small">Recurring jobs defined once and triggered by name. The operating-discipline equivalent of skills: captured so each runs the same way every time.</text>

<!-- CLEAN CONNECTORS: durable config drops straight down into each cold tier.
     Left connector: from durable bottom (x=120) straight down to decision registry top (x=120). Clear channel. -->
<line x1="120" y1="208" x2="120" y2="366" class="arrow-dotted"/>
<!-- Right connector: from durable config, but routed simply: down from a point under durable (x=360),
     then the running-state/people column. Use running state's own drop instead — clearer:
     People/reference is fed from durable too; drop from x=360 down to y=330, across to x=680, down into people box.
     Keep it as ONE clean right-angle in open space (the boundary box is at x330-570, so travel at x=620 avoids it). -->
<path d="M 360 208 L 360 224 L 620 224 L 620 366" class="arrow-dotted"/>

<text x="450" y="600" class="text-small" text-anchor="middle">Solid arrow: the boundary rule routes each new fact to its tier. Dotted lines: the durable root points to the</text>
<text x="450" y="616" class="text-small" text-anchor="middle">cold-reference tiers, which load only when a session actually needs them.</text>
</svg>`;

fs.writeFileSync(path.join(OUT, '10-file-chain.svg'), d10);
console.log('wrote 10-file-chain.svg (clean connectors)');
