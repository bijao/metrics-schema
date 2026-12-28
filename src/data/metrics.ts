import type {
  Category,
  Direction,
  DirectionMeta,
  Metric,
  RawCategory,
  VizType,
} from '../types'
import { FAMILY_FR, METRIC_FR } from './metricsFr'

/** Direction badge metadata, keyed by direction. */
const DIRECTION: Record<Direction, DirectionMeta> = {
  up: { icon: '↑', text: 'higher', color: '#1f7a3d' },
  down: { icon: '↓', text: 'lower', color: '#b4522f' },
  ctx: { icon: '•', text: 'context', color: '#8a7f6d' },
}

/** The authored source of truth: 6 families, 42 metrics. */
const RAW: RawCategory[] = [
  {
    name: 'Classification',
    tag: 'Discrete labels',
    accent: '#0f6e6e',
    tint: '#eaf2f1',
    metrics: [
      {
        name: 'Accuracy',
        alias: 'proportion correct',
        formula: '(TP+TN)/N',
        measures: 'Share of all predictions that are correct.',
        dir: 'up',
        range: '0–1',
        detail:
          'The most intuitive metric: of every prediction made, how many matched the truth. It weights every prediction and every error type equally, so frequent classes dominate the score.',
        example:
          'A model makes 100 predictions and gets 92 right → accuracy = 92/100 = 0.92.',
        useCases: [
          'Balanced datasets where every class is roughly equally likely and equally important.',
          'A first, quick sanity check before drilling into class-specific behaviour.',
          'Multi-class problems like handwritten-digit or image classification.',
        ],
        watchOut:
          "On imbalanced data it lies. If 99% of transactions are legitimate, a model that always says 'legit' scores 99% accuracy while catching zero fraud.",
      },
      {
        name: 'Precision',
        alias: 'PPV',
        formula: 'TP / (TP+FP)',
        measures: 'Of everything flagged positive, the fraction that truly is.',
        dir: 'up',
        range: '0–1',
        detail:
          "Precision answers 'when the model raises its hand, how often is it right?' It is the metric to optimise when false positives are costly.",
        example:
          'A spam filter flags 40 emails; 36 are truly spam → precision = 36/40 = 0.90. The other 4 were good mail sent to junk.',
        useCases: [
          'Spam and content-moderation filters, where wrongly blocking good items annoys users.',
          'Medical screening follow-ups where each positive triggers an expensive test.',
          'Ad or product recommendation, where you only surface a few high-confidence picks.',
        ],
        watchOut:
          'Precision ignores the positives you missed. A model that flags a single obvious case can hit 100% precision while recall collapses — always pair it with recall.',
      },
      {
        name: 'Recall',
        alias: 'Sensitivity · TPR',
        formula: 'TP / (TP+FN)',
        measures: 'Of all real positives, the fraction the model catches.',
        dir: 'up',
        range: '0–1',
        detail:
          "Recall answers 'of everything that truly was positive, how much did we find?' Optimise it when a missed positive is dangerous.",
        example:
          'In a batch there are 50 fraud cases; the model catches 45 → recall = 45/50 = 0.90. Five frauds slipped through.',
        useCases: [
          'Disease screening, where a missed diagnosis (false negative) is life-threatening.',
          'Fraud and security detection, where letting a bad actor through is expensive.',
          'Search and retrieval where you must not miss relevant documents.',
        ],
        watchOut:
          'You can trivially get 100% recall by flagging everything positive — but precision then craters. Recall alone is only meaningful next to precision.',
      },
      {
        name: 'Specificity',
        alias: 'TNR',
        formula: 'TN / (TN+FP)',
        measures: 'Of all real negatives, the fraction correctly rejected.',
        dir: 'up',
        range: '0–1',
        detail:
          'The mirror image of recall, measured on the negative class: of everything that truly was negative, how much did the model correctly clear?',
        example:
          'Of 200 healthy patients, a test correctly clears 190 → specificity = 190/200 = 0.95. Ten got a false alarm.',
        useCases: [
          'Medical testing, reported alongside sensitivity to describe both error types.',
          'Any screening where false alarms carry a real cost (stress, extra tests).',
          'Building ROC curves, since the x-axis is 1 − specificity.',
        ],
        watchOut:
          'High specificity with low sensitivity means the test rarely false-alarms but also misses real cases. Never read it in isolation.',
      },
      {
        name: 'F1 Score',
        alias: 'F-measure',
        formula: '2·P·R / (P+R)',
        measures: 'Harmonic mean of precision and recall — one balanced number.',
        dir: 'up',
        range: '0–1',
        detail:
          'The harmonic mean punishes imbalance: F1 is only high when BOTH precision and recall are high. It is the go-to single number for imbalanced classification.',
        example:
          'Precision 0.90, recall 0.60 → F1 = 2(.9)(.6)/(.9+.6) = 0.72, pulled well below the simple average of 0.75.',
        useCases: [
          'Imbalanced classification where accuracy is misleading (fraud, churn, rare disease).',
          'Leaderboards and model comparison needing one headline number.',
          'NLP tasks like named-entity recognition and information extraction.',
        ],
        watchOut:
          'F1 weights precision and recall equally, which may not match your costs. If misses hurt more than false alarms, use F2 (β=2) instead.',
      },
      {
        name: 'Fβ Score',
        alias: 'weighted F',
        formula: '(1+β²)PR / (β²P+R)',
        measures: 'Precision/recall trade-off tuned by β.',
        dir: 'up',
        range: '0–1',
        detail:
          'A generalised F-score. β>1 puts more weight on recall; β<1 favours precision. F1 is just the special case β=1.',
        example:
          'With β=2 (recall matters 2× more), precision 0.90 and recall 0.60 give F2 ≈ 0.64 — closer to recall than F1’s 0.72.',
        useCases: [
          'Fraud/medical settings that explicitly value catching positives (β=2) over avoiding false alarms.',
          'Precision-critical filters where β=0.5 tightens the bar for a positive.',
          'Any project where stakeholders can state the relative cost of the two error types.',
        ],
        watchOut:
          'Choosing β is a business decision, not a technical one — pick it from real error costs, and report which β you used.',
      },
      {
        name: 'ROC–AUC',
        alias: 'AUROC',
        formula: '∫ TPR d(FPR)',
        measures: 'Ranking ability across every threshold.',
        dir: 'up',
        range: '0–1',
        detail:
          'The area under the ROC curve equals the probability that the model scores a random positive higher than a random negative. It judges ranking, independent of any threshold.',
        example:
          'AUC = 0.5 is random guessing; 0.85 means 85% of positive/negative pairs are correctly ordered; 1.0 is perfect separation; below 0.5 the ranking is inverted.',
        useCases: [
          'Comparing classifiers before a decision threshold is chosen.',
          'Credit scoring and risk models that rank cases rather than hard-classify them.',
          'Any setting where you want a threshold-independent quality score.',
        ],
        watchOut:
          'On heavily imbalanced data ROC-AUC looks optimistic because true negatives dominate. Prefer PR-AUC when the positive class is rare.',
      },
      {
        name: 'PR–AUC',
        alias: 'Avg. Precision',
        formula: 'area under P–R curve',
        measures: 'Ranking quality focused on the positive class.',
        dir: 'up',
        range: '0–1',
        detail:
          'The area under the precision–recall curve summarises performance on the positive class alone, ignoring the (often huge) pool of true negatives.',
        example:
          'For a 1%-positive dataset, a model might show 0.95 ROC-AUC but only 0.40 PR-AUC — the PR view exposes the real difficulty.',
        useCases: [
          'Rare-event detection: fraud, defects, rare disease, anomaly detection.',
          'Information retrieval and ranking where the positive class is what matters.',
          'Model comparison on severely imbalanced data, replacing ROC-AUC.',
        ],
        watchOut:
          'The baseline PR-AUC equals the positive-class rate, not 0.5 — always compare against that prevalence, not against a fixed number.',
      },
      {
        name: 'Log Loss',
        alias: 'Cross-entropy',
        formula: '−(1/n)Σ[y·log ŷ + (1−y)·log(1−ŷ)]',
        measures: 'How good the predicted probabilities are: calibration and separation together.',
        dir: 'down',
        range: '0–∞',
        detail:
          'Log loss scores probabilities, not just labels. It rewards confident-and-correct and punishes confident-and-wrong very harshly.',
        example:
          'Predicting 0.99 for a case that is actually negative contributes −log(0.01) ≈ 4.6 to the loss — a single arrogant mistake dominates.',
        useCases: [
          'Training objective for logistic regression and neural-network classifiers.',
          'Probability-forecasting competitions (e.g. Kaggle) scored on predicted probabilities.',
          'Any decision system that consumes probabilities, not just hard labels.',
        ],
        watchOut:
          'One overconfident wrong prediction can dwarf hundreds of good ones. Clip probabilities away from 0 and 1 to keep the loss finite.',
      },
      {
        name: 'MCC',
        alias: 'φ coefficient',
        formula: '(TP·TN−FP·FN) / √((TP+FP)(TP+FN)(TN+FP)(TN+FN))',
        measures: 'Balanced quality across all confusion-matrix cells.',
        dir: 'up',
        range: '−1–1',
        detail:
          'The Matthews correlation coefficient is a single correlation between predicted and actual labels that uses all four confusion-matrix quadrants, so it stays honest under imbalance.',
        example:
          'MCC = +1 is perfect, 0 is random, −1 is total disagreement. A model that only looks good because one class is rare will score near 0.',
        useCases: [
          'Imbalanced binary classification needing one trustworthy summary number.',
          'Bioinformatics and genomics, where MCC is a reporting standard.',
          'Sanity-checking a model that shows suspiciously high accuracy or F1.',
        ],
        watchOut:
          'MCC is only defined for binary problems by default; multi-class versions exist but are less intuitive to interpret.',
      },
      {
        name: "Cohen's Kappa",
        alias: 'κ',
        formula: '(pₒ−pₑ)/(1−pₑ)',
        measures: 'Agreement corrected for what chance would give.',
        dir: 'up',
        range: '−1–1',
        detail:
          "Kappa asks how much better than random the agreement is. It subtracts the accuracy you'd expect just by guessing class frequencies.",
        example:
          'Two raters agree 80% of the time, but chance alone predicts 60% agreement → κ = (.80−.60)/(1−.60) = 0.50, only ‘moderate’.',
        useCases: [
          'Inter-annotator agreement when building labelled datasets.',
          'Evaluating a classifier against a naive frequency-based baseline.',
          'Medical and psychological rating studies with multiple assessors.',
        ],
        watchOut:
          "Kappa is sensitive to class prevalence — very skewed distributions can depress κ even when raw agreement is high (the 'kappa paradox').",
      },
      {
        name: 'Balanced Accuracy',
        alias: 'macro recall',
        formula: '(TPR+TNR)/2',
        measures: 'Accuracy that treats each class equally.',
        dir: 'up',
        range: '0–1',
        detail:
          'The average of recall computed per class. It ignores how common each class is, so a rare class counts just as much as a common one.',
        example:
          'If recall is 0.98 on the majority class but 0.40 on the minority, balanced accuracy = (0.98+0.40)/2 = 0.69 — far below plain accuracy.',
        useCases: [
          'Imbalanced multi-class problems where every class matters equally.',
          'Reporting when plain accuracy would flatter the model.',
          'Medical and rare-event settings needing per-class fairness.',
        ],
        watchOut:
          'It hides which class is weak — always inspect the per-class recalls behind the averaged number.',
      },
    ],
  },
  {
    name: 'Regression',
    tag: 'Continuous targets',
    accent: '#b4522f',
    tint: '#f7eae2',
    metrics: [
      {
        name: 'MAE',
        alias: 'L1 error',
        formula: '(1/n)Σ|y−ŷ|',
        measures: "Average size of the errors, in the target's units.",
        dir: 'down',
        range: '0–∞',
        detail:
          "Mean absolute error is the average distance between prediction and truth. Because it doesn't square, every error counts in proportion — it is robust to outliers.",
        example:
          "Errors of 2, 3 and 10 units give MAE = (2+3+10)/3 = 5 units. A '$5 average miss' is directly interpretable.",
        useCases: [
          'House-price or demand forecasting where errors are reported in real units.',
          'Any stakeholder-facing report needing a plain-English error size.',
          "Data with outliers you don't want to over-penalise.",
        ],
        watchOut:
          "MAE's gradient is constant, so it can train more slowly and its optimum is the median, not the mean, of the target.",
      },
      {
        name: 'MSE',
        alias: 'L2 error',
        formula: '(1/n)Σ(y−ŷ)²',
        measures: 'Average squared error — big misses hurt most.',
        dir: 'down',
        range: '0–∞',
        detail:
          'Mean squared error squares each residual, so a single large error dominates. It is smooth and differentiable, which is why it is the classic training loss.',
        example:
          'Errors of 2, 3 and 10 give MSE = (4+9+100)/3 ≈ 37.7 — the 10-unit miss supplies almost all of it.',
        useCases: [
          'The default optimisation objective for linear regression and neural nets.',
          'Situations where large errors are disproportionately unacceptable.',
          'A building block for RMSE and R².',
        ],
        watchOut:
          'Its units are the target squared (e.g. dollars²), so it is hard to interpret directly — report RMSE for communication.',
      },
      {
        name: 'RMSE',
        alias: 'root MSE',
        formula: '√MSE',
        measures: "Typical error size, back in the target's units.",
        dir: 'down',
        range: '0–∞',
        detail:
          'The square root of MSE restores the original units while keeping MSE’s heavy penalty on large errors. It is the most-reported regression metric.',
        example:
          'MSE of 37.7 → RMSE ≈ 6.1 units. Because of squaring, RMSE ≥ MAE always, and the gap grows with outliers.',
        useCases: [
          'Headline error metric in forecasting and Kaggle regression tasks.',
          'Comparing models when large errors matter more than small ones.',
          'Reporting error in interpretable units to non-technical stakeholders.',
        ],
        watchOut:
          'RMSE is dominated by outliers. If a few extreme errors don’t actually matter to you, MAE is the more faithful summary.',
      },
      {
        name: 'RMSLE',
        alias: 'log RMSE',
        formula: '√mean(log-ratio²)',
        measures: 'Relative (percentage-like) error, penalising under-prediction.',
        dir: 'down',
        range: '0–∞',
        detail:
          'Root mean squared log error measures error on a log scale, so it cares about ratios rather than absolute size, and penalises under-prediction more than an over-prediction of the same absolute size.',
        example:
          'For a true value of 1000, predicting 500 costs |ln(501/1001)| ≈ 0.69 while predicting 1500 costs only ≈ 0.41 — same 500-unit miss, but under-forecasting is punished harder.',
        useCases: [
          'Demand and sales forecasting spanning several orders of magnitude.',
          'Targets with exponential growth (traffic, revenue) where % error matters.',
          'Competitions with wide-ranging positive targets.',
        ],
        watchOut:
          'Undefined for negative predictions and sensitive near zero; typically you add 1 (log1p) and require non-negative outputs.',
      },
      {
        name: 'MAPE',
        alias: '% error',
        formula: '(100/n)Σ|(y−ŷ)/y|',
        measures: 'Average error expressed as a percentage.',
        dir: 'down',
        range: '0–∞%',
        detail:
          "Mean absolute percentage error rescales each error by the true value, giving a unit-free percentage that's easy to communicate.",
        example:
          'Predicting 90 when truth is 100 is a 10% error; averaged across all points you get a single ‘% off’ figure.',
        useCases: [
          "Business and finance forecasts reported as '% accuracy'.",
          'Comparing error across products or regions of very different scale.',
          'Executive dashboards where percentages read more naturally than units.',
        ],
        watchOut:
          'It explodes when true values are near zero and asymmetrically punishes over-prediction more than under-prediction — consider sMAPE or WAPE instead.',
      },
      {
        name: 'R²',
        alias: 'coeff. of determ.',
        formula: '1 − SSᵣₑₛ/SSₜₒₜ',
        measures: "Fraction of the target's variance the model explains.",
        dir: 'up',
        range: '−∞–1',
        detail:
          "R² compares your model's errors to a baseline that always predicts the mean. 1.0 is perfect; 0 means no better than the mean; negative means worse than the mean.",
        example:
          'R² = 0.80 means the model accounts for 80% of the variation in the target; the remaining 20% is unexplained.',
        useCases: [
          'Explaining and reporting linear-regression fit quality.',
          "Communicating 'how much of the outcome we can predict' to stakeholders.",
          'Comparing models on the same dataset and target.',
        ],
        watchOut:
          'In least-squares regression, training R² never decreases when you add predictors, so it rewards overfitting — use Adjusted R² when comparing models with different feature counts.',
      },
      {
        name: 'Adjusted R²',
        alias: '—',
        formula: '1−(1−R²)(n−1)/(n−p−1)',
        measures: 'R² penalised for the number of predictors.',
        dir: 'up',
        range: '≤1',
        detail:
          'Adjusted R² docks R² for each feature added, rising only if the new predictor helps more than chance. It enables fair comparison across model sizes.',
        example:
          'Adding a useless feature nudges R² up but usually pulls Adjusted R² down — a built-in signal of pointless complexity.',
        useCases: [
          'Comparing regression models that use different numbers of features.',
          'Feature selection, keeping predictors that actually improve the fit.',
          'Any report where honest fit quality matters more than a flattering number.',
        ],
        watchOut:
          'It still assumes a linear model and can’t detect overfitting from data leakage — always confirm with a held-out test set.',
      },
      {
        name: 'Huber Loss',
        alias: 'smooth L1',
        formula: 'quad. near 0, linear tails',
        measures: 'A robust hybrid of MSE and MAE.',
        dir: 'down',
        range: '0–∞',
        detail:
          'Huber loss behaves like MSE for small errors (smooth, fast training) and like MAE for large ones (robust to outliers), switching at a tunable threshold δ.',
        example:
          'With δ=1, an error of 0.5 is scored quadratically; an error of 10 is scored roughly linearly, so outliers don’t dominate.',
        useCases: [
          "Regression on data with occasional outliers you don't want to overfit.",
          'Robust training for models that would otherwise chase extreme points.',
          "Reinforcement learning value functions (the 'smooth L1' loss).",
        ],
        watchOut:
          'The threshold δ must be tuned to your data’s scale — too small acts like MAE everywhere, too large like MSE everywhere.',
      },
    ],
  },
  {
    name: 'Clustering & Unsupervised',
    tag: 'No labels',
    accent: '#4c3fb0',
    tint: '#ece9f7',
    metrics: [
      {
        name: 'Silhouette',
        alias: '—',
        formula: '(b−a)/max(a,b)',
        measures: 'How well each point sits in its cluster vs. the nearest one.',
        dir: 'up',
        range: '−1–1',
        detail:
          'For each point, a is its average distance to its own cluster and b to the nearest other cluster. Near +1 means tight, well-separated clusters; near 0 means overlapping; negative means likely mis-assigned.',
        example:
          'A point with a=1.0 (own cluster) and b=4.0 (next cluster) scores (4−1)/4 = 0.75 — comfortably in the right group.',
        useCases: [
          'Choosing the number of clusters k by picking the peak average silhouette.',
          'Diagnosing whether clusters are genuinely distinct or overlapping.',
          'Comparing different clustering algorithms on the same data.',
        ],
        watchOut:
          'It assumes roughly convex, similarly-sized clusters and is expensive on large datasets (pairwise distances).',
      },
      {
        name: 'Davies–Bouldin',
        alias: 'DBI',
        formula: 'avg. max similarity',
        measures: 'Average worst-case cluster overlap — lower is tighter.',
        dir: 'down',
        range: '0–∞',
        detail:
          'For each cluster it finds its most-similar neighbour (close centroids, large spread) and averages those worst cases. Lower means clusters are compact and far apart.',
        example:
          'Two tight, distant clusters score near 0; two fat, overlapping ones score high. The best k often minimises DBI.',
        useCases: [
          'Selecting the number of clusters as an alternative to silhouette.',
          'Cheap internal validation when pairwise silhouette is too slow.',
          'Comparing clustering solutions on compactness vs separation.',
        ],
        watchOut:
          'It uses centroids and Euclidean distance, so it favours spherical clusters and can mislead on elongated or density-based shapes.',
      },
      {
        name: 'Calinski–Harabasz',
        alias: 'VRC',
        formula: 'between/within var.',
        measures: 'Ratio of between-cluster to within-cluster variance.',
        dir: 'up',
        range: '0–∞',
        detail:
          "Also called the variance ratio criterion: high when clusters are dense and well-separated. Higher is better, and it's fast to compute.",
        example:
          'Doubling how far apart clusters sit while keeping them tight sends the CH score sharply up.',
        useCases: [
          'Fast selection of k on large datasets where silhouette is too costly.',
          'Internal validation for k-means-style spherical clustering.',
          'Comparing partitions with the same number of samples.',
        ],
        watchOut:
          'The raw value has no upper bound and grows with the number of samples, so only compare it across runs on the same dataset. It also favours convex clusters.',
      },
      {
        name: 'Inertia',
        alias: 'WCSS',
        formula: 'Σ‖x−μ‖²',
        measures: 'Total squared distance of points to their centroids.',
        dir: 'down',
        range: '0–∞',
        detail:
          "Within-cluster sum of squares — exactly what k-means minimises. It always falls as k rises, so you look for the 'elbow' where gains level off.",
        example:
          'Plotting inertia vs k, the curve drops steeply then flattens; the elbow (e.g. k=4) is the pragmatic choice.',
        useCases: [
          'The k-means elbow method for choosing the number of clusters.',
          'Monitoring convergence during iterative clustering.',
          'A quick compactness score for a fixed clustering.',
        ],
        watchOut:
          'It only measures compactness, never separation, and mechanically reaches 0 at k=N — never use it alone to pick k.',
      },
      {
        name: 'Adjusted Rand Index',
        alias: 'ARI',
        formula: 'chance-corrected pairs',
        measures: 'How well clusters match known labels, vs chance.',
        dir: 'up',
        range: '−0.5–1',
        detail:
          'ARI counts pairs of points that two labellings agree on (same cluster or different), then corrects for the agreement expected by chance. 1 is perfect, 0 is random.',
        example:
          "If your clustering perfectly recovers three true groups, ARI = 1.0; if it's random with respect to them, ARI ≈ 0.",
        useCases: [
          'Evaluating clustering when ground-truth labels exist for validation.',
          'Comparing two clustering runs for stability.',
          'Benchmarking clustering algorithms on labelled test sets.',
        ],
        watchOut:
          "It needs ground-truth labels, so it's an external metric — useless for the usual unsupervised case where labels are unavailable.",
      },
      {
        name: 'NMI',
        alias: 'norm. mutual info',
        formula: 'MI(U,V)/mean(H)',
        measures: 'Shared information between a clustering and labels.',
        dir: 'up',
        range: '0–1',
        detail:
          "Normalised mutual information measures how much knowing the cluster tells you about the true label, scaled to 0–1. It's invariant to how clusters are numbered.",
        example:
          'NMI = 1 means the clustering and the labels are perfectly predictive of each other; 0 means independent.',
        useCases: [
          'Comparing clusterings with different numbers of clusters against labels.',
          'Community-detection evaluation in network science.',
          "Any external validation where cluster-label permutation shouldn't matter.",
        ],
        watchOut:
          'Plain (un-adjusted) NMI drifts upward as the number of clusters grows — prefer AMI (adjusted) when cluster counts differ.',
      },
    ],
  },
  {
    name: 'Ranking & Recommendation',
    tag: 'Ordered results',
    accent: '#9a7b1f',
    tint: '#f4eed9',
    metrics: [
      {
        name: 'Precision@k',
        alias: 'P@k',
        formula: 'rel in top-k / k',
        measures: 'How relevant the top-k results are.',
        dir: 'up',
        range: '0–1',
        detail:
          'Of the first k items you show, what fraction are relevant? It matches how users actually consume ranked lists — only the top few.',
        example:
          'If 3 of the top-5 search results are relevant, P@5 = 3/5 = 0.60.',
        useCases: [
          'Search-engine result quality on the first page.',
          'Recommender systems where only a handful of items are shown.',
          'Any ‘top-N’ surface: homepage carousels, autocomplete, feeds.',
        ],
        watchOut:
          'It ignores order within the top-k and the total number of relevant items — a great result at rank 5 counts the same as at rank 1.',
      },
      {
        name: 'Recall@k',
        alias: 'R@k',
        formula: 'rel in top-k / all rel',
        measures: 'Coverage of relevant items within top-k.',
        dir: 'up',
        range: '0–1',
        detail:
          'Of everything that was relevant, what fraction made it into the top k? It captures how much of the good stuff you surfaced.',
        example:
          'If there are 10 relevant items and 4 appear in the top-20, R@20 = 4/10 = 0.40.',
        useCases: [
          'Retrieval stages that feed a downstream re-ranker (recall must be high).',
          'Recommenders judged on how many of each user’s relevant items they surface.',
          'Legal or medical search where missing a relevant document is costly.',
        ],
        watchOut:
          "Recall@k rises trivially as k grows, so it's only meaningful at a fixed, realistic k and read next to Precision@k.",
      },
      {
        name: 'MAP',
        alias: 'mean avg. precision',
        formula: 'mean(AP over queries)',
        measures: 'Ranking quality averaged over many queries.',
        dir: 'up',
        range: '0–1',
        detail:
          'Average Precision rewards putting relevant items high in a single ranking; MAP averages that across all queries. Order within the list matters.',
        example:
          "A query with relevant items at ranks 1 and 3 scores higher AP than one with them at ranks 3 and 7; MAP averages every query's AP.",
        useCases: [
          'Information-retrieval and search benchmarks (TREC-style).',
          'Object-detection leaderboards (mAP across classes/IoU).',
          'Comparing rankers where position of relevant items matters.',
        ],
        watchOut:
          "MAP treats relevance as binary (relevant or not). For graded relevance — 'somewhat' vs 'highly' relevant — use NDCG instead.",
      },
      {
        name: 'NDCG',
        alias: 'norm. DCG',
        formula: 'DCG / IDCG',
        measures: 'Graded relevance discounted by position, normalised.',
        dir: 'up',
        range: '0–1',
        detail:
          'Discounted cumulative gain rewards highly-relevant items near the top, with a logarithmic position discount; dividing by the ideal ranking normalises it to 0–1.',
        example:
          "A 'perfect' item at rank 1 gives full credit; the same item at rank 8 gives much less, scaled by 1/log₂(rank+1).",
        useCases: [
          'Web-search ranking, the industry-standard quality metric.',
          'Recommenders with star ratings or multi-level relevance.',
          "Any ranking where 'how relevant' varies, not just 'relevant or not'.",
        ],
        watchOut:
          'It needs graded relevance judgments, which are costly to collect, and the choice of gain/discount function affects the numbers.',
      },
      {
        name: 'MRR',
        alias: 'mean recip. rank',
        formula: 'mean(1 / rank₁)',
        measures: 'How high the first correct answer appears.',
        dir: 'up',
        range: '0–1',
        detail:
          "Reciprocal rank is 1 over the position of the first relevant result; MRR averages that across queries. It's ideal when users want a single right answer.",
        example:
          'First relevant hit at rank 1 scores 1.0; at rank 4 scores 0.25. Averaging these gives the MRR.',
        useCases: [
          'Question-answering and voice assistants (one correct answer needed).',
          "'Feeling lucky' search and known-item lookup.",
          'Entity linking and autocomplete where the top suggestion matters most.',
        ],
        watchOut:
          'It only cares about the first relevant result and ignores everything after it — useless when users want many relevant items.',
      },
      {
        name: 'Hit Rate',
        alias: 'HR@k',
        formula: 'queries w/ ≥1 hit / N',
        measures: 'Share of queries with at least one relevant hit.',
        dir: 'up',
        range: '0–1',
        detail:
          'The fraction of queries (or users) for whom at least one relevant item appeared in the top k. A coarse but very intuitive coverage measure.',
        example:
          'If 80 of 100 users got at least one good recommendation in their top-10, HR@10 = 0.80.',
        useCases: [
          'Recommender A/B tests reported as a simple success rate.',
          'Cold-start evaluation: did we surface anything useful at all?',
          'Executive summaries needing one easy-to-explain number.',
        ],
        watchOut:
          "It's all-or-nothing per query — one hit counts the same as ten, and it says nothing about ranking quality.",
      },
    ],
  },
  {
    name: 'Probabilistic & Calibration',
    tag: 'Predicted distributions',
    accent: '#8a3b6b',
    tint: '#f5e7ef',
    metrics: [
      {
        name: 'Brier Score',
        alias: '—',
        formula: '(1/n)Σ(ŷ−y)²',
        measures: 'Mean squared error of predicted probabilities.',
        dir: 'down',
        range: '0–1',
        detail:
          'The Brier score is just MSE applied to probability forecasts against 0/1 outcomes. It rewards being both accurate and well-calibrated.',
        example:
          'Forecasting 0.9 for an event that happens contributes (0.9−1)² = 0.01; forecasting 0.9 when it doesn’t contributes 0.81.',
        useCases: [
          'Weather and probabilistic event forecasting.',
          'Evaluating calibrated classifiers that output probabilities.',
          'Risk models where the probability itself is the product.',
        ],
        watchOut:
          'A single Brier number blends calibration and resolution; decompose it if you need to know which part is failing.',
      },
      {
        name: 'Expected Calib. Error',
        alias: 'ECE',
        formula: 'Σ|acc−conf|·wₖ',
        measures: 'Gap between stated confidence and real accuracy.',
        dir: 'down',
        range: '0–1',
        detail:
          'ECE bins predictions by confidence and measures, in each bin, how far average confidence sits from actual accuracy — then weights by bin size.',
        example:
          "If the model says '90% confident' on a batch but is right only 70% of the time, that bin contributes a 0.20 gap to the ECE.",
        useCases: [
          'Auditing whether a model’s probabilities can be taken at face value.',
          'Deep-learning models, which are notoriously over-confident.',
          'Safety-critical systems (medicine, autonomy) needing honest confidence.',
        ],
        watchOut:
          'ECE depends on the number of bins and can hide errors that cancel out within a bin — inspect a reliability diagram alongside it.',
      },
      {
        name: 'KL Divergence',
        alias: 'relative entropy',
        formula: 'Σ p·log(p/q)',
        measures: 'Information lost approximating one distribution with another.',
        dir: 'down',
        range: '0–∞',
        detail:
          'KL divergence measures how far a distribution Q is from a reference P. Zero means identical; larger means Q is a worse stand-in for P.',
        example:
          'If true class rates are P=[0.5,0.5] but a model predicts Q=[0.9,0.1], KL(P‖Q) = 0.5·ln(0.5/0.9) + 0.5·ln(0.5/0.1) ≈ 0.51 nats.',
        useCases: [
          'Training VAEs and variational inference (the KL regularisation term).',
          'Detecting data or prediction drift between two periods.',
          'Comparing a learned distribution to a target or prior.',
        ],
        watchOut:
          'It is asymmetric — KL(P‖Q) ≠ KL(Q‖P) — and blows up when Q assigns near-zero probability where P is positive; use JS divergence for a symmetric bounded version.',
      },
      {
        name: 'Cross-Entropy',
        alias: 'H(p,q)',
        formula: '−Σ p·log q',
        measures: 'Cost of describing the true distribution with the predicted one.',
        dir: 'down',
        range: '0–∞',
        detail:
          'Cross-entropy is the average surprise of the true labels under the predicted distribution. Minimising it is equivalent to maximum-likelihood fitting. Its floor is the entropy of the true distribution, H(p), not 0.',
        example:
          'For one-hot labels it reduces to log loss: the penalty is −log of the probability the model gave the correct class.',
        useCases: [
          'The standard training loss for classification neural networks.',
          'Language modelling, where perplexity is just exp(cross-entropy).',
          'Any softmax-output model fit by maximum likelihood.',
        ],
        watchOut:
          'Like log loss it punishes confident mistakes severely and needs probabilities clipped away from exactly 0 to stay finite.',
      },
    ],
  },
  {
    name: 'Statistical & Drift',
    tag: 'Inference & monitoring',
    accent: '#3a5a78',
    tint: '#e8eef3',
    metrics: [
      {
        name: 'p-value',
        alias: 'observed significance level',
        formula: 'P(T ≥ t_obs | H₀)',
        measures: 'How compatible the data are with the null hypothesis.',
        dir: 'ctx',
        range: '0–1',
        detail:
          'The probability of seeing data at least this extreme if the null hypothesis were true. Small p-values cast doubt on the null; they are NOT the probability the null is true.',
        example:
          "p = 0.03 means 'if there were truly no effect, results this strong would occur 3% of the time' — commonly judged significant at the 0.05 line.",
        useCases: [
          'A/B testing to judge whether a lift is more than noise.',
          'Feature-significance testing in classical statistics.',
          'Scientific hypothesis testing across virtually every field.',
        ],
        watchOut:
          'Statistical significance is not practical importance, and mass-testing inflates false positives — correct for multiple comparisons and report effect sizes.',
      },
      {
        name: 'Confidence Interval',
        alias: 'CI',
        formula: 'estimate ± margin',
        measures: 'A plausible range for an unknown parameter.',
        dir: 'ctx',
        range: '—',
        detail:
          'A 95% CI is built by a procedure that, over many repeated samples, captures the true parameter 95% of the time. It communicates uncertainty far better than a lone point estimate.',
        example:
          "'Conversion lift = 4% ± 1.5% (95% CI)' says the plausible range is roughly 2.5% to 5.5%.",
        useCases: [
          'Reporting A/B-test results with an uncertainty band.',
          'Any estimate — means, coefficients, forecasts — needing error bars.',
          'Deciding if an effect is precise enough to act on.',
        ],
        watchOut:
          "It's a statement about the procedure, not a 95% probability that this one interval holds the value — and a wide CI signals you need more data.",
      },
      {
        name: 'Pearson r',
        alias: 'linear corr.',
        formula: 'cov / (σₓσᵧ)',
        measures: 'Strength and direction of a linear relationship.',
        dir: 'ctx',
        range: '−1–1',
        detail:
          "Pearson's correlation coefficient ranges from −1 (perfect negative line) through 0 (no linear link) to +1 (perfect positive line).",
        example:
          'r = 0.85 between study hours and scores indicates a strong positive linear trend; r = 0 would mean no straight-line relationship.',
        useCases: [
          'Quick exploratory analysis of how two numeric variables move together.',
          'Feature screening and multicollinearity checks before modelling.',
          'Reporting linear association strength in research.',
        ],
        watchOut:
          'It only sees linear patterns and is easily distorted by outliers — a strong curved relationship can still give r ≈ 0. Always plot the data.',
      },
      {
        name: 'Spearman ρ',
        alias: 'rank corr.',
        formula: 'Pearson on ranks',
        measures: 'Strength of a monotonic relationship.',
        dir: 'ctx',
        range: '−1–1',
        detail:
          "Spearman's rho applies Pearson correlation to the ranks of the data, so it captures any consistently increasing or decreasing relationship, not just straight lines.",
        example:
          'For a curved-but-always-rising relationship, Spearman ρ can be near 1 even while Pearson r is well below it.',
        useCases: [
          "Ordinal data (ratings, rankings) where distances aren't meaningful.",
          'Non-linear but monotonic relationships that break Pearson.',
          'Robust association analysis when outliers are a concern.',
        ],
        watchOut:
          'It captures monotonic, not linear, strength and — like all correlation — never implies causation.',
      },
      {
        name: 'KS Statistic',
        alias: 'Kolmogorov–Smirnov',
        formula: 'max|F₁−F₂|',
        measures: 'Largest gap between two cumulative distributions.',
        dir: 'ctx',
        range: '0–1',
        detail:
          'The KS statistic is the maximum vertical distance between two CDFs. It tests whether two samples come from the same distribution, or a sample from a reference.',
        example:
          'A KS of 0.4 between training and production score distributions signals a substantial shift worth investigating.',
        useCases: [
          'Monitoring feature and score drift between training and live data.',
          'Goodness-of-fit tests against a theoretical distribution.',
          'Credit-scoring, where KS separates good vs bad populations.',
        ],
        watchOut:
          'It is most sensitive near the centre of the distribution and less so in the tails, where drift often actually matters.',
      },
      {
        name: 'PSI',
        alias: 'pop. stability index',
        formula: 'Σ(a−e)·ln(a/e)',
        measures: 'How much a distribution has shifted over time.',
        dir: 'down',
        range: '0–∞',
        detail:
          'Population Stability Index compares a feature’s distribution now against a baseline, bucket by bucket. Rules of thumb: <0.1 stable, 0.1–0.25 moderate shift, >0.25 significant drift.',
        example:
          'A PSI of 0.3 on an input feature means production data has drifted enough from training that the model may be operating out of distribution.',
        useCases: [
          'Production model monitoring and drift alerting.',
          'Credit-risk model governance, where it is a common monitoring standard.',
          'Deciding when a model needs retraining.',
        ],
        watchOut:
          'PSI depends on the bucketing scheme and only flags that a distribution moved, not whether it actually hurt model performance.',
      },
    ],
  },
]

/** Assign the illustrative diagram type for a metric, mirroring the source
 *  `typeFor` logic. */
function typeFor(cat: string, name: string): VizType {
  if (cat === 'Regression') return 'residual'
  if (cat.startsWith('Clustering')) return 'clusters'
  if (cat.startsWith('Ranking')) return 'rank'
  if (cat === 'Classification') {
    if (name === 'Precision') return 'cm:TP,FP'
    if (name === 'Recall') return 'cm:TP,FN'
    if (name === 'Specificity') return 'cm:TN,FP'
    if (name === 'Accuracy') return 'cm:TP,TN'
    if (name === 'Balanced Accuracy' || name === 'MCC' || name.includes('Kappa'))
      return 'cm:TP,FN,FP,TN'
    if (name.startsWith('F1') || name.startsWith('Fβ')) return 'cm:TP,FP,FN'
    if (name.startsWith('ROC')) return 'roc'
    if (name.startsWith('PR')) return 'pr'
    if (name.includes('Log Loss')) return 'prob'
  }
  if (cat.startsWith('Probabilistic'))
    return name.includes('Brier') || name.includes('Calib') ? 'prob' : 'distros'
  if (cat.startsWith('Statistical')) {
    if (name.includes('p-value')) return 'pval'
    if (name.includes('Confidence')) return 'ci'
    if (name.includes('Pearson') || name.includes('Spearman')) return 'scatter'
    return 'distros'
  }
  return 'residual'
}

/** Flatten the raw data into enriched categories + a flat metric list with
 *  global indices (for prev/next navigation). */
function build(): { categories: Category[]; flat: Metric[] } {
  const flat: Metric[] = []
  const categories = RAW.map((c, ci): Category => {
    const famFr = FAMILY_FR[c.name]
    if (!famFr) throw new Error(`Missing French family translation for "${c.name}"`)
    const metrics = c.metrics.map((m): Metric => {
      const fr = METRIC_FR[m.name]
      if (!fr) throw new Error(`Missing French metric translation for "${m.name}"`)
      const enriched: Metric = {
        ...m,
        catName: c.name,
        catNameFr: famFr.name,
        accent: c.accent,
        tint: c.tint,
        num: String(ci + 1).padStart(2, '0'),
        gIndex: flat.length,
        vizType: typeFor(c.name, m.name),
        dirMeta: DIRECTION[m.dir],
        fr,
      }
      flat.push(enriched)
      return enriched
    })
    return {
      name: c.name,
      nameFr: famFr.name,
      tag: c.tag,
      tagFr: famFr.tag,
      accent: c.accent,
      tint: c.tint,
      num: String(ci + 1).padStart(2, '0'),
      metrics,
    }
  })
  return { categories, flat }
}

const { categories, flat } = build()

export const CATEGORIES = categories
export const METRICS = flat
export const METRIC_COUNT = flat.length
export const FAMILY_COUNT = categories.length
export const TOTAL_LABEL = `${flat.length} metrics · ${categories.length} families`
