import type { MetricGuide } from '../../types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const N: Sym = ['n', 'number of observations', 'nombre d’observations']

export const STATISTICS: Record<string, MetricGuide> = {
  'p-value': {
    short: r`\Pr(T\ge t_{\mathrm{obs}}\mid H_0)`,
    formula: [
      r`p=\Pr\big(T\ge t_{\mathrm{obs}}\mid H_0\big)\ \text{(one-sided)},\qquad p=\Pr\big(|T|\ge|t_{\mathrm{obs}}|\mid H_0\big)\ \text{(two-sided)}`,
      r`p=\Pr\big(T\ge t_{\mathrm{obs}}\mid H_0\big)\ \text{(unilatéral)},\qquad p=\Pr\big(|T|\ge|t_{\mathrm{obs}}|\mid H_0\big)\ \text{(bilatéral)}`,
    ],
    symbols: [
      ['T', 'test statistic; the two-sided form assumes it is symmetric around 0', 'statistique de test ; la forme bilatérale la suppose symétrique autour de 0'],
      [r`t_{\mathrm{obs}}`, 'value observed in the data', 'valeur observée dans les données'],
      ['H_0', 'null hypothesis, for example “no effect”', 'hypothèse nulle, par exemple « aucun effet »'],
    ],
    reading: [
      ['The smaller it is, the less compatible the data are with $H_0$ and the assumptions of the test.', 'Plus elle est petite, moins les données sont compatibles avec $H_0$ et les hypothèses du test.'],
      ['It is compared with a threshold $\\alpha$ set before the experiment. 0.05 is a convention, and 0.049 and 0.051 say practically the same thing.', 'On la compare à un seuil $\\alpha$ fixé avant l’expérience. 0,05 est une convention : 0,049 et 0,051 disent pratiquement la même chose.'],
    ],
    worked: {
      setup: ['A coin gives 9 heads in 10 tosses. Under $H_0$ (fair coin), how likely are 9 heads or more?', 'Une pièce donne 9 fois face sur 10 lancers. Sous $H_0$ (pièce équilibrée), quelle est la probabilité d’avoir 9 faces ou plus ?'],
      steps: [r`p=\frac{\binom{10}{9}+\binom{10}{10}}{2^{10}}=\frac{10+1}{1024}\approx0.011`, [r`p_{\text{two-sided}}=2\times\frac{11}{1024}\approx0.021`, r`p_{\text{bilatéral}}=2\times\frac{11}{1024}\approx0.021`]],
      takeaway: ['A fair coin would do this about once in 93 series. It is surprising, not impossible.', 'Une pièce équilibrée ferait cela environ une série sur 93. C’est surprenant, pas impossible.'],
    },
    means: [['How unusual the result would be if there were no effect.', 'À quel point le résultat serait inhabituel s’il n’y avait aucun effet.']],
    notMeans: [
      ['The probability that $H_0$ is true, or that the result is due to chance.', 'La probabilité que $H_0$ soit vraie, ou que le résultat soit dû au hasard.'],
      ['That a large $p$ proves the absence of an effect: the sample may be too small.', 'Qu’un grand $p$ prouve l’absence d’effet : l’échantillon est peut-être trop petit.'],
      ['The size of the effect: with millions of rows, a tiny effect gives a tiny $p$.', 'La taille de l’effet : avec des millions de lignes, un effet minuscule donne un $p$ minuscule.'],
    ],
    pitfalls: [
      ['Checking an A/B test every day and stopping as soon as $p<0.05$ greatly increases false positives.', 'Regarder un test A/B tous les jours et l’arrêter dès que $p<0.05$ augmente fortement les faux positifs.'],
      ['Choosing a one-sided test after seeing the data halves $p$ unfairly.', 'Choisir un test unilatéral après avoir vu les données divise $p$ par deux sans justification.'],
    ],
    tips: [
      ['Calculate the sample size before the experiment, for the smallest effect that matters to you.', 'Calculez la taille d’échantillon avant l’expérience, pour le plus petit effet qui vous importe.'],
      ['Always accompany $p$ with the estimated effect and its confidence interval.', 'Accompagnez toujours $p$ de l’effet estimé et de son intervalle de confiance.'],
    ],
  },
  'Confidence Interval': {
    short: r`\hat\theta\pm z_{1-\alpha/2}\,\mathrm{SE}(\hat\theta)`,
    formula: r`\mathrm{CI}_{1-\alpha}=\Big[\hat\theta-z_{1-\alpha/2}\,\mathrm{SE}(\hat\theta)\;;\;\hat\theta+z_{1-\alpha/2}\,\mathrm{SE}(\hat\theta)\Big]`,
    symbols: [
      [r`\hat\theta`, 'estimate (mean, proportion, coefficient…)', 'estimation (moyenne, proportion, coefficient…)'],
      [r`\mathrm{SE}(\hat\theta)`, 'standard error of the estimate', 'erreur standard de l’estimation'],
      [r`z_{1-\alpha/2}`, 'quantile of the normal distribution: 1.96 at 95%', 'quantile de la loi normale : 1,96 à 95 %'],
      [r`1-\alpha`, 'confidence level', 'niveau de confiance'],
    ],
    reading: [
      ['Width shows precision; position shows the effect. Read both.', 'La largeur indique la précision ; la position indique l’effet. Lisez les deux.'],
      ['For a difference, an interval containing 0 means the data are compatible with no effect.', 'Pour une différence, un intervalle qui contient 0 signifie que les données sont compatibles avec l’absence d’effet.'],
    ],
    worked: {
      setup: ['120 conversions out of 1,000 visitors: $\\hat p=0.12$.', '120 conversions sur 1 000 visiteurs : $\\hat p=0.12$.'],
      steps: [r`\mathrm{SE}=\sqrt{\frac{0.12\times0.88}{1000}}\approx0.0103`, r`0.12\pm1.96\times0.0103\;\Rightarrow\;[0.100\;;\;0.140]`],
      takeaway: ['The conversion rate is plausibly between 10% and 14%. Halving the width takes four times as many visitors.', 'Le taux de conversion est vraisemblablement entre 10 % et 14 %. Diviser la largeur par deux demande quatre fois plus de visiteurs.'],
    },
    means: [['The values of the parameter that the data do not contradict, at the chosen level.', 'Les valeurs du paramètre que les données ne contredisent pas, au niveau choisi.']],
    notMeans: [
      ['That 95% of the observations fall in it: that would be a prediction interval.', 'Que 95 % des observations y tombent : ce serait un intervalle de prédiction.'],
      ['That there is no difference if two intervals overlap: test the difference itself.', 'Qu’il n’y a pas de différence si deux intervalles se chevauchent : testez la différence elle-même.'],
    ],
    pitfalls: [
      ['This formula relies on a normal approximation: avoid it with small samples or proportions near 0 or 1.', 'Cette formule repose sur une approximation normale : évitez-la avec de petits échantillons ou des proportions proches de 0 ou 1.'],
      ['It only covers sampling error, not bias in the data.', 'Il ne couvre que l’erreur d’échantillonnage, pas les biais des données.'],
    ],
    tips: [
      ['For a proportion, prefer the Wilson interval; for a small-sample mean, replace $z$ with Student’s $t$.', 'Pour une proportion, préférez l’intervalle de Wilson ; pour la moyenne d’un petit échantillon, remplacez $z$ par le $t$ de Student.'],
      ['For a metric without a simple formula (F1, AUC), use the bootstrap.', 'Pour une métrique sans formule simple (F1, AUC), utilisez le bootstrap.'],
    ],
  },
  'Pearson r': {
    short: r`\dfrac{\mathrm{cov}(x,y)}{\sigma_x\,\sigma_y}`,
    formula: r`r=\frac{\mathrm{cov}(x,y)}{\sigma_x\,\sigma_y}=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum_i(x_i-\bar x)^2}\,\sqrt{\sum_i(y_i-\bar y)^2}}`,
    symbols: [
      ['x_i,\\;y_i', 'paired values of the two variables', 'valeurs appariées des deux variables'],
      [r`\bar x,\;\bar y`, 'means', 'moyennes'],
      [r`\sigma_x,\;\sigma_y`, 'standard deviations', 'écarts-types'],
      [r`\mathrm{cov}(x,y)`, 'covariance', 'covariance'],
    ],
    reading: [
      ['The sign gives the direction; the absolute value gives how close the points are to a line.', 'Le signe donne le sens ; la valeur absolue dit à quel point les points sont proches d’une droite.'],
      ['$r^2$ is the share of variance shared linearly: $r=0.5$ corresponds to only 25%.', '$r^2$ est la part de variance partagée linéairement : $r=0.5$ ne correspond qu’à 25 %.'],
    ],
    worked: {
      setup: ['$x=(1,2,3,4)$ with mean 2.5, and $y=(2,4,5,9)$ with mean 5.', '$x=(1,2,3,4)$ de moyenne 2,5, et $y=(2,4,5,9)$ de moyenne 5.'],
      steps: [r`\sum_i(x_i-\bar x)(y_i-\bar y)=4.5+0.5+0+6=11`, r`r=\frac{11}{\sqrt{5}\,\sqrt{26}}\approx\frac{11}{11.4}\approx0.96`],
      takeaway: ['Very close to a line, but on 4 points this proves little.', 'Très proche d’une droite, mais sur 4 points cela ne prouve pas grand-chose.'],
    },
    means: [['When one variable is above its mean, the other tends to be too (or the opposite if $r<0$).', 'Quand une variable dépasse sa moyenne, l’autre a tendance à faire de même (ou l’inverse si $r<0$).']],
    notMeans: [
      ['That one causes the other.', 'Que l’une est la cause de l’autre.'],
      ['The slope: $r=0.96$ does not say by how much $y$ increases when $x$ increases.', 'La pente : $r=0.96$ ne dit pas de combien $y$ augmente quand $x$ augmente.'],
      ['That the variables are independent if $r=0$.', 'Que les variables sont indépendantes si $r=0$.'],
    ],
    pitfalls: [
      ['Mixing groups can create or reverse a correlation (Simpson’s paradox).', 'Mélanger des groupes peut créer ou inverser une corrélation (paradoxe de Simpson).'],
      ['Two series that both rise over time are correlated even if unrelated.', 'Deux séries qui montent toutes deux avec le temps sont corrélées même sans aucun lien.'],
    ],
    tips: [
      ['Compare with Spearman: a large gap suggests a curve or outliers.', 'Comparez avec Spearman : un grand écart suggère une courbe ou des valeurs aberrantes.'],
      ['For time series, correlate the changes rather than the levels.', 'Pour des séries temporelles, corrélez les variations plutôt que les niveaux.'],
    ],
  },
  'Spearman ρ': {
    short: r`1-\dfrac{6\sum_i d_i^2}{n(n^2-1)}`,
    formula: r`\rho=r\big(\mathrm{rk}(x),\mathrm{rk}(y)\big)\;\overset{*}{=}\;1-\frac{6\sum_{i}d_i^2}{n(n^2-1)}`,
    symbols: [
      [r`\mathrm{rk}(x)`, 'ranks of the values of $x$', 'rangs des valeurs de $x$'],
      ['r', 'Pearson correlation', 'corrélation de Pearson'],
      ['d_i', 'difference between the two ranks of observation $i$', 'différence entre les deux rangs de l’observation $i$'],
      N,
      ['*', 'only when there are no ties', 'uniquement en l’absence d’ex æquo'],
    ],
    reading: [
      ['+1: the order is the same. −1: the order is reversed. 0: no monotonic trend.', '+1 : même ordre. −1 : ordre inversé. 0 : aucune tendance monotone.'],
    ],
    worked: {
      setup: ['Five observations with ranks (1, 2, 3, 4, 5) in $x$ and (1, 3, 2, 4, 5) in $y$.', 'Cinq observations de rangs (1, 2, 3, 4, 5) en $x$ et (1, 3, 2, 4, 5) en $y$.'],
      steps: [r`\sum_i d_i^2=0+1+1+0+0=2`, r`\rho=1-\frac{6\times2}{5\,(25-1)}=1-\frac{12}{120}=0.90`],
      takeaway: ['Only one pair of neighbours is swapped, so the order is almost preserved.', 'Une seule paire de voisins est inversée : l’ordre est presque conservé.'],
    },
    means: [['When one variable increases, the other tends to go in a constant direction, whatever the shape of the curve.', 'Quand une variable augmente, l’autre tend à évoluer toujours dans le même sens, quelle que soit la forme de la courbe.']],
    notMeans: [
      ['That the relationship is a straight line, even if $\\rho=1$.', 'Que la relation est une droite, même si $\\rho=1$.'],
      ['That there is no relationship if $\\rho=0$: a U shape can give 0.', 'Qu’il n’y a aucune relation si $\\rho=0$ : une forme en U peut donner 0.'],
    ],
    pitfalls: [['With ties, the $d_i^2$ formula is no longer exact: compute Pearson on average ranks.', 'Avec des ex æquo, la formule en $d_i^2$ n’est plus exacte : calculez Pearson sur les rangs moyens.']],
    tips: [
      ['It does not change if you take the logarithm of a positive variable: no need to look for the right transformation.', 'Il ne change pas si l’on prend le logarithme d’une variable positive : inutile de chercher la bonne transformation.'],
      ['With small samples or many ties, also consider Kendall’s $\\tau$.', 'Avec de petits échantillons ou beaucoup d’ex æquo, pensez aussi au $\\tau$ de Kendall.'],
    ],
  },
  'KS Statistic': {
    short: r`\sup_x\abs{F_1(x)-F_2(x)}`,
    formula: r`D=\sup_x\big|F_1(x)-F_2(x)\big|`,
    symbols: [
      [r`F_1,\;F_2`, 'cumulative distribution functions: share of values $\\le x$', 'fonctions de répartition : part des valeurs $\\le x$'],
      [r`\sup_x`, 'largest value over all $x$', 'plus grande valeur sur tous les $x$'],
    ],
    reading: [
      ['0: identical distributions. 1: no overlap at all.', '0 : distributions identiques. 1 : aucun recouvrement.'],
      ['0.40 means there is a threshold below which the two shares differ by 40 points.', '0,40 signifie qu’il existe un seuil sous lequel les deux parts diffèrent de 40 points.'],
    ],
    worked: {
      setup: ['Samples {1, 2, 3, 4, 5} and {3, 4, 5, 6, 7}. At $x=2$, the first has reached 2/5 and the second 0.', 'Échantillons {1, 2, 3, 4, 5} et {3, 4, 5, 6, 7}. En $x=2$, le premier atteint 2/5 et le second 0.'],
      steps: [r`D=\abs{\tfrac25-0}=0.40`, r`D_{5\,\%}\approx1.36\sqrt{\frac{n_1+n_2}{n_1n_2}}=1.36\sqrt{\frac{10}{25}}\approx0.86`],
      takeaway: ['$0.40<0.86$: with only 5 values per sample, this gap is not significant.', '$0.40<0.86$ : avec 5 valeurs seulement par échantillon, cet écart n’est pas significatif.'],
    },
    means: [['The largest disagreement between the two distributions, wherever it occurs.', 'Le plus grand désaccord entre les deux distributions, où qu’il se trouve.']],
    notMeans: [
      ['That 40% of the data have changed.', 'Que 40 % des données ont changé.'],
      ['Where or how the distribution moved: shift, spread and shape give the same type of number.', 'Où ni comment la distribution a bougé : décalage, dispersion et forme donnent le même type de nombre.'],
    ],
    pitfalls: [
      ['On millions of rows, everything becomes “significant”: judge the size of $D$, not just the p-value.', 'Sur des millions de lignes, tout devient « significatif » : jugez la taille de $D$, pas seulement la valeur p.'],
      ['The usual critical values assume continuous data and a reference that was not estimated on the same sample.', 'Les valeurs critiques usuelles supposent des données continues et une référence non estimée sur le même échantillon.'],
    ],
    tips: [
      ['Plot the two cumulative curves and mark where the maximum gap is.', 'Tracez les deux courbes cumulées et repérez l’endroit de l’écart maximal.'],
      ['If the tails matter, use the Anderson–Darling test.', 'Si les queues comptent, utilisez le test d’Anderson–Darling.'],
    ],
  },
  PSI: {
    short: r`\sum_i(a_i-e_i)\ln\dfrac{a_i}{e_i}`,
    formula: r`\mathrm{PSI}=\sum_{i=1}^{B}(a_i-e_i)\,\ln\frac{a_i}{e_i}=D_{\mathrm{KL}}(a\Vert e)+D_{\mathrm{KL}}(e\Vert a)`,
    symbols: [
      ['e_i', 'expected share in bucket $i$ (reference)', 'part attendue dans le groupe $i$ (référence)'],
      ['a_i', 'actual share in bucket $i$ (now)', 'part observée dans le groupe $i$ (actuelle)'],
      ['B', 'number of buckets, often 10', 'nombre de groupes, souvent 10'],
    ],
    reading: [
      ['0: same distribution. Every term is positive or zero, so gaps never cancel out.', '0 : même distribution. Chaque terme est positif ou nul : les écarts ne se compensent jamais.'],
      ['The 0.1 and 0.25 thresholds come from credit-scoring practice, not from a statistical test.', 'Les seuils 0,1 et 0,25 viennent de la pratique du scoring de crédit, pas d’un test statistique.'],
    ],
    worked: {
      setup: ['Three buckets: expected 0.50, 0.30, 0.20; observed 0.40, 0.30, 0.30.', 'Trois groupes : parts attendues 0,50, 0,30 et 0,20 ; observées 0,40, 0,30 et 0,30.'],
      steps: [r`(-0.10)\ln\frac{0.40}{0.50}+0+(0.10)\ln\frac{0.30}{0.20}`, r`\mathrm{PSI}\approx0.022+0+0.041\approx0.063`],
      takeaway: ['Below 0.1 and therefore “stable” by the usual rule, even though the last bucket has grown by half.', 'Sous 0,1, donc « stable » selon la règle usuelle, alors que le dernier groupe a grossi de moitié.'],
    },
    means: [['The overall size of the change in distribution between two periods, for one variable.', 'L’ampleur globale du changement de distribution entre deux périodes, pour une variable.']],
    notMeans: [
      ['That the model has become worse: the variable may have little influence.', 'Que le modèle est devenu moins bon : la variable a peut-être peu d’influence.'],
      ['That all is well if it is low: the link between inputs and target can change while the inputs stay the same.', 'Que tout va bien s’il est bas : le lien entre variables et cible peut changer sans que les variables bougent.'],
    ],
    pitfalls: [
      ['An empty bucket makes the logarithm infinite: merge it or add a small constant.', 'Un groupe vide rend le logarithme infini : fusionnez-le ou ajoutez une petite constante.'],
      ['With small samples, noise alone can push the PSI past 0.1.', 'Avec de petits échantillons, le bruit seul peut faire dépasser 0,1.'],
    ],
    tips: [
      ['Set the buckets once, on the reference deciles, then never change them.', 'Fixez les groupes une fois pour toutes, sur les déciles de la référence.'],
      ['Look at each bucket’s contribution to see where the change comes from.', 'Regardez la contribution de chaque groupe pour savoir d’où vient le changement.'],
      ['Weight alerts by variable importance to avoid false alarms.', 'Pondérez les alertes par l’importance des variables pour éviter les fausses alarmes.'],
    ],
  },
}
