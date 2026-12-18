const modules = import.meta.glob('./[0-9][0-9].js', { eager: true });

export const stories = Object.values(modules)
  .map((module) => module.default)
  .sort((a, b) => a.id - b.id);

export const storyMap = new Map(stories.map((story) => [story.id, story]));

export const getStoryById = (id) => storyMap.get(Number(id)) ?? null;

export const getStoriesByChapter = (chapterId) =>
  stories.filter((story) => story.chapter === Number(chapterId));

export const getStoriesByCategory = (category) =>
  stories.filter((story) => story.category === category);

export const getAdjacentStories = (id) => {
  const index = stories.findIndex((story) => story.id === Number(id));
  return {
    prev: index > 0 ? stories[index - 1] : null,
    next: index >= 0 && index < stories.length - 1 ? stories[index + 1] : null
  };
};

const normalize = (value) => String(value ?? '').toLowerCase().replace(/\s+/g, '');

export const searchStories = (query) => {
  const keyword = normalize(query);
  if (!keyword) return [];
  return stories
    .map((story) => {
      const fields = [
        story.title,
        story.summary,
        ...(story.keywords ?? []),
        story.reflection,
        ...(story.body ?? [])
      ];
      const haystack = normalize(fields.join(''));
      const title = normalize(story.title);
      let score = 0;
      if (title.includes(keyword)) score += 10;
      if (normalize(story.summary).includes(keyword)) score += 4;
      if ((story.keywords ?? []).some((tag) => normalize(tag).includes(keyword))) score += 3;
      if (haystack.includes(keyword)) score += 1;
      return { story, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.story.id - b.story.id)
    .map((entry) => entry.story);
};

export const getRelatedStories = (story, limit = 3) => {
  if (!story) return [];
  const tags = new Set(story.keywords ?? []);
  return stories
    .filter((candidate) => candidate.id !== story.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === story.category) score += 2;
      if (candidate.chapter === story.chapter) score += 2;
      score += (candidate.keywords ?? []).filter((tag) => tags.has(tag)).length * 3;
      if (Math.abs(candidate.id - story.id) === 1) score += 2;
      return { candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.candidate.id - b.candidate.id)
    .slice(0, limit)
    .map((entry) => entry.candidate);
};

export const getRandomStory = (excludeId = null) => {
  const pool = stories.filter((story) => story.id !== Number(excludeId));
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
};

export const getStoryOfDay = (date = new Date()) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((date - start) / 86400000);
  const index = ((days % stories.length) + stories.length) % stories.length;
  return stories[index];
};

export default stories;
