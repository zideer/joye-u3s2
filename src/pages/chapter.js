import { chapters, getChapter } from '../data/chapters.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { isRead } from '../utils/storage.js';

const chapterIdFromPath = (path) => {
  const match = path.match(/^\/chapters\/(\d+)$/);
  return match ? Number(match[1]) : null;
};

const chapterNavCard = (chapter, direction) => {
  if (!chapter) {
    return `<a class="chapter-pager__link chapter-pager__link--empty" href="#/stories">
      <span>${direction === 'prev' ? '回到' : '翻到'}</span>
      <strong>全部故事书架</strong>
    </a>`;
  }
  return `<a class="chapter-pager__link ${direction === 'next' ? 'chapter-pager__link--next' : ''}" href="#/chapters/${chapter.id}">
    <span>${direction === 'next' ? '下一章' : '上一章'} ${direction === 'next' ? icon('arrowRight') : icon('arrowLeft')}</span>
    <strong>第 ${chapter.id} 章 · ${chapter.title}</strong>
  </a>`;
};

export const chapterPage = {
  title: '章节',
  render: (route) => {
    const chapter = getChapter(chapterIdFromPath(route.path));
    if (!chapter) return null;

    const list = getStoriesByChapter(chapter.id);
    const readInChapter = list.filter((story) => isRead(story.id)).length;
    const percent = list.length ? Math.round((readInChapter / list.length) * 100) : 0;
    const nextUnread = list.find((story) => !isRead(story.id)) ?? list[0];
    const index = chapters.findIndex((item) => item.id === chapter.id);
    const prev = index > 0 ? chapters[index - 1] : null;
    const next = index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null;

    return `
      <div class="page page--chapter" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
        <section class="chapter-hero">
          <div class="page-shell chapter-hero__inner">
            <div class="chapter-hero__text">
              <nav class="breadcrumb" aria-label="面包屑">
                <a href="#/">首页</a>${icon('chevronDown')}<a href="#/stories">全部故事</a>${icon('chevronDown')}<span>第 ${chapter.id} 章</span>
              </nav>
              <p class="eyebrow"><span class="eyebrow__line"></span>第 ${chapter.id} 章 · 第 ${chapter.range} 篇</p>
              <h1>${chapter.title}</h1>
              <p class="chapter-hero__date">${chapter.dateRange} · ${chapter.theme}</p>
              <p class="chapter-hero__intro">${escapeHTML(chapter.intro)}</p>
              <div class="chapter-hero__actions">
                <a class="button button--primary" href="#/stories/${nextUnread?.id ?? list[0]?.id}">
                  ${icon('book')} ${readInChapter ? `继续读第 ${String(nextUnread?.id).padStart(2, '0')} 篇` : '从这一章读起'}
                </a>
                <a class="button button--ghost" href="#/stories?chapter=${chapter.id}">在本章中筛选 ${icon('arrowRight')}</a>
              </div>
              <div class="chapter-progress">
                <div class="chapter-progress__head">
                  <span>本章阅读进度</span>
                  <span><strong data-chapter-read>${readInChapter}</strong> / ${list.length} 篇 · ${percent}%</span>
                </div>
                <div class="progress-track"><span class="progress-bar" data-chapter-bar style="width:${percent}%"></span></div>
              </div>
            </div>
            <figure class="chapter-hero__cover">
              <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" fetchpriority="high" />
              <figcaption>${icon('clover')} 第 ${chapter.id} 章 · ${chapter.dateRange}</figcaption>
            </figure>
          </div>
        </section>

        <div class="page-shell page-shell--narrow">
          <nav class="chapter-switcher" aria-label="切换章节">
            <a class="chapter-switcher__all" href="#/stories">全部</a>
            ${chapters
              .map(
                (item) => `<a class="chapter-switcher__item ${item.id === chapter.id ? 'is-active' : ''}" href="#/chapters/${item.id}" ${item.id === chapter.id ? 'aria-current="page"' : ''}>
                  <span>0${item.id}</span>${item.title}
                </a>`
              )
              .join('')}
          </nav>

          <section class="chapter-stories" aria-labelledby="chapter-stories-title">
            <div class="section-heading section-heading--split">
              <div>
                <p class="eyebrow"><span class="eyebrow__line"></span>这一章</p>
                <h2 id="chapter-stories-title">${list.length} 篇小日记</h2>
              </div>
              <p class="chapter-stories__hint">${chapter.theme}</p>
            </div>
            <div class="story-grid">
              ${list.map((story) => storyCard(story)).join('')}
            </div>
          </section>

          <nav class="chapter-pager" aria-label="上一章和下一章">
            ${chapterNavCard(prev, 'prev')}
            ${chapterNavCard(next, 'next')}
          </nav>
        </div>
      </div>
    `;
  },
  getMeta: (route) => {
    const chapter = getChapter(chapterIdFromPath(route.path));
    if (!chapter) return null;
    return {
      title: `第 ${chapter.id} 章 · ${chapter.title}`,
      description: chapter.intro,
      path: `/chapters/${chapter.id}`,
      image: chapter.cover
    };
  },
  mount: (route, root) => {
    const chapter = getChapter(chapterIdFromPath(route.path));
    if (!chapter) return undefined;
    const list = getStoriesByChapter(chapter.id);

    const onStorage = () => {
      const readInChapter = list.filter((story) => isRead(story.id)).length;
      const percent = list.length ? Math.round((readInChapter / list.length) * 100) : 0;
      const readEl = root.querySelector('[data-chapter-read]');
      const barEl = root.querySelector('[data-chapter-bar]');
      if (readEl) readEl.textContent = String(readInChapter);
      if (barEl) barEl.style.width = `${percent}%`;
    };

    window.addEventListener('joye:storage', onStorage);
    return () => window.removeEventListener('joye:storage', onStorage);
  }
};

export { chapterIdFromPath };
