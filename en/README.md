# 三丈宣 · 英文站当前系统本地化版（en/）

目标：三丈宣不再使用 615 旧 S9 首页/模块，改用英文站当前 Sigma-10 + 英文首页模块，并做资源本地化；英文站页面**只读**，不做任何编辑。

## 当前状态（2027-01-03）

- **原生 include 版已就绪**：`en/wikidot/native/`（测试站实际使用）。
- 英文首页 7 个 fragment、Wanderers 模板、license-box 两端、toggle-sidebar、main 使用用户下载的源码；只做资源/链接本地化与少量测试站适配。
- 导航与故事页已改为**旧 615 中文内容 + 新版式结构/组件**；英文原始导航参考副本保留在 `en/wikidot/reference/`。
- **静态回退版**：`en/wikidot/static/start-static.wiki` + `en/css/front-page.css`（早期由渲染 DOM 生成的 `[[html]]` 快照），保留作对照/回退。

## 结构

- `css/sanzhangxuan-en.css`：英文站当前 **Sigma-10** 基线（`sigma.min.css`，2027-01-02 快照，非字体资源本地化）+ 三丈宣皮肤覆盖层（原 `sigma.css` 第 0–26 节）。
- `css/toggle-sidebar.css`：英文 `component:toggle-sidebar` 代码块 CSS（给本地组件页的 `@import` 用）。
- `css/front-page-overrides.css`：三丈宣首页调色桥接（在英文首页全部 CSS 之后加载）。
- `css/front-page.css`：静态回退版用的首页模块 CSS 合集（fp-statement / toggle-sidebar / u-fp / Wanderers / INT + 调色桥接）。
- `assets/`：英文首页/导航非字体图片（18 张 INT/机构 logo、社交图标、Wanderers、艺作、masthead 底图、头像、yuitabs 等）；以及旧侧栏 CC 徽章 `cc-by-sa.svg`、故事页 logo `scp-logo-signature.png`。
- `wikidot/native/`：原生页面源码 + `pages.json` + 写入顺序说明。
- `wikidot/static/`：静态快照回退版。

## GitHub Pages 地址

- 主题：https://crs2700.github.io/sanzhangxuan/en/css/sanzhangxuan-en.css
- 首页 overrides：https://crs2700.github.io/sanzhangxuan/en/css/front-page-overrides.css
- toggle-sidebar：https://crs2700.github.io/sanzhangxuan/en/css/toggle-sidebar.css
- 静态回退首页模块：https://crs2700.github.io/sanzhangxuan/en/css/front-page.css
- 资源：https://crs2700.github.io/sanzhangxuan/en/assets/

版本号当前 `20270103-en2`（缓存失效用 `?v=`）。

## 英文站内联块对应

英文首页 8 个真实内联块：主题基础（base+Sigma-10）、`nav:top`（hide-ios CSS）、`nav:side`（adminbright CSS）、`fp-statement`、`toggle-sidebar`、`u-fp` 首页布局、Wanderers、`.INT-box`。

- 主题基础（Sigma-10）→ `css/sanzhangxuan-en.css` 前半 + 三丈宣覆盖层；
- 英文 `nav:top` / `nav:side` 的旧 `hide-ios` / `adminbright` / `interwiki` CSS **不进入**新导航；新导航只用新版式 HTML 结构，不再携带页面级 `[[module CSS]]`；英文原始导航保存在 `en/wikidot/reference/`；
- 旧 615 顶栏/侧栏的旧源码保留在测试站 `nav:top` / `nav:side` 的页尾 HTML 注释（隐藏 iframe）里，作为隔离备份；
- 其余 5 个首页块在原生版里由 `main`/`toggle-sidebar`/`gridcode`/`wl-front-page-box`/`international-branches` 的原生 CSS 提供；静态版则由 `front-page.css` 提供。

## 已按约定搁置/保留

- **字体外部依赖不处理**：英文 Sigma-10 的 Inter / Font Awesome / font-bauhaus、Wanderers 的 Typekit/字族 CSS 仍走外链；三丈宣自有字体走仓库本地字体。
- **翻译**：首页、首页模块与按钮仍是英文原文（翻译搁置）；顶栏、侧栏、故事页已迁回旧 615 中文内容。
- **英文站不编辑**：本次没有在英文站做任何编辑或保存；测试站改动只在 `site-cn-615-test.wikidot.com`。

## 已知差异/边界

- 原生版 Newest/Hot Pages 由测试站 ListPages 生成，显示测试站可用页面；Hot Pages 的 `rating>=50` 在测试站可能为空。静态版则显示英文站快照。
- `component:license-box-backend` 英文原始源码未在本次下载中；许可框前端按英文首页渲染重建，引用文字为英文 Main 的静态引用。
- `nav:top`/`nav:side` 的站内链接已改为测试站相对链接；旧 `/story` 在测试站是 404，因此“故事”统一指向 `/scp-int-translation-hub`。英文原始导航仍保存在 `en/wikidot/reference/`。
- 英文站左侧 interwiki 语言切换依赖 `:scp-wiki:nav:interwiki` / `component:interwiki-style` 跨站 include，测试站省略；后续需要可补。
- 三丈宣覆盖层沿用原 `sigma.css` 第 0–26 节；在英文首页上叠加了 `front-page-overrides.css` 的调色桥接。
- 旧首页的 6 个 `fragment:front-page-*` 目前仍是新版式英文内容（对应旧中文源码保留在各页 HTML 注释里，未删除）；如果要把旧首页中文新闻/精选/艺术/INT 也迁回新版式 fragment，需另行确认。

## 旧 615 导航与故事页迁移（2027-01-03）

- `nav:top`：旧 615 顶栏内容（站内链接/讨论区/文库/背景设定/指导）改用新版式 `.top-bar` / `.mobile-top-bar`；所有站内链接为测试站相对链接。
- `nav:side`：旧 615 侧栏内容（新人资讯/网站链接/原创系列/其他相关/管理专用/标签云/CC 页脚）改用 `.side-block` / `.heading` / `.menu-item` / `.collapsible-block`；去掉旧内联底色、旧 `sigma9.scpwikicn.com` 图标、旧 `hide-ios`/`adminbright`/`interwiki` CSS；CC 徽章改为 GitHub Pages 本地文件。
- `scp-int-translation-hub`：保留旧故事页内容，改用新版式 `content-panel`、`blockquote` 与原生 `toc`；旧 5KB 页面级 `[[module CSS]]`、旧 `.canon-block`/`.info-wrapper` 结构与 activity-marker include 全部隔离在页尾 HTML 注释；logo 本地化到 `en/assets/scp-logo-signature.png`。
- 所有旧源码保留、未删除；测试站实测新导航不再加载旧 CSS，旧 nav 源码只存在于隐藏 HTML iframe 中。

## 许可与来源

- Sigma-10 主题及英文站首页模块代码、图标、图片来自 SCP Wiki（CC BY-SA 3.0）。
- 三丈宣皮肤覆盖层：本仓库原 `sigma.css` 之后半部分。
- 来源核对：`D:\版式\英文首页内联来源与三丈宣迁移清单.md`；本目录 `en/README.md` 与 `en/wikidot/native/`。
