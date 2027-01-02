# 测试站原生页面（Wikidot 源码）

这是当前测试站实际使用的页面来源（英文站当前 `main` + 原生 `[[include]]` 结构 + 本地化资源）。

## 写入顺序（避免中途破版）

1. 先建 11 个新页面：7 个 `fragment:front-page-*`、`fragment:wl-front-page-box`、`component:toggle-sidebar`、`component:license-box`、`component:license-box-end`。
2. 再更新 `component:theme`、`nav:top`、`nav:side`。
3. 然后更新 `start`（主页）。
4. 最后把 `sanzhangxuan-conflict-test` 改成停用说明（可选）。
5. 可选：把旧故事页 `scp-int-translation-hub` 改造成新版式（源码见 `scp-int-translation-hub.wiki`；旧源码保留在页尾 HTML 注释）。

## 页面清单

见 [pages.json](pages.json)（`page` / `file` / `title` / `mode`）。

## 与英文原站的对应

- `start.wiki` = 英文 `main` 源码，改为本地 `[[include]]`；
  - 首页 fragment 图片、Wanderers logo、feature 艺术图、隐藏缩略图改为 GitHub Pages 本地资源；
  - 四个 feature 链接改为英文站绝对 URL；
  - 许可区的 `[[[theme:site]]]` 等改为英文站链接；
  - 末尾追加 `front-page-overrides.css` 的导入，让三丈宣调色覆盖最后加载。
- `fragment-front-page-gridcode.wiki` = 英文 `fragment:front-page-gridcode`（`[[module CSS]]` 原样，36521 字符）。
  - CSS 中的 `#u-fp-*` 与 Wikidot 自动给自定义 `id` 加 `u-` 前缀的行为匹配（测试站旧 `nav:side` 的 `sb_scp` 也渲染成 `u-sb_scp`）。
- `fragment-front-page-header/features/artist-showcase/news-bulletin/discover.wiki` = 英文原始 fragment；站内链接已转成英文站绝对 URL；`news-bulletin` 复制时混入的页脚文本已去掉。
- `fragment-front-page-international-branches.wiki` = 英文原始 fragment；17 个 logo 全部改到 `en/assets/`。
- `fragment-wl-front-page-box.wiki` = 英文原始 Wanderers 模板（保留 `css=--` / `div=--` 的原始条件结构）；3 张背景图与 logo 本地化；字体 @import 保留外链。
- `component-toggle-sidebar.wiki` = 英文原始组件；`[[module CSS]]` 的 `@import` 改到 `en/css/toggle-sidebar.css`。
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

- 已在 `site-cn-615-test.wikidot.com` 写入上述 16 个页面（2027-01-03 完成，包括 `sanzhangxuan-conflict-test` 的停用改版），并把旧故事页 `scp-int-translation-hub` 改造成新版式。
- 更新已有页面时，**旧 615 源码没有删除**：全部保留在页面末尾的 `[[html]]` + `<!-- ... -->` 注释区，渲染时由 Wikidot 放进隐藏的 HTML block iframe。
- `start` 的旧 615 源码里含 `[[include ...]]`；为防止 Wikidot 在 HTML 框内继续解析旧 include，已在保留区把所有 `[[` 的中间加入零宽空格（U+200B）。旧代码仍完整存在，但如需重新启用需去掉这些零宽字符。
- `component:theme` 的旧 70KB 主题源码保留在 HTML 注释中；`/component:theme/code/1` 现在返回新的 `@import`，旧主题仍可通过 `/component:theme/code/2` 取到。
- 更新已有 fragment 时，旧 fragment 源码保留在各页末尾；新 fragment 引入的旧代码块会成为隐藏 iframe，不参与页面样式计算。
- 旧顶栏/侧栏源码保留在 `nav:top` / `nav:side` 页尾 HTML 注释区（渲染为隐藏 iframe）；已实测首页 `<style>` 不再出现 `hide-ios`、`adminbright`、`interwiki`，旧 CSS 只在隐藏 iframe 内部。
- 旧故事页源码保留在 `scp-int-translation-hub` 页尾 HTML 注释区；新页面只加载新主题，旧 5KB 内联 CSS 与 activity-marker include 不再运行。
- `component:license-box` 已改为纯 Wiki 段落（不再出现转义 `<p>`）；`license-box-end` 原始文件混入的页脚文本已去掉。
- 测试站实测：`/start` 只出现 1 个 `u-fp-opener`，没有 `winter-contest-banner`、`.grid`、`.newsbox`、旧中文新闻；首页 26 个 `<img>` 全部为 GitHub Pages 本地图；仅保留字体外部依赖。
- 顶栏/侧栏已迁回旧 615 中文内容；`/start` 上英文 `About`/`Community`/`Resources`/`Getting Started` 等旧英文导航已消失，`#top-bar`/`#side-bar` 显示旧中文菜单。
- 旧导航链接到的站内目标页中，只有故事页带页面级内联 CSS，已迁移；其余页面现已在新主题下（部分页面有内容级 inline `style`）。旧首页的 6 个 `fragment:front-page-*` 仍为新版式英文内容；旧中文源码保留在各页 HTML 注释里，如需迁回旧首页中文内容需另行确认。

### 关于动态列表

- Newest Pages 由测试站 `[[module ListPages]]` 生成，所以显示测试站自己的最近页面（如 `Sanzhangxuan Conflict Test`、`临江仙·忆旧` 等）。
- Hot Pages 沿用英文站条件 `rating=">=50"`，测试站暂无满足条件的页面，因此列表为空；这是测试站内容/评分状态造成，不是模块损坏。可增加评分、调整 `fragment:front-page-discover` 里的过滤器或先保留为空。

### 关于 license-box

- 英文 `component:license-box-backend` 原始源码不在本次下载中，因此本地 license-box 的前端是根据英文首页当前渲染结果重建的；引用行是英文 Main 的静态引用。

### 关于 `sanzhangxuan-conflict-test`

- 旧冲突测试页已停用：页首保留说明与主页/主题/导航链接；旧内容与旧 `@import` 全部保留在页尾 HTML 注释中（`[[` 已加零宽字符防止解析）。
- 实测该页不再加载旧的 `css/sigma.min.css`，也不渲染旧首页内容。
