import type { MetricPractices, Source } from '../../types'

const stefan2023: Source = {
  title: 'Stefan & Schönbrodt, Big little lies: a compendium and simulation of p-hacking strategies (Royal Society Open Science 2023)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9905987/',
  checked: '2026-12',
}

const johari2019: Source = {
  title: 'Johari et al., Always Valid Inference: Continuous Monitoring of A/B Tests (arXiv 2019)',
  url: 'https://arxiv.org/abs/1512.04922',
  checked: '2026-12',
}

const phipson2010: Source = {
  title: 'Phipson & Smyth, Permutation P-values Should Never Be Zero: Calculating Exact P-values When Permutations Are Randomly Drawn (Statistical Applications in Genetics and Molecular Biology 2010)',
  url: 'https://arxiv.org/abs/1603.05766',
  checked: '2026-12',
}

const kahouadji2025: Source = {
  title: 'Kahouadji, A Comprehensive Comparison of the Wald, Wilson, and adjusted Wilson Confidence Intervals for Proportions (arXiv 2025)',
  url: 'https://arxiv.org/abs/2508.10223',
  checked: '2026-12',
}

const hesterberg2014: Source = {
  title: 'Hesterberg, What Teachers Should Know about the Bootstrap: Resampling in the Undergraduate Statistics Curriculum (arXiv 2014)',
  url: 'https://arxiv.org/abs/1411.5279',
  checked: '2026-12',
}

const greenland2016: Source = {
  title: 'Greenland et al., Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations (European Journal of Epidemiology 2016)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/',
  checked: '2026-12',
}

const schonbrodt2013: Source = {
  title: 'Schönbrodt & Perugini, At what sample size do correlations stabilize? (Journal of Research in Personality 2013)',
  url: 'https://epub.ub.uni-muenchen.de/17968/1/oa_Schoenbrodt_17968.pdf',
  checked: '2026-12',
}

const dewinter2016: Source = {
  title: 'De Winter et al., Comparing the Pearson and Spearman Correlation Coefficients Across Distributions and Sample Sizes: A Tutorial Using Simulations and Empirical Data (Psychological Methods 2016)',
  url: 'https://arxiv.org/abs/2408.15979',
  checked: '2026-12',
}

const pfaffel2016: Source = {
  title: 'Pfaffel & Spiel, Accuracy of Range Restriction Correction with Multiple Imputation in Small and Moderate Samples: A Simulation Study (Practical Assessment, Research & Evaluation 2016)',
  url: 'https://files.eric.ed.gov/fulltext/EJ1115195.pdf',
  checked: '2026-12',
}

const scipySpearman: Source = {
  title: 'SciPy, scipy.stats.spearmanr (official documentation)',
  url: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.spearmanr.html',
  checked: '2026-12',
}

const ruscio2008: Source = {
  title: 'Ruscio, Constructing Confidence Intervals for Spearman’s Rank Correlation with Ordinal Data: A Simulation Study Comparing Analytic and Bootstrap Methods (Journal of Modern Applied Statistical Methods 2008)',
  url: 'https://digitalcommons.wayne.edu/jmasm/vol7/iss2/7/',
  checked: '2026-12',
}

const nistKs: Source = {
  title: 'NIST/SEMATECH, e-Handbook of Statistical Methods, 1.3.5.16 Kolmogorov-Smirnov Goodness-of-Fit Test',
  url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm',
  checked: '2026-12',
}

const scipyGof: Source = {
  title: 'SciPy, scipy.stats.goodness_of_fit (official documentation)',
  url: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.goodness_of_fit.html',
  checked: '2026-12',
}

const rabanser2019: Source = {
  title: 'Rabanser et al., Failing Loudly: An Empirical Study of Methods for Detecting Dataset Shift (NeurIPS 2019)',
  url: 'https://arxiv.org/abs/1810.11953',
  checked: '2026-12',
}

const ba2026: Source = {
  title: 'Ba, Asymptotic Divergence-Based Monitoring for Data Drift in Production AI Systems: A Discrete Case Approach (arXiv 2026)',
  url: 'https://arxiv.org/abs/2611.19497',
  checked: '2026-12',
}

const potgieter2025: Source = {
  title: 'Potgieter et al., The Population Resemblance Statistic: A Chi-Square Measure of Fit for Banking (arXiv 2025)',
  url: 'https://arxiv.org/abs/2307.11878',
  checked: '2026-12',
}

export const STATISTICS: Record<string, MetricPractices> = {
  'p-value': {
    kind: 'measure',
    items: [
      {
        action: [
          'Before looking at the data, write down the outcome, the sample size, the exclusions and the test; then report every analysis you ran.',
          'Avant de regarder les données, écrivez le critère mesuré, la taille d’échantillon, les exclusions et le test ; puis signalez toutes les analyses effectuées.',
        ],
        finding: [
          'In simulations with no real effect, a single way of picking favourable analyses could typically raise false positives from 5% to at least 30%. With ten uncorrelated outcomes, the rate reached about 40%.',
          'Dans des simulations sans effet réel, une seule façon de choisir les analyses favorables pouvait typiquement faire passer les faux positifs de 5 % à au moins 30 %. Avec dix critères non corrélés, le taux atteignait environ 40 %.',
        ],
        limit: [
          'A vague plan protects little: one choice left open is enough. The simulations show the harm of flexibility, not the measured benefit of a written plan.',
          'Un plan vague protège peu : un seul choix laissé ouvert suffit. Les simulations montrent le tort causé par la flexibilité, pas le bénéfice mesuré d’un plan écrit.',
        ],
        evidence: 'study',
        sources: [stefan2023],
      },
      {
        action: [
          'If you want to follow an A/B test live and stop it at any time, use “always valid” p-values, designed for sequential testing.',
          'Si vous voulez suivre un test A/B en direct et l’arrêter à tout moment, utilisez des valeurs p « toujours valides », conçues pour les tests séquentiels.',
        ],
        finding: [
          'They are proved to keep the false-positive rate under control whatever the stopping rule. With ordinary p-values checked continuously, the authors report that this rate can easily be multiplied by five at 10,000 samples.',
          'Il est démontré qu’elles gardent le taux de faux positifs sous contrôle quelle que soit la règle d’arrêt. Avec des valeurs p classiques surveillées en continu, les auteurs indiquent que ce taux peut facilement être multiplié par cinq à 10 000 observations.',
        ],
        limit: [
          'For yes/no data in two groups, the control proposed in the paper is only approximate. The authors developed the method for a commercial testing platform.',
          'Pour des données oui/non dans deux groupes, le contrôle proposé dans l’article n’est qu’approché. Les auteurs ont conçu la méthode pour une plateforme commerciale de tests.',
        ],
        evidence: 'theory',
        sources: [johari2019],
      },
      {
        action: [
          'For a permutation test with $m$ random draws, of which $b$ are at least as extreme as your result, compute $p=(b+1)/(m+1)$, never $b/m$.',
          'Pour un test par permutation avec $m$ tirages aléatoires, dont $b$ au moins aussi extrêmes que votre résultat, calculez $p=(b+1)/(m+1)$, jamais $b/m$.',
        ],
        finding: [
          'It is proved that $b/m$ does not guarantee the chosen false-positive rate and can give an impossible $p=0$, which becomes very misleading when many tests are corrected together.',
          'Il est démontré que $b/m$ ne garantit pas le taux de faux positifs choisi et peut donner un $p=0$ impossible, ce qui devient très trompeur quand on corrige de nombreux tests ensemble.',
        ],
        limit: [
          'The formula is slightly cautious, and clearly so when few distinct permutations exist. With few draws the test stays valid but detects less.',
          'La formule est un peu prudente, et nettement plus quand il existe peu de permutations distinctes. Avec peu de tirages, le test reste valide mais détecte moins bien.',
        ],
        evidence: 'theory',
        sources: [phipson2010],
      },
    ],
  },
  'confidence-interval': {
    kind: 'measure',
    items: [
      {
        action: [
          'For a 95% interval on a proportion, add two successes and two failures before applying the usual formula (Agresti–Coull), or use the Wilson interval.',
          'Pour un intervalle à 95 % sur une proportion, ajoutez deux succès et deux échecs avant d’appliquer la formule usuelle (Agresti–Coull), ou utilisez l’intervalle de Wilson.',
        ],
        finding: [
          'In simulations with 1 to 100 observations and proportions from 0.01 to 0.99, real coverage reached 95% in 14% of the combinations with the usual formula, 61% with Wilson and 75% with the four added observations.',
          'Dans des simulations avec 1 à 100 observations et des proportions de 0,01 à 0,99, la couverture réelle atteignait 95 % dans 14 % des combinaisons avec la formule usuelle, 61 % avec Wilson et 75 % avec les quatre observations ajoutées.',
        ],
        limit: [
          'Neither guarantees 95% in every case, and this count favours wider intervals. Four is the number that suits 95%: the same study finds three better for 90% and six for 99%.',
          'Aucun des deux ne garantit 95 % dans tous les cas, et ce décompte avantage les intervalles larges. Quatre est le nombre adapté à 95 % : la même étude trouve que trois convient mieux à 90 % et six à 99 %.',
        ],
        evidence: 'study',
        sources: [kahouadji2025],
      },
      {
        action: [
          'With the bootstrap, draw at least 10,000 resamples; for the mean of skewed data, prefer the bootstrap-t interval, which also re-estimates the standard error in each resample.',
          'Avec le bootstrap, tirez au moins 10 000 rééchantillons ; pour la moyenne de données asymétriques, préférez l’intervalle bootstrap-t, qui réestime aussi l’erreur type à chaque tirage.',
        ],
        finding: [
          'In simulations on the mean of an exponential distribution, bootstrap-t kept its error rate within 10% of the target from 101 observations, against roughly 5,000 for the usual t interval.',
          'Dans des simulations sur la moyenne d’une loi exponentielle, le bootstrap-t gardait son taux d’erreur à moins de 10 % de la cible dès 101 observations, contre environ 5 000 pour l’intervalle de Student usuel.',
        ],
        limit: [
          'More resamples only reduce the randomness of the computation. They do not fix a small sample, where the simple percentile interval is too narrow.',
          'Tirer plus de rééchantillons ne réduit que le hasard du calcul. Cela ne corrige pas un petit échantillon, où l’intervalle simple par percentiles est trop étroit.',
        ],
        evidence: 'study',
        sources: [hesterberg2014],
      },
      {
        action: [
          'To compare two groups, compute the interval of their difference; do not judge by whether the two separate intervals overlap.',
          'Pour comparer deux groupes, calculez l’intervalle de leur différence ; ne jugez pas selon que les deux intervalles séparés se chevauchent ou non.',
        ],
        finding: [
          'Two 95% intervals can overlap while the difference is significant: with (1.04; 4.96) and (4.16; 19.84), the test of the difference gives $p=0.03$.',
          'Deux intervalles à 95 % peuvent se chevaucher alors que la différence est significative : avec (1,04 ; 4,96) et (4,16 ; 19,84), le test de la différence donne $p=0.03$.',
        ],
        limit: [
          'The reverse does hold: under the same assumptions, two 95% intervals that do not overlap imply $p<0.05$ for the difference.',
          'L’inverse, lui, est vrai : sous les mêmes hypothèses, deux intervalles à 95 % qui ne se chevauchent pas impliquent $p<0.05$ pour la différence.',
        ],
        evidence: 'theory',
        sources: [greenland2016],
      },
    ],
  },
  'pearson-r': {
    kind: 'measure',
    items: [
      {
        action: [
          'If the size of the correlation matters, and not just its sign, plan for around 250 observations.',
          'Si la valeur de la corrélation compte, et pas seulement son signe, prévoyez environ 250 observations.',
        ],
        finding: [
          'In simulations with a true correlation of 0.2, it took 238 observations for the estimate to stay within about 0.1 of the truth in 80% of cases. For a correlation of 0.7, 65 were enough.',
          'Dans des simulations avec une vraie corrélation de 0,2, il fallait 238 observations pour que l’estimation reste à environ 0,1 de la vérité dans 80 % des cas. Pour une corrélation de 0,7, 65 suffisaient.',
        ],
        limit: [
          '250 is an order of magnitude for typical psychology data, not a universal threshold: more precision needs far more data, and very abnormal distributions were not tested.',
          '250 est un ordre de grandeur pour des données typiques de psychologie, pas un seuil universel : plus de précision demande bien plus de données, et les distributions très anormales n’ont pas été testées.',
        ],
        evidence: 'study',
        sources: [schonbrodt2013],
      },
      {
        action: [
          'When there are outliers or heavy tails (many extreme values), report Spearman’s ρ next to $r$ and check how much $r$ changes without the extreme points.',
          'En présence de valeurs aberrantes ou de queues épaisses (beaucoup de valeurs extrêmes), donnez le ρ de Spearman à côté de $r$ et vérifiez de combien $r$ change sans les points extrêmes.',
        ],
        finding: [
          'In a simulated sample of 200 points, adding a single extreme point moved $r$ from 0.231 to anywhere between 0.100 and 0.312. Spearman stayed between 0.204 and 0.233.',
          'Dans un échantillon simulé de 200 points, l’ajout d’un seul point extrême a déplacé $r$ de 0,231 à une valeur comprise entre 0,100 et 0,312. Spearman restait entre 0,204 et 0,233.',
        ],
        limit: [
          'For normal data, $r$ is the more stable of the two, especially when the link is strong. And Spearman measures something else: agreement between ranks.',
          'Pour des données normales, $r$ est le plus stable des deux, surtout quand le lien est fort. Et Spearman mesure autre chose : l’accord entre les rangs.',
        ],
        evidence: 'study',
        sources: [dewinter2016],
      },
      {
        action: [
          'Check whether your sample was selected on one of the variables (accepted customers, admitted candidates) before you interpret or compare $r$.',
          'Vérifiez si votre échantillon a été sélectionné selon l’une des variables (clients acceptés, candidats admis) avant d’interpréter ou de comparer $r$.',
        ],
        finding: [
          'In a paper on personnel selection, the correlation is 0.50 for all applicants but only 0.23 if you keep the 40% with the best scores: the restricted range hides part of the link.',
          'Dans un article sur la sélection de candidats, la corrélation vaut 0,50 pour l’ensemble, mais seulement 0,23 si l’on garde les 40 % ayant les meilleurs scores : l’étendue réduite masque une partie du lien.',
        ],
        limit: [
          'This is an illustration, not a general correction factor. Corrections exist, but they can be biased with small samples and a yes/no outcome.',
          'C’est une illustration, pas un facteur de correction général. Des corrections existent, mais elles peuvent être biaisées avec de petits échantillons et un résultat oui/non.',
        ],
        evidence: 'study',
        sources: [pfaffel2016],
      },
    ],
  },
  spearman: {
    kind: 'measure',
    items: [
      {
        action: [
          'Choose Spearman rather than Pearson when the variables have heavy tails: at equal sample size, the estimate varies less.',
          'Choisissez Spearman plutôt que Pearson quand les variables ont des queues épaisses : à taille d’échantillon égale, l’estimation varie moins.',
        ],
        finding: [
          'In simulations with two exponential variables correlated at 0.4, the standard deviation of Pearson was 13.5% higher than that of Spearman with 18 observations, and 27.3% higher with 1,000.',
          'Dans des simulations avec deux variables exponentielles corrélées à 0,4, l’écart type de Pearson dépassait celui de Spearman de 13,5 % avec 18 observations et de 27,3 % avec 1 000.',
        ],
        limit: [
          'The advantage reverses with normal data: at a correlation of 0.8, Spearman’s standard deviation was up to 18% higher than Pearson’s.',
          'L’avantage s’inverse avec des données normales : pour une corrélation de 0,8, l’écart type de Spearman dépassait celui de Pearson de 18 % au plus.',
        ],
        evidence: 'study',
        sources: [dewinter2016],
      },
      {
        action: [
          'Below about 500 observations, get the p-value from a permutation test rather than from the default approximation.',
          'En dessous de 500 observations environ, obtenez la valeur p par un test de permutation plutôt que par l’approximation proposée par défaut.',
        ],
        finding: [
          'SciPy’s documentation says that the p-value returned by its function is only accurate for very large samples, above 500 observations, and shows how to run the permutation test.',
          'La documentation de SciPy précise que la valeur p renvoyée par sa fonction n’est exacte que pour de très grands échantillons, au-delà de 500 observations, et montre comment faire le test de permutation.',
        ],
        limit: [
          'This is advice from a library, without a measurement of the error. The test says whether a link exists, not how strong it is.',
          'C’est le conseil d’une bibliothèque, sans mesure de l’erreur commise. Le test dit s’il existe un lien, pas quelle est sa force.',
        ],
        evidence: 'guidance',
        sources: [scipySpearman],
      },
      {
        action: [
          'With ordinal data (ratings, 1-to-5 scales), compute the confidence interval of ρ by bootstrap rather than with an analytic formula.',
          'Avec des données ordinales (notes, échelles de 1 à 5), calculez l’intervalle de confiance de ρ par bootstrap plutôt qu’avec une formule analytique.',
        ],
        finding: [
          'In a simulation study on ordinal data, the coverage of bootstrap intervals was usually as good as, or better than, that of analytic intervals.',
          'Dans une étude par simulation sur des données ordinales, la couverture des intervalles bootstrap était en général aussi bonne, ou meilleure, que celle des intervalles analytiques.',
        ],
        limit: [
          'The advantage concerns ordinal data: for continuous data, the same source says analytic intervals already have good coverage.',
          'L’avantage concerne les données ordinales : pour des données continues, la même source indique que les intervalles analytiques ont déjà une bonne couverture.',
        ],
        evidence: 'study',
        sources: [ruscio2008],
      },
    ],
  },
  'ks-statistic': {
    kind: 'measure',
    items: [
      {
        action: [
          'If the mean and standard deviation of the reference were estimated from the same data, recompute the p-value by simulation, refitting the parameters to each simulated sample.',
          'Si la moyenne et l’écart type de la référence ont été estimés sur les mêmes données, recalculez la valeur p par simulation, en réajustant les paramètres à chaque échantillon simulé.',
        ],
        finding: [
          'NIST says that the usual critical values are then no longer valid. In SciPy’s example, on data that are not normal, the p-value goes from about 0.28 to 0.02 once this is corrected.',
          'Le NIST indique que les valeurs critiques usuelles ne sont alors plus valables. Dans l’exemple de SciPy, sur des données non normales, la valeur p passe d’environ 0,28 à 0,02 une fois la correction faite.',
        ],
        limit: [
          'The simulation can be slow for some distributions. It corrects the p-value, not the low sensitivity of KS to certain departures.',
          'La simulation peut être lente pour certaines lois. Elle corrige la valeur p, pas la faible sensibilité de KS à certains écarts.',
        ],
        evidence: 'guidance',
        sources: [nistKs, scipyGof],
      },
      {
        action: [
          'To watch for drift in $K$ variables, run one KS test on each and only raise an alert below $\\alpha/K$ (Bonferroni correction); for a classifier, also test its output probabilities.',
          'Pour surveiller la dérive de $K$ variables, faites un test KS sur chacune et n’alertez que sous $\\alpha/K$ (correction de Bonferroni) ; pour un classifieur, testez aussi ses probabilités de sortie.',
        ],
        finding: [
          'On simulated shifts of MNIST and CIFAR-10 images, this simple approach did about as well as multivariate tests. It worked best on a classifier’s output probabilities.',
          'Sur des décalages simulés d’images MNIST et CIFAR-10, cette approche simple faisait à peu près aussi bien que des tests multivariés. Elle marchait le mieux sur les probabilités de sortie d’un classifieur.',
        ],
        limit: [
          'Small shifts needed far more data. And a detected shift is not always harmful: the test even flagged a harmless difference in MNIST’s original split.',
          'Les petits décalages demandaient beaucoup plus de données. Et un décalage détecté n’est pas toujours nuisible : le test a même signalé une différence sans gravité dans le découpage d’origine de MNIST.',
        ],
        evidence: 'study',
        sources: [rabanser2019],
      },
    ],
  },
  psi: {
    kind: 'measure',
    items: [
      {
        action: [
          'Replace the fixed 0.1 and 0.25 thresholds with one that depends on the two sample sizes $n$ and $m$ and the number of groups $B$: $\\left(\\frac1n+\\frac1m\\right)\\chi^2_{B-1,\\,0.95}$.',
          'Remplacez les seuils fixes 0,1 et 0,25 par un seuil qui dépend des deux tailles d’échantillon $n$ et $m$ et du nombre de groupes $B$ : $\\left(\\frac1n+\\frac1m\\right)\\chi^2_{B-1,\\,0.95}$.',
        ],
        finding: [
          'Without drift, the rescaled PSI follows a chi-square law for large samples. With 10 groups, the 5% threshold is 0.338 for two samples of 100, but 0.034 for two samples of 1,000.',
          'Sans dérive, le PSI remis à l’échelle suit une loi du khi-deux pour de grands échantillons. Avec 10 groupes, le seuil à 5 % vaut 0,338 pour deux échantillons de 100, mais 0,034 pour deux échantillons de 1 000.',
        ],
        limit: [
          'With very large samples, this threshold flags tiny changes. It covers a single check: tested every week for a year, the risk of at least one false alarm reaches about 93%.',
          'Avec de très grands échantillons, ce seuil signale des changements minimes. Il vaut pour un seul contrôle : avec un test par semaine pendant un an, le risque d’au moins une fausse alerte atteint environ 93 %.',
        ],
        evidence: 'theory',
        sources: [ba2026],
      },
      {
        action: [
          'Before setting an alert, simulate the PSI between samples with no drift, using your own sample size and number of groups.',
          'Avant de fixer une alerte, simulez le PSI entre des échantillons sans dérive, avec votre taille d’échantillon et votre nombre de groupes.',
        ],
        finding: [
          'With 50 observations and 10 equal groups, simulations exceed 0.25 in 24% of cases with no change at all. With 500, they almost never exceed it, even when a moderate shift is present.',
          'Avec 50 observations et 10 groupes égaux, les simulations dépassent 0,25 dans 24 % des cas sans aucun changement. Avec 500, elles ne le dépassent presque jamais, même en présence d’un décalage modéré.',
        ],
        limit: [
          'These figures assume a known reference with equal groups. The simulation gives the share of noise; it does not say whether a change harms the model.',
          'Ces chiffres supposent une référence connue et des groupes égaux. La simulation donne la part du bruit ; elle ne dit pas si un changement nuit au modèle.',
        ],
        evidence: 'study',
        sources: [potgieter2025],
      },
    ],
  },
}
