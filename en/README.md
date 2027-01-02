# 三丈宣 · 英文站当前系统本地化版（en/）

本目录实现“三丈宣不再使用 615 旧 S9 首页/模块，改用英文站当前 Sigma-10 + 英文首页模块，并做资源本地化”。

## 结构

- `css/sanzhangxuan-en.css`：英文站当前 **Sigma-10** 基线（`sigma.min.css`，2027-01-02 快照，非字体资源已本地化）+ 三丈宣皮肤覆盖层（原 `sigma.css` 第 0–26 节）。
- `css/front-page.css`：英文站首页 5 个真实内联 CSS 块本地化副本：`fp-statement`、`toggle-sidebar`（内联原组件 CSS）、`u-fp` 首页布局、Wanderers Library、`.INT-box`；末尾追加三丈宣首页调色桥接。
- `assets/`：英文首页/导航使用的非字体图片（18 张 INT 分部 logo、社交图标、Wanderers、艺作、masthead 底图、图标等）。
- `wikidot/`：可直接贴到 Wikidot 的页面源码：
  - `component-theme.wiki` → 测试站 `component:theme`
  - `start.wiki` → 测试站 `start`（主页）
  - `nav-top.wiki` → `nav:top`
  - `nav-side.wiki` → `nav:side`
  - `sanzhangxuan-conflict-test.wiki` → 旧冲突测试页的停用说明

## GitHub Pages 地址

- 主题：https://crs2700.github.io/sanzhangxuan/en/css/sanzhangxuan-en.css
- 首页模块：https://crs2700.github.io/sanzhangxuan/en/css/front-page.css
- 资源：https://crs2700.github.io/sanzhangxuan/en/assets/

测试站直接用 `@import url("…?v=版本号")` 引入；版本号目前为 `20270103-en1`。

## 与英文站的对应关系

- 英文首页真正内联块共 8 个：主题基础（base + Sigma-10）、nav:top（hide-ios 提示 CSS）、nav:side（adminbright/interwiki CSS）、`fp-statement`、`toggle-sidebar`、`u-fp` 首页布局、Wanderers、`.INT-box`。
- 本目录把其中 1 个主题基础块并入 `sanzhangxuan-en.css`；`hide-ios` 与 `adminbright` 仍由 `nav-top.wiki` / `nav-side.wiki` 中的 `[[module CSS]]` 提供；其余 5 个首页块在 `front-page.css`。
- 英文站 `nav:top` / `nav:side` 原始链接是站内相对链接；本地化后除了 “Main” 保留为测试站首页外，其余导航链接指向英文站对应页面，避免在测试站出现大量 404。
- 英文站左侧的 interwiki 语言切换 iframe 依赖 `:scp-wiki:` 跨站 include；测试站上已省略，后续如需再加入可补 `nav:interwiki` + `component:interwiki-style`。

## 已知边界

- **字体外部依赖按要求未处理**：英文 Sigma-10 的 Inter / Font Awesome / font-bauhaus，以及 Wanderers 的 Typekit / 字族 CSS 仍走外链；三丈宣自有字体走仓库内本地字体。
- **翻译问题搁置**：首页、导航、按钮等文字仍是英文站原文，未中文化。
- **首页当前为渲染快照**：`start.wiki` 里的 `[[html]]` 内容取自当前英文站 `main` 的渲染 DOM（26 KB），并且 `u-fp-*` 的 `id`、ListPages 渲染结果、许可框都是静态的。原因是目前拿到的 `main.txt` 中写的是 `fp-features`/`fp-sisters`（与当前渲染不一致），且 `fragment:front-page-*` 的原始 Wiki 源码尚未全部到位。拿到原始源码后可以改成原生 `[[include]]` + ListPages/ListUsers 动态版本。
- 首页图片资源全部指向 GitHub Pages；首页外部链接仍指向英文站页面。

## 许可与来源

- Sigma-10 主题及英文站首页模块代码、图标、图片来自 SCP Wiki（CC BY-SA 3.0）。
- 三丈宣皮肤覆盖层：本仓库原 `sigma.css` 之后半部分。
- 详细来源核对：`D:\版式\英文首页内联来源与三丈宣迁移清单.md`。
