import { categoryList } from '../data/categories.js';
import { chapters } from '../data/chapters.js';
import { site } from '../data/site.js';
import { stories, searchStories } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { favoriteCount, isFavorite, isRead, readCount } from '../utils/storage.js';
import { escapeHTML, debounce } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { replaceQuery } from '../router.js';

const PAGE_SIZE_HINT = '按日记顺序排列';

const normalizeState = (query = {}) => ({
  q: (query.q || '').trim(),
  category: categoryList.some((item) => item.key === query.category) ? query.category : 'all',
  chapter: chapters.some((item) => String(item.id) === String(query.chapter)) ? String(query.chapter) : 'all',
  status: ['all', 'unread', 'read', 'favorites'].includes(query.status)
    ? query.status
    : query.view === 'favorites'
      ? 'favorites'
      : 'all'
});

const applyFilters = (state) => {
  let list = state.q ? searchStories(state.q) : [...stories];

  if (state.category !== 'all') {
    list = list.filter((story) => story.category === state.category);
  }

  if (state.chapter !== 'all') {
    list = list.filter((story) => String(story.chapter) === state.chapter);
  }

  if (state.status === 'read') list = list.filter((story) => isRead(story.id));
  if (state.status === 'unread') list = list.filter((story) => !isRead(story.id));
  if (state.status === 'favorites') list = list.filter((story) => isFavorite(story.id));

  return list.sort((a, b) => a.id - b.id);
};

const resultLabel = (state, count) => {
  if (!state.q && state.category === 'all' && state.chapter === 'all' && state.status === 'all') {
    return `全部 ${count} 篇 · ${PAGE_SIZE_HINT}`;
  }
  const parts = [];
  if (state.q) parts.push(`搜索“${escapeHTML(state.q)}”`);
  if (state.category !== 'all') {
    const category = categoryList.find((item) => item.key === state.category);
    if (category) parts.push(category.label);
  }
  if (state.chapter !== 'all') parts.push(`第 ${state.chapter} 章`);
  if (state.status === 'read') parts.push('已读');
  if (state.status === 'unread') parts.push('未读');
  if (state.status === 'favorites') parts.push('我的收藏');
  return `${parts.join(' · ')} · 找到 ${count} 篇`;
};

const renderResults = (state) => {
  const list = applyFilters(state);
  const activeFilters = state.q || state.category !== 'all' || state.chapter !== 'all' || state.status !== 'all';

  return {
    list,
    countHTML: `<span><strong>${resultLabel(state, list.length)}</strong></span>`,
    gridHTML: list.length
      ? `<div class="story-grid">${list.map((story) => storyCard(story)).join('')}</div>`
      : `<div class="empty-state">
          <span class="empty-state__icon">${icon('clover')}</span>
          <h2>这一页暂时没有故事</h2>
          <p>${activeFilters ? '换一个关键词，或者把筛选条件放宽一点试试。' : '故事们正在排队，请稍后再来。'}</p>
          ${activeFilters ? '<button class="button button--ghost" type="button" data-clear-filters>清除筛选</button>' : ''}
        </div>`
  };
};

export const storiesPage = {
  title: '全部故事',
  description: `${site.semester}的全部 ${site.storyCount} 篇成长日记，可按关键词、分类、章节、阅读状态筛选，也可以查看你的收藏。`,
  render: (route) => {
    const state = normalizeState(route.query);
    const { countHTML, gridHTML } = renderResults(state);
    return `
      <div class="page page--stories">
        <section class="page-hero page-hero--stories">
          <div class="page-shell">
            <div class="page-hero__text">
              <p class="eyebrow"><span class="eyebrow__line"></span>${site.semesterCode} · ${site.storyCount} 篇</p>
              <h1>故事书架</h1>
              <p>从三楼的第一天，到腊八那锅很稠的粥。可以顺着读，也可以只找今天想看的那个名字。</p>
            </div>
            <div class="page-hero__stats">
              <div><strong>${stories.length}</strong><span>全部故事</span></div>
              <div><strong data-browser-read-count>${readCount()}</strong><span>我已读过</span></div>
              <div><strong data-browser-favorite-count>${favoriteCount()}</strong><span>我的收藏</span></div>
            </div>
          </div>
        </section>

        <div class="page-shell page-shell--narrow">
          <section class="story-browser" aria-label="筛选故事">
            <div class="browser-toolbar">
              <label class="search-field" for="story-search">
                ${icon('search')}
                <input id="story-search" type="search" placeholder="搜索标题、摘要、关键词或正文……" value="${escapeHTML(state.q)}" autocomplete="off" data-story-search />
                <span class="search-field__hint">按 Ctrl / ⌘ + K 快速聚焦</span>
              </label>
              <label class="select-field">
                <span>章节</span>
                <select data-filter-chapter>
                  <option value="all" ${state.chapter === 'all' ? 'selected' : ''}>全部章节</option>
                  ${chapters.map((chapter) => `<option value="${chapter.id}" ${state.chapter === String(chapter.id) ? 'selected' : ''}>第 ${chapter.id} 章 · ${chapter.title}</option>`).join('')}
                </select>
              </label>
              <label class="select-field">
                <span>阅读状态</span>
                <select data-filter-status>
                  <option value="all" ${state.status === 'all' ? 'selected' : ''}>全部状态</option>
                  <option value="unread" ${state.status === 'unread' ? 'selected' : ''}>还没读过</option>
                  <option value="read" ${state.status === 'read' ? 'selected' : ''}>已经读过</option>
                  <option value="favorites" ${state.status === 'favorites' ? 'selected' : ''}>我的收藏</option>
                </select>
              </label>
            </div>

            <div class="filter-row">
              <div class="filter-chips" role="group" aria-label="按故事分类筛选">
                <button class="filter-chip ${state.category === 'all' ? 'is-active' : ''}" type="button" data-filter-category="all">全部</button>
                ${categoryList
                  .map(
                    (category) =>
                      `<button class="filter-chip ${state.category === category.key ? 'is-active' : ''}" type="button" data-filter-category="${category.key}" style="--chip-color:${category.color};--chip-soft:${category.soft}">${category.label}</button>`
                  )
                  .join('')}
              </div>
              <button class="text-button" type="button" data-clear-filters ${state.q || state.category !== 'all' || state.chapter !== 'all' || state.status !== 'all' ? '' : 'hidden'}>清除筛选</button>
            </div>

            <div class="browser-meta" data-result-count aria-live="polite">${countHTML}</div>
            <div data-story-results>${gridHTML}</div>
          </section>

          <aside class="browser-note">
            <span class="browser-note__icon">${icon('sparkle')}</span>
            <div>
              <strong>一个很轻的小提示</strong>
              <p>读过的故事会被记住，收藏也会留在这台设备上。不需要注册，也不会收集任何个人信息。</p>
            </div>
          </aside>
        </div>
      </div>
    `;
  },
  mount: (route, root) => {
    const state = normalizeState(route.query);
    const searchInput = root.querySelector('[data-story-search]');
    const chapterSelect = root.querySelector('[data-filter-chapter]');
    const statusSelect = root.querySelector('[data-filter-status]');
    const results = root.querySelector('[data-story-results]');
    const resultCount = root.querySelector('[data-result-count]');
    const clearButtons = root.querySelectorAll('[data-clear-filters]');
    const chips = root.querySelectorAll('[data-filter-category]');

    const syncURL = () => {
      replaceQuery({
        q: state.q,
        category: state.category,
        chapter: state.chapter,
        status: state.status
      });
    };

    const render = () => {
      const { countHTML, gridHTML } = renderResults(state);
      results.innerHTML = gridHTML;
      resultCount.innerHTML = countHTML;
      chips.forEach((chip) => {
        const active = chip.dataset.filterCategory === state.category;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const hasFilters = state.q || state.category !== 'all' || state.chapter !== 'all' || state.status !== 'all';
      clearButtons.forEach((button) => {
        button.hidden = !hasFilters;
      });
      syncURL();
    };

    const update = (patch, { immediate = false } = {}) => {
      Object.assign(state, patch);
      if (immediate) render();
      else render();
    };

    const onSearch = debounce((event) => {
      state.q = event.target.value.trim();
      update({ q: state.q });
    }, 180);

    const onSearchKeydown = (event) => {
      if (event.key === 'Escape') {
        event.target.value = '';
        update({ q: '' });
      }
    };

    const onChipClick = (event) => {
      const button = event.target.closest('[data-filter-category]');
      if (!button) return;
      update({ category: button.dataset.filterCategory });
    };

    const onChapterChange = (event) => update({ chapter: event.target.value });
    const onStatusChange = (event) => update({ status: event.target.value });

    const onClear = () => {
      state.q = '';
      state.category = 'all';
      state.chapter = 'all';
      state.status = 'all';
      if (searchInput) searchInput.value = '';
      if (chapterSelect) chapterSelect.value = 'all';
      if (statusSelect) statusSelect.value = 'all';
      render();
      if (searchInput) searchInput.focus();
    };

    const onResultsClick = (event) => {
      if (event.target.closest('[data-clear-filters]')) onClear();
    };

    const onKeydown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput?.focus();
      }
    };

    const onStorage = (event) => {
      const type = event.detail?.type;
      if (type === 'favorites' || type === 'read') {
        const readStat = root.querySelector('[data-browser-read-count]');
        const favoriteStat = root.querySelector('[data-browser-favorite-count]');
        if (readStat) readStat.textContent = String(readCount());
        if (favoriteStat) favoriteStat.textContent = String(favoriteCount());
        if (state.status !== 'all') render();
      }
    };

    searchInput?.addEventListener('input', onSearch);
    searchInput?.addEventListener('keydown', onSearchKeydown);
    root.querySelector('.filter-chips')?.addEventListener('click', onChipClick);
    chapterSelect?.addEventListener('change', onChapterChange);
    statusSelect?.addEventListener('change', onStatusChange);
    clearButtons.forEach((button) => button.addEventListener('click', onClear));
    results.addEventListener('click', onResultsClick);
    window.addEventListener('keydown', onKeydown);
    window.addEventListener('joye:storage', onStorage);

    render();

    return () => {
      searchInput?.removeEventListener('input', onSearch);
      searchInput?.removeEventListener('keydown', onSearchKeydown);
      root.querySelector('.filter-chips')?.removeEventListener('click', onChipClick);
      chapterSelect?.removeEventListener('change', onChapterChange);
      statusSelect?.removeEventListener('change', onStatusChange);
      results.removeEventListener('click', onResultsClick);
      window.removeEventListener('keydown', onKeydown);
      window.removeEventListener('joye:storage', onStorage);
    };
  }
};
