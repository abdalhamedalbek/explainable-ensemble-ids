# Explainable Ensemble Intrusion Detection System for Smart Campus Networks

[Try the demo](https://abdalhamedalbek.github.io/explainable-ensemble-ids/) · [My GitHub profile](https://github.com/abdalhamedalbek/abdalhamedalbek) · [LinkedIn](https://www.linkedin.com/in/abdalhamed-albek/)

![Project workflow overview](assets/project-overview.svg)

This research project asks how an intrusion detection system can classify network flows while giving an analyst evidence to review. The study combines feature selection, weighted voting across tree models, and SHAP explanations for individual predictions.

## My contribution

I worked on the experimental notebook and presented the data preparation, model comparison, and explainability results. This showcase focuses on the analyst's task of reviewing a classification and its evidence.

## Interactive demo

[Open the interactive demo](https://abdalhamedalbek.github.io/explainable-ensemble-ids/)

Select a synthetic flow and run the replay. The console shows how the prediction combines Extra Trees, Random Forest, and Decision Tree scores, then explains the predicted class with signed TreeSHAP contributions. The displayed values were computed offline by a separate demonstration ensemble trained only on synthetic examples.

## Research approach and limits

The original Python notebook used the CIC-IDS2017 benchmark. It compared feature selection methods and individual and ensemble models with separate training, validation, and held-out test partitions. In the within-benchmark test, the frozen weighted ensemble improved macro-F1 and rare-class recall over the selected individual model. The result is limited to that benchmark and split. SHAP describes the fitted models' behavior and cannot establish causation. [CIC-IDS2017 dataset](https://www.unb.ca/cic/datasets/ids-2017.html)

## Code available for review

This repository includes the static browser demo and [a weighted-vote example](code-excerpts/weighted_vote.py). The training notebook, original data, fitted research models, and manuscript are kept private.

## Related publication

**Explainable Ensemble Intrusion Detection for Smart Campus Networks** — Abdalhamid Albeik, Elif Yıldırım, and İsa Avcı. IMAEC 11 proceedings, pp. 36–46, published October 5, 2026. ISBN: 978-625-90699-3-7. [Read the proceedings](https://ubsder.org/wp-content/uploads/2026/10/11.IMAEC-CONGRESS-BOOK.pdf).

