import { icon } from '../utils/icons.js';

export const notFoundPage = {
  title: '这一页找不到了',
  description: '你翻到的页面不存在，可能是日记本里夹错了一页。回到首页或故事书架继续阅读。',
  render: () => `
    <div class="page page--not-found">
      <div class="not-found">
        <div class="not-found__visual" aria-hidden="true">
          <span class="not-found__number">4</span>
          <span class="not-found__clover">${icon('clover')}</span>
          <span class="not-found__number">4</span>
        </div>
        <p class="eyebrow"><span class="eyebrow__line"></span>日记本里夹错了一页</p>
        <h1>这一页，找不到了</h1>
        <p class="not-found__text">可能是地址写错了，也可能是这一页还没写。没关系，日记本还在，回到有故事的地方吧。</p>
        <div class="not-found__actions">
          <a class="button button--primary" href="#/">${icon('home')} 回到首页</a>
          <a class="button button--ghost" href="#/stories">${icon('book')} 打开故事书架</a>
          <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随机读一篇</button>
        </div>
        <p class="not-found__hint">或者，从第 1 篇开始：<a href="#/stories/1">《春节》</a></p>
      </div>
    </div>
  `
};
