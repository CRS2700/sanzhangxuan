# 三丈宣 · SCP Wiki Sigma-10 主题（Site-CN-615）

Source repository structure follows [`scpwiki/sigma`](https://github.com/scpwiki/sigma). 本仓库在 Sigma-10 的基础上进行 Site-CN-615 “三丈宣”本地化改造：宣纸底纹、朱砂色边框、磨砂透明框、仿宋正文字体、等线边栏字体和 24 种中文字体样例等。

> **本仓库为 Private，不公开发布。** 推送到 `main` 只会运行 `.github/workflows/build.yaml` 做构建校验，不会部署到 GitHub Pages。

## 仓库结构

```
sigma.css                  # 完整主题（Sigma-10 本地化基线 + 三丈宣皮肤覆盖层）
build.sh                   # 复制 fonts/images、压缩 sigma.css、包含 demo/
fonts/                     # Sans Normalcy、RedactRect、ITC Bauhaus Demi
images/                    # 宣纸底纹、徽记、头像、面板/警告底图、Sigma 默认图
demo/                      # 可在浏览器直接打开的 Sigma-10 全模块测试页
.github/workflows/build.yaml   # push main 自动构建校验（不发布 Pages）
package.json / package-lock.json
```

## 本地构建

```bash
npm ci
npm run build
```

产物：`dist/css/sigma.min.css`、`dist/css/sigma.css`、`dist/fonts/`、`dist/images/`、`dist/demo/`。

不构建也可以直接打开 `demo/index.html` 查看本地交互测试页（它使用 `demo/` 内部的本地 CSS 与资源）。

## 在 Wikidot / SCP Wiki 使用

将构建后的 `dist/css/sigma.min.css`（连同 `fonts/`、`images/`）部署到自己的可访问静态地址后，在站点的 `theme:site` 或 `component:theme` 页面中放加载器：

```text
[[code type="css"]]
@import url("https://你的静态地址/css/sigma.min.css");
[[/code]]
```

CSS 内字体/背景使用 `../fonts/`、`../images/` 相对路径；部署在静态站的 `css/` 目录下时可正常解析。

## 说明

- `sigma.css` 的基线部分来自 `sigma10/3zxp.css` 的本地资源化副本（只移除了远程 @import 并本地化资源路径），视觉覆盖在文件后半部分（第 1～23 节）。
- `demo/` 保留本地开发版的三张样式表结构，可直接在 Dreamweaver 或浏览器中实时编辑。
- 字体文件授权见 `fonts/README.md`；主题部分沿用 Sigma 的 CC BY-SA 3.0。
