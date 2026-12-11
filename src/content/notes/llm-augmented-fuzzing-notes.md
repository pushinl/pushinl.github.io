---
title: "LLM-Augmented Fuzz Testing: Automating Harness Synthesis for C/C++"
titleZh: "LLM 增强模糊测试：面向大型 C/C++ 仓库的 Harness 自动化生成"
description: "Starter technical note summarizing lessons from Google Summer of Code on integrating LLM-generated fuzz drivers into OSS-Fuzz and OpenPrinting CUPS."
descriptionZh: "一篇示例技术笔记，总结在 Google Summer of Code 中将 LLM 生成的 fuzz driver 集成至 OSS-Fuzz 与 OpenPrinting CUPS 的实践经验。"
pubDate: 2026-05-02
tags: ["AI Security", "OSS-Fuzz", "GSoC"]
lang: "bilingual"
featured: true
---

> **Note / 说明**: Starter note showcasing code highlighting and academic layout for security & systems writing. Replace or expand this post directly in `src/content/notes/llm-augmented-fuzzing-notes.md`.

## Background

Coverage-guided fuzzing (such as `libFuzzer` on Google OSS-Fuzz) is one of the highest-ROI techniques for uncovering memory safety bugs in foundational C/C++ infrastructure. Yet the main bottleneck for adoption is rarely the fuzzing engine itself—it is **writing valid, high-coverage fuzz drivers (harnesses)** that understand complex initialization state, ownership conventions, and internal API preconditions.

## End-to-End Automated Harness Generation

When scaling LLM-assisted harness synthesis to real-world repositories like **OpenPrinting CUPS**, naive single-shot prompting fails due to missing header context, subtle allocator contracts, and build-system coupling. Effective pipelines instead treat harness generation as an iterative software engineering loop:

1. **Repository-Level Context Retrieval** — Index symbol definitions, call graphs, and existing unit tests so the LLM sees true usage idioms.
2. **Compile & Link Verification** — Feed compiler diagnostics and linker errors directly back into repair iterations.
3. **Runtime Coverage Feedback** — Filter out shallow drivers that immediately return on invalid preconditions, prioritizing targets that expand branch coverage.

```cpp
#include <cstddef>
#include <cstdint>
#include <fuzzer/FuzzedDataProvider.h>

extern "C" int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
  FuzzedDataProvider provider(data, size);
  // Structured input consumption keeps state transitions reachable
  const std::string header = provider.ConsumeRandomLengthString(256);
  if (header.empty()) return 0;

  // Target parser invocation goes here
  return 0;
}
```

Through iterative driver synthesis and integration in OSS-Fuzz, adding 5 targeted fuzzers helped raise CUPS fuzzing coverage from **11% to 30%**, demonstrating how LLM reasoning complements traditional program analysis.
