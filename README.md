# 翻斗家血染钟楼 · 赛季实时排行榜

基于 GitHub Pages 托管的暗黑哥特风《血染钟楼》（Blood on the Clocktower）赛季数据与全员战力排行榜，支持手机微信直接打开浏览、多维度排序、搜索与点击查看个人全履历。

## 目录结构

- `index.html`：单页静态前端（零外部依赖，直接读取 `data/season_data.js` 实时计算胜率、战力分与连胜趋势）
- `data/season_data.js`：全量赛季对局数据源（每次新增对局只需往 `games` 追加记录）
- `.github/workflows/pages.yml`：GitHub Pages 自动部署工作流，推送 `main` 分支后自动发布

## 自动更新方式

每次打完新局后，只需把新增对局写入 `data/season_data.js`，执行：

```bash
git add data/season_data.js
git commit -m "chore: update botc games"
git push
```

GitHub Actions 会在约 30 秒内自动更新线上公开页面。
