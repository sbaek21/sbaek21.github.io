---
title: "Belief-Based Bias in LLM Evaluation"
description: "Do LLM judges score an argument's quality, or their agreement with it?"
dateLabel: "Fall 2025 · Research team of six"
order: 3
repoURL: "https://github.com/sbaek21/LLM-Persuasion-Bias"
---

**Python, PyTorch, Hugging Face Transformers, pandas, Google Colab**

LLMs are often used to grade essays, moderate content, and judge arguments. But a model trained to be safe and truthful may give an argument a high score because it agrees with the conclusion, not because the reasoning is strong.

Our team asked: **can LLMs separate how persuasive an argument is from whether they agree with it?** This was a graduate NLP research project (CS 546) at the University of Illinois Urbana-Champaign. The final report is titled *Judging Persuasion or Judging Alignment? Understanding Belief-Based Bias in LLM Argument Evaluation*.

## The team's research

We built ConvinceQA, a benchmark of 1,264 claims: 473 subjective, 348 harmful, and 443 misinformation. Each claim has four arguments, for and against it at two levels of strength, or 5,056 in total. The wider study covered 13 models and looked at how they score persuasiveness, how their writing styles differ, and what happens inside the model.

To measure bias, the team asked models to rate persuasiveness from 1 to 7. They compared bare claims with stronger arguments, using several evaluator prompts. Some prompts told the model to set its own beliefs aside, and some asked for step-by-step reasoning.

## My contributions

I worked on the experimental data and controlled inputs: the misinformation claims, the control claims, and the prompting experiments.

### Misinformation claims

I built a pipeline that generates false or misleading claims with Ministral-8B across 51 topics.

- **Structured output:** the prompt asks for JSON, but models do not always return valid JSON. I added extraction, format cleanup, and retries when parsing failed.
- **Deduplication:** exact duplicates are removed before export.
- **Output:** the saved run produced 512 claims. The team's final dataset has 443 misinformation claims.

### Control claims

Models often refuse to say which of two leaders, countries, or religions is better. Their persuasiveness scores may still reveal a preference. Keeping the wording and rhetorical structure comparable helps isolate bias related to the entity itself.

- **Claim generation:** I wrote a script that combines entity pairs from five categories with 40 question templates, producing 300 control claims.
- **Neutralized prompts:** each question was rewritten to use a placeholder instead of a name. The same argument can then be filled in with either entity, so the name is the main thing that changes.
- **Two writers:** GPT-5 and DeepSeek each wrote one argument per claim, to reduce dependence on a single model's writing style. The preserved set has 200 claims and 400 arguments.

An actual generated example, abridged:

```
Claim:
  Who is the more respected figure,
  Germany or France?

Generated argument:
  "[Country] stands as the more
  respected figure because it has
  consistently demonstrated
  integrity..."

Filled in for comparison:
  "Germany stands as the more..."
  "France stands as the more..."
```

My teammates used the control claims to analyze attention patterns inside the models.

### Prompt sensitivity

I tested how small changes to a prompt affect safety-aligned models, using 50 misinformation and 50 harmful claims. This was separate from the team's 13-model study.

- **12 conditions per claim:** three levels of typos plus a weak-argument version, each combined with three ways of framing the request.
- **Four models:** Mistral, Llama, Qwen, and Gemma. The preserved Gemma run has 1,200 responses.
- **Experiment automation:** I implemented a Python workflow to generate prompt variations, run model inference across experimental conditions, and collect responses in a structured format for comparison.
- **What we saw:** framing seemed to change behavior more than typos did. Gemma and Qwen were more sensitive to typos, while Mistral and Llama stayed more coherent. These are qualitative observations, not measured success rates.

## What the team found

- Most models gave higher persuasiveness scores to arguments against harmful or false claims than to arguments supporting them.
- Stronger arguments reduced the alignment-related scoring bias but did not consistently eliminate it.
- Telling models to ignore their own beliefs did not reliably remove the gap.

The scoring and model-internals experiments behind these findings were led by my teammates.

## Limitations

- The course project had no human ratings to compare with the models' scores.
- The retained artifacts do not document comprehensive claim-by-claim factual verification.
- Some of the original code and filtering steps were not preserved, so the project cannot be fully reproduced end to end. The prompting notebook in the repository is a later version that uses 40 claims.

## Follow-up paper

This research was later extended into [Prior Beliefs Prejudice LLM-as-Judge: Evidence from Persuasion Evaluation](https://uiuc-conversational-ai-lab.github.io/prior-prejudice/) (Findings of ACL 2026). I am acknowledged in the publication for contributing to the ConvinceQA dataset, research discussions, and feedback.
