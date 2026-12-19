# 于博 · Bo Yu

[个人主页](https://bo-yu151.github.io/) · [在线简历](https://bo-yu151.github.io/resume.html) · [一页简历 PDF](https://bo-yu151.github.io/files/CV/Bo_Yu_CV.pdf) · [详细版 PDF](https://bo-yu151.github.io/output/pdf/Bo-Yu.pdf)

[English homepage](https://bo-yu151.github.io/en.html) · [Résumé](https://bo-yu151.github.io/resume-en.html) · [PDF](https://bo-yu151.github.io/output/pdf/Bo-Yu-EN.pdf)

GitHub Pages 从 `main` 分支的 `docs/` 目录发布纯静态页面。页面无第三方脚本、统计或外部字体。

## 内容更新

1. 编辑 `src/profile.mjs` 的中文内容和 `src/profile.en.mjs` 的英文内容。项目顺序、技术栈、游戏地址和项目 ID 以中文源文件为准。两种语言共用项目 ID，切换语言和分享链接时都能定位到同一项目。
2. 在仓库根目录运行 `node src/build.mjs` 生成两种语言的主页和在线简历。直接打开 `docs/index.html` 或 `docs/en.html` 即可预览。
3. 使用已安装的 Chrome 和 Playwright 运行 `node src/pdf.cjs` 导出中英文 PDF。首次使用可运行 `npm install --no-save --no-package-lock playwright`。导出后核对三页 A4 中的字体与分页。
4. 将源文件和生成的 `docs/` 一起提交到 `main`。

## 项目演示

主页的交互在 `docs/demos.js` 和 `docs/demos.css` 中，公开截图和录屏在 `docs/media/`。更换视频后要同步更新章节时间、封面和两种语言的说明。截图和录屏保留产品原始界面。浏览器在访客选择章节或播放时才请求视频，切换项目会暂停播放。

- 牧羊犬的实战片段剪自同一局，战术机库和四局推演分别展示预演与独立模拟结果。
- Holmes 先展示深色旧版画布的完整讲解，再提供新版卡片追问演示和五张界面截图。两段视频均使用 MiniMax 男主持人配音，中文字幕按语音分句显示，英文站默认启用同名 `.en.vtt` 字幕。更新录屏时按实际显示时间保留上一帧，尤其要检查停顿处的字幕、画面和讲解是否同步。
- 接龙拍卖场展示《挥金如土》的正式网址 `https://holmesagent.com/`，可复制到浏览器地址栏打开。游戏服务器会拒绝从其他站点直接跳转。配有 9 张原版截图，其中接词、估价、拍卖记录和结算来自同一场五轮单人挑战。
- 安全智能体词鉴 WARD 的独立子页使用 `#ward`，与接龙拍卖场共用主标签。6 张新版值班室截图展示示例词库、人工决定、巡检与模拟服务告警，不连接实际管理后台。
- Muse 只展示黑胶点唱机。42 秒录屏来自同一次三轮交互，使用示例曲库，智能体实际选曲，播放使用占位音频，成片静音并压缩了等待时间。主页展示完整视频及两张可放大的截图。更换录屏时同步更新主页和交互作品预览。
- 链上追踪智能体保留原有 `#xblockflow` 锚点，便于访问旧链接。

页面结构与排版参考 [龙万洲的个人主页](https://champlong29.github.io/)。头像使用简历中的原始照片，显示范围由 CSS 控制。

## 主页预览

[设计对比](https://bo-yu151.github.io/preview/) 收录个人简介、交互作品、研究笔记三种布局。预览页位于 `docs/preview/`，直接编辑静态文件即可。三版共用正式站的头像、项目素材和公开简历。修改内容后，请核对相应预览页和对比页缩略图。`noindex` 用于减少搜索收录，任何拿到链接的人都能访问。
