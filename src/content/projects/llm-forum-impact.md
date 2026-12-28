---
title: "LLMs and Stack Overflow"
description: "How LLM tools changed engagement and answer quality on tech forums."
dateLabel: "Jan – May 2025 · Research team of four"
order: 5
posterURL: "/files/CSS%20Poster.pdf"
repoURL: "https://github.com/sbaek21/llm-forum-qa-impact"
---

**Python, pandas, RapidFuzz, shell scripts**

After ChatGPT was released, did people respond differently on Stack Overflow? Our team studied samples of up to 200,000 comments and 3,000 answers from 2022 to 2024, advised by Professor Eshwar Chandrasekharan.

## My contributions

- **Data pipeline:** extracted, split, and cleaned 100,000+ Stack Overflow comments with shell scripts and Python, balanced by year.
- **Timing features:** grouped comments by thread and measured how long each came after the first response.
- **AI detection scores:** matched detector results to comments with fuzzy matching, then compared them with votes.

## Findings

- AI-generated answers grew but were still a minority.
- Comments written after ChatGPT's release received fewer upvotes on average, though the effect was modest.

AI detectors make mistakes, so the split between human and AI text is an estimate. Read the [full report](/files/Final_Project_Report.pdf).
