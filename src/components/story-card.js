import { categories } from '../data/categories.js';
import { getChapterOfStory } from '../data/chapters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate, readingMinutes, shortDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { isFavorite, isRead } from '../utils/storage.js';

export const favoriteButton = (story, { withLabel = false, small = false } = {}) => {
  const active = isFavorite(story.id);
  return `<button class="favorite-button ${active ? 'is-active' : ''} ${small ? 'favorite-button--small' : ''}" type="button" data-favorite="${story.id}" aria-pressed="${active}" aria-label="${active ? '取消收藏' : '收藏'}《${escapeHTML(story.title)}》" title="${active ? '取消收藏' : '收藏这篇'}">
    ${active ? icon('heartFilled') : icon('heart')}
    ${withLabel ? `<span data-favorite-label>${active ? '已收藏' : '收藏'}</span>` : ''}
  </button>`;
};

export const storyCard = (story) => {
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  const chapter = getChapterOfStory(story.id);
  const read = isRead(story.id);
  return `
    <article class="story-card ${read ? 'is-read' : ''}" style="--card-accent:${category.color};--card-soft:${category.soft}">
      <a class="story-card__cover" href="#/stories/${story.id}" aria-label="阅读第 ${story.id} 篇《${escapeHTML(story.title)}》">
        <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" decoding="async" />
        <span class="story-card__number">第 ${String(story.id).padStart(2, '0')} 篇</span>
        ${read ? `<span class="story-card__read">${icon('check')} 已读</span>` : ''}
      </a>
      <div class="story-card__body">
        <div class="story-card__meta">
          <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
          <span>${chapter ? `第 ${chapter.id} 章` : ''}</span>
          <time datetime="${story.date}">${shortDate(story.date)}</time>
        </div>
        <h3 class="story-card__title"><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
        <p class="story-card__summary">${escapeHTML(story.summary)}</p>
        <div class="story-card__footer">
          <span class="story-card__time">${icon('clock')} 约 ${readingMinutes(story)} 分钟</span>
          ${favoriteButton(story, { small: true })}
        </div>
      </div>
    </article>
  `;
};

export const miniStoryCard = (story) => {
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D' };
  return `
    <a class="mini-story" href="#/stories/${story.id}" style="--mini-accent:${category.color}" aria-label="第 ${story.id} 篇《${escapeHTML(story.title)}》，${formatDate(story.date)}">
      <span class="mini-story__num">${String(story.id).padStart(2, '0')}</span>
      <span class="mini-story__title">${escapeHTML(story.title)}</span>
      ${isRead(story.id) ? `<span class="mini-story__dot" title="已读"></span>` : ''}
    </a>
  `;
};
