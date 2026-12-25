# BB-Spec 任务进度
<!-- bb-spec:progress:1 -->

| 时间 (UTC) | 步骤 | 事件 | 证据或说明 |
|---|---|---|---|
| 2026-12-25 06:10:45 | - | goal | 建立可长期维护的 AI 游戏 Demo 作品集，把现有三个项目整理到独立 GitHub 仓库，并通过 GitHub Pages 公开试玩入口。 |
| 2026-12-25 06:10:45 | - | branch | bb-spec/2026-12-25.arcade |
| 2026-12-25 06:10:45 | 01-collection | add | 01-collection |
| 2026-12-25 06:10:45 | 02-gallery | add | 02-gallery |
| 2026-12-25 06:10:45 | 03-pages | add | 03-pages |
| 2026-12-25 06:15:02 | 01-collection | red | node --test tests/catalog.test.mjs 已核对三款真实游戏。直接解析 JSON 时，新游戏没有按日期排在首位，空清单、异常链接和缺失图片未被拒绝，共四组断言失败。 |
| 2026-12-25 06:16:34 | 01-collection | green | node --test tests/catalog.test.mjs 的五组检查通过，覆盖真实资料、添加游戏的顺序、单款回退、无效日期、危险链接、重复标识和目录外素材。 |
| 2026-12-25 06:16:34 | 01-collection | files | {"games.json": "965e5e64e7d472a510ddd43809b28122b2187310e5a0e445bb1c508a7a0b287f", "scripts/catalog.mjs": "20a485dda17ee82d62a9e1d6d69cef87125088365d6f7287bce809c4ba60bb7e", "tests/catalog.test.mjs": "c31c04cf9e052bfdd32f2094a8c85c16c99ff7ff182a34fa6abb45d3bf9fff6d"} |
| 2026-12-25 06:16:34 | 01-collection | review | 三个线上入口返回 HTML，源码仓库默认分支均含对应的 index.html。图片来自对应游戏项目和单人实机画面，未引入本机配置或其他游戏。 |
| 2026-12-25 06:16:34 | 02-gallery | red | 仅有初步试玩链接时，渲染测试的源码和档案入口、第四款自动扩展、标题安全显示三组断言均未满足。 |
| 2026-12-25 06:16:34 | 03-pages | baseline | 仓库起始时只有初始化说明。发布声明用工作流解析、干净目录重建、子路径检查和实际部署结果验收。 |
| 2026-12-25 06:36:09 | 01-collection | reopen | 新增游戏排在首位时，排序和缺省大图的测试样本会受新记录影响，需让验证与真实清单顺序无关。 |
| 2026-12-25 06:36:09 | 01-collection | red | 在临时副本顶部增加日期为 2027-01-30 的卡牌游戏，原有的日期排序样本得到 card-tide 而非 new-game。正文含引号、&amp; 或查询参数时另有两组页面断言失败。 |
| 2026-12-25 06:37:15 | 01-collection | green | 三款实际数据及新增记录副本均通过清单测试，正确识别日期、错误网址、重复标识和图片路径。 |
| 2026-12-25 06:37:15 | 01-collection | files | {"games.json": "965e5e64e7d472a510ddd43809b28122b2187310e5a0e445bb1c508a7a0b287f", "scripts/catalog.mjs": "22e8913875de0951d136e96b9e9a3a21ec792616f6ff3ac2bb8856793c517899", "tests/catalog.test.mjs": "2bf158a681e44038ab15356281427dccded7f53d6186fca8f4fc6e036d340912"} |
| 2026-12-25 06:37:15 | 01-collection | review | 核对当前记录和三个游戏的公开主页、仓库、素材来源。确认条目顺序、大图选填以及带参数地址的独立用例。 |
| 2026-12-25 06:37:15 | 02-gallery | green | 九项本地自动验证通过。隔离无窗口 chrome-devtools 在 30 组屏幕尺寸完成切换及卡片检查，7 组弹窗无溢出。三款直达档案、分类、键盘、触屏事件和历史导航通过。 |
| 2026-12-25 06:37:15 | 02-gallery | files | {"scripts/render.mjs": "8d5bbfb6ac9b0fe970c2eabd612e30ae7b54c07eaac51d8cd5399c0fa5c3b36e", "site/app.js": "689c86f38f55e6c7058bf1877a4691fd1c9968dd4694e80b16ad72720ea1bd4f", "site/layout.html": "4157f28ebfab5aa76b9052bf7c0e63d616e6ac0796eca203e849f221c72617be", "site/mark.svg": "cd5587d9c5707a0d38fee5e5b2b69072be9964ff82b586a079d66654d7cfb92c", "site/style.css": "8fea3f1c8b0bf85831585cab1af3c59bcba3e003cb2017837a552b0186da730a", "tests/site.test.mjs": "79bcf538491e353eea8838cda2041a2bad89f60b6d3f4eab70982f256653416c"} |
| 2026-12-25 06:37:16 | 02-gallery | review | 已看过桌面、平板和窄屏实际截图，对照重测过切换前后的高度和焦点。验证复制成功和不可用时的备用链接，控制台无错误或警告。 |
| 2026-12-25 06:41:43 | 03-pages | green | 干净目录使用 Node.js 26 通过全部 9 项测试。构建输出的 12 个文件与本地预览逐字节一致。工作流解析通过，四项官方操作的提交已核对，PR 仅检查，部署权限限定在发布任务。 |
| 2026-12-25 06:41:43 | 03-pages | files | {".github/workflows/check.yml": "6ca5495e82d151935374681a64ed8dcdb62e40c2e542d09f4332390b05d93b0c", ".github/workflows/pages.yml": "a83e6090bda72b50ecd90d366c6a8b649e7d3a5cae780ee219715ba646f5d525", ".gitignore": "00148bf6d5966ee5cd2ad91fa3f5d65b7eacf097eb39919429fd9cab32061e6d", "README.md": "f6dc00be7b193078a35ca03c78293a9a5a25459525067dfc121a4090b824d474", "docs/arcade.webp": "7bb0b38782a81b37e4574874fa4337e5c20bc632698a813fc60c1d9f011b0146", "media/garden-dawn.png": "ba19623251bd3316cd5da9e8617513b84e5512cf8c2429ba573e4246ef3521d1", "media/garden-night.png": "0d1316ad2648df0458ec801f7c4e325f150db0859eefdb23033f69e74d4f1eb6", "media/garden-play.png": "4f60842815cb177d18b970655780b5a277bedb38ddc4725ab0b0aa64719d4894", "media/tideline-harbor.webp": "45ca56525d46ce2ec367847117a5b9fdbec8f07459fde92e64760d87d618a576", "media/tideline-play.webp": "cb0de333d226c96a90b5fe6792cf67135f8de06fef9b0efd185c2b51aabb616f", "media/tideline-sunset.webp": "1a1299b4c8220bfc64a734a396a5d37b9067cd3c1bf2d973e086728ea660ceb7", "media/voxel-hill.webp": "ab7d8b59e27424c6167f14918e4ba49e13344a534359e1231716a5770fac239e", "media/voxel-play.webp": "508d4786761ce5e55d3cd27daae61a23f748b3744def49b6990e6b32e0df4420", "scripts/build.mjs": "296e17701492df3155884dd67e56000823b039f768cca778bc7b335b44b74177", "tests/build.test.mjs": "d497049dcca689c4c07862e860af3770b1fd12a612533c874c79d9509f3f18c4"} |
| 2026-12-25 06:41:43 | 03-pages | review | 匿名访问三款游戏、各自仓库和作品集仓库均返回 200。复核子路径、文档链接、静态资源、16 个图标及重复标识。独立副本模拟 12 款游戏，在 8 种尺寸通过切换和筛选，禁用脚本可直达档案。 |
| 2026-12-25 06:41:43 | 03-pages | blocked | 等待用户对收录范围、首次推送理解检查和 PR 范围的答复。按确认结果核对验收、推送工作分支，再检查线上部署。 |
| 2026-12-25 07:18:56 | 03-pages | resume | 已收到单清单方案和交付范围确认。按用户授权跳过理解检查、完成测试、开 PR 待审并验证线上入口。 |
| 2026-12-25 07:27:17 | - | finish | 回归 Node.js 26 在干净目录检查脚本并运行 9 项自动测试，全部通过。两份工作流解析通过，12 个发布文件逐个比对一致。 / 验收 隔离无窗口 chrome-devtools 复核 30 组视口、3 个分享链接、键盘和触屏操作。独立副本扩展到 12 款游戏，3 个实际试玩和源码均可匿名访问。远端上线在推送后单独验证。 / 文档 README 说明 games.json 收录、预览与发布。OVERVIEW、TECH 和进度文件记录选项、诊断和验证结果。 |
