(function() {
  var slides = document.querySelectorAll('.slide');
  var totalSlides = slides.length;
  var currentSlide = 1;

  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var slideCounter = document.getElementById('slideCounter');
  var navCounter = document.getElementById('navCounter');
  var fullscreenBtn = document.getElementById('fullscreenBtn');
  var slideViewer = document.getElementById('slideViewer');
  var boardModal = document.getElementById('boardModal');
  var boardDynamicContent = document.getElementById('boardDynamicContent');
  var boardTitle = document.getElementById('boardModalTitle');
  var boardDesc = document.getElementById('boardModalDesc');
  var boardMeta = document.getElementById('boardMeta');
  var boardCloseBtn = document.getElementById('boardCloseBtn');
  var downloadBoardImageBtn = document.getElementById('downloadBoardImageBtn');
  var downloadBoardPdfBtn = document.getElementById('downloadBoardPdfBtn');
  var printBoardBtn = document.getElementById('printBoardBtn');
  var resetBoardBtn = document.getElementById('resetBoardBtn');
  var boardCapture = document.getElementById('boardCapture');
  var activeBoardId = null;

  var phaseStackHtml =
    '<div class="phase-stack">' +
      '<div class="phase-item"><h6>Phase 1: Evaluate &amp; Extract</h6><p>Run baseline analysis with Digital Readiness Matrix and define the real problem.</p></div>' +
      '<div class="phase-item"><h6>Phase 2: Design &amp; Deploy</h6><p>Select intervention path and map to Geekulcha mandate.</p></div>' +
      '<div class="phase-item"><h6>Phase 3: Grow &amp; Generate</h6><p>Deliver intervention while upskilling facilitators and collecting execution proof.</p></div>' +
      '<div class="phase-item"><h6>Phase 4: Embed &amp; Expand</h6><p>Convert impact data into sustainable hub operations, partnerships, and expansion.</p></div>' +
    '</div>';

  var edgeStackHtml =
    '<div class="phase-stack">' +
      '<div class="phase-item"><h6>1. Empathize (Discovery)</h6><p>Uncover verified digital and socio-economic bottlenecks via localized stakeholder interviews.</p></div>' +
      '<div class="phase-item"><h6>2. Design (Architecture)</h6><p>Build a lean, highly targeted STEAM intervention roadmap based on the verified need.</p></div>' +
      '<div class="phase-item"><h6>3. Grow (Execution / Intrakulcha)</h6><p>Deliver intervention while developing facilitators through practical leadership and delivery exposure.</p></div>' +
      '<div class="phase-item"><h6>4. Evaluate (Metrics)</h6><p>Track actionable outcomes, generate impact report, and decide scale / iterate actions.</p></div>' +
    '</div>';

  var boardCatalog = {
    'ncdev-ecosystem-canvas': {
      title: 'NCDev Ecosystem Canvas',
      desc: 'Interactive layout with Reality, Engine, and Output zones across eight connected blocks.',
      meta: 'Integrated Tool: Evaluate + Design/Grow + Embed',
      template:
        '<div class="board-header"><h4>The NCDev Ecosystem Canvas</h4><p>A single whiteboard divided into The Reality, The Engine, and The Output.</p></div>' +
        '<div class="ecosystem-canvas">' +
          '<section class="canvas-column">' +
            '<h5>The Reality</h5>' +
            '<p>Evaluate before decisions.</p>' +
            '<div class="canvas-block"><h6>Block 1: Local Economic Anchors</h6><p class="block-sub">Existing industries or businesses that need tech support.</p><div class="sticky-list js-sticky-list-1">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Anchor (e.g. Local Heritage Tourism)"><input class="board-input" placeholder="Need"></div>' +
              '<div class="board-list-item"><input class="board-input" placeholder="Anchor (e.g. Emerging Clothing Brands)"><input class="board-input" placeholder="Need"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-1" type="button">+ Add Anchor</button></div>' +
            '<div class="canvas-block"><h6>Block 2: Digital Baseline &amp; Gaps</h6><p class="block-sub">Current tech literacy, hardware status, and constraints.</p><div class="sticky-list js-sticky-list-2">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Gap (e.g. zero coding experience)"><input class="board-input" placeholder="Impact"></div>' +
              '<div class="board-list-item"><input class="board-input" placeholder="Gap (e.g. no laptops)"><input class="board-input" placeholder="Impact"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-2" type="button">+ Add Gap</button></div>' +
          '</section>' +
          '<section class="canvas-column">' +
            '<h5>The Engine</h5>' +
            '<p>Design and Grow interventions.</p>' +
            '<div class="canvas-block"><h6>Block 3: The Target Cohort</h6><p class="block-sub">Exactly who is being upskilled.</p><div class="sticky-list js-sticky-list-3">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Cohort (e.g. youth 18-25)"><input class="board-input" placeholder="Size"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-3" type="button">+ Add Cohort</button></div>' +
            '<div class="canvas-block"><h6>Block 4: The Lean Intervention</h6><p class="block-sub">Specific STEAM program bridging the gap.</p><div class="sticky-list js-sticky-list-4">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Intervention (e.g. 5-Day GenAI Bootcamp)"><input class="board-input" placeholder="Duration"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-4" type="button">+ Add Intervention</button></div>' +
            '<div class="canvas-block"><h6>Block 5: The NCDev Tech Stack</h6><p class="block-sub">Proprietary tools mandated for delivery.</p><div class="sticky-list js-sticky-list-5">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Tool (e.g. Academy LMS)"><input class="board-input" placeholder="Role"></div>' +
              '<div class="board-list-item"><input class="board-input" placeholder="Tool (e.g. Custom Laravel Modules)"><input class="board-input" placeholder="Role"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-5" type="button">+ Add Tool</button></div>' +
          '</section>' +
          '<section class="canvas-column">' +
            '<h5>The Output</h5>' +
            '<p>Embed for sustainability.</p>' +
            '<div class="canvas-block"><h6>Block 6: The Tangible Build (Community ROI)</h6><p class="block-sub">Product built for anchors from Block 1.</p><div class="sticky-list js-sticky-list-6">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Build (e.g. booking site)"><input class="board-input" placeholder="Anchor served"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-6" type="button">+ Add Build</button></div>' +
            '<div class="canvas-block"><h6>Block 7: Intrakulcha Growth (Facilitator ROI)</h6><p class="block-sub">How chapter leaders level up by running this canvas.</p><div class="sticky-list js-sticky-list-7">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Leader (e.g. Yeyethu)"><input class="board-input" placeholder="Growth outcome"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-7" type="button">+ Add Growth Note</button></div>' +
            '<div class="canvas-block"><h6>Block 8: Infrastructure Target (LCNO / Commercial)</h6><p class="block-sub">Transition from project to permanent tech node.</p><div class="sticky-list js-sticky-list-8">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Target (e.g. secure permanent school venue)"><input class="board-input" placeholder="Owner / timeline"></div>' +
            '</div><button class="board-mini-btn js-add-sticky" data-target="js-sticky-list-8" type="button">+ Add Target</button></div>' +
          '</section>' +
        '</div>' +
        '<div class="board-card" style="margin-top:10px;">' +
          '<h5>Integrated Measurement Strip</h5>' +
          '<table class="board-kpi-table"><thead><tr><th>Core KPI</th><th>Baseline</th><th>Target</th><th>Evidence</th></tr></thead>' +
            '<tbody class="kpi-rows"><tr><td><input class="board-input" placeholder="Primary measurable outcome"></td><td><input class="board-input" placeholder="0"></td><td><input class="board-input" placeholder="Target"></td><td><input class="board-input" placeholder="Evidence source"></td></tr></tbody></table>' +
          '<button class="board-mini-btn js-add-kpi" type="button" style="margin-top:8px;">+ Add KPI</button>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + edgeStackHtml + '</div>',
    },
    'local-impact': {
      title: 'Local Impact Canvas Board',
      desc: 'Use this to design a needs-based STEAM initiative from discovery to measurable impact.',
      meta: 'Framework Asset: Local Impact Canvas',
      template:
        '<div class="board-header"><h4>Local Impact Canvas</h4><p>Build a chapter initiative based on verified need, not assumption.</p></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Community Discovery</h5>' +
            '<div class="board-row"><label class="board-label">Who are we listening to?</label><input class="board-input" placeholder="e.g. Grade 11 learners in Kimberley South"></div>' +
            '<div class="board-row"><label class="board-label">Verified problem statement</label><textarea class="board-textarea" placeholder="Describe the problem after talking to community stakeholders"></textarea></div>' +
          '</div>' +
          '<div class="board-card"><h5>Intervention Design</h5>' +
            '<div class="board-row"><label class="board-label">Lean STEAM intervention</label><textarea class="board-textarea" placeholder="e.g. 2-day digital literacy + coding foundation bootcamp"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Delivery mode</label><select class="board-select"><option>Workshop Series</option><option>School Tech Society</option><option>Vacation Programme</option><option>Hybrid Model</option></select></div>' +
          '</div>' +
          '<div class="board-card"><h5>Intrakulcha Growth</h5>' +
            '<div class="board-row"><label class="board-label">Member growth outcome</label><textarea class="board-textarea" placeholder="How this grows leadership, cultural intelligence, and technical skills"></textarea></div>' +
            '<label class="board-check"><input type="checkbox"> Includes structured facilitator reflection log</label>' +
            '<label class="board-check"><input type="checkbox"> Includes chapter role assignment</label>' +
          '</div>' +
          '<div class="board-card"><h5>Measurable Outcome</h5>' +
            '<div class="board-row"><label class="board-label">Primary metric</label><input class="board-input" placeholder="e.g. # of learners who complete first HTML page"></div>' +
            '<div class="board-row"><label class="board-label">Baseline / Target</label><input class="board-input" placeholder="Baseline 0, Target 30 in 4 weeks"></div>' +
            '<div class="board-row"><label class="board-label">Evidence source</label><input class="board-input" placeholder="Attendance + competency rubric + demo submissions"></div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'outreach-playbook': {
      title: 'GKSS Outreach Playbook Board',
      desc: 'Plan your chapter delivery assets for each phase of the session framework.',
      meta: 'Guide Asset: GKSS Outreach Playbook',
      template:
        '<div class="board-header"><h4>GKSS Outreach Playbook</h4><p>Build your chapter execution plan across the 5 session phases.</p></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Phase Assets</h5>' +
            '<label class="board-check"><input type="checkbox"> Context deck prepared (community-centred principles)</label>' +
            '<label class="board-check"><input type="checkbox"> Needs assessment prompts ready</label>' +
            '<label class="board-check"><input type="checkbox"> Chapter case examples collected</label>' +
            '<label class="board-check"><input type="checkbox"> Breakout canvas template ready</label>' +
            '<label class="board-check"><input type="checkbox"> Debrief commitment capture form ready</label>' +
          '</div>' +
          '<div class="board-card"><h5>Operational Notes</h5>' +
            '<div class="board-row"><label class="board-label">Technical transition plan</label><textarea class="board-textarea" placeholder="How participants move from main call to breakout and back"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Lead ownership</label><input class="board-input" placeholder="Muzi: Macro context | Creston: Execution + tools"></div>' +
          '</div>' +
        '</div>' +
        '<div class="board-card" style="margin-top: 10px;">' +
          '<h5>Task Board</h5>' +
          '<div class="board-list-builder">' +
            '<div class="board-list-item"><input class="board-input" placeholder="Task"><input class="board-input" placeholder="Owner"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>' +
            '<div class="board-list-item"><input class="board-input" placeholder="Task"><input class="board-input" placeholder="Owner"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>' +
          '</div>' +
          '<button class="board-mini-btn js-add-task" type="button">+ Add Task</button>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'measurement-kit': {
      title: 'Impact Measurement Kit Board',
      desc: 'Track baseline, target, and evidence so chapter impact is measurable and repeatable.',
      meta: 'Tool Asset: Impact Measurement Kit',
      template:
        '<div class="board-header"><h4>Impact Measurement Kit</h4><p>Move from vanity metrics to outcome metrics.</p></div>' +
        '<div class="board-card">' +
          '<h5>KPI Tracker</h5>' +
          '<table class="board-kpi-table"><thead><tr><th>KPI</th><th>Baseline</th><th>Target</th><th>Evidence</th></tr></thead>' +
          '<tbody class="kpi-rows">' +
            '<tr><td><input class="board-input" placeholder="# learners trained"></td><td><input class="board-input" placeholder="0"></td><td><input class="board-input" placeholder="40"></td><td><input class="board-input" placeholder="Attendance + portfolio"></td></tr>' +
            '<tr><td><input class="board-input" placeholder="# chapter mentors active"></td><td><input class="board-input" placeholder="3"></td><td><input class="board-input" placeholder="10"></td><td><input class="board-input" placeholder="Mentor logs"></td></tr>' +
          '</tbody></table>' +
          '<button class="board-mini-btn js-add-kpi" type="button" style="margin-top:8px;">+ Add KPI</button>' +
        '</div>' +
        '<div class="board-grid" style="margin-top:10px;">' +
          '<div class="board-card"><h5>Review Cadence</h5><div class="board-row"><label class="board-label">Reporting interval</label><select class="board-select"><option>Weekly</option><option>Bi-weekly</option><option>Monthly</option></select></div><div class="board-row"><label class="board-label">Decision trigger</label><textarea class="board-textarea" placeholder="When do we pivot the programme?"></textarea></div></div>' +
          '<div class="board-card"><h5>Scale Trigger</h5><div class="board-row"><label class="board-label">What result allows expansion?</label><textarea class="board-textarea" placeholder="Define threshold for scaling to another community"></textarea></div></div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'ecosystem-map': {
      title: 'Geekulcha Ecosystem Strategy Board',
      desc: 'Map mentors, partners, institutions, and conversion paths into sustainable operations.',
      meta: 'Network Asset: Geekulcha Ecosystem Connector',
      template:
        '<div class="board-header"><h4>Geekulcha Ecosystem Map</h4><p>Identify who supports each phase and how value flows.</p></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Stakeholder Map</h5>' +
            '<div class="board-list-builder stakeholder-list">' +
              '<div class="board-list-item"><input class="board-input" placeholder="Stakeholder"><input class="board-input" placeholder="Role / contribution"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>' +
              '<div class="board-list-item"><input class="board-input" placeholder="Stakeholder"><input class="board-input" placeholder="Role / contribution"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>' +
            '</div>' +
            '<button class="board-mini-btn js-add-stakeholder" type="button">+ Add Stakeholder</button>' +
          '</div>' +
          '<div class="board-card"><h5>Mentor &amp; Industry Flow</h5>' +
            '<div class="board-row"><label class="board-label">Mentor activation model</label><textarea class="board-textarea" placeholder="How 72 mentors are mapped to chapter challenges"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Industry knowledge lead engagement</label><textarea class="board-textarea" placeholder="How industry leads support design and implementation"></textarea></div>' +
          '</div>' +
        '</div>' +
        '<div class="board-card" style="margin-top: 10px;">' +
          '<h5>Embed &amp; Expand Notes</h5>' +
          '<div class="board-row"><label class="board-label">Commercialization / sustainability path</label><textarea class="board-textarea" placeholder="How this transitions from intervention to sustainable chapter operation"></textarea></div>' +
          '<div class="board-row"><label class="board-label">Partnership commitments</label><textarea class="board-textarea" placeholder="What each partner commits to"></textarea></div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'edge-methodology': {
      title: 'E.D.G.E. Methodology Board',
      desc: 'Interactive board for Empathize, Design, Grow, Evaluate as your operational standard.',
      meta: 'Framework Asset: E.D.G.E. Methodology',
      template:
        '<div class="board-header"><h4>The E.D.G.E. Methodology for Ecosystem Development</h4><p>Move from assumption-driven events to sustainable, measurable ecosystems.</p></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Empathize (Discovery)</h5>' +
            '<div class="board-row"><label class="board-label">Goal</label><input class="board-input" value="Uncover the actual digital or socio-economic bottleneck before intervention"></div>' +
            '<div class="board-row"><label class="board-label">Action</label><textarea class="board-textarea" placeholder="Stakeholder interviews: schools, youth, mentors, institutions"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Output</label><input class="board-input" value="Problem Definition Statement"></div>' +
          '</div>' +
          '<div class="board-card"><h5>Design (Architecture)</h5>' +
            '<div class="board-row"><label class="board-label">Goal</label><input class="board-input" value="Build lean targeted STEAM intervention from Phase 1 evidence"></div>' +
            '<div class="board-row"><label class="board-label">Action</label><textarea class="board-textarea" placeholder="Agile outreach planning + MVP programme design"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Output</label><input class="board-input" value="Localized curriculum / project roadmap"></div>' +
          '</div>' +
          '<div class="board-card"><h5>Grow (Execution &amp; Intrakulcha)</h5>' +
            '<div class="board-row"><label class="board-label">Goal</label><input class="board-input" value="Deploy intervention and upskill facilitators simultaneously"></div>' +
            '<div class="board-row"><label class="board-label">Action</label><textarea class="board-textarea" placeholder="Dual-purpose delivery: community impact + facilitator leadership growth"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Output</label><input class="board-input" value="Programme delivery + facilitator skills matrix"></div>' +
          '</div>' +
          '<div class="board-card"><h5>Evaluate (Metrics)</h5>' +
            '<div class="board-row"><label class="board-label">Goal</label><input class="board-input" value="Prove impact with actionable data for sustainability"></div>' +
            '<div class="board-row"><label class="board-label">Action</label><textarea class="board-textarea" placeholder="Track outcomes beyond vanity metrics"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Output</label><input class="board-input" value="Impact report + scaling / iteration plan"></div>' +
          '</div>' +
        '</div>' +
        '<div class="board-card" style="margin-top:10px;">' +
          '<h5>Positioning Statement for Session</h5>' +
          '<textarea class="board-textarea" placeholder="How you introduce E.D.G.E as NCDev&rsquo;s operational standard"></textarea>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + edgeStackHtml + '</div>'
    },
    'framework-compare': {
      title: 'Current vs E.D.G.E. Comparison Board',
      desc: 'Compare your current NCDev phase stack and the E.D.G.E model to choose best session delivery.',
      meta: 'Decision Tool: Session Fit Comparison',
      template:
        '<div class="board-header"><h4>Framework Comparison</h4><p>Use this to decide what to present as the main model during the summit session.</p></div>' +
        '<div class="board-card">' +
          '<h5>Side-by-Side Comparison Matrix</h5>' +
          '<table class="board-kpi-table"><thead><tr><th>Dimension</th><th>Current NCDev Flow</th><th>E.D.G.E Methodology</th></tr></thead><tbody>' +
            '<tr><td>Clarity for leaders</td><td><input class="board-input" value="Strong for implementation-focused audiences"></td><td><input class="board-input" value="Simple acronym, easy to teach fast"></td></tr>' +
            '<tr><td>Hands-on breakout fit</td><td><input class="board-input" value="High, ties directly to existing local impact tools"></td><td><input class="board-input" value="High, especially Empathize + Design stages"></td></tr>' +
            '<tr><td>Measurement emphasis</td><td><input class="board-input" value="Strong in Grow/Embed tracking"></td><td><input class="board-input" value="Strong in Evaluate phase"></td></tr>' +
            '<tr><td>Session time efficiency</td><td><input class="board-input" value="Can feel advanced if too many internal assets are explained"></td><td><input class="board-input" value="Very efficient for 45&ndash;60 minute breakout format"></td></tr>' +
            '<tr><td>Brand authority signal</td><td><input class="board-input" value="High when linked to NCDev protocol assets"></td><td><input class="board-input" value="High if positioned as NCDev E.D.G.E standard"></td></tr>' +
          '</tbody></table>' +
        '</div>' +
        '<div class="board-grid" style="margin-top:10px;">' +
          '<div class="board-card"><h5>What Works Best for this Session</h5><textarea class="board-textarea" placeholder="Recommendation: e.g. Lead with E.D.G.E for clarity, then show NCDev advanced stack as implementation layer"></textarea></div>' +
          '<div class="board-card"><h5>Final Delivery Choice</h5><div class="board-row"><label class="board-label">Primary model in live facilitation</label><select class="board-select"><option>Hybrid: E.D.G.E front, NCDev depth layer</option><option>E.D.G.E only</option><option>Current NCDev flow only</option></select></div><div class="board-row"><label class="board-label">Why this choice</label><textarea class="board-textarea" placeholder="Write your rationale for chapter leaders"></textarea></div></div>' +
        '</div>' +
        '<div class="board-grid" style="margin-top:10px;">' +
          '<div class="board-card"><h5>Current NCDev Flow Snapshot</h5>' + phaseStackHtml + '</div>' +
          '<div class="board-card"><h5>E.D.G.E Snapshot</h5>' + edgeStackHtml + '</div>' +
        '</div>'
    },
    'digital-readiness-matrix': {
      title: 'NCDev Digital Readiness Matrix&trade;',
      desc: 'Evaluate your community across 5 digital capability dimensions and map immediate intervention gaps.',
      meta: 'Assessment Tool: Phase 1 Evaluate & Extract',
      template:
        '<div class="board-header"><h4>Digital Readiness Matrix&trade;</h4><p>Score across 5 dimensions. Green (Ready) &rarr; Yellow (Developing) &rarr; Red (Critical Gap). Your scores trigger specific intervention pathways.</p></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>1. Hardware & Connectivity</h5>' +
            '<div class="board-row"><label class="board-label">Current State</label><textarea class="board-textarea" placeholder="Describe device availability, internet quality, repair capacity"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Score (1-5)</label><input type="number" min="1" max="5" class="board-input drm-score" data-category="hardware" placeholder="1 (Critical) to 5 (Full Ready)"></div>' +
            '<div class="board-row"><label class="board-label">If RED/YELLOW: Intervention Trigger</label><textarea class="board-textarea" placeholder="e.g. Partner with schools for venue + device loan program"></textarea></div>' +
          '</div>' +
          '<div class="board-card"><h5>2. Digital Literacy Foundation</h5>' +
            '<div class="board-row"><label class="board-label">Current State</label><textarea class="board-textarea" placeholder="Describe baseline tech comfort, app usage, troubleshooting independence"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Score (1-5)</label><input type="number" min="1" max="5" class="board-input drm-score" data-category="literacy" placeholder="1 (Critical) to 5 (Full Ready)"></div>' +
            '<div class="board-row"><label class="board-label">If RED/YELLOW: Intervention Trigger</label><textarea class="board-textarea" placeholder="e.g. Start with Tier 1 digital basics bootcamp (2 days)"></textarea></div>' +
          '</div>' +
          '<div class="board-card"><h5>3. STEAM Aptitude & Pathway Clarity</h5>' +
            '<div class="board-row"><label class="board-label">Current State</label><textarea class="board-textarea" placeholder="Describe maths/science confidence, coding exposure, career awareness of tech roles"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Score (1-5)</label><input type="number" min="1" max="5" class="board-input drm-score" data-category="aptitude" placeholder="1 (Critical) to 5 (Full Ready)"></div>' +
            '<div class="board-row"><label class="board-label">If RED/YELLOW: Intervention Trigger</label><textarea class="board-textarea" placeholder="e.g. Include career explorer modules + mentor role modeling"></textarea></div>' +
          '</div>' +
          '<div class="board-card"><h5>4. Institutional Support & Sustainability Ready</h5>' +
            '<div class="board-row"><label class="board-label">Current State</label><textarea class="board-textarea" placeholder="Describe school/partner commitment, venue permanence, champion buy-in, local funding"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Score (1-5)</label><input type="number" min="1" max="5" class="board-input drm-score" data-category="institutional" placeholder="1 (Critical) to 5 (Full Ready)"></div>' +
            '<div class="board-row"><label class="board-label">If RED/YELLOW: Intervention Trigger</label><textarea class="board-textarea" placeholder="e.g. Run 60-day pilot with school principal sign-off; build sustainability plan Phase 4"></textarea></div>' +
          '</div>' +
          '<div class="board-card"><h5>5. Economic Opportunity & Local Demand</h5>' +
            '<div class="board-row"><label class="board-label">Current State</label><textarea class="board-textarea" placeholder="Describe local jobs, industry tech needs, livelihood pathways post-training"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Score (1-5)</label><input type="number" min="1" max="5" class="board-input drm-score" data-category="economic" placeholder="1 (Critical) to 5 (Full Ready)"></div>' +
            '<div class="board-row"><label class="board-label">If RED/YELLOW: Intervention Trigger</label><textarea class="board-textarea" placeholder="e.g. Build job placement pathway; anchor program to local business mentor network"></textarea></div>' +
          '</div>' +
        '</div>' +
        '<div class="board-grid" style="margin-top:10px;">' +
          '<div class="board-card"><h5>Overall Readiness Score & Intervention Path</h5>' +
            '<div class="board-row"><label class="board-label">Average Score (auto-calc)</label><input type="text" readonly class="board-input drm-average" placeholder="Calculate from 5 scores above" style="background:#f9f9f9;"></div>' +
            '<div class="board-row"><label class="board-label">Readiness Profile</label><select class="board-select drm-profile-select">' +
              '<option>-- Select based on average score --</option>' +
              '<option>RED (1.0-2.0): Critical - High-risk, foundational interventions only</option>' +
              '<option>YELLOW (2.1-3.5): Developing - Hybrid approach with parallel upskilling</option>' +
              '<option>GREEN (3.6-5.0): Ready - Can launch standard NCDev full-stack programme</option>' +
            '</select></div>' +
            '<div class="board-row"><label class="board-label">Selected Intervention Path</label><textarea class="board-textarea" placeholder="Choose your Phase 2 strategy based on matrix results"></textarea></div>' +
          '</div>' +
          '<div class="board-card"><h5>Next Steps (Phase 2: Design & Deploy)</h5>' +
            '<div class="board-row"><label class="board-label">Immediate Resource Request</label><textarea class="board-textarea" placeholder="e.g. Borrow NCDev Academy Lite LMS + assign Tier 1 curriculum modules"></textarea></div>' +
            '<div class="board-row"><label class="board-label">Quick Win (Week 1)</label><input class="board-input" placeholder="One small proof-of-concept to build momentum"></div>' +
            '<div class="board-row"><label class="board-label">Facilitator Lead</label><input class="board-input" placeholder="Who owns Phase 2 design sprint?"></div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'commitment-idea': {
      title: 'Commitment Builder: STEAM Programme Idea',
      desc: 'Turn your first commitment into a concrete programme concept.',
      meta: 'What You Leave With #1',
      template:
        '<div class="board-header">' +
          '<h4>One STEAM Programme Idea</h4>' +
          '<p>Ground this in real local need and define your first implementation sprint.</p>' +
          '<div class="board-progress"><span class="progress-label">Progress:</span><div class="progress-bar"><div class="progress-fill" id="progress-idea" style="width:0%"></div></div></div>' +
        '</div>' +
        '<div class="board-grid">' +
          '<div class="board-card">' +
            '<h5>Problem &amp; Audience <span class="field-required">*</span></h5>' +
            '<p class="card-hint">Describe who this is for and what need you identified.</p>' +
            '<div class="board-row">' +
              '<label class="board-label">Community <span class="field-required">*</span></label>' +
              '<input class="board-input board-input-focus" placeholder="e.g. Grade 11 learners in Soweto">' +
            '</div>' +
            '<div class="board-row">' +
              '<label class="board-label">Verified need <span class="field-required">*</span></label>' +
              '<textarea class="board-textarea char-counter" placeholder="e.g. Zero exposure to software development despite strong academic background" maxlength="300" data-maxchars="300"></textarea>' +
              '<span class="char-count">0 / 300</span>' +
            '</div>' +
          '</div>' +
          '<div class="board-card">' +
            '<h5>Programme Design <span class="field-required">*</span></h5>' +
            '<p class="card-hint">Define your programme name and first sprint deliverable.</p>' +
            '<div class="board-row">' +
              '<label class="board-label">Programme name <span class="field-required">*</span></label>' +
              '<input class="board-input board-input-focus" placeholder="e.g. GenAI Bootcamp for Educators">' +
            '</div>' +
            '<div class="board-row">' +
              '<label class="board-label">First 30-day deliverable <span class="field-required">*</span></label>' +
              '<textarea class="board-textarea char-counter" placeholder="e.g. 20 educators complete intro module + demo project submission" maxlength="300" data-maxchars="300"></textarea>' +
              '<span class="char-count">0 / 300</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'commitment-improvement': {
      title: 'Commitment Builder: Outreach Improvement',
      desc: 'Define one high-impact improvement to your chapter outreach model.',
      meta: 'What You Leave With #2',
      template:
        '<div class="board-header">' +
          '<h4>One Outreach Improvement</h4>' +
          '<p>Refine your current model to be more structured, responsive, and scalable.</p>' +
          '<div class="board-progress"><span class="progress-label">Progress:</span><div class="progress-bar"><div class="progress-fill" id="progress-improvement" style="width:0%"></div></div></div>' +
        '</div>' +
        '<div class="board-grid">' +
          '<div class="board-card">' +
            '<h5>Current Challenge <span class="field-required">*</span></h5>' +
            '<p class="card-hint">What pain point are you trying to solve?</p>' +
            '<div class="board-row">' +
              '<label class="board-label">What is not working? <span class="field-required">*</span></label>' +
              '<textarea class="board-textarea char-counter" placeholder="e.g. Ad-hoc community engagement, no systematic process for capturing needs" maxlength="300" data-maxchars="300"></textarea>' +
              '<span class="char-count">0 / 300</span>' +
            '</div>' +
          '</div>' +
          '<div class="board-card">' +
            '<h5>Improvement Plan <span class="field-required">*</span></h5>' +
            '<p class="card-hint">Define the concrete change you will implement.</p>' +
            '<div class="board-row">' +
              '<label class="board-label">Specific change <span class="field-required">*</span></label>' +
              '<textarea class="board-textarea char-counter" placeholder="e.g. Monthly community listening sessions with structured interview template" maxlength="300" data-maxchars="300"></textarea>' +
              '<span class="char-count">0 / 300</span>' +
            '</div>' +
            '<div class="board-row">' +
              '<label class="board-label">Owner <span class="field-required">*</span></label>' +
              '<input class="board-input board-input-focus" placeholder="Name the person driving this change" />' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'commitment-metric': {
      title: 'Commitment Builder: Measurable Outcome',
      desc: 'Define one clear metric, data source, and review rhythm.',
      meta: 'What You Leave With #3',
      template:
        '<div class="board-header">' +
          '<h4>One Measurable Outcome</h4>' +
          '<p>Choose one signal that proves real impact.</p>' +
          '<div class="board-progress"><span class="progress-label">Progress:</span><div class="progress-bar"><div class="progress-fill" id="progress-metric" style="width:0%"></div></div></div>' +
        '</div>' +
        '<div class="board-grid">' +
          '<div class="board-card">' +
            '<h5>Metric Definition <span class="field-required">*</span></h5>' +
            '<p class="card-hint">Choose one clear, measurable outcome.</p>' +
            '<div class="board-row">' +
              '<label class="board-label">Metric name <span class="field-required">*</span></label>' +
              '<input class="board-input board-input-focus" placeholder="e.g. learners completing capstone project">' +
            '</div>' +
            '<div class="board-row">' +
              '<label class="board-label">Baseline and target <span class="field-required">*</span></label>' +
              '<input class="board-input board-input-focus" placeholder="e.g. Baseline: 2 learners now, Target: 25 in 6 months">' +
            '</div>' +
          '</div>' +
          '<div class="board-card">' +
            '<h5>Measurement Protocol <span class="field-required">*</span></h5>' +
            '<p class="card-hint">Define how you will track and review this metric.</p>' +
            '<div class="board-row">' +
              '<label class="board-label">Data source <span class="field-required">*</span></label>' +
              '<textarea class="board-textarea char-counter" placeholder="e.g. Learning portal attendance logs + project submission tracker + facilitator notes" maxlength="250" data-maxchars="250"></textarea>' +
              '<span class="char-count">0 / 250</span>' +
            '</div>' +
            '<div class="board-row">' +
              '<label class="board-label">Review cadence <span class="field-required">*</span></label>' +
              '<select class="board-select"><option value="">-- Select frequency --</option><option>Weekly</option><option>Bi-weekly</option><option>Monthly</option><option>Quarterly</option></select>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top: 10px;">' + phaseStackHtml + '</div>'
    },
    'intervention-blueprint': {
      title: 'NCDev Intervention Blueprint&trade; (Phase 2)',
      desc: 'Map Readiness Scores to NCDev Tech Stacks and Proprietary Curriculums.',
      meta: 'Phase 2: Design & Deploy',
      template:
        '<div class="board-header"><h4>NCDev Intervention Blueprint&trade;</h4></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Routing Matrix</h5>' +
            '<div class="board-row"><label class="board-label">Score 1-2 (Low)</label><p style="font-size:0.8rem">Deploy <strong>Foundation Module</strong> (Offline-first, digital basics).</p></div>' +
            '<div class="board-row"><label class="board-label">Score 3 (Med)</label><p style="font-size:0.8rem">Deploy <strong>GenAI Accelerator</strong> (5-day applied prompt engineering).</p></div>' +
            '<div class="board-row"><label class="board-label">Score 4-5 (High)</label><p style="font-size:0.8rem">Deploy <strong>Academy Core</strong> (AI Software Developer Course via LMS).</p></div>' +
          '</div>' +
          '<div class="board-card"><h5>NCDev Tech Stack</h5>' +
            '<div class="board-row"><label class="board-label">LMS Engine</label><input type="text" class="board-input" value="Custom WordPress/Laravel Architecture"></div>' +
            '<div class="board-row"><label class="board-label">Modular Delivery</label><input type="text" class="board-input" value="Pre-configured environments only."></div>' +
          '</div>' +
          '<div class="board-card"><h5>Localized Output Rule</h5>' +
            '<p style="font-size:0.8rem; margin-bottom:8px;">Every cohort must build a functional prototype for a local entity.</p>' +
            '<textarea class="board-textarea" placeholder="Identify the client (e.g., SEO platform for local river adventure startup)"></textarea>' +
          '</div>' +
        '</div>'
    },
    'facilitator-upskilling': {
      title: 'Facilitator Upskilling Model&trade; (Phase 3)',
      desc: 'The Tri-Level Growth Matrix turning chapter leaders into tech professionals.',
      meta: 'Phase 3: Grow & Generate',
      template:
        '<div class="board-header"><h4>Facilitator Upskilling Model&trade; (Intrakulcha)</h4></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Level 1: Community Coordinator</h5>' +
            '<div class="board-row"><label class="board-label">Mission</label><p style="font-size:0.8rem">Establish school tech societies / basics.</p></div>' +
            '<div class="board-row"><label class="board-label">Leader Assigned</label><input type="text" class="board-input" placeholder="Name"></div>' +
          '</div>' +
          '<div class="board-card"><h5>Level 2: Technical Lead</h5>' +
            '<div class="board-row"><label class="board-label">Mission</label><p style="font-size:0.8rem">Manage Academy LMS / GenAI Bootcamps.</p></div>' +
            '<div class="board-row"><label class="board-label">Leader Assigned</label><input type="text" class="board-input" placeholder="Name"></div>' +
          '</div>' +
          '<div class="board-card"><h5>Level 3: Solutions Architect</h5>' +
            '<div class="board-row"><label class="board-label">Mission</label><p style="font-size:0.8rem">Oversee localized SME web/app build.</p></div>' +
            '<div class="board-row"><label class="board-label">Leader Assigned</label><input type="text" class="board-input" placeholder="Name"></div>' +
          '</div>' +
        '</div>'
    },
    'lcno-commercialization': {
      title: 'LCNO Commercialization Blueprint&trade; (Phase 4)',
      desc: 'Transitioning from temporary intervention to self-sustaining tech node.',
      meta: 'Phase 4: Embed & Expand',
      template:
        '<div class="board-header"><h4>LCNO Commercialization Blueprint&trade;</h4></div>' +
        '<div class="board-grid">' +
          '<div class="board-card"><h5>Impact-to-Equity (Data)</h5>' +
            '<p style="font-size:0.8rem; margin-bottom:8px;">Convert Phase 3 metrics into funding pitches.</p>' +
            '<textarea class="board-textarea" placeholder="List key ROI metrics to show municipalities"></textarea>' +
          '</div>' +
          '<div class="board-card"><h5>LCNO Anchoring (Infrastructure)</h5>' +
            '<p style="font-size:0.8rem; margin-bottom:8px;">Physical connectivity plan.</p>' +
            '<div class="board-row"><label class="board-label">ICASA Target</label><input type="text" class="board-input" placeholder="Licensing status/timeline"></div>' +
          '</div>' +
          '<div class="board-card"><h5>SME Integration (Economic)</h5>' +
            '<p style="font-size:0.8rem; margin-bottom:8px;">Connecting trained developers to local business.</p>' +
            '<textarea class="board-textarea" placeholder="List local retail/tourism businesses that will hire the cohort"></textarea>' +
          '</div>' +
        '</div>'
    }
  };

  function goToSlide(n) {
    if (n < 1 || n > totalSlides) return;
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove('active');
    }
    document.querySelector('.slide[data-slide="' + n + '"]').classList.add('active');
    currentSlide = n;
    updateControls();
  }

  function updateControls() {
    var label = currentSlide + ' / ' + totalSlides;
    slideCounter.textContent = label;
    navCounter.textContent = label;
    prevBtn.disabled = currentSlide === 1;
    nextBtn.disabled = currentSlide === totalSlides;
    updatePhaseIndicator(currentSlide);
  }

  function updatePhaseIndicator(slideNum) {
    // Phase mapping: 1-5 (Context), 6-7 (Frameworks), 8-11 (Examples), 12 (Hands-On), 13-15 (Closeout)
    var phaseNum = 1;
    if (slideNum >= 1 && slideNum <= 5) phaseNum = 1;
    else if (slideNum >= 6 && slideNum <= 7) phaseNum = 2;
    else if (slideNum >= 8 && slideNum <= 11) phaseNum = 3;
    else if (slideNum === 12) phaseNum = 4;
    else if (slideNum >= 13) phaseNum = 5;

    // Update phase badges
    var phaseBadges = document.querySelectorAll('.progress-phase');
    phaseBadges.forEach(function(badge) {
      badge.classList.remove('active');
      if (parseInt(badge.getAttribute('data-phase')) === phaseNum) {
        badge.classList.add('active');
      }
    });
  }

  prevBtn.addEventListener('click', function() { goToSlide(currentSlide - 1); });
  nextBtn.addEventListener('click', function() { goToSlide(currentSlide + 1); });

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        toggleFullscreen();
      }
    } else if (e.key === 'Escape') {
      exitFullscreen();
    }
  });

  // Fullscreen
  function toggleFullscreen() {
    if (slideViewer.classList.contains('fullscreen-mode')) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  }

  function enterFullscreen() {
    slideViewer.classList.add('fullscreen-mode');
    document.body.style.overflow = 'hidden';
    if (slideViewer.requestFullscreen) {
      slideViewer.requestFullscreen().catch(function() {});
    } else if (slideViewer.webkitRequestFullscreen) {
      slideViewer.webkitRequestFullscreen();
    } else if (slideViewer.msRequestFullscreen) {
      slideViewer.msRequestFullscreen();
    }
  }

  function exitFullscreen() {
    slideViewer.classList.remove('fullscreen-mode');
    document.body.style.overflow = '';
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(function() {});
    } else if (document.webkitFullscreenElement) {
      document.webkitExitFullscreen();
    } else if (document.msFullscreenElement) {
      document.msExitFullscreen();
    }
  }

  fullscreenBtn.addEventListener('click', toggleFullscreen);

  document.addEventListener('fullscreenchange', function() {
    if (!document.fullscreenElement) {
      slideViewer.classList.remove('fullscreen-mode');
      document.body.style.overflow = '';
    }
  });
  document.addEventListener('webkitfullscreenchange', function() {
    if (!document.webkitFullscreenElement) {
      slideViewer.classList.remove('fullscreen-mode');
      document.body.style.overflow = '';
    }
  });

  // Touch swipe support
  var touchStartX = 0;
  var touchStartY = 0;
  var viewport = document.getElementById('slideViewport');
  
  viewport.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  viewport.addEventListener('touchend', function(e) {
    var touchEndX = e.changedTouches[0].screenX;
    var touchEndY = e.changedTouches[0].screenY;
    var diffX = touchStartX - touchEndX;
    var diffY = touchStartY - touchEndY;
    // Only trigger if horizontal swipe is dominant
    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
      if (diffX > 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  // Initialize
  updateControls();

  function openBoard(boardId) {
    var board = boardCatalog[boardId];
    if (!board) return;
    activeBoardId = boardId;
    boardTitle.textContent = board.title;
    boardDesc.textContent = board.desc;
    boardMeta.textContent = board.meta;
    boardDynamicContent.innerHTML = board.template;
    boardModal.classList.add('open');
    boardModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // Announce board open to screen readers
    var announce = document.getElementById('boardAnnouncement');
    if (announce) announce.textContent = 'Opened ' + board.title + '. Press Escape or click close button to exit.';
    // Initialize board UX features
    initializeBoardUX();
    // Focus on close button for keyboard navigation
    setTimeout(function() { boardCloseBtn.focus(); }, 100);
  }

  function initializeBoardUX() {
    // Initialize character counters
    var charCounters = document.querySelectorAll('.char-counter');
    charCounters.forEach(function(textarea) {
      var maxChars = parseInt(textarea.getAttribute('data-maxchars')) || 300;
      var charCountEl = textarea.nextElementSibling;
      
      function updateCharCount() {
        var count = textarea.value.length;
        var remaining = maxChars - count;
        var fillPercent = (count / maxChars) * 100;
        
        if (charCountEl) {
          charCountEl.textContent = count + ' / ' + maxChars;
        }
        
        // Change warning styles
        textarea.classList.remove('warn', 'error');
        if (count > maxChars * 0.85) {
          textarea.classList.add('warn');
        }
        if (count > maxChars * 0.95) {
          textarea.classList.add('error');
        }
      }
      
      textarea.addEventListener('input', updateCharCount);
      updateCharCount();
    });
    
    // Initialize progress bars
    var progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach(function(progressEl) {
      updateBoardProgress(progressEl.id);
    });
    
    // Add input event listeners for progress tracking
    var boardInputs = document.querySelectorAll('.board-input, .board-textarea, .board-select');
    boardInputs.forEach(function(input) {
      input.addEventListener('input', function() {
        var progressId = null;
        if (document.getElementById('progress-idea')) progressId = 'progress-idea';
        if (document.getElementById('progress-improvement')) progressId = 'progress-improvement';
        if (document.getElementById('progress-metric')) progressId = 'progress-metric';
        if (progressId) updateBoardProgress(progressId);
      });
    });
  }
  
  function updateBoardProgress(progressId) {
    var progressFill = document.getElementById(progressId);
    if (!progressFill) return;
    
    // Find all required fields (those with .field-required marker in preceding label)
    var labels = document.querySelectorAll('.board-label');
    var totalRequired = 0;
    var filledRequired = 0;
    
    labels.forEach(function(label) {
      var hasRequired = label.textContent.includes('*');
      if (hasRequired) {
        totalRequired++;
        // Find the associated input
        var input = label.parentElement.querySelector('.board-input, .board-textarea, .board-select');
        if (input && input.value.trim()) {
          filledRequired++;
        }
      }
    });
    
    if (totalRequired === 0) return;
    
    var fillPercent = (filledRequired / totalRequired) * 100;
    progressFill.style.width = fillPercent + '%';
    
    // Change color based on progress
    progressFill.classList.remove('low', 'med', 'high');
    if (fillPercent < 33) {
      progressFill.classList.add('low');
    } else if (fillPercent < 66) {
      progressFill.classList.add('med');
    } else {
      progressFill.classList.add('high');
    }
  }

  function closeBoard() {
    boardModal.classList.remove('open');
    boardModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Trap focus back to trigger button
    var trigger = document.querySelector('[data-board="' + activeBoardId + '"]');
    if (trigger) setTimeout(function() { trigger.focus(); }, 100);
  }

  function slugify(name) {
    return String(name || 'strategy-board').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  async function renderBoardCanvas() {
    if (!window.html2canvas) {
      alert('Image/PDF engine is still loading. Please try again in a moment.');
      return null;
    }
    return window.html2canvas(boardCapture, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
  }

  async function downloadBoardImage() {
    downloadBoardImageBtn.classList.add('loading');
    downloadBoardImageBtn.disabled = true;
    try {
      var canvas = await renderBoardCanvas();
      if (!canvas) throw new Error('Failed to render board');
      var link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = slugify(boardTitle.textContent) + '.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('Could not download image. Please try again or use Print/Save PDF instead.');
      console.error('Download image error:', err);
    } finally {
      downloadBoardImageBtn.classList.remove('loading');
      downloadBoardImageBtn.disabled = false;
    }
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  async function downloadBoardPdf() {
    downloadBoardPdfBtn.classList.add('loading');
    downloadBoardPdfBtn.disabled = true;
    try {
      // Get organization name
      var orgNameInput = document.getElementById('prototypeOrgName');
      var orgName = orgNameInput ? orgNameInput.value.trim() : 'Organization';
      if (!orgName) orgName = 'Organization';

      // Create a temporary container to hold all content for PDF
      var tempContainer = document.createElement('div');
      tempContainer.style.cssText = 'position: absolute; left: -9999px; top: 0; width: 1200px; background: white; padding: 40px; font-family: Arial, sans-serif;';
      
      // Add header with organization name
      var header = document.createElement('div');
      header.style.cssText = 'margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #333;';
      header.innerHTML = '<h2 style="margin: 0 0 10px 0; font-size: 28px; color: #333;">' + escapeHtml(orgName) + '</h2><p style="margin: 0; color: #666; font-size: 14px;">NCDev Strategy Board & Measurement Report</p>';
      tempContainer.appendChild(header);

      // Clone and add strategy board
      var boardClone = document.getElementById('boardCapture').cloneNode(true);
      boardClone.style.cssText = 'margin-bottom: 30px;';
      tempContainer.appendChild(boardClone);

      // Add measurement strip
      var measurementSection = document.querySelector('.prototype-measurement');
      if (measurementSection) {
        var measurementClone = measurementSection.cloneNode(true);
        measurementClone.style.cssText = 'margin-top: 30px; padding-top: 20px; border-top: 2px solid #ddd;';
        tempContainer.appendChild(measurementClone);
      }

      document.body.appendChild(tempContainer);

      // Render entire container to canvas
      var canvas = await window.html2canvas(tempContainer, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false
      });

      document.body.removeChild(tempContainer);

      if (!canvas) throw new Error('Failed to render board');
      if (!window.jspdf || !window.jspdf.jsPDF) {
        alert('PDF engine loading. Please try again in a moment.');
        window.print();
        return;
      }

      var jsPDF = window.jspdf.jsPDF;
      var pdf = new jsPDF('p', 'mm', 'a4');
      var pageWidth = pdf.internal.pageSize.getWidth() - 16;
      var pageHeight = pdf.internal.pageSize.getHeight() - 16;
      var imgData = canvas.toDataURL('image/png');
      var ratio = canvas.height / canvas.width;
      var imgHeight = pageWidth * ratio;

      if (imgHeight <= pageHeight) {
        pdf.addImage(imgData, 'PNG', 8, 8, pageWidth, imgHeight);
      } else {
        var sourceY = 0;
        var pageIndex = 0;
        var pageCanvas = document.createElement('canvas');
        var pageCtx = pageCanvas.getContext('2d');
        var sliceHeightPx = Math.floor((pageHeight / pageWidth) * canvas.width);
        pageCanvas.width = canvas.width;

        while (sourceY < canvas.height) {
          if (pageIndex > 0) pdf.addPage();
          var remaining = canvas.height - sourceY;
          var actualSlice = Math.min(sliceHeightPx, remaining);
          pageCanvas.height = actualSlice;
          pageCtx.clearRect(0, 0, pageCanvas.width, actualSlice);
          pageCtx.drawImage(canvas, 0, sourceY, canvas.width, actualSlice, 0, 0, canvas.width, actualSlice);
          var sliceData = pageCanvas.toDataURL('image/png');
          var sliceHeightMm = (actualSlice / canvas.width) * pageWidth;
          pdf.addImage(sliceData, 'PNG', 8, 8, pageWidth, sliceHeightMm);
          sourceY += actualSlice;
          pageIndex += 1;
        }
      }

      var fileName = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-strategy-board.pdf';
      pdf.save(fileName);
    } catch (err) {
      alert('Could not create PDF. Please try Print/Save PDF instead.');
      console.error('PDF generation error:', err);
    } finally {
      downloadBoardPdfBtn.classList.remove('loading');
      downloadBoardPdfBtn.disabled = false;
    }
  }

  function bindBoardTriggers() {
    var triggers = document.querySelectorAll('.board-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function() {
        var boardId = this.getAttribute('data-board');
        openBoard(boardId);
      });
      triggers[i].addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var boardId = this.getAttribute('data-board');
          openBoard(boardId);
        }
      });
      // Make resource cards keyboard accessible
      if (!triggers[i].hasAttribute('tabindex')) {
        triggers[i].setAttribute('tabindex', '0');
      }
      if (!triggers[i].hasAttribute('role')) {
        triggers[i].setAttribute('role', 'button');
      }
    }
  }

  bindBoardTriggers();

  boardCloseBtn.addEventListener('click', closeBoard);
  boardModal.addEventListener('click', function(e) {
    if (e.target && e.target.getAttribute('data-close-board') === 'true') closeBoard();
  });

  // Swipe-to-close gesture on mobile (swipe down from top of modal)
  var touchStartY = 0;
  var touchStartX = 0;
  boardModal.addEventListener('touchstart', function(e) {
    if (!boardModal.classList.contains('open')) return;
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  boardModal.addEventListener('touchend', function(e) {
    if (!boardModal.classList.contains('open')) return;
    var touchEndY = e.changedTouches[0].clientY;
    var touchEndX = e.changedTouches[0].clientX;
    var diffY = touchEndY - touchStartY;
    var diffX = Math.abs(touchEndX - touchStartX);
    // Close on downward swipe from top (> 80px down, minimal horizontal movement)
    if (diffY > 80 && diffX < 50 && touchStartY < 60) {
      closeBoard();
    }
  }, { passive: true });

  downloadBoardImageBtn.addEventListener('click', downloadBoardImage);
  downloadBoardPdfBtn.addEventListener('click', downloadBoardPdf);
  printBoardBtn.addEventListener('click', function() { window.print(); });
  resetBoardBtn.addEventListener('click', function() {
    if (!activeBoardId) return;
    if (confirm('Clear all board edits? This cannot be undone.')) {
      openBoard(activeBoardId);
    }
  });

  boardDynamicContent.addEventListener('click', function(e) {
    if (e.target.classList.contains('js-remove-row')) {
      var row = e.target.closest('.board-list-item');
      if (row) row.remove();
    }
    if (e.target.classList.contains('js-add-task')) {
      var list = boardDynamicContent.querySelector('.board-list-builder');
      if (!list) return;
      var rowHtml = '<div class="board-list-item"><input class="board-input" placeholder="Task"><input class="board-input" placeholder="Owner"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>';
      list.insertAdjacentHTML('beforeend', rowHtml);
    }
    if (e.target.classList.contains('js-add-stakeholder')) {
      var sList = boardDynamicContent.querySelector('.stakeholder-list');
      if (!sList) return;
      var sRow = '<div class="board-list-item"><input class="board-input" placeholder="Stakeholder"><input class="board-input" placeholder="Role / contribution"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>';
      sList.insertAdjacentHTML('beforeend', sRow);
    }
    if (e.target.classList.contains('js-add-kpi')) {
      var kpiRows = boardDynamicContent.querySelector('.kpi-rows');
      if (!kpiRows) return;
      var kRow = '<tr><td><input class="board-input" placeholder="KPI name"></td><td><input class="board-input" placeholder="Baseline"></td><td><input class="board-input" placeholder="Target"></td><td><input class="board-input" placeholder="Evidence source"></td></tr>';
      kpiRows.insertAdjacentHTML('beforeend', kRow);
    }
    if (e.target.classList.contains('js-add-sticky')) {
      var targetClass = e.target.getAttribute('data-target');
      if (!targetClass) return;
      var stickyList = boardDynamicContent.querySelector('.' + targetClass);
      if (!stickyList) return;
      var stickyRow = '<div class="board-list-item"><input class="board-input" placeholder="Sticky note title"><input class="board-input" placeholder="Detail"><button class="board-mini-btn js-remove-row" type="button">Remove</button></div>';
      stickyList.insertAdjacentHTML('beforeend', stickyRow);
    }
  });

  // Utility: Debounce function for performance
  function debounce(func, wait) {
    var timeout;
    return function executedFunction() {
      var context = this;
      var args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(function() { func.apply(context, args); }, wait);
    };
  }

  // Digital Readiness Matrix Scoring Logic with debouncing
  var updateDrmScores = debounce(function(boardContent) {
    if (!boardContent) return;
    var scores = boardContent.querySelectorAll('.drm-score');
    var total = 0;
    var count = 0;
    for (var i = 0; i < scores.length; i++) {
      var val = parseInt(scores[i].value, 10);
      if (!isNaN(val) && val >= 1 && val <= 5) {
        total += val;
        count++;
      }
    }
    var average = count > 0 ? (total / count).toFixed(1) : 0;
    var avgField = boardContent.querySelector('.drm-average');
    if (avgField) {
      avgField.value = average;
      // Auto-set profile based on average
      var profileSelect = boardContent.querySelector('.drm-profile-select');
      if (profileSelect) {
        if (average <= 2.0) {
          profileSelect.value = 'RED (1.0-2.0): Critical - High-risk, foundational interventions only';
        } else if (average <= 3.5) {
          profileSelect.value = 'YELLOW (2.1-3.5): Developing - Hybrid approach with parallel upskilling';
        } else {
          profileSelect.value = 'GREEN (3.6-5.0): Ready - Can launch standard NCDev full-stack programme';
        }
      }
    }
  }, 300);

  boardDynamicContent.addEventListener('input', function(e) {
    if (e.target.classList.contains('drm-score')) {
      updateDrmScores(boardDynamicContent);
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && boardModal.classList.contains('open')) {
      closeBoard();
    }
    // Focus trap: Keep focus within modal when open
    if (e.key === 'Tab' && boardModal.classList.contains('open')) {
      var focusableElements = boardModal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      var firstElement = focusableElements[0];
      var lastElement = focusableElements[focusableElements.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    }
  });

  // Inline drag-and-drop prototype
  var stickyBank = document.getElementById('stickyBank');
  var prototypeNoteInput = document.getElementById('prototypeNoteInput');
  var prototypeNoteColor = document.getElementById('prototypeNoteColor');
  var prototypeAddNoteBtn = document.getElementById('prototypeAddNoteBtn');
  var prototypeResetBtn = document.getElementById('prototypeResetBtn');
  var prototypeKpiRows = document.getElementById('prototypeKpiRows');
  var prototypeAddKpiBtn = document.getElementById('prototypeAddKpiBtn');

  function createPrototypeSticky(text, colorClass) {
    var note = document.createElement('div');
    note.className = 'sticky-note ' + (colorClass || 'sticky-yellow');
    note.setAttribute('draggable', 'true');
    note.id = 'sticky-' + Date.now() + '-' + Math.floor(Math.random() * 10000);

    var textSpan = document.createElement('span');
    textSpan.className = 'sticky-text';
    textSpan.textContent = text;

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'sticky-remove';
    removeBtn.setAttribute('aria-label', 'Remove note');
    removeBtn.textContent = '\u00D7';

    removeBtn.addEventListener('click', function() {
      note.remove();
    });

    note.addEventListener('dblclick', function() {
      var updated = prompt('Edit sticky note', textSpan.textContent);
      if (updated !== null && updated.trim() !== '') textSpan.textContent = updated.trim();
    });

    note.addEventListener('dragstart', function(e) {
      e.dataTransfer.setData('text/plain', note.id);
      e.dataTransfer.effectAllowed = 'move';
    });

    note.appendChild(textSpan);
    note.appendChild(removeBtn);
    return note;
  }

  function addPrototypeNoteFromInput() {
    if (!prototypeNoteInput || !stickyBank) return;
    var value = prototypeNoteInput.value.trim();
    if (!value) return;
    var note = createPrototypeSticky(value, prototypeNoteColor ? prototypeNoteColor.value : 'sticky-yellow');
    stickyBank.appendChild(note);
    prototypeNoteInput.value = '';
    prototypeNoteInput.focus();
  }

  function seedPrototypeNotes() {
    if (!stickyBank) return;
    stickyBank.innerHTML = '';
    var seeds = [
      { text: 'Local Heritage Tourism', color: 'sticky-yellow' },
      { text: 'Emerging Clothing Brands', color: 'sticky-pink' },
      { text: 'Agricultural Co-ops', color: 'sticky-green' },
      { text: 'Good mobile penetration, no laptops', color: 'sticky-blue' },
      { text: '5-Day GenAI Bootcamp', color: 'sticky-yellow' },
      { text: 'Academy LMS', color: 'sticky-pink' },
      { text: 'SEO booking site for river adventures', color: 'sticky-green' },
      { text: 'Initiate ICASA licensing', color: 'sticky-blue' }
    ];
    for (var i = 0; i < seeds.length; i++) {
      stickyBank.appendChild(createPrototypeSticky(seeds[i].text, seeds[i].color));
    }
  }

  function addPrototypeKpiRow() {
    if (!prototypeKpiRows) return;
    var rowHtml = '<tr><td><input class="board-input" placeholder="KPI name"></td><td><input class="board-input" placeholder="Baseline"></td><td><input class="board-input" placeholder="Target"></td><td><input class="board-input" placeholder="Evidence source"></td><td><button type="button" class="board-mini-btn js-prototype-remove-kpi">Remove</button></td></tr>';
    prototypeKpiRows.insertAdjacentHTML('beforeend', rowHtml);
  }

  function bindPrototypeDropzones() {
    var zones = document.querySelectorAll('.canvas-dropzone');
    for (var i = 0; i < zones.length; i++) {
      zones[i].addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('is-over');
      });
      zones[i].addEventListener('dragleave', function() {
        this.classList.remove('is-over');
      });
      zones[i].addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('is-over');
        var noteId = e.dataTransfer.getData('text/plain');
        if (!noteId) return;
        var note = document.getElementById(noteId);
        if (note) this.appendChild(note);
      });
    }
  }

  async function downloadPrototypeImage() {
    var prototypeWrap = document.getElementById('inlinePrototype');
    if (!prototypeWrap || !window.html2canvas) {
      alert('Please wait for the image engine to load.');
      return;
    }
    var btn = document.getElementById('prototypeDownloadImageBtn');
    if (btn) {
      btn.classList.add('loading');
      btn.disabled = true;
    }
    try {
      var canvas = await window.html2canvas(prototypeWrap, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false
      });
      var link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = 'strategy-board.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('Could not download image. Please try again.');
      console.error('Download image error:', err);
    } finally {
      if (btn) {
        btn.classList.remove('loading');
        btn.disabled = false;
      }
    }
  }

  async function downloadPrototypePdf() {
    var prototypeWrap = document.getElementById('inlinePrototype');
    if (!prototypeWrap || !window.html2canvas || !window.jspdf) {
      alert('PDF engines are still loading. Please try again in a moment.');
      return;
    }
    var btn = document.getElementById('prototypeDownloadPdfBtn');
    if (btn) {
      btn.classList.add('loading');
      btn.disabled = true;
    }
    try {
      // Get organization name
      var orgNameInput = document.getElementById('prototypeOrgName');
      var orgName = orgNameInput ? orgNameInput.value.trim() : 'Organization';
      if (!orgName) orgName = 'Organization';

      // Create a temporary container to hold all content for PDF
      var tempContainer = document.createElement('div');
      tempContainer.style.cssText = 'position: absolute; left: -9999px; top: 0; width: 1200px; background: white; padding: 40px; font-family: Arial, sans-serif;';
      
      // Add header with organization name
      var header = document.createElement('div');
      header.style.cssText = 'margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #333;';
      header.innerHTML = '<h2 style="margin: 0 0 10px 0; font-size: 28px; color: #333;">' + escapeHtml(orgName) + '</h2><p style="margin: 0; color: #666; font-size: 14px;">NCDev Strategy Board & Measurement Report</p>';
      tempContainer.appendChild(header);

      // Clone and add strategy board
      var boardClone = prototypeWrap.cloneNode(true);
      boardClone.id = '';
      boardClone.style.cssText = 'margin-bottom: 30px;';
      tempContainer.appendChild(boardClone);

      // Add measurement strip
      var measurementSection = document.querySelector('.prototype-measurement');
      if (measurementSection) {
        var measurementClone = measurementSection.cloneNode(true);
        measurementClone.style.cssText = 'margin-top: 30px; padding-top: 20px; border-top: 2px solid #ddd;';
        tempContainer.appendChild(measurementClone);
      }

      document.body.appendChild(tempContainer);

      // Render entire container to canvas
      var canvas = await window.html2canvas(tempContainer, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false
      });

      document.body.removeChild(tempContainer);

      if (!canvas) throw new Error('Failed to render board');
      if (!window.jspdf || !window.jspdf.jsPDF) {
        alert('PDF engine loading. Please try again in a moment.');
        return;
      }

      var jsPDF = window.jspdf.jsPDF;
      var pdf = new jsPDF('p', 'mm', 'a4');
      var pageWidth = pdf.internal.pageSize.getWidth() - 16;
      var pageHeight = pdf.internal.pageSize.getHeight() - 16;
      var imgData = canvas.toDataURL('image/png');
      var ratio = canvas.height / canvas.width;
      var imgHeight = pageWidth * ratio;

      if (imgHeight <= pageHeight) {
        pdf.addImage(imgData, 'PNG', 8, 8, pageWidth, imgHeight);
      } else {
        var sourceY = 0;
        var pageIndex = 0;
        var pageCanvas = document.createElement('canvas');
        var pageCtx = pageCanvas.getContext('2d');
        var sliceHeightPx = Math.floor((pageHeight / pageWidth) * canvas.width);
        pageCanvas.width = canvas.width;

        while (sourceY < canvas.height) {
          if (pageIndex > 0) pdf.addPage();
          var remaining = canvas.height - sourceY;
          var actualSlice = Math.min(sliceHeightPx, remaining);
          pageCanvas.height = actualSlice;
          pageCtx.clearRect(0, 0, pageCanvas.width, actualSlice);
          pageCtx.drawImage(canvas, 0, sourceY, canvas.width, actualSlice, 0, 0, canvas.width, actualSlice);
          var sliceData = pageCanvas.toDataURL('image/png');
          var sliceHeightMm = (actualSlice / canvas.width) * pageWidth;
          pdf.addImage(sliceData, 'PNG', 8, 8, pageWidth, sliceHeightMm);
          sourceY += actualSlice;
          pageIndex += 1;
        }
      }

      var fileName = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-strategy-board.pdf';
      pdf.save(fileName);
    } catch (err) {
      alert('Could not create PDF. Please try again.');
      console.error('PDF generation error:', err);
    } finally {
      if (btn) {
        btn.classList.remove('loading');
        btn.disabled = false;
      }
    }
  }

  bindPrototypeDropzones();
  seedPrototypeNotes();

  if (prototypeAddNoteBtn) {
    prototypeAddNoteBtn.addEventListener('click', addPrototypeNoteFromInput);
  }
  if (prototypeNoteInput) {
    prototypeNoteInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addPrototypeNoteFromInput();
      }
    });
  }
  if (prototypeResetBtn) {
    prototypeResetBtn.addEventListener('click', seedPrototypeNotes);
  }
  if (prototypeAddKpiBtn) {
    prototypeAddKpiBtn.addEventListener('click', addPrototypeKpiRow);
  }
  if (prototypeKpiRows) {
    prototypeKpiRows.addEventListener('click', function(e) {
      if (!e.target.classList.contains('js-prototype-remove-kpi')) return;
      var row = e.target.closest('tr');
      if (!row) return;
      if (prototypeKpiRows.children.length <= 1) return;
      row.remove();
    });
  }

  // Bind prototype download buttons
  var prototypeDownloadImageBtn = document.getElementById('prototypeDownloadImageBtn');
  var prototypeDownloadPdfBtn = document.getElementById('prototypeDownloadPdfBtn');
  if (prototypeDownloadImageBtn) {
    prototypeDownloadImageBtn.addEventListener('click', downloadPrototypeImage);
  }
  if (prototypeDownloadPdfBtn) {
    prototypeDownloadPdfBtn.addEventListener('click', downloadPrototypePdf);
  }

  // Download slides as standalone HTML file
  window.downloadSlides = function() {
    var slideData = [];
    for (var i = 0; i < slides.length; i++) {
      slideData.push({
        number: i + 1,
        html: slides[i].innerHTML,
        bg: slides[i].className.replace('slide ', '').replace(' active', '')
      });
    }

    var slidesHtml = '';
    for (var j = 0; j < slideData.length; j++) {
      var s = slideData[j];
      slidesHtml += '<div class="slide-num">Slide ' + s.number + ' of ' + totalSlides + '<\/div>\n<div class="slide-page ' + s.bg + '">' + s.html + '<\/div>\n';
    }

    var htmlContent = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>Impact and STEAM Programmes - GKSS Summit 2026 Slides<\/title>\n<style>\n@import url(\'https:\/\/fonts.googleapis.com\/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;800;900&display=swap\');\n* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: \'Inter\', sans-serif; background: #0a0a0a; }\nh1,h2,h3 { font-family: \'Playfair Display\', serif; }\nh4,h5 { font-family: \'Inter\', sans-serif; }\n.slide-page { width: 100%; max-width: 960px; margin: 40px auto; aspect-ratio: 16\/9; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 60px 80px; color: #fff; border-radius: 12px; page-break-after: always; }\n.slide-bg-hero { background: radial-gradient(circle at center, #5a0a0a 0%, #0a0a0a 70%); }\n.slide-bg-dark { background: linear-gradient(145deg, #111 0%, #1a1a1a 100%); }\n.slide-bg-maroon { background: linear-gradient(145deg, #3d0606 0%, #5a0a0a 100%); }\n.slide-bg-gradient { background: linear-gradient(145deg, #0a0a0a 0%, #2b0404 100%); }\n.slide-bg-green { background: linear-gradient(145deg, #0a1a0e 0%, #0d2a14 100%); }\nh2 { font-size: 2.4rem; margin-bottom: 14px; }\nh3 { font-size: 1.7rem; margin-bottom: 10px; }\np { font-size: 1.05rem; color: rgba(255,255,255,0.7); max-width: 560px; line-height: 1.65; }\n.tagline { font-size: 0.9rem; color: rgba(255,255,255,0.4); margin-top: 16px; font-style: italic; }\n.lead-names { font-size: 0.85rem; color: rgba(255,255,255,0.5); margin-top: 10px; }\nul { list-style: none; text-align: left; max-width: 520px; width: 100%; }\nul li { padding: 8px 0; font-size: 0.95rem; color: rgba(255,255,255,0.8); border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; gap: 10px; line-height: 1.5; }\nul li:last-child { border-bottom: none; }\n.li-icon { color: #e4002b; flex-shrink: 0; }\n.canvas-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; max-width: 520px; width: 100%; margin-top: 14px; }\n.canvas-cell { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 14px; text-align: left; }\n.canvas-cell h4 { font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.8px; color: #e4002b; margin-bottom: 4px; font-weight: 700; }\n.canvas-cell p { font-size: 0.8rem; color: rgba(255,255,255,0.55); }\n.big-number { font-size: 3.8rem; font-weight: 900; color: #e4002b; line-height: 1; margin-bottom: 10px; font-family: \'Inter\', sans-serif; }\n.quote { font-size: 1.2rem; font-style: italic; color: rgba(255,255,255,0.7); max-width: 500px; line-height: 1.6; border-left: 3px solid #e4002b; padding-left: 16px; text-align: left; }\n.highlight-box { background: rgba(228,0,43,0.12); border: 1px solid rgba(228,0,43,0.25); border-radius: 10px; padding: 16px 20px; margin-top: 14px; max-width: 500px; }\n.highlight-box p { color: rgba(255,255,255,0.85); font-weight: 600; }\n.slide-num { text-align: center; color: rgba(255,255,255,0.3); font-size: 0.8rem; margin-bottom: 8px; max-width: 960px; margin-left: auto; margin-right: auto; padding-top: 20px; }\n@media print { .slide-page { break-after: page; margin: 0 auto; border-radius: 0; } body { background: #000; } }\n@media (max-width: 768px) { .slide-page { padding: 30px 20px; aspect-ratio: auto; min-height: 60vh; } h2 { font-size: 1.6rem; } h3 { font-size: 1.2rem; } p { font-size: 0.88rem; } .canvas-grid { grid-template-columns: 1fr; } }\n<\/style>\n<\/head>\n<body>\n' + slidesHtml + '\n<\/body>\n<\/html>';

    var blob = new Blob([htmlContent], { type: 'text/html' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'GKSS-2026-Impact-STEAM-Slides.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
})();
