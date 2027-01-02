# 测试站原生页面（Wikidot 源码）

这是当前测试站实际使用的页面来源（英文站当前 `main` + 原生 `[[include]]` 结构 + 本地化资源）。

## 写入顺序（避免中途破版）

1. 先建 11 个新页面：7 个 `fragment:front-page-*`、`fragment:wl-front-page-box`、`component:toggle-sidebar`、`component:license-box`、`component:license-box-end`。
2. 再更新 `component:theme`、`nav:top`、`nav:side`。
3. 然后更新 `start`（主页）。
4. 最后把 `sanzhangxuan-conflict-test` 改成停用说明（可选）。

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
- `nav-top.wiki` / `nav-side.wiki` = 英文原始导航；`nav:side` 的 logo/黑色遮罩/`adminbright` CSS 图片本地化；移除 `:scp-wiki:nav:interwiki` 与 `:scp-wiki:component:interwiki-style` 两个跨站 include；站内链接改为英文站绝对 URL（`Main` 保留测试站根路径）。
- `component-theme.wiki` = 只载入 `en/css/sanzhangxuan-en.css`（英文当前 Sigma-10 + 三丈宣覆盖层）。

## 与静态回退版的差异

- 原生版的 Newest Pages / Hot Pages 由 `[[module ListPages]]` 生成，所以会显示**测试站自己的**页面（如果 rating/tag 不满足条件则为空），不再显示英文站的静态列表。
- 原生版 footer 许可框的引用文字为英文 Main 的静态引用，不是英文站上的 ListPages 动态引用（后端源码未提供）。
- 其余首页模块、字体、图片、三丈宣覆盖与静态版一致。
