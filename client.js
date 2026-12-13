/**
 * Browser half of the humanities workbench: sidebar entry plus the panel page.
 */
window.__ModuleLoader__.load({
  id: '@local/humanities-workbench',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'humanitiesWorkbench';
    const PANEL_ID = 'humanities-workbench';
    const VIEW_KEY = 'humanitiesWorkbench.view';
    const CFG_KEY = 'humanitiesWorkbench.config';
    const MODE_KEY = 'humanitiesWorkbench.mode';
    const DATA = '/humanities-workbench/data.json';
const PROXY = '/humanities-workbench/proxy';
    const UPD = '/humanities-workbench/update';
    const CONFIGS = '/humanities-workbench/configs.json';

    const DICTS = {
      zh: { panel: '人文社科工作台', title: '人文社科工作台', overview: '概览', facts: '六事实', tensions: '张力', rules: '规则', redlines: '红线', refs: '材料' },
      en: { panel: 'Humanities desk', title: 'Humanities research desk', overview: 'Overview', facts: 'Six facts', tensions: 'Tensions', rules: 'Rules', redlines: 'Red lines', refs: 'Material' },
    };

    const SNAPSHOT = {"meta":{"subtitle":"快照 · 规则 10 条 · 参考册 18 · 2026-12-13 17:43","foot":"","headings":{"chain":"条件链（结构性必要条件，不是时间表）","facts":"事实依赖结构","inferences":"硬约束","tensions":"未解张力","rules":"执行规则 R1–R10","redlines":"红线","refs":"方法论参考册"}},"thesis":"过度决定与情势分析：结构规定可能性空间，具体结果由情势与主观抉择决定。读文本用症候阅读——在该说而没说、过度解释、范畴错位三处定位它服务的立场。","kpi":[["0","张力"],["6","事实"],["10","规则"],["5","红线"]],"chain":["谁占有资源与生产资料（产权 / 决策权 / 分配权）","占有的形式决定收益如何被抽取","抽取方式塑造劳动过程的组织","组织方式约束生产力的发展方向","生活形态与个体发展空间由此被限定"],"boundary":["个体自由：始终是相对的，受共同体规范约束","制度自身：同时承担维持与自我转化的双重任务"],"overdetermination":"经济最终决定，但从不单独出场；「最后实例永不到来」。可能性是绝对的，必然性是相对的。不能写「必然走向」，只能写「在什么情势下、由谁抉择、有多大可能」。","facts":[["① 主事实","资源与生产资料占有的实际分布（产权／决策权／分配权分开看）","最重要 · 唯一独立变量"],["② 派生机制","收益抽取的机制（利润／地租／税收／利息／平台抽成）","被①决定"],["③ 派生机制","劳动过程控制权的归属","跟①有关"],["④ 保障结构","权力不对称及其对抽取的保障","重要"],["⑤ 保障结构","强制机关的实际能力","重要"],["⑥ 主体条件","相关群体的组织化程度 × 是否被制度承认","组织化 × 制度化"]],"inferences":["②③ 不能单独承重：分配形式变化不等于生产关系变化，必须回到①。","① 变了 ②③ 会滞后：旧抽取形式常以新名义存活，滞后是常态。","⑥ 不是人数，是组织度 × 制度化：组织化而无制度化＝只有动员能力；制度化而无组织化＝空壳。"],"tensions":[],"rules":[["R1","证据分级","L0 原件（档案、统计原表、原始影像） / L1 同期出版物（报刊、公文、私人通信） / L2 事后研究（专著、论文）"],["R2","论战性著作","限用：仅当可被独立材料交叉支持；标 source_class=polemics-crossed。 / 同时作意识形态样本分析：修辞、受众、必须夸张什么、在哪里沉默。 / 不因立场拒用，也不因「敢揭露」升格。"],["R3","回忆录与口述","三级证据。必查立场、记忆距离、利益、出版背景。 / 准入：档案统计可验 或 与独立证词互证 或 与结构事实相容。 / 不用：纯规范性论断、不描述具体情况的整体评价、文学化段落当引文。"],["R4","官方文件三档","默认：事情本身大概真实，具体经过可疑。 / 等级：意图 > 执行 > 事后总结。 / 意图（讲话、决议）→ 对「想做什么」高；执行（报表、批复、会议记录）→ 对「怎么运行」较高；"],["R5","立场冲突","先报冲突（不改写材料、不静默调和），再给选项：改判断 / 改对材料的评价 / 保留冲突并标注。"],["R6","反目的论","禁「必然走向 X」。改写为情势句：在<条件>下，由<主体>作出<抉择>，X 成为可能；若<条件>改变，则走向<另一分支>。 / 趋势可以写，但必须写成在条件下被生产出来的。"],["R7","代价分析","强制三段：谁承担成本 / 通过什么机制 / 当时约束下有无替代。 / 禁止用总量数字替代机制说明。"],["R8","事实依赖结构","① 资源与生产资料占有的实际分布（产权/决策权/分配权分开看）   ← 主事实 / ② 收益抽取机制　③ 劳动过程控制权    ← ① 的派生，不得单独承重 / ④ 权力不对称对①②③的保障　⑤ 强制机关的实际能力   ← 保障结构"],["R9","概念使用","先定范畴，再定功能，最后查谱系（见 17、18 册）。 / 同一词在不同范畴间切换即为偷换，必须标出。"],["R10","虚构与史实分隔","架空设定一律标 fiction，与史实输出物理分隔（不同文件、不同小节标题）。"]],"redlines":[["红线一","非目的论，但承认趋势的条件性生成","不写「必然走向X」；趋势须在条件下生成。"],["红线二","不作单一价值前提","任何整体性贬斥若缺结构与利益分析，视为未完成论断，不采信。"],["红线三","fiction 标记","架空设定一律标 fiction，与史实输出物理分隔。"],["红线四","禁道德账本 + 学派并列","代价写谁承担／何机制／有无替代；禁止数字去语境化；学派并列呈现证据与反驳。"],["红线五","单一来源不作合法性依据","合法性判断须经明确程序，不以情绪或单一来源替代。"]],"redlineNote":"降级项：回忆录与论战著作不作红线，作方法（R1／R2）。冲突优先级：红线三 > 红线一 > 红线四 > 其余。","materials":[["0","字幕文件"],["18","参考册"]],"refs":[["01-evidence-bridge.md","01 · 证据桥接与史料批判","一切研究争议最终都落在同一处：**为什么这份材料支持这个理解？**"],["02-source-routing.md","02 · 来源路由（按材料类型）","| 层 | 材料 | 用途 | 可信度起点 |"],["03-close-reading.md","03 · 精读：四法 + 一句一注","精读不是摘要。摘要把文本压短，精读把文本**翻回它正在解决的问题**。"],["04-orchestration.md","04 · 两级编排（DSH 原生）","Misaka 的卡死来自三处：把整套契约注入每个请求、每个角色再起一个 harness、节点递归等待彼此的会话。"],["05-red-team.md","05 · 红队：只挑错","你的任务是让结论受伤，不是让它更漂亮。不要扩写、不要补充材料、不要调整文风、不要替作者辩护。"],["06-divergence.md","06 · 分歧审查：未取之路与缺口","红队问「你错在哪」，你问「你没走哪条路、你漏了什么」。"],["07-counterfactual.md","07 · 反事实与架空推演","反事实不是「随便改一下看看」。它是一条**受史料约束的推理**：改动必须小到史实仍能承重，后果必须大到值得推演。"],["08-setting-audit.md","08 · 架空设定审计","设定的问题通常不在「不符合史实」，而在**没有代价**：制度免费运转、技术免费扩散、意识形态无摩擦。"],["09-coverage.md","09 · 覆盖表与维度扫描","一张研究计划只能覆盖作者想到的东西。覆盖表的作用不是「更全面」，而是让**空白变成声明**，而不是疏忽。"],["10-deliverables.md","10 · 交付物","四种成品，各有固定骨架。不要在正文里出现流程词（节点、卡片、红队、处置、v1/v2）。"],["11-profile.md","11 · 意识形态画像：怎么读一个人，而不是怎么奉承他","画像的目的不是让输出「合口味」，而是让推演**从你的前提出发**，同时把代价说清。"],["12-source-acquisition.md","12 · 电子书获取、入库与版本校勘","研究卡在「书拿不到」上，比卡在「书读不懂」上更常见。这一册处理获取、入库、版本与检索。"],["13-marxist-analysis.md","13 · 马克思主义分析框架与立场纪律","立场不是给结论预先上色，而是决定**先问什么、按什么顺序解释、用什么标准判断解释的强弱**。"],["14-worldbuilding-marxist.md","14 · 目的导向的架空推演（马克思主义用法）","架空世界不是「换个背景讲故事」，而是一个**受约束的思想实验装置**：给定一个目标状态与一组条件，"],["15-conceptual-history.md","15 · 概念史先行","中文里大量抽象词是泊来词。**你在用别人翻译过来的范畴思考，而翻译本身带着立场。**"],["16-video-learning.md","16 · 视频作为史料：工具链与可信度","视频（讲座、访谈、课程、UP 主的概念史讲解）是**线索来源**，不是**承重证据**。"],["17-concept-analysis.md","17 · 概念分析（方法册）","先问三层，不许直接给定义："],["18-method-protocol.md","18 · 概念研究方法协议（可复用流程）","| 输入 | 产物 |"]],"profileBytes":569};

    /** Serif stack for headings and quotations; body text keeps the host sans. */
    const SERIF = '"Songti SC","Noto Serif SC","Iowan Old Style",Palatino,Georgia,serif';

    const CSS = [
      '/* 基线：容器、字号阶梯、衬线 */',
      '.hw{height:100%;overflow:auto;overflow-x:hidden;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:14px;line-height:1.75;-webkit-text-size-adjust:100%}',
      '.hw *{box-sizing:border-box}',
      '.hw h1,.hw h2,.hw h3,.hw p,.hw ul,.hw ol{margin:0;padding:0}',
      '.hw-topin,.hw-navin,.hw-main{max-width:1080px;margin:0 auto;padding-left:32px;padding-right:32px}',
      '.hw-serif{font-family:' + SERIF + '}',
      '.hw-prose{font-size:14px;line-height:1.75;max-width:68ch}',
      '.hw-label{font-size:12px;line-height:1.6;letter-spacing:.08em;color:var(--dsw-alias-label-secondary)}',
      '/* 吸顶条：毛玻璃 + 底部细线 */',
      '.hw-top{position:sticky;top:0;z-index:30;background:var(--dsw-alias-bg-base);border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '@supports ((backdrop-filter:blur(2px)) and (background:color-mix(in srgb,red 50%,transparent))){.hw-top{background:color-mix(in srgb,var(--dsw-alias-bg-base) 82%,transparent);backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4)}}',
      '.hw-topin{display:flex;align-items:center;gap:12px 24px;flex-wrap:wrap;padding-top:12px;padding-bottom:12px}',
      '.hw-brand{display:flex;align-items:baseline;gap:6px 12px;flex-wrap:wrap;min-width:0}',
      '.hw-title{font:600 20px/1.35 ' + SERIF + ';letter-spacing:.01em;min-width:0}',
      '.hw-ver{font-size:12px;line-height:1.6;padding:1px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.hw-credit{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);text-decoration:none;border-bottom:1px dotted var(--dsw-alias-border-l2);overflow-wrap:anywhere;transition:color .18s ease,border-color .18s ease}',
      '.hw-credit:hover{color:var(--dsw-alias-brand-primary);border-bottom-color:var(--dsw-alias-brand-primary)}',
      '.hw-status{display:flex;align-items:center;gap:8px;flex:none;margin-left:auto}',
      '.hw-lamp{appearance:none;display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:4px 12px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:none;font:inherit;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-secondary);white-space:nowrap;cursor:pointer;transition:border-color .18s ease,color .18s ease}',
      '.hw-lamp:hover{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary)}',
      '.hw-lamp.on{color:var(--dsw-alias-label-primary)}',
      '.hw-lamp:disabled{opacity:.5;cursor:default}',
      '.hw-dot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--dsw-alias-label-secondary);opacity:.55}',
      '.hw-dot.live{background:var(--dsw-alias-state-success-primary);opacity:1}',
      '.hw-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex:1 1 26rem;min-width:0;flex-wrap:wrap}',
      '/* 控件：圆角 8，最小高度 32（触屏 40） */',
      '.hw-pickbtn{appearance:none;display:inline-flex;align-items:center;gap:6px;min-height:32px;max-width:100%;padding:4px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:none;font:inherit;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-primary);cursor:pointer;transition:border-color .18s ease}',
      '.hw-pickbtn:hover{border-color:var(--dsw-alias-brand-primary)}',
      '.hw-picklabel{flex:none;color:var(--dsw-alias-label-secondary)}',
      '.hw-pickname{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.hw-caret{flex:none;font-size:10px;opacity:.6}',
      '.hw-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:4px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:none;font:inherit;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-primary);white-space:nowrap;cursor:pointer;transition:border-color .18s ease,background-color .18s ease,color .18s ease}',
      '.hw-btn:hover{border-color:var(--dsw-alias-brand-primary)}',
      '.hw-btn:disabled{opacity:.45;cursor:default}',
      '.hw-btn.primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}',
      '.hw-btn.primary:disabled{opacity:.45}',
      '.hw-searchwrap{position:relative;display:flex;align-items:center;flex:0 1 13rem;min-width:8rem;max-width:100%}',
      '.hw-search{appearance:none;width:100%;min-height:32px;padding:4px 32px 4px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:1.6}',
      '.hw-search::placeholder{color:var(--dsw-alias-label-secondary);opacity:.8}',
      '.hw-clear{position:absolute;right:2px;top:50%;transform:translateY(-50%);width:28px;height:28px;min-height:28px;padding:0;border:none;border-radius:8px;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:14px;line-height:1;cursor:pointer}',
      '.hw-clear:hover{color:var(--dsw-alias-brand-primary)}',
      '.hw-clear:disabled{opacity:.35;cursor:default}',
      '.hw-sheet{flex:1 1 100%;min-width:0;display:grid;gap:2px;padding:4px;margin-top:4px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);max-height:18rem;overflow-y:auto;overflow-x:hidden}',
      '.hw-opt{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:36px;padding:6px 12px;border:none;border-radius:8px;background:none;font:inherit;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-secondary);text-align:left;cursor:pointer;transition:background-color .18s ease,color .18s ease}',
      '.hw-opt:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-primary)}',
      '.hw-opt.on{color:var(--dsw-alias-label-primary);font-weight:600}',
      '.hw-opt:disabled{opacity:.45;cursor:default}',
      '.hw-optname{min-width:0;overflow-wrap:anywhere}',
      '.hw-optmark{flex:none;font-size:11px;line-height:1.6;padding:0 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}',
      '/* 页签：胶囊式分段控件，可横向滚动 */',
      '.hw-navin{padding-top:20px}',
      '.hw-tabs{display:flex;align-items:center;gap:4px;padding:4px;max-width:100%;overflow-x:auto;scrollbar-width:none;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-1)}',
      '.hw-tabs::-webkit-scrollbar{display:none}',
      '.hw-tabs.hw-fade{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 20px,#000 calc(100% - 20px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 20px,#000 calc(100% - 20px),transparent 100%)}',
      '.hw-tab{appearance:none;display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:4px 14px;border:none;border-radius:999px;background:none;font:inherit;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-secondary);white-space:nowrap;cursor:pointer;transition:background-color .18s ease,color .18s ease}',
      '.hw-tab:hover{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}',
      '.hw-tab[aria-selected="true"]{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}',
      '.hw-tab i{font-style:normal;font-size:12px;opacity:.6;font-variant-numeric:tabular-nums}',
      '/* 正文：页头、卡片、键值行 */',
      '.hw-main{padding-top:32px;padding-bottom:96px}',
      '.hw-pagehead{margin-bottom:24px}',
      '.hw-pagehead h1{font:600 26px/1.35 ' + SERIF + ';letter-spacing:.01em}',
      '.hw-pagehead p{margin-top:8px;max-width:68ch;font-size:14px;line-height:1.75;color:var(--dsw-alias-label-secondary)}',
      '.hw-card{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;padding:20px 24px;background:none}',
      '.hw-stack{display:grid;gap:12px}',
      '.hw-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}',
      '.hw-section{margin-top:24px}',
      '.hw-section:first-child{margin-top:0}',
      '.hw-h2{font:600 16px/1.35 ' + SERIF + ';margin:0 0 12px}',
      '.hw-row{display:grid;grid-template-columns:11rem minmax(0,1fr);gap:24px;align-items:start}',
      '.hw-k{min-width:0;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}',
      '.hw-v{min-width:0;font-size:14px;line-height:1.75;max-width:68ch;overflow-wrap:anywhere}',
      '.hw-note{margin-top:4px;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary);max-width:68ch}',
      '.hw-ul{margin:0;padding-left:1.2em;font-size:14px;line-height:1.75;max-width:68ch}',
      '.hw-ul li{margin:4px 0}',
      '.hw-ol{margin:0;padding-left:1.4em;font-size:14px;line-height:1.75;max-width:68ch}',
      '.hw-ol li{margin:6px 0}',
      '.hw-lede{font:400 16px/1.75 ' + SERIF + ';max-width:68ch}',
      '.hw-quote{margin:0;padding-left:16px;border-left:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-size:14px;line-height:1.75;max-width:68ch}',
      '.hw-stats{display:flex;flex-wrap:wrap;gap:16px 24px;margin-top:8px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.hw-stats b{display:block;font:600 20px/1.35 ' + SERIF + ';color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}',
      '.hw-empty{border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;padding:20px 24px;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary);max-width:68ch}',
      '.hw-alert{margin-top:16px;border:1px solid var(--dsw-alias-state-error-primary);border-radius:12px;padding:12px 16px;color:var(--dsw-alias-state-error-primary);font-size:13px;line-height:1.75;max-width:68ch}',
      '.hw-err{margin-top:8px;color:var(--dsw-alias-state-error-primary);font-size:13px;line-height:1.75;max-width:68ch}',
      '/* 概览：论点、指标、条件链、边界条件、推演 */',
      '.hw-thesis{margin:0;max-width:60ch;font:400 20px/1.75 ' + SERIF + '}',
      '.hw-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:24px}',
      '.hw-metric{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;padding:16px 20px}',
      '.hw-metric b{display:block;font:600 26px/1.35 ' + SERIF + ';font-variant-numeric:tabular-nums}',
      '.hw-metric span{display:block;margin-top:4px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.hw-flow{display:grid;grid-template-columns:minmax(0,1fr) 17rem;gap:32px;align-items:start;margin-top:24px}',
      '.hw-ladder{list-style:none;margin:0;padding:0}',
      '.hw-node{position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);gap:12px;padding-bottom:20px}',
      '.hw-node:last-child{padding-bottom:0}',
      '.hw-node:before{content:"";position:absolute;left:13px;top:32px;bottom:0;width:1px;background:var(--dsw-alias-border-l2)}',
      '.hw-node:last-child:before{display:none}',
      '.hw-num{width:28px;height:28px;border-radius:999px;border:1px solid var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-brand-primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-variant-numeric:tabular-nums}',
      '.hw-nodetext{min-width:0;padding-top:2px;font-size:14px;line-height:1.75}',
      '.hw-bound{border-left:1px solid var(--dsw-alias-border-l2);padding-left:16px}',
      '.hw-bound p{margin:0 0 12px;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary);max-width:68ch}',
      '.hw-bound p:last-child{margin-bottom:0}',
      '.hw-derive{margin-top:24px;border:1px solid var(--dsw-alias-border-l2);border-left:3px solid var(--dsw-alias-brand-primary);border-radius:12px;padding:20px 24px}',
      '.hw-derive p{margin-top:8px;font:italic 400 16px/1.75 ' + SERIF + ';max-width:68ch}',
      '/* 规则、参考册、术语 */',
      '.hw-rulehead{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}',
      '.hw-ruleid{flex:none;font-size:12px;line-height:1.6;padding:1px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}',
      '.hw-ruletitle{min-width:0;font:600 16px/1.35 ' + SERIF + '}',
      '.hw-rulebody{margin-top:8px;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary);max-width:68ch}',
      '.hw-refhead{font:600 16px/1.35 ' + SERIF + ';overflow-wrap:anywhere}',
      '.hw-refmeta{margin-top:4px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}',
      '.hw-refbody{margin-top:8px;font-size:13px;line-height:1.75;color:var(--dsw-alias-label-secondary);max-width:68ch}',
      '.hw-termhead{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}',
      '.hw-termzh{font:600 16px/1.35 ' + SERIF + ';overflow-wrap:anywhere}',
      '.hw-termorig{font-size:13px;line-height:1.6;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}',
      '.hw-termperiod{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.hw-termline{margin-top:8px;font-size:13px;line-height:1.75;max-width:68ch;overflow-wrap:anywhere}',
      '/* 语料、二级页、自定义前端 */',
      '.hw-corpusbar{display:flex;align-items:center;gap:8px;margin-bottom:16px}',
      '.hw-corpusbar .hw-searchwrap{flex:1 1 auto;max-width:32rem}',
      '.hw-hithead{display:flex;align-items:baseline;gap:4px 12px;flex-wrap:wrap;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}',
      '.hw-hittext{margin-top:8px;font-size:14px;line-height:1.75;max-width:68ch;overflow-wrap:anywhere}',
      '.hw-subhead{display:flex;align-items:center;gap:8px 16px;flex-wrap:wrap;width:100%}',
      '.hw-subhead h1{font:600 20px/1.35 ' + SERIF + ';margin:0}',
      '.hw-pill{font-size:12px;line-height:1.6;padding:1px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.hw-pill.live{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}',
      '.hw-pill.bad{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}',
      '.hw-paneaction{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:16px}',
      '.hw-field{appearance:none;flex:1 1 18rem;min-width:0;min-height:36px;padding:5px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px}',
      '.hw-field:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.hw-proxycard{flex:1 1 100%;margin-top:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:14px 18px;background:var(--dsw-alias-bg-layer-1)}',
      '.hw-proxyhead{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600}',
      '.hw-sitehead{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap}',
      '.hw-sitehead b{font-size:14px;font-weight:600}',
      '.hw-sitedomain{min-width:0;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}',
      '.hw-sitebtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
      '.hw-framewrap{margin-top:8px}',
      '.hw-framebar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.hw-frame{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden}',
      '.hw-iframe{width:100%;height:calc(100vh - 240px);min-height:520px;border:none;display:block;background:var(--dsw-alias-bg-base)}',
      '.hw-tbl{width:100%;border-collapse:collapse;font-size:14px}',
      '.hw-tbl th,.hw-tbl td{border-bottom:1px solid var(--dsw-alias-border-l1);padding:8px 10px;text-align:left;vertical-align:top}',
      '.hw-tbl th{font-size:12px;letter-spacing:.04em;color:var(--dsw-alias-label-secondary)}',
      '.hw-tbl td{min-width:0;overflow-wrap:anywhere}',
      '.hw-tbl tr:last-child td{border-bottom:none}',
      '/* 提示条：底部居中 */',
      '.hw-toast{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:60;max-width:min(24rem,calc(100vw - 32px));padding:10px 16px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.6;box-shadow:0 8px 24px color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent)}',
      '/* 焦点环、动效、触屏 */',
      '.hw :focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.hw-btn:active{transform:translateY(1px)}',
      '@media (prefers-reduced-motion:reduce){.hw *,.hw *::before,.hw *::after{transition:none !important;animation:none !important}.hw-btn:active{transform:none}}',
      '@media (hover:none){.hw-btn,.hw-lamp,.hw-tab,.hw-opt,.hw-pickbtn,.hw-clear,.hw-search{min-height:40px}.hw-clear{width:40px}}',
      '/* 窄屏：顶栏两行、搜索占满整行、卡片单列 */',
      '@media (max-width:900px){.hw-flow{grid-template-columns:minmax(0,1fr)}.hw-grid{grid-template-columns:minmax(0,1fr)}}',
      '@media (max-width:720px){',
      '.hw-topin,.hw-navin,.hw-main{padding-left:16px;padding-right:16px}',
      '.hw-main{padding-top:20px;padding-bottom:72px}',
      '.hw-topin{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start}',
      '.hw-brand{grid-column:1}',
      '.hw-status{grid-column:2;margin-left:0;flex-direction:row;flex-wrap:wrap;justify-content:flex-end}',
      '.hw-actions{grid-column:1/-1}',
      '.hw-proxycard{grid-column:1/-1}',
      '.hw-searchwrap{order:5;flex:1 1 100%}',
      '.hw-more{order:4}',
      '.hw-sheet{order:9}',
      '.hw-pagehead h1{font-size:24px}',
      '.hw-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}',
      '.hw-row{grid-template-columns:minmax(0,1fr);gap:4px}',
      '.hw-card{padding:16px 20px}',
      '.hw-subheadin{padding-left:16px;padding-right:16px}',
      '.hw-tbl{display:block;overflow-x:auto}',
      '}',
      '@media (max-width:480px){',
      '.hw-topin,.hw-navin,.hw-main{padding-left:12px;padding-right:12px}',
      '.hw-main{padding-top:16px;padding-bottom:56px}',
      '.hw-card{padding:16px}',
      '.hw-thesis{font-size:18px}',
      '.hw-search,.hw-input,.hw-textarea{font-size:16px}',
      '.hw-toast{left:16px;right:16px;transform:none;bottom:20px}',
      '}',
      '@media (max-width:560px){.hw-tbl thead{display:none}.hw-tbl tbody,.hw-tbl tr,.hw-tbl td{display:block;width:auto}.hw-tbl tr{border-top:1px solid var(--dsw-alias-border-l1);padding:10px 0}.hw-tbl td{border:none;padding:2px 0}.hw-tbl td:before{content:attr(data-label);display:block;font-size:12px;letter-spacing:.04em;color:var(--dsw-alias-label-secondary)}.hw-iframe{min-height:360px;height:70vh}}',
    ].join('\n');

    function read(key, fallback) {
      try { return window.localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
    }
    function write(key, value) {
      try { window.localStorage.setItem(key, value); } catch (e) { /* private mode */ }
    }

    function PanelIcon(props) {
      const size = (props && props.size) || 20;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, style: { display: 'block' } },
        h('path', { d: 'M5 3.6h11.5a2.5 2.5 0 0 1 2.5 2.5v14.3H7.5A2.5 2.5 0 0 1 5 17.9z', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'round' }),
        h('path', { d: 'M19 20.4H7.4a2.4 2.4 0 0 1 0-4.8H19', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'round' }),
        h('path', { d: 'M9 7.6h6M9 10.8h4', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' })
      );
    }

    /**
     * Subtitle corpus search. The server does the matching; the page-wide
     * search box only narrows the hits already on screen.
     */
    function CorpusPane(props) {
      const q = (props && props.q) || '';
      const [term, setTerm] = React.useState('');
      const [state, setState] = React.useState({ busy: false, hits: [], total: 0, msg: '' });
      const run = function (value) {
        const text = String(value || '').trim();
        if (!text) { setState({ busy: false, hits: [], total: 0, msg: '' }); return; }
        setState({ busy: true, hits: [], total: 0, msg: '' });
        window.fetch('/humanities-workbench/corpus.json?q=' + encodeURIComponent(text), { cache: 'no-store' })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (json) {
            setState({
              busy: false, hits: json.hits || [], total: json.total || 0,
              msg: json.ready === false ? (json.error || '索引未就绪，请先配置字幕目录') : '',
            });
          })
          .catch(function (e) { setState({ busy: false, hits: [], total: 0, msg: String((e && e.message) || e) }); });
      };
      const shown = state.hits.filter(function (hit) {
        if (!q) return true;
        const text = [hit.bvid, hit.at, hit.text, hit.file].join(' ');
        return text.toLowerCase().indexOf(q.toLowerCase()) >= 0;
      });
      return h('div', null,
        h('div', { className: 'hw-corpusbar' },
          h('div', { className: 'hw-searchwrap' },
            h('input', {
              className: 'hw-search', type: 'search', value: term, placeholder: '在字幕语料里检索，回车执行',
              'aria-label': '在字幕语料里检索',
              onChange: function (e) { setTerm(e.target.value); },
              onKeyDown: function (e) { if (e.key === 'Enter') run(term); },
            })
          )
        ),
        state.msg ? h('div', { className: 'hw-alert' }, state.msg) : null,
        state.busy ? h('div', { className: 'hw-empty' }, '正在检索语料…') : null,
        !state.busy && !state.msg && !term ? h('div', { className: 'hw-empty' }, '输入一个词，回车执行；结果会列出 BV 号、时间码与原文。') : null,
        shown.length ? h('div', { className: 'hw-note' }, '共 ' + state.total + ' 段语料，命中 ' + state.hits.length + ' 条') : null,
        q && state.hits.length && !shown.length ? h('div', { className: 'hw-empty' }, '没有匹配「' + q + '」的内容') : null,
        h('div', { className: 'hw-stack' }, shown.map(function (hit, i) {
          return h('div', { key: i, className: 'hw-card' },
            h('div', { className: 'hw-hithead' },
              h('span', null, hit.bvid),
              hit.at ? h('span', null, hit.at) : null,
              h('span', null, '匹配度 ' + hit.score),
              h('span', null, hit.file)
            ),
            h('p', { className: 'hw-hittext' }, hit.text)
          );
        }))
      );
    }

    /**
     * The login and reading page. It renders as a page of its own: the parent
     * shows a back bar and no tabs, so nothing here competes with the main views.
     */
    function BrowserPane(props) {
      const [state, setState] = React.useState({ busy: '', error: '', note: '', data: props.browser || null });
      const data = state.data || props.browser || null;
      let alive = true;
      React.useEffect(function () { return function () { alive = false; }; }, []);
      const post = function (body) {
        return window.fetch('/humanities-workbench/browser', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      };
      const set = function (patch) {
        if (!alive) return;
        setState(function (prev) { return Object.assign({}, prev, patch); });
      };
      const run = function (action, site) {
        set({ busy: action + (site ? ':' + site : ''), error: '', note: '' });
        post({ action: action, site: site || '' })
          .then(function (json) {
            const opened = json.opened || {};
            const verified = json.verified || null;
            let note = '';
            if (action === 'start') note = '浏览器已启动。点「自检」可以实测一次，看能不能真抓到内容。';
            if (action === 'stop') note = '已关闭。下次抓取时会自动重新打开。';
            if (action === 'verify') {
              note = verified ? (verified.ok
                ? '自检通过：读到「' + (verified.title || verified.url) + '」，' + verified.chars + ' 字，用时 ' + (Math.round((verified.ms || 0) / 100) / 10) + ' 秒。'
                : '自检没通过：' + (verified.error || '页面没有正文') + '。先确认本机能上网，再点一次。') : '';
            }
            if (action === 'login') note = opened.ok ? '窗口已打开，二维码在页面上。用手机扫一下，扫完这里会自动确认。' : '';
            if (action === 'wait') {
              const row = json.login || {};
              note = row.loggedIn ? '已登录，之后的抓取会复用这份状态。' : '还没确认到登录。窗口先别关，登录完再点一次「已登录？」。';
            }
            set({ busy: '', error: json.error || opened.error || '', note: note, data: json.browser || data });
            if (action === 'login' && opened.ok && site) {
              set({ busy: 'wait:' + site });
              post({ action: 'wait', site: site })
                .then(function (later) {
                  const row = later.login || {};
                  set({
                    busy: '', data: later.browser || data,
                    note: row.loggedIn ? '已登录，之后的抓取会复用这份状态。' : '还没确认到登录，稍后可以点「已登录？」再看。',
                  });
                })
                .catch(function () { set({ busy: '' }); });
            }
            if (props.onChanged) props.onChanged();
          })
          .catch(function (e) { set({ busy: '', error: String((e && e.message) || e) }); });
      };
      const running = Boolean(data && data.running);
      const sites = (data && data.sites) || [];
      const selfTest = (data && data.selfTest) || null;
      const statusOf = function (site) {
        if (site.login === false) return '公开可读';
        if (site.error) return '检测失败';
        if (site.loginWall === true) return '未登录';
        if (site.loginWall === false) return '已登录';
        return '未检测';
      };
      const pillOf = function (site) {
        if (site.login === false) return 'hw-pill live';
        if (site.error || site.loginWall === true) return 'hw-pill bad';
        if (site.loginWall === false) return 'hw-pill live';
        return 'hw-pill';
      };
      const stamp = function (iso) {
        if (!iso) return '';
        try { return new Date(iso).toLocaleString('zh-CN', { hour12: false, month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
      };
      const selfText = !selfTest ? '还没自检过。点「自检」实测一次：它能告诉你插件到底抓不抓得到内容，而不只是浏览器开没开。'
        : (selfTest.ok ? '上次自检通过（' + stamp(selfTest.at) + '）：读到「' + (selfTest.title || selfTest.url || '一个页面') + '」，' + selfTest.chars + ' 字，用时 ' + (Math.round((selfTest.ms || 0) / 100) / 10) + ' 秒。'
          : '上次自检没通过（' + stamp(selfTest.at) + '）：' + (selfTest.error || '没有取到正文') + '。');
      const modeText = data && data.mode === 'headed' ? '可见窗口' : '无头窗口';
      return h('div', { className: 'hw-stack' },
        h('div', { className: 'hw-card' },
          h('p', { className: 'hw-prose' }, '评论、动态、字幕要登录、要滚动才出来，普通抓取拿不到。插件用自己的一个浏览器配置去读，登录一次之后在后台复用，凭证只留在本机。'),
          h('div', { className: 'hw-paneaction' },
            h('button', { type: 'button', className: 'hw-btn' + (running ? '' : ' primary'), disabled: Boolean(state.busy) || running, onClick: function () { run('start'); } }, state.busy === 'start' ? '启动中' : '启动'),
            h('button', { type: 'button', className: 'hw-btn', disabled: Boolean(state.busy) || !running, onClick: function () { run('stop'); } }, state.busy === 'stop' ? '关闭中' : '关闭'),
            h('button', { type: 'button', className: 'hw-btn', disabled: Boolean(state.busy), onClick: function () { run('verify'); } }, state.busy === 'verify' ? '正在试抓' : '自检'),
            h('button', { type: 'button', className: 'hw-btn', disabled: Boolean(state.busy), onClick: function () { run('probe'); } }, state.busy === 'probe' ? '逐站检测中' : '检测登录状态')
          ),
          h('div', { className: 'hw-note' }, (running ? '运行中，' + modeText : '未启动，第一次抓取时自动打开') + (data && data.browser ? '；用的是 ' + data.browser : '')),
          data && data.loginCheckedAt ? h('div', { className: 'hw-note' }, '上次检测 ' + stamp(data.loginCheckedAt)) : null,
          h('div', { className: 'hw-note' }, selfText),
          state.note ? h('div', { className: 'hw-note' }, state.note) : null,
          state.error ? h('div', { className: 'hw-err' }, state.error) : null
        ),
        h('section', { className: 'hw-section' },
          h('h2', { className: 'hw-h2' }, '站点'),
          sites.length ? h('div', { className: 'hw-stack' }, sites.map(function (site) {
            const needsLogin = site.login !== false;
            return h('div', { key: site.id, className: 'hw-card' },
              h('div', { className: 'hw-sitehead' },
                h('b', null, site.name),
                h('span', { className: pillOf(site), title: site.error || site.note || '' }, statusOf(site)),
                h('span', { className: 'hw-sitedomain' }, String(site.url || '').replace(/^https?:\/\//, '').replace(/\/$/, ''))
              ),
              h('div', { className: 'hw-sitebtns' },
                needsLogin ? h('button', {
                  type: 'button', className: 'hw-btn primary', disabled: Boolean(state.busy),
                  onClick: function () { run('login', site.id); },
                }, state.busy === 'login:' + site.id || state.busy === 'wait:' + site.id ? '等待扫码' : '扫码登录') : null,
                needsLogin ? h('button', {
                  type: 'button', className: 'hw-btn', disabled: Boolean(state.busy),
                  onClick: function () { run('wait', site.id); },
                }, '已登录？') : h('button', {
                  type: 'button', className: 'hw-btn', disabled: Boolean(state.busy),
                  onClick: function () { run('login', site.id); },
                }, '打开')
              )
            );
          })) : h('div', { className: 'hw-empty' }, '还没有可用的站点。')
        )
      );
    }

    /**
     * The configured HTML page, isolated in a sandboxed frame. It gets no
     * credentials, so every read goes through postMessage: the parent answers
     * panel / corpus / configs and nothing else.
     */
    function CustomFrame(props) {
      const frameRef = React.useRef(null);
      const live = React.useRef(props);
      live.current = props;
      const [height, setHeight] = React.useState(props.height || 0);

      React.useEffect(function () {
        const win = function () { return frameRef.current && frameRef.current.contentWindow; };
        const send = function (msg) {
          const target = win();
          if (!target) return;
          try { target.postMessage(msg, '*'); } catch (e) { /* frame went away */ }
        };
        const onMessage = function (event) {
          const target = win();
          if (!target || !event || event.source !== target) return;
          const msg = event.data;
          if (!msg || msg.hw !== 1) return;
          const id = msg.id;
          const reply = function (body) {
            send(Object.assign({ hw: 1, id: id, re: String(msg.op || '') }, body));
          };
          const op = String(msg.op || '');
          if (op === 'hello' || op === 'panel') { reply({ ok: true, data: live.current.data }); return; }
          if (op === 'resize') {
            const n = Number(msg.height);
            if (n > 0) setHeight(Math.min(Math.max(Math.round(n), 320), 8000));
            reply({ ok: true });
            return;
          }
          if (op === 'configs') { reply({ ok: true, configs: live.current.configs || [] }); return; }
          if (op === 'refresh') { reply({ ok: true }); if (live.current.onRefresh) live.current.onRefresh(); return; }
          if (op === 'open-config') { reply({ ok: true }); if (live.current.onOpen) live.current.onOpen(String(msg.config || '')); return; }
          if (op === 'notice') { reply({ ok: true }); if (live.current.onNotice) live.current.onNotice(String(msg.text || '').slice(0, 200)); return; }
          if (op === 'corpus') {
            const term = String(msg.query || '').trim();
            if (!term) { reply({ ok: true, hits: [], total: 0, ready: true }); return; }
            window.fetch('/humanities-workbench/corpus.json?q=' + encodeURIComponent(term), { cache: 'no-store' })
              .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
              .then(function (json) {
                reply({
                  ok: true, ready: json.ready !== false, total: json.total || 0,
                  hits: json.hits || [], error: json.error || '',
                });
              })
              .catch(function (e) { reply({ ok: false, error: String((e && e.message) || e) }); });
            return;
          }
          reply({ ok: false, error: 'unknown op: ' + op });
        };
        window.addEventListener('message', onMessage);
        return function () { window.removeEventListener('message', onMessage); };
      }, []);

      React.useEffect(function () {
        const target = frameRef.current && frameRef.current.contentWindow;
        if (!target) return;
        try { target.postMessage({ hw: 1, op: 'panel', data: props.data }, '*'); } catch (e) { /* not ready */ }
      }, [props.data]);

      return h('div', { className: 'hw-framewrap' },
        h('div', { className: 'hw-framebar' },
          h('span', null, '自定义前端' + (props.title ? '：' + props.title : '') + '（隔离在自己的帧里，数据由插件传入）')
        ),
        h('div', { className: 'hw-frame' },
          h('iframe', {
            ref: frameRef, className: 'hw-iframe', src: props.url, title: props.title || '自定义前端',
            sandbox: 'allow-scripts allow-forms allow-popups allow-downloads',
            referrerPolicy: 'no-referrer',
            style: height ? { height: height + 'px' } : null,
          })
        )
      );
    }

    /** Config selector: 「配置 · 名称」 plus a caret; the list opens inside the column. */
    function Picker(props) {
      const current = props.options.filter(function (o) { return o.id === props.value; })[0] || props.options[0];
      if (!current) return null;
      return h('button', {
        type: 'button', className: 'hw-pickbtn', 'aria-haspopup': 'listbox', 'aria-expanded': props.open ? 'true' : 'false',
        'aria-label': '配置：' + current.name,
        onClick: props.onToggle,
      }, h('span', { className: 'hw-picklabel' }, '配置'), h('span', { className: 'hw-pickname' }, current.name), h('span', { className: 'hw-caret' }, props.open ? '\u25B4' : '\u25BE'));
    }

    function Page(props) {
      const t = (props && props.t) || function (k) { return DICTS.zh[k] || k; };
      const [configs, setConfigs] = React.useState([]);
      const [configId, setConfigId] = React.useState(function () { return read(CFG_KEY, ''); });
      const [data, setData] = React.useState(null);
      const [state, setState] = React.useState({ busy: true, message: '' });
      const [view, setView] = React.useState(function () { return read(VIEW_KEY, 'overview'); });
      const [prevView, setPrevView] = React.useState('overview');
      const [q, setQ] = React.useState('');
      const [notice, setNotice] = React.useState('');
      const [mode, setMode] = React.useState(function () { return read(MODE_KEY, 'custom'); });
      const [moreOpen, setMoreOpen] = React.useState(false);
      const [switches, setSwitches] = React.useState(null);
      const [switchBusy, setSwitchBusy] = React.useState('');
      const [configOpen, setConfigOpen] = React.useState(false);
      const [proxyOpen, setProxyOpen] = React.useState(false);
      const [proxyDraft, setProxyDraft] = React.useState('');
      const [proxyBusy, setProxyBusy] = React.useState(false);
      const [upd, setUpd] = React.useState(null);
      const [updateBusy, setUpdateBusy] = React.useState(false);
      const [navFade, setNavFade] = React.useState(false);
      const navRef = React.useRef(null);
      const actionsRef = React.useRef(null);
      const loadUpdate = function (force) {
        setUpdateBusy(true);
        window.fetch(UPD + (force ? '?force=1' : ''), { cache: 'no-store' })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (json) { setUpd(json || {}); })
          .catch(function (e) { setUpd({ error: (e && e.message) || '请求失败' }); })
          .then(function () { setUpdateBusy(false); });
      };
      React.useEffect(function () { loadUpdate(false); }, []);
      const hit = function (text) {
        if (!q) return true;
        return String(text || '').toLowerCase().indexOf(q.toLowerCase()) >= 0;
      };
      const rowHit = function (row) {
        const cells = Array.isArray(row) ? row : [row];
        return cells.some(function (cell) { return hit(cell); });
      };

      const load = function (id) {
        setState({ busy: true, message: '' });
        window.fetch(DATA + (id ? '?config=' + encodeURIComponent(id) : ''), { cache: 'no-store' })
          .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
          })
          .then(function (json) {
            setData(json);
            if (json.switches) setSwitches(json.switches);
            if (json.config) { setConfigId(json.config.id); write(CFG_KEY, json.config.id); }
            setState({ busy: false, message: '' });
          })
          .catch(function (e) {
            setState({ busy: false, message: String((e && e.message) || e) });
            if (!data) setData(SNAPSHOT);
          });
      };

      React.useEffect(function () {
        window.fetch(CONFIGS, { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : { configs: [] }; })
          .then(function (json) { setConfigs(json.configs || []); })
          .catch(function () { setConfigs([]); });
        load(read(CFG_KEY, ''));
      }, []);

      const D = data || SNAPSHOT;
      const H = (D.meta && D.meta.headings) || {};

      const all = ['overview', 'facts', 'tensions', 'rules', 'redlines', 'refs', 'terms', 'corpus'];
      const allowed = (D.config && D.config.tabs && D.config.tabs.length) ? D.config.tabs : all;
      const counts0 = { facts: D.facts.length, tensions: D.tensions.length, rules: D.rules.length, redlines: D.redlines.length, refs: D.refs.length, terms: (D.terms && D.terms.total) || 0, corpus: (D.corpus && D.corpus.ready) ? 1 : 0 };
      const tabs = all.filter(function (k) {
        if (k === 'overview') return true;
        if (k === 'corpus') return Boolean(D.corpus && D.corpus.ready);
        if (k === 'terms') return Boolean(D.terms && D.terms.total > 0);
        if (allowed.indexOf(k) < 0) return false;
        return (counts0[k] || 0) > 0;
      });
      const current = tabs.indexOf(view) >= 0 ? view : tabs[0];
      const labels = { overview: t('overview'), facts: t('facts'), tensions: t('tensions'), rules: t('rules'), redlines: t('redlines'), refs: t('refs'), terms: '术语', corpus: '语料' };
      const heads = { overview: t('overview'), facts: t('facts'), tensions: t('tensions'), rules: t('rules'), redlines: t('redlines'), refs: t('refs'), terms: '术语与译名', corpus: '语料检索' };
      const descs = {
        overview: '先看论点，再看它成立的条件链、边界条件与推演。',
        facts: '可查证的事实，以及由它们推出的硬约束。',
        tensions: '互相牵制、暂时调和不了的张力。',
        rules: '判定与写作时遵守的规则。',
        redlines: '不能越过的红线，以及越界时的纪律。',
        refs: '可复用的材料与出处。',
        terms: '术语与译名对照，异译一并收录。',
        corpus: '在本机字幕语料里检索原话。',
      };
      const sections = Array.isArray(D.sections) ? D.sections : [];
      const hasSections = sections.length > 0;
      const fx = D.frontend || null;
      const showCustom = Boolean(fx && mode !== 'builtin');
      const toggleMode = function () {
        const next = showCustom ? 'builtin' : 'custom';
        setMode(next);
        write(MODE_KEY, next);
      };
      const counts = { facts: D.facts.length, tensions: D.tensions.length, rules: D.rules.length, redlines: D.redlines.length, refs: D.refs.length };

      const askWizard = function (kind, config) {
        const r = props.openWizard && props.openWizard(kind, config || null);
        if (r === 'copied') setNotice('提示词已复制，粘到新对话即可');
        if (r === 'failed') setNotice('无法打开新对话，也无法复制');
      };

      const doImport = function (file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          window.fetch('/humanities-workbench/import', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ filename: file.name, text: String(reader.result || '') }),
          })
            .then(function (r) { return r.json(); })
            .then(function (json) {
              if (json.error) { setNotice('导入失败：' + json.error); return; }
              setNotice(json.kind === 'config' ? '已导入配置「' + json.name + '」' : '已存为参考文件「' + json.name + '」');
              if (json.kind === 'config') {
                window.fetch(CONFIGS, { cache: 'no-store' })
                  .then(function (r) { return r.json(); })
                  .then(function (c) { setConfigs(c.configs || []); load(json.id || json.name); })
                  .catch(function () {});
              }
            })
            .catch(function (e) { setNotice('导入失败：' + String((e && e.message) || e)); });
        };
        reader.readAsText(file, 'utf-8');
      };

      /* 提示条 3.2 秒后自动消失 */
      React.useEffect(function () {
        if (!notice) return;
        const timer = window.setTimeout(function () { setNotice(''); }, 3200);
        return function () { window.clearTimeout(timer); };
      }, [notice]);

      /* 下拉在列内展开：Esc 或点到列外都收起 */
      React.useEffect(function () {
        if (!moreOpen && !configOpen) return;
        const onKey = function (e) {
          if (e && e.key === 'Escape') { setMoreOpen(false); setConfigOpen(false); }
        };
        const onDown = function (e) {
          const el = actionsRef.current;
          if (el && e && e.target && typeof el.contains === 'function' && !el.contains(e.target)) { setMoreOpen(false); setConfigOpen(false); }
        };
        window.addEventListener('keydown', onKey);
        window.addEventListener('mousedown', onDown);
        return function () {
          window.removeEventListener('keydown', onKey);
          window.removeEventListener('mousedown', onDown);
        };
      }, [moreOpen, configOpen]);

      /* 页签溢出时才加两端渐隐 */
      const tabsKey = tabs.join(',');
      React.useEffect(function () {
        const el = navRef.current;
        if (!el || typeof el.addEventListener !== 'function') return;
        const sync = function () { setNavFade(el.scrollWidth > el.clientWidth + 2); };
        sync();
        window.addEventListener('resize', sync);
        return function () { window.removeEventListener('resize', sync); };
      }, [tabsKey]);

      const emptyState = function (text) { return h('div', { className: 'hw-empty' }, text); };
      const noMatch = function () { return h('div', { className: 'hw-empty' }, '没有匹配「' + q + '」的内容'); };
      const kvCard = function (r, i) {
        return h('div', { key: i, className: 'hw-card' },
          h('div', { className: 'hw-row' },
            h('div', { className: 'hw-k' }, r[0]),
            h('div', { className: 'hw-v' }, r[1], r[2] ? h('div', { className: 'hw-note' }, r[2]) : null)
          )
        );
      };

      function metrics() {
        const items = [
          [String((D.rules || []).length), '规则'],
          [String((D.redlines || []).length), '红线'],
          [String((D.refs || []).length), '参考册'],
          [String((D.terms && D.terms.total) || 0), '术语表'],
        ];
        return h('div', { className: 'hw-metrics' }, items.map(function (k, i) {
          return h('div', { key: i, className: 'hw-metric' }, h('b', null, k[0]), h('span', null, k[1]));
        }));
      }

      function overview() {
        const chain = (D.chain || []).filter(rowHit);
        const bound = (D.boundary || []).filter(rowHit);
        const thesis = hit(D.thesis) ? D.thesis : '';
        const derive = hit(D.overdetermination) ? D.overdetermination : '';
        if (q && !chain.length && !bound.length && !thesis && !derive) return noMatch();
        return h('div', null,
          thesis ? h('p', { className: 'hw-thesis' }, thesis) : null,
          !q ? metrics() : null,
          chain.length || bound.length ? h('section', { className: 'hw-section' },
            h('h2', { className: 'hw-h2' }, H.chain || '条件链'),
            h('div', { className: 'hw-flow' },
              h('ol', { className: 'hw-ladder' }, chain.map(function (n, i) {
                const text = typeof n === 'string' ? n : n[0];
                return h('li', { key: i, className: 'hw-node' },
                  h('span', { className: 'hw-num' }, i + 1),
                  h('span', { className: 'hw-nodetext' }, text));
              })),
              bound.length ? h('aside', { className: 'hw-bound' },
                h('div', { className: 'hw-label' }, '边界条件'),
                bound.map(function (b, i) { return h('p', { key: i }, b); })
              ) : null
            )
          ) : null,
          derive ? h('div', { className: 'hw-derive' },
            h('div', { className: 'hw-label' }, '推演'),
            h('p', null, derive)
          ) : null
        );
      }

      function facts() {
        const items = D.facts || [];
        const shown = items.filter(rowHit);
        const inf = (D.inferences || []).filter(hit);
        if (!items.length && !(D.inferences || []).length) return emptyState('这一套配置还没有写事实。');
        if (q && !shown.length && !inf.length) return noMatch();
        return h('div', null,
          shown.length ? h('section', { className: 'hw-section' },
            h('h2', { className: 'hw-h2' }, H.facts || '事实'),
            h('div', { className: 'hw-stack' }, shown.map(kvCard))
          ) : null,
          inf.length ? h('section', { className: 'hw-section' },
            h('h2', { className: 'hw-h2' }, H.inferences || '硬约束'),
            h('div', { className: 'hw-card' }, h('ul', { className: 'hw-ul' }, inf.map(function (x, i) { return h('li', { key: i }, x); })))
          ) : null
        );
      }

      function tensions() {
        const items = D.tensions || [];
        const shown = items.filter(rowHit);
        if (!items.length) return emptyState('这一套配置还没有写张力。');
        if (!shown.length) return noMatch();
        return h('div', { className: 'hw-stack' }, shown.map(kvCard));
      }

      function rules() {
        const items = D.rules || [];
        const shown = items.filter(rowHit);
        if (!items.length) return emptyState('这一套配置还没有写规则。');
        if (!shown.length) return noMatch();
        return h('div', { className: 'hw-stack' }, shown.map(function (r, i) {
          return h('div', { key: i, className: 'hw-card' },
            h('div', { className: 'hw-rulehead' },
              h('span', { className: 'hw-ruleid' }, r[0]),
              h('h3', { className: 'hw-ruletitle' }, r[1])
            ),
            r[2] ? h('p', { className: 'hw-rulebody' }, r[2]) : null
          );
        }));
      }

      function redlines() {
        const items = D.redlines || [];
        const shown = items.filter(rowHit);
        const disc = (Array.isArray(D.judgment) ? D.judgment : []).filter(hit);
        const note = hit(D.redlineNote) ? D.redlineNote : '';
        if (!items.length && !disc.length) return emptyState('这一套配置还没有写红线。');
        if (q && !shown.length && !disc.length && !note) return noMatch();
        return h('div', null,
          shown.length ? h('div', { className: 'hw-stack' }, shown.map(kvCard)) : null,
          note ? h('div', { className: 'hw-card', style: { marginTop: '16px' } }, h('div', { className: 'hw-quote' }, note)) : null,
          disc.length ? h('div', { className: 'hw-card', style: { marginTop: '16px' } },
            h('div', { className: 'hw-label' }, '纪律：'),
            h('ol', { className: 'hw-ol', style: { marginTop: '8px' } }, disc.map(function (s, i) { return h('li', { key: i }, s); }))
          ) : null
        );
      }

      function refs() {
        const items = D.refs || [];
        const shown = items.filter(rowHit);
        const mats = D.materials || [];
        if (!items.length) return emptyState('这一套配置还没有参考册。');
        if (!shown.length) return noMatch();
        return h('div', null,
          !q && mats.length ? h('div', { className: 'hw-stats' }, mats.map(function (k, i) {
            return h('div', { key: i }, h('b', null, k[0]), k[1]);
          })) : null,
          h('div', { className: 'hw-grid', style: { marginTop: '16px' } }, shown.map(function (r, i) {
            return h('div', { key: i, className: 'hw-card' },
              h('h3', { className: 'hw-refhead' }, r[1]),
              h('div', { className: 'hw-refmeta' }, r[0]),
              r[2] ? h('p', { className: 'hw-refbody' }, r[2]) : null
            );
          }))
        );
      }

      function termCards() {
        const list = (D.terms && D.terms.list) || [];
        const shown = list.filter(function (t) { return hit(t[0]) || hit(t[1]) || hit(t[3]) || hit(t[4]); });
        if (!list.length) return emptyState('词表是空的。');
        if (!shown.length) return noMatch();
        return h('div', null,
          h('div', { className: 'hw-card' }, '共 ' + list.length + ' 条。中文名、原文与异译都能查；词表外的词按第 21 册四步查证，不要临时造一个顺口的译名。'),
          h('div', { className: 'hw-grid', style: { marginTop: '16px' } }, shown.map(function (t, i) {
            return h('div', { key: i, className: 'hw-card' },
              h('div', { className: 'hw-termhead' },
                h('h3', { className: 'hw-termzh' }, t[0]),
                t[1] ? h('span', { className: 'hw-termorig' }, t[1]) : null,
                t[2] ? h('span', { className: 'hw-termperiod' }, t[2]) : null
              ),
              t[3] ? h('div', { className: 'hw-termline' }, '又译 ' + t[3]) : null,
              t[4] ? h('div', { className: 'hw-termline hw-note' }, t[4]) : null
            );
          }))
        );
      }

      function blockOf(spec, index) {
        if (!spec || !spec.kind) return null;
        const items = spec.items || [];
        const title = spec.title ? h('h2', { className: 'hw-h2' }, spec.title) : null;
        const wrap = function (node) { return h('section', { key: index, className: 'hw-section' }, title, node); };
        if (spec.kind === 'heading') return h('h2', { key: index, className: 'hw-h2' }, spec.text || spec.title || '');
        if (spec.kind === 'lede' || spec.kind === 'prose') return h('p', { key: index, className: 'hw-lede' }, spec.text || '');
        if (spec.kind === 'quote') return h('div', { key: index, className: 'hw-quote' }, spec.text || '');
        if (spec.kind === 'list') return wrap(h('div', { className: 'hw-card' }, h('ul', { className: 'hw-ul' }, items.map(function (x, j) { return h('li', { key: j }, x); }))));
        if (spec.kind === 'rows') return wrap(h('div', { className: 'hw-stack' }, items.map(function (r, j) { return kvCard(r, j); })));
        if (spec.kind === 'stats') return h('div', { key: index, className: 'hw-stats' }, items.map(function (k, j) {
          return h('div', { key: j }, h('b', null, k[0]), k[1]);
        }));
        if (spec.kind === 'chain') return wrap(h('div', { className: 'hw-flow' },
          h('ol', { className: 'hw-ladder' }, items.map(function (n, j) {
            return h('li', { key: j, className: 'hw-node' }, h('span', { className: 'hw-num' }, j + 1), h('span', { className: 'hw-nodetext' }, String(n)));
          })),
          spec.aside ? h('aside', { className: 'hw-bound' },
            h('div', { className: 'hw-label' }, spec.aside.title || '边界条件'),
            (spec.aside.items || []).map(function (x, j) { return h('p', { key: j }, x); })) : null));
        if (spec.kind === 'table') return wrap(h('div', { className: 'hw-card' }, h('table', { className: 'hw-tbl' },
          h('thead', null, h('tr', null, (spec.columns || []).map(function (c, j) { return h('th', { key: j }, c); }))),
          h('tbody', null, (spec.rows || []).map(function (r, j) {
            return h('tr', { key: j }, (r || []).map(function (c, k) { return h('td', { key: k, 'data-label': (spec.columns || [])[k] || '' }, c); }));
          })))));
        if (spec.kind === 'cards' || spec.kind === 'cols') return wrap(h('div', { className: 'hw-grid' }, items.map(function (c, j) {
          return h('div', { key: j, className: 'hw-card' },
            h('h3', { className: 'hw-refhead' }, c.title || c[0] || ''),
            h('p', { className: 'hw-rulebody' }, c.text || c[1] || ''),
            c.note ? h('div', { className: 'hw-note' }, c.note) : null);
        })));
        return null;
      }

      const showBrowserPage = view === 'browser';
      const body = showBrowserPage
        ? h(BrowserPane, {
            browser: D.browser,
            onChanged: function () { load(configId); },
            onBack: function () { setView(prevView); },
          })
        : showCustom
        ? h(CustomFrame, {
            url: fx.url, title: fx.title, height: fx.height,
            data: D, configs: configs,
            onRefresh: function () { load(configId); },
            onOpen: function (id) { load(id); },
            onNotice: function (text) { setNotice(text); },
          })
        : hasSections
        ? h('div', null, sections.map(function (spec, i) { return blockOf(spec, i); }))
        : current === 'corpus' ? h(CorpusPane, { q: q })
        : current === 'facts' ? facts()
        : current === 'tensions' ? tensions()
        : current === 'rules' ? rules()
        : current === 'redlines' ? redlines()
        : current === 'refs' ? refs()
        : current === 'terms' ? termCards()
        : overview();

      const subPage = showBrowserPage;
      const lampOn = function (key) {
        const s = switches || (D && D.switches) || null;
        return s ? s[key] !== false : true;
      };
      const setSwitch = function (key, value) {
        if (switchBusy) return;
        setSwitchBusy(key);
        const patch = {};
        patch[key] = value;
        window.fetch('/humanities-workbench/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ switches: patch }),
        })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (json) {
            setSwitchBusy('');
            if (json && json.switches) setSwitches(json.switches);
            setNotice(key === 'method'
              ? (value ? '方法论与本地配置已打开：下一个回合模型就能读到这段。' : '方法论与本地配置已关闭：模型那边这一段不再出现。')
              : (value ? '语料关键词提示已打开：问到语料里出现过的词时才提示去检索。' : '语料关键词提示已关闭。'));
          })
          .catch(function (e) { setSwitchBusy(''); setNotice('切换失败：' + String((e && e.message) || e)); });
      };
      const lamp = function (key, label, title) {
        const on = lampOn(key);
        return h('button', {
          type: 'button', className: 'hw-lamp' + (on ? ' on' : ''),
          title: title, 'aria-pressed': on ? 'true' : 'false',
          disabled: switchBusy === key,
          onClick: function () { setSwitch(key, !on); },
        }, h('span', { className: 'hw-dot' + (on ? ' live' : '') }), label + (on ? ' 开' : ' 关'));
      };
      const proxyNow = (D && D.proxy) || null;
      const proxySourceLabel = { file: '面板设置', env: '环境变量', system: '系统设置', probe: '自动探测', none: '未使用' };
      const saveProxy = function (value) {
        setProxyBusy(true);
        window.fetch(PROXY, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ proxy: value }) })
          .then(function (r) { return r.json(); })
          .then(function (json) {
            setProxyBusy(false);
            if (json && json.error) { setNotice('代理设置失败：' + json.error); return; }
            setNotice(json && json.cleared ? '已恢复直连' : '代理已保存');
            load(configId);
          })
          .catch(function (e) { setProxyBusy(false); setNotice('代理设置失败：' + String((e && e.message) || e)); });
      };
      const version = (data && data.version) || (D && D.version) || '';
      const updateNote = !upd ? '' : (upd.error ? '查不到上游：' + upd.error : (upd.behind ? '上游已到 ' + upd.latest + (upd.prerelease ? '（预发布）' : '') : (upd.latest ? '已是最新 ' + upd.latest : '')));
      const updateLink = upd && upd.behind ? (upd.url || '') : '';
      const menu = [
        { key: 'refresh', label: '刷新', title: '重新读取当前配置的数据', disabled: state.busy, run: function () { load(configId); } },
        { key: 'update', label: updateBusy ? '检查更新中' : '检查更新', title: '向 GitHub 取上游最新版本，正式版与预发布版按完整版本号比较，六小时内不重复请求', disabled: updateBusy, run: function () { loadUpdate(true); } },
        { key: 'new', label: '新建配置', title: '先问一组问题，再按回答生成一套配置与配套前端', run: function () { askWizard('new', D.config); } },
        { key: 'refine', label: '完善配置', title: '读当前这套配置与最近的使用，提出增量改动，只改这一套', run: function () { askWizard('refine', D.config); } },
        { key: 'export', label: '导出', title: '把当前这套配置导出成 Markdown', run: function () { props.exportMd && props.exportMd(D, current); } },
      ];
      menu.push({ key: 'proxy', label: '代理设置', title: '查看当前走哪条代理，或直接改成你的机场端口', run: function () { setProxyOpen(!proxyOpen); setProxyDraft(((D.proxy && D.proxy.proxy) || '')); } });
      if (fx) menu.push({ key: 'mode', label: showCustom ? '内置视图' : '自定义前端', title: '在自定义前端与内置视图之间切换' + (fx.title ? '：' + fx.title : ''), run: toggleMode });

      const header = subPage
        ? h('div', { className: 'hw-top' },
            h('div', { className: 'hw-topin' },
              h('div', { className: 'hw-subhead' },
                h('button', { type: 'button', className: 'hw-btn', onClick: function () { setView(prevView); } }, '← 返回'),
                h('h1', null, '登录与抓取'),
                h('span', { className: 'hw-pill' + (D.browser && D.browser.running ? ' live' : '') }, D.browser && D.browser.running ? '浏览器运行中' : '未启动')
              )
            )
          )
        : h('div', { className: 'hw-top' },
            h('div', { className: 'hw-topin' },
              h('div', { className: 'hw-brand' },
                h('div', { className: 'hw-title' }, t('title')),
                h('span', { className: 'hw-ver', title: '当前安装的版本' }, 'v' + version),
                h('a', { className: 'hw-credit', href: 'https://b23.tv/mNKRdjZ', target: '_blank', rel: 'noopener noreferrer' }, '技术红茶@bilibili')
              ),
              h('div', { className: 'hw-status' },
                lamp('method', '方法论', '方法论与本地配置进不进模型上下文：绿灯进，红灯不进；点一下切换。'),
                lamp('corpus', '语料关键词', '问到本机字幕语料里出现过的词时，才提示去检索；点一下切换。')
              ),
              h('div', { className: 'hw-actions', ref: actionsRef },
                configs.length > 1 ? h(Picker, {
                  options: configs, value: configId || (configs[0] && configs[0].id),
                  open: configOpen,
                  onToggle: function () { setConfigOpen(!configOpen); setMoreOpen(false); },
                  onChange: function (id) { setConfigOpen(false); load(id); },
                }) : null,
                h('button', { type: 'button', className: 'hw-btn', onClick: function () { setPrevView(current); setView('browser'); } }, '登录与抓取'),
                h('div', { className: 'hw-searchwrap' },
                  h('input', {
                    className: 'hw-search', type: 'search', value: q, placeholder: '搜索本页', 'aria-label': '搜索本页内容',
                    onChange: function (e) { setQ(e.target.value); },
                  }),
                  h('button', {
                    type: 'button', className: 'hw-clear', 'aria-label': '清除搜索', title: '清除搜索',
                    disabled: !q, onClick: function () { setQ(''); },
                  }, '\u00D7')
                ),
                h('button', {
                  type: 'button', className: 'hw-btn hw-more', 'aria-haspopup': 'menu', 'aria-expanded': moreOpen,
                  'aria-label': '维护', title: (updateNote ? updateNote + '。' : '') + '配置维护：刷新、新建、导入、导出、完善、检查更新',
                  onClick: function () { setMoreOpen(!moreOpen); setConfigOpen(false); },
                }, '\u22EF'),
                configOpen && configs.length > 1 ? h('div', { className: 'hw-sheet', role: 'listbox', 'aria-label': '配置' },
                  configs.map(function (o) {
                    const on = o.id === (configId || (configs[0] && configs[0].id));
                    return h('button', {
                      key: o.id, type: 'button', role: 'option', 'aria-selected': on ? 'true' : 'false',
                      className: on ? 'hw-opt on' : 'hw-opt',
                      onClick: function () { setConfigOpen(false); load(o.id); },
                    }, h('span', { className: 'hw-optname' }, o.name), on ? h('span', { className: 'hw-optmark' }, '当前') : null);
                  })
                ) : null,
                moreOpen ? h('div', { className: 'hw-sheet', role: 'menu' },
                  updateLink ? h('a', { className: 'hw-opt', href: updateLink, target: '_blank', rel: 'noopener noreferrer' }, h('span', { className: 'hw-optname' }, '上游有 ' + upd.latest + '，看更新说明')) : null,
                  menu.map(function (row) {
                    return h('button', {
                      key: row.key, type: 'button', role: 'menuitem', className: 'hw-opt',
                      disabled: Boolean(row.disabled), title: row.title || '',
                      onClick: function () { setMoreOpen(false); row.run(); },
                    }, h('span', { className: 'hw-optname' }, row.label));
                  }),
                  h('label', { className: 'hw-opt', title: '导入配置：JSON、Markdown 或纯文本' },
                    h('span', { className: 'hw-optname' }, '导入'),
                    h('input', {
                      type: 'file', accept: '.json,.md,.txt,.markdown', style: { display: 'none' },
                      onChange: function (e) { setMoreOpen(false); doImport(e.target.files && e.target.files[0]); e.target.value = ''; },
                    })
                  )
                ) : null
              ),
            proxyOpen ? h('div', { className: 'hw-proxycard' },
              h('div', { className: 'hw-proxyhead' }, '代理',
                h('span', { className: 'hw-pill' + (proxyNow && proxyNow.proxy ? ' live' : '') },
                  proxySourceLabel[(proxyNow && proxyNow.source) || 'none'] || '未知')),
              h('p', { className: 'hw-note' },
                proxyNow && proxyNow.proxy
                  ? '当前走 ' + proxyNow.proxy + (proxyNow.mode === 'socks-unsupported' ? '，但 SOCKS 不被 Node 侧支持，请填 HTTP 端口' : '')
                  : '当前没有用代理，直连外网。机场的 HTTP 端口一般是 7890 或 7897；填上后浏览器与抓取会一起走它。'),
              h('div', { className: 'hw-paneaction' },
                h('input', {
                  className: 'hw-field', type: 'text', value: proxyDraft, placeholder: 'http://127.0.0.1:7890',
                  'aria-label': '代理地址', onChange: function (e) { setProxyDraft(e.target.value); },
                }),
                h('button', { type: 'button', className: 'hw-btn', disabled: proxyBusy,
                  onClick: function () { saveProxy(proxyDraft); } }, proxyBusy ? '保存中' : '保存'),
                h('button', { type: 'button', className: 'hw-btn', disabled: proxyBusy || !(proxyNow && proxyNow.proxy),
                  onClick: function () { saveProxy(''); } }, '恢复直连')
              )
            ) : null
            )
          );

      const nav = (subPage || hasSections || showCustom) ? null : h('div', { className: 'hw-nav' },
        h('div', { className: 'hw-navin' },
          h('div', { className: 'hw-tabs' + (navFade ? ' hw-fade' : ''), role: 'tablist', ref: navRef }, tabs.map(function (key) {
            return h('button', {
              key: key, type: 'button', role: 'tab', className: 'hw-tab',
              'aria-selected': current === key ? 'true' : 'false',
              onClick: function () { setView(key); write(VIEW_KEY, key); },
            }, labels[key], counts[key] == null ? null : h('i', null, counts[key]));
          }))
        )
      );

      const headTitle = showCustom ? (fx.title || '自定义前端')
        : hasSections ? ((D.config && D.config.name) || '配置内容')
        : (heads[current] || '');
      const headDesc = showCustom ? '这套配置自带一份前端，隔离在自己的帧里运行。'
        : hasSections ? '这套配置用自己的段落结构。'
        : (descs[current] || '');
      const pagehead = subPage ? null : h('div', { className: 'hw-pagehead' },
        h('h1', null, headTitle),
        h('p', null, headDesc)
      );

      return h('div', { className: 'hw' },
        h('style', null, CSS),
        header,
        nav,
        h('div', { className: 'hw-main' },
          pagehead,
          h('div', { className: 'hw-body' + (subPage ? '' : ' hw-tabpanel'), role: subPage ? null : 'tabpanel' }, state.busy && !data ? emptyState('正在读取这套配置…') : body),
          state.message ? h('div', { className: 'hw-alert' }, state.message) : null,
          D.frontendError ? h('div', { className: 'hw-alert' }, '自定义前端未启用：' + D.frontendError) : null
        ),
        notice ? h('div', { className: 'hw-toast', role: 'status', 'aria-live': 'polite' }, notice) : null
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(function () { return ctx.locale.register(NS, DICTS); }, 'humanities-workbench: dictionaries');
        const t = ctx.locale.bind(NS);

        /**
         * Two different jobs, two different prompts. Building a set starts from
         * the user's answers; refining one starts from what this set already is.
         */
        const openWizard = function (kind, config) {
          const name = (config && config.name) || '默认配置';
          const id = (config && config.id) || 'default';
          const text = kind === 'refine'
            ? [
                '完善当前这套「人文社科工作台」配置，只改这一套。',
                '配置：' + name + '，文件：~/.dsh/humanities-workbench/configs/' + id + '.json',
                '步骤：',
                '1 先读这个 JSON 与它 skillDir 下的 profile.md、rules.md、panel.json、terms.json，指出与最近使用不符的地方：没人看的栏目、没被用到的规则、缺词的术语表。',
                '2 每次只提三到五条改动，逐条说明依据，等我点头再改。',
                '3 只动这一套配置和它指向的目录，不动其它配置，也不动别的插件。',
                '4 改完用 data.json 带 config 参数验证，再报告改了什么。',
              ].join('\n')
            : [
                '新建一套「人文社科工作台」配置。配置目录：~/.dsh/humanities-workbench/configs/，当前是：' + name,
                '步骤：',
                '1 先问我五件事：研究领域与时段；常用材料类型（档案、报刊、论文、影像）；判断框架与要避开的立场；需要哪些栏目；前端怎么做（用内置排版，还是自己写一份 HTML）。',
                '2 按回答写 <id>.json，字段 id、name、skillDir、subsDir、tabs、note。要独立画像时把 humanities-research 复制到新目录，不要覆盖已有目录。',
                '3 要自定义前端就在该目录放 frontend/index.html，并在配置里写 frontend 字段；不同配置可以各自指向不同的前端。',
                '4 用 data.json 带 config 参数校验规则与参考册数量。',
                '5 报告新建了什么，不动其它配置，也不动别的插件。',
              ].join('\n');
          const ui = ctx.get('uiWorkspace');
          if (ui && typeof ui.startSession === 'function') {
            ui.startSession(undefined, { prompt: text, whenDraftExists: 'replace' });
            return 'opened';
          }
          try { window.navigator.clipboard.writeText(text); return 'copied'; } catch (e) { return 'failed'; }
        };

        const exportMd = function (D, tab) {
          const out = [];
          const push = function (s) { out.push(s); };
          push('# ' + ((D.config && D.config.name) || 'humanities') + '（' + tab + '）');
          push('');
          if (tab === 'overview') {
            push(D.thesis || '');
            push('');
            (D.chain || []).forEach(function (c, i) { push((i + 1) + '. ' + (typeof c === 'string' ? c : c[0])); });
            push('');
            (D.boundary || []).forEach(function (b) { push('> 边界条件：' + b); });
            if (D.overdetermination) { push(''); push(D.overdetermination); }
          } else if (tab === 'rules') {
            (D.rules || []).forEach(function (r) { push('## ' + r[0] + ' ' + r[1]); push(''); push(r[2] || ''); push(''); });
          } else if (tab === 'refs') {
            (D.refs || []).forEach(function (r) { push('- **' + r[0] + '** ' + r[1] + '：' + (r[2] || '')); });
          } else {
            (D[tab] || []).forEach(function (r) { push('- ' + [].concat(r).filter(Boolean).join('，')); });
            if (tab === 'redlines' && Array.isArray(D.judgment) && D.judgment.length) {
              push('');
              push('## 纪律');
              push('');
              D.judgment.forEach(function (s) { push('- ' + s); });
            }
          }
          const blob = new Blob([out.join('\n')], { type: 'text/markdown;charset=utf-8' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'humanities-' + tab + '.md';
          a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        };

        ctx.slots.inject('main', function () {
          return ctx.slots.register({
            name: 'main', key: PANEL_ID, locale: NS,
            inject: function () { return { t: t, openWizard: openWizard, exportMd: exportMd }; },
          }, Page);
        });
        ctx.slots.inject('sidebar.panellist', function () {
          return ctx.slots.register({
            name: 'sidebar.panellist', id: PANEL_ID, order: 1,
            label: function () { return t('panel'); }, locale: NS,
          }, PanelIcon);
        });
      },
    };
  },
});