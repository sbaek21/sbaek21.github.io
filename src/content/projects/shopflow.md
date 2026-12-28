---
title: "ShopFlow"
description: "Commerce app with hybrid search and concurrency-safe orders."
dateLabel: "2026 · Personal project"
order: 1
demoURL: "https://shopflow-opal.vercel.app"
repoURL: "https://github.com/sbaek21/ShopFlow"
---

**TypeScript, React, Express, PostgreSQL, Docker**

![Searching for "back up all my photos" in keyword mode, then in hybrid mode](/images/shopflow-search.gif)

## Results

- **No overselling:** when 10 buyers order the last item at the same time, exactly one succeeds.
- **No duplicate orders:** the same checkout sent 5 times at once creates one order.
- **Better search:** hybrid search scores 0.824 nDCG@10 on 74 labeled queries, compared with 0.800 for keyword search.

The order guarantees are tested against a real PostgreSQL database in CI. Products, shoppers, and queries are synthetic.

## Two buyers, one item left

Checking stock and then decrementing it leaves a gap where several orders can all pass the check. I first wrote tests that reproduced the race, then replaced the two steps with a single conditional `UPDATE` inside the order transaction. PostgreSQL re-checks the condition under the row lock, so only one buyer can take the last unit. [See the pull request](https://github.com/sbaek21/ShopFlow/pull/1).

## Retried checkouts

A double click or a network retry can send the same checkout twice. Each checkout can carry an idempotency key backed by a unique index. If two retries race, the losing transaction rolls back, including its stock change, and returns the original order.

## Searching by need, not by name

For "back up all my photos", keyword search returns office chairs, because "back" matches "High-Back". Hybrid search combines keyword ranking (BM25) with sentence embeddings, so storage drives come first.

Hybrid is not always best. Semantic search alone does better on paraphrased queries, so weighting by query type is the next experiment.

The [README](https://github.com/sbaek21/ShopFlow) covers the architecture, the full evaluation, and known limitations.
