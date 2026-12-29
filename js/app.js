/**
 * WDJ Labs — Spatial Bento-OS Application Engine
 * Zero-dependency ES Module controller for Bilingual UI, Bento Hub,
 * Deep-Dive Inspector Modal, Command Palette (Ctrl+K / Cmd+K), and Theme Persistence.
 */

import { SITE_CONFIG } from '../data/config.js';
import { I18N } from '../data/i18n.js';
import { PROJECTS } from '../data/projects.js';
import { GAMES } from '../data/games.js';
import { CREATIVE_CHANNELS } from '../data/creative.js';
import { initMotionGraphics } from './motion.js';

const BASE_CATEGORY_ORDER = ['all', 'ai', 'pwa', 'analytics', 'iot', 'games'];

const state = {
  lang: getInitialLang(),
  theme: getInitialTheme(),
  activeCategory: 'all',
  searchQuery: '',
  activeModalItem: null,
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

function getVisibleGames() {
  return GAMES.filter((g) => g.visible !== false);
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
  renderGamesCorner();
  renderCreativeCorner();
  renderAboutSection();
  renderContactSection();

  if (state.activeModalItem) {
    populateModalContent(state.activeModalItem.id, state.activeModalItem.kind);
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
  const gamesCount = getVisibleGames().length;
  const creativeCount = getVisibleCreative().length;

  container.innerHTML = `
    <div class="stat-pill">
      <i data-lucide="rocket" class="icon-sm text-cyan"></i>
      <div>
        <div class="stat-value">${liveAppsCount}</div>
        <div class="stat-label">${escapeHtml(t('hero.stats.apps'))}</div>
      </div>
    </div>
    <div class="stat-pill stat-pill-arcade">
      <i data-lucide="gamepad-2" class="icon-sm text-arcade"></i>
      <div>
        <div class="stat-value">${gamesCount}</div>
        <div class="stat-label">${escapeHtml(t('hero.stats.games'))}</div>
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
  const discovered = new Set(BASE_CATEGORY_ORDER);
  visible.forEach((p) => (p.categories || []).forEach((c) => discovered.add(c)));

  const activeCategories = Array.from(discovered).filter(
    (cat) => cat === 'all' || visible.some((p) => p.categories.includes(cat))
  );

  container.innerHTML = activeCategories
    .map((cat) => {
      const count =
        cat === 'all'
          ? visible.length
          : visible.filter((p) => p.categories.includes(cat)).length;
      const isActive = state.activeCategory === cat;
      const translated = t(`apps.categories.${cat}`);
      const label =
        typeof translated === 'string' && !translated.startsWith('apps.categories.')
          ? translated
          : cat.toUpperCase();

      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="filter-pill ${isActive ? 'active' : ''}"
          data-category="${escapeHtml(cat)}"
        >
          <span>${escapeHtml(label)}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    })
    .join('');
}

function renderStatusBadge(label) {
  const lower = label.toLowerCase();
  let cls = '';
  let dot = '';
  if (lower === 'live') {
    cls = 'is-live';
    dot = '<span class="status-dot pulse-emerald"></span>';
  } else if (lower.includes('game') || lower.includes('3d')) {
    cls = 'is-game';
  } else if (lower.includes('ai')) {
    cls = 'is-ai';
  } else if (lower.includes('pwa')) {
    cls = 'is-pwa';
  }
  return `<span class="status-pill ${cls}">${dot}${escapeHtml(label)}</span>`;
}

function renderAppCard(project, isFeaturedLayout) {
  const copy = project[state.lang] || project.en;
  const topTech = project.techStack.slice(0, 3);
  const loadingAttr = isFeaturedLayout ? 'eager' : 'lazy';

  const mediaBanner = `
    <div class="app-media-shell">
      <img
        src="${escapeHtml(project.coverImage)}"
        alt="${escapeHtml(copy.title)}"
        class="app-media-img"
        loading="${loadingAttr}"
        decoding="async"
      />
      <div class="app-media-vignette" aria-hidden="true"></div>
      <div class="app-media-scanline" aria-hidden="true"></div>
      <div class="app-media-hud-top">
        <span class="hud-code-chip">${escapeHtml(project.hudCode || 'WDJ // APP')}</span>
        <div class="status-badges">
          ${project.statusBadges.map(renderStatusBadge).join('')}
        </div>
      </div>
    </div>
  `;

  const cardBody = `
    <div class="app-card-body">
      <div class="app-title-row">
        <div class="app-icon-well">
          <i data-lucide="${escapeHtml(project.icon)}" class="icon-sm"></i>
        </div>
        <h3 class="app-title">${escapeHtml(copy.title)}</h3>
      </div>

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
      class="glass-card glow-card tilt-card app-card ${isFeaturedLayout ? 'app-card-featured' : ''} accent-${escapeHtml(project.accent || 'cyan')}"
      data-project-id="${escapeHtml(project.id)}"
      tabindex="0"
      role="button"
      aria-label="${escapeHtml(copy.title)} — ${escapeHtml(t('apps.details'))}"
    >
      ${mediaBanner}
      ${cardBody}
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
   Games Corner Rendering (Dedicated Interactive Arcade Section)
   ========================================================================== */
function renderGameCard(game) {
  const copy = game[state.lang] || game.en;
  const tags = (game.gameTags && (game.gameTags[state.lang] || game.gameTags.en)) || [];

  return `
    <article
      class="glass-card glow-card tilt-card game-card accent-${escapeHtml(game.accent || 'magenta')}"
      data-game-id="${escapeHtml(game.id)}"
      tabindex="0"
      role="button"
      aria-label="${escapeHtml(copy.title)} — ${escapeHtml(t('games.gameInfo'))}"
    >
      <div class="game-media-shell">
        <img
          src="${escapeHtml(game.coverImage)}"
          alt="${escapeHtml(copy.title)}"
          class="app-media-img"
          loading="lazy"
          decoding="async"
        />
        <div class="game-media-vignette" aria-hidden="true"></div>
        <div class="app-media-scanline" aria-hidden="true"></div>
        <div class="app-media-hud-top">
          <span class="hud-code-chip hud-code-arcade">${escapeHtml(game.hudCode || 'WDJ // GAME')}</span>
          <span class="game-playable-pill">
            <span class="status-dot pulse-arcade"></span>
            <span>${escapeHtml(t('games.playableBadge'))}</span>
          </span>
        </div>
        ${
          game.featured
            ? `<div class="game-media-hud-bottom">
                <span class="game-featured-chip">
                  <i data-lucide="trophy" class="icon-xs"></i>
                  <span>${escapeHtml(t('games.featuredBadge'))}</span>
                </span>
              </div>`
            : ''
        }
      </div>

      <div class="game-card-body">
        <div class="app-title-row">
          <div class="game-icon-well" aria-hidden="true">
            <i data-lucide="${escapeHtml(game.icon || 'gamepad-2')}" class="icon-sm"></i>
          </div>
          <h3 class="game-title">${escapeHtml(copy.title)}</h3>
        </div>

        <p class="game-desc">${escapeHtml(copy.tagline)}</p>

        <div class="game-tag-row">
          ${tags.map((tag) => `<span class="game-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>

        <div class="game-card-actions">
          <a
            href="${escapeHtml(game.liveUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm btn-arcade js-launch-link"
          >
            <span>${escapeHtml(t('games.playNow'))}</span>
          </a>
          <button
            type="button"
            class="btn btn-sm btn-glass js-game-info-btn"
            data-game-id="${escapeHtml(game.id)}"
          >
            <i data-lucide="info" class="icon-xs"></i>
            <span>${escapeHtml(t('games.gameInfo'))}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderGamesCorner() {
  const section = document.getElementById('games');
  const grid = document.getElementById('gamesGrid');
  if (!grid) return;

  const games = getVisibleGames();
  if (section) section.hidden = games.length === 0;
  if (games.length === 0) return;

  grid.setAttribute('data-count', String(games.length));
  grid.innerHTML = games.map(renderGameCard).join('');
  refreshIcons();
}

/* ==========================================================================
   Digital Creative Corner Rendering
   ========================================================================== */
function getPlatformIcon(brand) {
  if (brand === 'youtube') return 'play';
  if (brand === 'tiktok') return 'video';
  if (brand === 'pexels') return 'camera';
  if (brand === 'instagram') return 'instagram';
  if (brand === 'facebook') return 'globe';
  if (brand === 'twitter') return 'at-sign';
  return 'external-link';
}

function renderCreativeCorner() {
  const grid = document.getElementById('creativeGrid');
  if (!grid) return;

  const channels = getVisibleCreative();
  grid.innerHTML = channels
    .map((ch) => {
      const copy = ch[state.lang] || ch.en;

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
        <article class="glass-card glow-card tilt-card creative-card accent-${escapeHtml(ch.accent || 'emerald')}">
          <div class="creative-banner theme-${escapeHtml(ch.visualTheme)}">
            ${
              ch.coverImage
                ? `<img src="${escapeHtml(ch.coverImage)}" alt="${escapeHtml(copy.name)}" class="creative-banner-img" loading="lazy" decoding="async" />`
                : ''
            }
            <div class="creative-banner-scrim" aria-hidden="true"></div>
            <div class="app-media-scanline" aria-hidden="true"></div>
            <div class="creative-banner-top">
              <span class="creative-badge">${escapeHtml(copy.badge)}</span>
              <span class="live-chip">
                <span class="status-dot pulse-emerald"></span>
                <span>${escapeHtml(t('creative.featuredTag'))}</span>
              </span>
            </div>
            <h3 class="creative-banner-title">${escapeHtml(copy.name)}</h3>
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

  const cards = [
    {
      accent: 'cyan',
      icon: 'github',
      title: t('contact.githubTitle'),
      desc: t('contact.githubDesc'),
      value: `@${SITE_CONFIG.githubUsername}`,
      url: SITE_CONFIG.githubUrl,
      cta: t('contact.openProfile'),
    },
    {
      accent: 'rose',
      icon: 'play',
      title: t('contact.youtubeTitle'),
      desc: t('contact.youtubeDesc'),
      value: 'youtube.com/@WDJ_Vlogs',
      url: SITE_CONFIG.vlogsYoutubeUrl,
      cta: t('contact.watchNow'),
    },
    {
      accent: 'emerald',
      icon: 'camera',
      title: t('contact.pexelsTitle'),
      desc: t('contact.pexelsDesc'),
      value: 'pexels.com/@wdjanuradha',
      url: SITE_CONFIG.pexelsUrl,
      cta: t('contact.openProfile'),
    },
    {
      accent: 'violet',
      icon: 'instagram',
      title: t('contact.instagramTitle'),
      desc: t('contact.instagramDesc'),
      value: '@wdjanuradha',
      url: SITE_CONFIG.instagramUrl,
      cta: t('contact.openProfile'),
    },
    {
      accent: 'teal',
      icon: 'video',
      title: t('contact.tiktokTitle'),
      desc: t('contact.tiktokDesc'),
      value: '@w.d.januradha',
      url: SITE_CONFIG.tiktokUrl,
      cta: t('contact.openProfile'),
    },
    {
      accent: 'blue',
      icon: 'globe',
      title: t('contact.facebookTitle'),
      desc: t('contact.facebookDesc'),
      value: 'fb.com/wdj.anuradha',
      url: SITE_CONFIG.facebookUrl,
      cta: t('contact.openProfile'),
    },
    {
      accent: 'sky',
      icon: 'at-sign',
      title: t('contact.twitterTitle'),
      desc: t('contact.twitterDesc'),
      value: '@wdjanuradha',
      url: SITE_CONFIG.twitterUrl,
      cta: t('contact.openProfile'),
    },
  ];

  const socialHtml = cards
    .map(
      (c) => `
        <article class="glass-card glow-card tilt-card contact-card accent-${c.accent}">
          <div class="contact-icon-wrap">
            <i data-lucide="${c.icon}" class="icon-md"></i>
          </div>
          <h3 class="contact-title">${escapeHtml(c.title)}</h3>
          <p class="contact-desc">${escapeHtml(c.desc)}</p>
          <div class="contact-value">${escapeHtml(c.value)}</div>
          <div class="contact-action">
            <a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass">
              <span>${escapeHtml(c.cta)}</span>
              <i data-lucide="arrow-up-right" class="icon-xs"></i>
            </a>
          </div>
        </article>
      `
    )
    .join('');

  const emailCardHtml = `
    <article class="glass-card glow-card tilt-card contact-card accent-indigo">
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
  `;

  grid.innerHTML = socialHtml + emailCardHtml;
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
   App & Game Deep-Dive Inspector Modal
   ========================================================================== */
function findInspectorItem(itemId, kind = 'app') {
  if (kind === 'game') {
    return getVisibleGames().find((g) => g.id === itemId) || null;
  }
  return getVisibleProjects().find((p) => p.id === itemId) || null;
}

function openProjectModal(itemId, kind = 'app') {
  const item = findInspectorItem(itemId, kind);
  if (!item) return;

  state.activeModalItem = { id: itemId, kind };
  state.activeModalTab = 'overview';

  populateModalContent(itemId, kind);
  setModalTab('overview');

  const modal = document.getElementById('appModal');
  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('closeModalBtn')?.focus();
  }
}

function populateModalContent(itemId, kind = 'app') {
  const item = findInspectorItem(itemId, kind);
  if (!item) return;

  const isGame = kind === 'game' || (item.categories && item.categories.includes('games'));
  const copy = item[state.lang] || item.en;
  const iconWell = document.getElementById('modalIconWell');
  const badgesRow = document.getElementById('modalBadgesRow');
  const titleEl = document.getElementById('modalAppTitle');
  const whatEl = document.getElementById('modalWhatItDoes');
  const whyEl = document.getElementById('modalWhyIBuilt');
  const controlsWrap = document.getElementById('modalControlsWrap');
  const controlsList = document.getElementById('modalControlsList');
  const featuresEl = document.getElementById('modalFeaturesList');
  const techEl = document.getElementById('modalTechStack');
  const launchBtn = document.getElementById('modalLaunchBtn');
  const repoBtn = document.getElementById('modalRepoBtn');
  const fallbackLink = document.getElementById('previewFallbackLink');
  const coverBanner = document.getElementById('modalCoverBanner');
  const coverImg = document.getElementById('modalCoverImg');
  const hudCode = document.getElementById('modalHudCode');

  if (coverBanner && coverImg) {
    if (item.coverImage) {
      coverImg.src = item.coverImage;
      coverImg.alt = copy.title;
      if (hudCode) hudCode.textContent = item.hudCode || (isGame ? 'WDJ // GAME' : 'WDJ // APP');
      coverBanner.hidden = false;
    } else {
      coverBanner.hidden = true;
    }
  }

  if (iconWell) {
    iconWell.className = `modal-icon-well accent-${item.accent || 'cyan'}`;
    iconWell.innerHTML = `<i data-lucide="${escapeHtml(item.icon || (isGame ? 'gamepad-2' : 'sparkles'))}" class="icon-md"></i>`;
  }
  if (badgesRow) {
    badgesRow.innerHTML = (item.statusBadges || []).map(renderStatusBadge).join('');
  }
  if (titleEl) titleEl.textContent = copy.title;
  if (whatEl) whatEl.textContent = copy.whatItDoes;
  if (whyEl) whyEl.textContent = copy.whyIBuilt;

  if (controlsWrap && controlsList) {
    if (Array.isArray(copy.howToPlay) && copy.howToPlay.length > 0) {
      controlsList.innerHTML = copy.howToPlay
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join('');
      controlsWrap.hidden = false;
    } else {
      controlsList.innerHTML = '';
      controlsWrap.hidden = true;
    }
  }

  if (featuresEl) {
    featuresEl.innerHTML = (copy.features || [])
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join('');
  }
  if (techEl) {
    techEl.innerHTML = (item.techStack || [])
      .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
      .join('');
  }
  if (launchBtn) {
    launchBtn.href = item.liveUrl;
    launchBtn.className = isGame ? 'btn btn-arcade' : 'btn btn-primary';
    const launchLabel = launchBtn.querySelector('span');
    if (launchLabel) {
      launchLabel.textContent = isGame ? t('modal.playNow') : t('modal.launchLive');
    }
  }
  if (fallbackLink) {
    fallbackLink.href = item.liveUrl;
    const fbLabel = fallbackLink.querySelector('span');
    if (fbLabel) {
      fbLabel.textContent = isGame ? t('modal.openFullGame') : t('modal.openFullTab');
    }
  }
  if (repoBtn) {
    if (item.repoUrl) {
      repoBtn.href = item.repoUrl;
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

  if (isPreview && iframe && state.activeModalItem) {
    const item = findInspectorItem(state.activeModalItem.id, state.activeModalItem.kind);
    const loadKey = `${state.activeModalItem.kind}:${state.activeModalItem.id}`;
    if (item && iframe.dataset.loadedId !== loadKey) {
      if (loader) loader.hidden = false;
      iframe.dataset.loadedId = loadKey;
      iframe.src = item.liveUrl;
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
  state.activeModalItem = null;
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
  const visibleGames = getVisibleGames();
  const gameIds = new Set(visibleGames.map((g) => g.id));

  getVisibleProjects().forEach((p) => {
    if (gameIds.has(p.id)) return;
    const copy = p[state.lang] || p.en;
    const searchable = `${p.en.title} ${p.si.title} ${p.en.tagline} ${p.si.tagline} ${p.techStack.join(' ')} app web`.toLowerCase();
    if (!q || searchable.includes(q)) {
      items.push({
        group: t('command.groupApps'),
        id: `app-${p.id}`,
        icon: p.icon,
        title: copy.title,
        subtitle: copy.tagline,
        badge: t('command.badgeApp'),
        badgeKind: 'app',
        action: () => {
          closeCommandPalette();
          openProjectModal(p.id, 'app');
        },
      });
    }
  });

  visibleGames.forEach((g) => {
    const copy = g[state.lang] || g.en;
    const tagsEn = (g.gameTags && g.gameTags.en) || [];
    const tagsSi = (g.gameTags && g.gameTags.si) || [];
    const searchable = `${g.en.title} ${g.si.title} ${g.en.tagline} ${g.si.tagline} ${g.techStack.join(' ')} ${tagsEn.join(' ')} ${tagsSi.join(' ')} game games play arcade 3d`.toLowerCase();
    if (!q || searchable.includes(q)) {
      items.push({
        group: t('command.groupGames'),
        id: `game-${g.id}`,
        icon: g.icon || 'gamepad-2',
        title: copy.title,
        subtitle: copy.tagline,
        badge: t('command.badgeGame'),
        badgeKind: 'game',
        action: () => {
          closeCommandPalette();
          openProjectModal(g.id, 'game');
        },
      });
    }
  });

  getVisibleCreative().forEach((ch) => {
    const copy = ch[state.lang] || ch.en;
    const primaryLink = ch.platforms.find((pl) => pl.url && pl.url !== '#');
    const searchable = `${ch.en.name} ${ch.si.name} ${ch.en.tagline} ${ch.si.tagline} ${ch.platforms.map((x) => x.name).join(' ')} creative`.toLowerCase();
    if (!q || searchable.includes(q)) {
      items.push({
        group: t('command.groupCreative'),
        id: `creative-${ch.id}`,
        icon: ch.icon,
        title: copy.name,
        subtitle: copy.tagline,
        badge: t('command.badgeCreative'),
        badgeKind: 'creative',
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
      id: 'act-games',
      icon: 'gamepad-2',
      title: t('command.actionJumpGames'),
      subtitle: '#games',
      badge: 'Section',
      keywords: 'games corner arcade 3d play jump',
      action: () => {
        closeCommandPalette();
        document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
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
    const badgeClass = item.badgeKind ? `badge-${escapeHtml(item.badgeKind)}` : '';
    const iconClass = item.badgeKind === 'game' ? 'cmd-item-icon is-game' : 'cmd-item-icon';
    html += `
      <button
        type="button"
        role="option"
        aria-selected="${idx === state.cmdIndex}"
        class="cmd-item ${idx === state.cmdIndex ? 'is-active' : ''}"
        data-cmd-index="${idx}"
      >
        <div class="cmd-item-left">
          <span class="${iconClass}">
            <i data-lucide="${escapeHtml(item.icon)}" class="icon-sm"></i>
          </span>
          <div style="min-width:0;">
            <div class="cmd-item-title">${escapeHtml(item.title)}</div>
            <div class="cmd-item-sub">${escapeHtml(item.subtitle)}</div>
          </div>
        </div>
        <span class="cmd-item-badge ${badgeClass}">${escapeHtml(item.badge)}</span>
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

  if (state.activeModalItem) closeProjectModal();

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
  if (!state.activeModalItem) {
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
  const sections = ['home', 'apps', 'games', 'creative', 'about', 'contact']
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

  // Games Corner clicks (Play Now opens live game; Game Info or Card opens Inspector Modal)
  const gamesGrid = document.getElementById('gamesGrid');
  gamesGrid?.addEventListener('click', (e) => {
    if (e.target.closest('.js-launch-link')) return;
    const trigger = e.target.closest('.js-game-info-btn, .game-card');
    if (!trigger) return;
    const gameId = trigger.dataset.gameId;
    if (gameId) openProjectModal(gameId, 'game');
  });

  gamesGrid?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('a, button')) return;
    const card = e.target.closest('.game-card');
    if (card?.dataset.gameId) {
      e.preventDefault();
      openProjectModal(card.dataset.gameId, 'game');
    }
  });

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
      } else if (state.activeModalItem) {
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
  initMotionGraphics();
  // Ensure deferred Lucide icons render even if script loads after module eval
  window.addEventListener('load', refreshIcons);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
