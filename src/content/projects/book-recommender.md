---
title: "Book Recommender"
description: "Book recommendations based on what someone tweets about."
dateLabel: "Dec 2024 · Team of four"
order: 6
repoURL: "https://github.com/sbaek21/BookRecommender"
---

**Python, Hugging Face Transformers, scikit-learn, pandas**

Book Recommender reads a person's tweets, works out which book categories match, and suggests books from those categories.

## How it works

1. **Fill in missing data:** a zero-shot classifier assigns categories to books that have none.
2. **Clean the tweets:** links, mentions, and emojis are removed.
3. **Classify the tweets:** the same model predicts which book category fits the person best.
4. **Rank the books:** TF-IDF and cosine similarity compare tweets with book descriptions.

## My contributions

- **Data:** collected book and tweet datasets from Kaggle, along with tweets from the Twitter API, and cleaned them.
- **Missing categories:** used zero-shot classification to label books that had no category.
- **Matching:** worked on classifying tweets into book categories and ranking books by similarity.

This was a team project for a text information systems course (CS 410).
