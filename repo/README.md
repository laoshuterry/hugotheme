# FatMouse 博客（Hugo 主题第一版）

个人博客 Hugo 站点，主题名为 **fatmouse**。视觉对齐冻结最终稿 `projects/blog/design/final/`（首页 `index.html`、文章页 `post.html`）。请不要修改 `design/final/`。

本仓库是一个可直接运行的 Hugo 站点：主题在 `themes/fatmouse/`，示例内容和配置在仓库根目录。

## 本地预览

需要 [Hugo Extended](https://gohugo.io/installation/) 0.146 或更高版本（开发时使用 0.171.0）。

```bash
cd projects/blog/repo
hugo server -D
```

浏览器打开提示的地址（默认 http://localhost:1313/）。

- 浅色 / 深色：点导航右侧太阳按钮，选择会写入 `localStorage`，刷新后保留。也可用 `#theme=dark` 或 `?theme=dark` 强制一种主题（方便截图）。
- 生产构建：`hugo --minify`，输出在 `public/`。

部署到 Cloudflare Pages 时，构建命令用 `hugo --minify`，输出目录用 `public`，环境变量可设 `HUGO_VERSION=0.171.0`。本仓库不负责推送或部署。

## 目录说明

```
repo/
  hugo.toml              站点配置（作者、社交、菜单等）
  content/               示例文章、关于、搜索、归档
  static/images/         示例配图（从最终稿复制，未改原件）
  archetypes/            新建文章模板
  themes/fatmouse/       主题（布局、样式、字体、图标）
    layouts/
    assets/css/main.css
    assets/js/
    static/fonts/        Plus Jakarta Sans、Inter（最终稿同款）
```

## 对应设计稿

| 设计稿 | 主题实现 |
| --- | --- |
| 顶栏无站点标题，导航「首页 / 文章 / 关于」居中，胶囊形 | 全站统一，含移动端 |
| 浅色 / 深色切换 | 按钮 + `localStorage`，并兼容 hash / query |
| 首页第一篇大图 + 摘要 + Read More，下面再列 4 篇，共 5 篇 | `params.featured` 置顶，`homepagePostCount = 5` |
| 手机第 2–5 篇左侧小方图 | 与最终稿相同的响应式规则（`max-width: 900px`） |
| 右栏搜索、头像简介、社交、Top Reads、标签、归档 | 首页 / 列表 / 关于等使用这组；文章页按 `post.html` 改为 About、Categories、Recent Posts、Tags |
| 文章页标题、作者、日期、阅读时长、头图、双图、正文 | `layouts/_default/single.html` + `figures` shortcode |
| 字体、配色、圆角、卡片 | 从最终稿 CSS 迁入 `assets/css/main.css` |

作者名、头像和示例文章沿用最终稿中的 Zaya Corinne 演示文案，不是真实个人信息。发布前请在配置里改成自己的。

## 常用配置

全部写在 `hugo.toml`，不要把链接写死在模板里。

### 站点与作者

```toml
title = "Zaya"

[params.author]
  name = "Zaya Corinne"
  title = "Tech & Business Blogger"
  bio = "首页侧栏使用的短简介。"
  bio_long = "文章页侧栏使用的稍长简介。"
  avatar = "/images/avatar.png"
```

把头像文件放到 `static/images/`，并改 `avatar` 路径。

### 社交图标和链接

`[[params.social]]` 按列表顺序渲染。每项需要 `id`（决定图标）和 `name`；有 `url` 或 `qr` 才显示，两项都空则跳过。

主题预置的 `id`：

| id | 平台 |
| --- | --- |
| `wechat` | 微信 |
| `weibo` | 微博 |
| `xiaohongshu` | 小红书 |
| `bilibili` | Bilibili |
| `douyin` | 抖音 |
| `zhihu` | 知乎 |
| `douban` | 豆瓣 |
| `telegram` | Telegram |
| `x`（或 `twitter`） | X / Twitter |
| `github` | GitHub |
| `instagram` | Instagram |
| `youtube` | YouTube |
| `linkedin` | LinkedIn |
| `facebook` | Facebook |
| `mastodon` | Mastodon（可加 `rel = "me"`） |
| `email` / `mail` | 邮箱（`mailto:` 或裸邮箱地址） |
| `rss` | RSS；`url` 留空时用站点 `/index.xml` |

示例：

```toml
[[params.social]]
  id = "github"
  name = "GitHub"
  url = "https://github.com/your-name"

[[params.social]]
  id = "wechat"
  name = "微信"
  qr = "/images/wechat-qr.png"
  hint = "微信扫码关注"

[[params.social]]
  id = "email"
  name = "Email"
  url = "hello@example.com"

[[params.social]]
  id = "rss"
  name = "RSS"
  url = ""
```

微信、小红书等如果只有二维码、没有稳定主页，请用 `qr` 指向 `static/` 下的图片，不要填假装可用的链接。点击图标会弹出二维码。

当前示例只启用了 GitHub、X、Telegram、RSS 和邮箱，链接指向 `example.com` 一类占位地址，请替换后上线。

### 首页与阅读数据

```toml
[params]
  homepagePostCount = 5
  topReadsCount = 5
  dateFormat = "Jan 2, 2006"
```

文章 front matter 常用字段：

- `featured: true`：首页头条（设计稿中的大图文章）
- `cover`：列表和文章头图
- `thumb`：可选，侧栏 Top Reads 用另一张图（与最终稿电商条目一致）
- `cover_alt`：头图替代文本
- `reads`：Top Reads 排序和展示次数
- `reading_minutes`：覆盖 Hugo 按字数估算的阅读时长
- `summary`：首页摘要
- `categories` / `tags`：分类与标签（文章页徽标取第一个分类）

双图排版（对齐文章页设计）使用 shortcode：

```markdown
{{</* figures src="/images/fig-tablet.jpg" alt="..." src2="/images/fig-brand.jpg" alt2="..." */>}}
```

## 示例内容

`content/posts/` 里有 15 篇示例，足够填满首页 5 篇、侧栏 Top Reads / 标签 / 归档（2025-03、2025-02、2025-01、2024-12），以及一篇完整文章页和关于页。配图来自最终稿。

## 已知差异

- 最终稿文章页导航仍是旧的「Zaya / Home / Blog / About」，且手机上会隐藏链接。按已确认的结构，本主题全站使用居中的「首页 / 文章 / 关于」，手机上同样显示。
- 文章页侧栏按 `post.html` 采用 Categories 和 Recent Posts，而不是首页的 Top Reads 与归档；About 卡片用更长简介，没有社交图标。
- 分类数量按真实示例文章统计，不会刻意凑成设计稿里的 Business (7) 等数字。
- 搜索是前端读取 `/index.json` 的本地检索，不是服务端搜索。
- 导航右侧「更多」为设计稿中的圆钮，现展开为搜索、归档和 RSS。
