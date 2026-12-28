import type { MetricPractices, Source } from '../../types'

const niculescu2005: Source = {
  title: 'Niculescu-Mizil & Caruana, Obtaining Calibrated Probabilities from Boosting (UAI 2005)',
  url: 'https://arxiv.org/abs/1207.1403',
  checked: '2026-12',
}

const ovadia2019: Source = {
  title: 'Ovadia et al., Can You Trust Your Model’s Uncertainty? Evaluating Predictive Uncertainty Under Dataset Shift (NeurIPS 2019)',
  url: 'https://arxiv.org/abs/1906.02530',
  checked: '2026-12',
}

const lakshminarayanan2017: Source = {
  title: 'Lakshminarayanan et al., Simple and Scalable Predictive Uncertainty Estimation using Deep Ensembles (NIPS 2017)',
  url: 'https://arxiv.org/abs/1612.01474',
  checked: '2026-12',
}

const brocker2009: Source = {
  title: 'Bröcker, Reliability, Sufficiency, and the Decomposition of Proper Scores (QJRMS 2009)',
  url: 'https://arxiv.org/abs/0806.0813',
  checked: '2026-12',
}

const guo2017: Source = {
  title: 'Guo et al., On Calibration of Modern Neural Networks (ICML 2017)',
  url: 'https://arxiv.org/abs/1706.04599',
  checked: '2026-12',
}

const muller2019: Source = {
  title: 'Müller et al., When Does Label Smoothing Help? (NeurIPS 2019)',
  url: 'https://arxiv.org/abs/1906.02629',
  checked: '2026-12',
}

const roelofs2022: Source = {
  title: 'Roelofs et al., Mitigating Bias in Calibration Error Estimation (AISTATS 2022)',
  url: 'https://arxiv.org/abs/2012.08668',
  checked: '2026-12',
}

const kumar2019: Source = {
  title: 'Kumar et al., Verified Uncertainty Calibration (NeurIPS 2019)',
  url: 'https://arxiv.org/abs/1909.10155',
  checked: '2026-12',
}

const minderer2021: Source = {
  title: 'Minderer et al., Revisiting the Calibration of Modern Neural Networks (NeurIPS 2021)',
  url: 'https://arxiv.org/abs/2106.07998',
  checked: '2026-12',
}

const bu2018: Source = {
  title: 'Bu et al., Estimation of KL Divergence: Optimal Minimax Rate (arXiv 2018)',
  url: 'https://arxiv.org/abs/1607.02653',
  checked: '2026-12',
}

const wang2009: Source = {
  title: 'Wang et al., Divergence Estimation for Multidimensional Densities Via k-Nearest-Neighbor Distances (IEEE Transactions on Information Theory 2009)',
  url: 'https://www.princeton.edu/~kulkarni/Papers/Journals/j068_2009_WangKulVer_TransIT.pdf',
  checked: '2026-12',
}

const mcallester2020: Source = {
  title: 'McAllester & Stratos, Formal Limitations on the Measurement of Mutual Information (AISTATS 2020)',
  url: 'https://arxiv.org/abs/1811.04251',
  checked: '2026-12',
}

const hoffmann2022: Source = {
  title: 'Hoffmann et al., Training Compute-Optimal Large Language Models (arXiv 2022)',
  url: 'https://arxiv.org/abs/2203.15556',
  checked: '2026-12',
}

const besiroglu2024: Source = {
  title: 'Besiroglu et al., Chinchilla Scaling: A replication attempt (arXiv 2024)',
  url: 'https://arxiv.org/abs/2404.10102',
  checked: '2026-12',
}

export const PROBABILITY: Record<string, MetricPractices> = {
  'brier-score': {
    kind: 'improve',
    items: [
      {
        action: [
          'Recalibrate the scores of a boosted-tree model on held-out data: Platt scaling (a fitted sigmoid) with little data, isotonic regression (a fitted step function) with several thousand cases.',
          'Recalibrez les scores d’un modèle d’arbres boostés sur des données à part : méthode de Platt (une sigmoïde ajustée) avec peu de données, régression isotonique (une fonction en escalier) avec plusieurs milliers de cas.',
        ],
        finding: [
          'On eight binary problems with boosted full trees (AdaBoost), both methods cut squared error by about 13%. Platt scaling did better with fewer than about 2,000 calibration cases.',
          'Sur huit problèmes binaires, avec des arbres complets boostés (AdaBoost), les deux méthodes ont réduit l’erreur quadratique d’environ 13 %. Platt faisait mieux avec moins de 2 000 cas de calibration environ.',
        ],
        limit: [
          'The gain depends on data that look like production. In another study, on ad-click data that had been shifted, a recalibrated neural network had a worse Brier score than the raw one.',
          'Le gain suppose des données semblables à la production. Dans une autre étude, sur des données de clics publicitaires décalées, un réseau de neurones recalibré avait un moins bon score de Brier que le réseau brut.',
        ],
        evidence: 'study',
        sources: [niculescu2005, ovadia2019],
      },
      {
        action: [
          'Average the predicted probabilities of about five networks trained from different random initialisations.',
          'Faites la moyenne des probabilités prédites par environ cinq réseaux entraînés à partir d’initialisations aléatoires différentes.',
        ],
        finding: [
          'On ImageNet, the reported Brier score fell from 0.317 to 0.280 (in thousandths, because it is divided by the number of classes) between one network and five.',
          'Sur ImageNet, le score de Brier publié est passé de 0,317 à 0,280 (en millièmes, car il est divisé par le nombre de classes) entre un réseau et cinq.',
        ],
        limit: [
          'Five networks cost about five times the training and inference of one, and the gain flattens: ten networks only reached 0.275.',
          'Cinq réseaux coûtent environ cinq fois l’entraînement et l’inférence d’un seul, et le gain s’essouffle : dix réseaux n’atteignaient que 0,275.',
        ],
        evidence: 'study',
        sources: [lakshminarayanan2017],
      },
      {
        action: [
          'Split the score into reliability (calibration) and resolution (ability to separate cases) before acting: recalibrate if the first is poor, look for more informative features if the second is low.',
          'Décomposez le score en fiabilité (calibration) et résolution (capacité à séparer les cas) avant d’agir : recalibrez si la première est mauvaise, cherchez des variables plus informatives si la seconde est faible.',
        ],
        finding: [
          'The expected score equals uncertainty minus resolution plus reliability error. A forecast computed only from another one cannot have more resolution, so recalibration adds no information.',
          'Le score attendu vaut l’incertitude, moins la résolution, plus l’erreur de fiabilité. Une prévision calculée uniquement à partir d’une autre ne peut pas avoir plus de résolution : recalibrer n’ajoute donc aucune information.',
        ],
        limit: [
          'The identity concerns expected values. On a finite sample, the terms must be estimated, so they are noisy.',
          'L’égalité porte sur des valeurs attendues. Sur un échantillon fini, il faut estimer chaque terme, avec du bruit.',
        ],
        evidence: 'theory',
        sources: [brocker2009],
      },
    ],
  },
  'expected-calib-error': {
    kind: 'improve',
    items: [
      {
        action: [
          'Divide the network’s logits (scores before softmax) by a single temperature, chosen to minimise log loss on validation data.',
          'Divisez les logits du réseau (scores avant softmax) par une seule température, choisie pour minimiser la log loss sur des données de validation.',
        ],
        finding: [
          'ECE fell from 16.5% to 1.3% for a ResNet-110 on CIFAR-100 and, in another team’s study, from 0.071 to 0.022 for an Inception-v4 on ImageNet. The predicted class does not change.',
          'L’ECE est passée de 16,5 % à 1,3 % pour un ResNet-110 sur CIFAR-100 et, dans l’étude d’une autre équipe, de 0,071 à 0,022 pour un Inception-v4 sur ImageNet. La classe prédite ne change pas.',
        ],
        limit: [
          'The setting only holds for similar data: in a comparison on images, ECE rose sharply again as the test data moved away from the validation data.',
          'Le réglage ne vaut que pour des données semblables : dans une comparaison sur des images, l’ECE remontait nettement quand les données de test s’éloignaient de celles de validation.',
        ],
        evidence: 'replicated',
        sources: [guo2017, muller2019, ovadia2019],
      },
      {
        action: [
          'Estimate ECE with equal-sized bins and a bias-corrected estimator, rather than with 15 equal-width bins.',
          'Estimez l’ECE avec des groupes de même effectif et un estimateur corrigé du biais, plutôt qu’avec 15 intervalles de même largeur.',
        ],
        finding: [
          'In simulations modelled on image classifiers, equal-sized bins were less biased. Another team, on CIFAR-10, found the corrected estimator of squared calibration error closer to the truth, above all with few data or many bins.',
          'Dans des simulations calquées sur des classifieurs d’images, les groupes de même effectif étaient moins biaisés. Une autre équipe, sur CIFAR-10, a trouvé l’estimateur corrigé de l’erreur quadratique de calibration plus proche du vrai, surtout avec peu de données ou beaucoup de groupes.',
        ],
        limit: [
          'No estimator makes up for a small sample: in the same simulations, detecting a 2% calibration error took more than 10,000 examples.',
          'Aucun estimateur ne compense un petit échantillon : dans les mêmes simulations, il fallait plus de 10 000 exemples pour détecter une erreur de calibration de 2 %.',
        ],
        evidence: 'replicated',
        sources: [roelofs2022, kumar2019],
      },
      {
        action: [
          'If calibration is the goal, train without label smoothing (softened training labels), then apply temperature scaling.',
          'Si la calibration est l’objectif, entraînez sans label smoothing (étiquettes d’entraînement adoucies), puis appliquez une température.',
        ],
        finding: [
          'On ImageNet and its corrupted versions, label smoothing lowered raw ECE; but once a temperature had been fitted, models trained without it had the lowest ECE at every corruption level.',
          'Sur ImageNet et ses versions dégradées, le label smoothing réduisait l’ECE brute ; mais une fois la température ajustée, les modèles entraînés sans lui avaient l’ECE la plus basse à tous les niveaux de dégradation.',
        ],
        limit: [
          'This only concerns calibration: label smoothing can reduce overfitting and improve accuracy, so removing it may cost elsewhere.',
          'Cela ne concerne que la calibration : le label smoothing peut réduire le surapprentissage et améliorer l’exactitude ; le retirer peut donc coûter ailleurs.',
        ],
        evidence: 'study',
        sources: [minderer2021],
      },
    ],
  },
  'kl-divergence': {
    kind: 'measure',
    items: [
      {
        action: [
          'When you estimate it from counts, add the same small constant to every cell of $Q$, then renormalise, instead of using raw frequencies.',
          'Quand vous l’estimez à partir de comptages, ajoutez la même petite constante à toutes les cases de $Q$, puis renormalisez, au lieu d’utiliser les fréquences brutes.',
        ],
        finding: [
          'With raw frequencies, a cell seen in $P$ but never in $Q$ makes the estimate infinite, so its bias is infinite. The added constant makes every estimated probability of $Q$ positive.',
          'Avec les fréquences brutes, une case vue dans $P$ mais jamais dans $Q$ rend l’estimation infinie : son biais est donc infini. La constante ajoutée rend positives toutes les probabilités estimées de $Q$.',
        ],
        limit: [
          'No estimator is reliable for every pair of distributions: very rare cells of $Q$ can weigh heavily and be almost never observed. The ratio $P/Q$ must be bounded.',
          'Aucun estimateur n’est fiable pour toutes les paires de distributions : des cases très rares de $Q$ peuvent peser lourd sans être presque jamais observées. Il faut que le rapport $P/Q$ soit borné.',
        ],
        evidence: 'theory',
        sources: [bu2018],
      },
      {
        action: [
          'For continuous data with several dimensions, use an estimator based on nearest-neighbour distances rather than a histogram.',
          'Pour des données continues à plusieurs dimensions, utilisez un estimateur fondé sur les distances aux plus proches voisins plutôt qu’un histogramme.',
        ],
        finding: [
          'Its bias is proved to vanish as samples grow. On simulated Gaussians in 4 and 10 dimensions, it came closer to the true value than an advanced method that partitions the space.',
          'Il est démontré que son biais disparaît quand l’échantillon grandit. Sur des gaussiennes simulées en 4 et 10 dimensions, il approchait mieux la vraie valeur qu’une méthode avancée de découpage de l’espace.',
        ],
        limit: [
          'In these high-dimensional tests, its results varied more from one sample to another than those of the partitioning method.',
          'Dans ces essais en grande dimension, ses résultats variaient davantage d’un échantillon à l’autre que ceux de la méthode par découpage.',
        ],
        evidence: 'study',
        sources: [wang2009],
      },
      {
        action: [
          'Do not present a large divergence as guaranteed when it comes from a small sample: compare it with $\\ln N$, where $N$ is the number of examples.',
          'Ne présentez pas une grande divergence comme garantie si elle vient d’un petit échantillon : comparez-la à $\\ln N$, où $N$ est le nombre d’exemples.',
        ],
        finding: [
          'It is proved that a lower bound that holds with high confidence for any distribution cannot, in practice, exceed $\\ln N$: about 6.9 nats for 1,000 examples.',
          'Il est démontré qu’une borne inférieure valable avec une forte confiance pour toute distribution ne peut pratiquement pas dépasser $\\ln N$ : environ 6,9 nats pour 1 000 exemples.',
        ],
        limit: [
          'The result concerns guarantees without assumptions. If you can justify a form for the distributions, better bounds may exist.',
          'Le résultat porte sur les garanties sans hypothèse. Si vous pouvez justifier une forme pour les distributions, de meilleures bornes peuvent exister.',
        ],
        evidence: 'theory',
        sources: [mcallester2020],
      },
    ],
  },
  'cross-entropy': {
    kind: 'improve',
    items: [
      {
        action: [
          'After training, fit a single temperature on validation data by minimising cross-entropy itself, with the weights frozen.',
          'Après l’entraînement, ajustez une seule température sur des données de validation en minimisant la cross-entropy elle-même, poids figés.',
        ],
        finding: [
          'For a ResNet-110 on CIFAR-100, test cross-entropy fell from 1.50 to 1.04 with no change in the error rate. The authors note that a network can overfit cross-entropy while its accuracy still improves.',
          'Pour un ResNet-110 sur CIFAR-100, la cross-entropy de test est passée de 1,50 à 1,04 sans changer le taux d’erreur. Les auteurs notent qu’un réseau peut surapprendre la cross-entropy alors que son exactitude progresse encore.',
        ],
        limit: [
          'It only corrects the overall confidence: the predicted classes stay the same, and a model that is already well calibrated gains almost nothing (0.102 to 0.099 on Reuters).',
          'Cela ne corrige que la confiance globale : les classes prédites restent les mêmes, et un modèle déjà bien calibré n’y gagne presque rien (de 0,102 à 0,099 sur Reuters).',
        ],
        evidence: 'study',
        sources: [guo2017],
      },
      {
        action: [
          'Average the predicted probabilities of several networks trained from different random initialisations.',
          'Faites la moyenne des probabilités prédites par plusieurs réseaux entraînés à partir d’initialisations aléatoires différentes.',
        ],
        finding: [
          'On ImageNet, cross-entropy fell from 0.959 with one network to 0.809 with five, and the classification error fell too.',
          'Sur ImageNet, la cross-entropy est passée de 0,959 avec un réseau à 0,809 avec cinq, et l’erreur de classification a baissé aussi.',
        ],
        limit: [
          'Training and inference costs grow with the number of networks, while the gain shrinks: 0.789 with ten.',
          'Les coûts d’entraînement et d’inférence augmentent avec le nombre de réseaux, alors que le gain diminue : 0,789 avec dix.',
        ],
        evidence: 'study',
        sources: [lakshminarayanan2017],
      },
      {
        action: [
          'To pre-train a language model on a fixed compute budget, increase the number of training tokens in the same proportion as the number of parameters.',
          'Pour préentraîner un modèle de langue avec un budget de calcul fixe, augmentez le nombre de tokens d’entraînement dans la même proportion que le nombre de paramètres.',
        ],
        finding: [
          'Across more than 400 transformers (70 million to 16 billion parameters), the lowest loss for a given budget came from scaling both equally. A reanalysis corrected one of the three fits and reached a compatible conclusion.',
          'Sur plus de 400 transformers (de 70 millions à 16 milliards de paramètres), la perte la plus basse à budget donné venait d’une hausse égale des deux. Une réanalyse a corrigé l’un des trois ajustements et abouti à une conclusion compatible.',
        ],
        limit: [
          'Only two very large runs could be compared, and the best ratio depends on data quality. The rule covers training cost, not the cost of using the model.',
          'Seuls deux très grands entraînements ont pu être comparés, et le meilleur rapport dépend de la qualité des données. La règle porte sur le coût d’entraînement, pas sur celui de l’utilisation.',
        ],
        evidence: 'study',
        sources: [hoffmann2022, besiroglu2024],
      },
    ],
  },
}
