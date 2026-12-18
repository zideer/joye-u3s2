import { chapters } from '../data/chapters.js';
import { friends, newFriends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.hero.eyebrow}</p>
      <h1 class="hero__title">${site.hero.titleA}<br /><span class="hero__name">${site.hero.titleB}</span></h1>
      <p class="hero__subtitle">${escapeHTML(site.hero.subtitle)}</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 打开我的成长日记</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随机读一个故事</button>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇成长日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>个好朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="于佳宜拖着行李箱站在南江大学东门，二月末的梧桐道还光着枝，宿舍楼下那棵玉兰刚鼓起花苞，晨光从枝丫间斜斜落下来" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} ${site.hero.stickerTop}</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} ${site.hero.stickerBottom}</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“${escapeHTML(site.hero.quote)}”</p>
        <span>—— ${site.hero.quoteBy}</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>${site.intro.heading}</h2>
        <p>${escapeHTML(site.intro.lead)}</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识 402 的室友和校报的学姐 ${icon('arrowRight')}</a>
        </div>
      </div>
      <div class="hero__stats intro__meta" aria-label="这一册的时间和地点">
        ${site.intro.meta.map((item) => `<div><strong>${item.value}</strong><span>${item.label}</span></div>`).join('')}
      </div>
    </section>
  `;
};

const newFriendFeature = () => {
  return `
    <section class="section intro intro--reverse" id="baby">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里的小学生</p>
        <h2>那个把问题攒着等视频的小家伙，叫于清华</h2>
        <p>姐姐在南江读大三，他在小学六年级下：一个往南四站高铁，一个往西两条街。他已经十一岁，问题本写到了第二十五册，问题又换了方向：“姐姐，你为什么把钥匙给别人？”五一小长假家里没来南江，视频里他举着一只鸡腿，说“这个给你留着”；六月期末他考了双百，得意了三天，又自己把成绩单压进问题本底下，说“低调”。他还是老办法：把想问的事写在纸上，等周日晚上八点，一次问完。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的浅色地垫上，六年级的小男孩把问题本第二十五册摊开，纸上画着一座带台阶的图书馆和一把铜钥匙，旁边摆着双百的成绩单和一张写着日期的纸条" width="1024" height="768" loading="lazy" />
          <figcaption>地垫 · 于清华“等视频”的地方</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:#B56C67;--tag-soft:#FAE8E5">弟弟 · 小学六年级</span>
          <h3>问题本的第二十五册</h3>
          <p>他把乘法口诀背到不用想，算“七乘八”也不停半拍了。正月里他数姐姐返校的日子，把日历上的二月二十三日圈了起来。五一家里没来南江，他在视频里把鸡腿举得高高的，说“我舍得不吃，但我舍不得你”。六月期末，他的成绩单上两个一百，给姐姐看的时候把纸捏出了褶，嘴上只说：低调。</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“姐姐，你以后要去哪儿？”</p>
          </blockquote>
          <ul class="trait-list" aria-label="于清华的关键词">
            <li>一天四十个问题</li><li>问题本第二十五册</li><li>期末考了双百，嘴上说低调</li><li>把校报压在语文书里</li><li>全家的计时器</li>
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>把“长大”问成具体的事：姐姐为什么把钥匙给别人、签字的人是不是责任重、姐姐以后要去哪儿；问题本一册不够，写到了第二十五册。</p></div>
            <div><span>还在练习</span><p>把作文写满四百字、把数学最后一道大题算完，以及接受“姐姐的暑假也只有一个”。</p></div>
          </div>
          <a class="text-link" href="#/stories/35">读《二十一岁》 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>新朋友，新圈子</p>
        <h2>一间 402，一个新世界</h2>
        <p>她们住同一间宿舍，上同一门大课，挤同一个食堂窗口；四叶草的老朋友在几百公里外，只在周日晚八点的屏幕里出现。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${[...friends, newFriends[0]]
        .map(
          (friend) => `
        <a class="character-card" href="#/characters" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇小日记</p>
        <h2>整个学期，一眼看见</h2>
        <p>从正月初一的年夜饭，到七月十日二十一岁的生日。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个名字开始</strong>
        <p>如果你不知道从哪里读起，可以按顺序，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>期末、回家和生日，都在学期的尾巴上</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>大三下学期，五段新路</h2>
      <p>正月、惊蛰、谷雨、小满、盛夏——每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const timeline = () => `
  <section class="section timeline-section">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>成长时间线</p>
      <h2>从正月的年夜饭，到七月的生日</h2>
      <p>一个学期不长，但足够把一个人重新装配一遍：从正月初一饭桌上被问“考研还是工作”的那一刻，到七月老槐树下吹蜡烛的那个晚上；从选题会上那句“我们做最后一份纸报吧”，到把钥匙放进另一个人手心时的那两秒钟。</p>
    </div>
    <ol class="timeline">
      ${chapters
        .map(
          (chapter) => `
        <li class="timeline__item" style="--timeline-color:${chapter.color}">
          <span class="timeline__dot">${String(chapter.id).padStart(2, '0')}</span>
          <div class="timeline__content">
            <span class="timeline__date">${chapter.dateRange}</span>
            <h3><a href="#/chapters/${chapter.id}">${chapter.title}</a></h3>
            <p>${chapter.theme}</p>
            <span class="timeline__range">第 ${chapter.range} 篇</span>
          </div>
        </li>
      `
        )
        .join('')}
    </ol>
  </section>
`;

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里和学校，各有一盏灯</h2>
      <p>家里是六年级的第二十五册问题本和周日晚上八点的视频；学校里是 402 的四张桌子和校报编辑部那盏换了守灯人的灯。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的地垫上，六年级的小男孩举着一张画了图书馆和钥匙的纸，旁边放着问题本第二十五册和一部摆在支架上等视频的手机" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>两个学生，两个城市</h3>
          <p>姐姐在南江读大三下，弟弟在小学六年级问题不断。他问姐姐为什么把钥匙给别人，问签字的人是不是责任重，问得最狠的一句是“你以后要去哪儿”。他把姐姐寄回的每一期校报压在语文书里，边角压得平平的，像压着一件自己也说不清的宝贝。</p>
          <a class="text-link" href="#/stories/35">读《二十一岁》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/dorm-402.webp')}" alt="梅园 7 栋 402 宿舍的四张书桌、四盏台头灯，窗台上摆着饭卡、水杯和一袋抢收进来的袜子，窗外是晾衣绳与校园的灯光" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5F7A57;--tag-soft:#EDF2E8">在学校</span>
          <h3>四张床，一盏灯</h3>
          <p>402 的四张桌子拼起来就是一个饭桌：重庆的辣、苏州的甜、兰州的醋，还有她从家里带来的一袋米。熄灯以后开一盏台头灯，一个写字，一个看小说，一个剪照片，一个在群里回“我在”。</p>
          <a class="text-link" href="#/stories/2">读《初二》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>创作手记</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会在选题会上忍住不拍板，让祝小满自己定；会在换届前夜把那把铜钥匙擦了又擦，上了台只讲了五分钟，讲的全是自己错过的事；会在新人说“我想退”的时候，在楼梯间坐半宿。大三下的她正在学一件事：长大不是一直握着，是握到该松手的时候松手；她当过那个最后走不掉的人，现在要学会做那个先走开的人。故事不急着讲道理，只把一天认真记录下来。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>南江大学、梅园 7 栋 402、东门那两公里的梧桐道、老图书馆的绿罩台灯和散在四座城市的四叶草老队员，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有文学作品的人物关系、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从真实的小事出发</h3>
        <p>一把交接到手里很久的编辑部钥匙、一本从学姐传到学妹的采访本、一支笔帽被咬出牙印的红笔。成长很少发生在惊天动地的大事里，更多时候，它藏在你签下自己的名字、并且不准备推给别人的那一步里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>${site.seriesNote}</strong>
        <p>大学有八个学期：这一册是第六册——从正月初一的饭桌回来，在把钥匙交出去的那一刻学会松手；后面还有两个学期在排队。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${newFriendFeature()}
        ${characterCards()}
        ${storyEntrance()}
        ${chapterNav()}
        ${recommendation()}
        ${timeline()}
        ${twoWorlds()}
        ${philosophy()}
      </div>
    </div>
  `
};
