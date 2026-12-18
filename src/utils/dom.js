const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

export const escapeHTML = (value = '') =>
  String(value).replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

export const formatDate = (iso) => {
  const [year, month, day] = String(iso).split('-').map(Number);
  if (!year || !month || !day) return iso;
  const date = new Date(year, month - 1, day);
  return `${month}月${day}日 · ${WEEKDAYS[date.getDay()]}`;
};

export const shortDate = (iso) => {
  const [, month, day] = String(iso).split('-').map(Number);
  return `${month}月${day}日`;
};

export const readingMinutes = (story) => {
  const text = (story?.body ?? []).join('');
  return Math.max(2, Math.ceil(text.length / 320));
};

export const debounce = (fn, delay = 160) => {
  let timer = 0;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
};

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const queryParam = (query, key, fallback = '') =>
  Object.prototype.hasOwnProperty.call(query, key) ? query[key] : fallback;
