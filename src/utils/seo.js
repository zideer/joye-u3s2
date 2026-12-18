import { site } from '../data/site.js';

const setMeta = (selector, attribute, value) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const nameMatch = selector.match(/\[(name|property)="(.+)"\]/);
    if (nameMatch) element.setAttribute(nameMatch[1], nameMatch[2]);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

const setLink = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
};

export const updateSEO = ({ title, description, path = '/', image = 'images/hero/hero.webp', type = 'website', jsonLd = null }) => {
  const fullTitle = title ? `${title} · ${site.title}` : `${site.title} · ${site.english}`;
  const fullDescription = description || site.description;
  const canonical = `${site.baseUrl}/#${path}`;
  const imageUrl = image.startsWith('http') ? image : `${site.baseUrl}/${image.replace(/^\/+/, '')}`;

  document.title = fullTitle;
  setMeta('meta[name="description"]', 'content', fullDescription);
  setMeta('meta[property="og:title"]', 'content', fullTitle);
  setMeta('meta[property="og:description"]', 'content', fullDescription);
  setMeta('meta[property="og:url"]', 'content', canonical);
  setMeta('meta[property="og:image"]', 'content', imageUrl);
  setMeta('meta[property="og:type"]', 'content', type);
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'content', fullTitle);
  setMeta('meta[name="twitter:description"]', 'content', fullDescription);
  setMeta('meta[name="twitter:image"]', 'content', imageUrl);
  setLink('canonical', canonical);

  let script = document.getElementById('page-jsonld');
  if (jsonLd) {
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'page-jsonld';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  } else if (script) {
    script.remove();
  }
};

export const storyJsonLd = (story) => ({
  '@context': 'https://schema.org',
  '@type': 'ShortStory',
  name: story.title,
  description: story.summary,
  inLanguage: 'zh-CN',
  author: { '@type': 'Organization', name: "Joye's Golden Times 创作组" },
  isPartOf: {
    '@type': 'Book',
    name: `${site.title} · ${site.semester}`,
    numberOfPages: site.storyCount
  },
  image: `${site.baseUrl}/${story.cover.src.replace(/^\/+/, '')}`
});
