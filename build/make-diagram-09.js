// Generate diagram 09: enforcement spectrum.
const fs = require('fs');

const STYLE = `
<defs>
  <style>
    .bg { fill: #FBFBF9; }
    .panel { fill: #FFFFFF; stroke: #D5D5D0; stroke-width: 1; }
    .text { font-family: Arial, sans-serif; font-size: 13px; fill: #222; }
    .text-bold { font-family: Arial, sans-serif; font-size: 13px; font-weight: bold; fill: #1F3A5F; }
    .text-title { font-family: Arial, sans-serif; font-size: 18px; font-weight: bold; fill: #1F3A5F; }
    .text-small { font-family: Arial, sans-serif; font-size: 11px; fill: #555; }
    .text-tier { font-family: Arial, sans-serif; font-size: 22px; font-weight: bold; fill: #FFFFFF; }
    .advisory { fill: #FFF4E1; stroke: #D49B3F; stroke-width: 2; }
    .triggered { fill: #E8F0F8; stroke: #2E75B6; stroke-width: 2; }
    .deterministic { fill: #E6F2E6; stroke: #3F7B3F; stroke-width: 2; }
    .pill-advisory { fill: #D49B3F; }
    .pill-triggered { fill: #2E75B6; }
    .pill-deterministic { fill: #3F7B3F; }
  </style>
</defs>
`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" width="900" height="500">
${STYLE}
<rect width="900" height="500" class="bg"/>
<text x="450" y="36" class="text-title" text-anchor="middle">Three enforcement tiers — pick the right one for the rule</text>
<text x="450" y="58" class="text-small" text-anchor="middle">Not every rule needs the same enforcement strength. Match the tier to the stakes.</text>

<!-- Tier 1: Advisory -->
<rect x="40" y="90" width="260" height="370" rx="8" class="advisory"/>
<rect x="40" y="90" width="260" height="44" rx="8" class="pill-advisory"/>
<text x="170" y="120" class="text-tier" text-anchor="middle">Advisory</text>

<text x="60" y="160" class="text-bold">Mechanisms</text>
<text x="60" y="180" class="text-small">• User Preferences</text>
<text x="60" y="198" class="text-small">• Project instructions</text>
<text x="60" y="216" class="text-small">• CLAUDE.md</text>
<text x="60" y="234" class="text-small">• In-chat instructions</text>

<text x="60" y="266" class="text-bold">Reliability</text>
<text x="60" y="286" class="text-small">~80% adherence on a</text>
<text x="60" y="302" class="text-small">well-written rule. Drops</text>
<text x="60" y="318" class="text-small">with conflict or compaction.</text>

<text x="60" y="350" class="text-bold">Best for</text>
<text x="60" y="370" class="text-small">Style, tone, formatting,</text>
<text x="60" y="386" class="text-small">workflow preferences, soft</text>
<text x="60" y="402" class="text-small">conventions.</text>

<text x="60" y="430" class="text-bold">Not for</text>
<text x="60" y="446" class="text-small">"Must happen every time."</text>

<!-- Tier 2: Triggered -->
<rect x="320" y="90" width="260" height="370" rx="8" class="triggered"/>
<rect x="320" y="90" width="260" height="44" rx="8" class="pill-triggered"/>
<text x="450" y="120" class="text-tier" text-anchor="middle">Triggered</text>

<text x="340" y="160" class="text-bold">Mechanisms</text>
<text x="340" y="180" class="text-small">• Skills (.claude/skills/)</text>
<text x="340" y="198" class="text-small">• Subagents</text>
<text x="340" y="216" class="text-small">• Slash commands (/deploy)</text>

<text x="340" y="248" class="text-bold">Reliability</text>
<text x="340" y="268" class="text-small">High when the trigger</text>
<text x="340" y="284" class="text-small">matches; nothing happens</text>
<text x="340" y="300" class="text-small">if it does not match.</text>

<text x="340" y="332" class="text-bold">Best for</text>
<text x="340" y="352" class="text-small">Procedural work that</text>
<text x="340" y="368" class="text-small">recurs with the same</text>
<text x="340" y="384" class="text-small">shape; fence rules tied</text>
<text x="340" y="400" class="text-small">to specific workflows.</text>

<text x="340" y="430" class="text-bold">Not for</text>
<text x="340" y="446" class="text-small">Rules that must apply universally.</text>

<!-- Tier 3: Deterministic -->
<rect x="600" y="90" width="260" height="370" rx="8" class="deterministic"/>
<rect x="600" y="90" width="260" height="44" rx="8" class="pill-deterministic"/>
<text x="730" y="120" class="text-tier" text-anchor="middle">Deterministic</text>

<text x="620" y="160" class="text-bold">Mechanisms</text>
<text x="620" y="180" class="text-small">• Hooks (PreToolUse,</text>
<text x="620" y="198" class="text-small">  PostToolUse, Stop)</text>
<text x="620" y="216" class="text-small">• Permission lists in</text>
<text x="620" y="234" class="text-small">  settings.json</text>
<text x="620" y="252" class="text-small">• External CI/CD gates</text>

<text x="620" y="284" class="text-bold">Reliability</text>
<text x="620" y="304" class="text-small">100%. Code that runs</text>
<text x="620" y="320" class="text-small">on tool events; cannot</text>
<text x="620" y="336" class="text-small">be talked around.</text>

<text x="620" y="366" class="text-bold">Best for</text>
<text x="620" y="386" class="text-small">"Never force-push to main."</text>
<text x="620" y="402" class="text-small">"Always lint after edit."</text>
<text x="620" y="418" class="text-small">"Block destructive commands."</text>

<text x="620" y="446" class="text-small" style="font-style:italic">Limited to Claude Code.</text>

<text x="450" y="490" class="text-small" text-anchor="middle">The rule of thumb: if the cost of one violation is high, escalate the tier.</text>
</svg>`;

fs.writeFileSync('../diagrams/png/09-enforcement-tiers.svg', svg);
console.log('wrote 09-enforcement-tiers.svg');
