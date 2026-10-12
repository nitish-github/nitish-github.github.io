
# Association rules: item co-occurrences

Association rule learning finds item combinations that frequently appear
together in transactional data. A rule such as `{tea} -> {honey}` describes an
observed relationship in a dataset; it does not establish that buying tea
causes a person to buy honey.

## Core measures

| Measure | Meaning |
| --- | --- |
| Support | Fraction of records containing all items in the itemset. |
| Confidence | Fraction of records with the left side that also contain the right side. |
| Lift | Confidence divided by the overall frequency of the right-side item. |

Support filters very rare patterns. Confidence can look high when the
consequent is already common, so lift helps compare it with that baseline.
Measures do not account for every confounder and can surface many coincidental
rules when the search space is large.

## Search algorithms

Apriori grows candidate itemsets level by level and prunes combinations whose
subsets are infrequent. FP-Growth compresses transactions into a prefix tree
and mines patterns without repeatedly enumerating all candidates.
Eclat uses a vertical representation of item occurrences to intersect
transaction sets. Their efficiency varies with dataset density, item counts,
and implementation.

1. Define what counts as a transaction and handle missing or bundled items.
2. Choose minimum support and rule thresholds based on the use case.
3. Rank and review rules against baselines and domain knowledge.
4. Test proposed interventions separately; co-occurrence is not causal proof.

## Points to remember

1. Support, confidence, and lift answer different questions.
2. Search can produce large volumes of spurious or trivial rules.
3. Validate practical actions with experiments or other causal evidence.

## Notes

Association patterns can expose private behavior in transaction data. Apply
appropriate access controls and privacy safeguards.

---
title: "Association Rules: Item Co-Occurrences"
slug: "association-rules"
summary: "How frequent itemsets and association rules summarize co-occurrence without implying causation."
tags:
  - machine learning
  - unsupervised learning
  - association rules
references:
  - label: "Agrawal, Imielinski, and Swami: Mining association rules"
    url: "https://doi.org/10.1109/ICDM.1993.344318"
createdAt: "2026-10-10T00:00:00.000Z"
updatedAt: "2026-10-10T00:00:00.000Z"
---
