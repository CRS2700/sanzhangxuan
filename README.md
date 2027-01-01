# 三丈宣 · SCP Wiki Sigma-10 主题（Site-CN-615）

Source repository structure follows [`scpwiki/sigma`](https://github.com/scpwiki/sigma). 本仓库在 Sigma-10 的基础上进行 Site-CN-615 “三丈宣”本地化改造：宣纸底纹、朱砂色边框、磨砂透明框、仿宋正文字体、等线边栏字体和 24 种中文字体样例等。

## 仓库结构

```
sigma.css                  # 完整主题（Sigma-10 本地化基线 + 三丈宣皮肤覆盖层）
build.sh                   # 复制 fonts/images、压缩 sigma.css、包含 demo/
fonts/                     # Sans Normalcy、RedactRect、ITC Bauhaus Demi
images/                    # 宣纸底纹、徽记、头像、面板/警告底图、Sigma 默认图
demo/                      # 可在浏览器直接打开的 Sigma-10 全模块测试页
.github/workflows/deploy.yaml  # push main 自动构建并发布到 GitHub Pages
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

推送到 `main` 后，GitHub Actions 自动部署；Pages 源使用 GitHub Actions。部署后：

- 测试页：https://crs2700.github.io/sanzhangxuan/demo/
- 压缩 CSS：https://crs2700.github.io/sanzhangxuan/css/sigma.min.css
- 完整 CSS：https://crs2700.github.io/sanzhangxuan/css/sigma.css

## 在 Wikidot / SCP Wiki 使用

在站点的 `theme:site` 或 `component:theme` 页面中只放一个加载器：

```text
[[code type="css"]]
@import url("https://crs2700.github.io/sanzhangxuan/css/sigma.min.css");
[[/code]]
```

然后把主题设置中的 External URL 指向该页面的 code 视图（例如 `https://你的站点.wdfiles.com/local--code/theme:site/1`），或在页面自己的 CSS 中 `@import`。

CSS 内字体/背景使用 `../fonts/`、`../images/` 相对路径；部署在 GitHub Pages 的 `css/` 目录下时可正常解析，不依赖 `cdn.scpwiki.com`。

## 说明

- `sigma.css` 的基线部分来自 `sigma10/3zxp.css` 的本地资源化副本（只移除了远程 @import 并本地化资源路径），视觉覆盖在文件后半部分（第 1～23 节）。
- `demo/` 保留本地开发版的三张样式表结构，可直接在 Dreamweaver 或浏览器中实时编辑。
- 字体文件授权见 `fonts/README.md`；主题部分沿用 Sigma 的 CC BY-SA 3.0。
