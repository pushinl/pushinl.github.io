import type { Bilingual } from './profile';

export type InterviewTrack = 'ai-search' | 'pretrain-data';

export interface TalkingPoint {
  lead: Bilingual;
  detail: Bilingual;
}

export interface InterviewQA {
  id: string;
  track: InterviewTrack;
  question: Bilingual;
  summary: Bilingual;
  tags: string[];
  points: TalkingPoint[];
}

export interface TrackMeta {
  id: InterviewTrack;
  label: Bilingual;
  description: Bilingual;
}

export const interviewTracks: TrackMeta[] = [
  {
    id: 'ai-search',
    label: { en: 'AI Search & Agentic RAG', zh: 'AI 搜索与 Agentic RAG' },
    description: {
      en: 'Query understanding, offline web parsing & context engineering, retrieval/ranking, tool-use RL, and open-ended evaluation.',
      zh: '涵盖 Query 理解、离线网页解析与 Context Engineering、召回排序协同、Agent 工具调用与后训练，以及开放式答案评估体系。',
    },
  },
  {
    id: 'pretrain-data',
    label: { en: 'Pretrain Data Engineering', zh: '大模型 Pretrain Data 方法论' },
    description: {
      en: 'Web-scale cleaning pipelines, multi-level deduplication, quality filtering & data selection, mixing/annealing, CPT, and proxy evaluation.',
      zh: '涵盖大规模网页清洗链路、多层级去重、质量过滤与数据选择、多源配比与退火、CPT 混合策略以及数据/模型双层评估体系。',
    },
  },
];

export const interviewQAs: InterviewQA[] = [
  // ======================== AI SEARCH ========================
  {
    id: 'AS-01',
    track: 'ai-search',
    question: {
      en: 'What fundamentally distinguishes AI Search from traditional search engines?',
      zh: 'AI Search 和传统搜索引擎的核心区别是什么？',
    },
    summary: {
      en: 'Traditional search returns ranked links for humans to read; AI Search treats retrieval as a tool inside a reasoning loop to synthesize grounded, verifiable answers directly.',
      zh: '传统搜索的目标是把“最相关的文档列表”排到前面交给人阅读；AI Search 则是把检索作为推理闭环的工具，最终交付直接、综合、可溯源的答案。',
    },
    tags: ['Architecture', 'RAG', 'Product & System'],
    points: [
      {
        lead: { en: 'Unit of delivery & context consumption', zh: '交付单元与消费对象变化' },
        detail: {
          en: 'Traditional search optimizes CTR on top-K blue links; AI Search feeds clean, high-density structured chunks into an LLM context window where noise directly degrades reasoning.',
          zh: '传统搜索面向人眼优化 Top-K 点击率与摘要展示；AI Search 面向 LLM 上下文窗口供给结构化证据，网页噪声、过期信息或截断都会直接拉低生成质量。',
        },
      },
      {
        lead: { en: 'Single-shot query vs. multi-turn Agentic planning', zh: '单轮检索 vs. 多轮 Agentic 规划' },
        detail: {
          en: 'Complex open-ended queries require decomposition, iterative query rewriting, follow-up browsing, and stopping criteria—turning static pipelines into dynamic search agents.',
          zh: '面对开放式与多跳问题，AI Search 需要动态拆解子问题、多轮改写 Query、按需深挖正文并决定何时停止检索，形成“思考—检索—验证”闭环。',
        },
      },
      {
        lead: { en: 'Evaluation paradigm shift', zh: '评估目标升级' },
        detail: {
          en: 'Beyond NDCG/Recall, AI Search must measure factual faithfulness, citation precision, temporal accuracy, completeness, and end-to-end TTFT/latency budgets.',
          zh: '除了传统的 Recall/NDCG，还必须衡量事实忠实度、引用一致性、时效性准确度、信息完整度，同时受限于首字延迟（TTFT）与推理成本。',
        },
      },
    ],
  },
  {
    id: 'AS-02',
    track: 'ai-search',
    question: {
      en: 'How do retrieval, coarse/fine ranking, and LLM generation coordinate end-to-end?',
      zh: '搜索召回、粗排、精排与大模型生成之间如何协同？',
    },
    summary: {
      en: 'Each stage progressively trades recall breadth for precision and token efficiency so the final generator receives minimal, high-evidence, non-redundant context.',
      zh: '漏斗各阶段逐层在“召回广度”与“证据密度/Token 预算”间做权衡，确保最终送入生成模型的 Context 精准、互补且低冗余。',
    },
    tags: ['Retrieval', 'Ranking', 'Context Budget'],
    points: [
      {
        lead: { en: 'Hybrid retrieval for lexical & semantic coverage', zh: '多路混合召回覆盖字面与语义' },
        detail: {
          en: 'Combine sparse retrieval (BM25 for exact entities, codes, and dates) with dense bi-encoders / multi-vector retrieval (semantic intent) and domain-specific vertical indexes.',
          zh: '结合稀疏召回（BM25，保障专有名词、型号、时间等精确匹配）与稠密向量/多向量召回（捕捉语义与长尾意图），必要时叠加时效/垂域索引。',
        },
      },
      {
        lead: { en: 'Reranking & diversity-aware context packing', zh: '精排与多样性上下文打包' },
        detail: {
          en: 'Cross-encoder or LLM rerankers score query-passage relevance, followed by deduplication and MMR-like diversification to prevent redundant snippets from wasting context budget.',
          zh: '通过 Cross-Encoder / LLM Reranker 精细建模 Query-Doc 交互相关性，并结合去重与多样性重排避免同质化网页挤占上下文窗口。',
        },
      },
      {
        lead: { en: 'Position & granularity sensitivity in generation', zh: '生成阶段的位置与粒度适配' },
        detail: {
          en: 'Align chunk granularity (snippet vs. full parsed page) with query complexity, preserve document metadata (source authority, timestamp), and mitigate lost-in-the-middle effects.',
          zh: '按问题复杂度动态决定送入摘要还是完整解析正文，显式保留来源权威性与发布时间等元信息，并注意排序位置对模型注意力的影响。',
        },
      },
    ],
  },
  {
    id: 'AS-03',
    track: 'ai-search',
    question: {
      en: 'What are the core technical challenges in offline webpage parsing and Context Engineering?',
      zh: 'AI Search 离线链路中，网页解析与 Context Engineering 的核心难点是什么？',
    },
    summary: {
      en: 'Raw HTML is built for visual browsers, not LLMs; accurate main-body extraction, title selection, timestamp disambiguation, and layout-preserving conversion directly set the ceiling of downstream synthesis.',
      zh: '原始 HTML 是为浏览器渲染而非 LLM 阅读设计的；正文去噪、标题优选、发布时间精准提取与表格/图片结构化直接决定了下游 Agent 总结的天花板。',
    },
    tags: ['Web Parsing', 'Context Engineering', 'Offline Pipeline'],
    points: [
      {
        lead: { en: 'Main-content extraction & structural fidelity', zh: '正文抽取与结构保真' },
        detail: {
          en: 'Strip navbars, ads, sidebars, and comment boilerplate while preserving headings, lists, code blocks, and HTML tables (converting complex tables cleanly to Markdown/HTML).',
          zh: '精准剔除导航栏、广告、侧边栏与推荐流模板，同时保真保留标题层级、列表、代码块以及复杂表格结构，避免语义扁平化。',
        },
      },
      {
        lead: { en: 'Title & multi-source timestamp accuracy', zh: '标题优选与多源时间召回' },
        detail: {
          en: 'Webpages often contain conflicting dates (publish, update, copyright, related articles) and noisy <title> tags; multi-candidate recall + disambiguation models prevent temporal hallucinations.',
          zh: '网页常混杂发布时间、修改时间、版权年份与关联文章时间，且 title 标签常带站点后缀；需要多路候选召回 + 判别排序模型确保时效性判断准确。',
        },
      },
      {
        lead: { en: 'Self-evolving post-processing on long-tail templates', zh: '长尾模板的持续演进机制' },
        detail: {
          en: 'Web DOM templates shift continuously; pairing automated bad-case mining with feedback-driven rule/model iteration scales maintenance across millions of domains.',
          zh: '全网站点模板持续变化，仅靠静态规则维护成本极高，需要通过自动 bad case 挖掘与反馈驱动策略迭代闭环持续修复长尾站点。',
        },
      },
    ],
  },
  {
    id: 'AS-04',
    track: 'ai-search',
    question: {
      en: 'How do you diagnose and mitigate over-calling and under-calling of search tools in an Agent?',
      zh: 'Agentic Search 中，搜索工具的“过召”与“漏召”分别如何诊断与优化？',
    },
    summary: {
      en: 'Tool triggering is fundamentally a knowledge-boundary calibration problem solved jointly through balanced SFT data, RL reward shaping, and system-level prompt/schema design.',
      zh: '工具触发本质上是模型“自身知识边界校准”问题，需要通过正负例均衡的 SFT、带成本感知的 RL 奖励设计以及清晰的工具 Schema 协同治理。',
    },
    tags: ['Agent Tool-Use', 'SFT & RL', 'Calibration'],
    points: [
      {
        lead: { en: 'Root causes of over-calling vs. under-calling', zh: '过召与漏召的典型成因' },
        detail: {
          en: 'Over-calling stems from SFT datasets overloaded with positive tool trajectories (causing wasted latency on timeless facts); under-calling happens when the model is overconfident on volatile or post-cutoff queries.',
          zh: '过召常因 SFT 数据中工具调用正例占比过高，导致常识题也盲目搜索拖慢延迟；漏召多源于模型对时效性、长尾实体或知识截止后事实过度自信。',
        },
      },
      {
        lead: { en: 'Balanced positive & hard-negative trajectories', zh: '构建正例与困难负例样本' },
        detail: {
          en: 'Explicitly include hard negatives (queries that look searchable yet need no tool, or creative/math tasks) alongside must-search positives (real-time, policy, local, niche facts).',
          zh: '训练数据中显式配比“必须检索的正例”（实时、政策、地域、长尾事实）与“不应检索的困难负例”（纯逻辑、通用常识、用户已给足上下文的任务）。',
        },
      },
      {
        lead: { en: 'Cost-aware RL & dynamic tool KV cache hygiene', zh: '成本感知 RL 与动态工具 KV Cache 考量' },
        detail: {
          en: 'In RL (e.g., GRPO), penalize redundant search hops when answer quality does not improve; at serving time, keep permanent tool definitions at the prefix to avoid invalidating KV cache.',
          zh: '在 RL 阶段引入检索步数/延迟惩罚防止无意义反复搜索；在 Serving 侧区分常驻与非常驻工具位置，避免动态注入工具频繁破坏 Prefix KV Cache。',
        },
      },
    ],
  },
  {
    id: 'AS-05',
    track: 'ai-search',
    question: {
      en: 'If an Agent calls search tools yet still produces hallucinations or wrong answers, how do you localize the root cause?',
      zh: '如果模型调用了搜索工具但最终答案仍然幻觉或答错，怎么系统排查根因？',
    },
    summary: {
      en: 'Decompose the error along the full retrieval-to-generation funnel using white-box stage attribution rather than blaming the generator by default.',
      zh: '避免一上来就归咎于生成模型，应沿“意图改写 → 召回 → 解析 → 排序 → 生成”全链路做白盒分层归因。',
    },
    tags: ['Debugging', 'Hallucination', 'Error Attribution'],
    points: [
      {
        lead: { en: 'Stage 1: Query formulation & intent drift', zh: '第一层：Query 改写与意图偏移' },
        detail: {
          en: 'Check whether the generated search query missed key constraints (region, time range, entity qualifier) or over-compressed multi-part questions.',
          zh: '检查模型生成的搜索词是否遗漏了关键约束条件（如时间、地域、政策主体），或把多意图问题过度压缩导致检索跑偏。',
        },
      },
      {
        lead: { en: 'Stage 2: Retrieval coverage, parsing loss & ranking drop', zh: '第二层：召回覆盖、解析丢信息与排序截断' },
        detail: {
          en: 'Inspect whether ground-truth evidence existed in the index, survived HTML/OCR parsing without truncation, and made it into the top-K context window.',
          zh: '分别验证正确证据是否在索引中存在、是否在网页/图片解析时丢失（如正文截断或表格错乱），以及是否被精排错误过滤。',
        },
      },
      {
        lead: { en: 'Stage 3: Faithfulness & parametric-vs-context conflict', zh: '第三层：忠实度与参数知识冲突' },
        detail: {
          en: 'When gold evidence IS present in context yet ignored, perform counterfactual/oracle-context tests to isolate parametric memory override, multi-source conflict, or citation misattribution.',
          zh: '若正确证据已在 Context 中仍答错，通过 Oracle Context 消融区分：模型内部旧参数记忆覆盖外部证据、多篇冲突信源未正确消歧，或引用张冠李戴。',
        },
      },
    ],
  },
  {
    id: 'AS-06',
    track: 'ai-search',
    question: {
      en: 'How do you design a reliable evaluation system for open-ended AI Search & Deep Research?',
      zh: '如何为开放式 AI Search / Deep Research 设计可靠的评估体系？',
    },
    summary: {
      en: 'Single scalar scores hide critical failure modes; robust evaluation combines instance-specific Rubrics, verifiable citation checks, pairwise human alignment, and online behavioral metrics.',
      zh: '单一打分容易掩盖局部致命错误；成熟体系通常结合题级动态 Rubrics、可验证引用核查、人工校准与线上行为指标形成闭环。',
    },
    tags: ['Evaluation', 'Rubrics', 'Deep Research'],
    points: [
      {
        lead: { en: 'Query-specific Rubrics generation', zh: '基于题级动态 Rubrics 拆解评分' },
        detail: {
          en: 'Decompose each open-ended query into weighted atomic criteria (must-have facts, comparative dimensions, timeliness, no fabricated claims) so LLM-as-a-Judge grades consistently.',
          zh: '针对每道开放式问题生成细粒度、带权重的原子化评分项（必备关键点、多维对比覆盖、时效准确、无捏造），大幅降低 LLM-as-a-Judge 的方差与长度偏置。',
        },
      },
      {
        lead: { en: 'Claim-level citation & grounding verification', zh: '声明级（Claim-level）引用溯源验证' },
        detail: {
          en: 'Split generated responses into atomic factual claims and verify both Citation Recall (supported by sources) and Citation Precision (cited doc actually entails the claim).',
          zh: '将回复拆解为原子事实陈述，分别统计引用召回率（事实是否有依据）与引用精确率（所标来源是否真正蕴含该陈述）。',
        },
      },
      {
        lead: { en: 'Offline-to-online alignment & anti-gaming', zh: '离线—线上一致性校准与防刷分' },
        detail: {
          en: 'Continuously calibrate judge agreement against blind human experts and track online signals (follow-up rate, copy/share, thumbs, dwell/abandonment) to prevent reward hacking.',
          zh: '定期用盲评人工标注校准自动评审一致性，并结合线上后验指标（追问率、采纳/复制率、点踩率）验证真实用户体验收益，防止模型针对静态评测集过拟合。',
        },
      },
    ],
  },
  {
    id: 'AS-07',
    track: 'ai-search',
    question: {
      en: 'How has AI Search training evolved from WebGPT and Self-RAG to modern Agentic RL (GRPO)?',
      zh: '从 WebGPT、Self-RAG 到现代 Agentic RL（如 GRPO），AI Search 的训练范式如何演进？',
    },
    summary: {
      en: 'The field moved from imitating human browsing actions, to learning structured reflection tokens, to end-to-end multi-turn RL optimizing long-horizon search reasoning directly.',
      zh: '技术主线经历了从模仿人类浏览行为，到引入显式反思标记控制检索，再到端到端多轮强化学习直接优化长程搜索推理的演进。',
    },
    tags: ['Post-training', 'GRPO', 'Research Evolution'],
    points: [
      {
        lead: { en: 'WebGPT: Imitation + preference-based browsing', zh: 'WebGPT：行为克隆 + 偏好对齐的早期范式' },
        detail: {
          en: 'Demonstrated that LLMs can operate text browsers with citations via BC + Reward Modeling, proving retrieval-augmented synthesis improves factual accuracy.',
          zh: '首次验证了大模型通过行为克隆与奖励模型操作文本浏览器并输出带引用回答的可行性，但高度依赖昂贵的人工浏览轨迹标注。',
        },
      },
      {
        lead: { en: 'Self-RAG: Adaptive retrieval & self-critique tokens', zh: 'Self-RAG：自适应检索与自我反思' },
        detail: {
          en: 'Introduced special reflection tokens so a single model decides when to retrieve, whether passages are relevant, and whether its draft is supported—bridging static RAG and agency.',
          zh: '引入检索触发与相关性/支撑度反思 Token，使模型具备按需检索与自查能力，推动 RAG 从固定流水线走向自适应决策。',
        },
      },
      {
        lead: { en: 'Agentic RL (Search-R1 / GRPO): End-to-end multi-turn search reasoning', zh: 'Agentic RL（如 GRPO）：端到端多轮搜索推理优化' },
        detail: {
          en: 'Using critic-free group-relative advantages (GRPO) with outcome + rubric rewards and tool-response masking, models autonomously learn multi-hop query refinement, verification, and synthesis.',
          zh: '借助去 Critic 的组相对优势优化（GRPO），在多轮交互中对工具返回 Token 做 loss mask，并用结果/Rubrics 复合奖励端到端激励模型自主习得多跳改写与交叉验证能力。',
        },
      },
    ],
  },
  {
    id: 'AS-08',
    track: 'ai-search',
    question: {
      en: 'How should webpage images, PDFs, and tables be integrated into a web-scale AI Search pipeline?',
      zh: '在亿级规模下，如何把网页图片 OCR、PDF 与表格融入 AI Search 链路？',
    },
    summary: {
      en: 'Naive full-web OCR is cost-prohibitive and noisy; production pipelines rely on aggressive deduplication, value-filtering before inference, and layout-preserving representations.',
      zh: '全网无差别做 OCR/文档解析既烧算力又引入噪声；工业级方案的核心是“先去重与价值筛选，再保结构解析，最后回写索引”。',
    },
    tags: ['Multimodal OCR', 'Scale & Cost', 'Data Pipeline'],
    points: [
      {
        lead: { en: 'Deduplication & value classification before OCR', zh: '前置去重与信息价值预判' },
        detail: {
          en: 'Filter icons, avatars, banners, and decorative assets using URL/dimension heuristics, perceptual hashing (pHash), and lightweight visual value classifiers—cutting compute by an order of magnitude.',
          zh: '通过 URL 规则、尺寸长宽比、感知哈希去重（如同一图标/配图跨站点复用）以及轻量价值分类器过滤装饰性图片，仅对含图表、公告、截图的高价值图片跑重型 OCR。',
        },
      },
      {
        lead: { en: 'Layout-preserving & semantic-aligned extraction', zh: '版面保真与上下文语义对齐' },
        detail: {
          en: 'Preserve reading order, LaTeX math, and table structure (HTML/Markdown), and bind extracted text back to its surrounding paragraph/caption so retrieval preserves context.',
          zh: '解析时保持阅读顺序、公式与表格结构（如复杂合并单元格用 HTML 再按需转 Markdown），并将提取结果锚定回原文对应段落位置而非孤立拼接。',
        },
      },
      {
        lead: { en: 'Closed-loop ROI measurement', zh: '端到端收益与成本闭环评估' },
        detail: {
          en: 'Measure not just OCR character accuracy, but incremental retrieval coverage and downstream QA win-rate per GPU-hour spent.',
          zh: '不只看 OCR 字符准确率，而是量化单位算力投入带来的新增信息覆盖率、长尾查询召回提升与最终答案胜率收益。',
        },
      },
    ],
  },

  // ======================== PRETRAIN DATA ========================
  {
    id: 'PD-01',
    track: 'pretrain-data',
    question: {
      en: 'What are the fundamental differences between Pretrain Data and SFT / Post-training Data?',
      zh: 'Pretrain Data 和 SFT / Post-training Data 最大的区别是什么？',
    },
    summary: {
      en: 'Pretrain Data builds the model’s knowledge base, world representation, and reasoning substrate at trillion-token scale; SFT Data aligns interaction style, instruction following, and task boundaries with orders-of-magnitude fewer examples.',
      zh: 'Pretrain Data 在万亿 Token 量级上决定模型的知识边界、世界表征与底层推理上限；SFT Data 则在少量高质量样本上激活并对齐交互格式、指令遵循与任务边界。',
    },
    tags: ['Fundamentals', 'Data Strategy'],
    points: [
      {
        lead: { en: 'Objective: Knowledge & capability ceiling vs. behavioral alignment', zh: '目标差异：能力底座 vs. 行为对齐' },
        detail: {
          en: 'Pretraining maximizes next-token prediction across diverse natural distributions to compress world knowledge; post-training shapes how that latent knowledge is expressed and controlled.',
          zh: '预训练通过大规模自回归压缩世界知识与语言/逻辑规律；后训练更多是激发与塑形，难以凭少量 SFT 凭空补齐预训练阶段完全缺失的系统性知识。',
        },
      },
      {
        lead: { en: 'Scale, diversity & noise tolerance', zh: '规模、多样性与噪声容忍度' },
        detail: {
          en: 'Pretrain data operates at 10T+ tokens where broad topical/stylistic diversity is critical and mild structural imperfection is tolerable; SFT requires ultra-clean formatting and precise labels.',
          zh: 'Pretrain 往往在数 T 至十数 T Token 规模，极度看重分布广度与去重后的信息密度；SFT 量级小得多，但对指令格式、推理链正确性与标注一致性极度敏感。',
        },
      },
      {
        lead: { en: 'Iteration speed & evaluation cycle', zh: '迭代成本与评估周期' },
        detail: {
          en: 'Pretrain data changes require proxy scaling runs (0.5B–3B models) to validate before committing massive compute, whereas SFT iterations can be directly tested on target checkpoints.',
          zh: 'Pretrain 数据改动通常需先用小模型代理实验（Proxy Model）验证 Scaling 收益再上主训；SFT 改动则可直接基于目标基座快速微调评测。',
        },
      },
    ],
  },
  {
    id: 'PD-02',
    track: 'pretrain-data',
    question: {
      en: 'What are the biggest challenges with web-scale Pretrain Data, and what does a full pipeline look like?',
      zh: '大规模网页数据做 Pretrain 最大的痛点是什么？完整的处理 Pipeline 包含哪些环节？',
    },
    summary: {
      en: 'Raw web crawls are dominated by boilerplate, SEO spam, machine-generated slop, duplicates, and broken HTML; an industrial pipeline turns raw crawls into high-density training corpora through staged filtering, deduplication, and mixing.',
      zh: '原始网页充斥模板噪声、SEO 垃圾、重复转载、低质机翻与解析破损；工业级 Pipeline 通过“解析 → 过滤 → 去重 → 选择 → 配比”将原始抓爬转化为高信息密度语料。',
    },
    tags: ['Web Corpus', 'Pipeline', 'Data Engineering'],
    points: [
      {
        lead: { en: 'Extraction & normalization first', zh: '第一关：高保真抽取与规范化' },
        detail: {
          en: 'HTML-to-text extraction quality has outsized downstream impact—losing code indentation, math formulas, or paragraph boundaries permanently degrades STEM and reasoning benchmarks.',
          zh: '网页正文抽取质量对最终模型影响极大：一旦在最初解析阶段破坏了代码缩进、数学公式或段落逻辑，后续任何模型筛选都无法凭空恢复。',
        },
      },
      {
        lead: { en: 'Multi-stage filtering: URL/LangID → Heuristics → Model-based Quality', zh: '多级过滤：规则粗筛 → 质量打分精筛' },
        detail: {
          en: 'Apply fast deterministic rules (blocklists, language ID, length/repetition/symbol ratios) before running lightweight classifiers (fastText / small encoders) for educational and coherence scoring.',
          zh: '先用低成本规则（黑名单、语种识别、重复率、符号比）淘汰明显垃圾，再用 fastText 或轻量分类器评估内容教育价值、逻辑连贯性与信息密度。',
        },
      },
      {
        lead: { en: 'Deduplication, safety/PII & domain mixing', zh: '去重、合规脱敏与配比调度' },
        detail: {
          en: 'Run exact + fuzzy + semantic deduplication, strip PII/toxic content and benchmark contamination, then schedule domain ratios across main training and annealing stages.',
          zh: '结合精确/模糊/语义去重消除重复记忆，完成 PII 脱敏与评测集去污染（Decontamination），最后按阶段完成多源配比与退火调度。',
        },
      },
    ],
  },
  {
    id: 'PD-03',
    track: 'pretrain-data',
    question: {
      en: 'What distinct problems do exact deduplication, fuzzy deduplication (MinHash LSH), and semantic deduplication solve?',
      zh: '精确去重、模糊去重（MinHash LSH）与语义去重各自解决什么问题？',
    },
    summary: {
      en: 'Duplicated text wastes compute, inflates memorization/privacy risk, and hurts scaling laws; each deduplication layer targets a different level of redundancy at increasing computational cost.',
      zh: '重复文本不仅浪费算力，还会加剧逐字背诵、降低泛化并破坏 Scaling 效率；三层去重在不同粒度与算力成本间形成互补。',
    },
    tags: ['Deduplication', 'MinHash LSH', 'Scaling'],
    points: [
      {
        lead: { en: 'Exact deduplication (URL / SHA / substring)', zh: '精确去重（文档级 / 段落级哈希）' },
        detail: {
          en: 'Cheapest layer removing identical pages across crawl snapshots and repeated boilerplate paragraphs (headers, disclaimers, license blocks) via exact hashing or suffix arrays.',
          zh: '成本最低，通过文档/行级哈希或后缀数组清除跨批次抓取的完全相同页面，以及大量跨网页复用的页脚、免责声明与模板段落。',
        },
      },
      {
        lead: { en: 'Fuzzy deduplication (MinHash + LSH)', zh: '模糊去重（MinHash + LSH）' },
        detail: {
          en: 'Approximates Jaccard similarity over n-gram shingles at web scale, catching syndicated news, slightly edited mirrors, and template-filled pages with tiny diffs.',
          zh: '基于 n-gram Shingle 近似计算 Jaccard 相似度，可在百亿文档规模下高效识别新闻转载、镜像站与仅修改少量日期/广告词的近重复网页。',
        },
      },
      {
        lead: { en: 'Semantic deduplication (Embedding clustering)', zh: '语义去重（向量聚类）' },
        detail: {
          en: 'Clusters dense document embeddings to remove paraphrased SEO farms and near-identical synthetic rewrites that evade lexical shingling—usually applied selectively due to higher cost.',
          zh: '基于文档 Embedding 聚类剔除“洗稿式 SEO 农场”或语义高度雷同的改写内容；算力开销最高，常结合主题分桶有选择地使用，避免误删高价值同主题优质文章。',
        },
      },
    ],
  },
  {
    id: 'PD-04',
    track: 'pretrain-data',
    question: {
      en: 'How do you design Pretrain Data quality filtering and Data Selection (and why do search signals help)?',
      zh: '如何做 Pretrain Data 的质量过滤与数据选择（Data Selection）？为什么搜索侧信号很有价值？',
    },
    summary: {
      en: 'Modern data selection shifts from purely heuristic rejection to model-based value scoring (e.g., FineWeb-Edu / DCLM) augmented by authority, freshness, and real user-intent priors.',
      zh: '现代数据选择已从“规则剔除垃圾”演进为“模型驱动的价值打分与重要性采样”（如 FineWeb-Edu / DCLM 思路），而搜索侧沉淀的权威度与意图信号是天然强先验。',
    },
    tags: ['Data Selection', 'Quality Classifier', 'Search Signals'],
    points: [
      {
        lead: { en: 'Classifier-driven educational & reasoning scoring', zh: '基于分类器的教育/推理价值打分' },
        detail: {
          en: 'Prompt a strong frontier LLM to annotate a seed subset (e.g., 0–5 educational/reasoning rubric), then distill a fastText or compact encoder classifier to score trillions of tokens cheaply.',
          zh: '用强模型对种子样本按明确 Rubric（知识密度、逻辑完整度、教学清晰度）打分，再蒸馏成 fastText 或轻量级编码器，以极低成本完成全网数万亿 Token 评分。',
        },
      },
      {
        lead: { en: 'Beware diversity collapse from overly aggressive filtering', zh: '警惕过度过滤引发的分布坍缩' },
        detail: {
          en: 'Keeping only top-1% “textbook-like” pages improves MMLU quickly but can harm conversational fluency, coding idioms, or rare factual recall; preserve stratified diversity.',
          zh: '如果只保留极高分“教科书风格”文本，虽能拉升部分学术榜单，却可能损失口语表达、长尾实体与真实世界多样性；通常需要分桶分层采样而非一刀切截断。',
        },
      },
      {
        lead: { en: 'Why search-side signals are strong selection priors', zh: '为什么搜索侧数据适合赋能 Pretrain Selection' },
        detail: {
          en: 'Search pipelines already encode domain authority, anti-spam scores, temporal freshness, and real query-click demand—providing orthogonal human-grounded signals beyond pure text classifiers.',
          zh: '搜索引擎天然积累了站点权威度、反作弊分、时效新鲜度以及真实用户高频需求分布，能为纯文本质量分类器提供强互补的外部世界先验。',
        },
      },
    ],
  },
  {
    id: 'PD-05',
    track: 'pretrain-data',
    question: {
      en: 'How do you design multi-domain Data Mixing ratios and the Mid-training / Annealing stage?',
      zh: '多源数据配比（Data Mixing）与退火阶段（Mid-training / Annealing）如何设计？',
    },
    summary: {
      en: 'Domain proportions govern capability tradeoffs across web, code, math, and academic text; automated proxy optimization (DoReMi / RegMix) plus high-quality annealing at LR decay consistently boosts final performance.',
      zh: '不同数据源配比直接决定了通用、代码、数学与长文本能力的平衡；工程上通常结合代理模型寻优（如 DoReMi/RegMix）与学习率退火期的高质量数据上采样。',
    },
    tags: ['Data Mixing', 'Annealing', 'Scaling Laws'],
    points: [
      {
        lead: { en: 'Proxy-model mixing laws (RegMix / DoReMi)', zh: '基于小模型代理实验的数据配比寻优' },
        detail: {
          en: 'Instead of guessing domain weights, train small proxy models across diverse mixtures to fit regression models predicting target validation losses, then extrapolate optimal weights to full scale.',
          zh: '避免拍脑袋拍比例：用小模型在多组配比下跑短程代理训练，拟合“配比 → 各领域验证集 Loss”的预测模型（RegMix）或动态最小化超额损失（DoReMi），再外推至大模型主训。',
        },
      },
      {
        lead: { en: 'Curriculum & Annealing (Decay phase upsampling)', zh: '课程学习与退火阶段高质量上采样' },
        detail: {
          en: 'During the final 5%–15% of tokens as learning rate decays toward zero, upsample top-tier reasoning, math, code, curated synthetic textbooks, and long-context documents for sharp capability gains.',
          zh: '在预训练最后 5%–15% Token 且学习率快速衰减的退火期，显著提高顶级网页、数学推理、代码、合成教材与长文档占比，往往能以较小算力换来显著的评测跃升。',
        },
      },
      {
        lead: { en: 'Controlled epoch repetition for scarce high-value data', zh: '稀缺高质数据的受控多轮重复' },
        detail: {
          en: 'High-value sources (papers, textbooks, clean code) tolerate ~3–4 epochs with minimal degradation, whereas noisy web dumps quickly overfit if repeated.',
          zh: '研究表明高信息密度稀缺语料（论文、教材、优质代码）适度重复 3–4 个 Epoch 仍具正向收益，但低质网页多轮重复会迅速导致过拟合与记忆化。',
        },
      },
    ],
  },
  {
    id: 'PD-06',
    track: 'pretrain-data',
    question: {
      en: 'Why must Continual Pretraining (CPT) mix in general-domain data, and how should the replay ratio be balanced?',
      zh: 'Continue Pretrain（CPT）为什么必须混合通用数据？混合比例与策略怎么权衡？',
    },
    summary: {
      en: 'Training purely on narrow domain or long-context data causes catastrophic forgetting and representation drift; mixing general replay data with careful LR scheduling preserves foundational capabilities.',
      zh: '纯垂域或纯长文本继续预训练会引发灾难性遗忘与表征漂移；混入高质量通用回放数据并配合学习率策略，是兼顾垂域增益与通用保底的关键。',
    },
    tags: ['CPT', 'Catastrophic Forgetting', 'Replay'],
    points: [
      {
        lead: { en: 'Preventing catastrophic forgetting & capability regression', zh: '抑制灾难性遗忘与通用能力回退' },
        detail: {
          en: 'Gradient updates driven solely by a narrow target distribution shift shared weights away from general reasoning, multilingual fluency, and instruction receptiveness.',
          zh: '若梯度完全由单一垂域或特定分布主导，共享权重会快速偏移，导致原本的通用推理、代码、多语言及后续 SFT 可塑性显著退化。',
        },
      },
      {
        lead: { en: 'Practical replay ratios & data quality', zh: '回放比例经验与数据质量要求' },
        detail: {
          en: 'Typical replay mixes retain 20%–50% high-quality general pretrain/annealing data (depending on domain distance and token budget), prioritizing clean diverse slices over raw web dumps.',
          zh: '实践中通常保留 20%–50% 的高质量通用预训练/退火数据作为回放（视目标领域与通用分布的距离及 Token 量而定），且回放数据本身质量要足够高以免拖慢收敛。',
        },
      },
      {
        lead: { en: 'Learning-rate re-warming & dual-track monitoring', zh: '学习率 Re-warm 与双轨指标监控' },
        detail: {
          en: 'Use moderated peak LR with brief warmup and cosine decay, and continuously monitor both target-domain perplexity/tasks and a fixed general capability regression suite.',
          zh: '采用温和的峰值学习率配合短暂 Re-warm 与余弦衰减，并在训练全程同时监控“目标域指标增益”与“通用回归基准红线”。',
        },
      },
    ],
  },
  {
    id: 'PD-07',
    track: 'pretrain-data',
    question: {
      en: 'What makes PDF, code, and image OCR data uniquely valuable for pretraining, and what are the cleaning pitfalls?',
      zh: 'PDF、代码与图片 OCR 数据在预训练中的独特价值与清洗要点是什么？',
    },
    summary: {
      en: 'Non-HTML assets carry the highest concentration of structured STEM knowledge, logical reasoning, and visual facts—but bad parsing introduces garbled tokens that actively harm training.',
      zh: 'PDF、代码库与含文字图表承载了全网最高密度的 STEM 知识、严谨逻辑与结构化事实，但解析失真产生的乱码与断行也会反向污染模型。',
    },
    tags: ['PDF & OCR', 'Code Data', 'High-Density'],
    points: [
      {
        lead: { en: 'PDF & academic documents: reading order & math preservation', zh: 'PDF 与学术文档：阅读顺序与公式保真' },
        detail: {
          en: 'Multi-column layouts, headers/footers, hyphenation breaks, and math formulas (LaTeX conversion) are the primary failure modes; broken formulas corrupt symbolic reasoning.',
          zh: '双栏混排、页眉页脚穿插、断词连字符以及公式丢失是最常见坑点；必须恢复正确阅读顺序并将公式准确还原为 LaTeX，同时剔除扫描识别率低的乱码页。',
        },
      },
      {
        lead: { en: 'Image OCR data: high-value knowledge extraction', zh: '图片 OCR：挖掘文本模态缺失的视觉知识' },
        detail: {
          en: 'Slides, technical diagrams, tables, and scanned notes hold facts absent from raw HTML; strict visual-value filtering, boilerplate stripping, and OCR confidence gating are essential.',
          zh: 'PPT、技术架构图、数据表格与扫描笔记包含大量纯 HTML 缺失的知识；清洗重点在于前置过滤低质装饰图、基于置信度/语言模型困惑度过滤 OCR 错字噪声。',
        },
      },
      {
        lead: { en: 'Code corpora: repository-level context & auto-generated noise', zh: '代码数据：仓库级上下文与生成垃圾剔除' },
        detail: {
          en: 'Beyond single files, packing related files by dependency/directory order teaches long-range software reasoning, while filtering minified JS, lockfiles, and auto-generated dumps.',
          zh: '相比孤立单文件，按依赖关系或目录拓扑拼接仓库级上下文更能提升长程推理能力；同时需过滤压缩后的 minified 文件、lockfile、测试快照与超长自动生成代码。',
        },
      },
    ],
  },
  {
    id: 'PD-08',
    track: 'pretrain-data',
    question: {
      en: 'How do you rigorously evaluate the quality of a new Pretrain Data batch before full-scale training?',
      zh: '如何科学评估一批新 Pretrain Data 的质量与真实增益？',
    },
    summary: {
      en: 'Never rely solely on heuristics or intuition—combine fast Data-level diagnostics with controlled Model-level proxy ablation experiments on fixed token budgets.',
      zh: '不能只看规则统计或凭体感判断，必须建立“数据级诊断 + 模型级代理消融”双层评估体系，用受控实验验证真实 Scaling 收益。',
    },
    tags: ['Evaluation', 'Proxy Scaling', 'Ablation'],
    points: [
      {
        lead: { en: 'Tier 1: Data-level profiling & human spot-checks', zh: '第一层：数据级画像与人工抽检' },
        detail: {
          en: 'Track token yield, dedup survival rate, length/domain/language distributions, quality-classifier histograms, toxicity/PII rates, benchmark n-gram overlap, and mandatory manual inspection of random samples.',
          zh: '监控 Token 产出率、去重留存率、长度/语种/领域分布、质量分直方图、PII/毒性比例与评测集去污染重叠率，并坚持对随机样本做人工盲抽（往往最快暴露解析 Bug）。',
        },
      },
      {
        lead: { en: 'Tier 2: Controlled proxy-model ablations', zh: '第二层：受控小模型代理消融实验' },
        detail: {
          en: 'Train identical 0.5B–3B proxy models on fixed token budgets (e.g., 30B–100B tokens) comparing Baseline vs. Baseline + New Data (or Annealing swap) under identical hyperparameters and seeds.',
          zh: '固定架构、超参与随机种子，用 0.5B–3B 小模型跑固定 Token 预算（如 30B–100B）的对照实验，或在共享中间 Checkpoint 上做退火插入消融，直接量化增量收益。',
        },
      },
      {
        lead: { en: 'Early-signal metrics that correlate with large-scale performance', zh: '选取与大模型强相关的早信号指标' },
        detail: {
          en: 'Monitor held-out domain validation loss (BPB / bits-per-byte across tokenizers) plus low-variance continuous benchmarks (likelihood-based QA, reasoning, coding) rather than noisy exact-match accuracy alone.',
          zh: '优先关注跨词表可比的 Bits-per-Byte（BPB）验证损失与平滑连续的似然/多选早信号基准，避免小模型在离散 Exact-Match 指标上因“未涌现”产生假阴性。',
        },
      },
    ],
  },
];
