import type { MetricPractices, Source } from '../../types'

const gneiting2011: Source = {
  title: 'Gneiting, Making and Evaluating Point Forecasts (Journal of the American Statistical Association 2011)',
  url: 'https://arxiv.org/abs/0912.0902',
  checked: '2026-12',
}
const fppTransformations: Source = {
  title: 'Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed., chapter 5, The forecaster’s toolbox (OTexts)',
  url: 'https://otexts.com/fpp3/ftransformations.html',
  checked: '2026-12',
}
const fppCombinations: Source = {
  title: 'Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed., 13.4 Forecast combinations (OTexts)',
  url: 'https://otexts.com/fpp3/combinations.html',
  checked: '2026-12',
}
const fppSelection: Source = {
  title: 'Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3rd ed., 7.5 Selecting predictors (OTexts)',
  url: 'https://otexts.com/fpp3/selecting-predictors.html',
  checked: '2026-12',
}
const breiman1994: Source = {
  title: 'Breiman, Bagging Predictors (Technical Report 421, UC Berkeley 1994)',
  url: 'https://www.stat.berkeley.edu/~breiman/bagging.pdf',
  checked: '2026-12',
}
const hastie2022: Source = {
  title: 'Hastie et al., Surprises in High-Dimensional Ridgeless Least Squares Interpolation (Annals of Statistics 2022)',
  url: 'https://arxiv.org/abs/1903.08560',
  checked: '2026-12',
}
const breimanFreedman1983: Source = {
  title: 'Breiman & Freedman, How Many Variables Should Be Entered in a Regression Equation? (Journal of the American Statistical Association 1983)',
  url: 'https://digitalassets.lib.berkeley.edu/sdtr/proof/pdfs/001.pdf',
  checked: '2026-12',
}
const wang2023: Source = {
  title: 'Wang et al., Forecast combinations: an over 50-year review (International Journal of Forecasting 2023)',
  url: 'https://arxiv.org/abs/2205.04216',
  checked: '2026-12',
}
const shwartz2022: Source = {
  title: 'Shwartz-Ziv & Armon, Tabular Data: Deep Learning Is Not All You Need (Information Fusion 2022)',
  url: 'https://arxiv.org/abs/2106.03253',
  checked: '2026-12',
}
const tofallis2015: Source = {
  title: 'Tofallis, A better measure of relative prediction accuracy for model selection and model estimation (Journal of the Operational Research Society 2015)',
  url: 'https://arxiv.org/abs/2105.05249',
  checked: '2026-12',
}
const demyttenaere2016: Source = {
  title: 'de Myttenaere et al., Mean Absolute Percentage Error for Regression Models (Neurocomputing 2016)',
  url: 'https://arxiv.org/abs/1605.02541',
  checked: '2026-12',
}
const hyndman2006: Source = {
  title: 'Hyndman & Koehler, Another look at measures of forecast accuracy (International Journal of Forecasting 2006)',
  url: 'https://robjhyndman.com/papers/mase.pdf',
  checked: '2026-12',
}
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
const erickson2025: Source = {
  title: 'Erickson et al., TabArena: A Living Benchmark for Machine Learning on Tabular Data (NeurIPS 2025)',
  url: 'https://arxiv.org/abs/2506.16791',
  checked: '2026-12',
}
const hawinkel2024: Source = {
  title: 'Hawinkel et al., The out-of-sample R2: estimation and inference (The American Statistician 2024)',
  url: 'https://arxiv.org/abs/2302.05131',
  checked: '2026-12',
}
const freedman1987: Source = {
  title: 'Freedman et al., On the Impact of Variable Selection in Fitting Regression Equations (Technical Report 87, UC Berkeley 1987)',
  url: 'https://digicoll.lib.berkeley.edu/record/85934/files/87.pdf',
  checked: '2026-12',
}
const karch2020: Source = {
  title: 'Karch, Improving on Adjusted R-Squared (Collabra: Psychology 2020)',
  url: 'https://osf.io/preprints/psyarxiv/v8dz5/download',
  checked: '2026-12',
}
const sun2020: Source = {
  title: 'Sun et al., Adaptive Huber Regression (Journal of the American Statistical Association 2020)',
  url: 'https://arxiv.org/abs/1706.06991',
  checked: '2026-12',
}
const sklearnHuber: Source = {
  title: 'scikit-learn, HuberRegressor (official documentation)',
  url: 'https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.HuberRegressor.html',
  checked: '2026-12',
}
const sklearnLinear: Source = {
  title: 'scikit-learn, Linear Models, Huber Regression (official user guide)',
  url: 'https://scikit-learn.org/stable/modules/linear_model.html',
  checked: '2026-12',
}

export const REGRESSION: Record<string, MetricPractices> = {
  mae: {
    kind: 'improve',
    items: [
      {
        action: [
          'Train with the absolute error (or the 0.5 quantile loss), so that the model predicts the conditional median.',
          'Entraînez avec l’erreur absolue (ou la perte quantile à 0,5), pour que le modèle prédise la médiane conditionnelle.',
        ],
        finding: [
          'It is proved that the best point forecast under absolute error is a median of the predictive distribution, whereas under squared error it is the mean. On a skewed target the two differ.',
          'Il est démontré que la meilleure prévision ponctuelle pour l’erreur absolue est une médiane de la loi prédictive, alors que pour l’erreur quadratique c’est la moyenne. Sur une cible asymétrique, les deux diffèrent.',
        ],
        limit: [
          'Medians do not add up: do not sum these predictions to obtain a total, such as national sales from regional ones.',
          'Les médianes ne s’additionnent pas : ne sommez pas ces prédictions pour obtenir un total, par exemple des ventes nationales à partir des régions.',
        ],
        evidence: 'theory',
        sources: [gneiting2011, fppTransformations],
      },
      {
        action: [
          'If you model the logarithm of the target, go back with a plain exponential, without the correction that restores the mean.',
          'Si vous modélisez le logarithme de la cible, revenez à l’échelle d’origine par une simple exponentielle, sans la correction qui rétablit la moyenne.',
        ],
        finding: [
          'The back-transformed forecast is usually the median on the original scale, and the median is what minimises MAE. The bias correction would move it towards the mean.',
          'La prévision ramenée à l’échelle d’origine est en général la médiane, et c’est la médiane qui minimise la MAE. La correction du biais la déplacerait vers la moyenne.',
        ],
        limit: [
          'This assumes a symmetric distribution on the log scale. If you also need means or totals, compute them separately with the correction.',
          'Cela suppose une distribution symétrique à l’échelle logarithmique. S’il vous faut aussi des moyennes ou des totaux, calculez-les à part avec la correction.',
        ],
        evidence: 'theory',
        sources: [fppTransformations],
      },
    ],
  },
  mse: {
    kind: 'improve',
    items: [
      {
        action: [
          'If your model is unstable, such as a deep decision tree, average many copies trained on bootstrap samples (bagging).',
          'Si votre modèle est instable, comme un arbre de décision profond, moyennez de nombreuses copies entraînées sur des échantillons bootstrap (bagging).',
        ],
        finding: [
          'With regression trees and 25 bootstrap samples, test MSE fell by 22% to 46% on five data sets, two real and three simulated.',
          'Avec des arbres de régression et 25 échantillons bootstrap, la MSE de test a baissé de 22 % à 46 % sur cinq jeux de données, deux réels et trois simulés.',
        ],
        limit: [
          'Bagging can slightly degrade procedures that are already stable, and the simple structure of a single tree is lost.',
          'Le bagging peut dégrader légèrement une méthode déjà stable, et l’on perd la structure simple d’un arbre unique.',
        ],
        evidence: 'study',
        sources: [breiman1994],
      },
      {
        action: [
          'In linear regression with many variables, add a ridge penalty (it shrinks the coefficients) and tune its strength by cross-validation.',
          'En régression linéaire avec beaucoup de variables, ajoutez une pénalité ridge (elle réduit les coefficients) et réglez sa force par validation croisée.',
        ],
        finding: [
          'In a theoretical analysis where the numbers of variables and rows grow in proportion, optimally tuned ridge always has a lower prediction risk than unpenalised least squares. Leave-one-out tuning does as well in the limit.',
          'Dans une analyse théorique où les nombres de variables et de lignes croissent en proportion, la ridge réglée au mieux a toujours un risque de prédiction plus faible que les moindres carrés sans pénalité. Le réglage par validation croisée « leave-one-out » fait aussi bien à la limite.',
        ],
        limit: [
          'The result is asymptotic and rests on assumptions about the data. In another setting of the same paper, with a few hidden factors and far more variables than rows, the best penalty tends to zero.',
          'Le résultat est asymptotique et repose sur des hypothèses sur les données. Dans un autre cadre du même article, avec quelques facteurs cachés et bien plus de variables que de lignes, la meilleure pénalité tend vers zéro.',
        ],
        evidence: 'theory',
        sources: [hastie2022],
      },
      {
        action: [
          'With ordinary least squares, keep the number of variables small compared with the number of observations.',
          'Avec les moindres carrés ordinaires, gardez un nombre de variables petit par rapport au nombre d’observations.',
        ],
        finding: [
          'For Gaussian data, it is proved that the number of variables minimising the mean squared prediction error becomes a vanishing share of the sample size. Each extra variable adds error to the estimated coefficients.',
          'Pour des données gaussiennes, il est démontré que le nombre de variables qui minimise l’erreur quadratique de prédiction devient une part négligeable de la taille de l’échantillon. Chaque variable de plus ajoute de l’erreur aux coefficients estimés.',
        ],
        limit: [
          'The proof covers unpenalised least squares with variables entered in a preset order. Dropping a useful variable also raises the error.',
          'La preuve porte sur des moindres carrés sans pénalité, avec des variables ajoutées dans un ordre fixé d’avance. Retirer une variable utile augmente aussi l’erreur.',
        ],
        evidence: 'theory',
        sources: [breimanFreedman1983],
      },
    ],
  },
  rmse: {
    kind: 'improve',
    items: [
      {
        action: [
          'Average the predictions of several different models, starting with equal weights.',
          'Moyennez les prédictions de plusieurs modèles différents, en commençant par des poids égaux.',
        ],
        finding: [
          'On one Australian sales series, averaging three models gave an RMSE of 41.0, against 46.2 for the best one. On 11 tabular data sets, only two of them regression, XGBoost combined with deep networks beat the other models in most cases.',
          'Sur une série de ventes australienne, la moyenne de trois modèles a donné une RMSE de 41,0, contre 46,2 pour le meilleur. Sur 11 jeux tabulaires, dont deux seulement en régression, XGBoost combiné à des réseaux profonds a battu les autres modèles dans la plupart des cas.',
        ],
        limit: [
          'The gain is not guaranteed on every data set, and each added model costs computation. Learned weights often do worse than equal ones, because they must be estimated.',
          'Le gain n’est pas garanti sur chaque jeu de données, et chaque modèle ajouté coûte du calcul. Des poids appris font souvent moins bien que des poids égaux, car il faut les estimer.',
        ],
        evidence: 'study',
        sources: [fppCombinations, shwartz2022, wang2023],
      },
      {
        action: [
          'If you model the logarithm of the target, correct the prediction when you go back to the original scale, so that it estimates the mean.',
          'Si vous modélisez le logarithme de la cible, corrigez la prédiction au retour à l’échelle d’origine, pour qu’elle estime la moyenne.',
        ],
        finding: [
          'RMSE is minimised by the mean, but a plain exponential usually returns the median. For a log model, the textbook multiplies it by about $1+\\sigma^2/2$, where $\\sigma^2$ is the forecast variance on the log scale.',
          'La RMSE est minimisée par la moyenne, mais une simple exponentielle rend en général la médiane. Pour un modèle en log, le manuel la multiplie par environ $1+\\sigma^2/2$, où $\\sigma^2$ est la variance de prévision à l’échelle logarithmique.',
        ],
        limit: [
          'The formula is approximate and depends on a good estimate of the variance. The corrected prediction no longer targets the median, so MAE can get worse.',
          'La formule est approchée et dépend d’une bonne estimation de la variance. La prédiction corrigée ne vise plus la médiane : la MAE peut donc se dégrader.',
        ],
        evidence: 'theory',
        sources: [fppTransformations],
      },
    ],
  },
  rmsle: {
    kind: 'improve',
    items: [
      {
        action: [
          'After least-squares training on $\\ln(y+1)$, return to the original scale without any bias correction towards the mean.',
          'Après un entraînement aux moindres carrés sur $\\ln(y+1)$, revenez à l’échelle d’origine sans corriger le biais vers la moyenne.',
        ],
        finding: [
          'It is proved that least squares on the log ratio, for a positive target, predicts the geometric mean, which is below the arithmetic mean. The proof carries over to RMSLE by replacing $y$ with $y+1$.',
          'Il est démontré que les moindres carrés sur le logarithme du rapport, pour une cible positive, prédisent la moyenne géométrique, inférieure à la moyenne arithmétique. La preuve s’étend à la RMSLE en remplaçant $y$ par $y+1$.',
        ],
        limit: [
          'These predictions are too low as averages: if totals or budgets matter, RMSLE is not the right target.',
          'Ces prédictions sont trop basses en tant que moyennes : si les totaux ou les budgets comptent, la RMSLE n’est pas la bonne cible.',
        ],
        evidence: 'theory',
        sources: [tofallis2015],
      },
      {
        action: [
          'Use a log error such as RMSLE to choose between models when the scatter grows in proportion to the target; check this on a residual plot.',
          'Choisissez entre modèles avec une erreur en log comme la RMSLE quand la dispersion croît en proportion de la cible ; vérifiez-le sur un graphique des résidus.',
        ],
        finding: [
          'In simulations with multiplicative noise, the squared log ratio picked the true model in 52% of cases at the highest noise level, against 11% for MAPE. It leaned neither high nor low.',
          'Dans des simulations à bruit multiplicatif, le carré du log du rapport a retenu le vrai modèle dans 52 % des cas au bruit le plus fort, contre 11 % pour la MAPE. Il ne penchait ni vers le haut ni vers le bas.',
        ],
        limit: [
          'With additive noise, of constant size, the same measure leaned towards models that predict too low. The study uses the ratio without the +1 of RMSLE, which matters for small values.',
          'Avec un bruit additif, de taille constante, la même mesure penchait vers des modèles qui prédisent trop bas. L’étude utilise le rapport sans le +1 de la RMSLE, qui compte pour les petites valeurs.',
        ],
        evidence: 'study',
        sources: [tofallis2015],
      },
    ],
  },
  mape: {
    kind: 'improve',
    items: [
      {
        action: [
          'To optimise MAPE directly, train with the absolute error and give each example the weight $1/|y|$.',
          'Pour optimiser directement la MAPE, entraînez avec l’erreur absolue et donnez à chaque exemple le poids $1/|y|$.',
        ],
        finding: [
          'It is proved that minimising MAPE is the same as this weighted regression. In a kernel regression simulation with targets near zero, test MAPE was 39.5% instead of 51.4% with unweighted absolute error.',
          'Il est démontré que minimiser la MAPE équivaut à cette régression pondérée. Dans une simulation de régression à noyau avec des cibles proches de zéro, la MAPE de test était de 39,5 % au lieu de 51,4 % avec l’erreur absolue non pondérée.',
        ],
        limit: [
          'The optimal forecast lies below the median, so you accept under-prediction. Far from zero, the gain vanished in the same simulation.',
          'La prévision optimale est sous la médiane : vous acceptez donc de sous-estimer. Loin de zéro, le gain disparaissait dans la même simulation.',
        ],
        evidence: 'theory',
        sources: [demyttenaere2016],
      },
      {
        action: [
          'Do not choose between models on MAPE alone: check the ranking with the squared log ratio, $\\ln(\\hat y/y)^2$.',
          'Ne choisissez pas entre des modèles sur la seule MAPE : vérifiez le classement avec le carré du log du rapport, $\\ln(\\hat y/y)^2$.',
        ],
        finding: [
          'In simulations where the true model was known and the noise multiplicative, MAPE chose a model that predicts too low in 88% of cases at the highest noise level, against 23% for the log ratio.',
          'Dans des simulations où le vrai modèle était connu et le bruit multiplicatif, la MAPE a choisi un modèle qui prédit trop bas dans 88 % des cas au bruit le plus fort, contre 23 % pour le log du rapport.',
        ],
        limit: [
          'The log ratio requires strictly positive targets and predictions. With additive noise it also leaned towards low predictions, though less than MAPE.',
          'Le log du rapport exige des cibles et des prédictions strictement positives. Avec un bruit additif, il penchait aussi vers des prédictions basses, mais moins que la MAPE.',
        ],
        evidence: 'study',
        sources: [tofallis2015],
      },
      {
        action: [
          'For time series with zeros or very small values, replace MAPE with MASE: the error divided by that of a naive forecast on the training data.',
          'Pour des séries temporelles avec des zéros ou de très petites valeurs, remplacez la MAPE par la MASE : l’erreur divisée par celle d’une prévision naïve sur les données d’entraînement.',
        ],
        finding: [
          'By definition, MAPE is infinite or undefined as soon as one true value is zero, and very skewed when one is close to zero. MASE is undefined only if all past values are equal.',
          'Par définition, la MAPE est infinie ou non définie dès qu’une vraie valeur est nulle, et très asymétrique si l’une est proche de zéro. La MASE n’est non définie que si toutes les valeurs passées sont égales.',
        ],
        limit: [
          'MASE is no longer a percentage. When scaled by one-step errors, it is typically above 1 for longer horizons, without meaning that the model is bad.',
          'La MASE n’est plus un pourcentage. Rapportée aux erreurs à un pas, elle dépasse en général 1 aux horizons plus longs, sans que le modèle soit mauvais.',
        ],
        evidence: 'theory',
        sources: [hyndman2006],
      },
    ],
  },
  r2: {
    kind: 'improve',
    items: [
      {
        action: [
          'On medium-sized tabular data, try tuned tree ensembles (gradient boosting, random forest) before a neural network.',
          'Sur des données tabulaires de taille moyenne, essayez des ensembles d’arbres bien réglés (gradient boosting, forêt aléatoire) avant un réseau de neurones.',
        ],
        finding: [
          'On regression data sets of about 10,000 rows, scored with test R², tree models beat the deep networks tried at every tuning budget. Another team found CatBoost and LightGBM best ranked on R² over 17 regression data sets.',
          'Sur des jeux de régression d’environ 10 000 lignes, notés par le R² de test, les arbres ont battu les réseaux profonds essayés à tous les budgets de réglage. Une autre équipe a classé CatBoost et LightGBM en tête du R² sur 17 jeux de régression.',
        ],
        limit: [
          'The gap is closing: in a 2025 benchmark, deep networks caught up when given more time and ensembling, and pretrained tabular models did best on small data sets.',
          'L’écart se réduit : dans un banc d’essai de 2025, les réseaux profonds ont rattrapé les arbres avec plus de temps et des ensembles, et les modèles tabulaires préentraînés dominaient sur les petits jeux.',
        ],
        evidence: 'replicated',
        sources: [grinsztajn2022, mcelfresh2023, erickson2025],
      },
      {
        action: [
          'Estimate out-of-sample R² by cross-validation: add up the squared errors of all folds before computing a single R², and give its standard error.',
          'Estimez le R² hors échantillon par validation croisée : additionnez les erreurs au carré de tous les plis avant de calculer un seul R², et donnez son erreur-type.',
        ],
        finding: [
          'In simulations, this pooled estimate was unbiased with low variance. Averaging one R² per fold, each computed with that fold’s own mean, was very variable and far too low on small samples.',
          'Dans des simulations, cette estimation groupée était sans biais et peu variable. Moyenner un R² par pli, calculé avec la moyenne propre au pli, était très variable et bien trop bas sur de petits échantillons.',
        ],
        limit: [
          'This makes the figure reliable, not the model better. The standard error requires repeated, nested cross-validation, which is costly.',
          'Cela rend le chiffre fiable, sans améliorer le modèle. L’erreur-type demande une validation croisée imbriquée et répétée, qui est coûteuse.',
        ],
        evidence: 'study',
        sources: [hawinkel2024],
      },
    ],
  },
  'adjusted-r2': {
    kind: 'measure',
    items: [
      {
        action: [
          'If the data chose your variables, do not trust the adjusted R² of the final model: rerun the whole selection inside each cross-validation fold.',
          'Si les données ont servi à choisir vos variables, ne vous fiez pas au R² ajusté du modèle final : refaites toute la sélection dans chaque pli de la validation croisée.',
        ],
        finding: [
          'In a simulation with 100 rows and 75 candidate variables, 50 of them useless, screening then refitting gave an R² of 0.56 on average, even after correction for the number of variables kept. The true value was 0.24.',
          'Dans une simulation à 100 lignes et 75 variables candidates, dont 50 inutiles, trier puis réajuster a donné un R² de 0,56 en moyenne, même corrigé du nombre de variables gardées. La vraie valeur était de 0,24.',
        ],
        limit: [
          'Cross-validation was not exact either: in the same simulation it gave 0.15, which is too low, with large variation between data sets.',
          'La validation croisée n’était pas exacte non plus : dans la même simulation, elle donnait 0,15, donc trop bas, avec de fortes variations d’un jeu à l’autre.',
        ],
        evidence: 'study',
        sources: [freedman1987],
      },
      {
        action: [
          'With few observations, report the exact Olkin-Pratt estimator (R package altR2) if you need an unbiased estimate of the explained variance.',
          'Avec peu d’observations, donnez l’estimateur exact d’Olkin-Pratt (paquet R altR2) s’il vous faut une estimation sans biais de la variance expliquée.',
        ],
        finding: [
          'In simulations with normally distributed data, it was the only estimator without bias in every condition. The usual adjusted R² was up to 0.05 too low with 10 observations and 5 variables.',
          'Dans des simulations avec des données de loi normale, c’était le seul estimateur sans biais dans toutes les conditions. Le R² ajusté usuel était trop bas, jusqu’à 0,05, avec 10 observations et 5 variables.',
        ],
        limit: [
          'Unbiased does not mean closest: for mean squared error, adjusted R² with negative values set to 0 did best overall. With 150 observations, the bias was negligible.',
          'Sans biais ne veut pas dire plus proche : pour l’erreur quadratique moyenne, le R² ajusté dont les valeurs négatives sont mises à 0 était le meilleur globalement. Avec 150 observations, le biais était négligeable.',
        ],
        evidence: 'study',
        sources: [karch2020],
      },
      {
        action: [
          'To choose the variables of a forecasting model, compare AICc or the cross-validation error rather than adjusted R².',
          'Pour choisir les variables d’un modèle de prévision, comparez l’AICc ou l’erreur de validation croisée plutôt que le R² ajusté.',
        ],
        finding: [
          'A reference forecasting textbook notes that adjusted R² tends to keep too many variables, and recommends AICc, AIC or cross-validation, which aim at forecasting. AICc is the AIC corrected for small samples.',
          'Un manuel de référence en prévision note que le R² ajusté tend à garder trop de variables, et recommande l’AICc, l’AIC ou la validation croisée, qui visent la prévision. L’AICc est l’AIC corrigé pour les petits échantillons.',
        ],
        limit: [
          'This is expert advice, not a measured effect. These criteria aim at prediction: they do not say which variables are causes.',
          'C’est un conseil d’experts, pas un effet mesuré. Ces critères visent la prédiction : ils ne disent pas quelles variables sont des causes.',
        ],
        evidence: 'guidance',
        sources: [fppSelection],
      },
    ],
  },
  'huber-loss': {
    kind: 'improve',
    items: [
      {
        action: [
          'Tune $\\delta$ by cross-validation instead of fixing it, and allow larger values as the sample grows, especially if errors are skewed.',
          'Réglez $\\delta$ par validation croisée au lieu de le fixer, et autorisez des valeurs plus grandes quand l’échantillon grandit, surtout si les erreurs sont asymétriques.',
        ],
        finding: [
          'It is proved that a threshold adapted to sample size, dimension and noise balances bias and robustness. In simulations with 100 rows, coefficient error was 0.81 against 1.36 for least squares under heavy-tailed noise, and equal under normal noise.',
          'Il est démontré qu’un seuil adapté à la taille de l’échantillon, à la dimension et au bruit équilibre biais et robustesse. En simulation (100 lignes), l’erreur sur les coefficients était de 0,81 contre 1,36 aux moindres carrés avec un bruit à queue lourde, et égale avec un bruit normal.',
        ],
        limit: [
          'The guarantees concern the coefficients of linear models. Compare candidates on one common metric, such as MAE, since losses with different $\\delta$ are not comparable.',
          'Les garanties portent sur les coefficients de modèles linéaires. Comparez les candidats sur une même métrique, comme la MAE, car des pertes à $\\delta$ différents ne sont pas comparables.',
        ],
        evidence: 'theory',
        sources: [sun2020],
      },
      {
        action: [
          'Express the threshold in units of the residual spread, and estimate that spread together with the model, as HuberRegressor does.',
          'Exprimez le seuil en unités de dispersion des résidus, et estimez cette dispersion en même temps que le modèle, comme le fait HuberRegressor.',
        ],
        finding: [
          'The scikit-learn documentation explains that robustness then stays the same if the target is rescaled. It advises 1.35 for 95% statistical efficiency, that is, little precision lost compared with least squares.',
          'La documentation de scikit-learn explique que la robustesse reste alors la même si la cible change d’échelle. Elle conseille 1,35 pour une efficacité statistique de 95 %, c’est-à-dire peu de précision perdue par rapport aux moindres carrés.',
        ],
        limit: [
          'Differences in scale between input variables are not handled. A fixed constant can also leave a bias when the errors are skewed.',
          'Les différences d’échelle entre variables d’entrée ne sont pas prises en compte. Une constante fixe peut aussi laisser un biais quand les erreurs sont asymétriques.',
        ],
        evidence: 'guidance',
        sources: [sklearnHuber, sklearnLinear, sun2020],
      },
    ],
  },
}
