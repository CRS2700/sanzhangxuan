# 三丈宣 · SCP Wiki Sigma-10 主题（Site-CN-615）

Source repository structure follows [`scpwiki/sigma`](https://github.com/scpwiki/sigma). 本仓库在 Sigma-10 的基础上进行 Site-CN-615 “三丈宣”本地化改造：宣纸底纹、朱砂色边框、磨砂透明框、仿宋正文字体、等线边栏字体和 24 种中文字体样例等。

> **临时状态：Public + GitHub Pages，仅用于在私有 Wikidot 测试站做冲突测试。** 测试完成后可改回 Private 并 Unpublish Pages。

## 仓库结构

```
sigma.css                  # 完整主题（Sigma-10 本地化基线 + 三丈宣皮肤覆盖层）
build.sh                   # 复制 fonts/images、压缩 sigma.css、包含 demo/
fonts/                     # Sans Normalcy、RedactRect、ITC Bauhaus Demi
images/                    # 宣纸底纹、徽记、头像、面板/警告底图、Sigma 默认图
demo/                      # 可在浏览器直接打开的 Sigma-10 全模块测试页
.github/workflows/deploy.yaml  # push main 构建并发布到 GitHub Pages
package.json / package-lock.json
```

## 本地构建

```bash
npm ci
npm run build
```

产物：`dist/css/sigma.min.css`、`dist/css/sigma.css`、`dist/fonts/`、`dist/images/`、`dist/demo/`。

不构建也可以直接打开 `demo/index.html` 查看本地交互测试页（它使用 `demo/` 内部的本地 CSS 与资源）。

## GitHub Pages

推送到 `main` 后自动部署，部署后：

- 测试页：https://crs2700.github.io/sanzhangxuan/demo/
- 压缩 CSS：https://crs2700.github.io/sanzhangxuan/css/sigma.min.css
- 完整 CSS：https://crs2700.github.io/sanzhangxuan/css/sigma.css

## 在 Wikidot 中测试（不改原主题）

可在单个 Wikidot 页面里用页面级 CSS 模块叠加本主题，而不改站点的原主题与 `component:theme`：

```text
[[module CSS]]
@import url("https://crs2700.github.io/sanzhangxuan/css/sigma.min.css");
[[/module]]
```

CSS 内字体/背景使用 `../fonts/`、`../images/` 相对路径，在 GitHub Pages 的 `css/` 目录下可正常解析。

## 说明

- `sigma.css` 的基线部分来自 `sigma10/3zxp.css` 的本地资源化副本（只移除了远程 @import 并本地化资源路径），视觉覆盖在文件后半部分（第 1～24 节）。
- **移动端侧栏（第 24 节，≤767px 单独生效）**：恢复 Sigma-10 的 `#side-bar:target` off-canvas 抽屉（默认 `left:-25rem`，点「≡」展开，点遮罩回 `#_` 收起）；抽屉容器使用与页面相同的**不透明宣纸背景**，各侧栏框内透明透出这层页面背景，不再透出正文；`height:100dvh` + `box-sizing:border-box` + `overflow-y:auto` 让内容不超出屏幕且可上下滚动。遮罩 `.close-menu` 限定在抽屉右侧 `left:15rem` 的页面区域（保留 `rgba(0,0,0,.3)` 压暗），不再遮住并压暗抽屉本身；点右侧空白仍可收起。抽屉最右侧新增 1px 朱砂边（`border-right: 1px solid var(--szx-cinnabar)`）；抽屉宣纸背景改为 `background-attachment: local, local`，在抽屉内部滚动时纸纹随文字一起移动。桌面端（≥768px）侧栏的透明/磨砂不受影响；桌面端侧栏定位已按方案 4 改为浮动（见下）。
- **站点外壳微调（第 25 节）**：实际站点侧栏“管理专用”与“授权”块带内联 `background-color`（`#fff0f0` / `#ffffff`），已用 `!important` 覆盖为管理专用 `rgba(255, 21, 21, 0.05)`（5%，几乎透明、带一点点红）、授权全透明。页脚 `#footer`（“基于 Wikidot.com”）背景透明且取消 `backdrop-filter` 磨砂；桌面端页脚宽度与左边界改为与 `#main-content` 正文栏一致（左 16.5rem、右 1.25rem），不再横跨压住侧栏授权块。
- **背景铺满与滚动（方案 4，2027-01-02 确认）**：桌面端（≥768px）`#side-bar` 改为 `position: relative; float: left; margin: .6rem 0 0 1.25rem`，`#content-wrap` 改为 `display: flow-root`，让超长侧栏参与页面高度（页脚会顺延到侧栏结束之后）；`body` 纸纹改为 `background-attachment: scroll`、`background-size: auto 100vh`、`background-repeat: repeat`，随页面滚动并平铺到整页底部；`html` 底色改为 `#e8ddc6`。这套平铺滚动背景**对所有宽度生效**：手机端与桌面窄窗（<768px）也使用 `background-attachment: scroll` + `auto 100vh` + `repeat`，不再用 `fixed cover`；仅侧栏的 `float` / `flow-root` 布局是 ≥768px 单独生效。手机端抽屉背景也同步改为 `scroll` 平铺（`auto 100vh` + `repeat`），避免 iOS 等移动浏览器对 `background-attachment: fixed` 支持不稳定造成的缩放、横向压缩与纹理发糊；`auto 100vh` 保持 1920:1080 宽高比，不会拉伸变形。**为什么能一直铺**：`repeat` 把 1920×1080 的宣纸图不断平铺，`auto 100vh` 让每块高度等于视口高，背景随页面滚动。**为什么看不见接缝**：纸纹本身是低对比度、均匀的纸面纹理，图像左右/上下边缘的色差很小（实测约 1.5–3.6/通道，接近典型相邻列/行 0.7–3.8），加上暖色渐变叠加，所以接缝不明显；它不是严格无缝素材，若贴近细看可能在每 100vh 处看到极淡的横向纹理变化。想让接缝更不显眼，可选：① 把 1920×1080 宣纸图做成真正无缝的平铺图（边缘交叉淡化 / 镜像）；② 减少平铺次数（把 `auto 100vh` 改成更大的高度或换更大的无缝底图）；③ 整页只铺一张 `cover` 大图（没有平铺接缝，但会被放大、文件更大）；④ 用 SVG `feTurbulence` / Canvas 等程序生成的纸纹（天然无缝，但观感/性能会变）；⑤ 降低纹理对比度或叠加遮罩（会牺牲纹理清晰度）。
- **缓存提示**：GitHub Pages 的 CSS 有约 10 分钟浏览器缓存；在 Wikidot 里测试新版本时，可在 `@import` 地址后加 `?v=版本号` 立即生效。
- `demo/` 保留本地开发版的三张样式表结构。
- 字体文件授权见 `fonts/README.md`；主题部分沿用 Sigma 的 CC BY-SA 3.0。

- **上下镜像交替（第 26 节，2027-01-02 确认）**：新增 `images/xuanzhi-mirror-paper.png`（1920×1080，原宣纸图的垂直翻转）。`body` 平铺原图，`body::after` 叠加镜像图并用 `mask-image` 按每 100vh 交替显示（偶数带原图、奇数带镜像图）；接缝处两张图是同一行纹理，因此不跳变。桌面与手机均生效，带 `-webkit-` 前缀。

---

---

## 英文站当前系统本地化版（2027-01-03）

`en/` 目录是“英文站当前 Sigma-10 + 英文首页模块 + 三丈宣皮肤”的本地化版本：

- 主题：`en/css/sanzhangxuan-en.css`（英文站当前 Sigma-10 基线 + 三丈宣覆盖层）
- 首页原生源码：`en/wikidot/native/`（英文 `main` + 7 个 fragment + Wanderers + license-box + toggle-sidebar + 导航）
- 静态回退：`en/wikidot/static/` + `en/css/front-page.css`
- 资源：`en/assets/`；发布地址：`https://crs2700.github.io/sanzhangxuan/en/…`

构建时 `build.sh` 会把 `en/` 复制到 `dist/en/`，并把 `fonts/`、`images/` 复制到 `dist/en/` 下供 CSS 相对路径使用。使用方式与限制见 [en/README.md](en/README.md)，页面清单见 [en/wikidot/native/pages.json](en/wikidot/native/pages.json)。
