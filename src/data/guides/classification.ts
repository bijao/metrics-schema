import type { MetricGuide } from '../../types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const TP: Sym = [r`\TP`, 'true positives: positives predicted positive', 'vrais positifs : positifs prédits positifs']
const TN: Sym = [r`\TN`, 'true negatives: negatives predicted negative', 'vrais négatifs : négatifs prédits négatifs']
const FP: Sym = [r`\FP`, 'false positives: false alarms', 'faux positifs : fausses alertes']
const FN: Sym = [r`\FN`, 'false negatives: missed positives', 'faux négatifs : positifs manqués']
const P: Sym = ['P', 'precision', 'précision']
const R: Sym = ['R', 'recall', 'rappel']

export const CLASSIFICATION: Record<string, MetricGuide> = {
  Accuracy: {
    short: r`\dfrac{\TP+\TN}{N}`,
    formula: r`\mathrm{Accuracy}=\frac{\TP+\TN}{\TP+\TN+\FP+\FN}=\frac{\TP+\TN}{N}`,
    symbols: [TP, TN, FP, FN, ['N', 'total number of predictions', 'nombre total de prédictions']],
    reading: [
      ['1 means no errors; 0 means every prediction is wrong.', '1 : aucune erreur ; 0 : toutes les prédictions sont fausses.'],
      ['The useful zero point is the share of the most frequent class: that is what a model with no skill reaches.', 'Le vrai point de comparaison est la part de la classe la plus fréquente : c’est ce qu’atteint un modèle sans aucune compétence.'],
    ],
    worked: {
      setup: ['Suppose the 92 correct predictions are 40 true positives and 52 true negatives, with 3 false positives and 5 false negatives.', 'Supposons que les 92 bonnes prédictions soient 40 vrais positifs et 52 vrais négatifs, avec 3 faux positifs et 5 faux négatifs.'],
      steps: [r`\mathrm{Accuracy}=\frac{40+52}{40+52+3+5}=\frac{92}{100}=0.92`],
      takeaway: ['Here 45 cases are positive and 55 negative, so always answering “negative” would score 0.55. The model clearly beats that.', 'Ici, 45 cas sont positifs et 55 négatifs : répondre toujours « négatif » donnerait 0,55. Le modèle fait nettement mieux.'],
    },
    means: [
      ['The estimated probability that a prediction is right, on data distributed like the test set.', 'La probabilité estimée qu’une prédiction soit juste, sur des données réparties comme le jeu de test.'],
    ],
    notMeans: [
      ['That each class is well recognised: a rare class can be missed entirely.', 'Que chaque classe est bien reconnue : une classe rare peut être totalement manquée.'],
      ['That the remaining errors are harmless: a false alarm and a miss count the same.', 'Que les erreurs restantes sont bénignes : une fausse alerte et un oubli comptent autant.'],
    ],
    pitfalls: [
      ['Two accuracies measured on data with different class proportions are not comparable.', 'Deux exactitudes mesurées sur des données aux proportions de classes différentes ne sont pas comparables.'],
    ],
    tips: [
      ['Always print the majority-class accuracy next to yours.', 'Affichez toujours l’exactitude de la classe majoritaire à côté de la vôtre.'],
      ['Read the confusion matrix before quoting the number.', 'Lisez la matrice de confusion avant de citer le chiffre.'],
    ],
  },
  Precision: {
    short: r`\dfrac{\TP}{\TP+\FP}`,
    formula: r`\mathrm{Precision}=\frac{\TP}{\TP+\FP}`,
    symbols: [TP, FP, [r`\TP+\FP`, 'everything the model flagged as positive', 'tout ce que le modèle a signalé comme positif']],
    reading: [
      ['0.90 means that 9 alerts out of 10 are justified.', '0,90 : 9 alertes sur 10 sont justifiées.'],
      ['Flagging at random gives a precision equal to the share of positives, so compare with that prevalence.', 'Signaler au hasard donne une précision égale à la part de positifs : comparez à cette prévalence.'],
    ],
    worked: {
      steps: [r`\TP=36,\qquad \FP=40-36=4`, r`\mathrm{Precision}=\frac{36}{36+4}=\frac{36}{40}=0.90`],
      takeaway: ['One flagged email in ten was legitimate. The spam that reached the inbox does not appear in this calculation.', 'Un e-mail signalé sur dix était légitime. Le spam arrivé en boîte de réception n’apparaît pas dans ce calcul.'],
    },
    means: [
      ['How far you can trust a positive answer: an estimate of $\\Pr(y=1\\mid\\hat y=1)$.', 'La confiance à accorder à une réponse positive : une estimation de $\\Pr(y=1\\mid\\hat y=1)$.'],
    ],
    notMeans: [
      ['That 90% of the positives were found: that is recall.', 'Que 90 % des positifs ont été trouvés : ça, c’est le rappel.'],
      ['That 10% of negatives are wrongly flagged: that is the false positive rate, with a different denominator.', 'Que 10 % des négatifs sont signalés à tort : ça, c’est le taux de faux positifs, dont le dénominateur est différent.'],
    ],
    pitfalls: [
      ['Precision depends on prevalence: the same model loses precision when positives become rarer in production.', 'La précision dépend de la prévalence : le même modèle perd en précision si les positifs deviennent plus rares en production.'],
      ['It is undefined when nothing is flagged ($\\TP+\\FP=0$); many libraries then return 0.', 'Elle n’est pas définie si rien n’est signalé ($\\TP+\\FP=0$) ; beaucoup de bibliothèques renvoient alors 0.'],
    ],
    tips: [
      ['Raising the decision threshold usually increases precision, at the expense of recall.', 'Relever le seuil de décision augmente en général la précision, au détriment du rappel.'],
      ['State it with its recall: “precision 0.90 at recall 0.60”.', 'Donnez-la avec son rappel : « précision de 0,90 pour un rappel de 0,60 ».'],
    ],
  },
  Recall: {
    short: r`\dfrac{\TP}{\TP+\FN}`,
    formula: r`\mathrm{Recall}=\mathrm{TPR}=\frac{\TP}{\TP+\FN}`,
    symbols: [TP, FN, [r`\TP+\FN`, 'all the cases that are really positive', 'tous les cas réellement positifs']],
    reading: [
      ['0.90 means 9 real positives out of 10 are detected and 1 is missed.', '0,90 : 9 vrais positifs sur 10 sont détectés, 1 est manqué.'],
      ['The miss rate is simply $1-\\mathrm{Recall}$.', 'Le taux d’oubli est simplement $1-\\mathrm{Recall}$.'],
    ],
    worked: {
      steps: [r`\TP=45,\qquad \FN=50-45=5`, r`\mathrm{Recall}=\frac{45}{45+5}=\frac{45}{50}=0.90`],
      takeaway: ['Whether the model raised 10 or 10,000 false alarms to get there, recall is the same.', 'Que le modèle ait déclenché 10 ou 10 000 fausses alertes pour y parvenir, le rappel est le même.'],
    },
    means: [
      ['The chance that a real positive is detected: an estimate of $\\Pr(\\hat y=1\\mid y=1)$.', 'La chance qu’un vrai positif soit détecté : une estimation de $\\Pr(\\hat y=1\\mid y=1)$.'],
    ],
    notMeans: [
      ['That an alert is reliable: that is precision.', 'Qu’une alerte est fiable : ça, c’est la précision.'],
      ['That the model separates the classes: flagging everything gives a recall of 1.', 'Que le modèle distingue les classes : tout signaler donne un rappel de 1.'],
    ],
    pitfalls: [
      ['It requires knowing all the positives. If undetected fraud is never labelled, measured recall is too optimistic.', 'Il suppose de connaître tous les positifs. Si les fraudes non détectées ne sont jamais étiquetées, le rappel mesuré est trop optimiste.'],
      ['With few positives it is very noisy: on 10 positives, one more miss costs 0.10.', 'Avec peu de positifs, il est très bruité : sur 10 positifs, un oubli de plus coûte 0,10.'],
    ],
    tips: [
      ['Set a minimum recall from the business need, then maximise precision under that constraint.', 'Fixez un rappel minimal selon le besoin métier, puis maximisez la précision sous cette contrainte.'],
      ['Look at the missed cases one by one: they often share a pattern.', 'Examinez les cas manqués un par un : ils ont souvent un point commun.'],
    ],
  },
  Specificity: {
    short: r`\dfrac{\TN}{\TN+\FP}`,
    formula: r`\mathrm{Specificity}=\mathrm{TNR}=\frac{\TN}{\TN+\FP}=1-\mathrm{FPR}`,
    symbols: [TN, FP, [r`\mathrm{FPR}`, 'false positive rate: share of negatives wrongly flagged', 'taux de faux positifs : part des négatifs signalés à tort']],
    reading: [
      ['0.95 means 5% of negatives trigger a false alarm.', '0,95 : 5 % des négatifs déclenchent une fausse alerte.'],
      ['Convert it to a volume: on 1,000,000 negatives, 0.95 still means 50,000 false alarms.', 'Traduisez-la en volume : sur 1 000 000 de négatifs, 0,95 représente tout de même 50 000 fausses alertes.'],
    ],
    worked: {
      steps: [r`\TN=190,\qquad \FP=200-190=10`, r`\mathrm{Specificity}=\frac{190}{190+10}=0.95,\qquad \mathrm{FPR}=1-0.95=0.05`],
      takeaway: ['Ten healthy patients out of 200 are worried for nothing.', 'Dix patients sains sur 200 sont inquiétés pour rien.'],
    },
    means: [
      ['The chance that a negative case is correctly cleared: an estimate of $\\Pr(\\hat y=0\\mid y=0)$.', 'La chance qu’un cas négatif soit correctement écarté : une estimation de $\\Pr(\\hat y=0\\mid y=0)$.'],
    ],
    notMeans: [
      ['That a positive result is 95% reliable. With a rare disease, most positives can still be false.', 'Qu’un résultat positif est fiable à 95 %. Pour une maladie rare, la plupart des positifs peuvent être faux.'],
      ['That a negative result is reliable: that is the negative predictive value.', 'Qu’un résultat négatif est fiable : ça, c’est la valeur prédictive négative.'],
    ],
    pitfalls: [
      ['When negatives are very numerous, a specificity of 0.99 looks excellent but can bury the team in alerts.', 'Quand les négatifs sont très nombreux, une spécificité de 0,99 semble excellente mais peut noyer l’équipe sous les alertes.'],
    ],
    tips: [
      ['Report the sensitivity–specificity pair at the same threshold.', 'Donnez le couple sensibilité–spécificité au même seuil.'],
      ['Specificity is the recall of the negative class: any library that computes recall can give it.', 'La spécificité est le rappel de la classe négative : toute bibliothèque qui calcule le rappel peut la fournir.'],
    ],
  },
  'F1 Score': {
    short: r`\dfrac{2\,P\,R}{P+R}`,
    formula: r`F_1=\frac{2\,P\,R}{P+R}=\frac{2\,\TP}{2\,\TP+\FP+\FN}`,
    symbols: [P, R, TP, FP, FN],
    reading: [
      ['It always lies between precision and recall, closer to the smaller of the two.', 'Il se situe toujours entre la précision et le rappel, plus près du plus petit des deux.'],
      ['Flagging everything gives $F_1=2\\pi/(1+\\pi)$, where $\\pi$ is the share of positives: use it as a baseline.', 'Tout signaler donne $F_1=2\\pi/(1+\\pi)$, où $\\pi$ est la part de positifs : prenez-le comme référence.'],
    ],
    worked: {
      steps: [r`F_1=\frac{2\times0.90\times0.60}{0.90+0.60}=\frac{1.08}{1.50}=0.72`],
      takeaway: ['The weak recall pulls the score down: 0.72 rather than the arithmetic mean of 0.75.', 'Le rappel, plus faible, tire le score vers le bas : 0,72 au lieu de la moyenne arithmétique de 0,75.'],
    },
    means: [
      ['A high F1 guarantees that neither precision nor recall is poor.', 'Un F1 élevé garantit que ni la précision ni le rappel ne sont mauvais.'],
    ],
    notMeans: [
      ['The share of correct predictions: F1 is not a percentage of successes.', 'La part de prédictions correctes : F1 n’est pas un pourcentage de réussite.'],
      ['A complete picture: true negatives do not appear in it.', 'Une vue complète : les vrais négatifs n’y figurent pas.'],
    ],
    pitfalls: [
      ['Swapping the positive and negative classes changes F1. Say which class is the positive one.', 'Inverser classe positive et classe négative change le F1. Précisez laquelle est la classe positive.'],
      ['In multi-class problems, macro, micro and weighted averages can differ widely. State which one you use.', 'En multi-classe, les moyennes macro, micro et pondérée peuvent beaucoup différer. Indiquez celle que vous utilisez.'],
    ],
    tips: [
      ['The 0.5 threshold is rarely the one that maximises F1: tune it on a validation set.', 'Le seuil de 0,5 est rarement celui qui maximise le F1 : réglez-le sur un jeu de validation.'],
      ['Always give precision and recall with F1: 0.72 can hide very different profiles.', 'Donnez toujours la précision et le rappel avec le F1 : 0,72 peut cacher des profils très différents.'],
    ],
  },
  'Fβ Score': {
    short: r`\dfrac{(1+\beta^2)\,P\,R}{\beta^2 P+R}`,
    formula: r`F_\beta=\frac{(1+\beta^2)\,P\,R}{\beta^2 P+R}=\frac{(1+\beta^2)\,\TP}{(1+\beta^2)\,\TP+\beta^2\,\FN+\FP}`,
    symbols: [P, R, [r`\beta`, 'importance of recall relative to precision', 'importance du rappel par rapport à la précision'], TP, FP, FN],
    reading: [
      ['$\\beta=1$: balance. $\\beta=2$: recall first. $\\beta=0.5$: precision first.', '$\\beta=1$ : équilibre. $\\beta=2$ : priorité au rappel. $\\beta=0.5$ : priorité à la précision.'],
      ['When $\\beta$ grows, $F_\\beta$ tends to recall; when $\\beta$ approaches 0, it tends to precision.', 'Quand $\\beta$ augmente, $F_\\beta$ tend vers le rappel ; quand $\\beta$ approche 0, il tend vers la précision.'],
    ],
    worked: {
      steps: [r`F_2=\frac{(1+2^2)\times0.90\times0.60}{2^2\times0.90+0.60}=\frac{2.70}{4.20}\approx0.64`, r`F_{0.5}=\frac{(1+0.5^2)\times0.90\times0.60}{0.5^2\times0.90+0.60}=\frac{0.675}{0.825}\approx0.82`],
      takeaway: ['Same model, two verdicts: 0.64 if misses matter most, 0.82 if false alarms do.', 'Même modèle, deux verdicts : 0,64 si les oublis priment, 0,82 si ce sont les fausses alertes.'],
    },
    means: [
      ['One score that takes your priority between misses and false alarms into account.', 'Un score unique qui tient compte de votre priorité entre oublis et fausses alertes.'],
    ],
    notMeans: [
      ['That a miss costs exactly $\\beta$ times a false alarm: in the formula, false negatives are weighted by $\\beta^2$.', 'Qu’un oubli coûte exactement $\\beta$ fois une fausse alerte : dans la formule, les faux négatifs sont pondérés par $\\beta^2$.'],
      ['That an $F_2$ can be compared with an $F_1$: they are different scales.', 'Qu’un $F_2$ peut se comparer à un $F_1$ : ce sont deux échelles différentes.'],
    ],
    pitfalls: [
      ['Choosing $\\beta$ after seeing the results lets you favour the model you prefer. Fix it beforehand.', 'Choisir $\\beta$ après avoir vu les résultats permet d’avantager le modèle préféré. Fixez-le avant.'],
    ],
    tips: [
      ['If you know the real costs, minimise expected cost directly rather than looking for the right $\\beta$.', 'Si vous connaissez les coûts réels, minimisez directement le coût attendu plutôt que de chercher le bon $\\beta$.'],
      ['Check that the ranking of your models holds for neighbouring values of $\\beta$.', 'Vérifiez que le classement de vos modèles tient pour des valeurs voisines de $\\beta$.'],
    ],
  },
  'ROC–AUC': {
    short: r`\int_0^1 \mathrm{TPR}\,\mathrm d(\mathrm{FPR})`,
    formula: r`\mathrm{AUC}=\int_0^1 \mathrm{TPR}\;\mathrm d(\mathrm{FPR})=\Pr(s^+>s^-)+\tfrac12\Pr(s^+=s^-)`,
    symbols: [
      [r`\mathrm{TPR}`, 'true positive rate (recall)', 'taux de vrais positifs (rappel)'],
      [r`\mathrm{FPR}`, 'false positive rate, $1-\\mathrm{specificity}$', 'taux de faux positifs, soit 1 − spécificité'],
      [r`s^+,\;s^-`, 'scores of a positive and a negative drawn at random', 'scores d’un positif et d’un négatif tirés au hasard'],
    ],
    reading: [
      ['0.5: ranking at random. 1: every positive is ahead of every negative.', '0,5 : classement au hasard. 1 : tous les positifs passent devant tous les négatifs.'],
      ['Below 0.5 the order is inverted: suspect swapped labels or a sign error.', 'Sous 0,5, l’ordre est inversé : soupçonnez des étiquettes permutées ou une erreur de signe.'],
    ],
    worked: {
      setup: ['Three positives scored 0.9, 0.7, 0.4 and four negatives scored 0.8, 0.3, 0.2, 0.1. For each positive, count the negatives ranked below it.', 'Trois positifs de scores 0,9, 0,7 et 0,4, et quatre négatifs de scores 0,8, 0,3, 0,2 et 0,1. Pour chaque positif, on compte les négatifs classés en dessous.'],
      steps: [r`\mathrm{AUC}=\frac{4+3+3}{3\times4}=\frac{10}{12}\approx0.83`],
      takeaway: ['10 of the 12 positive–negative pairs are in the right order. The negative at 0.8 causes the 2 errors.', '10 des 12 paires positif–négatif sont dans le bon ordre. Le négatif à 0,8 cause les 2 erreurs.'],
    },
    means: [
      ['The quality of the ordering produced by the scores, all thresholds combined.', 'La qualité de l’ordre produit par les scores, tous seuils confondus.'],
    ],
    notMeans: [
      ['That 83% of predictions are correct: no threshold has been chosen yet.', 'Que 83 % des prédictions sont justes : aucun seuil n’a encore été choisi.'],
      ['That the scores are good probabilities: any increasing transformation leaves the AUC unchanged.', 'Que les scores sont de bonnes probabilités : toute transformation croissante laisse l’AUC inchangée.'],
    ],
    pitfalls: [
      ['Two curves that cross can have the same AUC while behaving very differently in the zone you will use.', 'Deux courbes qui se croisent peuvent avoir la même AUC et se comporter très différemment dans la zone utilisée.'],
      ['Computing it from 0/1 predictions instead of scores reduces the curve to a single point.', 'La calculer sur des prédictions 0/1 plutôt que sur les scores réduit la courbe à un seul point.'],
    ],
    tips: [
      ['If only low false positive rates are acceptable, look at the partial AUC or the TPR at a fixed FPR.', 'Si seuls de faibles taux de faux positifs sont acceptables, regardez l’AUC partielle ou le TPR à FPR fixé.'],
      ['Give a confidence interval (bootstrap or DeLong) before declaring a winner.', 'Donnez un intervalle de confiance (bootstrap ou DeLong) avant de déclarer un vainqueur.'],
    ],
  },
  'PR–AUC': {
    short: r`\sum_i (R_i-R_{i-1})\,P_i`,
    formula: r`\mathrm{PR\text{-}AUC}=\int_0^1 P(R)\,\mathrm dR\;\approx\;\mathrm{AP}=\sum_{i}(R_i-R_{i-1})\,P_i`,
    symbols: [
      [r`P_i,\;R_i`, 'precision and recall at the $i$-th threshold', 'précision et rappel au $i$-ième seuil'],
      [r`P(R)`, 'precision as a function of recall', 'précision en fonction du rappel'],
      [r`\mathrm{AP}`, 'average precision, the usual estimate of the area', 'précision moyenne (average precision), l’estimation usuelle de l’aire'],
    ],
    reading: [
      ['Compare with the prevalence $\\pi$, the score of a random ranking.', 'Comparez à la prévalence $\\pi$, le score d’un classement au hasard.'],
      ['0.40 is remarkable with 1% positives and poor with 40%.', '0,40 est remarquable avec 1 % de positifs, et mauvais avec 40 %.'],
    ],
    worked: {
      setup: ['Same scores as for ROC–AUC: sorted from highest to lowest, the 3 positives are at ranks 1, 3 and 4.', 'Mêmes scores que pour la ROC–AUC : triés par ordre décroissant, les 3 positifs sont aux rangs 1, 3 et 4.'],
      steps: [r`P_1=\tfrac11,\qquad P_3=\tfrac23,\qquad P_4=\tfrac34`, r`\mathrm{AP}=\frac13\left(1+\frac23+\frac34\right)\approx0.81`],
      takeaway: ['The baseline here is the prevalence, 3/7 ≈ 0.43.', 'La référence est ici la prévalence, 3/7 ≈ 0,43.'],
    },
    means: [
      ['The precision you can expect on average as recall goes from 0 to 1.', 'La précision que l’on obtient en moyenne quand le rappel va de 0 à 1.'],
    ],
    notMeans: [
      ['The precision of the deployed model, which depends on the threshold chosen.', 'La précision du modèle déployé, qui dépend du seuil choisi.'],
      ['A score comparable between datasets: the baseline changes with prevalence.', 'Un score comparable d’un jeu de données à l’autre : la référence change avec la prévalence.'],
    ],
    pitfalls: [
      ['Joining the points of the PR curve with straight lines overestimates the area. Prefer average precision.', 'Relier les points de la courbe PR par des segments surestime l’aire. Préférez la précision moyenne.'],
      ['Rebalancing the test set inflates the PR–AUC artificially.', 'Rééquilibrer le jeu de test gonfle artificiellement la PR–AUC.'],
    ],
    tips: [
      ['Quote the prevalence in the same sentence as the score.', 'Citez la prévalence dans la même phrase que le score.'],
      ['Read the curve at your target recall: that is the precision you will live with.', 'Lisez la courbe à votre rappel cible : c’est la précision que vous aurez au quotidien.'],
    ],
  },
  'Log Loss': {
    short: r`-\dfrac1n\sum_i \ln \hat p_i(y_i)`,
    formula: r`\mathrm{LogLoss}=-\frac1n\sum_{i=1}^{n}\Big[y_i\ln\hat p_i+(1-y_i)\ln(1-\hat p_i)\Big]`,
    symbols: [
      ['n', 'number of cases', 'nombre de cas'],
      ['y_i', 'true label, 0 or 1', 'étiquette réelle, 0 ou 1'],
      [r`\hat p_i`, 'predicted probability that $y_i=1$', 'probabilité prédite que $y_i=1$'],
      [r`\hat p_i(y_i)`, 'on the card: probability given to the class that occurred', 'sur la carte : probabilité donnée à la classe observée'],
    ],
    reading: [
      ['0 is perfect. Always answering 0.5 gives $\\ln 2\\approx0.693$.', '0 est parfait. Répondre toujours 0,5 donne $\\ln 2\\approx0.693$.'],
      ['The right baseline is a model that always predicts the prevalence $\\pi$: its loss is the entropy $-\\pi\\ln\\pi-(1-\\pi)\\ln(1-\\pi)$.', 'La bonne référence est un modèle qui prédit toujours la prévalence $\\pi$ : sa perte est l’entropie $-\\pi\\ln\\pi-(1-\\pi)\\ln(1-\\pi)$.'],
    ],
    worked: {
      setup: ['Three cases: 0.9 for a positive, 0.2 for a negative, 0.6 for a positive. Then add the arrogant mistake: 0.99 for a negative.', 'Trois cas : 0,9 pour un positif, 0,2 pour un négatif, 0,6 pour un positif. On ajoute ensuite l’erreur arrogante : 0,99 pour un négatif.'],
      steps: [r`-\frac{\ln0.9+\ln0.8+\ln0.6}{3}=\frac{0.105+0.223+0.511}{3}\approx0.28`, r`\frac{0.105+0.223+0.511+4.605}{4}\approx1.36`],
      takeaway: ['A single overconfident error multiplies the loss by almost five.', 'Une seule erreur trop sûre d’elle multiplie presque la perte par cinq.'],
    },
    means: [
      ['The average surprise of the model when it discovers the truth. $e^{-\\mathrm{LogLoss}}$ is the geometric mean of the probabilities given to the observed classes.', 'La surprise moyenne du modèle face à la vérité. $e^{-\\mathrm{LogLoss}}$ est la moyenne géométrique des probabilités données aux classes observées.'],
    ],
    notMeans: [
      ['An error rate: a loss of 0.28 is not 28% of errors.', 'Un taux d’erreur : une perte de 0,28 ne signifie pas 28 % d’erreurs.'],
      ['That the ranking or accuracy is better: a lower loss can come from calibration alone.', 'Que le classement ou l’exactitude est meilleur : une perte plus basse peut venir de la seule calibration.'],
    ],
    pitfalls: [
      ['The value depends on the base of the logarithm and on prevalence. Do not compare across datasets.', 'La valeur dépend de la base du logarithme et de la prévalence. Ne comparez pas entre jeux de données.'],
    ],
    tips: [
      ['If the loss rises while accuracy is stable, the model is becoming overconfident: try temperature scaling.', 'Si la perte monte alors que l’exactitude est stable, le modèle devient trop confiant : essayez le temperature scaling.'],
      ['Sort the cases by individual loss: the first ones are often labelling errors.', 'Triez les cas par perte individuelle : les premiers sont souvent des erreurs d’étiquetage.'],
    ],
  },
  MCC: {
    short: r`\dfrac{\TP\cdot\TN-\FP\cdot\FN}{\sqrt{\hat P\,P\,\hat N\,N}}`,
    formula: r`\mathrm{MCC}=\frac{\TP\cdot\TN-\FP\cdot\FN}{\sqrt{(\TP+\FP)(\TP+\FN)(\TN+\FP)(\TN+\FN)}}`,
    symbols: [TP, TN, FP, FN, [r`\hat P,\,P,\,\hat N,\,N`, 'on the card: predicted positives, real positives, predicted negatives, real negatives', 'sur la carte : positifs prédits, positifs réels, négatifs prédits, négatifs réels']],
    reading: [
      ['+1: perfect. 0: no link between prediction and truth. −1: always wrong.', '+1 : parfait. 0 : aucun lien entre prédiction et vérité. −1 : toujours faux.'],
      ['It reads like a correlation coefficient, not like a success rate.', 'Il se lit comme un coefficient de corrélation, pas comme un taux de réussite.'],
    ],
    worked: {
      setup: ['1,000 cases, 100 of them positive: TP = 80, FN = 20, FP = 40, TN = 860.', '1 000 cas dont 100 positifs : TP = 80, FN = 20, FP = 40, TN = 860.'],
      steps: [r`\mathrm{MCC}=\frac{80\times860-40\times20}{\sqrt{120\times100\times900\times880}}`, r`\mathrm{MCC}\approx\frac{68\,000}{97\,488}\approx0.70`],
      takeaway: ['Accuracy is 0.94 on the same data: the MCC gives a more sober view.', 'Sur les mêmes données, l’exactitude vaut 0,94 : le MCC donne une image plus sobre.'],
    },
    means: [
      ['A high MCC requires good results on positives and on negatives.', 'Un MCC élevé exige de bons résultats sur les positifs comme sur les négatifs.'],
      ['It is exactly the Pearson correlation between two 0/1 variables.', 'C’est exactement la corrélation de Pearson entre deux variables 0/1.'],
    ],
    notMeans: [
      ['That 70% of predictions are correct.', 'Que 70 % des prédictions sont correctes.'],
      ['Which type of error dominates: swapping FP and FN leaves the value unchanged.', 'Quel type d’erreur domine : échanger FP et FN laisse la valeur inchangée.'],
    ],
    pitfalls: [
      ['If a row or column of the matrix is empty, the denominator is 0. The usual convention is then MCC = 0.', 'Si une ligne ou une colonne de la matrice est vide, le dénominateur est nul. La convention est alors MCC = 0.'],
      ['For the same sensitivity and specificity, MCC still changes with prevalence.', 'À sensibilité et spécificité égales, le MCC varie tout de même avec la prévalence.'],
    ],
    tips: [
      ['Unlike F1, it does not change if you swap the positive and negative classes: handy when neither is “the” positive.', 'Contrairement au F1, il ne change pas si l’on inverse classe positive et négative : pratique quand aucune ne s’impose.'],
      ['Use it to choose a threshold when both classes matter.', 'Servez-vous-en pour choisir un seuil quand les deux classes comptent.'],
    ],
  },
  "Cohen's Kappa": {
    short: r`\dfrac{p_o-p_e}{1-p_e}`,
    formula: r`\kappa=\frac{p_o-p_e}{1-p_e},\qquad p_e=\sum_{c}p_{1c}\,p_{2c}`,
    symbols: [
      ['p_o', 'observed agreement', 'accord observé'],
      ['p_e', 'agreement expected by chance', 'accord attendu par hasard'],
      [r`p_{1c},\;p_{2c}`, 'share of class $c$ for rater 1 and rater 2', 'part de la classe $c$ chez l’évaluateur 1 et l’évaluateur 2'],
    ],
    reading: [
      ['0: no better than chance. 1: perfect agreement. Negative: less agreement than chance.', '0 : pas mieux que le hasard. 1 : accord parfait. Négatif : moins d’accord que le hasard.'],
      ['The Landis and Koch labels (0.41–0.60 “moderate”, 0.61–0.80 “substantial”) are conventions, not laws.', 'Les libellés de Landis et Koch (0,41–0,60 « modéré », 0,61–0,80 « substantiel ») sont des conventions, pas des lois.'],
    ],
    worked: {
      setup: ['Both raters answer “yes” $p$ of the time with $p\\approx0.724$, so chance agreement is $p^2+(1-p)^2\\approx0.60$.', 'Les deux évaluateurs répondent « oui » avec une fréquence $p\\approx0.724$ : l’accord dû au hasard vaut $p^2+(1-p)^2\\approx0.60$.'],
      steps: [r`\kappa=\frac{0.80-0.60}{1-0.60}=\frac{0.20}{0.40}=0.50`],
      takeaway: ['The raters cover half of the distance between chance and perfect agreement.', 'Les évaluateurs parcourent la moitié du chemin entre le hasard et l’accord parfait.'],
    },
    means: [
      ['The share of the achievable improvement over chance that is actually achieved.', 'La part du progrès possible par rapport au hasard qui est réellement obtenue.'],
    ],
    notMeans: [
      ['That the raters agree 50% of the time: here they agree 80% of the time.', 'Que les évaluateurs sont d’accord 50 % du temps : ici, ils le sont 80 % du temps.'],
      ['That they are right: two raters can agree on the same mistake.', 'Qu’ils ont raison : deux évaluateurs peuvent partager la même erreur.'],
    ],
    pitfalls: [
      ['Two kappas from populations with different prevalences are hard to compare.', 'Deux kappas issus de populations de prévalences différentes sont difficilement comparables.'],
    ],
    tips: [
      ['For ordered categories, use weighted kappa: confusing 1 with 2 is less serious than 1 with 5.', 'Pour des catégories ordonnées, prenez le kappa pondéré : confondre 1 et 2 est moins grave que 1 et 5.'],
      ['With more than two raters, use Fleiss’ kappa or Krippendorff’s alpha.', 'Au-delà de deux évaluateurs, utilisez le kappa de Fleiss ou l’alpha de Krippendorff.'],
      ['Always report the raw agreement $p_o$ as well.', 'Donnez toujours aussi l’accord brut $p_o$.'],
    ],
  },
  'Balanced Accuracy': {
    short: r`\dfrac{\mathrm{TPR}+\mathrm{TNR}}{2}`,
    formula: r`\mathrm{BA}=\frac1K\sum_{c=1}^{K}\mathrm{Recall}_c\;\overset{K=2}{=}\;\frac{\mathrm{TPR}+\mathrm{TNR}}{2}`,
    symbols: [
      ['K', 'number of classes', 'nombre de classes'],
      [r`\mathrm{Recall}_c`, 'recall of class $c$', 'rappel de la classe $c$'],
      [r`\mathrm{TPR},\;\mathrm{TNR}`, 'sensitivity and specificity', 'sensibilité et spécificité'],
    ],
    reading: [
      ['Chance level is $1/K$: 0.5 with two classes, 0.1 with ten.', 'Le niveau du hasard est $1/K$ : 0,5 pour deux classes, 0,1 pour dix.'],
      ['Equal to plain accuracy when all classes have the same size.', 'Égale à l’exactitude simple quand toutes les classes ont la même taille.'],
    ],
    worked: {
      setup: ['Suppose the majority class makes up 95% of the data.', 'Supposons que la classe majoritaire représente 95 % des données.'],
      steps: [r`\mathrm{BA}=\frac{0.98+0.40}{2}=0.69`, r`\mathrm{Accuracy}=0.95\times0.98+0.05\times0.40\approx0.95`],
      takeaway: ['0.95 hides the problem; 0.69 reveals that the rare class is poorly recognised.', '0,95 masque le problème ; 0,69 révèle que la classe rare est mal reconnue.'],
    },
    means: [
      ['The accuracy you would get if all classes were equally frequent.', 'L’exactitude que l’on aurait si toutes les classes étaient aussi fréquentes.'],
    ],
    notMeans: [
      ['The success rate in production, where classes keep their real proportions.', 'Le taux de réussite en production, où les classes gardent leurs vraies proportions.'],
      ['That precision is good: with rare positives, alerts can be mostly false.', 'Que la précision est bonne : avec des positifs rares, les alertes peuvent être fausses en majorité.'],
    ],
    pitfalls: [
      ['A tiny class weighs as much as a huge one: with 5 examples, one error moves its recall by 0.20.', 'Une classe minuscule pèse autant qu’une énorme : avec 5 exemples, une erreur déplace son rappel de 0,20.'],
    ],
    tips: [
      ['Show the lowest per-class recall next to the average.', 'Affichez le rappel par classe le plus bas à côté de la moyenne.'],
      ['With two classes, $2\\,\\mathrm{BA}-1$ is Youden’s J: 0 for chance, 1 for perfect.', 'Pour deux classes, $2\\,\\mathrm{BA}-1$ est l’indice J de Youden : 0 au hasard, 1 si parfait.'],
    ],
  },
}
