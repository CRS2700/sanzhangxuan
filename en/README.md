# 三丈宣 · 英文站当前系统本地化版（en/）

目标：三丈宣不再使用 615 旧版式代码，改用英文站当前 Sigma-10 + 新版式模块，并把旧 615 的中文内容、图片和内联页面回迁进去；英文站页面**只读**，不做任何编辑。

## 当前状态（2027-01-03）

- **原生 include 版已就绪**：`en/wikidot/native/`（测试站实际使用）。
- 首页沿用英文站的模块结构（fragment + `main`）；其中旧站有对应的模块（header / 欢迎横幅 / features / artist / news / INT）已回填旧 615 中文内容和图片。
- **顶部两条声明条已按需求注释停用**（`start` 中整段注释）；其余新布局独有模块 Read/Discover、Gateway、Wanderers、license-box 保持英文原样。
- 导航与故事页已改为**旧 615 中文内容 + 新版式结构/组件**；英文原始导航参考副本保留在 `en/wikidot/reference/`。
- 首页侧栏已改为**默认展开、带背景**（与 `sanzhangxuan-conflict-test` 一致）：`start` 中注释停用 `component:toggle-sidebar`，不再加载 `toggle-sidebar.css`。
- **静态回退版**：`en/wikidot/static/start-static.wiki` + `en/css/front-page.css`（早期由渲染 DOM 生成的 `[[html]]` 快照），保留作对照/回退。

## 结构

- `css/sanzhangxuan-en.css`：英文站当前 **Sigma-10** 基线（`sigma.min.css`，2027-01-02 快照，非字体资源本地化）+ 三丈宣皮肤覆盖层（原 `sigma.css` 第 0–26 节）。
- `css/toggle-sidebar.css`：英文 `component:toggle-sidebar` 代码块 CSS（给本地组件页的 `@import` 用）。
- `css/front-page-overrides.css`：三丈宣首页调色桥接（在英文首页全部 CSS 之后加载）。
- `css/front-page.css`：静态回退版用的首页模块 CSS 合集（fp-statement / toggle-sidebar / u-fp / Wanderers / INT + 调色桥接）。
- `assets/`：英文首页/导航非字体图片（18 张 INT/机构 logo、社交图标、Wanderers、艺作、masthead 底图、头像、yuitabs 等）；以及旧侧栏 CC 徽章 `cc-by-sa.svg`、故事页 logo `scp-logo-signature.png`、旧 615 欢迎横幅 `old-615-welcome-banner.webp`。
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
- **翻译/语言**：旧站对应模块（header / 欢迎横幅 / 精选 / 艺术题注 / 新闻 / INT）、顶栏、侧栏、故事页为中文；顶部两条声明条已注释停用；其余新布局独有模块（Read·Discover / Gateway / Wanderers / license-box）按确认保留英文原文。
- **英文站不编辑**：本次没有在英文站做任何编辑或保存；测试站改动只在 `site-cn-615-test.wikidot.com`。

## 已知差异/边界

- 原生版 Newest/Hot Pages 由测试站 ListPages 生成，显示测试站可用页面；Hot Pages 的 `rating>=50` 在测试站可能为空。静态版则显示英文站快照。
- `component:license-box-backend` 英文原始源码未在本次下载中；许可框前端按英文首页渲染重建，引用文字为英文 Main 的静态引用。
- `nav:top`/`nav:side` 的站内链接已改为测试站相对链接；旧 `/story` 在测试站是 404，因此“故事”统一指向 `/scp-int-translation-hub`。英文原始导航仍保存在 `en/wikidot/reference/`。
- 英文站左侧 interwiki 语言切换依赖 `:scp-wiki:nav:interwiki` / `component:interwiki-style` 跨站 include，测试站省略；后续需要可补。
- 三丈宣覆盖层沿用原 `sigma.css` 第 0–26 节；在英文首页上叠加了 `front-page-overrides.css` 的调色桥接。
- 首页侧栏使用新版式 `#side-bar` 的默认布局；`component:toggle-sidebar` 仅保留组件页和 CSS 供以后恢复，首页未 include，不再出现默认收起/透明浮层。
- 旧首页 6 个 `fragment:front-page-*` 中，header / features / artist / news-bulletin / international-branches 已回迁旧中文内容；gridcode 保持新版式 CSS（旧 CSS 不带入）。旧源码仍保留在各页 HTML 注释/隐藏 iframe 中。
- 旧站艺术聚光灯未配置图片（旧 `art1/2/3url` 为空，题注“未定”）；新版式艺术区沿用英文站默认艺术图，只把题注换成旧中文。
- 旧首页底部的 Sigma-9 授权说明没有直接搬入（新版式使用 Sigma-10）；新版式 license-box 为英文并保留。

## 旧 615 导航与故事页迁移（2027-01-03）

- `nav:top`：旧 615 顶栏内容（站内链接/讨论区/文库/背景设定/指导）改用新版式 `.top-bar` / `.mobile-top-bar`；所有站内链接为测试站相对链接。
- `nav:side`：旧 615 侧栏内容（新人资讯/网站链接/原创系列/其他相关/管理专用/标签云/CC 页脚）改用 `.side-block` / `.heading` / `.menu-item` / `.collapsible-block`；去掉旧内联底色、旧 `sigma9.scpwikicn.com` 图标、旧 `hide-ios`/`adminbright`/`interwiki` CSS；CC 徽章改为 GitHub Pages 本地文件。
- `scp-int-translation-hub`：保留旧故事页内容，改用新版式 `content-panel`、`blockquote` 与原生 `toc`；旧 5KB 页面级 `[[module CSS]]`、旧 `.canon-block`/`.info-wrapper` 结构与 activity-marker include 全部隔离在页尾 HTML 注释；logo 本地化到 `en/assets/scp-logo-signature.png`。
- 所有旧源码保留、未删除；测试站实测新导航不再加载旧 CSS，旧 nav 源码只存在于隐藏 HTML iframe 中。

## 旧首页模块回迁（2027-01-03）

- `fragment:front-page-header`：旧 615 警告头（警告 / 高度机密 / 严禁未经授权…）、欢迎语和旧站链接（背景设定、新手指南、聊天室、新人资讯、加入网站）改用新版式 opener 结构。
- `fragment:front-page-event`：新建；旧 615 欢迎横幅图（旧 `crspic/主标题3`）压成 2000×900 WebP，放入新版式 `#fp-event` 区域，点击进入 `/scpb`；旧图原为 4000×1800 PNG 8.26MB。
- `fragment:front-page-features`：旧四个精选（精选异常项目 灋 / 精选故事 / 精选GOI格式 未定 / 评论者的焦点 未定），使用新版式 `feature1box`–`feature4box`、`feature-article`、`feature-blurb`、`feature-select` 结构；站内链接改为 `/scp-cn-3706`、`/jibajiu001`。
- `fragment:front-page-news-bulletin`：新增大致两条新闻结构（`date1/blurb1`、`date2/blurb2`）+ 新闻归档链接 `/31news`；旧新闻文案与日期从 `start` 传入。
- `fragment:front-page-artist-showcase`：题注改为旧中文“艺术聚光灯：本月的精选艺作作者：未定”；去掉英文 `Artwork Hub` 链接；沿用新版式默认艺术图。
- `fragment:front-page-international-branches`：旧中文“全球互助 / SCP国际翻译中心”文案、旧折叠标题、中文语言标签（俄语/韩语/中文…）；16 个分部 logo 使用新版式本地化资源，并保留“更多的SCP基金会分部”链接。
- `start`：启用 `fragment:front-page-event`；features / artist / news 传入旧中文参数；顶部两条声明横幅已注释停用；其余新布局独有模块保持英文原样。
- 所有旧 fragment 的旧源码（含旧 CSS）仍隔离在各自页面页尾 `[[html]]` 注释/隐藏 iframe；新版式页面只加载新版式 CSS。

## 许可与来源

- Sigma-10 主题及英文站首页模块代码、图标、图片来自 SCP Wiki（CC BY-SA 3.0）。
- 三丈宣皮肤覆盖层：本仓库原 `sigma.css` 之后半部分。
- 来源核对：`D:\版式\英文首页内联来源与三丈宣迁移清单.md`；本目录 `en/README.md` 与 `en/wikidot/native/`。
