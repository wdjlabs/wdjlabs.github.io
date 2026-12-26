/**
 * WDJ Labs — Spatial Bento-OS Application Engine
 * Zero-dependency ES Module controller for Bilingual UI, Bento Hub,
 * Deep-Dive Inspector Modal, Command Palette (Ctrl+K / Cmd+K), and Theme Persistence.
 */

import { SITE_CONFIG } from '../data/config.js';
import { I18N } from '../data/i18n.js';
import { PROJECTS } from '../data/projects.js';
import { CREATIVE_CHANNELS } from '../data/creative.js';

const CATEGORY_ORDER = ['all', 'ai', 'pwa', 'analytics', 'iot'];

const state = {
  lang: getInitialLang(),
  theme: getInitialTheme(),
  activeCategory: 'all',
  searchQuery: '',
  activeModalProjectId: null,
  activeModalTab: 'overview',
  cmdOpen: false,
  cmdQuery: '',
  cmdIndex: 0,
  cmdItems: [],
};

/* ==========================================================================
   Helpers
   ========================================================================== */
function getInitialLang() {
  try {
    const saved = localStorage.getItem('wdjlabs_lang');
    if (saved === 'en' || saved === 'si') return saved;
  } catch {}
  return SITE_CONFIG.defaultLang || 'en';
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('wdjlabs_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {}
  return SITE_CONFIG.defaultTheme || 'dark';
}

function t(path) {
  const keys = path.split('.');
  let current = I18N[state.lang] || I18N.en;
  for (const k of keys) {
    if (current && Object.prototype.hasOwnProperty.call(current, k)) {
      current = current[k];
    } else {
      return path;
    }
  }
  return current;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getVisibleProjects() {
  return PROJECTS.filter((p) => p.visible !== false);
}

function getVisibleCreative() {
  return CREATIVE_CHANNELS.filter((c) => c.visible !== false);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function showToast(message) {
  const region = document.getElementById('toastRegion');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<i data-lucide="check-circle-2" class="icon-sm text-emerald"></i><span>${escapeHtml(message)}</span>`;
  region.appendChild(el);
  refreshIcons();
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

/* ==========================================================================
   Theme & Language Persistence
   ========================================================================== */
function applyTheme(theme, notify = false) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.getElementById('metaThemeColor');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#F4F7FB' : '#06080F');
  try {
    localStorage.setItem('wdjlabs_theme', theme);
  } catch {}
  if (notify) {
    showToast(theme === 'dark' ? t('toast.themeDark') : t('toast.themeLight'));
  }
}

function applyLanguage(lang, notify = false) {
  state.lang = lang;
  document.documentElement.setAttribute('lang', lang);
  document.title = t('meta.title');
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', t('meta.description'));
  try {
    localStorage.setItem('wdjlabs_lang', lang);
  } catch {}

  renderStaticTranslations();
  renderHeroStats();
  renderCategoryPills();
  renderAppHub();
  renderCreativeCorner();
  renderAboutSection();
  renderContactSection();

  if (state.activeModalProjectId) {
    populateModalContent(state.activeModalProjectId);
  }
  if (state.cmdOpen) {
    renderCommandResults();
  }

  refreshIcons();
  if (notify) {
    showToast(t('toast.langChanged'));
  }
}

function renderStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  const appSearch = document.getElementById('appSearchInput');
  if (appSearch) appSearch.placeholder = t('apps.searchPlaceholder');

  const cmdInput = document.getElementById('cmdInput');
  if (cmdInput) cmdInput.placeholder = t('command.placeholder');
}

/* ==========================================================================
   Hero Stats & Profile Photo Fallback
   ========================================================================== */
function renderHeroStats() {
  const container = document.getElementById('heroStats');
  if (!container) return;

  const liveAppsCount = getVisibleProjects().length;
  const creativeCount = getVisibleCreative().length;

  container.innerHTML = `
    <div class="stat-pill">
      <i data-lucide="rocket" class="icon-sm text-cyan"></i>
      <div>
        <div class="stat-value">${liveAppsCount}</div>
        <div class="stat-label">${escapeHtml(t('hero.stats.apps'))}</div>
      </div>
    </div>
    <div class="stat-pill">
      <i data-lucide="clapperboard" class="icon-sm text-emerald"></i>
      <div>
        <div class="stat-value">${creativeCount}</div>
        <div class="stat-label">${escapeHtml(t('hero.stats.creative'))}</div>
      </div>
    </div>
    <div class="stat-pill">
      <i data-lucide="sparkles" class="icon-sm text-indigo"></i>
      <div>
        <div class="stat-value">100%</div>
        <div class="stat-label">${escapeHtml(t('hero.stats.openTools'))}</div>
      </div>
    </div>
  `;
}

function initProfileFallback() {
  const img = document.getElementById('profilePhotoImg');
  const frame = document.getElementById('profilePhotoFrame');
  if (!img || !frame) return;

  const markFallback = () => frame.classList.add('is-fallback');
  img.addEventListener('error', markFallback);
  if (img.complete && img.naturalWidth === 0) {
    markFallback();
  }
}

/* ==========================================================================
   App Hub Rendering (Category Filters, Search, Bento Grids)
   ========================================================================== */
function getFilteredProjects() {
  const q = state.searchQuery.trim().toLowerCase();
  return getVisibleProjects().filter((project) => {
    const matchesCat =
      state.activeCategory === 'all' || project.categories.includes(state.activeCategory);
    if (!matchesCat) return false;
    if (!q) return true;

    const haystack = [
      project.en.title,
      project.en.tagline,
      project.en.whatItDoes,
      project.si.title,
      project.si.tagline,
      project.si.whatItDoes,
      ...project.techStack,
      ...project.statusBadges,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

function renderCategoryPills() {
  const container = document.getElementById('categoryPills');
  if (!container) return;

  const visible = getVisibleProjects();
  container.innerHTML = CATEGORY_ORDER.map((cat) => {
    const count =
      cat === 'all'
        ? visible.length
        : visible.filter((p) => p.categories.includes(cat)).length;
    const isActive = state.activeCategory === cat;
    const label = t(`apps.categories.${cat}`);

    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="filter-pill ${isActive ? 'active' : ''}"
        data-category="${cat}"
      >
        <span>${escapeHtml(label)}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join('');
}

function renderStatusBadge(label) {
  const lower = label.toLowerCase();
  let cls = '';
  let dot = '';
  if (lower === 'live') {
    cls = 'is-live';
    dot = '<span class="status-dot pulse-emerald"></span>';
  } else if (lower.includes('ai')) {
    cls = 'is-ai';
  } else if (lower.includes('pwa')) {
    cls = 'is-pwa';
  }
  return `<span class="status-pill ${cls}">${dot}${escapeHtml(label)}</span>`;
}

function renderFeaturedVisual(project) {
  if (project.previewStyle === 'maya') {
    return `
      <div class="featured-visual">
        <div class="visual-header">
          <span class="visual-dots"><span></span><span></span><span></span></span>
          <span>THREE.JS r186 // LIVE VOICE</span>
        </div>
        <div class="visual-center">
          <div class="wave-bars" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
        <div class="visual-pill-strip">
          <span class="visual-mini-pill">3D Lip-Sync</span>
          <span class="visual-mini-pill">EN • සිංහල • Singlish</span>
          <span class="visual-mini-pill">VAD Live Call</span>
        </div>
      </div>
    `;
  }

  if (project.previewStyle === 'astro') {
    return `
      <div class="featured-visual">
        <div class="visual-header">
          <span class="visual-dots"><span></span><span></span><span></span></span>
          <span>LAHIRI SIDEREAL // A4 PDF</span>
        </div>
        <div class="visual-center">
          <div class="kotu-mini" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
            <span></span><span class="kotu-core">D1•D9</span><span></span>
            <span></span><span></span><span></span><span></span>
          </div>
        </div>
        <div class="visual-pill-strip">
          <span class="visual-mini-pill">24-Page Report</span>
          <span class="visual-mini-pill">Sinhala Unicode</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="featured-visual">
      <div class="visual-header">
        <span class="hud-rec">REC LOOP 03:00</span>
        <span>PWA // GPS + VISION</span>
      </div>
      <div class="visual-center">
        <div class="hud-telemetry">
          <div class="hud-speed">64<small>KM/H</small></div>
          <span class="visual-mini-pill">SI + EN CO-PILOT</span>
        </div>
      </div>
      <div class="visual-pill-strip">
        <span class="visual-mini-pill">Hazard Radar</span>
        <span class="visual-mini-pill">Leaflet Mini-Map</span>
      </div>
    </div>
  `;
}

function renderAppCard(project, isFeaturedLayout) {
  const copy = project[state.lang] || project.en;
  const topTech = project.techStack.slice(0, 3);

  const cardBody = `
    <div class="app-card-body">
      <div class="app-card-top">
        <div class="app-icon-well">
          <i data-lucide="${escapeHtml(project.icon)}" class="icon-md"></i>
        </div>
        <div class="status-badges">
          ${project.statusBadges.map(renderStatusBadge).join('')}
        </div>
      </div>

      <h3 class="app-title">${escapeHtml(copy.title)}</h3>
      <p class="app-desc">${escapeHtml(copy.tagline)}</p>

      <div class="tech-tag-row">
        ${topTech.map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join('')}
      </div>

      <div class="app-card-actions">
        <a
          href="${escapeHtml(project.liveUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-sm btn-primary js-launch-link"
        >
          <span>${escapeHtml(t('apps.launchApp'))}</span>
          <i data-lucide="arrow-up-right" class="icon-xs"></i>
        </a>
        <button
          type="button"
          class="btn btn-sm btn-glass js-details-btn"
          data-project-id="${escapeHtml(project.id)}"
        >
          <span>${escapeHtml(t('apps.details'))}</span>
        </button>
      </div>
    </div>
  `;

  return `
    <article
      class="glass-card glow-card app-card ${isFeaturedLayout ? 'app-card-featured' : ''} accent-${escapeHtml(project.accent || 'cyan')}"
      data-project-id="${escapeHtml(project.id)}"
      tabindex="0"
      role="button"
      aria-label="${escapeHtml(copy.title)} — ${escapeHtml(t('apps.details'))}"
    >
      ${cardBody}
      ${isFeaturedLayout ? renderFeaturedVisual(project) : ''}
    </article>
  `;
}

function renderAppHub() {
  const filtered = getFilteredProjects();
  const featured = filtered.filter((p) => p.featured);
  const standard = filtered.filter((p) => !p.featured);

  const featuredGroup = document.getElementById('featuredGroup');
  const standardGroup = document.getElementById('standardGroup');
  const featuredGrid = document.getElementById('featuredAppsGrid');
  const standardGrid = document.getElementById('standardAppsGrid');
  const emptyState = document.getElementById('appsEmptyState');

  if (!featuredGrid || !standardGrid) return;

  if (filtered.length === 0) {
    featuredGroup.hidden = true;
    standardGroup.hidden = true;
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  if (featured.length > 0) {
    featuredGroup.hidden = false;
    featuredGrid.setAttribute('data-count', String(featured.length));
    featuredGrid.innerHTML = featured.map((p) => renderAppCard(p, true)).join('');
  } else {
    featuredGroup.hidden = true;
  }

  if (standard.length > 0) {
    standardGroup.hidden = false;
    standardGrid.innerHTML = standard.map((p) => renderAppCard(p, false)).join('');
  } else {
    standardGroup.hidden = true;
  }

  refreshIcons();
}

/* ==========================================================================
   Digital Creative Corner Rendering
   ========================================================================== */
function getPlatformIcon(brand) {
  if (brand === 'youtube') return 'play';
  if (brand === 'tiktok') return 'video';
  if (brand === 'pexels') return 'camera';
  return 'external-link';
}

function renderCreativeCorner() {
  const grid = document.getElementById('creativeGrid');
  if (!grid) return;

  const channels = getVisibleCreative();
  grid.innerHTML = channels
    .map((ch) => {
      const copy = ch[state.lang] || ch.en;
      const artIcon = ch.visualTheme === 'vlogs' ? 'mountain-snow' : 'aperture';

      const platformLinks = ch.platforms
        .map((plat) => {
          const hasUrl = Boolean(plat.url && plat.url.trim() && plat.url !== '#');
          if (hasUrl) {
            return `
              <a
                href="${escapeHtml(plat.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="platform-btn brand-${escapeHtml(plat.brand)}"
              >
                <i data-lucide="${getPlatformIcon(plat.brand)}" class="icon-xs"></i>
                <span>${escapeHtml(plat.name)}</span>
                <i data-lucide="arrow-up-right" class="icon-xs"></i>
              </a>
            `;
          }
          return `
            <button
              type="button"
              class="platform-btn brand-${escapeHtml(plat.brand)} is-soon js-soon-platform"
            >
              <i data-lucide="${getPlatformIcon(plat.brand)}" class="icon-xs"></i>
              <span>${escapeHtml(plat.name)}</span>
              <span class="soon-tag">${escapeHtml(t('creative.comingSoon'))}</span>
            </button>
          `;
        })
        .join('');

      return `
        <article class="glass-card glow-card creative-card accent-${escapeHtml(ch.accent || 'emerald')}">
          <div class="creative-banner theme-${escapeHtml(ch.visualTheme)}">
            <div class="creative-banner-top">
              <span class="creative-badge">${escapeHtml(copy.badge)}</span>
              <span class="live-chip">
                <span class="status-dot pulse-emerald"></span>
                <span>${escapeHtml(t('creative.featuredTag'))}</span>
              </span>
            </div>
            <h3 class="creative-banner-title">${escapeHtml(copy.name)}</h3>
            <div class="creative-banner-art" aria-hidden="true">
              <i data-lucide="${artIcon}" style="width: 84px; height: 84px;"></i>
            </div>
          </div>

          <div class="creative-content">
            <p class="creative-tagline">${escapeHtml(copy.tagline)}</p>
            <p class="creative-desc">${escapeHtml(copy.description)}</p>
            <div class="creative-highlights">
              ${copy.highlights.map((h) => `<span class="tech-tag">${escapeHtml(h)}</span>`).join('')}
            </div>
            <div class="creative-platforms">
              ${platformLinks}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   About & Contact Rendering
   ========================================================================== */
function renderAboutSection() {
  const pillarsEl = document.getElementById('aboutPillarsGrid');
  const stackEl = document.getElementById('techStackGroups');
  const pillars = t('about.pillars');
  const stackGroups = t('about.stackGroups');

  if (pillarsEl && Array.isArray(pillars)) {
    pillarsEl.innerHTML = pillars
      .map(
        (p) => `
          <div class="pillar-card">
            <div class="pillar-icon">
              <i data-lucide="${escapeHtml(p.icon)}" class="icon-sm"></i>
            </div>
            <h4 class="pillar-title">${escapeHtml(p.title)}</h4>
            <p class="pillar-desc">${escapeHtml(p.desc)}</p>
          </div>
        `
      )
      .join('');
  }

  if (stackEl && Array.isArray(stackGroups)) {
    stackEl.innerHTML = stackGroups
      .map(
        (g) => `
          <div>
            <div class="stack-group-label">${escapeHtml(g.label)}</div>
            <div class="stack-pills">
              ${g.items.map((item) => `<span class="stack-pill">${escapeHtml(item)}</span>`).join('')}
            </div>
          </div>
        `
      )
      .join('');
  }
}

function renderContactSection() {
  const grid = document.getElementById('contactGrid');
  if (!grid) return;

  const hasVlogsLink = Boolean(SITE_CONFIG.vlogsYoutubeUrl || SITE_CONFIG.vlogsTiktokUrl);
  const vlogsPrimaryUrl = SITE_CONFIG.vlogsYoutubeUrl || SITE_CONFIG.vlogsTiktokUrl;

  grid.innerHTML = `
    <article class="glass-card glow-card contact-card accent-cyan">
      <div class="contact-icon-wrap">
        <i data-lucide="github" class="icon-md"></i>
      </div>
      <h3 class="contact-title">${escapeHtml(t('contact.githubTitle'))}</h3>
      <p class="contact-desc">${escapeHtml(t('contact.githubDesc'))}</p>
      <div class="contact-value">@${escapeHtml(SITE_CONFIG.githubUsername)}</div>
      <div class="contact-action">
        <a href="${escapeHtml(SITE_CONFIG.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass">
          <span>${escapeHtml(t('contact.openProfile'))}</span>
          <i data-lucide="arrow-up-right" class="icon-xs"></i>
        </a>
      </div>
    </article>

    <article class="glass-card glow-card contact-card accent-indigo">
      <div class="contact-icon-wrap">
        <i data-lucide="mail" class="icon-md"></i>
      </div>
      <h3 class="contact-title">${escapeHtml(t('contact.emailTitle'))}</h3>
      <p class="contact-desc">${escapeHtml(t('contact.emailDesc'))}</p>
      <div class="contact-value">${escapeHtml(SITE_CONFIG.contactEmail)}</div>
      <div class="contact-action">
        <button type="button" class="btn btn-sm btn-primary" id="copyEmailBtn">
          <i data-lucide="copy" class="icon-xs"></i>
          <span>${escapeHtml(t('contact.copyEmail'))}</span>
        </button>
      </div>
    </article>

    <article class="glass-card glow-card contact-card accent-emerald">
      <div class="contact-icon-wrap">
        <i data-lucide="camera" class="icon-md"></i>
      </div>
      <h3 class="contact-title">${escapeHtml(t('contact.pexelsTitle'))}</h3>
      <p class="contact-desc">${escapeHtml(t('contact.pexelsDesc'))}</p>
      <div class="contact-value">pexels.com/@${escapeHtml(SITE_CONFIG.githubUsername)}</div>
      <div class="contact-action">
        <a href="${escapeHtml(SITE_CONFIG.pexelsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass">
          <span>${escapeHtml(t('contact.openProfile'))}</span>
          <i data-lucide="arrow-up-right" class="icon-xs"></i>
        </a>
      </div>
    </article>

    <article class="glass-card glow-card contact-card accent-teal">
      <div class="contact-icon-wrap">
        <i data-lucide="compass" class="icon-md"></i>
      </div>
      <h3 class="contact-title">${escapeHtml(t('contact.vlogsTitle'))}</h3>
      <p class="contact-desc">${escapeHtml(t('contact.vlogsDesc'))}</p>
      <div class="contact-value">WDJ_Vlogs • Sri Lanka</div>
      <div class="contact-action">
        ${
          hasVlogsLink
            ? `<a href="${escapeHtml(vlogsPrimaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass">
                <span>${escapeHtml(t('creative.visitChannel'))}</span>
                <i data-lucide="arrow-up-right" class="icon-xs"></i>
               </a>`
            : `<button type="button" class="btn btn-sm btn-glass js-soon-platform">
                <span>${escapeHtml(t('contact.channelSoon'))}</span>
               </button>`
        }
      </div>
    </article>
  `;
}

async function copyContactEmail() {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
    } else {
      const ta = document.createElement('textarea');
      ta.value = SITE_CONFIG.contactEmail;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(t('toast.emailCopied'));
    const btn = document.getElementById('copyEmailBtn');
    if (btn) {
      const span = btn.querySelector('span');
      if (span) {
        span.textContent = t('contact.copiedEmail');
        setTimeout(() => {
          span.textContent = t('contact.copyEmail');
        }, 2000);
      }
    }
  } catch {
    showToast(SITE_CONFIG.contactEmail);
  }
}

/* ==========================================================================
   App Deep-Dive Inspector Modal
   ========================================================================== */
function openProjectModal(projectId) {
  const project = getVisibleProjects().find((p) => p.id === projectId);
  if (!project) return;

  state.activeModalProjectId = projectId;
  state.activeModalTab = 'overview';

  populateModalContent(projectId);
  setModalTab('overview');

  const modal = document.getElementById('appModal');
  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('closeModalBtn')?.focus();
  }
}

function populateModalContent(projectId) {
  const project = getVisibleProjects().find((p) => p.id === projectId);
  if (!project) return;

  const copy = project[state.lang] || project.en;
  const iconWell = document.getElementById('modalIconWell');
  const badgesRow = document.getElementById('modalBadgesRow');
  const titleEl = document.getElementById('modalAppTitle');
  const whatEl = document.getElementById('modalWhatItDoes');
  const whyEl = document.getElementById('modalWhyIBuilt');
  const featuresEl = document.getElementById('modalFeaturesList');
  const techEl = document.getElementById('modalTechStack');
  const launchBtn = document.getElementById('modalLaunchBtn');
  const repoBtn = document.getElementById('modalRepoBtn');
  const fallbackLink = document.getElementById('previewFallbackLink');

  if (iconWell) {
    iconWell.className = `modal-icon-well accent-${project.accent || 'cyan'}`;
    iconWell.innerHTML = `<i data-lucide="${escapeHtml(project.icon)}" class="icon-md"></i>`;
  }
  if (badgesRow) {
    badgesRow.innerHTML = project.statusBadges.map(renderStatusBadge).join('');
  }
  if (titleEl) titleEl.textContent = copy.title;
  if (whatEl) whatEl.textContent = copy.whatItDoes;
  if (whyEl) whyEl.textContent = copy.whyIBuilt;
  if (featuresEl) {
    featuresEl.innerHTML = copy.features
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join('');
  }
  if (techEl) {
    techEl.innerHTML = project.techStack
      .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
      .join('');
  }
  if (launchBtn) launchBtn.href = project.liveUrl;
  if (fallbackLink) fallbackLink.href = project.liveUrl;
  if (repoBtn) {
    if (project.repoUrl) {
      repoBtn.href = project.repoUrl;
      repoBtn.hidden = false;
    } else {
      repoBtn.hidden = true;
    }
  }

  refreshIcons();
}

function setModalTab(tab) {
  state.activeModalTab = tab;
  const overviewBtn = document.getElementById('tabOverviewBtn');
  const previewBtn = document.getElementById('tabPreviewBtn');
  const overviewPanel = document.getElementById('modalOverviewPanel');
  const previewPanel = document.getElementById('modalPreviewPanel');
  const iframe = document.getElementById('modalPreviewIframe');
  const loader = document.getElementById('previewLoader');

  const isPreview = tab === 'preview';
  overviewBtn?.classList.toggle('active', !isPreview);
  previewBtn?.classList.toggle('active', isPreview);
  overviewBtn?.setAttribute('aria-selected', String(!isPreview));
  previewBtn?.setAttribute('aria-selected', String(isPreview));

  if (overviewPanel) overviewPanel.hidden = isPreview;
  if (previewPanel) previewPanel.hidden = !isPreview;

  if (isPreview && iframe && state.activeModalProjectId) {
    const project = getVisibleProjects().find((p) => p.id === state.activeModalProjectId);
    if (project && iframe.dataset.loadedId !== project.id) {
      if (loader) loader.hidden = false;
      iframe.dataset.loadedId = project.id;
      iframe.src = project.liveUrl;
    }
  }
}

function closeProjectModal() {
  const modal = document.getElementById('appModal');
  const iframe = document.getElementById('modalPreviewIframe');
  if (modal) modal.hidden = true;
  if (iframe) {
    iframe.src = 'about:blank';
    delete iframe.dataset.loadedId;
  }
  state.activeModalProjectId = null;
  if (!state.cmdOpen) {
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   Command Palette Modal (Ctrl+K / Cmd+K)
   ========================================================================== */
function buildCommandItems(query) {
  const q = query.trim().toLowerCase();
  const items = [];

  getVisibleProjects().forEach((p) => {
    const copy = p[state.lang] || p.en;
    const searchable = `${p.en.title} ${p.si.title} ${p.en.tagline} ${p.si.tagline} ${p.techStack.join(' ')}`.toLowerCase();
    if (!q || searchable.includes(q)) {
      items.push({
        group: t('command.groupApps'),
        id: `app-${p.id}`,
        icon: p.icon,
        title: copy.title,
        subtitle: copy.tagline,
        badge: t('command.inspect'),
        action: () => {
          closeCommandPalette();
          openProjectModal(p.id);
        },
      });
    }
  });

  getVisibleCreative().forEach((ch) => {
    const copy = ch[state.lang] || ch.en;
    const primaryLink = ch.platforms.find((pl) => pl.url && pl.url !== '#');
    const searchable = `${ch.en.name} ${ch.si.name} ${ch.en.tagline} ${ch.si.tagline} ${ch.platforms.map((x) => x.name).join(' ')}`.toLowerCase();
    if (!q || searchable.includes(q)) {
      items.push({
        group: t('command.groupCreative'),
        id: `creative-${ch.id}`,
        icon: ch.icon,
        title: copy.name,
        subtitle: copy.tagline,
        badge: primaryLink ? t('command.launch') : t('creative.comingSoon'),
        action: () => {
          closeCommandPalette();
          if (primaryLink) {
            window.open(primaryLink.url, '_blank', 'noopener,noreferrer');
          } else {
            document.getElementById('creative')?.scrollIntoView({ behavior: 'smooth' });
            showToast(t('toast.linkSoon'));
          }
        },
      });
    }
  });

  const quickActions = [
    {
      id: 'act-theme',
      icon: state.theme === 'dark' ? 'sun' : 'moon',
      title: t('command.actionToggleTheme'),
      subtitle: 'Dark / Light',
      badge: 'Theme',
      keywords: 'theme dark light mode color',
      action: () => {
        closeCommandPalette();
        applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      },
    },
    {
      id: 'act-lang',
      icon: 'languages',
      title: t('command.actionToggleLang'),
      subtitle: 'EN ↔ සිංහල',
      badge: state.lang === 'en' ? 'සිංහල' : 'EN',
      keywords: 'language sinhala english translate',
      action: () => {
        closeCommandPalette();
        applyLanguage(state.lang === 'en' ? 'si' : 'en', true);
      },
    },
    {
      id: 'act-email',
      icon: 'mail',
      title: t('command.actionCopyEmail'),
      subtitle: SITE_CONFIG.contactEmail,
      badge: 'Copy',
      keywords: 'email contact copy mail',
      action: () => {
        closeCommandPalette();
        copyContactEmail();
      },
    },
    {
      id: 'act-apps',
      icon: 'layout-grid',
      title: t('command.actionJumpApps'),
      subtitle: '#apps',
      badge: 'Section',
      keywords: 'apps hub projects jump',
      action: () => {
        closeCommandPalette();
        document.getElementById('apps')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'act-creative',
      icon: 'clapperboard',
      title: t('command.actionJumpCreative'),
      subtitle: '#creative',
      badge: 'Section',
      keywords: 'creative vlogs pexels media',
      action: () => {
        closeCommandPalette();
        document.getElementById('creative')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
  ];

  quickActions.forEach((act) => {
    const searchable = `${act.title} ${act.subtitle} ${act.keywords}`.toLowerCase();
    if (!q || searchable.includes(q)) {
      items.push({
        group: t('command.groupActions'),
        ...act,
      });
    }
  });

  return items;
}

function renderCommandResults() {
  const container = document.getElementById('cmdResults');
  if (!container) return;

  const items = buildCommandItems(state.cmdQuery);
  state.cmdItems = items;
  if (state.cmdIndex >= items.length) state.cmdIndex = 0;

  if (items.length === 0) {
    container.innerHTML = `<div class="cmd-empty">${escapeHtml(t('command.noResults'))}</div>`;
    return;
  }

  let html = '';
  let lastGroup = '';

  items.forEach((item, idx) => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      html += `<div class="cmd-group-title">${escapeHtml(item.group)}</div>`;
    }
    html += `
      <button
        type="button"
        role="option"
        aria-selected="${idx === state.cmdIndex}"
        class="cmd-item ${idx === state.cmdIndex ? 'is-active' : ''}"
        data-cmd-index="${idx}"
      >
        <div class="cmd-item-left">
          <span class="cmd-item-icon">
            <i data-lucide="${escapeHtml(item.icon)}" class="icon-sm"></i>
          </span>
          <div style="min-width:0;">
            <div class="cmd-item-title">${escapeHtml(item.title)}</div>
            <div class="cmd-item-sub">${escapeHtml(item.subtitle)}</div>
          </div>
        </div>
        <span class="cmd-item-badge">${escapeHtml(item.badge)}</span>
      </button>
    `;
  });

  container.innerHTML = html;
  refreshIcons();
}

function openCommandPalette() {
  const backdrop = document.getElementById('cmdPalette');
  const input = document.getElementById('cmdInput');
  if (!backdrop || !input) return;

  if (state.activeModalProjectId) closeProjectModal();

  state.cmdOpen = true;
  state.cmdQuery = '';
  state.cmdIndex = 0;
  input.value = '';
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';

  renderCommandResults();
  requestAnimationFrame(() => input.focus());
}

function closeCommandPalette() {
  const backdrop = document.getElementById('cmdPalette');
  if (backdrop) backdrop.hidden = true;
  state.cmdOpen = false;
  if (!state.activeModalProjectId) {
    document.body.style.overflow = '';
  }
}

function moveCommandSelection(delta) {
  const count = state.cmdItems.length;
  if (count === 0) return;
  state.cmdIndex = (state.cmdIndex + delta + count) % count;

  const buttons = document.querySelectorAll('#cmdResults .cmd-item');
  buttons.forEach((btn, idx) => {
    const active = idx === state.cmdIndex;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    if (active) btn.scrollIntoView({ block: 'nearest' });
  });
}

/* ==========================================================================
   Scroll Reveals, Active Nav Spy & Luminous Cursor Tracking
   ========================================================================== */
function initScrollEffects() {
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Active Navbar Section Spy
  const sections = ['home', 'apps', 'creative', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('.nav-link, .mobile-link').forEach((link) => {
              link.classList.toggle('active', link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spyObs.observe(sec));
  }
}

function initGlowTracking() {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.glow-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
}

function initShortcutLabels() {
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  const label = isMac ? '⌘K' : 'Ctrl+K';
  const navKbd = document.getElementById('navShortcutKbd');
  const heroKbd = document.getElementById('heroShortcutKbd');
  if (navKbd) navKbd.textContent = label;
  if (heroKbd) heroKbd.textContent = label;
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */
function bindEvents() {
  // Theme & Language toggles
  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
  });

  document.getElementById('langToggleBtn')?.addEventListener('click', () => {
    applyLanguage(state.lang === 'en' ? 'si' : 'en', true);
  });

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
    mobileBtn.setAttribute('aria-expanded', String(!isOpen));
    if (mobileDrawer) mobileDrawer.hidden = isOpen;
  });

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileBtn?.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    }
  });

  // Category Pills
  document.getElementById('categoryPills')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    state.activeCategory = pill.dataset.category || 'all';
    renderCategoryPills();
    renderAppHub();
  });

  // Live App Search Input
  const searchInput = document.getElementById('appSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (clearBtn) clearBtn.hidden = !state.searchQuery;
    renderAppHub();
  });

  clearBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    clearBtn.hidden = true;
    renderAppHub();
  });

  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    renderCategoryPills();
    renderAppHub();
  });

  // App Card clicks (Details button or Card body; Launch link opens naturally)
  const handleAppGridClick = (e) => {
    if (e.target.closest('.js-launch-link')) return;
    const trigger = e.target.closest('.js-details-btn, .app-card');
    if (!trigger) return;
    const projectId = trigger.dataset.projectId;
    if (projectId) openProjectModal(projectId);
  };

  const handleAppGridKey = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('a, button')) return;
    const card = e.target.closest('.app-card');
    if (card?.dataset.projectId) {
      e.preventDefault();
      openProjectModal(card.dataset.projectId);
    }
  };

  document.getElementById('featuredAppsGrid')?.addEventListener('click', handleAppGridClick);
  document.getElementById('standardAppsGrid')?.addEventListener('click', handleAppGridClick);
  document.getElementById('featuredAppsGrid')?.addEventListener('keydown', handleAppGridKey);
  document.getElementById('standardAppsGrid')?.addEventListener('keydown', handleAppGridKey);

  // Modal controls
  document.getElementById('closeModalBtn')?.addEventListener('click', closeProjectModal);
  document.getElementById('appModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'appModal') closeProjectModal();
  });

  document.getElementById('tabOverviewBtn')?.addEventListener('click', () => setModalTab('overview'));
  document.getElementById('tabPreviewBtn')?.addEventListener('click', () => setModalTab('preview'));

  document.getElementById('modalPreviewIframe')?.addEventListener('load', () => {
    const loader = document.getElementById('previewLoader');
    if (loader) loader.hidden = true;
  });

  // Command Palette triggers & navigation
  document.getElementById('openCmdBtn')?.addEventListener('click', openCommandPalette);
  document.getElementById('heroCmdBtn')?.addEventListener('click', openCommandPalette);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closeCommandPalette);
  document.getElementById('cmdPalette')?.addEventListener('click', (e) => {
    if (e.target.id === 'cmdPalette') closeCommandPalette();
  });

  const cmdInput = document.getElementById('cmdInput');
  cmdInput?.addEventListener('input', (e) => {
    state.cmdQuery = e.target.value;
    state.cmdIndex = 0;
    renderCommandResults();
  });

  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveCommandSelection(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveCommandSelection(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = state.cmdItems[state.cmdIndex];
      if (chosen) chosen.action();
    }
  });

  document.getElementById('cmdResults')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cmd-item');
    if (!btn) return;
    const idx = Number(btn.dataset.cmdIndex);
    const chosen = state.cmdItems[idx];
    if (chosen) chosen.action();
  });

  // Global Keyboard Shortcuts (Ctrl+K / Cmd+K & Escape)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.cmdOpen) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (state.cmdOpen) {
        closeCommandPalette();
      } else if (state.activeModalProjectId) {
        closeProjectModal();
      }
    }
  });

  // Delegated Copy Email & Coming Soon buttons
  document.addEventListener('click', (e) => {
    if (e.target.closest('#copyEmailBtn')) {
      copyContactEmail();
    } else if (e.target.closest('.js-soon-platform')) {
      showToast(t('toast.linkSoon'));
    }
  });
}

function init() {
  initShortcutLabels();
  initProfileFallback();
  applyTheme(state.theme, false);
  applyLanguage(state.lang, false);
  bindEvents();
  initScrollEffects();
  initGlowTracking();
  // Ensure deferred Lucide icons render even if script loads after module eval
  window.addEventListener('load', refreshIcons);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
