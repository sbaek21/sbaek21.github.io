---
title: "AggGuard"
description: "Privacy guards that stop RAG assistants from leaking individual data."
dateLabel: "Fall 2026 · Team of three"
order: 2
repoURL: "https://github.com/sbaek21/AggGuard"
---

**Python, PostgreSQL + pgvector, Llama 3.2 (Ollama)**

RAG assistants often block individual records but still answer questions about averages. Two harmless averages can be enough to reveal one person:

```
Engineering, 10 people:
  average salary $150,000

Engineering in Austin, 9 people:
  average salary $145,000

10 x 150,000 - 9 x 145,000
  = $195,000
```

That is the salary of the one engineer outside Austin. AggGuard remembers which groups it has answered, so it refuses the second question.

## How it works

An LLM handles the language, and deterministic code decides whether each answer can be released. Four rules check for small groups, overlapping groups, combinations of earlier answers, and groups that share one sensitive value.

![Plain RAG compared with AggGuard](/images/aggguard-architecture.png)

## My contributions

- **Privacy rules:** built two of the four rules, which refuse groups that are too small or whose members all share the same sensitive value. They work on any dataset the retriever returns.
- **Guarded pipeline:** built the first end-to-end version, which checks access, retrieves the whole group from PostgreSQL, applies the rules, and passes only the approved number to the LLM.
- **Differential privacy baseline:** implemented Laplace noise with a privacy budget per session, so we could compare AggGuard with a standard defense.

## Results

- **Safer:** no attack succeeded on either HR dataset with all four rules on. Some leakage remains on free text: 20% of one attack type on clinical notes, and 1 of 2 attempts of another on email.
- **More accurate:** 75–90% of group questions answered correctly, compared with 0–33% for plain top-k RAG.
- **Compared with differential privacy** on synthetic HR data: 0% attack success and 89.5% accuracy, against 20% and 45.5% for DP at ε = 1.

The test sets are small, with at most 19 questions and 10 attacks per type for each data source, and accuracy was measured with the rules off. The [README](https://github.com/sbaek21/AggGuard) has the full tables and limitations.
