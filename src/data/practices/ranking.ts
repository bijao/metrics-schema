import type { MetricPractices, Source } from '../../types'

const nogueira2020: Source = {
  title: 'Nogueira et al., Document Ranking with a Pretrained Sequence-to-Sequence Model (arXiv 2020)',
  url: 'https://arxiv.org/abs/2003.06713',
  checked: '2026-12',
}
const thakur2021: Source = {
  title: 'Thakur et al., BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models (NeurIPS Datasets and Benchmarks 2021)',
  url: 'https://arxiv.org/abs/2104.08663',
  checked: '2026-12',
}
const lin2018: Source = {
  title: 'Lin, The Neural Hype and Comparisons Against Weak Baselines (SIGIR Forum 2018)',
  url: 'https://cs.uwaterloo.ca/~jimmylin/publications/Lin_SIGIRForum2018.pdf',
  checked: '2026-12',
}
const bruch2023: Source = {
  title: 'Bruch et al., An Analysis of Fusion Functions for Hybrid Retrieval (ACM TOIS 2023)',
  url: 'https://arxiv.org/abs/2210.11934',
  checked: '2026-12',
}
const cormack2009: Source = {
  title: 'Cormack et al., Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods (SIGIR 2009)',
  url: 'https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf',
  checked: '2026-12',
}
const yue2007: Source = {
  title: 'Yue et al., A Support Vector Method for Optimizing Average Precision (SIGIR 2007)',
  url: 'https://www.cs.cornell.edu/people/tj/publications/yue_etal_07a.pdf',
  checked: '2026-12',
}
const smucker2007: Source = {
  title: 'Smucker et al., A Comparison of Statistical Significance Tests for Information Retrieval Evaluation (CIKM 2007)',
  url: 'https://ciir-publications.cs.umass.edu/getpdf.php?id=744',
  checked: '2026-12',
}
const urbano2019: Source = {
  title: 'Urbano et al., Statistical Significance Testing in Information Retrieval: An Empirical Analysis of Type I, Type II and Type III Errors (SIGIR 2019)',
  url: 'https://arxiv.org/abs/1905.11096',
  checked: '2026-12',
}
const bruch2021: Source = {
  title: 'Bruch, An Alternative Cross Entropy Loss for Learning-to-Rank (WWW 2021)',
  url: 'https://arxiv.org/abs/1911.09798',
  checked: '2026-12',
}
const nogueira2019: Source = {
  title: 'Nogueira & Cho, Passage Re-ranking with BERT (arXiv 2019)',
  url: 'https://arxiv.org/abs/1901.04085',
  checked: '2026-12',
}
const qu2020: Source = {
  title: 'Qu et al., RocketQA: An Optimized Training Approach to Dense Passage Retrieval for Open-Domain Question Answering (NAACL 2021)',
  url: 'https://arxiv.org/abs/2010.08191',
  checked: '2026-12',
}
const xiong2020: Source = {
  title: 'Xiong et al., Approximate Nearest Neighbor Negative Contrastive Learning for Dense Text Retrieval (arXiv 2020)',
  url: 'https://arxiv.org/abs/2007.00808',
  checked: '2026-12',
}
const arabzadeh2021: Source = {
  title: 'Arabzadeh et al., Shallow pooling for sparse labels (arXiv 2021)',
  url: 'https://arxiv.org/abs/2109.00062',
  checked: '2026-12',
}
const karpukhin2020: Source = {
  title: 'Karpukhin et al., Dense Passage Retrieval for Open-Domain Question Answering (EMNLP 2020)',
  url: 'https://arxiv.org/abs/2004.04906',
  checked: '2026-12',
}
const dacrema2021: Source = {
  title: 'Ferrari Dacrema et al., A Troubling Analysis of Reproducibility and Progress in Recommender Systems Research (ACM TOIS 2021)',
  url: 'https://arxiv.org/abs/1911.07698',
  checked: '2026-12',
}
const krichene2021: Source = {
  title: 'Krichene & Rendle, On Sampled Metrics for Item Recommendation (Extended Abstract) (IJCAI 2021)',
  url: 'https://www.ijcai.org/proceedings/2021/0651.pdf',
  checked: '2026-12',
}

export const RANKING: Record<string, MetricPractices> = {
  precisionk: {
    kind: 'improve',
    items: [
      {
        action: [
          'Re-rank the first few hundred or thousand results with a model that reads the query and the document together (a cross-encoder), instead of showing the search engine order.',
          'Reclassez les premières centaines ou le premier millier de résultats avec un modèle qui lit ensemble la requête et le document (cross-encoder), au lieu d’afficher l’ordre du moteur.',
        ],
        finding: [
          'On the Robust04 news collection, re-ranking keyword search (BM25) with T5 raised P@20 from 0.363 to 0.425 with the base model and 0.506 with the 3-billion-parameter model, without training on that collection.',
          'Sur la collection d’articles de presse Robust04, reclasser une recherche par mots-clés (BM25) avec T5 a fait passer la P@20 de 0,363 à 0,425 avec le modèle de base et à 0,506 avec celui de 3 milliards de paramètres, sans entraînement sur cette collection.',
        ],
        limit: [
          'It costs time: in another benchmark, about 450 ms per query on a GPU, against 20 ms for BM25 alone. A relevant document missed by the first search cannot be recovered.',
          'Cela coûte du temps : dans un autre banc d’essai, environ 450 ms par requête sur GPU, contre 20 ms pour BM25 seul. Un document pertinent manqué par la première recherche ne peut pas être récupéré.',
        ],
        evidence: 'study',
        sources: [nogueira2020, thakur2021],
      },
      {
        action: [
          'With keyword search, test query expansion by feedback (RM3): add to the query the typical words of the first results, with settings tuned on validation queries.',
          'Avec une recherche par mots-clés, testez l’expansion de requête par retour (RM3) : ajoutez à la requête les mots typiques des premiers résultats, avec des réglages ajustés sur des requêtes de validation.',
        ],
        finding: [
          'On Robust04, BM25 with tuned RM3 reached a P@20 of 0.389 against 0.360 for BM25 alone, in two-fold cross-validation.',
          'Sur Robust04, BM25 avec RM3 bien réglé a atteint une P@20 de 0,389 contre 0,360 pour BM25 seul, en validation croisée à deux blocs.',
        ],
        limit: [
          'The benefit almost disappears before a strong re-ranker: with T5-3B, P@20 was 0.510 with RM3 and 0.506 without. If the first results are off-topic, the added words are too.',
          'Le bénéfice disparaît presque devant un bon modèle de reclassement : avec T5-3B, la P@20 était de 0,510 avec RM3 et de 0,506 sans. Si les premiers résultats sont hors sujet, les mots ajoutés le sont aussi.',
        ],
        evidence: 'study',
        sources: [lin2018, nogueira2020],
      },
    ],
  },
  recallk: {
    kind: 'improve',
    items: [
      {
        action: [
          'Merge the results of a keyword search and an embedding search (hybrid search), for example with a weighted sum of their normalised scores.',
          'Fusionnez les résultats d’une recherche par mots-clés et d’une recherche par embeddings (recherche hybride), par exemple avec une somme pondérée de leurs scores normalisés.',
        ],
        finding: [
          'On 9 public collections, this sum gave a higher recall than the better of the two searches on 7, the same on one and 0.001 less on the last. Example: 0.958 against 0.932 on SciFact ($k=100$).',
          'Sur 9 collections publiques, cette somme a donné un rappel supérieur à la meilleure des deux recherches sur 7, égal sur une et inférieur de 0,001 sur la dernière. Exemple : 0,958 contre 0,932 sur SciFact ($k=100$).',
        ],
        limit: [
          'Recall was measured very deep ($k=1000$ on 7 collections, 100 on 2): this does not tell you the gain at $k=5$. You also have two indexes to maintain.',
          'Le rappel était mesuré très loin dans la liste ($k=1000$ sur 7 collections, 100 sur 2) : cela ne dit rien du gain à $k=5$. Il faut aussi maintenir deux index.',
        ],
        evidence: 'study',
        sources: [bruch2023],
      },
      {
        action: [
          'Before replacing keyword search with embeddings, compare the recall of both on queries from your own domain.',
          'Avant de remplacer la recherche par mots-clés par des embeddings, comparez le rappel des deux sur des requêtes de votre propre domaine.',
        ],
        finding: [
          'On biomedical questions (BioASQ), BM25 had a Recall@100 of 0.714, against 0.463 for ANCE, an embedding model trained on web search. On web questions (NQ), ANCE did better: 0.836 against 0.760.',
          'Sur des questions biomédicales (BioASQ), BM25 avait un Recall@100 de 0,714, contre 0,463 pour ANCE, un modèle d’embeddings entraîné sur la recherche web. Sur des questions web (NQ), ANCE faisait mieux : 0,836 contre 0,760.',
        ],
        limit: [
          'The models date from 2021 or earlier. Some of these collections were annotated from keyword search results, which favours BM25: have results found only by embeddings judged too.',
          'Les modèles datent de 2021 ou avant. Certaines de ces collections ont été annotées à partir de recherches par mots-clés, ce qui avantage BM25 : faites aussi juger les résultats trouvés par les seuls embeddings.',
        ],
        evidence: 'study',
        sources: [thakur2021],
      },
    ],
  },
  map: {
    kind: 'improve',
    items: [
      {
        action: [
          'If you have several ranking systems, merge their lists by summing $1/(60+\\mathrm{rank})$ for each document (reciprocal rank fusion).',
          'Si vous avez plusieurs systèmes de classement, fusionnez leurs listes en additionnant $1/(60+\\mathrm{rang})$ pour chaque document (fusion par rangs réciproques).',
        ],
        finding: [
          'On the submissions to four TREC evaluation campaigns, the merged list beat the best automatic system each time, by 4 to 5% of MAP on average. On TREC 2004 Robust: 0.369 against 0.359.',
          'Sur les systèmes soumis à quatre campagnes d’évaluation TREC, la liste fusionnée a battu chaque fois le meilleur système automatique, de 4 à 5 % de MAP en moyenne. Sur TREC 2004 Robust : 0,369 contre 0,359.',
        ],
        limit: [
          'A later study, measuring NDCG, found that a weighted sum of scores did better and that the result is sensitive to the constant. In TREC 9, a run with human help stayed ahead.',
          'Une étude plus récente, qui mesurait le NDCG, a trouvé qu’une somme pondérée des scores faisait mieux et que le résultat est sensible à la constante. Dans TREC 9, un système aidé par un humain restait devant.',
        ],
        evidence: 'study',
        sources: [cormack2009, bruch2023],
      },
      {
        action: [
          'If you train the ranking model, use a loss that targets average precision rather than relevant/irrelevant classification.',
          'Si vous entraînez le modèle de classement, utilisez une fonction de perte qui vise la précision moyenne plutôt que la simple classification pertinent / non pertinent.',
        ],
        finding: [
          'With the systems submitted to TREC 9 and TREC 10 as inputs, and on average over 50 trials, an SVM optimising a relaxed form of MAP reached 0.290 and 0.287, against 0.270 and 0.261 for the best of the accuracy-based SVMs.',
          'Avec les systèmes soumis à TREC 9 et TREC 10 en entrée, et en moyenne sur 50 essais, un SVM optimisant une forme assouplie de la MAP a atteint 0,290 et 0,287, contre 0,270 et 0,261 pour le meilleur des SVM fondés sur l’exactitude.',
        ],
        limit: [
          'The gain over an SVM optimising ROC AUC is smaller and not always significant. The study covers linear models from 2007, not today’s neural networks.',
          'Le gain face à un SVM optimisant l’aire sous la courbe ROC est plus faible et pas toujours significatif. L’étude porte sur des modèles linéaires de 2007, pas sur les réseaux de neurones actuels.',
        ],
        evidence: 'study',
        sources: [yue2007],
      },
      {
        action: [
          'To compare two systems, test the per-query differences with a paired t-test or a permutation test, not with the Wilcoxon or sign test.',
          'Pour comparer deux systèmes, testez les écarts requête par requête avec un test t apparié ou un test de permutation, pas avec le test de Wilcoxon ni le test des signes.',
        ],
        finding: [
          'On 18,820 pairs of TREC systems, the t-test and the permutation test largely agreed on MAP differences, unlike the other two. A later simulation study confirmed that both keep the expected false positive rate.',
          'Sur 18 820 paires de systèmes TREC, le test t et le test de permutation concordaient largement sur les écarts de MAP, contrairement aux deux autres. Une étude par simulation a ensuite confirmé qu’ils respectent le taux de faux positifs attendu.',
        ],
        limit: [
          'The test says whether a gap exceeds the chance due to the choice of queries, not whether it matters to users. The two studies differ on which of the two tests to prefer.',
          'Le test dit si l’écart dépasse le hasard lié au choix des requêtes, pas s’il compte pour les utilisateurs. Les deux études divergent sur celui des deux tests à préférer.',
        ],
        evidence: 'replicated',
        sources: [smucker2007, urbano2019],
      },
    ],
  },
  ndcg: {
    kind: 'improve',
    items: [
      {
        action: [
          'Train the ranking model with a loss tied to NDCG, such as LambdaMART or XE-NDCG, for example on boosted trees.',
          'Entraînez le modèle de classement avec une fonction de perte liée au NDCG, comme LambdaMART ou XE-NDCG, par exemple sur des arbres boostés.',
        ],
        finding: [
          'XE-NDCG is proved to be a bound on NDCG. On two public web search datasets, NDCG@5 was 48.2 and 73.4 with it, 48.1 and 73.0 with LambdaMART, and 47.7 and 71.8 with ListNet, a loss less directly tied to NDCG (out of 100).',
          'Il est prouvé que XE-NDCG borne le NDCG. Sur deux jeux publics de recherche web, le NDCG@5 était de 48,2 et 73,4 avec cette perte, 48,1 et 73,0 avec LambdaMART, 47,7 et 71,8 avec ListNet, moins directement liée au NDCG (sur 100).',
        ],
        limit: [
          'The gaps are small, though significant over 100 random splits. LambdaMART lost more when relevance labels were noisy: look after the labels first.',
          'Les écarts sont faibles, même s’ils sont significatifs sur 100 découpages aléatoires. LambdaMART perdait davantage quand les étiquettes de pertinence étaient bruitées : soignez d’abord les étiquettes.',
        ],
        evidence: 'study',
        sources: [bruch2021],
      },
      {
        action: [
          'Re-rank the first 100 results with a cross-encoder (a model that reads query and document together), after checking the gain on your own data.',
          'Reclassez les 100 premiers résultats avec un cross-encoder (un modèle qui lit ensemble requête et document), après avoir vérifié le gain sur vos propres données.',
        ],
        finding: [
          'On the 18 BEIR collections, re-ranking BM25 with a model trained on web search improved NDCG@10 on 16, by 11% on average, without training on these collections.',
          'Sur les 18 collections BEIR, reclasser BM25 avec un modèle entraîné sur la recherche web a amélioré le NDCG@10 sur 16, de 11 % en moyenne, sans entraînement sur ces collections.',
        ],
        limit: [
          'It did worse on two tasks far from web search, including the search for arguments (Touché: 0.271 against 0.367). Latency was about 450 ms per query on a GPU.',
          'Il a fait moins bien sur deux tâches éloignées de la recherche web, dont la recherche d’arguments (Touché : 0,271 contre 0,367). La latence était d’environ 450 ms par requête sur GPU.',
        ],
        evidence: 'study',
        sources: [thakur2021],
      },
      {
        action: [
          'Measure the share of unjudged results in each system’s top 10, and have them judged before comparing a new type of search engine.',
          'Mesurez la part de résultats non jugés dans le top 10 de chaque système, et faites-les juger avant de comparer un nouveau type de moteur.',
        ],
        finding: [
          'On TREC-COVID, 14.4% of the top 10 of ANCE (embedding search) had never been judged, against 6.4% for BM25. After these gaps were annotated, its NDCG@10 rose from 0.654 to 0.735, and that of BM25 from 0.656 to 0.668.',
          'Sur TREC-COVID, 14,4 % du top 10 d’ANCE (recherche par embeddings) n’avait jamais été jugé, contre 6,4 % pour BM25. Une fois ces trous annotés, son NDCG@10 est passé de 0,654 à 0,735, et celui de BM25 de 0,656 à 0,668.',
        ],
        limit: [
          'This is a single collection, and judging takes time (980 query–document pairs here). It corrects the measurement; it does not improve the system.',
          'Il s’agit d’une seule collection, et l’annotation prend du temps (980 paires requête–document ici). Cela corrige la mesure ; cela n’améliore pas le système.',
        ],
        evidence: 'study',
        sources: [thakur2021],
      },
    ],
  },
  mrr: {
    kind: 'improve',
    items: [
      {
        action: [
          'When users expect one right answer, re-rank the candidates with a cross-encoder (a model that reads question and passage together) fine-tuned on your question–passage pairs.',
          'Quand l’utilisateur attend une seule bonne réponse, reclassez les candidats avec un cross-encoder (un modèle qui lit ensemble question et passage) affiné sur vos paires question–passage.',
        ],
        finding: [
          'On MS MARCO (web questions, about one relevant passage each), re-ranking the first 1,000 BM25 results with BERT Large raised MRR@10 from 0.167 to 0.365 on the development set.',
          'Sur MS MARCO (questions web, environ un passage pertinent chacune), reclasser les 1 000 premiers résultats de BM25 avec BERT Large a fait passer la MRR@10 de 0,167 à 0,365 sur le jeu de développement.',
        ],
        limit: [
          'The starting BM25 was not tuned, which enlarges the gap. The model needs labelled pairs, and it cannot recover a passage missing from the 1,000 candidates.',
          'Le BM25 de départ n’était pas réglé, ce qui agrandit l’écart. Le modèle a besoin de paires annotées, et il ne peut pas récupérer un passage absent des 1 000 candidats.',
        ],
        evidence: 'study',
        sources: [nogueira2019],
      },
      {
        action: [
          'To train an embedding search, add hard negatives (wrong passages that look right), after removing those that a cross-encoder judges relevant.',
          'Pour entraîner une recherche par embeddings, ajoutez des négatifs difficiles (de mauvais passages qui semblent bons), après avoir retiré ceux qu’un cross-encoder juge pertinents.',
        ],
        finding: [
          'On MS MARCO, MRR@10 went from 0.333 with random negatives to 0.364 with filtered hard negatives. Without the filter, it fell to 0.260.',
          'Sur MS MARCO, la MRR@10 est passée de 0,333 avec des négatifs pris au hasard à 0,364 avec des négatifs difficiles filtrés. Sans le filtre, elle tombait à 0,260.',
        ],
        limit: [
          'The harm of unfiltered negatives depends on the training: another method, ANCE, improved MRR@10 on the same data without this filter. The filter requires training a second model.',
          'Le tort causé par des négatifs non filtrés dépend de l’entraînement : une autre méthode, ANCE, a amélioré la MRR@10 sur les mêmes données sans ce filtre. Le filtre oblige à entraîner un second modèle.',
        ],
        evidence: 'study',
        sources: [qu2020, xiong2020],
      },
      {
        action: [
          'If you have only one labelled answer per question, regularly ask people to compare that answer with the first result of your best systems, and update the labels.',
          'Si vous n’avez qu’une réponse annotée par question, faites régulièrement comparer par des personnes cette réponse au premier résultat de vos meilleurs systèmes, et mettez les étiquettes à jour.',
        ],
        finding: [
          'On MS MARCO, annotators more often preferred the first passage of a neural system to the labelled one. With labels rebuilt from preferences on 500 questions, the order of the best systems changed.',
          'Sur MS MARCO, les annotateurs préféraient plus souvent le premier passage d’un système neuronal au passage annoté. Avec des étiquettes refaites à partir de préférences sur 500 questions, l’ordre des meilleurs systèmes changeait.',
        ],
        limit: [
          'This makes the measurement fairer, not the system better. Scores before and after the update are no longer comparable: recompute them for all systems.',
          'Cela rend la mesure plus juste, pas le système meilleur. Les scores d’avant et d’après la mise à jour ne sont plus comparables : recalculez-les pour tous les systèmes.',
        ],
        evidence: 'study',
        sources: [arabzadeh2021],
      },
    ],
  },
  'hit-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'When training an embedding search, add to each question at least one hard negative: a passage ranked high by the search engine that does not contain the answer.',
          'Pour entraîner une recherche par embeddings, ajoutez à chaque question au moins un négatif difficile : un passage bien classé par le moteur mais qui ne contient pas la réponse.',
        ],
        finding: [
          'On Natural Questions, one BM25 negative raised the share of questions with an answer in the top 20 from 73.0% to 78.0% (development set). Another team went from 78.4% to 81.9% (test) by drawing negatives from the model’s own errors.',
          'Sur Natural Questions, un négatif issu de BM25 a fait passer la part de questions ayant une réponse dans le top 20 de 73,0 % à 78,0 % (développement). Une autre équipe est passée de 78,4 % à 81,9 % (test) avec des négatifs tirés des erreurs du modèle.',
        ],
        limit: [
          'A second BM25 negative did not help. Beware of false negatives: in one check on MS MARCO, about 70% of the unlabelled passages ranked first were in fact relevant.',
          'Un second négatif BM25 n’apportait rien. Attention aux faux négatifs : lors d’une vérification sur MS MARCO, environ 70 % des passages non annotés les mieux classés étaient en fait pertinents.',
        ],
        evidence: 'replicated',
        sources: [karpukhin2020, xiong2020, qu2020],
      },
      {
        action: [
          'Before adopting a complex recommender, tune simple methods with the same care: nearest neighbours, linear models, matrix factorisation.',
          'Avant d’adopter un système de recommandation complexe, réglez avec le même soin des méthodes simples : plus proches voisins, modèles linéaires, factorisation de matrices.',
        ],
        finding: [
          'Of 12 neural methods that could be reproduced, 11 were outperformed by simple methods. For example, on MovieLens 1M, HR@10 was 0.719 for a linear model (EASE) and 0.709 for the neural model NeuMF.',
          'Sur 12 méthodes neuronales reproductibles, 11 étaient dépassées par des méthodes simples. Par exemple, sur MovieLens 1M, le HR@10 était de 0,719 pour un modèle linéaire (EASE) et de 0,709 pour le modèle neuronal NeuMF.',
        ],
        limit: [
          'The study covers methods published from 2015 to 2018 on public data. The MovieLens example ranks the item against only 100 random items, a protocol that is itself questionable.',
          'L’étude couvre des méthodes publiées de 2015 à 2018, sur des données publiques. L’exemple MovieLens classe l’élément face à 100 éléments au hasard seulement, un protocole lui-même discutable.',
        ],
        evidence: 'study',
        sources: [dacrema2021],
      },
      {
        action: [
          'Rank the right item against the whole catalogue; if that is impossible, use a corrected estimate and say so.',
          'Classez le bon élément face à tout le catalogue ; si c’est impossible, utilisez une estimation corrigée et dites-le.',
        ],
        finding: [
          'Sampling can reverse the order of two systems, even on average. In the authors’ example (10,000 items, one relevant), the better system has a hit rate@10 of 0.2 against 0; with 99 sampled items it becomes 0.57 against 1.',
          'L’échantillonnage peut inverser l’ordre de deux systèmes, même en moyenne. Dans l’exemple des auteurs (10 000 éléments, un seul pertinent), le meilleur a un hit rate@10 de 0,2 contre 0 ; avec 99 éléments tirés au hasard, il devient 0,57 contre 1.',
        ],
        limit: [
          'Ranking the whole catalogue can be costly. The corrected estimates reduce the bias but can vary more from one draw to another.',
          'Classer tout le catalogue peut coûter cher. Les estimations corrigées réduisent le biais, mais peuvent varier davantage d’un tirage à l’autre.',
        ],
        evidence: 'theory',
        sources: [krichene2021],
      },
    ],
  },
}
