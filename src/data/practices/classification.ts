import type { MetricPractices, Source } from '../../types'

const grinsztajn2022: Source = {
  title: 'Grinsztajn et al., Why do tree-based models still outperform deep learning on tabular data? (NeurIPS 2022)',
  url: 'https://arxiv.org/abs/2207.08815',
  checked: '2026-12',
}
const mcelfresh2023: Source = {
  title: 'McElfresh et al., When Do Neural Nets Outperform Boosted Trees on Tabular Data? (NeurIPS 2023)',
  url: 'https://arxiv.org/abs/2305.02997',
  checked: '2026-12',
}
const northcutt2021: Source = {
  title: 'Northcutt et al., Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks (NeurIPS 2021)',
  url: 'https://arxiv.org/abs/2103.14749',
  checked: '2026-12',
}
const geifman2017: Source = {
  title: 'Geifman & El-Yaniv, Selective Classification for Deep Neural Networks (arXiv 2017)',
  url: 'https://arxiv.org/abs/1705.08500',
  checked: '2026-12',
}
const elkan2001: Source = {
  title: 'Elkan, The Foundations of Cost-Sensitive Learning (IJCAI 2001)',
  url: 'https://cseweb.ucsd.edu/~elkan/rescale.pdf',
  checked: '2026-12',
}
const eban2017: Source = {
  title: 'Eban et al., Scalable Learning of Non-Decomposable Objectives (AISTATS 2017)',
  url: 'https://arxiv.org/abs/1608.04802',
  checked: '2026-12',
}
const cao2019: Source = {
  title: 'Cao et al., Two-Stage Convolutional Neural Network Architecture for Lung Nodule Detection (arXiv 2019)',
  url: 'https://arxiv.org/abs/1905.03445',
  checked: '2026-12',
}
const tong2018: Source = {
  title: 'Tong et al., Neyman-Pearson (NP) classification algorithms and NP receiver operating characteristics (NP-ROC) (Science Advances 2018)',
  url: 'https://arxiv.org/abs/1608.03109',
  checked: '2026-12',
}
const abdelhamid2024: Source = {
  title: 'Abdelhamid & Desai, Balancing the Scales: A Comprehensive Study on Tackling Class Imbalance in Binary Classification (arXiv 2024)',
  url: 'https://arxiv.org/abs/2409.19751',
  checked: '2026-12',
}
const goorbergh2022: Source = {
  title: 'van den Goorbergh et al., The harm of class imbalance corrections for risk prediction models: illustration and simulation using logistic regression (arXiv 2022)',
  url: 'https://arxiv.org/abs/2202.09101',
  checked: '2026-12',
}
const truongvu2023: Source = {
  title: 'Truong Vu et al., M&M: Tackling False Positives in Mammography with a Multi-view and Multi-instance Learning Sparse Detector (arXiv 2023)',
  url: 'https://arxiv.org/abs/2308.06420',
  checked: '2026-12',
}
const rutjes2006: Source = {
  title: 'Rutjes et al., Evidence of bias and variation in diagnostic accuracy studies (CMAJ 2006)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1373751/',
  checked: '2026-12',
}
const lipton2014: Source = {
  title: 'Lipton et al., Thresholding Classifiers to Maximize F1 Score (arXiv 2014)',
  url: 'https://arxiv.org/abs/1402.1892',
  checked: '2026-12',
}
const zhao2013: Source = {
  title: 'Zhao et al., Beyond Fano’s Inequality: Bounds on the Optimal F-Score, BER, and Cost-Sensitive Risk and Their Implications (JMLR 2013)',
  url: 'https://jmlr.org/papers/volume14/zhao13a/zhao13a.pdf',
  checked: '2026-12',
}
const elor2022: Source = {
  title: 'Elor & Averbuch-Elor, To SMOTE, or not to SMOTE? (arXiv 2022)',
  url: 'https://arxiv.org/abs/2201.08528',
  checked: '2026-12',
}
const ye2012: Source = {
  title: 'Ye et al., Optimizing F-Measures: A Tale of Two Approaches (ICML 2012)',
  url: 'https://arxiv.org/abs/1206.4625',
  checked: '2026-12',
}
const parambath2015: Source = {
  title: 'Puthiya Parambath et al., Optimizing Pseudo-Linear Performance Measures: Application to F-measure (arXiv 2015)',
  url: 'https://arxiv.org/abs/1505.00199',
  checked: '2026-12',
}
const yuan2021: Source = {
  title: 'Yuan et al., Large-scale Robust Deep AUC Maximization: A New Surrogate Loss and Empirical Studies on Medical Image Classification (arXiv 2021)',
  url: 'https://arxiv.org/abs/2012.03173',
  checked: '2026-12',
}
const qi2021: Source = {
  title: 'Qi et al., Stochastic Optimization of Areas Under Precision-Recall Curves with Provable Convergence (NeurIPS 2021)',
  url: 'https://arxiv.org/abs/2104.08736',
  checked: '2026-12',
}
const mcdermott2024: Source = {
  title: 'McDermott et al., A Closer Look at AUROC and AUPRC under Class Imbalance (NeurIPS 2024)',
  url: 'https://arxiv.org/abs/2401.06091',
  checked: '2026-12',
}
const guo2017: Source = {
  title: 'Guo et al., On Calibration of Modern Neural Networks (ICML 2017)',
  url: 'https://arxiv.org/abs/1706.04599',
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
const boughorbel2017: Source = {
  title: 'Boughorbel et al., Optimal classifier for imbalanced data using Matthews Correlation Coefficient metric (PLOS ONE 2017)',
  url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0177678',
  checked: '2026-12',
}
const holzmann2024: Source = {
  title: 'Holzmann & Klar, Robust performance metrics for imbalanced classification problems (arXiv 2024)',
  url: 'https://arxiv.org/abs/2404.07661',
  checked: '2026-12',
}
const itaya2024: Source = {
  title: 'Itaya et al., Asymptotic Properties of Matthews Correlation Coefficient (arXiv 2024)',
  url: 'https://arxiv.org/abs/2405.12622',
  checked: '2026-12',
}
const bayerl2011: Source = {
  title: 'Bayerl & Paul, What Determines Inter-Coder Agreement in Manual Annotations? A Meta-Analytic Investigation (Computational Linguistics 2011)',
  url: 'https://aclanthology.org/J11-4004/',
  checked: '2026-12',
}
const collell2016: Source = {
  title: 'Collell et al., Reviving Threshold-Moving: a Simple Plug-in Bagging Ensemble for Binary and Multiclass Imbalanced Data (arXiv 2016)',
  url: 'https://arxiv.org/abs/1606.08698',
  checked: '2026-12',
}
const menon2020: Source = {
  title: 'Menon et al., Long-Tail Learning via Logit Adjustment (arXiv 2020)',
  url: 'https://arxiv.org/abs/2007.07314',
  checked: '2026-12',
}

export const CLASSIFICATION: Record<string, MetricPractices> = {
  accuracy: {
    kind: 'improve',
    items: [
      {
        action: [
          'On tabular data, start with a tuned tree ensemble (random forest, gradient boosting) before trying a deep network.',
          'Sur des données tabulaires, commencez par un ensemble d’arbres bien réglé (forêt aléatoire, gradient boosting) avant d’essayer un réseau profond.',
        ],
        finding: [
          'On a benchmark of 45 tabular datasets of about 10,000 rows, tree-based models reached higher test accuracy than neural networks, whatever the tuning budget.',
          'Sur un banc d’essai de 45 jeux tabulaires d’environ 10 000 lignes, les modèles à base d’arbres ont atteint une meilleure exactitude que les réseaux de neurones, quel que soit le budget de réglage.',
        ],
        limit: [
          'It is an average, not a rule: a later comparison on 176 datasets often found a negligible gap between the two families, and a pre-trained network (TabPFN) came out ahead on average.',
          'C’est une moyenne, pas une règle : une comparaison ultérieure sur 176 jeux trouve souvent un écart négligeable entre les deux familles, et un réseau préentraîné (TabPFN) y est meilleur en moyenne.',
        ],
        evidence: 'study',
        sources: [grinsztajn2022, mcelfresh2023],
      },
      {
        action: [
          'Have the doubtful labels of the test set checked by people before you choose between two models with close accuracies.',
          'Faites vérifier par des humains les étiquettes douteuses du jeu de test avant de départager deux modèles aux exactitudes proches.',
        ],
        finding: [
          'Ten widely used test sets contain an estimated 3.3% of wrong labels or more on average. On ImageNet with corrected labels, ResNet-18 overtakes ResNet-50 if the share of mislabelled examples rises by 6%.',
          'Dix jeux de test très utilisés contiennent en moyenne au moins 3,3 % d’étiquettes fausses, selon l’estimation des auteurs. Sur ImageNet corrigé, ResNet-18 dépasse ResNet-50 si la part d’exemples mal étiquetés augmente de 6 %.',
        ],
        limit: [
          'The benefit grows with label noise: on ImageNet as it stands, removing the errors left the ranking of models largely unchanged.',
          'L’intérêt croît avec le bruit des étiquettes : sur ImageNet tel quel, retirer les erreurs n’a presque pas changé le classement des modèles.',
        ],
        evidence: 'study',
        sources: [northcutt2021],
      },
      {
        action: [
          'If a human can take over, let the model abstain below a confidence threshold, chosen on held-out labelled data for a target error rate.',
          'Si un humain peut prendre le relais, laissez le modèle s’abstenir sous un seuil de confiance, choisi sur des données étiquetées mises de côté pour un taux d’erreur visé.',
        ],
        finding: [
          'With an already trained VGG-16 network on ImageNet, aiming for 10% error at most gave 9.5% measured error while answering about 60% of the images. Aiming for 5% left about 43% answered.',
          'Avec un réseau VGG-16 déjà entraîné sur ImageNet, viser au plus 10 % d’erreur a donné 9,5 % d’erreur mesurée en traitant environ 60 % des images. Viser 5 % n’en laissait qu’environ 43 %.',
        ],
        limit: [
          'Accuracy rises only on the cases answered: always report the share answered. The guarantee assumes that future data resemble the data used to set the threshold.',
          'L’exactitude ne monte que sur les cas traités : donnez toujours la part de cas traités. La garantie suppose que les données futures ressemblent à celles du réglage.',
        ],
        evidence: 'study',
        sources: [geifman2017],
      },
    ],
  },
  precision: {
    kind: 'improve',
    items: [
      {
        action: [
          'Set the threshold from the cost of errors: flag a case when its probability reaches $\\frac{c_{FP}}{c_{FP}+c_{FN}}$, the share of the false-alarm cost in the two costs.',
          'Fixez le seuil d’après le coût des erreurs : signalez un cas quand sa probabilité atteint $\\frac{c_{FP}}{c_{FP}+c_{FN}}$, la part du coût d’une fausse alerte dans la somme des deux coûts.',
        ],
        finding: [
          'This threshold is proved to minimise expected cost when correct decisions cost nothing. If a false alarm costs 4 times a miss, it is 0.8, well above the usual 0.5.',
          'On démontre que ce seuil minimise le coût attendu quand les bonnes décisions ne coûtent rien. Si une fausse alerte coûte 4 fois plus qu’un oubli, il vaut 0,8, bien au-dessus du 0,5 habituel.',
        ],
        limit: [
          'It minimises cost, not precision itself, and it needs reliable probabilities: with distorted scores, the computed threshold is no longer the right one.',
          'Il minimise le coût, pas la précision elle-même, et il exige des probabilités fiables : avec des scores déformés, le seuil calculé n’est plus le bon.',
        ],
        evidence: 'theory',
        sources: [elkan2001],
      },
      {
        action: [
          'If you train a neural network for a known minimum recall, use a loss that targets precision at that recall instead of plain cross-entropy.',
          'Si vous entraînez un réseau de neurones pour un rappel minimal connu, utilisez une fonction de perte qui vise la précision à ce rappel plutôt que l’entropie croisée simple.',
        ],
        finding: [
          'On CIFAR-10 (images, 10 classes), with the same network, such a loss gained 13.5 points of precision at 70% recall and 24.1 points at 95% recall over the usual loss.',
          'Sur CIFAR-10 (images, 10 classes), à réseau identique, une telle perte a fait gagner 13,5 points de précision à 70 % de rappel et 24,1 points à 95 % de rappel par rapport à la perte habituelle.',
        ],
        limit: [
          'The gain almost vanishes against a loss that already optimises ranking (0.2 and 0.8 points). These precision figures come from a single image dataset.',
          'Le gain disparaît presque face à une perte qui optimise déjà le classement (0,2 et 0,8 point). Ces chiffres de précision viennent d’un seul jeu d’images.',
        ],
        evidence: 'study',
        sources: [eban2017],
      },
      {
        action: [
          'Add a second pass that re-examines only the cases flagged by the first, and dismisses the false alarms.',
          'Ajoutez une seconde passe qui réexamine seulement les cas signalés par la première et écarte les fausses alertes.',
        ],
        finding: [
          'For lung nodules on CT scans (LUNA data), predicting again around each suspicious area cut the false-positive figure from 139.4 to 37.8, while sensitivity went from 0.988 to 0.954.',
          'Pour des nodules pulmonaires sur scanner (données LUNA), refaire la prédiction autour de chaque zone suspecte a réduit l’indicateur de faux positifs de 139,4 à 37,8, la sensibilité passant de 0,988 à 0,954.',
        ],
        limit: [
          'The second pass also removes some real positives and can never recover those missed by the first. The study reports false positives, not precision.',
          'La seconde passe écarte aussi de vrais positifs et ne rattrape jamais ceux que la première a manqués. L’étude mesure les faux positifs, pas la précision.',
        ],
        evidence: 'study',
        sources: [cao2019],
      },
    ],
  },
  recall: {
    kind: 'improve',
    items: [
      {
        action: [
          'To guarantee a minimum recall, set the threshold on held-out positives with a safety margin (Neyman-Pearson method), not at the exact point that reaches the target.',
          'Pour garantir un rappel minimal, réglez le seuil sur des positifs mis de côté, avec une marge de sécurité (méthode de Neyman-Pearson), et non au point exact qui atteint la cible.',
        ],
        finding: [
          'In a simulation, a threshold set exactly at the target error rate exceeded it about half the time. With the margin, at least 59 held-out positives are needed to ensure 95% recall with 95% confidence.',
          'En simulation, un seuil réglé pile sur le taux d’erreur visé le dépassait environ une fois sur deux. Avec la marge, il faut au moins 59 positifs mis de côté pour assurer 95 % de rappel avec 95 % de confiance.',
        ],
        limit: [
          'The margin costs more false alarms, and the guarantee falls if future positives differ from those used to set the threshold.',
          'La marge coûte davantage de fausses alertes, et la garantie tombe si les futurs positifs diffèrent de ceux du réglage.',
        ],
        evidence: 'theory',
        sources: [tong2018],
      },
      {
        action: [
          'When positives are rare, lower the decision threshold on validation data before you resample the training set.',
          'Quand les positifs sont rares, abaissez le seuil de décision sur des données de validation avant de rééchantillonner le jeu d’entraînement.',
        ],
        finding: [
          'Over 30 datasets and 15 models, tuning the threshold for F1 raised mean recall from 0.52 to 0.69, as much as creating synthetic positives (0.68). A logistic regression study on ovarian tumours also found the two routes similar.',
          'Sur 30 jeux et 15 modèles, régler le seuil pour le F1 a porté le rappel moyen de 0,52 à 0,69, autant que créer des positifs synthétiques (0,68). Une étude de régression logistique sur des tumeurs ovariennes trouve aussi les deux voies équivalentes.',
        ],
        limit: [
          'Recall is paid for in precision: in the first study, mean precision fell from 0.68 to 0.60.',
          'Le rappel se paie en précision : dans la première étude, la précision moyenne est passée de 0,68 à 0,60.',
        ],
        evidence: 'replicated',
        sources: [abdelhamid2024, goorbergh2022],
      },
    ],
  },
  specificity: {
    kind: 'improve',
    items: [
      {
        action: [
          'To guarantee a maximum false-alarm rate, set the threshold on held-out negatives with a safety margin (Neyman-Pearson method), not at the exact point that reaches the target.',
          'Pour garantir un taux maximal de fausses alertes, réglez le seuil sur des négatifs mis de côté, avec une marge de sécurité (méthode de Neyman-Pearson), et non au point exact qui atteint la cible.',
        ],
        finding: [
          'In a simulation, a threshold set exactly at 5% false alarms exceeded that rate about half the time. With the margin, at least 59 held-out negatives are needed to ensure 95% specificity with 95% confidence.',
          'En simulation, un seuil réglé pile sur 5 % de fausses alertes dépassait ce taux environ une fois sur deux. Avec la marge, il faut au moins 59 négatifs mis de côté pour assurer 95 % de spécificité avec 95 % de confiance.',
        ],
        limit: [
          'The margin costs some recall, and the guarantee falls if future negatives differ from those used to set the threshold.',
          'La marge coûte un peu de rappel, et la garantie tombe si les futurs négatifs diffèrent de ceux du réglage.',
        ],
        evidence: 'theory',
        sources: [tong2018],
      },
      {
        action: [
          'Train on ordinary negatives too, in large numbers, and not only on cases that contain something to find.',
          'Entraînez aussi le modèle sur des négatifs ordinaires, en grand nombre, et pas seulement sur des cas où il y a quelque chose à trouver.',
        ],
        finding: [
          'In mammography, a training method able to use unannotated images, most of them negative, raised the recall of a lesion detector from 67.8% to 80.4% at an equal 0.1 false alarm per image.',
          'En mammographie, une méthode d’entraînement capable d’exploiter les images non annotées, surtout négatives, a porté le rappel d’un détecteur de lésions de 67,8 % à 80,4 %, à 0,1 fausse alerte par image dans les deux cas.',
        ],
        limit: [
          'The study fixes the false alarms and measures recall; it does not report specificity. The method also adds many images, so negatives alone may not explain the whole gain.',
          'L’étude fixe les fausses alertes et mesure le rappel ; elle ne donne pas la spécificité. La méthode ajoute aussi beaucoup d’images : les négatifs n’expliquent peut-être pas tout le gain.',
        ],
        evidence: 'study',
        sources: [truongvu2023],
      },
      {
        action: [
          'Measure specificity on the negatives you will really meet, taken in order of arrival, and not on clear-cut healthy cases picked by hand.',
          'Mesurez la spécificité sur les négatifs que vous rencontrerez vraiment, pris dans l’ordre d’arrivée, et non sur des cas sains évidents choisis à la main.',
        ],
        finding: [
          'Across 487 diagnostic test studies, those that skipped consecutive recruitment overestimated the odds ratio, an overall accuracy measure, by 50%. The authors note that healthy controls tend to raise specificity by producing fewer false positives.',
          'Sur 487 études de tests diagnostiques, celles sans recrutement consécutif surestimaient de 50 % le rapport de cotes, une mesure globale d’exactitude. Les auteurs notent que des témoins sains tendent à gonfler la spécificité, faute de faux positifs.',
        ],
        limit: [
          'The measured effect concerns the odds ratio, not specificity alone, and it is imprecise: the 95% confidence interval runs from no effect to more than double.',
          'L’effet mesuré porte sur le rapport de cotes, pas sur la spécificité seule, et il reste imprécis : l’intervalle de confiance à 95 % va de l’absence d’effet à plus du double.',
        ],
        evidence: 'study',
        sources: [rutjes2006],
      },
    ],
  },
  'f1-score': {
    kind: 'improve',
    items: [
      {
        action: [
          'With calibrated probabilities, look for the threshold at half of the best F1 you can reach, so never above 0.5.',
          'Avec des probabilités calibrées, cherchez le seuil à la moitié du meilleur F1 atteignable, donc jamais au-dessus de 0,5.',
        ],
        finding: [
          'Two independent proofs give this result: the F1-optimal threshold equals $F_1^*/2$, where $F_1^*$ is the best achievable F1. For a best F1 of 0.60, the threshold is 0.30.',
          'Deux démonstrations indépendantes donnent ce résultat : le seuil optimal pour le F1 vaut $F_1^*/2$, où $F_1^*$ est le meilleur F1 atteignable. Pour un meilleur F1 de 0,60, le seuil est de 0,30.',
        ],
        limit: [
          'It holds only for calibrated probabilities (among cases scored 0.3, 30% are positive). With a model that has learned nothing, the rule leads to flagging everything.',
          'Cela ne vaut que pour des probabilités calibrées (parmi les cas notés 0,3, 30 % sont positifs). Avec un modèle qui n’a rien appris, la règle conduit à tout signaler.',
        ],
        evidence: 'theory',
        sources: [lipton2014, zhao2013],
      },
      {
        action: [
          'On imbalanced data, tune the threshold on validation data before turning to synthetic oversampling (SMOTE).',
          'Sur des données déséquilibrées, réglez le seuil sur des données de validation avant de recourir au suréchantillonnage synthétique (SMOTE).',
        ],
        finding: [
          'Over 30 datasets and 15 models, mean F1 went from 0.556 to 0.617 with a tuned threshold and 0.605 with SMOTE. In another study, CatBoost went from 0.444 to 0.532 with the threshold and 0.529 with SMOTE.',
          'Sur 30 jeux et 15 modèles, le F1 moyen est passé de 0,556 à 0,617 avec un seuil réglé, et à 0,605 avec SMOTE. Dans une autre étude, CatBoost passe de 0,444 à 0,532 avec le seuil, et à 0,529 avec SMOTE.',
        ],
        limit: [
          'No method wins everywhere: SMOTE did better for a simple neural network in the second study. With few positives, the threshold found can be too optimistic.',
          'Aucune méthode ne gagne partout : SMOTE a fait mieux pour un réseau de neurones simple dans la seconde étude. Avec peu de positifs, le seuil trouvé peut être trop optimiste.',
        ],
        evidence: 'replicated',
        sources: [abdelhamid2024, elor2022, lipton2014],
      },
    ],
  },
  'f-score': {
    kind: 'improve',
    items: [
      {
        action: [
          'Tune the threshold again for your own $\\beta$, on validation data: do not reuse the one found for F1.',
          'Réglez de nouveau le seuil pour votre $\\beta$, sur des données de validation : ne reprenez pas celui trouvé pour le F1.',
        ],
        finding: [
          'It is proved that, for any $\\beta$, no classifier beats a well-chosen threshold on the true probability of being positive. It is enough that the model ranks cases in the right order.',
          'On démontre que, pour tout $\\beta$, aucun classifieur ne fait mieux qu’un seuil bien choisi sur la vraie probabilité d’être positif. Il suffit que le modèle classe les cas dans le bon ordre.',
        ],
        limit: [
          'The threshold is estimated from data: the authors’ bound suggests that more examples are needed when positives are rare or $\\beta$ is small.',
          'Le seuil est estimé sur des données : la borne des auteurs indique qu’il faut sans doute plus d’exemples quand les positifs sont rares ou que $\\beta$ est petit.',
        ],
        evidence: 'theory',
        sources: [ye2012],
      },
      {
        action: [
          'Train the model with several weights on missed positives, then keep the one that gives the best $F_\\beta$ on validation data.',
          'Entraînez le modèle avec plusieurs pondérations des positifs manqués, puis gardez celle qui donne le meilleur $F_\\beta$ sur des données de validation.',
        ],
        finding: [
          'Maximising $F_\\beta$ is proved equivalent to minimising a weighted error, with weight $1+\\beta^2-F^*$ on a miss and $F^*$ on a false alarm. As the best score $F^*$ is unknown, several weights must be tried.',
          'Maximiser $F_\\beta$ équivaut, démonstration à l’appui, à minimiser une erreur pondérée : poids $1+\\beta^2-F^*$ pour un oubli, $F^*$ pour une fausse alerte. Le meilleur score $F^*$ étant inconnu, il faut essayer plusieurs poids.',
        ],
        limit: [
          'It means training one model per weight. In the authors’ experiments, the threshold still had to be tuned afterwards to get good scores.',
          'Il faut entraîner un modèle par pondération. Dans les essais des auteurs, il restait utile de régler le seuil ensuite pour obtenir de bons scores.',
        ],
        evidence: 'theory',
        sources: [parambath2015],
      },
    ],
  },
  rocauc: {
    kind: 'improve',
    items: [
      {
        action: [
          'When positives are rare and you train a deep network, try finishing the training with a loss that optimises AUC directly.',
          'Si les positifs sont rares et que vous entraînez un réseau profond, essayez de finir l’entraînement avec une fonction de perte qui optimise directement l’AUC.',
        ],
        finding: [
          'On medical images, an AUC loss (AUC margin) applied after cross-entropy training raised test AUC from 0.839 to 0.890 with 1% positives, and from 0.939 to 0.954 on mammograms with 13%.',
          'Sur des images médicales, une perte d’AUC (AUC margin) appliquée après un entraînement classique a porté l’AUC de test de 0,839 à 0,890 avec 1 % de positifs, et de 0,939 à 0,954 sur des mammographies avec 13 %.',
        ],
        limit: [
          'These results come from image networks and from the team that designed the loss. The loss optimises ranking: its scores should not be read as probabilities.',
          'Ces résultats portent sur des réseaux d’images et viennent de l’équipe qui a conçu la perte. Celle-ci optimise le classement : ses scores ne se lisent pas comme des probabilités.',
        ],
        evidence: 'study',
        sources: [yuan2021],
      },
      {
        action: [
          'To raise AUC, look for a stronger model rather than rebalancing the training classes.',
          'Pour augmenter l’AUC, cherchez un meilleur modèle plutôt que de rééquilibrer les classes d’entraînement.',
        ],
        finding: [
          'Rebalancing did not improve the AUC of logistic regression (tumour data and simulations), nor that of XGBoost and CatBoost in another study. On average over 15 models, AUC was 0.864 with SMOTE and 0.865 without.',
          'Rééquilibrer n’a pas amélioré l’AUC d’une régression logistique (tumeurs et simulations), ni celle de XGBoost et CatBoost dans une autre étude. En moyenne sur 15 modèles, l’AUC était de 0,864 avec SMOTE et de 0,865 sans.',
        ],
        limit: [
          'Weaker learners can benefit: in the second study, rebalancing did raise the AUC of decision trees, AdaBoost, LightGBM and a simple neural network.',
          'Des modèles plus faibles peuvent y gagner : dans la deuxième étude, rééquilibrer a bien augmenté l’AUC des arbres de décision, d’AdaBoost, de LightGBM et d’un réseau simple.',
        ],
        evidence: 'replicated',
        sources: [goorbergh2022, elor2022, abdelhamid2024],
      },
    ],
  },
  prauc: {
    kind: 'improve',
    items: [
      {
        action: [
          'When you train a neural network on rare positives, use a loss built for average precision instead of plain cross-entropy.',
          'Quand vous entraînez un réseau de neurones sur des positifs rares, utilisez une fonction de perte conçue pour la précision moyenne plutôt que l’entropie croisée simple.',
        ],
        finding: [
          'Two teams measured a gain in PR–AUC: from 0.277 to 0.339 on HIV-active molecules (3.5% positives, graph network), and from 82.2% to 83.3% on ImageNet with the same network.',
          'Deux équipes mesurent un gain de PR–AUC : de 0,277 à 0,339 sur des molécules actives contre le VIH (3,5 % de positifs, réseau de graphes), et de 82,2 % à 83,3 % sur ImageNet à réseau identique.',
        ],
        limit: [
          'It can cost elsewhere: on ImageNet, accuracy dropped by 0.4%. Both teams tested their own method, on neural networks only.',
          'Cela peut coûter ailleurs : sur ImageNet, l’exactitude a baissé de 0,4 %. Chaque équipe testait sa propre méthode, et seulement sur des réseaux de neurones.',
        ],
        evidence: 'replicated',
        sources: [qi2021, eban2017],
      },
      {
        action: [
          'If your population contains groups with different shares of positives, compute PR–AUC for each group before choosing a model.',
          'Si votre population contient des groupes aux parts de positifs différentes, calculez la PR–AUC par groupe avant de choisir un modèle.',
        ],
        finding: [
          'It is proved that PR–AUC rewards most the corrections made among the highest scores. If one group has far fewer positives, the most rewarded correction falls in the other group.',
          'On démontre que la PR–AUC récompense surtout les corrections faites parmi les scores les plus élevés. Si un groupe a beaucoup moins de positifs, la correction la plus récompensée tombe dans l’autre groupe.',
        ],
        limit: [
          'The theorem assumes calibrated scores in the low-prevalence group and a very marked gap. PR–AUC values of groups with different prevalences are not directly comparable.',
          'Le théorème suppose des scores calibrés dans le groupe à faible prévalence et un écart très marqué. Les PR–AUC de groupes aux prévalences différentes ne se comparent pas directement.',
        ],
        evidence: 'theory',
        sources: [mcdermott2024],
      },
    ],
  },
  'log-loss': {
    kind: 'improve',
    items: [
      {
        action: [
          'After training a neural network, divide its raw outputs by a single temperature, fitted on validation data to minimise log loss.',
          'Après l’entraînement d’un réseau de neurones, divisez ses sorties brutes par une seule température, ajustée sur des données de validation pour minimiser la log loss.',
        ],
        finding: [
          'With a 110-layer ResNet, test log loss fell from 1.50 to 1.04 on CIFAR-100; with a ResNet-152 on ImageNet, from 0.896 to 0.866. The error rate does not change.',
          'Avec un ResNet de 110 couches, la log loss de test est passée de 1,50 à 1,04 sur CIFAR-100 ; avec un ResNet-152 sur ImageNet, de 0,896 à 0,866. Le taux d’erreur ne change pas.',
        ],
        limit: [
          'The setting is only valid for similar data: another study shows that calibration degrades markedly when the data drift away from the validation set.',
          'Le réglage ne vaut que pour des données semblables : une autre étude montre que la calibration se dégrade nettement quand les données s’éloignent du jeu de validation.',
        ],
        evidence: 'study',
        sources: [guo2017, ovadia2019],
      },
      {
        action: [
          'Average the probabilities of about five networks trained separately with different random starts.',
          'Faites la moyenne des probabilités d’environ cinq réseaux entraînés séparément, avec des initialisations aléatoires différentes.',
        ],
        finding: [
          'On ImageNet, going from one network to five lowered log loss from 0.959 to 0.809 and top-1 error from 22.2% to 19.1%. Going from five to ten only brought it down to 0.789.',
          'Sur ImageNet, passer d’un réseau à cinq a fait baisser la log loss de 0,959 à 0,809 et l’erreur top-1 de 22,2 % à 19,1 %. Passer de cinq à dix ne l’a ramenée qu’à 0,789.',
        ],
        limit: [
          'Training and prediction cost as many times more as there are networks, and the gain shrinks with each one added.',
          'L’entraînement et la prédiction coûtent autant de fois plus cher qu’il y a de réseaux, et le gain diminue à chaque ajout.',
        ],
        evidence: 'study',
        sources: [lakshminarayanan2017],
      },
      {
        action: [
          'Keep the real class proportions for training; if you resample them, recalibrate the probabilities afterwards.',
          'Gardez les vraies proportions de classes à l’entraînement ; si vous les rééchantillonnez, recalibrez ensuite les probabilités.',
        ],
        finding: [
          'Synthetic oversampling (SMOTE) raised mean log loss from 0.452 to 0.518 over 30 datasets and 15 models. Another study, on 7 types of classifier, found it worse overall in every case after balancing.',
          'Le suréchantillonnage synthétique (SMOTE) a fait monter la log loss moyenne de 0,452 à 0,518 sur 30 jeux et 15 modèles. Une autre étude, sur 7 types de classifieurs, la trouve toujours moins bonne au global après rééquilibrage.',
        ],
        limit: [
          'Class weights did not raise it in the first study (0.442), and log loss on the rare class alone can improve. With logistic regression, recalibrating corrected the overestimated probabilities.',
          'Pondérer les classes ne l’a pas augmentée dans la première étude (0,442), et celle de la seule classe rare peut s’améliorer. Avec une régression logistique, recalibrer a corrigé la surestimation des probabilités.',
        ],
        evidence: 'replicated',
        sources: [abdelhamid2024, elor2022, goorbergh2022],
      },
    ],
  },
  mcc: {
    kind: 'improve',
    items: [
      {
        action: [
          'Search for the threshold that gives the best MCC on data not used to train the model, instead of keeping 0.5.',
          'Cherchez le seuil qui donne le meilleur MCC sur des données non utilisées pour l’entraînement, au lieu de garder 0,5.',
        ],
        finding: [
          'It is proved that the best classifier for MCC is a threshold on the probability. On 64 imbalanced datasets, with logistic regression, the tuned threshold came first 24 times and the 0.5 threshold 9 times.',
          'On démontre que le meilleur classifieur pour le MCC est un seuil sur la probabilité. Sur 64 jeux déséquilibrés, avec une régression logistique, le seuil réglé est arrivé premier 24 fois, et le seuil de 0,5, 9 fois.',
        ],
        limit: [
          'The third competitor, an SVM tuned for MCC, came first 31 times. And when positives become very rare, the best MCC can come with very low recall: check it too.',
          'Le troisième concurrent, un SVM réglé pour le MCC, est arrivé premier 31 fois. Et quand les positifs deviennent très rares, le meilleur MCC peut aller avec un rappel très faible : vérifiez-le aussi.',
        ],
        evidence: 'theory',
        sources: [boughorbel2017, holzmann2024],
      },
      {
        action: [
          'Give a confidence interval with MCC, computed with Fisher’s z transformation, before saying that one model beats another.',
          'Donnez un intervalle de confiance avec le MCC, calculé par la transformation z de Fisher, avant de dire qu’un modèle en bat un autre.',
        ],
        finding: [
          'In simulations with 10% or 50% positives, 95% intervals built with Fisher’s z were more reliable than those of the simple method. For two models on the same data, the paper gives dedicated intervals for the difference.',
          'Dans des simulations avec 10 % ou 50 % de positifs, les intervalles à 95 % par le z de Fisher étaient plus fiables que ceux de la méthode simple. Pour deux modèles testés sur les mêmes données, l’article donne des intervalles dédiés à l’écart.',
        ],
        limit: [
          'These intervals are approximations for large samples: they become accurate more slowly when classes are imbalanced, and cannot be computed if the measured MCC is 1.',
          'Ces intervalles sont des approximations pour grands échantillons : ils deviennent justes plus lentement quand les classes sont déséquilibrées, et ne se calculent pas si le MCC mesuré vaut 1.',
        ],
        evidence: 'study',
        sources: [itaya2024],
      },
    ],
  },
  'cohens-kappa': {
    kind: 'improve',
    items: [
      {
        action: [
          'If kappa measures agreement between annotators, train them thoroughly on the guidelines before the real annotation starts.',
          'Si le kappa mesure l’accord entre annotateurs, formez-les à fond aux consignes avant de commencer la vraie annotation.',
        ],
        finding: [
          'A meta-analysis of language annotation studies finds a mean agreement of 86% after intensive training, against 75% after light training and 70% with none.',
          'Une méta-analyse d’études d’annotation linguistique trouve un accord moyen de 86 % après une formation intensive, contre 75 % après une formation légère et 70 % sans formation.',
        ],
        limit: [
          'These figures mix raw percentages and kappas, and compare different studies: they show an association, not the gain in kappa to expect.',
          'Ces chiffres mêlent pourcentages bruts et kappas, et comparent des études différentes : ils montrent une association, pas le gain de kappa à attendre.',
        ],
        evidence: 'study',
        sources: [bayerl2011],
      },
      {
        action: [
          'If you use kappa to tune a classifier on a rare class, set a minimum recall first.',
          'Si vous utilisez le kappa pour régler un classifieur sur une classe rare, fixez d’abord un rappel minimal.',
        ],
        finding: [
          'A calculation on two overlapping bell curves shows why: with 1% positives, the threshold that maximises kappa detects only 12% of them, for a specificity of 98%.',
          'Un calcul sur deux courbes en cloche qui se chevauchent montre pourquoi : avec 1 % de positifs, le seuil qui maximise le kappa n’en détecte que 12 %, pour une spécificité de 98 %.',
        ],
        limit: [
          'The better the model separates the classes, the weaker the effect: with a much clearer separation, the same calculation gives 82% detected.',
          'Mieux le modèle sépare les classes, plus l’effet s’atténue : avec une séparation bien plus nette, le même calcul donne 82 % de positifs détectés.',
        ],
        evidence: 'theory',
        sources: [holzmann2024],
      },
    ],
  },
  'balanced-accuracy': {
    kind: 'improve',
    items: [
      {
        action: [
          'With two classes, flag as positive any case whose probability exceeds the share of positives, not 0.5; with more classes, divide each probability by the share of its class.',
          'Avec deux classes, signalez comme positif tout cas dont la probabilité dépasse la part de positifs, et non 0,5 ; avec plus de classes, divisez chaque probabilité par la part de sa classe.',
        ],
        finding: [
          'This rule is proved to maximise balanced accuracy when probabilities are exact. In practice, with bagged decision trees, it beat SMOTE on 25 of 36 binary datasets, and random undersampling on 20.',
          'On démontre que cette règle maximise l’exactitude équilibrée si les probabilités sont exactes. En pratique, avec des arbres de décision agrégés (bagging), elle a battu SMOTE sur 25 des 36 jeux binaires, et le sous-échantillonnage aléatoire sur 20.',
        ],
        limit: [
          'It assumes reliable probabilities and the same class shares in use as in training. The low threshold multiplies false alarms when positives are rare.',
          'Elle suppose des probabilités fiables et les mêmes parts de classes à l’usage qu’à l’entraînement. Le seuil bas multiplie les fausses alertes quand les positifs sont rares.',
        ],
        evidence: 'theory',
        sources: [collell2016, menon2020],
      },
      {
        action: [
          'For a neural network with many unequal classes, add the logarithm of each class share to its raw output in the training loss (logit adjustment).',
          'Pour un réseau de neurones avec beaucoup de classes inégales, ajoutez le logarithme de la part de chaque classe à sa sortie brute dans la perte d’entraînement (logit adjustment).',
        ],
        finding: [
          'On images with very unequal classes, balanced error fell from 61.6% to 56.1% (CIFAR-100-LT, ResNet-32) and from 53.1% to 48.9% (ImageNet-LT, ResNet-50).',
          'Sur des images aux classes très inégales, l’erreur équilibrée est passée de 61,6 % à 56,1 % (CIFAR-100-LT, ResNet-32) et de 53,1 % à 48,9 % (ImageNet-LT, ResNet-50).',
        ],
        limit: [
          'Tested on images only, by the authors of the method. It aims at equal weight for every class, so it can lower plain accuracy when frequent classes dominate.',
          'Testé seulement sur des images, par les auteurs de la méthode. Elle vise un poids égal pour chaque classe : l’exactitude simple peut donc baisser quand des classes fréquentes dominent.',
        ],
        evidence: 'study',
        sources: [menon2020],
      },
    ],
  },
}
