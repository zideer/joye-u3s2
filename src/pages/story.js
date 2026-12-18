import { categories } from '../data/categories.js';
import { getChapterOfStory } from '../data/chapters.js';
import { site } from '../data/site.js';
import { getAdjacentStories, getRelatedStories, getStoryById } from '../data/stories/index.js';
import { storyCard, favoriteButton } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate, readingMinutes, clamp } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { markRead, fontScaleLabel } from '../utils/storage.js';
import { storyJsonLd } from '../utils/seo.js';

const storyIdFromPath = (path) => {
  const match = path.match(/^\/stories\/(\d{1,2})$/);
  return match ? Number(match[1]) : null;
};

const writingTipsSection = (story) => {
  const tips = story.writingTips;
  if (!tips || !Array.isArray(tips.items) || tips.items.length === 0) return '';
  return `
    <section class="writing-tips" aria-labelledby="writing-title">
      <div class="writing-tips__head">
        <span class="writing-tips__icon">${icon('sparkle')}</span>
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>写作小课堂</p>
          <h2 id="writing-title">这一篇用了哪些写作技巧</h2>
        </div>
      </div>
      <ul class="writing-tips__list">
        ${tips.items
          .map(
            (item) => `<li>
          <span class="writing-tips__name">${escapeHTML(item.name)}</span>
          ${item.example ? `<blockquote class="writing-tips__example">${escapeHTML(item.example)}</blockquote>` : ''}
          <p>${escapeHTML(item.note)}</p>
        </li>`
          )
          .join('')}
      </ul>
      ${tips.takeaway ? `<p class="writing-tips__takeaway">${icon('leaf')} ${escapeHTML(tips.takeaway)}</p>` : ''}
    </section>
  `;
};

const pagerCard = (story, direction) => {
  if (!story) {
    if (direction === 'prev') {
      return `<a class="pager-card pager-card--empty" href="#/stories">
        <span class="pager-card__label">${icon('arrowLeft')} 回到故事书架</span>
        <strong>这里是第一篇。往前，就是书的封面。</strong>
      </a>`;
    }
    return `<a class="pager-card pager-card--empty" href="#/stories">
        <span class="pager-card__label">这一册读完了 ${icon('clover')}</span>
        <strong>这是本学期的最后一篇。寒假再见。</strong>
      </a>`;
  }
  const isNext = direction === 'next';
  return `<a class="pager-card ${isNext ? 'pager-card--next' : ''}" href="#/stories/${story.id}">
    <span class="pager-card__label">${isNext ? '下一篇' : '上一篇'} ${isNext ? icon('arrowRight') : icon('arrowLeft')}</span>
    <span class="pager-card__num">第 ${String(story.id).padStart(2, '0')} 篇</span>
    <strong>${escapeHTML(story.title)}</strong>
  </a>`;
};

const questionItem = (question, index) => `
  <details class="qa-item">
    <summary>
      <span class="qa-item__index">Q${index + 1}</span>
      <span class="qa-item__question">${escapeHTML(question.q)}</span>
      <span class="qa-item__toggle">${icon('chevronDown')}</span>
    </summary>
    <div class="qa-item__answer">
      <span class="qa-item__answer-label">${icon('sparkle')} 参考回答与引导</span>
      <p>${escapeHTML(question.a)}</p>
    </div>
  </details>
`;

export const storyPage = {
  title: '故事',
  render: (route) => {
    const story = getStoryById(storyIdFromPath(route.path));
    if (!story) return null;

    const chapter = getChapterOfStory(story.id);
    const { prev, next } = getAdjacentStories(story.id);
    const related = getRelatedStories(story, 3);
    const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
    const minutes = readingMinutes(story);

    return `
      <div class="reading-progress" aria-hidden="true"><span data-reading-progress></span></div>
      <article class="page page--story" data-story-article data-story-id="${story.id}" style="--story-accent:${category.color};--story-soft:${category.soft}">
        <div class="story-topbar">
          <div class="page-shell story-topbar__inner">
            <nav class="breadcrumb" aria-label="面包屑">
              <a href="#/">首页</a>
              ${icon('chevronDown')}
              <a href="#/stories">全部故事</a>
              ${icon('chevronDown')}
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
            </nav>
            <div class="reading-tools">
              <button class="font-cycle font-cycle--inline" type="button" data-font-cycle aria-label="切换正文字号" title="切换正文字号">
                ${icon('font')} <span data-font-label>${fontScaleLabel()}</span>
              </button>
              <button class="story-tool" type="button" data-speech-toggle aria-pressed="false" aria-label="朗读本文" title="朗读本文">
                ${icon('headphones')} <span data-speech-label>朗读</span>
              </button>
              <button class="story-tool" type="button" data-print-story aria-label="打印本文或保存为 PDF" title="打印本文或保存为 PDF">
                ${icon('print')} <span>打印</span>
              </button>
              ${favoriteButton(story, { withLabel: true })}
            </div>
          </div>
        </div>

        <header class="story-hero page-shell">
          <div class="story-hero__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            ${chapter ? `<a class="story-hero__chapter" href="#/chapters/${chapter.id}">第 ${chapter.id} 章 · ${chapter.title}</a>` : ''}
            <time datetime="${story.date}">${formatDate(story.date)}</time>
            <span>${icon('clock')} 约 ${minutes} 分钟</span>
          </div>
          <h1>${escapeHTML(story.title)}</h1>
          <p class="story-hero__summary">${escapeHTML(story.summary)}</p>
          <div class="story-hero__note">
            <span class="story-hero__avatar"></span>
            <p>于佳宜的日记 · ${site.semester} · 第 ${String(story.id).padStart(2, '0')} 篇</p>
          </div>
        </header>

        <div class="story-layout page-shell">
          <div class="story-main">
            <figure class="story-cover">
              <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" fetchpriority="high" />
              <figcaption>${formatDate(story.date)} · ${category.label} · 第 ${String(story.id).padStart(2, '0')} 篇</figcaption>
            </figure>

            <div class="story-body" data-story-body>
              ${story.body.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
            </div>

            <section class="reflection" aria-labelledby="reflection-title">
              <span class="reflection__icon">${icon('quote')}</span>
              <div>
                <h2 id="reflection-title">佳宜的成长小记</h2>
                <p>${escapeHTML(story.reflection)}</p>
              </div>
            </section>

            ${writingTipsSection(story)}

            <section class="qa-section" aria-labelledby="qa-title">
              <div class="qa-section__head">
                <div>
                  <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读</p>
                  <h2 id="qa-title">读完了，聊两句吧</h2>
                </div>
                <p>先听听孩子自己的答案，再一起看后面的参考。没有标准答案，只有你们家的答案。</p>
              </div>
              <div class="qa-list">
                ${story.questions.map((question, index) => questionItem(question, index)).join('')}
              </div>
            </section>

            <div class="story-tags" aria-label="本篇关键词">
              ${story.keywords.map((keyword) => `<a href="#/stories?q=${encodeURIComponent(keyword)}" class="story-tag"># ${escapeHTML(keyword)}</a>`).join('')}
            </div>

            <nav class="story-pager" aria-label="上一篇和下一篇">
              ${pagerCard(prev, 'prev')}
              ${pagerCard(next, 'next')}
            </nav>

            <section class="related-stories" aria-labelledby="related-title">
              <div class="section-heading section-heading--split">
                <div>
                  <p class="eyebrow"><span class="eyebrow__line"></span>同类小故事</p>
                  <h2 id="related-title">也许你还会想看</h2>
                </div>
                <a class="text-link" href="#/stories">回到全部故事 ${icon('arrowRight')}</a>
              </div>
              <div class="story-grid story-grid--three">
                ${related.map((item) => storyCard(item)).join('')}
              </div>
            </section>
          </div>

          <aside class="story-aside" aria-label="本篇小档案">
            <div class="dossier">
              <div class="dossier__head">
                <span class="dossier__icon">${icon('leaf')}</span>
                <div>
                  <strong>本篇小档案</strong>
                  <span>第 ${String(story.id).padStart(2, '0')} / ${site.storyCount} 篇</span>
                </div>
              </div>
              <dl class="dossier__list">
                <div><dt>日期</dt><dd>${formatDate(story.date)}</dd></div>
                <div><dt>章节</dt><dd>${chapter ? `<a href="#/chapters/${chapter.id}">${chapter.title}</a>` : '—'}</dd></div>
                <div><dt>分类</dt><dd>${category.label}</dd></div>
                <div><dt>阅读时间</dt><dd>约 ${minutes} 分钟</dd></div>
              </dl>
              <div class="dossier__keywords">
                ${story.keywords.map((keyword) => `<span>${escapeHTML(keyword)}</span>`).join('')}
              </div>
              <div class="dossier__actions">
                ${favoriteButton(story, { withLabel: true })}
                <button class="font-cycle" type="button" data-font-cycle>
                  ${icon('font')} 正文 <span data-font-label>${fontScaleLabel()}</span>
                </button>
              </div>
              <p class="dossier__hint">${icon('check')} 打开这一页，会自动记进你的阅读足迹。</p>
            </div>

            <div class="aside-chapter">
              <span class="aside-chapter__label">所属章节</span>
              ${chapter ? `<a class="aside-chapter__card" href="#/chapters/${chapter.id}">
                <img src="${asset(chapter.cover)}" alt="" width="1536" height="1024" loading="lazy" />
                <span>第 ${chapter.id} 章 · 第 ${chapter.range} 篇</span>
                <strong>${chapter.title}</strong>
              </a>` : ''}
            </div>
          </aside>
        </div>
      </article>
    `;
  },
  getMeta: (route) => {
    const story = getStoryById(storyIdFromPath(route.path));
    if (!story) return null;
    return {
      title: `第 ${story.id} 篇 · ${story.title}`,
      description: story.summary,
      path: `/stories/${story.id}`,
      image: story.cover.src,
      type: 'article',
      jsonLd: storyJsonLd(story)
    };
  },
  mount: (route, root) => {
    const story = getStoryById(storyIdFromPath(route.path));
    if (!story) return undefined;

    markRead(story.id);
    const article = root.querySelector('[data-story-article]');
    const bar = root.querySelector('[data-reading-progress]');
    const progressWrap = root.querySelector('.reading-progress');
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      if (!article || !bar) return;
      const doc = document.documentElement;
      const max = article.offsetTop + article.offsetHeight - window.innerHeight;
      const ratio = max > 0 ? clamp((window.scrollY - article.offsetTop + 80) / max, 0, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      progressWrap?.classList.toggle('is-visible', window.scrollY > 120);
      if (ratio > 0.98) progressWrap?.classList.add('is-complete');
      else progressWrap?.classList.remove('is-complete');
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    };

    const speechButton = root.querySelector('[data-speech-toggle]');
    const speechLabel = root.querySelector('[data-speech-label]');
    const printButton = root.querySelector('[data-print-story]');
    const speechSupported =
      typeof window !== 'undefined' &&
      typeof window.speechSynthesis !== 'undefined' &&
      typeof window.SpeechSynthesisUtterance === 'function';
    const notify = (message) => window.dispatchEvent(new CustomEvent('joye:toast', { detail: message }));
    let speechActive = false;

    const setSpeechState = (active) => {
      speechActive = active;
      if (!speechButton) return;
      speechButton.classList.toggle('is-active', active);
      speechButton.setAttribute('aria-pressed', active ? 'true' : 'false');
      speechButton.setAttribute('aria-label', active ? '停止朗读' : '朗读本文');
      speechButton.title = active ? '停止朗读' : '朗读本文';
      if (speechLabel) speechLabel.textContent = active ? '停止' : '朗读';
    };

    if (!speechSupported && speechButton) {
      speechButton.disabled = true;
      speechButton.title = '当前浏览器不支持朗读';
      speechButton.setAttribute('aria-label', '当前浏览器不支持朗读');
    }

    const stopSpeech = () => {
      if (!speechSupported) return;
      window.speechSynthesis.cancel();
      setSpeechState(false);
    };

    const startSpeech = () => {
      if (!speechSupported) return;
      const text = [story.title, story.summary, ...story.body, story.reflection].filter(Boolean).join('\n');
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.95;
      utterance.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const chineseVoice = voices.find((voice) => voice.lang?.toLowerCase().startsWith('zh'));
      if (chineseVoice) utterance.voice = chineseVoice;
      utterance.onstart = () => setSpeechState(true);
      utterance.onend = () => setSpeechState(false);
      utterance.onerror = (event) => {
        setSpeechState(false);
        if (event?.error && event.error !== 'interrupted' && event.error !== 'canceled') {
          notify('朗读失败，请检查浏览器的语音设置');
        }
      };
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
        setSpeechState(true);
        notify('开始朗读，点击耳机图标可停止');
      } catch {
        setSpeechState(false);
        notify('朗读启动失败，请检查浏览器设置');
      }
    };

    const onSpeechClick = () => {
      if (!speechSupported) return;
      if (speechActive || window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        stopSpeech();
        notify('已停止朗读');
      } else {
        startSpeech();
      }
    };

    const onPrintClick = () => {
      notify('正在打开打印窗口，可另存为 PDF');
      window.print();
    };

    speechButton?.addEventListener('click', onSpeechClick);
    printButton?.addEventListener('click', onPrintClick);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      speechButton?.removeEventListener('click', onSpeechClick);
      printButton?.removeEventListener('click', onPrintClick);
      if (speechSupported) window.speechSynthesis.cancel();
    };
  }
};

export { storyIdFromPath };
