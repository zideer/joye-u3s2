import { header, footer } from './components/layout.js';
import { favoriteButton } from './components/story-card.js';
import { storyMap, getRandomStory } from './data/stories/index.js';
import { homePage } from './pages/home.js';
import { storiesPage } from './pages/stories.js';
import { storyPage } from './pages/story.js';
import { chapterPage } from './pages/chapter.js';
import { charactersPage } from './pages/characters.js';
import { aboutPage } from './pages/about.js';
import { notFoundPage } from './pages/not-found.js';
import { initRouter, navigate } from './router.js';
import { asset } from './utils/asset.js';
import { clamp } from './utils/dom.js';
import { icon } from './utils/icons.js';
import { updateSEO } from './utils/seo.js';
import {
  applyFontScale,
  cycleFontScale,
  favoriteCount,
  fontScaleLabel,
  readCount,
  toggleFavorite
} from './utils/storage.js';

const resolvePage = (path) => {
  if (path === '/') return { page: homePage, name: 'home' };
  if (path === '/stories') return { page: storiesPage, name: 'stories' };
  if (/^\/stories\/\d{1,2}$/.test(path)) return { page: storyPage, name: 'story' };
  if (/^\/chapters\/\d+$/.test(path)) return { page: chapterPage, name: 'chapter' };
  if (path === '/characters') return { page: charactersPage, name: 'characters' };
  if (path === '/about') return { page: aboutPage, name: 'about' };
  return { page: notFoundPage, name: 'not-found' };
};

const currentStoryId = (path) => {
  const match = path.match(/^\/stories\/(\d{1,2})$/);
  return match ? Number(match[1]) : null;
};

export const initApp = () => {
  const root = document.getElementById('app');
  if (!root) return;

  applyFontScale();

  let cleanupPage = null;
  let toastTimer = 0;
  let menuOpen = false;
  let firstRender = true;
  let currentPath = '';
  let scrollFrame = 0;

  const toast = document.getElementById('toast');

  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  };

  const updateBackToTop = () => {
    const button = root.querySelector('[data-back-to-top]');
    if (!button) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    button.style.setProperty('--progress', String(ratio * 100));
    button.classList.toggle('is-visible', window.scrollY > 240);
    button.setAttribute('aria-label', `返回顶部，当前阅读进度 ${Math.round(ratio * 100)}%`);
  };

  const onGlobalScroll = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = 0;
      updateBackToTop();
    });
  };

  const closeMenu = () => {
    if (!menuOpen) return;
    menuOpen = false;
    document.body.classList.remove('nav-open');
    const headerEl = root.querySelector('[data-header]');
    const toggle = root.querySelector('[data-menu-toggle]');
    headerEl?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', '打开导航菜单');
  };

  const toggleMenu = () => {
    const headerEl = root.querySelector('[data-header]');
    const toggle = root.querySelector('[data-menu-toggle]');
    if (!headerEl || !toggle) return;
    menuOpen = !menuOpen;
    headerEl.classList.toggle('is-open', menuOpen);
    document.body.classList.toggle('nav-open', menuOpen);
    toggle.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', menuOpen ? '关闭导航菜单' : '打开导航菜单');
  };

  const updateFavoriteButtons = () => {
    document.querySelectorAll('[data-favorite]').forEach((button) => {
      const story = storyMap.get(Number(button.dataset.favorite));
      if (!story) return;
      const withLabel = Boolean(button.querySelector('[data-favorite-label]'));
      const small = button.classList.contains('favorite-button--small');
      button.outerHTML = favoriteButton(story, { withLabel, small }).trim();
    });
  };

  const refreshCounters = () => {
    document.querySelectorAll('[data-favorite-count]').forEach((node) => {
      node.textContent = String(favoriteCount());
    });
    document.querySelectorAll('[data-browser-favorite-count]').forEach((node) => {
      node.textContent = String(favoriteCount());
    });
    document.querySelectorAll('[data-read-count]').forEach((node) => {
      node.textContent = String(readCount());
    });
    document.querySelectorAll('[data-browser-read-count]').forEach((node) => {
      node.textContent = String(readCount());
    });
    document.querySelectorAll('[data-read-bar]').forEach((node) => {
      node.style.width = `${(readCount() / 35) * 100}%`;
    });
    document.querySelectorAll('[data-font-label]').forEach((node) => {
      node.textContent = fontScaleLabel();
    });
  };

  const onRootClick = (event) => {
    const favorite = event.target.closest('[data-favorite]');
    if (favorite) {
      event.preventDefault();
      const story = storyMap.get(Number(favorite.dataset.favorite));
      if (!story) return;
      const active = toggleFavorite(story.id);
      showToast(active ? `已收藏《${story.title}》` : `已取消收藏《${story.title}》`);
      return;
    }

    const random = event.target.closest('[data-random-story]');
    if (random) {
      event.preventDefault();
      const story = getRandomStory(currentStoryId(currentPath));
      if (story) {
        closeMenu();
        navigate(`/stories/${story.id}`);
      }
      return;
    }

    const font = event.target.closest('[data-font-cycle]');
    if (font) {
      event.preventDefault();
      const scale = cycleFontScale();
      refreshCounters();
      showToast(`正文字号：${fontScaleLabel(scale)}`);
      return;
    }

    const backToTop = event.target.closest('[data-back-to-top]');
    if (backToTop) {
      event.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, left: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }

    const menuToggle = event.target.closest('[data-menu-toggle]');
    if (menuToggle) {
      event.preventDefault();
      toggleMenu();
      return;
    }

    const navLink = event.target.closest('#site-nav a');
    if (navLink) {
      closeMenu();
      return;
    }

    if (menuOpen) {
      const headerEl = event.target.closest('[data-header]');
      if (!headerEl) closeMenu();
    }
  };

  const onKeydown = (event) => {
    if (event.key === 'Escape') closeMenu();
  };

  const onStorageEvent = (event) => {
    const type = event.detail?.type;
    if (type === 'favorites') {
      refreshCounters();
      updateFavoriteButtons();
    } else if (type === 'read') {
      refreshCounters();
    } else if (type === 'font') {
      applyFontScale();
      refreshCounters();
    }
  };

  const onImageError = (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) return;
    if (image.dataset.fallbackApplied === 'true') return;
    image.dataset.fallbackApplied = 'true';
    image.src = asset('images/placeholder.svg');
    image.classList.add('is-placeholder');
    if (!image.alt.includes('插画')) {
      image.alt = `${image.alt}（插画暂时用占位图代替）`;
    }
  };

  const renderRoute = (route, { scrollTop = false } = {}) => {
    const resolved = resolvePage(route.path);
    let page = resolved.page;
    let content = page.render ? page.render(route) : null;

    let isNotFound = resolved.name === 'not-found';
    if (content === null || content === undefined) {
      page = notFoundPage;
      content = page.render(route);
      isNotFound = true;
    }

    if (typeof cleanupPage === 'function') cleanupPage();
    closeMenu();
    currentPath = route.path;
    document.body.dataset.page = isNotFound ? 'not-found' : resolved.name;

    root.innerHTML = `
      ${header(route.path)}
      <main id="main" class="site-main" tabindex="-1">${content}</main>
      ${footer()}
      <button class="back-to-top" type="button" data-back-to-top aria-label="返回顶部" title="返回顶部">
        ${icon('arrowUp')}
      </button>
    `;

    const meta = (!isNotFound && page.getMeta ? page.getMeta(route) : null) ?? {
      title: isNotFound ? notFoundPage.title : page.title,
      description: isNotFound ? notFoundPage.description : page.description,
      path: route.path
    };
    updateSEO({ ...meta, path: meta.path ?? route.path });

    cleanupPage = (!isNotFound && typeof page.mount === 'function' ? page.mount(route, root) : null) ?? null;

    if (scrollTop) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    updateBackToTop();

    if (!firstRender) {
      const main = root.querySelector('#main');
      main?.focus({ preventScroll: true });
    }
    firstRender = false;
  };

  root.addEventListener('click', onRootClick);
  window.addEventListener('scroll', onGlobalScroll, { passive: true });
  window.addEventListener('resize', onGlobalScroll);
  document.addEventListener('keydown', onKeydown);
  window.addEventListener('joye:storage', onStorageEvent);
  window.addEventListener('joye:toast', (event) => {
    if (typeof event.detail === 'string') showToast(event.detail);
  });
  document.addEventListener('error', onImageError, true);
  window.addEventListener('pagehide', () => {
    if (typeof cleanupPage === 'function') cleanupPage();
  });

  initRouter(renderRoute);
};
