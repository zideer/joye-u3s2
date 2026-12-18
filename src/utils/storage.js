const KEYS = {
  favorites: 'joye:favorites',
  read: 'joye:read',
  fontScale: 'joye:fontScale'
};

const FONT_SCALES = [0.92, 1, 1.15, 1.3, 1.45];

const readSet = (key) => {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    if (!Array.isArray(value)) return new Set();
    return new Set(value.map((item) => Number(item)).filter((item) => Number.isFinite(item)));
  } catch {
    return new Set();
  }
};

const writeSet = (key, set) => {
  try {
    window.localStorage.setItem(key, JSON.stringify([...set].sort((a, b) => a - b)));
  } catch {
    // 隐私模式下写入可能失败，静默降级为仅本次会话可用的内存状态。
  }
};

const dispatch = (type) => {
  window.dispatchEvent(new CustomEvent('joye:storage', { detail: { type } }));
};

export const getFavorites = () => readSet(KEYS.favorites);
export const isFavorite = (id) => getFavorites().has(Number(id));
export const favoriteCount = () => getFavorites().size;

export const toggleFavorite = (id) => {
  const favorites = getFavorites();
  const storyId = Number(id);
  if (favorites.has(storyId)) favorites.delete(storyId);
  else favorites.add(storyId);
  writeSet(KEYS.favorites, favorites);
  dispatch('favorites');
  return favorites.has(storyId);
};

export const getReadStories = () => readSet(KEYS.read);
export const isRead = (id) => getReadStories().has(Number(id));
export const readCount = () => getReadStories().size;

export const markRead = (id) => {
  const read = getReadStories();
  const storyId = Number(id);
  if (read.has(storyId)) return false;
  read.add(storyId);
  writeSet(KEYS.read, read);
  dispatch('read');
  return true;
};

export const getFontScale = () => {
  const value = Number(window.localStorage.getItem(KEYS.fontScale));
  return FONT_SCALES.includes(value) ? value : 1;
};

export const setFontScale = (value) => {
  const scale = FONT_SCALES.includes(Number(value)) ? Number(value) : 1;
  try {
    window.localStorage.setItem(KEYS.fontScale, String(scale));
  } catch {
    // 忽略存储失败，仍应用当前字号。
  }
  applyFontScale(scale);
  dispatch('font');
  return scale;
};

export const cycleFontScale = () => {
  const current = getFontScale();
  const index = FONT_SCALES.indexOf(current);
  return setFontScale(FONT_SCALES[(index + 1) % FONT_SCALES.length]);
};

export const fontScaleLabel = (value = getFontScale()) => `${Math.round(value * 100)}%`;

export const applyFontScale = (value = getFontScale()) => {
  document.documentElement.style.setProperty('--reading-scale', String(value));
};
