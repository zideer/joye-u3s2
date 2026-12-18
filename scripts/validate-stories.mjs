import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve('src/data/stories');
const files = (await readdir(dir))
  .filter((file) => /^\d{2}\.js$/.test(file))
  .sort();

const categories = new Set([
  'family',
  'school',
  'friendship',
  'growth',
  'imagination',
  'emotion',
  'season',
  'science'
]);

const friendNames = ['邱天', '温以宁', '苏晚', '陈屿', '邵一舟', '祝小满'];
const friendAliases = {
  邱天: ['邱天'],
  温以宁: ['温以宁', '以宁'],
  苏晚: ['苏晚'],
  陈屿: ['陈屿'],
  邵一舟: ['邵一舟', '一舟'],
  白露: ['白露']
};
const mentionsName = (text, name) => (friendAliases[name] || [name]).some((alias) => text.includes(alias));
const targetCount = 35;
const countHan = (text) => (text.match(/[\u4e00-\u9fa5]/g) || []).length;

const stories = [];
let hasError = false;
let hasWarning = false;

for (const file of files) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  stories.push({ file, ...mod.default });
}

const seen = new Set();
const dates = [];

for (const story of stories) {
  const errors = [];
  const warnings = [];
  const where = `${String(story.id).padStart(2, '0')}.js`;

  if (!/^\d{2}\.js$/.test(story.file) || String(story.id).padStart(2, '0') !== story.file.slice(0, 2)) {
    errors.push('文件名与 id 不一致');
  }
  if (seen.has(story.id)) errors.push('id 重复');
  seen.add(story.id);
  if (!story.title || !story.summary) errors.push('缺少标题或摘要');
  if (!story.date || Number.isNaN(new Date(story.date).getTime())) errors.push('日期无效');
  if (!Number.isInteger(story.chapter) || story.chapter < 1 || story.chapter > 5) errors.push('篇章无效');
  if (!categories.has(story.category)) errors.push('分类无效');
  if (!Array.isArray(story.keywords) || story.keywords.length < 3) errors.push('关键词少于 3 个');
  if (!story.cover || !story.cover.src || !story.cover.alt || !story.cover.description) errors.push('插画信息不完整');
  if (story.cover && story.cover.src !== `images/stories/${String(story.id).padStart(2, '0')}.webp`)
    errors.push('插画路径应为 images/stories/NN.webp');
  if (!Array.isArray(story.body) || story.body.length < 6) errors.push('正文段落过少');
  if (!Array.isArray(story.questions) || story.questions.length !== 2) errors.push('亲子题不是 2 道');
  if (!story.reflection) errors.push('缺少读后感');

  const bodyCount = countHan((story.body || []).join(''));
  const reflectionCount = countHan(story.reflection || '');
  if (bodyCount < 900 || bodyCount > 1400) warnings.push(`正文 ${bodyCount} 字（目标 950—1300）`);
  if (reflectionCount < 80 || reflectionCount > 150) warnings.push(`读后感 ${reflectionCount} 字（目标约 90—140）`);

  (story.questions || []).forEach((item, index) => {
    if (!item.q || !item.a || countHan(item.a) < 15) {
      errors.push(`第 ${index + 1} 道亲子题缺少问题或参考答案`);
    }
  });

  const bodyText = (story.body || []).join('');
  const mentions = friendNames.filter((name) => mentionsName(bodyText, name));
  dates.push({ id: story.id, date: story.date });

  if (errors.length) hasError = true;
  if (warnings.length) hasWarning = true;

  const marks = [errors.length ? 'ERROR' : 'ok', warnings.length ? `warn: ${warnings.join('；')}` : '']
    .filter(Boolean)
    .join(' · ');

  console.log(
    `${where} ${String(story.title).padEnd(14, '　')} 正文 ${String(bodyCount).padStart(4)} 字 · 感想 ${String(
      reflectionCount
    ).padStart(3)} 字 · 人物 [${mentions.join('/') || '—'}] · ${marks}`
  );
}

const first = stories.find((story) => story.id === 1);
const last = stories.find((story) => story.id === targetCount);
if (first) {
  const text = (first.body || []).join('');
  if (!text.includes('寒假') && !text.includes('春节')) {
    console.log('\n开篇提醒：第 1 篇未提到「寒假」或「春节」');
    hasWarning = true;
  }
}
if (last) {
  const text = (last.body || []).join('');
  if (!text.includes('生日') && !text.includes('二十岁')) {
    console.log('\n收尾提醒：第 35 篇未提到「生日」或「二十岁」');
    hasWarning = true;
  }
}

if (stories.length !== targetCount) {
  console.log(`\n共 ${stories.length} 篇（目标 ${targetCount} 篇）`);
  if (stories.length > 0) hasWarning = true;
}

for (let index = 1; index < dates.length; index += 1) {
  if (new Date(dates[index].date) < new Date(dates[index - 1].date)) {
    console.log(`\n时间线警告：第 ${dates[index].id} 篇日期早于第 ${dates[index - 1].id} 篇`);
    hasWarning = true;
  }
}

const friendCoverage = Object.fromEntries(
  friendNames.map((name) => [
    name,
    stories.filter((story) => mentionsName((story.body || []).join(''), name)).map((story) => story.id)
  ])
);
console.log('\n人物覆盖：');
for (const [name, ids] of Object.entries(friendCoverage)) {
  console.log(`  ${name}: ${ids.length} 篇 (${ids.join(', ') || '无'})`);
}

const lonely = stories.filter(
  (story) =>
    story.id >= 5 &&
    !friendNames.some((name) => mentionsName((story.body || []).join(''), name))
);
if (lonely.length) {
  console.log(`\n贯穿性警告：以下故事未出现小队成员或新朋友：${lonely.map((s) => s.id).join(', ')}`);
  hasWarning = true;
}

console.log(hasError ? '\n结果：存在错误，需要修正。' : hasWarning ? '\n结果：通过，但有警告。' : '\n结果：全部通过。');
process.exitCode = hasError ? 1 : 0;
