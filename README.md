# 博客 blog

- 目标：FatMouse 个人博客。设计稿供主题开发使用，主题按 Hugo 规范实现。
- 负责 Bot：UI设计师（设计稿）；奥特（Hugo 主题）
- 仓库：https://github.com/laoshuterry/hugotheme
- 结构：
  - `design/final/` 最终稿冻结副本（2026-12-01 奶茶确认，请勿覆盖；含 index.html 首页与 post.html 文章页、字体、配图和截图）
  - `repo/` Hugo 站点，主题名 `fatmouse`（`themes/fatmouse/`）
  - `review/` 主题实现截图
- 进度：主题第一版已完成，尚未推 Cloudflare Pages。本地预览：`cd repo && hugo server`
- 最后更新：2026-12-02

## 克隆与本地预览

```bash
git clone https://github.com/laoshuterry/hugotheme.git
cd hugotheme/repo
hugo server -D
```

需要 [Hugo Extended](https://gohugo.io/installation/) 0.171.0（或 0.146 及以上）。生产构建：`hugo --minify`，输出在 `repo/public/`。

## 部署到 Cloudflare Pages

建议将构建根目录设为 `repo`，构建命令使用 `hugo --minify`，输出目录为 `public`，并设置环境变量 `HUGO_VERSION=0.171.0`。
