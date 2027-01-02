# 测试站原生页面（Wikidot 源码）

这是当前测试站实际使用的页面来源（英文站当前 `main` + 原生 `[[include]]` 结构 + 本地化资源）。

## 写入顺序（避免中途破版）

1. 先建 12 个新页面：8 个 `fragment:front-page-*`（含 `fragment:front-page-event`）、`fragment:wl-front-page-box`、`component:toggle-sidebar`、`component:license-box`、`component:license-box-end`。
2. 再更新 `component:theme`、`nav:top`、`nav:side`。
3. 然后更新 `start`（主页）。
4. 最后把 `sanzhangxuan-conflict-test` 改成停用说明（可选）。
5. 可选：把旧故事页 `scp-int-translation-hub` 改造成新版式（源码见 `scp-int-translation-hub.wiki`；旧源码保留在页尾 HTML 注释）。

## 页面清单

见 [pages.json](pages.json)（`page` / `file` / `title` / `mode`）。

## 与英文原站的对应

- `start.wiki` = 英文 `main` 的模块结构（本地 `[[include]]`），但**旧站有对应内容的模块回迁为旧 615 中文内容/图片**；
  - `fragment:front-page-header`：旧 615 警告头 + 欢迎语 + 旧站链接；
  - `fragment:front-page-event`：旧 615 欢迎横幅图（本地化到 GitHub Pages，链到 `/scpb`）；
  - `fragment:front-page-features`：旧 615 四个精选（SCP 灋 / 故事 / 未定 GOI / 未定评论者焦点）；
  - `fragment:front-page-artist-showcase`：旧中文题注；旧站未配置图片，沿用新版式默认艺术图；
  - `fragment:front-page-news-bulletin`：旧 615 两条新闻 + 新闻归档；
  - `fragment:front-page-international-branches`：旧中文 INT 文字、中文语言标签、新版式本地化 logo；
  - **顶部两条声明横幅已在 `start` 中注释停用**；其余英文站独有的新模块保持英文原样：`fragment:front-page-discover`（Read/Discover/网关）、Wanderers 框、license-box；
  - 隐藏缩略图、Wanderers logo、feature 艺术图改为 GitHub Pages 本地资源；
  - 末尾追加 `front-page-overrides.css` 的导入，让三丈宣调色覆盖最后加载。
- `fragment-front-page-gridcode.wiki` = 英文 `fragment:front-page-gridcode`（`[[module CSS]]` 原样，36521 字符）。
  - CSS 中的 `#u-fp-*` 与 Wikidot 自动给自定义 `id` 加 `u-` 前缀的行为匹配（测试站旧 `nav:side` 的 `sb_scp` 也渲染成 `u-sb_scp`）。
- `fragment-front-page-header/features/artist-showcase/news-bulletin.wiki` = 旧 615 中文内容 + 新版式（Sigma-10）对应模块结构；旧版式源码保留在页尾 HTML 注释。
- `fragment-front-page-discover.wiki` = 英文原始 fragment（新布局独有，未改内容；仍为英文）。
- `fragment-front-page-international-branches.wiki` = 旧 615 中文 INT 内容 + 新版式 INT 结构和 INT CSS；16 个分部 logo 用新版式本地化资源，新增印度尼西亚语；旧源码保留在页尾 HTML 注释。
- `fragment-front-page-event.wiki` = 新建：旧 615 欢迎横幅图放入新版式 `#fp-event` 区域；图为 `en/assets/old-615-welcome-banner.webp`（由旧 8.26MB PNG 压成 2,000×900 WebP，111,616 B）；模块只含新版式 CSS。
- `fragment-wl-front-page-box.wiki` = 英文原始 Wanderers 模板（保留 `css=--` / `div=--` 的原始条件结构）；3 张背景图与 logo 本地化；字体 @import 保留外链。
- `component-toggle-sidebar.wiki` = 英文原始组件；`[[module CSS]]` 的 `@import` 改到 `en/css/toggle-sidebar.css`。**首页已不 include 该组件**（`start` 中已注释停用），首页侧栏因此默认展开、保留背景，与 `sanzhangxuan-conflict-test` 一致；组件页保留，可随时恢复。
- `component-license-box.wiki` = 本地重建的 license-box 前端（英文 `component:license-box-backend` 原始源码本次未提供，折叠框/引用行/说明文字按英文首页渲染结果重建；许可条目仍由 `main` 的 `[[<]]` 块传入）。
- `component-license-box-end.wiki` = 英文原始 `component:license-box-end`（去掉复制时混入的页脚文本）。
- `nav-top.wiki` / `nav-side.wiki` = **旧 615 中文导航内容 + 新版式结构**（`top-bar`/`mobile-top-bar`、`side-block`/`heading`/`menu-item`/`collapsible-block`）；站内链接改为测试站相对链接，`故事` → `/scp-int-translation-hub`（旧 `/story` 在测试站 404），`主页` → `/`；CC 徽章与遮罩走 GitHub Pages。旧的 `hide-ios`/`adminbright`/`interwiki` CSS、旧内联底色和旧图标均不带入新页面。英文原始导航参考副本放在 `en/wikidot/reference/nav-top-en.wiki`、`nav-side-en.wiki`。
- `component-theme.wiki` = 只载入 `en/css/sanzhangxuan-en.css`（英文当前 Sigma-10 + 三丈宣覆盖层）。
- `scp-int-translation-hub.wiki` = 旧 615 故事页中文内容改用新版式 `content-panel` / `blockquote` / 原生 `toc`；旧页面完整源码（含 5KB 页面级 `[[module CSS]]`、`.canon-block`、`.info-wrapper`、activity-marker include）保留在页尾 HTML 注释；logo 本地化到 `en/assets/scp-logo-signature.png`。

## 与静态回退版的差异

- 原生版的 Newest Pages / Hot Pages 由 `[[module ListPages]]` 生成，所以会显示**测试站自己的**页面（如果 rating/tag 不满足条件则为空），不再显示英文站的静态列表。
- 原生版 footer 许可框的引用文字为英文 Main 的静态引用，不是英文站上的 ListPages 动态引用（后端源码未提供）。
- 其余首页模块、字体、图片、三丈宣覆盖与静态版一致。

## 测试站实际状态（2027-01-03）

- 已在 `site-cn-615-test.wikidot.com` 写入上述页面（2027-01-03 完成，包括 `sanzhangxuan-conflict-test` 的停用改版、`fragment:front-page-event` 新建），并把旧故事页 `scp-int-translation-hub` 改造成新版式。
- 更新已有页面时，**旧 615 源码没有删除**：全部保留在页面末尾的 `[[html]]` + `<!-- ... -->` 注释区，渲染时由 Wikidot 放进隐藏的 HTML block iframe。
- `start` 的旧 615 源码里含 `[[include ...]]`；为防止 Wikidot 在 HTML 框内继续解析旧 include，已在保留区把所有 `[[` 的中间加入零宽空格（U+200B）。旧代码仍完整存在，但如需重新启用需去掉这些零宽字符。
- `component:theme` 的旧 70KB 主题源码保留在 HTML 注释中；`/component:theme/code/1` 现在返回新的 `@import`，旧主题仍可通过 `/component:theme/code/2` 取到。
- 更新已有 fragment 时，旧 fragment 源码保留在各页末尾；新 fragment 引入的旧代码块会成为隐藏 iframe，不参与页面样式计算。
- 旧顶栏/侧栏源码保留在 `nav:top` / `nav:side` 页尾 HTML 注释区（渲染为隐藏 iframe）；已实测首页 `<style>` 不再出现 `hide-ios`、`adminbright`、`interwiki`，旧 CSS 只在隐藏 iframe 内部。
- 旧故事页源码保留在 `scp-int-translation-hub` 页尾 HTML 注释区；新页面只加载新主题，旧 5KB 内联 CSS 与 activity-marker include 不再运行。
- `component:license-box` 已改为纯 Wiki 段落（不再出现转义 `<p>`）；`license-box-end` 原始文件混入的页脚文本已去掉。
- 测试站实测：`/start` 只出现 1 个 `u-fp-opener`，没有 `winter-contest-banner`、`.grid`、`.newsbox`、`alertbar` 等旧类名；旧 615 内容以新版式模块显示（中文警告头、欢迎横幅图、精选、艺术题注、两条新闻、INT）。
- 顶栏/侧栏已迁回旧 615 中文内容；`/start` 上英文 `About`/`Community`/`Resources`/`Getting Started` 等旧英文导航已消失，`#top-bar`/`#side-bar` 显示旧中文菜单。
- 首页侧栏显示方式：`start` 已注释停用 `component:toggle-sidebar`，不再加载 `toggle-sidebar.css`；侧栏默认展开、保留背景，与 `sanzhangxuan-conflict-test` 的 `#side-bar` 一致（不再默认收起/无背景浮层）。
- 旧导航链接到的站内目标页中，只有故事页带页面级内联 CSS，已迁移；其余页面现已在新主题下（部分页面有内容级 inline `style`）。
- 旧首页 6 个 `fragment:front-page-*` 中：header / features / artist / news-bulletin / international-branches 已回迁旧中文内容；gridcode 保持新版式 CSS（旧 CSS 不带入）。旧中文源码保留在各页 HTML 注释里。
- 顶部两条声明横幅已按需求在 `start` 中整段注释停用；其余新布局独有模块（Read/Discover、Gateway、Wanderers、license-box）按用户选择保持英文原样。
- 首页样式块：438（主题）、1429（声明条 CSS，横幅已注释但 CSS 仍保留）、35472（u-fp 首页布局）、204（event banner）、13742（Wanderers）、2698（INT）、103（调色覆盖）；`toggle-sidebar`、`hide-ios`/`adminbright`/`interwiki` 和旧首页 CSS 均不加载。
- 旧源码保留：`start` 及 6 个旧 fragment 的旧源码仍在隐藏 HTML block iframe 中；新页面样式只来自新版式。

### 关于动态列表

- Newest Pages 由测试站 `[[module ListPages]]` 生成，所以显示测试站自己的最近页面（如 `Sanzhangxuan Conflict Test`、`临江仙·忆旧` 等）。
- Hot Pages 沿用英文站条件 `rating=">=50"`，测试站暂无满足条件的页面，因此列表为空；这是测试站内容/评分状态造成，不是模块损坏。可增加评分、调整 `fragment:front-page-discover` 里的过滤器或先保留为空。

### 关于 license-box

- 英文 `component:license-box-backend` 原始源码不在本次下载中，因此本地 license-box 的前端是根据英文首页当前渲染结果重建的；引用行是英文 Main 的静态引用。

### 关于 `sanzhangxuan-conflict-test`

- 旧冲突测试页已停用：页首保留说明与主页/主题/导航链接；旧内容与旧 `@import` 全部保留在页尾 HTML 注释中（`[[` 已加零宽字符防止解析）。
- 实测该页不再加载旧的 `css/sigma.min.css`，也不渲染旧首页内容。
