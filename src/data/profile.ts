export interface Bilingual {
  en: string;
  zh: string;
}

export interface EducationItem {
  institution: Bilingual;
  department: Bilingual;
  degree: Bilingual;
  period: Bilingual;
  highlights: Bilingual[];
}

export interface ExperienceItem {
  organization: Bilingual;
  team: Bilingual;
  role: Bilingual;
  period: Bilingual;
  tags: string[];
  bullets: Bilingual[];
}

export interface ProjectItem {
  title: Bilingual;
  subtitle: Bilingual;
  period: Bilingual;
  link?: string;
  tags: string[];
  bullets: Bilingual[];
}

export interface SkillPillar {
  title: Bilingual;
  description: Bilingual;
  keywords: string[];
}

export interface HonorItem {
  date: string;
  title: Bilingual;
  tier: Bilingual;
}

export const siteMeta = {
  url: 'https://pushinl.github.io',
  handle: '@pushinl',
  email: 'pushinliu@gmail.com',
  github: 'https://github.com/pushinl',
  cvPdfPath: '/cv',
  name: {
    en: 'Zixuan Liu',
    zh: '刘子瑄',
  },
  title: {
    en: 'Zixuan Liu — AI Search, Agent Post-training & AI Security',
    zh: '刘子瑄 — AI Search、Agent Post-training 与 AI Security',
  },
  description: {
    en: 'Personal academic homepage of Zixuan Liu (刘子瑄), M.Eng. student at Peking University focusing on AI Search, Agent Post-training, and AI Security.',
    zh: '刘子瑄（Zixuan Liu）个人主页，北京大学软件工程硕士研究生，研究方向为 AI Search、Agent Posttrain 与 AI Security。',
  },
};

export const heroData = {
  tagline: {
    en: 'M.Eng. Student at Peking University · LLM AI Search Algorithm @ ByteDance Seed',
    zh: '北京大学软件工程硕士 · 字节跳动 Seed 大模型 AI 搜索算法实习生',
  },
  location: {
    en: 'Beijing, China',
    zh: '中国 · 北京',
  },
  bio: [
    {
      en: 'I am a graduate student in Software Engineering at the School of Software and Microelectronics, Peking University, and previously earned my B.Eng. in Cyberspace Security at Tianjin University (Rank 2/23, GPA 3.71/4.0). My research and engineering work sits at the intersection of AI Search, LLM & Agent Post-training, and AI Security.',
      zh: '我目前就读于北京大学软件与微电子学院软件工程专业，本科毕业于天津大学智能与计算学部网络空间安全专业（综合排名 2/23，GPA 3.71/4.0）。我的研究与工程兴趣聚焦于 AI Search、大模型与 Agent 后训练（Post-training）以及 AI Security。',
    },
    {
      en: 'In industry, I have worked on large-scale LLM AI Search and Agent systems at ByteDance Seed (Doubao Web Search & Offline Data Pipeline), Tencent WeChat Search, and ByteDance TikTok Shop. In open source, I serve as a Google Summer of Code Mentor (2026) and former Contributor (2025) working on LLM-augmented fuzz testing for Google OSS-Fuzz and OpenPrinting.',
      zh: '在工业界实践中，我先后在字节跳动 Seed（豆包联网思考与搜索离线链路）、腾讯微信搜索和字节跳动 TikTok Shop 从事大模型 AI 搜索与 Agent 算法研发；在开源社区中，我担任 Google Summer of Code 2026 Mentor（2025 Contributor），围绕 Google OSS-Fuzz 与 OpenPrinting 探索 LLM 驱动的自动化模糊测试。',
    },
  ] as Bilingual[],
  researchInterests: [
    'AI Search',
    'Agent Post-training',
    'RL / GRPO / OPD',
    'Context Engineering',
    'AI Security & Fuzzing',
  ],
};

export const educationList: EducationItem[] = [
  {
    institution: { en: 'Peking University', zh: '北京大学' },
    department: {
      en: 'School of Software and Microelectronics',
      zh: '软件与微电子学院',
    },
    degree: { en: 'M.Eng. in Software Engineering', zh: '软件工程 · 硕士' },
    period: { en: '2024.09 — 2027.07', zh: '2024.09 — 2027.07' },
    highlights: [
      {
        en: 'Research Focus: AI Search, Agent Post-training, AI Security',
        zh: '研究方向：AI Search, Agent Posttrain, AI Security',
      },
    ],
  },
  {
    institution: { en: 'Tianjin University', zh: '天津大学' },
    department: {
      en: 'College of Intelligence and Computing',
      zh: '智能与计算学部',
    },
    degree: { en: 'B.Eng. in Cyberspace Security', zh: '网络空间安全 · 学士' },
    period: { en: '2020.09 — 2024.07', zh: '2020.09 — 2024.07' },
    highlights: [
      {
        en: 'Overall Rank: 2 / 23 · GPA: 3.71 / 4.0 · China National Scholarship and 10+ honors',
        zh: '本科期间综合排名：2/23，GPA：3.71/4.0，获国家奖学金等十余项荣誉',
      },
    ],
  },
];

export const experienceList: ExperienceItem[] = [
  {
    organization: { en: 'ByteDance', zh: '字节跳动' },
    team: { en: 'Seed', zh: 'Seed' },
    role: {
      en: 'LLM AI Search Algorithm Intern',
      zh: '大模型 AI 搜索算法实习生',
    },
    period: { en: '2026.04 — Present', zh: '2026.04 — 至今' },
    tags: ['Doubao Search', 'Agent Context', 'Web Parsing', 'OCR Pipeline', 'Self-Evolution'],
    bullets: [
      {
        en: 'Contributed to Doubao LLM web-enabled reasoning and offline AI Search data pipelines, spanning web-scale crawling coverage, data quality, and structured parsing.',
        zh: '参与豆包大模型联网思考与 AI 搜索离线数据链路相关工作，包括全网数据抓取覆盖、质量与解析。',
      },
      {
        en: 'Optimized Agent Context via offline Search Tools pipelines and improved parsing models for webpage structuring, boosting retrieval ranking and final Agent synthesis quality.',
        zh: '通过 Search Tools 离线链路优化 Agent Context，针对网页结构化任务优化解析模型，最终提升召回排序与 Agent 总结效果。',
      },
      {
        en: 'Designed title selection and multi-timestamp recall strategies for parsing models, significantly improving precision and recall on title and publish-time extraction.',
        zh: '设计标题选择、多时间召回等方案优化解析模型，实现标题与时间解析准召显著提升。',
      },
      {
        en: 'Refined webpage image OCR parsing and co-designed a hundred-million-scale pipeline covering image crawling, deduplication, OCR inference, and database write-back.',
        zh: '优化网页图片 OCR 解析流程，参与设计亿级网页图片数据抓取、去重、OCR 与刷库回写链路。',
      },
      {
        en: 'Explored self-evolving parsing strategies by building an Agent-driven feedback loop that automatically iterates post-processing rules for timestamp extraction.',
        zh: '探索数据解析策略自进化，基于 Agent 设计反馈驱动的时间解析后处理策略自动化迭代。',
      },
    ],
  },
  {
    organization: { en: 'Tencent', zh: '腾讯' },
    team: { en: 'WeChat Search', zh: '微信搜索' },
    role: {
      en: 'LLM AI Search Algorithm Intern',
      zh: '大模型 AI 搜索算法实习生',
    },
    period: { en: '2025.12 — 2026.04', zh: '2025.12 — 2026.04' },
    tags: ['SFT & GRPO', 'RAG Retrieval', 'Deep Research Agent', 'Rubrics'],
    bullets: [
      {
        en: 'Built core components for WeChat AI Search, training content-understanding models aligned with search quality standards via SFT and GRPO.',
        zh: '深入参与微信 AI 搜索场景建设，基于 SFT 与 GRPO 等方法训练对齐搜索业务标准的内容理解模型。',
      },
      {
        en: 'Designed web retrieval and ranking strategies for RAG, training query policy-intent classifiers and document regional-feature extractors that outperformed baselines across both black-box and white-box evaluations.',
        zh: '针对 RAG 设计网页召回与排序策略，训练 query 政策信息意图识别模型与 doc 地域信息特征提取模型，在黑盒、白盒双重验证场景中对比 baseline 均实现指标正向提升。',
      },
      {
        en: 'Improved Deep Research Agent by constructing a Rubrics Generator pipeline to produce high-quality training and evaluation datasets for open-ended queries.',
        zh: '优化 Deep Research Agent，搭建 Rubrics Generator 链路生产开放式问题的高质量训练评估数据。',
      },
    ],
  },
  {
    organization: { en: 'ByteDance', zh: '字节跳动' },
    team: { en: 'TikTok Shop', zh: 'TikTok Shop' },
    role: {
      en: 'LLM Algorithm Intern',
      zh: '大模型算法实习生',
    },
    period: { en: '2025.06 — 2025.12', zh: '2025.06 — 2025.12' },
    tags: ['Multilingual Search', 'SFT + NER', 'MCP Tool', 'Reward Modeling & GRPO'],
    bullets: [
      {
        en: 'Trained query structuring and intent recognition models for newly launched TikTok Shop markets (Europe, Japan, Brazil, Mexico, etc.) combining LLM SFT with lightweight NER models, delivering measurable online gains.',
        zh: '训练 TikTok 商城新开国（欧洲 / 日本 / 巴西 / 墨西哥等）query 结构化与意图识别模型，采用融合大模型 SFT 与 NER 小模型的技术方案，模型上线后为新开国电商搜索业务带来实际收益。',
      },
      {
        en: 'Built from scratch a RAG + Workflow quality-inspection pipeline for online query structuring and integrated it into an internal e-commerce Agent as an MCP tool, greatly increasing evaluation throughput and bad-case recall.',
        zh: '从零搭建基于 RAG 与 Workflow 编排的线上 query 结构化结果走查质检链路，将其集成至电商内部 Agent 作为 MCP tool，大幅提升模型评估效率与 bad case 检出率，推动构建模型自演进生态。',
      },
      {
        en: 'Trained reward models on online posterior feedback for e-commerce search suggestion generation and designed relevance- and diversity-aware GRPO reward functions, significantly lifting online CTR and conversion rate.',
        zh: '针对电商搜索推荐词生成场景，综合线上后验数据训练奖励模型，并结合相关性、多样性设计 GRPO 奖励函数方案，显著提升线上出词点击率与转化率。',
      },
    ],
  },
];

export const projectList: ProjectItem[] = [
  {
    title: {
      en: 'LLM-Augmented Fuzz Testing',
      zh: 'LLM-Augmented Fuzz Testing',
    },
    subtitle: {
      en: 'Google Summer of Code · Contributor (2025), Mentor (2026)',
      zh: 'Google Summer of Code · Contributor (2025), Mentor (2026)',
    },
    period: { en: '2025 — 2026', zh: '2025 — 2026' },
    link: 'https://github.com/pushinl',
    tags: ['Google OSS-Fuzz', 'OpenPrinting / CUPS', 'Automated Harness Generation', 'C/C++'],
    bullets: [
      {
        en: 'Contributed to Google OSS-Fuzz and OpenPrinting by introducing LLM-assisted rapid fuzz driver integration, adding 5 effective fuzzers and raising CUPS fuzzing coverage from 11% to 30%.',
        zh: '参与 Google OSS-Fuzz 与 OpenPrinting 项目，引入 LLM 实现 fuzz driver 快速集成，新增 5 个有效 fuzzer，将 Linux 打印组件 cups 模糊测试覆盖率从 11% 提升至 30%。',
      },
      {
        en: 'Designed and implemented an end-to-end LLM-based harness generation tool with automated code comprehension, analysis, and synthesis for large C/C++ repositories, outperforming OSS-Fuzz-Gen on libraries such as CUPS.',
        zh: '设计并实现基于 LLM 的 harness 代码生成工具，具备自动化代码理解、分析与生成能力，可对大型 C/C++ 开源仓库进行端到端处理，在 cups 等库上生成的 fuzzer 效果显著优于 OSS-Fuzz-Gen。',
      },
    ],
  },
  {
    title: {
      en: 'LLM-Based SELinux Policy Generation & QA Agent',
      zh: '基于 LLM 的 SELinux 策略生成问答 Agent 系统',
    },
    subtitle: {
      en: 'Domain-Specific Security Agent · SFT & Adapted RAG',
      zh: '垂直领域安全专家 Agent · SFT & 领域适配 RAG',
    },
    period: { en: '2024.12 — 2025.06', zh: '2024.12 — 2025.06' },
    tags: ['SELinux', 'SFT', 'Domain RAG', 'Reasoning Agent'],
    bullets: [
      {
        en: 'Architected a vertical SELinux expert Agent using SFT and RAG to answer natural-language security queries and automatically synthesize valid policies, backed by a curated domain knowledge base and dataset.',
        zh: '基于 SFT 与 RAG 设计 SELinux 垂直领域专家 Agent 系统，可根据用户自然语言询问实现问题解答与策略自动生成，构建垂直领域专属知识库与高质量数据集。',
      },
      {
        en: 'Tailored RAG retrieval and prompting to SELinux policy semantics, substantially improving LLM domain comprehension and reasoning for accurate, production-grade policy generation.',
        zh: '针对 SELinux 理解与应用的实际难点优化与适配 RAG，大幅提升大模型在 SELinux 领域的理解与 Reasoning 能力，实现目标策略的精准生成，满足工业级应用需求。',
      },
    ],
  },
  {
    title: {
      en: 'WePeiYang 4.0 — Open-Source Campus App',
      zh: '微北洋 4.0 — 开源校园服务 APP',
    },
    subtitle: {
      en: 'Official Tianjin University Campus App · Flutter Cross-Platform Migration',
      zh: '天津大学官方校园服务 APP · Flutter 跨平台重构',
    },
    period: { en: '2021.09 — 2022.12', zh: '2021.09 — 2022.12' },
    link: 'https://github.com/twtstudio/WePeiYang-Flutter',
    tags: ['Flutter', 'MVP Architecture', 'Open Source', 'Million-Scale Peak DAU'],
    bullets: [
      {
        en: 'Built core modules for Tianjin University’s official campus app covering course schedules, study rooms, GPA lookup, and campus forum.',
        zh: '天津大学校园服务官方 APP，涵盖课程表、自习室、GPA 查询、校内论坛等多种功能。',
      },
      {
        en: 'Migrated the legacy native Android codebase to Flutter with modular MVP architecture, context-based state management, and unified networking; implemented most of the Qiushi Forum reaching million-level peak DAU.',
        zh: '将上一代项目由原生 Android 平台迁移至 Flutter 跨平台框架，完成代码重构与优化，实现了基于 MVP 架构的模块化方案、基于 context 的状态管理机制与网络请求封装，开发“求实论坛”大部分功能，论坛日活最高达到百万级别。',
      },
    ],
  },
];

export const skillPillars: SkillPillar[] = [
  {
    title: {
      en: 'LLM Architecture & Post-training',
      zh: '大模型架构与后训练',
    },
    description: {
      en: 'Solid mastery of Transformer and modern LLM architectures; hands-on production experience with SFT, RL (GRPO), OPD, large-scale training, tuning, deployment, and inference optimization.',
      zh: '熟悉 Transformer 及各种最新模型架构的基本原理，熟练掌握 SFT、RL、OPD 等多种大模型后训练方法，具备实际业务场景下的大规模模型训练、调优、部署与推理优化经验。',
    },
    keywords: ['Transformer', 'SFT', 'RL / GRPO', 'OPD', 'Reward Modeling', 'Serving & Inference'],
  },
  {
    title: {
      en: 'Agent Systems & AI Search Engineering',
      zh: 'Agent 系统与 AI 搜索全链路',
    },
    description: {
      en: 'Deep understanding of Agent design principles across the full lifecycle—from offline context pipelines and RAG retrieval/ranking to MCP tooling, rubrics-based evaluation, and self-evolving loops.',
      zh: '深入理解 Agent 设计逻辑，熟悉全链路技术原理，能在 AI 搜索等实际优化场景基于大模型设计训练、Serving、评估方案，具备端到端的技术方案设计与实现能力。',
    },
    keywords: ['AI Search', 'Context Engineering', 'RAG', 'MCP', 'Deep Research', 'Evaluation & Rubrics'],
  },
];

export const honorList: HonorItem[] = [
  {
    date: '2025.05',
    title: {
      en: 'National College Students Software Innovation Competition — Software System Security Track',
      zh: '全国大学生软件创新大赛 · 软件系统安全赛道',
    },
    tier: { en: 'National Runner-up (2nd)', zh: '全国亚军' },
  },
  {
    date: '2023.04',
    title: {
      en: '4th "Great Wall Cup" Information Security Ironman Competition',
      zh: '第四届“长城杯”信息安全铁人三项赛',
    },
    tier: { en: 'National Runner-up (2nd)', zh: '全国亚军' },
  },
  {
    date: '2022–2023',
    title: {
      en: 'China National Scholarship (Undergraduate)',
      zh: '本专科生国家奖学金',
    },
    tier: { en: 'National Honor', zh: '国家级荣誉' },
  },
  {
    date: '2022.12',
    title: {
      en: 'Tianjin Collegiate Information Security Attack-Defense Competition',
      zh: '天津市大学生信息安全网络攻防大赛',
    },
    tier: { en: 'Champion (1st)', zh: '冠军' },
  },
  {
    date: '2022.10',
    title: {
      en: '4th "Fifth Space" Cybersecurity Competition',
      zh: '第四届“第五空间”网络安全大赛',
    },
    tier: { en: 'National Champion (1st)', zh: '全国冠军' },
  },
  {
    date: '2022.08',
    title: {
      en: 'National Collegiate Information Security Contest — Innovation & Practical Skills',
      zh: '全国大学生信息安全竞赛 · 创新实践能力赛',
    },
    tier: { en: 'National 2nd Prize', zh: '全国二等奖' },
  },
];
