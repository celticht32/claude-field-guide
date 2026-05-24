// Purpose-built LinkedIn summary graphic.
// 1200x1200 square. Optimized for feed scroll-time and mobile readability.
// Conveys: argument + three deliverables + framework anchor + URL.
const fs = require('fs');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200">
<defs>
  <style>
    .bg { fill: #FBFBF9; }
    .heading-block { fill: #1F3A5F; }
    .accent { fill: #D49B3F; }
    .kicker { font-family: Arial, sans-serif; font-size: 22px; font-weight: bold; fill: #D49B3F; letter-spacing: 3px; text-transform: uppercase; }
    .title { font-family: 'Georgia', 'Times New Roman', serif; font-size: 62px; font-weight: bold; fill: #FFFFFF; }
    .subtitle { font-family: Arial, sans-serif; font-size: 22px; fill: #C8D4E0; font-style: italic; }
    .claim-big { font-family: 'Georgia', 'Times New Roman', serif; font-size: 46px; font-weight: bold; fill: #1F3A5F; }
    .claim-emph { font-family: 'Georgia', 'Times New Roman', serif; font-size: 46px; font-weight: bold; fill: #D49B3F; font-style: italic; }
    .section-label { font-family: Arial, sans-serif; font-size: 18px; font-weight: bold; fill: #888; letter-spacing: 2px; text-transform: uppercase; }
    .card-title { font-family: Arial, sans-serif; font-size: 28px; font-weight: bold; fill: #1F3A5F; }
    .card-meta { font-family: Arial, sans-serif; font-size: 18px; fill: #888; }
    .card-desc { font-family: Arial, sans-serif; font-size: 19px; fill: #444; }
    .card-leadership { fill: #FFFFFF; stroke: #1F3A5F; stroke-width: 3; }
    .card-techlead { fill: #FFFFFF; stroke: #2E75B6; stroke-width: 3; }
    .card-impl { fill: #FFFFFF; stroke: #3F7B3F; stroke-width: 3; }
    .badge-leadership { fill: #1F3A5F; }
    .badge-techlead { fill: #2E75B6; }
    .badge-impl { fill: #3F7B3F; }
    .badge-text { font-family: Arial, sans-serif; font-size: 28px; font-weight: bold; fill: #FFFFFF; }
    .url-bar { fill: #1F3A5F; }
    .url { font-family: 'Courier New', monospace; font-size: 26px; font-weight: bold; fill: #FFFFFF; }
    .byline { font-family: Arial, sans-serif; font-size: 18px; fill: #C8D4E0; }
  </style>
</defs>

<!-- Background -->
<rect width="1200" height="1200" class="bg"/>

<!-- Top heading block -->
<rect x="0" y="0" width="1200" height="220" class="heading-block"/>
<text x="60" y="65" class="kicker">A POSITION PAPER ON CLAUDE</text>
<text x="60" y="135" class="title">The Claude Field Guide</text>
<text x="60" y="180" class="subtitle">Three documents. One coherent argument. For technical leaders and the teams they lead.</text>

<!-- Accent stripe under heading -->
<rect x="0" y="220" width="1200" height="6" class="accent"/>

<!-- The claim -->
<text x="60" y="310" class="section-label">THE ARGUMENT</text>
<text x="60" y="375" class="claim-big">Claude is most valuable</text>
<text x="60" y="430" class="claim-big">when it is <tspan class="claim-emph">configured</tspan>,</text>
<text x="60" y="485" class="claim-big">not just used.</text>

<!-- Three deliverable cards -->
<text x="60" y="565" class="section-label">WHAT'S IN THE REPO</text>

<!-- Card 1: Leadership Summary -->
<rect x="60" y="585" width="1080" height="115" rx="8" class="card-leadership"/>
<rect x="60" y="585" width="12" height="115" class="badge-leadership"/>
<circle cx="115" cy="642" r="30" class="badge-leadership"/>
<text x="115" y="652" class="badge-text" text-anchor="middle">1</text>
<text x="170" y="625" class="card-title">Leadership Summary</text>
<text x="170" y="652" class="card-meta">9 pages — for executives and sponsors</text>
<text x="170" y="682" class="card-desc">Why standardize. What does this commit us to.</text>

<!-- Card 2: Technical Lead Summary -->
<rect x="60" y="720" width="1080" height="115" rx="8" class="card-techlead"/>
<rect x="60" y="720" width="12" height="115" class="badge-techlead"/>
<circle cx="115" cy="777" r="30" class="badge-techlead"/>
<text x="115" y="787" class="badge-text" text-anchor="middle">2</text>
<text x="170" y="760" class="card-title">Technical Lead Summary</text>
<text x="170" y="787" class="card-meta">20 pages — for the person rolling it out</text>
<text x="170" y="817" class="card-desc">What decisions to make. Where the trade-offs are.</text>

<!-- Card 3: Implementation Guide -->
<rect x="60" y="855" width="1080" height="115" rx="8" class="card-impl"/>
<rect x="60" y="855" width="12" height="115" class="badge-impl"/>
<circle cx="115" cy="912" r="30" class="badge-impl"/>
<text x="115" y="922" class="badge-text" text-anchor="middle">3</text>
<text x="170" y="895" class="card-title">Implementation Guide</text>
<text x="170" y="922" class="card-meta">60 pages — for practitioners doing the work</text>
<text x="170" y="952" class="card-desc">How to actually do this, starting Monday morning.</text>

<!-- Plus line -->
<text x="60" y="1015" class="card-desc" style="font-style: italic;">Plus 7 copy-paste templates, 9 diagrams, full build pipeline. CC BY-NC-ND.</text>

<!-- URL bar at bottom -->
<rect x="0" y="1080" width="1200" height="120" class="url-bar"/>
<text x="600" y="1135" class="url" text-anchor="middle">github.com/celticht32/claude-field-guide</text>
<text x="600" y="1170" class="byline" text-anchor="middle">Chris Ahrendt · May 2026</text>
</svg>`;

fs.writeFileSync('/home/claude/work/Claude_Field_Guide_LinkedIn_Hero.svg', svg);
console.log('wrote Claude_Field_Guide_LinkedIn_Hero.svg');
