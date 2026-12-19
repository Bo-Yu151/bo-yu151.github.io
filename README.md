# 于博 · Bo Yu

[个人主页](https://bo-yu151.github.io/) · [在线简历](https://bo-yu151.github.io/resume.html) · [PDF](https://bo-yu151.github.io/output/pdf/Bo-Yu.pdf)

GitHub Pages 从 `main` 分支的 `docs/` 目录发布纯静态页面。页面无第三方脚本、统计或外部字体。

## 内容更新

1. 编辑 `src/profile.mjs` 中的公开简介、教育背景、实习和项目。项目的 `id` 对应分享网址中的片段，请保留已有 ID。
2. 在仓库根目录运行 `node src/build.mjs` 生成主页和在线简历。直接打开 `docs/index.html` 即可预览。
3. 使用已安装的 Chrome 和 Playwright 运行 `node src/pdf.cjs` 导出 PDF。首次使用可运行 `npm install --no-save --no-package-lock playwright`。导出后核对两页 A4 中的字体与分页。
4. 将源文件和生成的 `docs/` 一起提交到 `main`。

页面结构与排版参考 [龙万洲的个人主页](https://champlong29.github.io/)。头像使用 AI 生成的原创插画。
