Previs2VideoBench — 网页改稿 v7 / 2026-11-23

预览：http://127.0.0.1:8899/
入口：index.html
重启预览：在此目录运行 python3 serve.py

本版为独立改稿，原始 previs2videobench_website_v6_s1 未修改；未公开发布。

本次调整
1. 参考 WorldRender supplementary 的细分隔线、媒体优先布局；配色按新增参考改为奶油白#F3EEE3、墨黑#111111、焦橙#D9541E，重写首页。
2. 正文主要为16–18px，次级标签14–15px，标题统一层级；取消全屏大标题和重复结论区。
3. 首页三个真实可播放样例；切换查看3D proxy/生成视频。
4. 十个完整三等级案例，固定GPT-6 Astra+Seedance 2.5，支持六视频同步播放和拖动。
   滑雪、家居穿孔、风暴行车、商场骑手、森林追逐、花朵绽放、机器人焊接、机器人折衣、透明胶流动、日光住宅运镜。
   家居穿孔、风暴行车、商场骑手补下载L2/L3白模和生成视频，共12个文件，逐一验证评分源SHA256。
5. 四个生成模型并列对比，可选任务和L1/L2/L3；六模型总体曲线可切换。
6. 九组任务、每组八Agent，对比白模和最终视频；统一Seedance生成器。
7. 十六组Native/proxy对照，按改善11组、变差5组切换，保留原始完整user prompt。
8. End-to-end均分条图和维度对比跟随模型选择，L3源参考收益放在展开区。
9. 用现有真实car harness展示取证逻辑；保留论文图的放大查看。
10. 完整旧案例库、排行榜在explore.html；论文链接指向当前main1123.pdf副本。

内容依据
- main1123.pdf 的Section 5、Tables 3–5和source-reference结果。
- 原网页showcase-bundle.js中的论文汇总值原样保留。
- 三等级新素材来自unique_scores.csv的实际output/reference URI，不按delivery路径猜配。
- Native为text-only；只在对应比较处用一句话标明，不加重复说明。
- 原始user prompt保留原文（含中文任务），默认折叠。

文件
index.html / editorial.css / editorial.js：重写首页。
extended-cases.js：十个三等级案例，包含原评分。
curated-e2e.js：十六组Native对照和九组Agent对照。
showcase-bundle.js：原汇总数据，未改数值。
assets/extended、assets/curated：来源核验后的本地媒体。
assets/paper/Previs2VideoBench.pdf：当前论文。

存储
原站assets与PDF采用APFS写时复制；工作区已有视频采用硬链接。
新增下载仅保留预览压缩文件，临时原片已移除，新增视频约39MB。
HTML视频保留完整时间与画幅，无加速、补帧或生成式改写。
不打zip，以避免重复占用本机空间。

尚未改动
Explore旧浏览器布局仍为原版，首页已独立重做。后续可在确定方向后统一改版。

2026-11-23 更新：恢复视频背景封面，直接展示 benchmark pipeline；三等级区使用 10 个已有案例，默认 Through the home，接 Forest chase、Robotic welding、Robotic folding；移除首页八人舞案例。新增 17 案例斜切画廊与 Split / Lens / Side by side 比较窗口，支持实际可用层级和模型切换。

播放更新：主页对比组和斜切案例卡片进入可见区域自动静音循环；Pause 保留手动暂停状态，Restart 从头开始播放。隐藏页面、离屏或打开其他弹窗时暂停。尊重系统减少动态效果设置。四模型对比使用白模/生成视频叠加，右侧缩略图案例列表及 L1–L3 按钮。

Findings 更新：依据 main1123.pdf 的引言、贡献、§5 和 C.1，首页按 To-C → V2V → End-to-end 展示。新增主体保持/交互 CP 对比和 V2C 动作/运镜瓶颈；V2V 图卡限制为 440px 宽；端到端先展示总体与维度结果，再看案例，八 Agent 最终视频对比归入端到端。

案例展示更新：Three levels 与 Video cases 合并为 Levels & cases，保留 17 个案例缩略图入口；L1–L3 默认白模/生成视频叠加，支持 Split、Lens 和单等级放大。八 Agent 改为每列白模在上、生成视频在下的配对矩阵，16 个视频共用同步播放、循环、Pause 和 Restart。Agent 的 9 个案例及 Native 对照的 16 个案例（11 改善/5 变差）均使用缩略图卡片选择，移除名称下拉框。

榜单更新：首页新增按论文 Tables 3–5 核对的 To-C / V2V / End-to-end 交互榜单（204 个分数逐项一致）。To-C 支持总体与模态切换、搜索、排序；后两张保持紧凑并添加视频模型 logo。Benchmark 加入用户提供的任务覆盖扇形图，标题及说明使用全宽排版；移除末尾 evidence-grounded harness 区。
Native 对照更新：6 组改善与 4 组变差均为 L1。变差案例为机械臂与碗、食物火山冒险、Forest chase、雨中墓园场景；不含滑雪、商场骑行。新案例使用同任务同原始提示的已有评估记录，媒体与白模绑定经 output SHA256 核对，具体来源见 provenance/l1_native_selection.json。论文讨论以两句概括补入，避免将多阶段瓶颈误写为单纯 code agent 与 PE 的比较。
