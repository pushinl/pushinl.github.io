---
title: "Context Engineering & Post-training Notes for AI Search"
titleZh: "AI 搜索中的 Context Engineering 与后训练笔记"
description: "Starter technical note exploring offline web parsing, Agent Context quality, and GRPO reward design in modern AI Search pipelines."
descriptionZh: "一篇示例技术笔记，探讨现代 AI 搜索链路中的离线网页解析、Agent Context 质量优化与 GRPO 奖励函数设计。"
pubDate: 2026-06-15
tags: ["AI Search", "GRPO", "Context Engineering"]
lang: "bilingual"
featured: true
---

> **Note / 说明**: This is a starter template note pre-configured with Markdown, **KaTeX math rendering**, and **Shiki dual-theme code highlighting**. Edit or replace files in `src/content/notes/` to publish your own technical posts.

## 1. Why Offline Parsing Defines the Ceiling of Agentic Search

In web-enabled LLM reasoning, downstream synthesis quality is bounded by the fidelity of the retrieved **Agent Context**. Raw HTML carries navigation chrome, boilerplate templates, ambiguous publication timestamps, and visual content trapped inside images.

A clean offline Search Tools pipeline systematically addresses three bottlenecks:

1. **Structural Fidelity** — Extracting clean titles, main-body hierarchies, and multi-source publication timestamps rather than noisy DOM text.
2. **Multimodal Completeness** — Deduplicating and running OCR on informative webpage figures so critical charts and tables are visible to text-centric retrievers.
3. **Self-Evolving Post-processing** — Closing the loop with feedback-driven Agent evaluation so extraction heuristics improve continuously on long-tail templates.

## 2. Group-Relative Policy Optimization (GRPO) in Search Alignment

When aligning generation models for search suggestions or open-ended research synthesis, Group-Relative Policy Optimization (GRPO) replaces a separate critic network with group-normalized rewards over $G$ sampled outputs $\{o_1, o_2, \dots, o_G\}$ for a query $q$:

$$
\hat{A}_i = \frac{r_i - \operatorname{mean}(\{r_1, \dots, r_G\})}{\operatorname{std}(\{r_1, \dots, r_G\}) + \varepsilon}
$$

In practical search alignment, composite reward signals often combine **relevance**, **diversity**, and **rubric-grounded faithfulness**:

```python
def compute_search_reward(
    relevance_score: float,
    diversity_bonus: float,
    rubric_pass_rate: float,
    weights: tuple[float, float, float] = (0.5, 0.2, 0.3),
) -> float:
    w_rel, w_div, w_rub = weights
    return w_rel * relevance_score + w_div * diversity_bonus + w_rub * rubric_pass_rate
```

## 3. Writing New Notes

To publish a new note on `pushinl.github.io`, simply drop a `.md` or `.mdx` file into `src/content/notes/` with YAML frontmatter (`title`, `titleZh`, `description`, `pubDate`, `tags`). GitHub Actions automatically rebuilds and deploys the site on every push to `main`.
