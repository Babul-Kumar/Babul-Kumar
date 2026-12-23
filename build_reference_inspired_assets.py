"""Generates the 4 project card SVGs, workflow-pipeline, build-cycle, and journey SVGs."""

import os

os.makedirs("assets/cards", exist_ok=True)

# -------------------------------------------------------------
# 1. card-mailmind.svg
# -------------------------------------------------------------
card_mailmind = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" width="420" height="110" fill="none">
  <defs>
    <linearGradient id="mmBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070B10"/>
      <stop offset="50%" stop-color="#0A1017"/>
      <stop offset="100%" stop-color="#0D1622"/>
    </linearGradient>
    <linearGradient id="mmAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00D2FF"/>
      <stop offset="100%" stop-color="#0077FF"/>
    </linearGradient>
  </defs>

  <style>
    @keyframes mmPulseNode {
      0%, 100% { transform: scale(1); opacity: 0.7; }
      50% { transform: scale(1.32); opacity: 1; }
    }
    @keyframes mmOrbitNode {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .orbit-ring {
      transform-origin: 350px 55px;
      animation: mmOrbitNode 9s linear infinite;
    }
    .nlp-core {
      transform-box: fill-box;
      transform-origin: center;
      animation: mmPulseNode 2.2s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .orbit-ring, .nlp-core { animation: none !important; }
    }
  </style>

  <rect x="1" y="1" width="418" height="108" rx="10" fill="url(#mmBg)" stroke="#21262D" stroke-width="1.2"/>
  <line x1="2" y1="1.5" x2="418" y2="1.5" stroke="url(#mmAccent)" stroke-width="2.5" stroke-linecap="round"/>

  <g transform="translate(22, 0)">
    <text x="0" y="31" font-family="'SF Mono', 'Segoe UI Mono', Consolas, monospace" font-size="10.5" font-weight="700" fill="#00D2FF" letter-spacing="1.4">01 // INTELLIGENCE</text>
    <text x="0" y="59" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="800" fill="#F0F6FC" letter-spacing="0.8">MailMind</text>
    <text x="0" y="77" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#8B949E">AI Email Priority Scoring &amp; Classification Engine</text>
    <text x="0" y="93" font-family="'SF Mono', Consolas, monospace" font-size="8.8"><tspan fill="#00D2FF" font-weight="600">PYTHON</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">NLP PIPELINE</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">DEEP LEARNING</tspan></text>
  </g>

  <g>
    <circle cx="350" cy="55" r="38" fill="#00D2FF" fill-opacity="0.03"/>
    <circle cx="350" cy="55" r="34" stroke="#1D2633" stroke-width="1.2" fill="none"/>
    <circle cx="350" cy="55" r="22" stroke="#25354A" stroke-width="1" stroke-dasharray="4 8" fill="none" class="orbit-ring"/>
    <circle cx="350" cy="55" r="10" stroke="#00D2FF" stroke-width="1.5" fill="#0E1622"/>
    <circle cx="350" cy="55" r="4" fill="#00D2FF" class="nlp-core"/>

    <line x1="324" y1="36" x2="350" y2="55" stroke="#00D2FF" stroke-width="1" stroke-opacity="0.6"/>
    <line x1="376" y1="36" x2="350" y2="55" stroke="#00D2FF" stroke-width="1" stroke-opacity="0.6"/>
    <line x1="324" y1="74" x2="350" y2="55" stroke="#00D2FF" stroke-width="1" stroke-opacity="0.6"/>
    <line x1="376" y1="74" x2="350" y2="55" stroke="#00D2FF" stroke-width="1" stroke-opacity="0.6"/>

    <circle cx="324" cy="36" r="3" fill="#38EF7D"/>
    <circle cx="376" cy="36" r="3" fill="#00D2FF"/>
    <circle cx="324" cy="74" r="3" fill="#79C0FF"/>
    <circle cx="376" cy="74" r="3" fill="#4FACFE"/>
  </g>
</svg>
"""
with open("assets/cards/card-mailmind.svg", "w", encoding="utf-8") as f:
    f.write(card_mailmind)

# -------------------------------------------------------------
# 2. card-emotion.svg
# -------------------------------------------------------------
card_emotion = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" width="420" height="110" fill="none">
  <defs>
    <linearGradient id="emBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070B10"/>
      <stop offset="50%" stop-color="#0A1218"/>
      <stop offset="100%" stop-color="#0E1722"/>
    </linearGradient>
    <linearGradient id="emAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38EF7D"/>
      <stop offset="100%" stop-color="#00D2FF"/>
    </linearGradient>
  </defs>

  <style>
    @keyframes reticleScan {
      0% { transform: translateY(-16px); opacity: 0.25; }
      50% { opacity: 0.95; }
      100% { transform: translateY(16px); opacity: 0.25; }
    }
    @keyframes boxBlink {
      0%, 100% { stroke-opacity: 0.45; }
      50% { stroke-opacity: 1; }
    }
    .reticle-line { animation: reticleScan 2.8s ease-in-out infinite alternate; }
    .reticle-box { animation: boxBlink 2s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .reticle-line, .reticle-box { animation: none !important; }
    }
  </style>

  <rect x="1" y="1" width="418" height="108" rx="10" fill="url(#emBg)" stroke="#21262D" stroke-width="1.2"/>
  <line x1="2" y1="1.5" x2="418" y2="1.5" stroke="url(#emAccent)" stroke-width="2.5" stroke-linecap="round"/>

  <g transform="translate(22, 0)">
    <text x="0" y="31" font-family="'SF Mono', 'Segoe UI Mono', Consolas, monospace" font-size="10.5" font-weight="700" fill="#38EF7D" letter-spacing="1.4">02 // COMPUTER VISION</text>
    <text x="0" y="59" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="19" font-weight="800" fill="#F0F6FC" letter-spacing="0.6">Emotion-Age Detector</text>
    <text x="0" y="77" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#8B949E">Real-Time Facial Landmark &amp; Emotion Inference</text>
    <text x="0" y="93" font-family="'SF Mono', Consolas, monospace" font-size="8.8"><tspan fill="#38EF7D" font-weight="600">OPENCV</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">CNN INFERENCE</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">PYTHON</tspan></text>
  </g>

  <g transform="translate(350, 55)">
    <circle cx="0" cy="0" r="38" fill="#38EF7D" fill-opacity="0.03"/>
    <path d="M -22 -14 L -22 -22 L -14 -22" stroke="#38EF7D" stroke-width="1.8" fill="none" class="reticle-box"/>
    <path d="M 14 -22 L 22 -22 L 22 -14" stroke="#38EF7D" stroke-width="1.8" fill="none" class="reticle-box"/>
    <path d="M -22 14 L -22 22 L -14 22" stroke="#38EF7D" stroke-width="1.8" fill="none" class="reticle-box"/>
    <path d="M 14 22 L 22 22 L 22 14" stroke="#38EF7D" stroke-width="1.8" fill="none" class="reticle-box"/>

    <circle cx="-8" cy="-6" r="2" fill="#00D2FF"/>
    <circle cx="8" cy="-6" r="2" fill="#00D2FF"/>
    <circle cx="0" cy="2" r="1.5" fill="#38EF7D"/>
    <path d="M -7 10 Q 0 14 7 10" stroke="#00D2FF" stroke-width="1.2" fill="none"/>

    <line x1="-20" y1="0" x2="20" y2="0" stroke="#38EF7D" stroke-width="1.2" class="reticle-line"/>
    <text x="0" y="33" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="7.5" fill="#38EF7D" letter-spacing="0.8">REAL-TIME CV</text>
  </g>
</svg>
"""
with open("assets/cards/card-emotion.svg", "w", encoding="utf-8") as f:
    f.write(card_emotion)

# -------------------------------------------------------------
# 3. card-monitor.svg
# -------------------------------------------------------------
card_monitor = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" width="420" height="110" fill="none">
  <defs>
    <linearGradient id="monBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070B10"/>
      <stop offset="50%" stop-color="#0C121A"/>
      <stop offset="100%" stop-color="#0E1624"/>
    </linearGradient>
    <linearGradient id="monAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00D2FF"/>
      <stop offset="100%" stop-color="#38EF7D"/>
    </linearGradient>
  </defs>

  <style>
    @keyframes pulseWave {
      0% { stroke-dashoffset: 160; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes heartbeat {
      0%, 100% { transform: scale(1); opacity: 0.65; }
      20% { transform: scale(1.45); opacity: 1; }
      40% { transform: scale(1.1); opacity: 0.75; }
      60% { transform: scale(1.3); opacity: 0.95; }
    }
    .pulse-line {
      stroke-dasharray: 40 120;
      animation: pulseWave 3s linear infinite;
    }
    .heart-node {
      transform-box: fill-box;
      transform-origin: center;
      animation: heartbeat 2s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .pulse-line, .heart-node { animation: none !important; }
    }
  </style>

  <rect x="1" y="1" width="418" height="108" rx="10" fill="url(#monBg)" stroke="#21262D" stroke-width="1.2"/>
  <line x1="2" y1="1.5" x2="418" y2="1.5" stroke="url(#monAccent)" stroke-width="2.5" stroke-linecap="round"/>

  <g transform="translate(22, 0)">
    <text x="0" y="31" font-family="'SF Mono', 'Segoe UI Mono', Consolas, monospace" font-size="10.5" font-weight="700" fill="#00D2FF" letter-spacing="1.4">03 // TELEMETRY &amp; DAEMONS</text>
    <text x="0" y="59" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="17.5" font-weight="800" fill="#F0F6FC" letter-spacing="0.6">smart-system-monitor</text>
    <text x="0" y="77" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#8B949E">Hardware Diagnostics &amp; Telegram Daemon Bot</text>
    <text x="0" y="93" font-family="'SF Mono', Consolas, monospace" font-size="8.8"><tspan fill="#00D2FF" font-weight="600">PYTHON</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">PSUTIL</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">TELEGRAM BOT API</tspan></text>
  </g>

  <g transform="translate(356, 55)">
    <rect x="-36" y="-28" width="72" height="56" rx="6" fill="#0A1017" stroke="#21262D" stroke-width="1"/>
    <line x1="-36" y1="0" x2="36" y2="0" stroke="#161B22" stroke-width="1"/>
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#161B22" stroke-width="1"/>

    <path d="M -32 0 L -18 0 L -12 -14 L -6 18 L 0 -10 L 6 10 L 12 0 L 32 0" stroke="#1F2A38" stroke-width="1.5" fill="none"/>
    <path d="M -32 0 L -18 0 L -12 -14 L -6 18 L 0 -10 L 6 10 L 12 0 L 32 0" stroke="#00D2FF" stroke-width="1.8" fill="none" class="pulse-line"/>
    <circle cx="0" cy="-10" r="3" fill="#38EF7D" class="heart-node"/>
  </g>
</svg>
"""
with open("assets/cards/card-monitor.svg", "w", encoding="utf-8") as f:
    f.write(card_monitor)

# -------------------------------------------------------------
# 4. card-virtualmemory.svg (renumbered 04, widened frame boxes)
# -------------------------------------------------------------
card_vm = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" width="420" height="110" fill="none">
  <defs>
    <linearGradient id="vmBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070B10"/>
      <stop offset="50%" stop-color="#0A121A"/>
      <stop offset="100%" stop-color="#0C1724"/>
    </linearGradient>
    <linearGradient id="vmAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#79C0FF"/>
      <stop offset="100%" stop-color="#58A6FF"/>
    </linearGradient>
  </defs>

  <style>
    @keyframes framePulse {
      0%, 100% { opacity: 0.55; transform: scale(0.97); }
      50% { opacity: 1; transform: scale(1); }
    }
    .page-frame-active {
      transform-box: fill-box;
      transform-origin: center;
      animation: framePulse 2.5s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .page-frame-active { animation: none !important; opacity: 1; }
    }
  </style>

  <rect x="1" y="1" width="418" height="108" rx="10" fill="url(#vmBg)" stroke="#21262D" stroke-width="1.2"/>
  <line x1="2" y1="1.5" x2="418" y2="1.5" stroke="url(#vmAccent)" stroke-width="2.5" stroke-linecap="round"/>

  <g transform="translate(22, 0)">
    <text x="0" y="31" font-family="'SF Mono', 'Segoe UI Mono', Consolas, monospace" font-size="10.5" font-weight="700" fill="#79C0FF" letter-spacing="1.4">04 // OPERATING SYSTEMS</text>
    <text x="0" y="59" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="17" font-weight="800" fill="#F0F6FC" letter-spacing="0.4">Virtual-Memory-Simulator</text>
    <text x="0" y="77" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#8B949E">FIFO, LRU &amp; Optimal OS Paging Engine</text>
    <text x="0" y="93" font-family="'SF Mono', Consolas, monospace" font-size="8.8"><tspan fill="#79C0FF" font-weight="600">JAVASCRIPT</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">PAGING ALGORITHMS</tspan><tspan fill="#484F58">  &#8226;  </tspan><tspan fill="#8B949E">SIMULATION</tspan></text>
  </g>

  <g transform="translate(358, 55)">
    <rect x="-42" y="-30" width="84" height="60" rx="6" fill="#0A1017" stroke="#1D2A3B" stroke-width="1.2"/>

    <rect x="-35" y="-22" width="70" height="12" rx="3" fill="#142132" stroke="#253A52" stroke-width="1"/>
    <text x="0" y="-13.5" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="7" fill="#8B949E">FRAME 0 [P1]</text>

    <g class="page-frame-active">
      <rect x="-35" y="-6" width="70" height="12" rx="3" fill="#142132" stroke="#58A6FF" stroke-width="1.2"/>
      <text x="0" y="2.5" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="7" fill="#79C0FF" font-weight="700">FRAME 1 [P4]*</text>
    </g>

    <rect x="-35" y="10" width="70" height="12" rx="3" fill="#142132" stroke="#253A52" stroke-width="1"/>
    <text x="0" y="18.5" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="7" fill="#8B949E">FRAME 2 [P2]</text>
  </g>
</svg>
"""
with open("assets/cards/card-virtualmemory.svg", "w", encoding="utf-8") as f:
    f.write(card_vm)

# -------------------------------------------------------------
# 5. assets/journey.svg (same canonical SVG as generate_profile_evolution.py)
# -------------------------------------------------------------
journey_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 240" width="1200" height="240" role="img" aria-label="Babul Kumar — Engineering Journey Timeline" fill="none">
  <defs>
    <linearGradient id="journeyBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070B10"/>
      <stop offset="50%" stop-color="#090E17"/>
      <stop offset="100%" stop-color="#0C1320"/>
    </linearGradient>

    <linearGradient id="journeyLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00D2FF" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#38EF7D"/>
      <stop offset="100%" stop-color="#BD5FFF"/>
    </linearGradient>

    <filter id="nodeGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3.5" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <style>
    @keyframes trackPulse {
      0% { stroke-dashoffset: 800; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes nodePulse {
      0%, 100% { transform: scale(1); opacity: 0.78; }
      50% { transform: scale(1.38); opacity: 1; }
    }
    .track-active {
      stroke-dasharray: 40 80;
      animation: trackPulse 7s linear infinite;
    }
    .node-pulse-1, .node-pulse-2, .node-pulse-3 {
      transform-box: fill-box;
      transform-origin: center;
    }
    .node-pulse-1 { animation: nodePulse 3s ease-in-out infinite; }
    .node-pulse-2 { animation: nodePulse 3s ease-in-out infinite 1s; }
    .node-pulse-3 { animation: nodePulse 3s ease-in-out infinite 2s; }
    @media (prefers-reduced-motion: reduce) {
      .track-active, .node-pulse-1, .node-pulse-2, .node-pulse-3 { animation: none !important; }
    }
  </style>

  <rect x="1" y="1" width="1198" height="238" rx="12" fill="url(#journeyBg)" stroke="#21262D" stroke-width="1.2"/>

  <g transform="translate(30, 32)">
    <text x="0" y="0" font-family="'SF Mono', Consolas, monospace" font-size="10" font-weight="700" fill="#00D2FF" letter-spacing="1.5">02 // PROGRESSION TIMELINE</text>
    <text x="1140" y="0" text-anchor="end" font-family="'SF Mono', Consolas, monospace" font-size="9" fill="#8B949E" letter-spacing="1">CHRONO-SERIES // 2024 - 2026</text>
  </g>

  <line x1="120" y1="85" x2="1080" y2="85" stroke="#1D2633" stroke-width="2"/>
  <line x1="120" y1="85" x2="1080" y2="85" stroke="url(#journeyLineGrad)" stroke-width="2.5" stroke-linecap="round" class="track-active"/>

  <g transform="translate(230, 0)">
    <rect x="-32" y="46" width="64" height="22" rx="4" fill="#0E1622" stroke="#00D2FF" stroke-width="1.2"/>
    <text x="0" y="61" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#00D2FF">2024</text>
    <circle cx="0" cy="85" r="16" fill="#0D131C" stroke="#21262D" stroke-width="1.5"/>
    <circle cx="0" cy="85" r="6" fill="#00D2FF" class="node-pulse-1" filter="url(#nodeGlow)"/>
    <line x1="0" y1="101" x2="0" y2="114" stroke="#00D2FF" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="0" y="132" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#F0F6FC" letter-spacing="1">FOUNDATIONS</text>
    <text x="0" y="156" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#8B949E">Core computer science fundamentals,</text>
    <text x="0" y="174" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#8B949E">data structures, &amp; algorithms.</text>
    <text x="0" y="202" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="9.5" font-weight="600" fill="#00D2FF">C / C++ &#8226; ALGORITHMS &#8226; CS DEGREE</text>
  </g>

  <g transform="translate(600, 0)">
    <rect x="-32" y="46" width="64" height="22" rx="4" fill="#0E1622" stroke="#38EF7D" stroke-width="1.2"/>
    <text x="0" y="61" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#38EF7D">2025</text>
    <circle cx="0" cy="85" r="16" fill="#0D131C" stroke="#21262D" stroke-width="1.5"/>
    <circle cx="0" cy="85" r="6" fill="#38EF7D" class="node-pulse-2" filter="url(#nodeGlow)"/>
    <line x1="0" y1="101" x2="0" y2="114" stroke="#38EF7D" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="0" y="132" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#F0F6FC" letter-spacing="1">AI / ML + SYSTEMS</text>
    <text x="0" y="156" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#8B949E">Computer vision, hardware telemetry,</text>
    <text x="0" y="174" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#8B949E">automation daemons, &amp; memory paging.</text>
    <text x="0" y="202" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="9.5" font-weight="600" fill="#38EF7D">OPENCV &#8226; CNN &#8226; PSUTIL &#8226; PAGING</text>
  </g>

  <g transform="translate(970, 0)">
    <rect x="-42" y="46" width="84" height="22" rx="4" fill="#130E20" stroke="#BD5FFF" stroke-width="1.2"/>
    <text x="0" y="61" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#BD5FFF">2026 // NOW</text>
    <circle cx="0" cy="85" r="16" fill="#0D131C" stroke="#21262D" stroke-width="1.5"/>
    <circle cx="0" cy="85" r="6" fill="#BD5FFF" class="node-pulse-3" filter="url(#nodeGlow)"/>
    <line x1="0" y1="101" x2="0" y2="114" stroke="#BD5FFF" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="0" y="132" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="#F0F6FC" letter-spacing="1">FULL-STACK + AI TOOLING</text>
    <text x="0" y="156" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#8B949E">Building intelligent applications, developer</text>
    <text x="0" y="174" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" fill="#8B949E">tools, &amp; full-stack systems.</text>
    <text x="0" y="202" text-anchor="middle" font-family="'SF Mono', Consolas, monospace" font-size="9.5" font-weight="600" fill="#BD5FFF">MAILMIND &#8226; FULL-STACK &#8226; REACT</text>
  </g>
</svg>
"""
with open("assets/journey.svg", "w", encoding="utf-8") as f:
    f.write(journey_svg)

# -------------------------------------------------------------
# 6. assets/workflow-pipeline.svg (fixed CSS specificity on node 06)
# -------------------------------------------------------------
pipeline_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 110" width="880" height="110" role="img" aria-label="Engineering Pipeline: Explore to Iterate" fill="none">
  <defs>
    <linearGradient id="pipeBg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#080C11"/>
      <stop offset="100%" stop-color="#0D1219"/>
    </linearGradient>
    <linearGradient id="pipeAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#30363D"/>
      <stop offset="50%" stop-color="#00D2FF"/>
      <stop offset="100%" stop-color="#38EF7D"/>
    </linearGradient>
    <filter id="pipeNodeGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <style>
    @keyframes flowPacket {
      0% { stroke-dashoffset: 400; opacity: 0.15; }
      50% { opacity: 0.95; }
      100% { stroke-dashoffset: 0; opacity: 0.15; }
    }
    .flow-line {
      stroke-dasharray: 40 120;
      animation: flowPacket 6s linear infinite;
    }
    .stage-title {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-weight: 700;
      font-size: 11px;
      letter-spacing: 1.5px;
      fill: #F0F6FC;
    }
    .stage-num {
      font-family: "SF Mono", "Segoe UI Mono", Menlo, Consolas, monospace;
      font-weight: 600;
      font-size: 9px;
      letter-spacing: 1px;
      fill: #00D2FF;
    }
    .stage-done { fill: #38EF7D; }
    @media (prefers-reduced-motion: reduce) {
      .flow-line { animation: none !important; opacity: 0.85; }
    }
  </style>

  <rect x="1" y="1" width="878" height="108" rx="10" fill="url(#pipeBg)" stroke="#21262D" stroke-width="1.2"/>
  <line x1="70" y1="55" x2="810" y2="55" stroke="#21262D" stroke-width="2"/>
  <line x1="70" y1="55" x2="810" y2="55" stroke="url(#pipeAccent)" stroke-width="2.5" stroke-linecap="round" class="flow-line"/>

  <g transform="translate(70, 55)">
    <circle cx="0" cy="0" r="18" fill="#121820" stroke="#30363D" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="6" fill="#00D2FF" filter="url(#pipeNodeGlow)"/>
    <text x="0" y="-28" text-anchor="middle" class="stage-num">01</text>
    <text x="0" y="36" text-anchor="middle" class="stage-title">EXPLORE</text>
  </g>

  <g transform="translate(218, 55)">
    <circle cx="0" cy="0" r="18" fill="#121820" stroke="#30363D" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="6" fill="#4FACFE"/>
    <text x="0" y="-28" text-anchor="middle" class="stage-num">02</text>
    <text x="0" y="36" text-anchor="middle" class="stage-title">ARCHITECT</text>
  </g>

  <g transform="translate(366, 55)">
    <circle cx="0" cy="0" r="18" fill="#121820" stroke="#00D2FF" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="6" fill="#00D2FF" filter="url(#pipeNodeGlow)"/>
    <text x="0" y="-28" text-anchor="middle" class="stage-num">03</text>
    <text x="0" y="36" text-anchor="middle" class="stage-title">BUILD</text>
  </g>

  <g transform="translate(514, 55)">
    <circle cx="0" cy="0" r="18" fill="#121820" stroke="#30363D" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="6" fill="#4FACFE"/>
    <text x="0" y="-28" text-anchor="middle" class="stage-num">04</text>
    <text x="0" y="36" text-anchor="middle" class="stage-title">BENCHMARK</text>
  </g>

  <g transform="translate(662, 55)">
    <circle cx="0" cy="0" r="18" fill="#121820" stroke="#30363D" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="6" fill="#00D2FF"/>
    <text x="0" y="-28" text-anchor="middle" class="stage-num">05</text>
    <text x="0" y="36" text-anchor="middle" class="stage-title">DEPLOY</text>
  </g>

  <g transform="translate(810, 55)">
    <circle cx="0" cy="0" r="18" fill="#121820" stroke="#38EF7D" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="6" fill="#38EF7D" filter="url(#pipeNodeGlow)"/>
    <text x="0" y="-28" text-anchor="middle" class="stage-num stage-done">06</text>
    <text x="0" y="36" text-anchor="middle" class="stage-title stage-done">ITERATE</text>
  </g>
</svg>
"""
with open("assets/workflow-pipeline.svg", "w", encoding="utf-8") as f:
    f.write(pipeline_svg)

# -------------------------------------------------------------
# 7. assets/build-cycle.svg (fixed CSS specificity on BREAK/UNDERSTAND/REBUILD)
# -------------------------------------------------------------
cycle_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 110" width="880" height="110" role="img" aria-label="Engineering Cycle: Build, Test, Break, Understand, Rebuild" fill="none">
  <defs>
    <linearGradient id="cycleBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080C11"/>
      <stop offset="100%" stop-color="#0D131C"/>
    </linearGradient>
  </defs>

  <style>
    @keyframes marchLine {
      from { stroke-dashoffset: 200; }
      to { stroke-dashoffset: 0; }
    }
    .connector-dash {
      stroke-dasharray: 6 6;
      animation: marchLine 5s linear infinite;
    }
    .stage-box {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-weight: 700;
      font-size: 11px;
      letter-spacing: 2px;
      fill: #F0F6FC;
    }
    .stage-box-sm {
      font-size: 9.5px;
      letter-spacing: 1.4px;
    }
    .cycle-label {
      font-family: "SF Mono", "Segoe UI Mono", Menlo, Consolas, monospace;
      font-size: 9px;
      letter-spacing: 1px;
      fill: #8B949E;
    }
    .tone-danger { fill: #FF7B72; }
    .tone-done { fill: #38EF7D; }
    @media (prefers-reduced-motion: reduce) {
      .connector-dash { animation: none !important; }
    }
  </style>

  <rect x="1" y="1" width="878" height="108" rx="10" fill="url(#cycleBg)" stroke="#21262D" stroke-width="1.2"/>

  <line x1="165" y1="55" x2="225" y2="55" stroke="#00D2FF" stroke-width="1.5" class="connector-dash"/>
  <polygon points="228,55 221,51 221,59" fill="#00D2FF"/>

  <line x1="335" y1="55" x2="395" y2="55" stroke="#4FACFE" stroke-width="1.5" class="connector-dash"/>
  <polygon points="398,55 391,51 391,59" fill="#4FACFE"/>

  <line x1="505" y1="55" x2="565" y2="55" stroke="#4FACFE" stroke-width="1.5" class="connector-dash"/>
  <polygon points="568,55 561,51 561,59" fill="#4FACFE"/>

  <line x1="685" y1="55" x2="745" y2="55" stroke="#38EF7D" stroke-width="1.5" class="connector-dash"/>
  <polygon points="748,55 741,51 741,59" fill="#38EF7D"/>

  <g transform="translate(60, 30)">
    <rect x="0" y="0" width="105" height="50" rx="8" fill="#12171E" stroke="#30363D" stroke-width="1.2"/>
    <text x="52.5" y="24" text-anchor="middle" class="stage-box">BUILD</text>
    <text x="52.5" y="38" text-anchor="middle" class="cycle-label">01 // INIT</text>
  </g>

  <g transform="translate(230, 30)">
    <rect x="0" y="0" width="105" height="50" rx="8" fill="#12171E" stroke="#30363D" stroke-width="1.2"/>
    <text x="52.5" y="24" text-anchor="middle" class="stage-box">TEST</text>
    <text x="52.5" y="38" text-anchor="middle" class="cycle-label">02 // VERIFY</text>
  </g>

  <g transform="translate(400, 30)">
    <rect x="0" y="0" width="105" height="50" rx="8" fill="#12171E" stroke="#F85149" stroke-width="1.2" stroke-opacity="0.7"/>
    <text x="52.5" y="24" text-anchor="middle" class="stage-box tone-danger">BREAK</text>
    <text x="52.5" y="38" text-anchor="middle" class="cycle-label tone-danger">03 // STRESS</text>
  </g>

  <g transform="translate(570, 30)">
    <rect x="0" y="0" width="115" height="50" rx="8" fill="#12171E" stroke="#30363D" stroke-width="1.2"/>
    <text x="57.5" y="24" text-anchor="middle" class="stage-box stage-box-sm">UNDERSTAND</text>
    <text x="57.5" y="38" text-anchor="middle" class="cycle-label">04 // PROFILE</text>
  </g>

  <g transform="translate(750, 30)">
    <rect x="0" y="0" width="105" height="50" rx="8" fill="#12171E" stroke="#38EF7D" stroke-width="1.4"/>
    <circle cx="12" cy="12" r="3" fill="#38EF7D"/>
    <text x="52.5" y="24" text-anchor="middle" class="stage-box tone-done">REBUILD</text>
    <text x="52.5" y="38" text-anchor="middle" class="cycle-label tone-done">05 // RESILIENT</text>
  </g>
</svg>
"""
with open("assets/build-cycle.svg", "w", encoding="utf-8") as f:
    f.write(cycle_svg)

print("Generated 4 project cards, journey, workflow-pipeline, and build-cycle SVGs!")
