PrevisWorld — v10 / 2026-11-26

本次更新（2026-11-26）
- 三等级白模／生成视频案例中删除重复的 Translucent gel flow，保留 Viscous pouring。
- 首页 3D previsualization 案例中删除 Eight dancers change formation。
- Explore 的 3D previsualizations 中，将 Eight-dancer routine 替换为 Spiral card cascade。
- 新案例提供原始参考视频与八个 Agent 各自的 L1–L3 白模，完整保留 25 秒、30 fps 的时间轴。
- 新案例的任务概述、等级说明和示例 L3 checkpoints 均依据对应案例资料更新。
- 保留 v9 首页 4K 视频、现有排版、排行榜与其他实验内容。
- 素材来源与处理记录：provenance/case-updates-20261126.json。

沿用的名称与资源（2026-11-25）
- 基于 20261125_v6，将网站展示名称统一为 PrevisWorld。
- 首页、Explore 页面、页面元信息、比较表、Citation 与复制的 BibTeX 已同步。
- 网站使用的论文副本已按新名称重新编译，仍为 32 页，文件为 assets/paper/PrevisWorld.pdf。
- 介绍视频片头／片尾、封面图及字幕同步更新，资源名使用 previsworld-intro。
- 电脑与手机页面、Paper 链接和 Citation 复制已检查。
- provenance 中的历史记录与原始素材路径用于溯源，保留真实的来源名称。

继承的展示功能
- 任务定义、Proxy-to-Video 与端到端说明已对齐 main1124.pdf（2026-11-24 17:22 版），网页内论文下载也已替换为该文件。
- 覆盖表采用图标分组表头、暖赭色本 benchmark 行和分栏定义，覆盖数据对应论文表 1。
- 统一 Native 文本基线、V1–V7 与 S1–S5 独立报告、原始参考访问范围等口径。
- To-Clay 输入卡片标明任务模态、query 摘要、Scene / Motion / Camera 类别与 reference 来源；任务导航改为右侧分组缩略图列表。
- 每个 To-Clay Agent 的 L1 / L2 / L3 合为一幅三段斜切视图，两条分隔线可拖动，保留单等级筛选。
- 桌面端 To-Clay Agent 卡片固定为每行两个，宽屏也不切换为三列。
- To-Clay 展示区点击播放后静音同步循环。切换案例或等级后等待再次点击播放。
- BlenderWorld 的 Finished video 改为无对应设置。
- 首页、案例弹窗及案例库中的全部白模/生成视频配对展示统一使用可拖动斜切分屏，保留播放、暂停、进度及重播控制。
- 以 20261124_v4 为基础，首页封面改为左侧 L1 白模、右侧对应生成视频的斜切分屏。
- 四段配对素材使用相同原片时间和帧率制作为同步双轨，支持拖动斜切分隔线。
- 首页封面视频进入视口时静音自动播放，离开视口时暂停。手动暂停后由用户恢复播放，启用减少动态效果时由用户点击播放。
- 配对素材与截取时间记录于 provenance/hero-l1-comparison.json。

快速预览
1. 解压整个压缩包，保留文件夹结构。
2. 在解压后的网页目录中运行：
   python3 serve.py
3. 在浏览器打开：http://127.0.0.1:8899/
   如果端口已被占用，运行 python3 serve.py --port 8900，打开相应端口。

这是完整的静态网页包，无需 npm 安装或构建。建议通过上述本地 HTTP
服务预览，以保证视频播放、同步控制及拖动进度正常工作。

入口
- index.html：优化后的首页。
- explore.html：完整案例库与结果浏览器。
- serve.py：支持视频 HTTP Range 请求的本地预览服务，需要 Python 3。

包含内容
- 所有网页 HTML / CSS / JavaScript 与本地数据。
- assets 下全部视频、图片、模型 logo、本地字体及许可证。
- assets/paper/PrevisWorld.pdf：网页使用的论文副本。
- provenance：数据核验、媒体来源和早期改稿记录。

当前页面
- 可拖动的 L1 白模/生成视频封面；Benchmark pipeline 与任务覆盖图并排展示。
- 合并的 Levels & cases：三等级白模与生成视频的斜切分屏比较。
- Findings 按 To-C → V2V → End-to-end 展示，含交互排行榜。
- 视频模型对比区默认展示 L1。
- Native help：Surreal campus tracking shot、Desktop engine orbit、
  Flower blooming、Stone statues。
- Native hurt：Food volcano adventure、Rainy cemetery scene、Robot arms and bowl。
- 八个 Agent 的配对白模/生成视频斜切矩阵，首个任务为 Basketball freestyle。
- 页面会在浏览时分段预读本页可选案例的视频。点 Play 后优先缓冲正在播放的视频，准备好后继续后台预读。对比播放器提供 Pause / Restart / 同步进度控制。
- 标题与说明按可用空间自然换行，Citation 固定展开并支持复制 BibTeX。

部署
可将此目录整体上传到支持静态网站的服务器，保持相对路径结构。
.nojekyll 文件已包含，便于 GitHub Pages 直接托管。
本压缩包仅为本地交付，不代表已经公开发布。

说明
论文口径核对与正文/结论中的数值差异见 provenance/paper-alignment-20261124.txt。
压缩包中视频是普通文件，不依赖工作区中的硬链接或原始素材路径。
早期改稿记录可能描述旧版本，以当前 index.html 和实际界面为准。
