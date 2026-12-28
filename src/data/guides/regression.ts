import type { MetricGuide } from '../../types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const N: Sym = ['n', 'number of observations', 'nombre d’observations']
const Y: Sym = ['y_i', 'true value', 'valeur réelle']
const YH: Sym = [r`\hat y_i`, 'predicted value', 'valeur prédite']
const YB: Sym = [r`\bar y`, 'mean of the true values', 'moyenne des valeurs réelles']

export const REGRESSION: Record<string, MetricGuide> = {
  MAE: {
    short: r`\dfrac1n\sum_i\abs{y_i-\hat y_i}`,
    formula: r`\mathrm{MAE}=\frac1n\sum_{i=1}^{n}\abs{y_i-\hat y_i}`,
    symbols: [N, Y, YH],
    reading: [
      ['It is read in the unit of the target: 5 means “off by 5 units on average”.', 'Elle se lit dans l’unité de la cible : 5 signifie « 5 unités d’écart en moyenne ».'],
      ['Good or bad depends on scale: compare it with a naive forecast such as the median.', 'Bonne ou mauvaise selon l’échelle : comparez-la à une prévision naïve, comme la médiane.'],
    ],
    worked: {
      steps: [r`\mathrm{MAE}=\frac{\abs{2}+\abs{3}+\abs{10}}{3}=\frac{15}{3}=5`],
      takeaway: ['The error of 10 counts twice as much as an error of 5, no more.', 'L’erreur de 10 compte deux fois plus qu’une erreur de 5, pas davantage.'],
    },
    means: [['The average distance between prediction and reality, whatever the direction.', 'L’écart moyen entre prédiction et réalité, quel que soit le sens.']],
    notMeans: [
      ['That most errors are close to 5: here none of the three is.', 'Que la plupart des erreurs valent environ 5 : ici, aucune des trois.'],
      ['That the model is unbiased: the sign of the errors is lost.', 'Que le modèle est sans biais : le signe des erreurs est perdu.'],
    ],
    pitfalls: [['On a target with many zeros, a model that always predicts 0 can have the best MAE.', 'Sur une cible qui compte beaucoup de zéros, un modèle qui prédit toujours 0 peut avoir la meilleure MAE.']],
    tips: [
      ['Also report the mean signed error $\\frac1n\\sum_i(\\hat y_i-y_i)$ to detect a bias.', 'Donnez aussi l’erreur moyenne signée $\\frac1n\\sum_i(\\hat y_i-y_i)$ pour repérer un biais.'],
      ['For time series, divide by the MAE of the naive forecast (MASE): below 1, you beat it.', 'Pour une série temporelle, divisez par la MAE de la prévision naïve (MASE) : sous 1, vous faites mieux.'],
    ],
  },
  MSE: {
    short: r`\dfrac1n\sum_i(y_i-\hat y_i)^2`,
    formula: r`\mathrm{MSE}=\frac1n\sum_{i=1}^{n}(y_i-\hat y_i)^2`,
    symbols: [N, Y, YH],
    reading: [
      ['0 is perfect; there is no upper bound and the unit is squared.', '0 est parfait ; il n’y a pas de borne supérieure et l’unité est au carré.'],
      ['Baseline: always predicting the mean gives an MSE equal to the variance of the target.', 'Référence : prédire toujours la moyenne donne une MSE égale à la variance de la cible.'],
    ],
    worked: {
      steps: [r`\mathrm{MSE}=\frac{2^2+3^2+10^2}{3}=\frac{4+9+100}{3}\approx37.7`],
      takeaway: ['The largest error accounts for 100/113, or 88%, of the total.', 'La plus grande erreur représente 100/113, soit 88 % du total.'],
    },
    means: [
      ['A lower MSE means fewer large errors above all.', 'Une MSE plus basse signifie surtout moins de grandes erreurs.'],
      ['In expectation it adds up squared bias, variance and irreducible noise.', 'En espérance, elle additionne biais au carré, variance et bruit irréductible.'],
    ],
    notMeans: [
      ['An average error of 37.7 units: it is in squared units.', 'Une erreur moyenne de 37,7 unités : elle est en unités au carré.'],
      ['That the typical prediction improved: correcting one extreme case can be enough.', 'Que la prédiction typique s’est améliorée : corriger un seul cas extrême peut suffire.'],
    ],
    pitfalls: [['A data-entry error in the target can dominate the whole score.', 'Une erreur de saisie dans la cible peut dominer tout le score.']],
    tips: [
      ['It is minimised by the conditional mean: choose it if you want to predict an average.', 'Elle est minimisée par la moyenne conditionnelle : choisissez-la pour prédire une moyenne.'],
      ['Recompute it without the 1% largest errors to see how much depends on them.', 'Recalculez-la sans le 1 % d’erreurs les plus fortes pour voir ce qui en dépend.'],
    ],
  },
  RMSE: {
    short: r`\sqrt{\dfrac1n\sum_i(y_i-\hat y_i)^2}`,
    formula: r`\mathrm{RMSE}=\sqrt{\mathrm{MSE}}=\sqrt{\frac1n\sum_{i=1}^{n}(y_i-\hat y_i)^2}`,
    symbols: [N, Y, YH],
    reading: [
      ['In the unit of the target. Compare it with the standard deviation of the target: at the same level, the model does no better than the mean.', 'Dans l’unité de la cible. Comparez-la à l’écart-type de la cible : à égalité, le modèle ne fait pas mieux que la moyenne.'],
      ['$\\mathrm{MAE}\\le\\mathrm{RMSE}\\le\\sqrt n\\,\\mathrm{MAE}$: equality on the left means all errors have the same size.', '$\\mathrm{MAE}\\le\\mathrm{RMSE}\\le\\sqrt n\\,\\mathrm{MAE}$ : l’égalité à gauche signifie que toutes les erreurs ont la même taille.'],
    ],
    worked: {
      steps: [r`\mathrm{RMSE}=\sqrt{\frac{4+9+100}{3}}=\sqrt{37.7}\approx6.1`],
      takeaway: ['The MAE on the same errors is 5. The gap reveals the presence of a large error.', 'La MAE sur les mêmes erreurs vaut 5. L’écart révèle la présence d’une grosse erreur.'],
    },
    means: [['A typical error size in which large errors weigh more.', 'Une taille d’erreur typique où les grandes erreurs pèsent plus lourd.']],
    notMeans: [
      ['The average error: that is the MAE.', 'L’erreur moyenne : ça, c’est la MAE.'],
      ['That 68% of errors lie within ±RMSE: this only holds for unbiased, normally distributed errors.', 'Que 68 % des erreurs sont dans ±RMSE : ce n’est vrai que pour des erreurs normales et sans biais.'],
    ],
    pitfalls: [['Averaging the RMSE of several folds or groups does not give the overall RMSE: average the MSE, then take the root.', 'Moyenner les RMSE de plusieurs plis ou groupes ne donne pas la RMSE globale : moyennez les MSE, puis prenez la racine.']],
    tips: [
      ['Report MAE and RMSE together: their ratio describes the spread of the errors.', 'Donnez MAE et RMSE ensemble : leur rapport décrit la dispersion des erreurs.'],
      ['Minimising RMSE or MSE leads to the same model.', 'Minimiser la RMSE ou la MSE conduit au même modèle.'],
    ],
  },
  RMSLE: {
    short: r`\sqrt{\dfrac1n\sum_i\ln^2\!\dfrac{\hat y_i+1}{y_i+1}}`,
    formula: r`\mathrm{RMSLE}=\sqrt{\frac1n\sum_{i=1}^{n}\Big(\ln(\hat y_i+1)-\ln(y_i+1)\Big)^2}`,
    symbols: [N, Y, YH, ['+1', 'offset that keeps the logarithm defined at 0', 'décalage qui garde le logarithme défini en 0']],
    reading: [
      ['For large values, $e^{\\mathrm{RMSLE}}$ reads as a typical ratio: 0.10 is about 10% off, 0.69 a factor of 2.', 'Pour de grandes valeurs, $e^{\\mathrm{RMSLE}}$ se lit comme un rapport typique : 0,10 correspond à environ 10 % d’écart, 0,69 à un facteur 2.'],
    ],
    worked: {
      setup: ['Take the two predictions above, 500 and 1500, for a true value of 1000.', 'Reprenons les deux prédictions ci-dessus, 500 et 1500, pour une vraie valeur de 1000.'],
      steps: [r`\ln\frac{501}{1001}\approx-0.692,\qquad \ln\frac{1501}{1001}\approx0.405`, r`\mathrm{RMSLE}=\sqrt{\frac{0.692^2+0.405^2}{2}}\approx0.57`],
      takeaway: ['The typical ratio is $e^{0.57}\\approx1.8$: predictions are off by a factor of about 1.8.', 'Le rapport typique vaut $e^{0.57}\\approx1.8$ : les prédictions se trompent d’un facteur 1,8 environ.'],
    },
    means: [['Being wrong by a factor of 2 costs about the same at 100 as at 100,000.', 'Se tromper d’un facteur 2 coûte à peu près autant à 100 qu’à 100 000.']],
    notMeans: [
      ['That under-prediction is always penalised more: predicting half or double costs about the same.', 'Que la sous-estimation est toujours plus pénalisée : prédire la moitié ou le double coûte à peu près autant.'],
      ['An error in the unit of the target.', 'Une erreur dans l’unité de la cible.'],
    ],
    pitfalls: [
      ['For values below 1, the +1 dominates and crushes relative differences.', 'Pour des valeurs inférieures à 1, le +1 domine et écrase les écarts relatifs.'],
      ['A very large absolute error on a big value can go almost unnoticed.', 'Une très grande erreur absolue sur une grosse valeur peut passer presque inaperçue.'],
    ],
    tips: [
      ['Train on $\\ln(y+1)$ with MSE, then apply $e^{z}-1$: you optimise RMSLE directly.', 'Entraînez sur $\\ln(y+1)$ avec la MSE, puis appliquez $e^{z}-1$ : vous optimisez directement la RMSLE.'],
      ['Check the total of the predictions: this approach tends to underestimate it.', 'Contrôlez le total des prédictions : cette approche tend à le sous-estimer.'],
    ],
  },
  MAPE: {
    short: r`\dfrac{100}{n}\sum_i\abs{\dfrac{y_i-\hat y_i}{y_i}}`,
    formula: r`\mathrm{MAPE}=\frac{100}{n}\sum_{i=1}^{n}\abs{\frac{y_i-\hat y_i}{y_i}},\qquad y_i\neq0`,
    symbols: [N, Y, YH],
    reading: [
      ['10 means 10% off on average, relative to the true value.', '10 signifie 10 % d’écart en moyenne, par rapport à la vraie valeur.'],
      ['It can exceed 100%: predicting 30 for 10 is a 200% error.', 'Elle peut dépasser 100 % : prédire 30 pour 10 est une erreur de 200 %.'],
    ],
    worked: {
      setup: ['Three points (truth → prediction): 100 → 90, 200 → 220, 50 → 40.', 'Trois points (réel → prédit) : 100 → 90, 200 → 220, 50 → 40.'],
      steps: [r`\mathrm{MAPE}=\frac{100}{3}\left(\frac{10}{100}+\frac{20}{200}+\frac{10}{50}\right)=\frac{10+10+20}{3}\approx13.3\,\%`],
      takeaway: ['The same 10-unit error counts double on the value 50.', 'La même erreur de 10 unités compte double sur la valeur 50.'],
    },
    means: [['The average relative error, each point having the same weight whatever its size.', 'L’erreur relative moyenne, chaque point ayant le même poids quelle que soit sa taille.']],
    notMeans: [
      ['That the total is wrong by 13%: here the totals are identical, 350 against 350.', 'Que le total est faux de 13 % : ici, les totaux sont identiques, 350 contre 350.'],
      ['That accuracy is $100-\\mathrm{MAPE}$: this can be negative.', 'Que la justesse vaut $100-\\mathrm{MAPE}$ : ce calcul peut être négatif.'],
    ],
    pitfalls: [
      ['Optimising MAPE pushes forecasts down, because an under-prediction of a positive quantity never costs more than 100%.', 'Optimiser la MAPE tire les prévisions vers le bas : sous-estimer une quantité positive ne coûte jamais plus de 100 %.'],
      ['It has no meaning on a scale whose zero is arbitrary, such as degrees Celsius.', 'Elle n’a pas de sens sur une échelle au zéro arbitraire, comme les degrés Celsius.'],
    ],
    tips: [
      ['With small volumes, prefer $\\mathrm{WAPE}=\\sum_i|y_i-\\hat y_i|\\,/\\sum_i|y_i|$.', 'Avec de petits volumes, préférez $\\mathrm{WAPE}=\\sum_i|y_i-\\hat y_i|\\,/\\sum_i|y_i|$.'],
      ['Show the median percentage error too: a few small denominators can inflate the mean.', 'Montrez aussi l’erreur médiane en % : quelques petits dénominateurs suffisent à gonfler la moyenne.'],
    ],
  },
  'R²': {
    short: r`1-\dfrac{SS_{\mathrm{res}}}{SS_{\mathrm{tot}}}`,
    formula: r`R^2=1-\frac{SS_{\mathrm{res}}}{SS_{\mathrm{tot}}}=1-\frac{\sum_i(y_i-\hat y_i)^2}{\sum_i(y_i-\bar y)^2}`,
    symbols: [
      [r`SS_{\mathrm{res}}`, 'sum of squared errors of the model', 'somme des carrés des erreurs du modèle'],
      [r`SS_{\mathrm{tot}}`, 'sum of squared deviations from the mean', 'somme des carrés des écarts à la moyenne'],
      Y, YH, YB,
    ],
    reading: [
      ['1: perfect. 0: same as predicting the mean. Negative: worse than the mean.', '1 : parfait. 0 : équivalent à prédire la moyenne. Négatif : pire que la moyenne.'],
      ['What counts as good depends on the field: 0.3 can be useful for human behaviour and alarming in physics.', 'Un bon niveau dépend du domaine : 0,3 peut être utile sur des comportements humains et inquiétant en physique.'],
    ],
    worked: {
      setup: ['Truth 2, 4, 6, 8 (mean 5); predictions 2.5, 3.5, 6.5, 7.5.', 'Valeurs réelles 2, 4, 6, 8 (moyenne 5) ; prédictions 2,5, 3,5, 6,5 et 7,5.'],
      steps: [r`SS_{\mathrm{res}}=4\times0.5^2=1,\qquad SS_{\mathrm{tot}}=9+1+1+9=20`, r`R^2=1-\frac{1}{20}=0.95`],
      takeaway: ['The model removes 95% of the squared error made by the mean.', 'Le modèle supprime 95 % de l’erreur quadratique commise par la moyenne.'],
    },
    means: [['The relative reduction in squared error compared with the simplest baseline.', 'La réduction relative de l’erreur quadratique par rapport à la référence la plus simple.']],
    notMeans: [
      ['That the variables cause the target.', 'Que les variables sont la cause de la cible.'],
      ['That predictions are precise: with a highly dispersed target, 0.95 can hide large errors in absolute terms.', 'Que les prédictions sont précises : sur une cible très dispersée, 0,95 peut cacher de grandes erreurs absolues.'],
      ['That 95% of predictions are right.', 'Que 95 % des prédictions sont justes.'],
    ],
    pitfalls: [
      ['It depends on the variance of the sample: the same model gets a lower R² on a narrower range.', 'Il dépend de la variance de l’échantillon : le même modèle obtient un R² plus faible sur une plage plus étroite.'],
      ['It equals the square of the correlation only for least squares with an intercept, on the training data.', 'Il n’égale le carré de la corrélation que pour des moindres carrés avec constante, sur les données d’entraînement.'],
    ],
    tips: [
      ['Give R² with an RMSE: one is relative, the other in real units.', 'Donnez le R² avec une RMSE : l’un est relatif, l’autre en unités réelles.'],
      ['Plot the residuals: a curve or a funnel shows what R² hides.', 'Tracez les résidus : une courbe ou un entonnoir montre ce que le R² cache.'],
    ],
  },
  'Adjusted R²': {
    short: r`1-(1-R^2)\dfrac{n-1}{n-p-1}`,
    formula: r`\bar R^2=1-(1-R^2)\,\frac{n-1}{n-p-1}`,
    symbols: [['R^2', 'coefficient of determination', 'coefficient de détermination'], N, ['p', 'number of predictors, excluding the intercept', 'nombre de prédicteurs, constante exclue']],
    reading: [
      ['Never above R². The gap widens when $p$ is large relative to $n$.', 'Jamais au-dessus du R². L’écart se creuse quand $p$ est grand par rapport à $n$.'],
      ['Compare models with it; do not read it as an explained percentage.', 'Servez-vous-en pour comparer des modèles, pas comme un pourcentage expliqué.'],
    ],
    worked: {
      setup: ['With $n=50$: a model with 5 variables has $R^2=0.80$. Adding 5 weak variables raises it to 0.81.', 'Avec $n=50$ : un modèle à 5 variables a $R^2=0.80$. Ajouter 5 variables faibles le porte à 0,81.'],
      steps: [r`\bar R^2_{5}=1-0.20\times\frac{49}{44}\approx0.777`, r`\bar R^2_{10}=1-0.19\times\frac{49}{39}\approx0.761`],
      takeaway: ['R² goes up but adjusted R² goes down: the 5 extra variables are not worth it.', 'Le R² monte mais le R² ajusté baisse : les 5 variables ajoutées ne valent pas leur coût.'],
    },
    means: [['R² corrected for the gain that variables bring mechanically.', 'Un R² corrigé du gain que les variables apportent mécaniquement.']],
    notMeans: [
      ['Performance on new data: it is still computed on the training data.', 'La performance sur de nouvelles données : il reste calculé sur les données d’entraînement.'],
      ['That a variable is significant: adding one raises adjusted R² as soon as $|t|>1$, a very low bar.', 'Qu’une variable est significative : en ajouter une augmente le R² ajusté dès que $|t|>1$, un critère très faible.'],
    ],
    pitfalls: [['After automatic selection among many variables, $p$ understates the real complexity and the correction is too weak.', 'Après une sélection automatique parmi de nombreuses variables, $p$ sous-estime la vraie complexité et la correction est trop faible.']],
    tips: [
      ['To predict, prefer cross-validation; to explain, compare with AIC or BIC as well.', 'Pour prédire, préférez la validation croisée ; pour expliquer, comparez aussi avec l’AIC ou le BIC.'],
      ['It is undefined if $n\\le p+1$: too many variables for the data.', 'Il n’est pas défini si $n\\le p+1$ : trop de variables pour les données.'],
    ],
  },
  'Huber Loss': {
    short: [r`\begin{cases}\frac12e^2&\text{if }|e|\le\delta\\\delta|e|-\frac12\delta^2&\text{otherwise}\end{cases}`, r`\begin{cases}\frac12e^2&\text{si }|e|\le\delta\\\delta|e|-\frac12\delta^2&\text{sinon}\end{cases}`],
    formula: [
      r`L_\delta(e)=\begin{cases}\tfrac12\,e^2&\text{if }|e|\le\delta\\[4pt]\delta\,|e|-\tfrac12\,\delta^2&\text{otherwise}\end{cases}\qquad e=y-\hat y`,
      r`L_\delta(e)=\begin{cases}\tfrac12\,e^2&\text{si }|e|\le\delta\\[4pt]\delta\,|e|-\tfrac12\,\delta^2&\text{sinon}\end{cases}\qquad e=y-\hat y`,
    ],
    symbols: [
      ['e', 'error: true value minus prediction', 'erreur : valeur réelle moins prédiction'],
      [r`\delta`, 'threshold between small and large errors, in the unit of the target', 'seuil entre petites et grandes erreurs, dans l’unité de la cible'],
    ],
    reading: [
      ['0 is perfect. The value has no natural unit: use it to compare models with the same $\\delta$.', '0 est parfait. La valeur n’a pas d’unité naturelle : comparez des modèles à $\\delta$ égal.'],
      ['Below $\\delta$ the penalty is quadratic; beyond it, each extra unit costs $\\delta$.', 'Sous $\\delta$, la pénalité est quadratique ; au-delà, chaque unité de plus coûte $\\delta$.'],
    ],
    worked: {
      setup: ['With $\\delta=1$, compare a small error and a large one.', 'Avec $\\delta=1$, comparons une petite erreur et une grande.'],
      steps: [r`L_1(0.5)=\tfrac12\times0.5^2=0.125`, r`L_1(10)=1\times10-\tfrac12\times1^2=9.5`],
      takeaway: ['The half squared error would give 50 for the second one: Huber divides its influence by about five.', 'La demi-erreur quadratique donnerait 50 pour la seconde : Huber divise son influence par cinq environ.'],
    },
    means: [['A compromise: precise on ordinary cases, moderate on extreme ones.', 'Un compromis : exigeante sur les cas ordinaires, modérée sur les cas extrêmes.']],
    notMeans: [
      ['That outliers are ignored: they still count, linearly.', 'Que les valeurs aberrantes sont ignorées : elles comptent encore, linéairement.'],
      ['An average error to communicate: report MAE or RMSE instead.', 'Une erreur moyenne à communiquer : donnez plutôt la MAE ou la RMSE.'],
    ],
    pitfalls: [
      ['Two losses computed with different $\\delta$ are not comparable.', 'Deux pertes calculées avec des $\\delta$ différents ne sont pas comparables.'],
      ['It protects against outliers in the target, not against extreme values in the inputs.', 'Elle protège des valeurs aberrantes de la cible, pas des valeurs extrêmes dans les variables d’entrée.'],
    ],
    tips: [
      ['Starting point: $\\delta\\approx1.35\\,\\hat\\sigma$, with $\\hat\\sigma$ a robust estimate of the spread of the residuals.', 'Point de départ : $\\delta\\approx1.35\\,\\hat\\sigma$, où $\\hat\\sigma$ est une estimation robuste de la dispersion des résidus.'],
      ['Check your library’s definition: smooth L1 is Huber divided by $\\delta$, identical only for $\\delta=1$.', 'Vérifiez la définition de votre bibliothèque : smooth L1 est Huber divisée par $\\delta$, identique seulement pour $\\delta=1$.'],
    ],
  },
}
