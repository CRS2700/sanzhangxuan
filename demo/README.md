# 三丈宣版式 · Sigma-10 全模块本地测试页

本文件夹是一个可离线打开的本地测试台：用三丈宣项目的素材做视觉主题，保留 Sigma-10（`sigma10/3zxp.css`）的全部规则与模块，并补充了完整模块示例供 Dreamweaver 实时编辑与预览。

> **当前临时状态**：`sanzhangxuan.css` 中已注释隐藏标题栏（`#header` / `#top-bar`）和正文容器（`#main-content`）的背景、边框、阴影，宣纸底纹直接透出；标题与顶部菜单文字已改为墨色以保证可读。侧栏（`.side-block` 及移动端侧栏）的纯色背景也已隐藏，侧栏阴影已去掉。其余内容框在文件末尾第 15 节统一改为 **不透明度 10%（很透）+ 10px 背景模糊的磨砂玻璃**；代码框（`.code` / `.page-source`）保持原样。第 16 节给所有透明 / 磨砂框加上 **朱砂色边框（原边框宽度 +2px）**，包含侧栏、面板、选项卡、图片块、评分、引用框、表格、表单、论坛版块、警告框、弹窗、页脚与下拉框；其中面板内部的 `panel-body` 只保留上下两条 2px 朱砂横线，左右边线已去掉。第 17 节把图片块分成两套：`szx-img-ghost`（无背景直接透底纹）与 `szx-img-solid`（图片区域纯白、图注透明），两种都为朱砂边框；测试页第 06 节各演示一组。后续微调：侧栏朱砂边框从 3px 收到 2px；第一个“测试页说明”框加了 `szx-intro-panel` 类，自身及内部所有元素的 `box-shadow` / `text-shadow` 全部去掉（第 18 节）；第 19 节再去掉该说明框外框与 `panel-body` 的磨砂（改透明），但保留其内部目录 `.content-toc` 的磨砂玻璃；该说明框的外框和目录框从 3px 收到 2px，上下两条横线从 2px 收到 1px；第 20 节取消顶部标题的所有 `text-shadow`，侧栏标题 `#side-bar .heading` 与顶栏 `#top-bar` 的字号最终统一改为 **1em**；页面顶部“三丈宣”标题已在第 21 节恢复为原来的 34px（移动端 26/22px）。正文等使用 `--szx-serif` 的字体栈已从思源（Source Han / Noto Serif SC）替换为 **仿宋 常规**（`"仿宋", "FangSong"`）；标题栈中的思源回退也一并换成仿宋。以后要恢复，在 `sanzhangxuan.css` 中搜索“暂时隐藏”，并删除/调整第 15～21 节即可。

> **正文字体粗细**：仿宋常规偏细，正文粗细由 `:root` 中的 `--szx-body-weight` 控制，当前为 **600**（可调 400-700；500 与 400 基本一样，600 起浏览器明显合成加粗）。
>
> **边栏字体**：边栏普通文字 / 菜单项由 `--szx-sidebar-font` 控制，当前为 **等线（DengXian）Bold 700**；`--szx-sidebar-weight` 控制普通文字，`--szx-sidebar-link-weight` 控制菜单项。改回 400 会使用等线 Regular；换黑体可把字体变量改成 `"黑体", "SimHei", sans-serif`（黑体只有 Regular，粗体为浏览器合成）。
>
> **顶栏下拉菜单**：第 23 节把下拉链接的字体统一为顶栏选项所用的 `--szx-display` 字体栈，字重改为与正文相同的 `--szx-body-weight`（当前 600）；参考链接下拉菜单加了 `szx-ref-menu` 类，其英文通过仅覆盖 Latin 区的 `SZX Body Latin` 别名使用正文的仿宋拉丁字形，中文仍走选项字体栈，粗细与后面中文一致。

## 在 Dreamweaver 中使用

1. 打开 `index.html`（本会话中已经在 Dreamweaver 2021 里打开，当前是「拆分」视图：上方实时视图、下方代码）。
2. 修改 `index.html` 的正文/结构，或修改 `css/sanzhangxuan.css`（三丈宣皮肤，日常主要改这个），按 Ctrl+S 保存。
3. 下方代码保存后，上方「实时视图」会重新渲染；若焦点在外部 CSS 标签页，切回 `index.html` 标签或按 F5 刷新实时视图即可看到改动。
4. 建议用「文件 → 新建站点」把 `三丈宣-测试页` 设为本地站点根目录，这样文件面板、相关文件和资源路径会更顺手（可选，不影响预览）。

> 页面只引用本地文件：3 个样式表、1 个交互脚本、本地图片与字体；不会请求远程 CSS、字体或图片。

## 文件结构

```
三丈宣-测试页/
├─ index.html                   # 全模块测试页（用浏览器或 DW 实时视图打开）
├─ README.md                    # 本说明
├─ css/
│  ├─ wikidot-base.css         # Wikidot 基础样式本地副本，仅用于让本地页面的基座接近真实站点
│  ├─ sigma10.css              # sigma10/3zxp.css 的本地资源化副本，完整 Sigma-10 规则（规则未增删）
│  └─ sanzhangxuan.css         # 三丈宣主题覆盖层：宣纸、墨色、朱砂、字体与各组件配色（主要编辑文件）
├─ js/
│  └─ preview.js               # 本地交互演示：YUI 选项卡、collapsible-block、评分 + / - / 取消
└─ assets/
   ├─ img/
   │  ├─ xuanzhi-paper.png                 # 宣纸底纹（根目录 xuanzhi-test.png）
   │  ├─ logo-beige.png                    # 米色徽记（根目录 nnnnlogo.png）→ 页眉 logo
   │  ├─ logo-ink.png                      # 墨色徽记（根目录 nnnlogo.png）→ 图片块 / 资源自检
   │  ├─ avatar-scp.png                    # 根目录 logo-af.png → 16px 头像
   │  ├─ avatar-seal.png                   # 根目录 logo-af2.png → 侧栏图标 / 头像
   │  ├─ panel-bg-gradient-reverse.png     # 根目录同名文件 → 资源自检色板（内容面板现已改为磨砂背景）
   │  ├─ warning-bg.png                    # 根目录同名文件 → 内容警告条纹
   │  ├─ body_bg.svg / header-logo*.svg    # sigma10/images 本地化用到的资源
   └─ fonts/
      ├─ itc-bauhaus-lt-demi.ttf / .eot    # 根目录 Bauhaus 字体
      ├─ Sans-Normalcy.woff2               # sigma10/fonts
      └─ RedactRect.woff2                  # sigma10/fonts
```

## 样式加载顺序与改造说明

`index.html` 中按以下顺序加载：

```html
<link rel="stylesheet" href="css/wikidot-base.css">
<link rel="stylesheet" href="css/sigma10.css">
<link rel="stylesheet" href="css/sanzhangxuan.css">
```

- `sigma10.css` 由 `sigma10/3zxp.css` 复制而来，**CSS 规则内容未做增删**；只做了离线资源本地化：
  - 移除远程 `@import`（Inter、Font Awesome、font-bauhaus）；
  - `Sans Normalcy`、`RedactRect` 字体改为 `../assets/fonts/` 本地文件；
  - `body_bg.svg`、`header-logo.svg`、面板底图改为 `../assets/img/`；
  - yuitabs 远程底图改为 `none`，三丈宣皮肤里用渐变/纯色重绘选项卡。
- `sanzhangxuan.css` 是三丈宣皮肤覆盖层：宣纸底纹、墨色纸张、朱砂强调色、Bauhaus 标题字体、侧栏/面板/选项卡/表格/页脚配色等，全部参数集中在文件顶部的 `:root` 变量里。
- `wikidot-base.css` 是从存档页面引用的 Wikidot 基础主题保存的本地副本，用来模拟真实站点的基础布局（`#container`、`.yui-navset`、`form` 等）。它不是 Sigma-10 主题的一部分，真实部署时不需要随主题上传。

## 页面模块覆盖清单

| 小节 | 覆盖的 Sigma-10 模块 / 选择器 |
|---|---|
| 01 基础排版 | h1–h6、`p`、`strong/em`、`sup/sub`、`code`、`ruby/rt`、`.emph`、`.keycap`、`a`、`.newpage`、`.tags`、`.bblock`、`.dblock`、`.meta-title`、`.unmargined`、`ul/ol` 嵌套、`blockquote`、`div.blockquote`、`div.curved`、`div.sexy-box`、`hr`、`#breadcrumbs` |
| 02 表格与历史 | `table.wiki-content-table`、`.alternate`、`table.page-history`、`td.name`、`.revision-no`、`table.changes-list`、`.changes-list-item` 的 `.title/.flags/.mod-date/.mod-by` |
| 03 代码与脚注 | `div.code pre`、行内 `code`、`.page-source`、`.footnote .f-content`、`.footnote-footer`、`.reference .r-content`、`.bibitems .bibitem` |
| 04 内容面板 | `.content-panel`、`.standalone`、`.series`、`.centered`、`.left-column`、`.right-column`、`.panel-heading/.panel-body/.panel-footer`、`.content-toc` |
| 05 选项卡与折叠 | `.yui-navset`、`.yui-nav`、`.selected`、`.yui-content`；正文内 `.collapsible-block` 的 folded/unfolded 及链接 |
| 06 图片与评分 | `.scp-image-block`（block-right / block-left / block-center / caption / img）、`.page-rate-widget-box`（rate-points、rateup、ratedown、cancel）、页面标签（`#main-content .page-tags`） |
| 07 论坛 | `.forum-thread-box .description-block`、`.thread-container .post .head/.content`、`.post-container .post-container`、`.signature`、`#avatar-hover-container` |
| 08 系统/表单/移动端 | `.form-control`、`#edit-page-title`、`#edit-page-comments`、`#file-upload-box-ajax`、`#recent-posts-category`、`.unflad-user-abusive`、`#u-adult-warning`（含 `#u-adult-header`、`.error-block`）、`.scpnet-interwiki-wrapper/frame`、`#lock-timer`、`.owindow`；移动端 `.mobile-top-bar`、`.open-menu`、`:target` 侧栏与各断点规则 |
| 09 三丈宣资源自检 | 本地图片、底纹、面板底图、警告条纹、Bauhaus / Sans Normalcy / RedactRect 字体实际渲染 |
| 10 各字体显示效果 | `#font-samples`：草檀斋毛泽东字体、等线、方正舒体、黑体、华文彩云等 24 个本机中文字体，统一样例 `Innovation in China 中国智造,慧及全球 0123456789 24`；字体族名与样式见 CSS 第 22 节 |
| 11 许可与页脚导航 | `.licensebox .collapsible-block-link`、`.footer-wikiwalk-nav`、页脚 `.options`、`#license-area`、`#page-info` |
| 站点外壳（页眉 + 侧栏） | `#header h1/h2`、搜索框、`#login-status`、`.printuser img.small`、`#top-bar` 下拉菜单、`.ios-cache-issue-notification`；`#side-bar .side-block`（含 `.media`/`.resources`）、`.heading`、`.menu-item`（`.small`/`.inactive`/`.sub-text`/图标）、`.side-area`、折叠区块、`.close-menu` |

移动端：把 DW 设备栏或浏览器宽度调整到 ≤767px 可测试移动端顶栏与侧栏抽屉；点击「≡」打开侧栏（使用 `#side-bar:target`），点击遮罩关闭。

> **移动端侧栏（第 24 节，≤767px 单独生效）**：桌面端侧栏定位已收进 `@media (min-width: 768px)`，移动端恢复 Sigma-10 的 `#side-bar:target` off-canvas 抽屉（`left:-25rem` 收起、`:target` 时 `left:0`），修复了之前因无条件覆盖 `left` 导致的默认展开、收起按钮失效。抽屉容器改用与页面相同的**不透明宣纸背景**，侧栏各框内透明以透出这层页面背景（不再透出正文文字）；同时固定视口高度（`100dvh`）、`box-sizing: border-box` 并允许内部上下滚动，解决内容超出屏幕的问题。桌面端侧栏的透明 / 磨砂不受影响；桌面端侧栏定位已在方案 4 中改为浮动，见下。遮罩 `.close-menu` 改为只覆盖 `left:15rem` 右侧的页面区域（背景仍为 `rgba(0,0,0,.3)`），不再搭在整个抽屉上把宣纸底压暗；关闭时抽屉保持亮色滑出，点右侧空白仍可收起。抽屉最右侧新增 **1px 朱砂边**（`border-right: 1px solid var(--szx-cinnabar)`）；抽屉的宣纸背景改为 `background-attachment: local, local`，在抽屉内部滚动时纸纹随文字一起移动。
>
> **站点外壳微调（第 25 节）**：实际站点侧栏的“管理专用”与“授权”块带内联 `background-color`（`#fff0f0` / `#ffffff`），普通规则压不过，已用 `!important` 覆盖——管理专用改为 `rgba(255, 21, 21, 0.05)`（5%，几乎透明、带一点点红），授权块改为全透明。页脚 `#footer`（“基于 Wikidot.com”）背景透明、取消 `backdrop-filter` 磨砂；桌面端（≥768px）页脚宽度与左边界改为与 `#main-content` 正文栏对齐（左 16.5rem、右 1.25rem），不再横跨压住侧栏的授权块。部分只在 Wikidot 真实模块中出现、本地无法单独渲染的上下文（如跨文档 `#interwiki` iframe 内部）无法在单页中完全复现，但对应样式规则都保留在 `sigma10.css` 中。
>
> **背景铺满与滚动（方案 4，2027-01-02 确认）**：桌面端（≥768px）`#side-bar` 改为 `position: relative; float: left; margin: .6rem 0 0 1.25rem`，`#content-wrap` 改为 `display: flow-root`，让超长侧栏真正参与页面高度（页脚会顺延到侧栏结束之后）；`body` 的纸纹改为 `background-attachment: scroll`、`background-size: auto 100vh`、`background-repeat: repeat`，随页面滚动并平铺到整页底部；`html` 底色改为 `#e8ddc6`。这套平铺滚动背景**对所有宽度生效**：手机端与桌面窄窗（<768px）也使用 `background-attachment: scroll` + `auto 100vh` + `repeat`，不再用 `fixed cover`；仅侧栏的 `float` / `flow-root` 布局是 ≥768px 单独生效。手机端抽屉背景也同步改为 `scroll` 平铺（`auto 100vh` + `repeat`），避免 iOS 等移动浏览器对 `background-attachment: fixed` 支持不稳定造成的缩放、横向压缩与纹理发糊；`auto 100vh` 保持 1920:1080 宽高比，不会拉伸变形。**为什么能一直铺**：`repeat` 把 1920×1080 的宣纸图不断平铺，`auto 100vh` 让每块高度等于视口高，背景随页面滚动。**为什么看不见接缝**：纸纹本身是低对比度、均匀的纸面纹理，图像左右 / 上下边缘的色差很小（实测约 1.5–3.6 / 通道，接近典型相邻列 / 行 0.7–3.8），加上暖色渐变叠加，所以接缝不明显；它不是严格无缝素材，若贴近细看可能在每 100vh 处看到极淡的横向纹理变化。想让接缝更不显眼，可选：① 把 1920×1080 宣纸图做成真正无缝的平铺图（边缘交叉淡化 / 镜像）；② 减少平铺次数（把 `auto 100vh` 改成更大的高度或换更大的无缝底图）；③ 整页只铺一张 `cover` 大图（没有平铺接缝，但会被放大、文件更大）；④ 用 SVG `feTurbulence` / Canvas 等程序生成的纸纹（天然无缝，但观感/性能会变）；⑤ 降低纹理对比度或叠加遮罩（会牺牲纹理清晰度）。

## 自检结果（已实际运行）

使用 Edge 无头模式实际渲染并执行交互后确认：

- HTML 内本地图片全部加载成功（`naturalWidth > 0`，目前共 14 张，其中图片块两套共 6 张）；
- 3 个字体（BauhausLTDemi、Sans Normalcy、RedactRect）均 `document.fonts.check === true`；
- 3 个样式表都是本地 `file:///` 路径，资源加载记录中 0 个外部 HTTP 请求；
- 选项卡点击后显示 `none,block,none` 且 `.selected` 正确切换；
- 折叠区块点击后 `display` 从 folded → unfolded 切换正常；
- 评分演示点击 ▲ / ▼ / 取消后依次为 +13 / +12 / 0；
- 全页高度较长（1600px 宽视口），无横向溢出。

## 注意

- `js/preview.js` 只用于本地演示交互，不替代真实 Wikidot 的 YUI、折叠模块与评分模块；真实站点中这些交互由 Wikidot 脚本提供，样式结构保持一致。
- `wikidot-base.css` 中少量旧编辑器/进度条的相对图片引用（如上传进度、YUI 编辑器图标）没有随附，仅涉及截图里未使用的系统界面，不影响本页模块显示。
- 如果要把三丈宣皮肤合并回正式主题：把 `sanzhangxuan.css` 的规则合并进 `sigma10/3zxp.css`（或站点 `component:theme`），并把 `../assets/...` 路径改成 Wikidot 附件实际 URL（例如 `http://站点/local--files/component:theme/...`）。

>
> **上下镜像交替（第 26 节，2027-01-02 确认）**：新增 `xuanzhi-mirror-paper.png`（1920×1080，原宣纸图的垂直翻转）。`body` 继续平铺原图；`body::after` 再平铺镜像图，并用 `mask-image: repeating-linear-gradient(...)` 只在第 2、4、6… 个 `100vh` 带显示镜像图。接缝处原图底边与镜像图底边是同一行纹理，所以不会跳变；效果是竖向镜像平铺，不是拼接成一张图。已带 `-webkit-` 前缀，桌面/手机均生效；两张图会各自加载一次。可用本地 `镜像交替平铺预览.html` 对比。
