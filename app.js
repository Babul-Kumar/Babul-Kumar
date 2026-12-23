/**
 * OctoBanner — GitHub Profile README Generator
 * Two-Layer Architecture:
 * 1. Generator Application (Dark Technical Design Tool)
 * 2. GitHub Profile Preview (Authentic GitHub Document Surface)
 */

document.addEventListener('DOMContentLoaded', async () => {
  // DOM Elements
  const svgHost = document.getElementById('svgHost');
  let svgPreviewImg = document.getElementById('svgPreviewImg');
  const stageMat = document.getElementById('stageMat');
  const resolutionTag = document.getElementById('resolutionTag');
  const toast = document.getElementById('toast');
  const exportCanvas = document.getElementById('exportCanvas');

  // Simulated GitHub Context Elements
  const previewFullName = document.getElementById('previewFullName');
  const previewUsername = document.getElementById('previewUsername');
  const previewReadmeOwner = document.getElementById('previewReadmeOwner');
  const previewBio = document.getElementById('previewBio');
  const previewAboutParagraph = document.getElementById('previewAboutParagraph');
  const featuredProjectsList = document.getElementById('featuredProjectsList');
  const pinnedProjectsGrid = document.getElementById('pinnedProjectsGrid');
  const portraitStatusPill = document.getElementById('portraitStatusPill');
  const portraitStatusNote = document.getElementById('portraitStatusNote');

  // Drawer & Code
  const btnToggleDrawer = document.getElementById('btnToggleDrawer');
  const drawerContent = document.getElementById('drawerContent');
  const drawerTabBtns = document.querySelectorAll('.drawer-tab-btn');
  const drawerPanes = document.querySelectorAll('.drawer-pane');
  const codeBlock = document.getElementById('codeBlock');
  const readmeSnippetCode = document.getElementById('readmeSnippetCode');

  // Input Fields
  const inputName = document.getElementById('inputName');
  const inputTitle = document.getElementById('inputTitle');
  const inputEthos = document.getElementById('inputEthos');
  const inputHost = document.getElementById('inputHost');
  const inputSpecialization = document.getElementById('inputSpecialization');
  const inputStack = document.getElementById('inputStack');
  const inputGit = document.getElementById('inputGit');

  // Buttons
  const colorChips = document.querySelectorAll('.color-chip');
  const btnResetDefaults = document.getElementById('btnResetDefaults');
  const btnReplay = document.getElementById('btnReplay');
  const btnCopySvg = document.getElementById('btnCopySvg');
  const btnCopyReadme = document.getElementById('btnCopyReadme');
  const btnCopyReadmeQuick = document.getElementById('btnCopyReadmeQuick');
  const btnCopyReadmePane = document.getElementById('btnCopyReadmePane');
  const btnCopySourcePane = document.getElementById('btnCopySourcePane');
  const btnDownloadSvg = document.getElementById('btnDownloadSvg');
  const btnDownloadSvgDock = document.getElementById('btnDownloadSvgDock');
  const btnExportPngDock = document.getElementById('btnExportPngDock');

  // Tabs & Chips
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const viewportChips = document.querySelectorAll('.viewport-chip');
  const viewChips = document.querySelectorAll('.view-chip');
  const themeChips = document.querySelectorAll('.theme-chip');

  // Defaults synced with canonical 1200x420 dark.svg / light.svg
  const DEFAULTS = {
    name: 'Babul Kumar',
    title: 'Computer Science & Engineering • AI/ML & Full-Stack Systems',
    ethos: 'Building software, experimenting with AI, and turning ideas into working systems.',
    host: 'babul@dev',
    handle: 'Babul-Kumar',
    stack: 'Computer Vision • Deep Learning • Host Telemetry • Web Platforms',
    git: '26 public repositories • 248 total contributions • active builder',
    accent: '#00E5FF'
  };

  // WCAG AA-safe light-mode equivalents for each accent swatch
  const LIGHT_ACCENT_MAP = {
    '#00E5FF': '#0369A1',
    '#38BDF8': '#0369A1',
    '#818CF8': '#4338CA',
    '#10B981': '#047857',
    '#F59E0B': '#B45309'
  };

  // State
  let portraitBase64 = '';
  let activeAccentColor = DEFAULTS.accent;
  let activeTheme = 'dark';
  let isCustomized = false;
  let preloadedDarkSvg = '';
  let preloadedLightSvg = '';
  let currentSvgMarkup = '';
  let currentPreviewBlobUrl = null;
  let currentDownloadBlobUrl = null;
  let toastTimer = null;

  // XML / HTML helpers
  function escapeXml(unsafe) {
    if (typeof unsafe !== 'string') return '';
    return unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function clampText(text, maxLen) {
    if (!text) return '';
    const clean = text.trim();
    return clean.length > maxLen ? clean.substring(0, maxLen - 1) + '…' : clean;
  }

  function sanitizeHexColor(value, fallback = '#00E5FF') {
    return /^#[0-9a-fA-F]{6}$/.test(value || '') ? value : fallback;
  }

  function slugify(value) {
    return (value || 'developer')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'developer';
  }

  function setPortraitStatus(loaded) {
    if (!portraitStatusPill || !portraitStatusNote) return;
    if (loaded) {
      portraitStatusPill.textContent = '• Linked';
      portraitStatusPill.classList.remove('warning');
      portraitStatusNote.textContent = 'Base64 embedded • Self-contained SVG';
    } else {
      portraitStatusPill.textContent = '• Unavailable';
      portraitStatusPill.classList.add('warning');
      portraitStatusNote.textContent = 'Serve over HTTP to load portrait_base64.txt (monogram fallback active)';
    }
  }

  function revokeUrl(url) {
    if (url && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }

  function buildReadmeMarkdown(displayName) {
    const safeAlt = escapeXml(clampText(displayName || DEFAULTS.name, 48));
    return `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./light.svg">
  <img src="./dark.svg" alt="${safeAlt} — developer profile" width="100%">
</picture>`;
  }

  // Render projects from projects.json when served via HTTP (static HTML remains fallback for file://)
  function renderProjectsFromData(projects) {
    if (!Array.isArray(projects) || projects.length === 0) return;

    const langClassMap = {
      Python: 'python',
      TypeScript: 'ts',
      JavaScript: 'js'
    };

    if (featuredProjectsList) {
      featuredProjectsList.replaceChildren();
      projects.forEach(p => {
        const entry = document.createElement('div');
        entry.className = 'gh-project-entry';

        const h3 = document.createElement('h3');
        h3.className = 'gh-md-h3';
        const a = document.createElement('a');
        a.href = p.repo_url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = p.title || p.name;
        h3.appendChild(a);

        const desc = document.createElement('p');
        desc.className = 'gh-project-desc';
        desc.textContent = p.description || p.tagline || '';

        const tags = document.createElement('div');
        tags.className = 'gh-project-tags';
        (p.stack || []).forEach(tag => {
          const span = document.createElement('span');
          span.className = 'gh-tag';
          span.textContent = tag;
          tags.appendChild(span);
        });

        entry.append(h3, desc, tags);
        featuredProjectsList.appendChild(entry);
      });
    }

    if (pinnedProjectsGrid) {
      pinnedProjectsGrid.replaceChildren();
      projects.forEach(p => {
        const card = document.createElement('div');
        card.className = 'gh-pinned-card';

        const header = document.createElement('div');
        header.className = 'gh-pinned-card-header';
        header.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5v-9z"/></svg>';

        const link = document.createElement('a');
        link.href = p.repo_url;
        link.className = 'gh-repo-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = p.name;

        const badge = document.createElement('span');
        badge.className = 'gh-badge-public';
        badge.textContent = 'Public';
        header.append(link, badge);

        const desc = document.createElement('p');
        desc.className = 'gh-pinned-desc';
        desc.textContent = p.description || p.tagline || '';

        const primaryLang = (p.stack && p.stack[0]) || 'Code';
        const meta = document.createElement('div');
        meta.className = 'gh-pinned-meta';
        const dot = document.createElement('span');
        dot.className = `gh-lang-dot ${langClassMap[primaryLang] || 'python'}`;
        const langName = document.createElement('span');
        langName.className = 'gh-lang-name';
        langName.textContent = primaryLang;
        meta.append(dot, langName);

        card.append(header, desc, meta);
        pinnedProjectsGrid.appendChild(card);
      });
    }
  }

  // 1. Load assets
  try {
    const [pRes, darkRes, lightRes, projRes] = await Promise.all([
      fetch('assets/portrait_base64.txt').catch(() => null),
      fetch('dark.svg').catch(() => null),
      fetch('light.svg').catch(() => null),
      fetch('projects.json').catch(() => null)
    ]);
    if (pRes && pRes.ok) portraitBase64 = (await pRes.text()).trim();
    if (darkRes && darkRes.ok) preloadedDarkSvg = await darkRes.text();
    if (lightRes && lightRes.ok) preloadedLightSvg = await lightRes.text();
    if (projRes && projRes.ok) {
      renderProjectsFromData(await projRes.json());
    }
  } catch (err) {
    console.warn('Asset loading notice:', err);
  }
  setPortraitStatus(Boolean(portraitBase64));

  // 2. Unified 1200x420 SVG Template (no CSS transform collision, accessible light contrast, <tspan> prompt flow)
  function generateSvgMarkup(params) {
    const rawName = clampText(params.name || DEFAULTS.name, 32);
    const name = escapeXml(rawName);
    const nameUpper = escapeXml(rawName.toUpperCase());
    const initials = escapeXml(
      rawName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join('') || 'BK'
    );
    const title = escapeXml(clampText(params.title || DEFAULTS.title, 68));
    const ethos = escapeXml(clampText(params.ethos || DEFAULTS.ethos, 110));
    const host = escapeXml(clampText(params.host || DEFAULTS.host, 24));
    const userHandle = escapeXml(clampText(params.handle || DEFAULTS.handle, 32));
    const stack = escapeXml(clampText(params.stack || DEFAULTS.stack, 80));
    const git = escapeXml(clampText(params.git || DEFAULTS.git, 80));
    const rawAccent = sanitizeHexColor(params.accent, DEFAULTS.accent);
    const isLight = (params.theme === 'light');
    const accent = isLight ? (LIGHT_ACCENT_MAP[rawAccent] || '#0369A1') : rawAccent;
    const portrait = params.portrait || portraitBase64;

    const bg = isLight ? '#FFFFFF' : '#090C11';
    const frameStroke = isLight ? '#E2E8F0' : '#1E293B';
    const frameOp = isLight ? '1' : '0.55';
    const cornerMuted = isLight ? '#94A3B8' : '#64748B';
    const cornerMutedOp = isLight ? '0.4' : '0.3';
    const gridOp = isLight ? '0.04' : '0.03';
    const labelColor = isLight ? '#475569' : '#64748B';
    const portraitCardBg = isLight ? '#F8FAFC' : '#0C1017';
    const portraitBorder = isLight ? '#CBD5E1' : '#1E293B';
    const statusDot = isLight ? '#047857' : '#10B981';
    const nameFill = isLight ? '#0F172A' : 'url(#genNameGrad)';
    const descFill = isLight ? '#334155' : '#CBD5E1';
    const subDescFill = isLight ? '#475569' : '#64748B';
    const termBgTop = isLight ? '#F8FAFC' : '#0E131E';
    const termBgBot = isLight ? '#F1F5F9' : '#0A0E17';
    const termBorder = isLight ? '#CBD5E1' : '#1E293B';
    const termBar = isLight ? '#E2E8F0' : '#0C1017';
    const termTitle = isLight ? '#334155' : '#64748B';
    const colonColor = isLight ? '#475569' : '#64748B';
    const tildeColor = isLight ? '#4338CA' : '#A5B4FC';
    const cmdColor = isLight ? '#0F172A' : '#F1F5F9';
    const outColor = isLight ? '#334155' : '#94A3B8';
    const secondaryGrad = isLight ? '#4F46E5' : '#6366F1';
    const secondaryOp = isLight ? '0.05' : '0.07';
    const suffix = isLight ? 'Light' : 'Dark';

    const portraitContent = portrait
      ? `<image href="data:image/jpeg;base64,${portrait}" x="58" y="50" width="270" height="294" preserveAspectRatio="xMidYMid slice" />
      <rect x="58" y="50" width="270" height="294" fill="url(#genPortraitGlow${suffix})" />`
      : `<rect x="58" y="50" width="270" height="294" fill="${portraitCardBg}" />
      <text x="193" y="210" text-anchor="middle" fill="${accent}" font-size="68" font-weight="800" opacity="0.85">${initials}</text>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${name} — Developer Profile Banner" style="background:${bg}; font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif;">
  <defs>
    <radialGradient id="genRadialA${suffix}" cx="20%" cy="35%" r="45%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${isLight ? '0.07' : '0.09'}" />
      <stop offset="60%" stop-color="${accent}" stop-opacity="0.01" />
      <stop offset="100%" stop-color="${bg}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="genRadialB${suffix}" cx="82%" cy="65%" r="40%">
      <stop offset="0%" stop-color="${secondaryGrad}" stop-opacity="${secondaryOp}" />
      <stop offset="70%" stop-color="${secondaryGrad}" stop-opacity="0.01" />
      <stop offset="100%" stop-color="${bg}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="genPortraitGlow${suffix}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${isLight ? '0.12' : '0.16'}" />
      <stop offset="45%" stop-color="${accent}" stop-opacity="0.02" />
      <stop offset="85%" stop-color="${isLight ? '#F8FAFC' : bg}" stop-opacity="0.75" />
      <stop offset="100%" stop-color="${bg}" stop-opacity="${isLight ? '0.9' : '0.95'}" />
    </linearGradient>
    <linearGradient id="genTermBg${suffix}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${termBgTop}" stop-opacity="${isLight ? '0.98' : '0.95'}" />
      <stop offset="100%" stop-color="${termBgBot}" stop-opacity="${isLight ? '0.99' : '0.98'}" />
    </linearGradient>
    <linearGradient id="genNameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="70%" stop-color="#F1F5F9" />
      <stop offset="100%" stop-color="${accent}" />
    </linearGradient>
    <clipPath id="genPortraitClip${suffix}">
      <path d="M 64 54 L 324 54 L 324 322 L 306 340 L 64 340 Z" />
    </clipPath>
    <style><![CDATA[
      .anim-frame { opacity: 0; animation: bootFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.0s forwards; }
      .anim-portrait { opacity: 0; transform-box: fill-box; transform-origin: center; animation: bootScaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards; }
      .anim-name { opacity: 0; animation: bootFadeSlide 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards; }
      .anim-role { opacity: 0; animation: bootFadeSlide 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards; }
      .anim-desc { opacity: 0; animation: bootFadeSlide 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.7s forwards; }
      .anim-terminal { opacity: 0; animation: bootFadeSlide 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.85s forwards; }
      .line-1 { opacity: 0; animation: lineReveal 0.3s ease 1.0s forwards; }
      .line-2 { opacity: 0; animation: lineReveal 0.3s ease 1.15s forwards; }
      .line-3 { opacity: 0; animation: lineReveal 0.3s ease 1.3s forwards; }
      .line-4 { opacity: 0; animation: lineReveal 0.3s ease 1.45s forwards; }
      .idle-cursor { opacity: 0; animation: lineReveal 0.2s ease 1.55s forwards, cursorBlink 1s step-end 1.55s infinite; }
      .idle-pulse { transform-box: fill-box; transform-origin: center; animation: pulseDot 3s ease-in-out infinite; }
      .idle-glow { transform-box: fill-box; transform-origin: center; animation: glowDrift 6s ease-in-out infinite alternate; }
      @keyframes bootFadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes bootFadeSlide { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes bootScaleIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
      @keyframes lineReveal { from { opacity: 0; } to { opacity: 1; } }
      @keyframes cursorBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      @keyframes pulseDot { 0%, 100% { opacity: 0.95; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.85); } }
      @keyframes glowDrift { 0% { opacity: 0.7; transform: translate(0, 0); } 100% { opacity: 1.0; transform: translate(12px, -6px); } }
      @media (prefers-reduced-motion: reduce) {
        .anim-frame, .anim-portrait, .anim-name, .anim-role, .anim-desc, .anim-terminal,
        .line-1, .line-2, .line-3, .line-4, .idle-cursor, .idle-pulse, .idle-glow {
          opacity: 1 !important;
          animation: none !important;
          transform: none !important;
        }
      }
    ]]></style>
  </defs>

  <rect width="1200" height="420" fill="${bg}" />
  <circle class="idle-glow" cx="240" cy="210" r="300" fill="url(#genRadialA${suffix})" />
  <circle class="idle-glow" cx="980" cy="280" r="320" fill="url(#genRadialB${suffix})" />

  <g stroke="${isLight ? accent : '#38BDF8'}" stroke-opacity="${gridOp}" stroke-width="1">
    <line x1="40" y1="46" x2="1160" y2="46" />
    <line x1="40" y1="116" x2="850" y2="116" />
    <line x1="40" y1="186" x2="700" y2="186" />
    <line x1="40" y1="256" x2="600" y2="256" />
    <line x1="40" y1="326" x2="720" y2="326" />
    <line x1="40" y1="384" x2="1160" y2="384" />
    <line x1="48" y1="26" x2="48" y2="394" />
    <line x1="160" y1="26" x2="160" y2="394" />
    <line x1="344" y1="26" x2="344" y2="394" />
    <line x1="520" y1="26" x2="520" y2="260" />
    <line x1="740" y1="26" x2="740" y2="200" />
    <line x1="1152" y1="26" x2="1152" y2="394" />
  </g>

  <g class="anim-frame">
    <rect x="36" y="24" width="1128" height="372" fill="none" stroke="${frameStroke}" stroke-opacity="${frameOp}" stroke-width="1" />
    <path d="M 30 24 h 12 M 36 18 v 12" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.2" />
    <path d="M 1158 24 h 12 M 1164 18 v 12" stroke="${cornerMuted}" stroke-opacity="${cornerMutedOp}" stroke-width="1" />
    <path d="M 30 396 h 12 M 36 390 v 12" stroke="${cornerMuted}" stroke-opacity="${cornerMutedOp}" stroke-width="1" />
    <path d="M 1158 396 h 12 M 1164 390 v 12" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.2" />
    <text x="56" y="42" fill="${labelColor}" font-family="'JetBrains Mono', monospace" font-size="9" letter-spacing="1.5">01 // DEVELOPER HERO &amp; VISUAL IDENTITY</text>
    <text x="1136" y="42" text-anchor="end" fill="${accent}" font-family="'JetBrains Mono', monospace" font-size="9" letter-spacing="1.5">SYSTEM ACTIVE</text>
  </g>

  <g class="anim-portrait">
    <rect x="58" y="50" width="270" height="294" fill="${portraitCardBg}" stroke="${portraitBorder}" stroke-width="1" />
    <path d="M 54 68 v -20 h 20" fill="none" stroke="${accent}" stroke-width="1.5" />
    <path d="M 332 326 v 20 h -20" fill="none" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.5" />
    <g clip-path="url(#genPortraitClip${suffix})">
      ${portraitContent}
    </g>
    <g transform="translate(60, 362)">
      <circle class="idle-pulse" cx="8" cy="8" r="3.5" fill="${statusDot}" />
      <text x="20" y="11" fill="${cmdColor}" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600">${nameUpper}</text>
      <text x="20" y="24" fill="${labelColor}" font-family="'JetBrains Mono', monospace" font-size="9">PORTRAIT // ID_2026</text>
    </g>
  </g>

  <g transform="translate(372, 60)">
    <g class="anim-name">
      <text x="0" y="32" fill="${nameFill}" font-size="34" font-weight="800" letter-spacing="-0.8">${name}</text>
    </g>

    <g transform="translate(0, 56)">
      <g class="anim-role">
        <text x="0" y="0" fill="${accent}" font-family="'JetBrains Mono', monospace" font-size="11.5" font-weight="600" letter-spacing="1">${title}</text>
      </g>
    </g>

    <g transform="translate(0, 84)">
      <g class="anim-desc">
        <text x="0" y="0" fill="${descFill}" font-size="14.5" font-weight="400">${ethos}</text>
        <text x="0" y="20" fill="${subDescFill}" font-size="12" font-family="'JetBrains Mono', monospace">First-principles engineering &#8226; systems &amp; applied AI</text>
      </g>
    </g>

    <g transform="translate(0, 116)">
      <g class="anim-terminal">
        <rect x="0" y="0" width="768" height="196" rx="6" fill="url(#genTermBg${suffix})" stroke="${termBorder}" stroke-width="1" />
        <path d="M 0 6 Q 0 0 6 0 L 762 0 Q 768 0 768 6 L 768 28 L 0 28 Z" fill="${termBar}" />
        <line x1="0" y1="28" x2="768" y2="28" stroke="${termBorder}" stroke-width="1" />
        <circle cx="16" cy="14" r="4.5" fill="#EF4444" opacity="0.85" />
        <circle cx="32" cy="14" r="4.5" fill="#F59E0B" opacity="0.85" />
        <circle cx="48" cy="14" r="4.5" fill="#10B981" opacity="0.85" />
        <text x="70" y="17" fill="${termTitle}" font-family="'JetBrains Mono', monospace" font-size="10">${host}: ~/${userHandle} (zsh)</text>
        <text x="752" y="17" text-anchor="end" fill="${labelColor}" font-family="'JetBrains Mono', monospace" font-size="10">UTF-8</text>

        <g font-family="'JetBrains Mono', monospace" font-size="11.5" transform="translate(20, 52)">
          <g class="line-1">
            <text x="0" y="0"><tspan fill="${accent}">${host}</tspan><tspan fill="${colonColor}">:</tspan><tspan fill="${tildeColor}">~</tspan><tspan fill="${cmdColor}">$ whoami</tspan></text>
            <text x="0" y="18" fill="${outColor}">${userHandle}</text>
          </g>
          <g transform="translate(0, 38)">
            <g class="line-2">
              <text x="0" y="0"><tspan fill="${accent}">${host}</tspan><tspan fill="${colonColor}">:</tspan><tspan fill="${tildeColor}">~</tspan><tspan fill="${cmdColor}">$ focus --areas</tspan></text>
              <text x="0" y="18" fill="${accent}">${stack}</text>
            </g>
          </g>
          <g transform="translate(0, 76)">
            <g class="line-3">
              <text x="0" y="0"><tspan fill="${accent}">${host}</tspan><tspan fill="${colonColor}">:</tspan><tspan fill="${tildeColor}">~</tspan><tspan fill="${cmdColor}">$ git status --summary</tspan></text>
              <text x="0" y="18" fill="${statusDot}">${git}</text>
            </g>
          </g>
          <g transform="translate(0, 114)">
            <g class="line-4">
              <text x="0" y="0"><tspan fill="${accent}">${host}</tspan><tspan fill="${colonColor}">:</tspan><tspan fill="${tildeColor}">~</tspan><tspan fill="${cmdColor}">$ </tspan><tspan class="idle-cursor" fill="${accent}">&#9608;</tspan></text>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
</svg>`;
  }

  // 3. Parameters from inputs
  function getParams() {
    return {
      name: inputName ? inputName.value : DEFAULTS.name,
      title: inputTitle ? inputTitle.value : DEFAULTS.title,
      ethos: inputEthos ? inputEthos.value : DEFAULTS.ethos,
      host: inputHost ? inputHost.value : DEFAULTS.host,
      handle: inputSpecialization ? inputSpecialization.value : DEFAULTS.handle,
      stack: inputStack ? inputStack.value : DEFAULTS.stack,
      git: inputGit ? inputGit.value : DEFAULTS.git,
      accent: activeAccentColor,
      portrait: portraitBase64,
      theme: activeTheme
    };
  }

  function renderSvgIntoPreview(markup) {
    const prevUrl = currentPreviewBlobUrl;
    const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
    const nextUrl = URL.createObjectURL(blob);
    currentPreviewBlobUrl = nextUrl;

    if (!svgPreviewImg) {
      svgPreviewImg = document.createElement('img');
      svgPreviewImg.id = 'svgPreviewImg';
      svgHost.replaceChildren(svgPreviewImg);
    }
    svgPreviewImg.alt = `GitHub Profile Hero Banner for ${(inputName && inputName.value.trim()) || DEFAULTS.name}`;
    svgPreviewImg.src = nextUrl;
    revokeUrl(prevUrl);
  }

  // 4. Update preview
  function updatePreview() {
    const params = getParams();
    const displayName = params.name.trim() || DEFAULTS.name;
    const handle = params.handle.trim() || DEFAULTS.handle;
    const ethos = params.ethos.trim() || DEFAULTS.ethos;

    // Sync simulated GitHub sidebar & README snippet
    if (previewFullName) previewFullName.textContent = displayName;
    if (previewUsername) previewUsername.textContent = handle;
    if (previewReadmeOwner) previewReadmeOwner.textContent = handle;
    if (previewBio) previewBio.textContent = ethos;
    if (previewAboutParagraph) {
      previewAboutParagraph.textContent = `I'm a Computer Science & Engineering student and software builder focused on artificial intelligence, machine learning, and full-stack software development. ${ethos}`;
    }
    if (readmeSnippetCode) {
      readmeSnippetCode.textContent = buildReadmeMarkdown(displayName);
    }

    if (!isCustomized) {
      if (activeTheme === 'dark' && preloadedDarkSvg) {
        currentSvgMarkup = preloadedDarkSvg;
      } else if (activeTheme === 'light' && preloadedLightSvg) {
        currentSvgMarkup = preloadedLightSvg;
      } else {
        currentSvgMarkup = generateSvgMarkup(params);
      }
    } else {
      currentSvgMarkup = generateSvgMarkup(params);
    }

    renderSvgIntoPreview(currentSvgMarkup);

    if (codeBlock) {
      codeBlock.textContent = currentSvgMarkup;
    }

    // Update download links without leaking blob URLs
    const prevDownloadUrl = currentDownloadBlobUrl;
    const useStaticFile = (!isCustomized && activeAccentColor === DEFAULTS.accent && ((activeTheme === 'dark' && preloadedDarkSvg) || (activeTheme === 'light' && preloadedLightSvg)));
    let downloadHref;
    if (useStaticFile) {
      downloadHref = activeTheme === 'light' ? 'light.svg' : 'dark.svg';
      currentDownloadBlobUrl = null;
    } else {
      const blob = new Blob([currentSvgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      downloadHref = URL.createObjectURL(blob);
      currentDownloadBlobUrl = downloadHref;
    }
    revokeUrl(prevDownloadUrl);

    const downloadName = (activeTheme === 'light' ? 'light.svg' : 'dark.svg');
    if (btnDownloadSvg) {
      btnDownloadSvg.href = downloadHref;
      btnDownloadSvg.download = downloadName;
    }
    if (btnDownloadSvgDock) {
      btnDownloadSvgDock.href = downloadHref;
      btnDownloadSvgDock.download = downloadName;
    }
  }

  // 5. Live input listeners
  const allInputs = [
    inputName, inputTitle, inputEthos,
    inputHost, inputSpecialization, inputStack, inputGit
  ];

  allInputs.forEach(input => {
    if (input) {
      input.addEventListener('input', () => {
        isCustomized = true;
        updatePreview();
      });
    }
  });

  // 6. Color picker
  colorChips.forEach(chip => {
    chip.addEventListener('click', () => {
      colorChips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-checked', 'true');
      activeAccentColor = sanitizeHexColor(chip.dataset.color, DEFAULTS.accent);
      isCustomized = true;
      updatePreview();
      showToast(`Accent: ${chip.title}`);
    });
  });

  // 7. Tab navigation (Profile, Content, Appearance)
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(`panel-${btn.dataset.tab}`);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // 8. Viewport selectors (Desktop is DEFAULT)
  viewportChips.forEach(chip => {
    chip.addEventListener('click', () => {
      viewportChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const frame = chip.dataset.frame;

      stageMat.classList.remove('frame-desktop', 'frame-mobile');
      stageMat.classList.add(`frame-${frame}`);

      if (frame === 'desktop') {
        resolutionTag.textContent = 'Desktop • 1040px (Default)';
      } else if (frame === 'mobile') {
        resolutionTag.textContent = 'Mobile • 420px (Responsive)';
      }
    });
  });

  // 9. View mode selector (Full Profile vs README Only)
  viewChips.forEach(chip => {
    chip.addEventListener('click', () => {
      viewChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const view = chip.dataset.view;

      stageMat.classList.remove('view-profile', 'view-readme');
      stageMat.classList.add(`view-${view}`);
    });
  });

  // 10. Theme selectors (Dark / Light)
  themeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      themeChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeTheme = chip.dataset.theme === 'light' ? 'light' : 'dark';

      stageMat.classList.remove('theme-dark', 'theme-light');
      stageMat.classList.add(`theme-${activeTheme}`);
      updatePreview();
      showToast(`Theme: ${activeTheme === 'dark' ? 'GitHub Dark' : 'GitHub Light'}`);
    });
  });

  // 11. Replay Animation
  function replaySequence() {
    renderSvgIntoPreview(currentSvgMarkup);
    showToast('Replaying banner animation');
  }

  if (btnReplay) btnReplay.addEventListener('click', replaySequence);

  // 12. Reset to defaults
  if (btnResetDefaults) {
    btnResetDefaults.addEventListener('click', () => {
      isCustomized = false;
      activeTheme = 'dark';

      stageMat.classList.remove('theme-light', 'frame-mobile', 'view-readme');
      stageMat.classList.add('theme-dark', 'frame-desktop', 'view-profile');

      viewportChips.forEach((c, idx) => c.classList.toggle('active', idx === 0));
      viewChips.forEach((c, idx) => c.classList.toggle('active', idx === 0));
      themeChips.forEach((c, idx) => c.classList.toggle('active', idx === 0));

      resolutionTag.textContent = 'Desktop • 1040px (Default)';

      if (inputName) inputName.value = DEFAULTS.name;
      if (inputTitle) inputTitle.value = DEFAULTS.title;
      if (inputEthos) inputEthos.value = DEFAULTS.ethos;
      if (inputHost) inputHost.value = DEFAULTS.host;
      if (inputSpecialization) inputSpecialization.value = DEFAULTS.handle;
      if (inputStack) inputStack.value = DEFAULTS.stack;
      if (inputGit) inputGit.value = DEFAULTS.git;

      activeAccentColor = DEFAULTS.accent;
      colorChips.forEach((c, idx) => {
        c.classList.toggle('active', idx === 0);
        c.setAttribute('aria-checked', idx === 0 ? 'true' : 'false');
      });

      updatePreview();
      showToast('Reset to defaults');
    });
  }

  // 13. Collapsible Developer drawer
  if (btnToggleDrawer) {
    btnToggleDrawer.addEventListener('click', () => {
      const isExpanded = btnToggleDrawer.getAttribute('aria-expanded') === 'true';
      btnToggleDrawer.setAttribute('aria-expanded', (!isExpanded).toString());
      drawerContent.classList.toggle('collapsed', isExpanded);
      drawerContent.setAttribute('aria-hidden', isExpanded.toString());
    });
  }

  drawerTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      drawerTabBtns.forEach(b => b.classList.remove('active'));
      drawerPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const pane = document.getElementById(`pane-${btn.dataset.pane}`);
      if (pane) pane.classList.add('active');
    });
  });

  // 14. Clipboard helpers
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return;
    } catch {
      // Fallback for non-secure contexts (e.g. file://)
    }

    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    try {
      ta.select();
      const ok = document.execCommand('copy');
      showToast(ok ? successMsg : 'Copy failed — please copy manually.');
    } catch {
      showToast('Copy failed — please copy manually.');
    } finally {
      document.body.removeChild(ta);
    }
  }

  const getReadmeMarkdown = () => buildReadmeMarkdown((inputName && inputName.value.trim()) || DEFAULTS.name);

  if (btnCopySvg) {
    btnCopySvg.addEventListener('click', () => copyText(currentSvgMarkup, 'SVG copied to clipboard!'));
  }
  if (btnCopySourcePane) {
    btnCopySourcePane.addEventListener('click', () => copyText(currentSvgMarkup, 'SVG source copied!'));
  }
  if (btnCopyReadme) {
    btnCopyReadme.addEventListener('click', () => copyText(getReadmeMarkdown(), 'README snippet copied!'));
  }
  if (btnCopyReadmeQuick) {
    btnCopyReadmeQuick.addEventListener('click', () => copyText(getReadmeMarkdown(), 'README snippet copied!'));
  }
  if (btnCopyReadmePane) {
    btnCopyReadmePane.addEventListener('click', () => copyText(getReadmeMarkdown(), 'README snippet copied!'));
  }

  // 15. PNG Export (renders final settled frame at exact 2x viewBox size)
  function exportHighResPng() {
    if (!currentSvgMarkup) return;

    showToast('Rendering PNG...');

    const vbMatch = currentSvgMarkup.match(/viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.]+)\s+([\d.]+)"/);
    const vbWidth = vbMatch ? parseFloat(vbMatch[1]) : 1200;
    const vbHeight = vbMatch ? parseFloat(vbMatch[2]) : 420;
    const exportW = Math.round(vbWidth * 2);
    const exportH = Math.round(vbHeight * 2);

    // Force settled visible frame so boot opacity:0 animations never produce a blank PNG
    const staticOverride = '<style><![CDATA[* { animation: none !important; } .anim-frame, .anim-portrait, .anim-name, .anim-role, .anim-desc, .anim-terminal, .line-1, .line-2, .line-3, .line-4, .idle-cursor { opacity: 1 !important; transform: none !important; } .anim-ascii { opacity: 0.3 !important; }]]></style>';
    const staticSvg = currentSvgMarkup.replace('</svg>', `${staticOverride}</svg>`);

    const svgBlob = new Blob([staticSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      exportCanvas.width = exportW;
      exportCanvas.height = exportH;
      const ctx = exportCanvas.getContext('2d');
      ctx.clearRect(0, 0, exportW, exportH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.drawImage(img, 0, 0, exportW, exportH);
      revokeUrl(url);

      const pngUrl = exportCanvas.toDataURL('image/png');
      const dlLink = document.createElement('a');
      const nameSlug = slugify((inputName && inputName.value.trim()) || DEFAULTS.name);
      dlLink.download = `${nameSlug}-hero-${activeTheme}-2x.png`;
      dlLink.href = pngUrl;
      document.body.appendChild(dlLink);
      dlLink.click();
      document.body.removeChild(dlLink);
      showToast('PNG downloaded!');
    };
    img.onerror = () => {
      revokeUrl(url);
      showToast('PNG export failed. Use SVG download instead.');
    };
    img.src = url;
  }

  if (btnExportPngDock) btnExportPngDock.addEventListener('click', exportHighResPng);

  // 16. Toast notification (clears overlapping timers)
  function showToast(message) {
    if (!toast) return;
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      toastTimer = null;
    }, 2400);
  }

  window.addEventListener('beforeunload', () => {
    revokeUrl(currentPreviewBlobUrl);
    revokeUrl(currentDownloadBlobUrl);
  });

  // Initial render
  updatePreview();
});
