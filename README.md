# joye-h1s1

《佳宜时光》高一上学期（H1-S1 · 重新起跑篇），35 篇原创青少年校园成长故事。高中篇第一册，骨架来自 joye-m3s2。

于佳宜十五岁，考进市第一中学。九月一日的分班榜、五楼尽头的新教室、画窗的住校同桌林知夏、运动会八百米的第四名、第一次月考的 62 分、错题本、初雪、期末——初中的分数在这里全部清零，新的跑道要先蹲下来，再跑出去。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5191
npm run validate # 校验 35 篇故事
npm run build    # 生成 sitemap 并构建到 dist/
```

## 结构

- `src/data/stories/01.js` — `35.js`：35 篇日记（每篇正文 900—1400 汉字，读后感 80—150 字）
- `src/data/site.js`：全站文案与系列计划
- `src/data/chapters.js`：5 个章节（每章 7 篇）
- `src/data/characters.js`：人物档案
- `scripts/validate-stories.mjs`：故事数据校验脚本
- `.github/workflows/deploy.yml`：GitHub Pages 自动部署
