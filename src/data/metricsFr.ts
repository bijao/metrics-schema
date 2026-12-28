import type { MetricFr } from '../types'

/** French names + tags for the six families, keyed by their English name.
 *  Technical jargon keeps its English form in parentheses. */
export const FAMILY_FR: Record<string, { name: string; tag: string }> = {
  Classification: { name: 'Classification', tag: 'Étiquettes discrètes' },
  Regression: { name: 'Régression', tag: 'Cibles continues' },
  'Clustering & Unsupervised': {
    name: 'Partitionnement (Clustering) & non supervisé',
    tag: 'Sans étiquettes',
  },
  'Ranking & Recommendation': {
    name: 'Classement (Ranking) & recommandation',
    tag: 'Résultats ordonnés',
  },
  'Probabilistic & Calibration': {
    name: 'Probabiliste & calibration',
    tag: 'Distributions prédites',
  },
  'Statistical & Drift': {
    name: 'Statistiques & dérive (Drift)',
    tag: 'Inférence & surveillance',
  },
}

/** French translation of every metric's prose, keyed by canonical English name.
 *  `name` (when present) is the French term shown next to the English title. */
export const METRIC_FR: Record<string, MetricFr> = {
  Accuracy: {
    name: 'Exactitude',
    measures: 'Part de toutes les prédictions qui sont correctes.',
    detail:
      'La métrique la plus intuitive : sur l’ensemble des prédictions faites, combien correspondent à la vérité. Elle donne le même poids à chaque prédiction et à chaque type d’erreur : les classes fréquentes dominent donc le score.',
    example:
      'Un modèle fait 100 prédictions et en réussit 92 → exactitude = 92/100 = 0,92.',
    useCases: [
      'Jeux de données équilibrés où chaque classe est à peu près aussi probable et aussi importante.',
      'Une première vérification rapide (sanity check) avant d’examiner le comportement par classe.',
      'Problèmes multi-classes comme la reconnaissance de chiffres manuscrits ou d’images.',
    ],
    watchOut:
      'Sur des données déséquilibrées, elle ment. Si 99 % des transactions sont légitimes, un modèle qui répond toujours « légitime » atteint 99 % d’exactitude tout en ne détectant aucune fraude.',
  },
  Precision: {
    name: 'Précision',
    measures: 'Parmi tout ce qui est signalé comme positif, la fraction qui l’est réellement.',
    detail:
      'La précision répond à : « quand le modèle lève la main, à quelle fréquence a-t-il raison ? » C’est la métrique à optimiser lorsque les faux positifs (false positives) coûtent cher.',
    example:
      'Un filtre anti-spam signale 40 e-mails ; 36 sont réellement du spam → précision = 36/40 = 0,90. Les 4 autres étaient de bons e-mails classés en indésirables.',
    useCases: [
      'Filtres anti-spam et de modération, où bloquer à tort de bons éléments agace les utilisateurs.',
      'Dépistage médical de suivi, où chaque positif déclenche un test coûteux.',
      'Recommandation de produits ou de publicités, où l’on ne montre que quelques suggestions à forte confiance.',
    ],
    watchOut:
      'La précision ignore les positifs manqués. Un modèle qui ne signale qu’un cas évident peut atteindre 100 % de précision pendant que le rappel s’effondre — toujours l’associer au rappel (recall).',
  },
  Recall: {
    name: 'Rappel',
    measures: 'Parmi tous les vrais positifs, la fraction que le modèle détecte.',
    detail:
      'Le rappel répond à : « parmi tout ce qui était réellement positif, quelle part a-t-on trouvée ? » À optimiser lorsqu’un positif manqué est dangereux.',
    example:
      'Dans un lot, il y a 50 cas de fraude ; le modèle en détecte 45 → rappel = 45/50 = 0,90. Cinq fraudes sont passées entre les mailles.',
    useCases: [
      'Dépistage de maladies, où un diagnostic manqué (faux négatif) met la vie en danger.',
      'Détection de fraude et de sécurité, où laisser passer un acteur malveillant coûte cher.',
      'Recherche et récupération d’information où il ne faut manquer aucun document pertinent.',
    ],
    watchOut:
      'On obtient trivialement 100 % de rappel en signalant tout comme positif — mais la précision s’effondre alors. Le rappel seul n’a de sens qu’à côté de la précision.',
  },
  Specificity: {
    name: 'Spécificité',
    measures: 'Parmi tous les vrais négatifs, la fraction correctement rejetée.',
    detail:
      'L’image miroir du rappel, mesurée sur la classe négative : parmi tout ce qui était réellement négatif, quelle part le modèle a-t-il correctement écartée ?',
    example:
      'Sur 200 patients sains, un test en écarte correctement 190 → spécificité = 190/200 = 0,95. Dix ont eu une fausse alerte.',
    useCases: [
      'Tests médicaux, rapportée avec la sensibilité pour décrire les deux types d’erreur.',
      'Tout dépistage où les fausses alertes ont un coût réel (stress, tests supplémentaires).',
      'Construction des courbes ROC, dont l’axe des x est 1 − spécificité.',
    ],
    watchOut:
      'Une spécificité élevée avec une sensibilité faible signifie que le test alerte rarement à tort, mais manque aussi de vrais cas. Ne jamais la lire isolément.',
  },
  'F1 Score': {
    name: 'Score F1',
    measures: 'Moyenne harmonique de la précision et du rappel — un seul nombre équilibré.',
    detail:
      'La moyenne harmonique pénalise le déséquilibre : F1 n’est élevé que si la précision ET le rappel sont élevés. C’est le nombre unique de référence pour la classification déséquilibrée.',
    example:
      'Précision 0,90, rappel 0,60 → F1 = 2(0,9)(0,6)/(0,9+0,6) = 0,72, bien en dessous de la moyenne simple de 0,75.',
    useCases: [
      'Classification déséquilibrée où l’exactitude est trompeuse (fraude, attrition/churn, maladie rare).',
      'Classements et comparaison de modèles nécessitant un seul chiffre phare.',
      'Tâches de TAL (NLP) comme la reconnaissance d’entités nommées et l’extraction d’information.',
    ],
    watchOut:
      'F1 pèse précision et rappel de façon égale, ce qui peut ne pas correspondre à vos coûts. Si les oublis coûtent plus que les fausses alertes, utilisez F2 (β=2).',
  },
  'Fβ Score': {
    name: 'Score Fβ',
    measures: 'Compromis précision/rappel réglé par β.',
    detail:
      'Un score F généralisé. β>1 accorde plus de poids au rappel ; β<1 favorise la précision. F1 n’est que le cas particulier β=1.',
    example:
      'Avec β=2 (le rappel compte 2× plus), précision 0,90 et rappel 0,60 donnent F2 ≈ 0,64 — plus proche du rappel que le 0,72 de F1.',
    useCases: [
      'Contextes de fraude/médicaux qui valorisent explicitement la détection des positifs (β=2) plutôt que d’éviter les fausses alertes.',
      'Filtres critiques en précision où β=0,5 durcit le seuil d’un positif.',
      'Tout projet où les parties prenantes peuvent chiffrer le coût relatif des deux types d’erreur.',
    ],
    watchOut:
      'Choisir β est une décision métier, pas technique — déduisez-le des coûts d’erreur réels, et indiquez quel β vous avez utilisé.',
  },
  'ROC–AUC': {
    measures: 'Capacité de classement (ranking) à travers tous les seuils.',
    detail:
      'L’aire sous la courbe ROC égale la probabilité que le modèle attribue à un positif tiré au hasard un score supérieur à celui d’un négatif tiré au hasard. Elle juge le classement, indépendamment de tout seuil.',
    example:
      'AUC = 0,5 correspond au hasard ; 0,85 signifie que 85 % des paires positif/négatif sont correctement ordonnées ; 1,0 est une séparation parfaite ; sous 0,5, le classement est inversé.',
    useCases: [
      'Comparer des classifieurs avant de choisir un seuil de décision.',
      'Scoring de crédit et modèles de risque qui classent les cas plutôt que de les trancher.',
      'Tout contexte où l’on veut un score de qualité indépendant du seuil.',
    ],
    watchOut:
      'Sur des données très déséquilibrées, une ROC-AUC élevée peut cacher une mauvaise précision : un taux de faux positifs minuscule, appliqué à un très grand nombre de négatifs, donne quand même beaucoup de fausses alertes. Regardez aussi la PR-AUC quand la classe positive est rare.',
  },
  'PR–AUC': {
    measures: 'Qualité du classement centrée sur la classe positive.',
    detail:
      'L’aire sous la courbe précision–rappel résume la performance sur la seule classe positive, en ignorant le pool (souvent énorme) de vrais négatifs.',
    example:
      'Pour un jeu de données à 1 % de positifs, un modèle peut afficher 0,95 de ROC-AUC mais seulement 0,40 de PR-AUC — la vue PR révèle la vraie difficulté.',
    useCases: [
      'Détection d’événements rares : fraude, défauts, maladie rare, détection d’anomalies.',
      'Recherche d’information et classement où la classe positive est ce qui compte.',
      'Comparaison de modèles sur données très déséquilibrées, en remplacement de la ROC-AUC.',
    ],
    watchOut:
      'La PR-AUC de référence (baseline) égale le taux de la classe positive, pas 0,5 — comparez toujours à cette prévalence, pas à un nombre fixe.',
  },
  'Log Loss': {
    name: 'Perte logarithmique',
    measures: 'La qualité des probabilités prédites : calibration et séparation à la fois.',
    detail:
      'La log loss note les probabilités, pas seulement les étiquettes. Elle récompense « confiant et correct » et punit très durement « confiant et faux ».',
    example:
      'Prédire 0,99 pour un cas en réalité négatif contribue −log(0,01) ≈ 4,6 à la perte — une seule erreur arrogante domine.',
    useCases: [
      'Fonction d’objectif d’entraînement pour la régression logistique et les réseaux de neurones classifieurs.',
      'Compétitions de prévision de probabilités (ex. Kaggle) notées sur les probabilités prédites.',
      'Tout système de décision qui consomme des probabilités, pas seulement des étiquettes.',
    ],
    watchOut:
      'Une seule prédiction fausse et trop confiante peut écraser des centaines de bonnes. Bornez les probabilités loin de 0 et 1 pour garder la perte finie.',
  },
  MCC: {
    measures: 'Qualité équilibrée sur toutes les cases de la matrice de confusion.',
    detail:
      'Le coefficient de corrélation de Matthews est une corrélation unique entre étiquettes prédites et réelles qui utilise les quatre quadrants de la matrice de confusion, restant ainsi honnête en cas de déséquilibre.',
    example:
      'MCC = +1 est parfait, 0 est aléatoire, −1 est un désaccord total. Un modèle qui ne paraît bon que parce qu’une classe est rare obtiendra un score proche de 0.',
    useCases: [
      'Classification binaire déséquilibrée nécessitant un seul nombre récapitulatif fiable.',
      'Bio-informatique et génomique, où le MCC est un standard de rapport.',
      'Vérification (sanity check) d’un modèle affichant une exactitude ou un F1 suspicieusement élevés.',
    ],
    watchOut:
      'Le MCC n’est défini par défaut que pour les problèmes binaires ; des versions multi-classes existent mais s’interprètent moins intuitivement.',
  },
  "Cohen's Kappa": {
    name: 'Kappa de Cohen',
    measures: 'Accord corrigé de ce que donnerait le hasard.',
    detail:
      'Le kappa mesure de combien l’accord dépasse le hasard. Il soustrait l’exactitude attendue en devinant simplement les fréquences des classes.',
    example:
      'Deux évaluateurs sont d’accord 80 % du temps, mais le hasard seul prédit 60 % d’accord → κ = (0,80−0,60)/(1−0,60) = 0,50, seulement « modéré ».',
    useCases: [
      'Accord inter-annotateurs lors de la construction de jeux de données étiquetés.',
      'Évaluation d’un classifieur face à une base de référence naïve fondée sur les fréquences.',
      'Études d’évaluation médicales et psychologiques avec plusieurs évaluateurs.',
    ],
    watchOut:
      'Le kappa est sensible à la prévalence des classes — des distributions très asymétriques peuvent l’abaisser même quand l’accord brut est élevé (le « paradoxe du kappa »).',
  },
  'Balanced Accuracy': {
    name: 'Exactitude équilibrée',
    measures: 'Une exactitude qui traite chaque classe de façon égale.',
    detail:
      'La moyenne du rappel calculé par classe. Elle ignore la fréquence de chaque classe, si bien qu’une classe rare compte autant qu’une classe fréquente.',
    example:
      'Si le rappel est de 0,98 sur la classe majoritaire mais de 0,40 sur la minoritaire, l’exactitude équilibrée = (0,98+0,40)/2 = 0,69 — bien en dessous de l’exactitude simple.',
    useCases: [
      'Problèmes multi-classes déséquilibrés où chaque classe compte de façon égale.',
      'Rapport lorsque l’exactitude simple flatterait le modèle.',
      'Contextes médicaux et d’événements rares nécessitant une équité par classe.',
    ],
    watchOut:
      'Elle masque quelle classe est faible — inspectez toujours les rappels par classe derrière le nombre moyenné.',
  },
  MAE: {
    name: 'L1 · erreur absolue',
    measures: 'Taille moyenne des erreurs, dans l’unité de la cible.',
    detail:
      'L’erreur absolue moyenne est la distance moyenne entre prédiction et vérité. Comme elle n’élève pas au carré, chaque erreur compte proportionnellement — elle est moins sensible que la MSE aux valeurs aberrantes (outliers).',
    example:
      'Des erreurs de 2, 3 et 10 unités donnent MAE = (2+3+10)/3 = 5 unités. Un « écart moyen de 5 € » est directement interprétable.',
    useCases: [
      'Prévision de prix immobiliers ou de demande, où les erreurs se rapportent en unités réelles.',
      'Tout rapport destiné aux parties prenantes nécessitant une taille d’erreur en langage clair.',
      'Données avec des valeurs aberrantes que l’on ne veut pas surpénaliser.',
    ],
    watchOut:
      'Le gradient de la MAE est constant, ce qui peut ralentir l’entraînement, et son optimum est la médiane, pas la moyenne, de la cible.',
  },
  MSE: {
    name: 'L2 · erreur quadratique',
    measures: 'Erreur quadratique moyenne — les gros écarts font le plus mal.',
    detail:
      'L’erreur quadratique moyenne élève chaque résidu au carré, si bien qu’une seule grande erreur domine. Elle est lisse et dérivable, d’où son statut de fonction de perte classique.',
    example:
      'Des erreurs de 2, 3 et 10 donnent MSE = (4+9+100)/3 ≈ 37,7 — l’écart de 10 unités en fournit presque tout.',
    useCases: [
      'L’objectif d’optimisation par défaut de la régression linéaire et des réseaux de neurones.',
      'Situations où les grandes erreurs sont démesurément inacceptables.',
      'Une brique de base pour la RMSE et le R².',
    ],
    watchOut:
      'Ses unités sont celles de la cible au carré (ex. euros²), donc difficile à interpréter directement — rapportez la RMSE pour communiquer.',
  },
  RMSE: {
    measures: 'Taille d’erreur typique, de retour dans l’unité de la cible.',
    detail:
      'La racine carrée de la MSE restaure l’unité d’origine tout en conservant la lourde pénalité de la MSE sur les grandes erreurs. C’est la métrique de régression la plus rapportée.',
    example:
      'Une MSE de 37,7 → RMSE ≈ 6,1 unités. À cause de la mise au carré, RMSE ≥ MAE toujours, et l’écart croît avec les valeurs aberrantes.',
    useCases: [
      'Métrique d’erreur phare en prévision et dans les tâches de régression Kaggle.',
      'Comparer des modèles quand les grandes erreurs comptent plus que les petites.',
      'Rapporter l’erreur en unités interprétables à des parties prenantes non techniques.',
    ],
    watchOut:
      'La RMSE est dominée par les valeurs aberrantes. Si quelques erreurs extrêmes ne vous importent pas réellement, la MAE est un résumé plus fidèle.',
  },
  RMSLE: {
    measures: 'Erreur relative (proche d’un pourcentage), pénalisant la sous-estimation.',
    detail:
      'La racine de l’erreur quadratique logarithmique moyenne mesure l’erreur à l’échelle logarithmique : elle s’intéresse aux ratios plutôt qu’à la taille absolue, et pénalise la sous-estimation plus qu’une surestimation de même écart absolu.',
    example:
      'Pour une vraie valeur de 1000, prédire 500 coûte |ln(501/1001)| ≈ 0,69 alors que prédire 1500 ne coûte que ≈ 0,41 — même écart de 500 unités, mais la sous-prévision est punie plus durement.',
    useCases: [
      'Prévision de demande et de ventes s’étalant sur plusieurs ordres de grandeur.',
      'Cibles à croissance exponentielle (trafic, revenus) où l’erreur en % compte.',
      'Compétitions avec des cibles positives très étendues.',
    ],
    watchOut:
      'Le +1 dans le logarithme (log1p) autorise les zéros, mais la métrique n’est pas définie pour des valeurs inférieures ou égales à −1 : exigez des cibles et des prédictions non négatives.',
  },
  MAPE: {
    name: 'erreur en %',
    measures: 'Erreur moyenne exprimée en pourcentage.',
    detail:
      'L’erreur absolue moyenne en pourcentage remet chaque erreur à l’échelle de la vraie valeur, donnant un pourcentage sans unité facile à communiquer.',
    example:
      'Prédire 90 quand la vérité est 100 est une erreur de 10 % ; moyennée sur tous les points, on obtient un unique chiffre de « % d’écart ».',
    useCases: [
      'Prévisions métier et financières rapportées en « % d’erreur ».',
      'Comparer l’erreur entre produits ou régions d’échelles très différentes.',
      'Tableaux de bord de direction où les pourcentages se lisent plus naturellement que les unités.',
    ],
    watchOut:
      'Elle explose quand les vraies valeurs sont proches de zéro et punit asymétriquement la surestimation — envisagez sMAPE ou WAPE.',
  },
  'R²': {
    name: 'coefficient de détermination',
    measures: 'Fraction de la variance de la cible expliquée par le modèle.',
    detail:
      'Le R² compare les erreurs de votre modèle à une base de référence qui prédit toujours la moyenne. 1,0 est parfait ; 0 signifie pas mieux que la moyenne ; négatif signifie pire que la moyenne.',
    example:
      'R² = 0,80 signifie que le modèle rend compte de 80 % de la variation de la cible ; les 20 % restants sont inexpliqués.',
    useCases: [
      'Expliquer et rapporter la qualité d’ajustement d’une régression linéaire.',
      'Communiquer « quelle part du résultat on peut prédire » aux parties prenantes.',
      'Comparer des modèles sur le même jeu de données et la même cible.',
    ],
    watchOut:
      'En régression par moindres carrés, le R² d’entraînement ne diminue jamais quand on ajoute des prédicteurs, il récompense donc le surapprentissage (overfitting) — utilisez le R² ajusté pour comparer des modèles à nombre de variables différent.',
  },
  'Adjusted R²': {
    name: 'R² ajusté',
    measures: 'Le R² pénalisé pour le nombre de prédicteurs.',
    detail:
      'Le R² ajusté retranche au R² pour chaque variable ajoutée, ne montant que si le nouveau prédicteur aide plus que le hasard. Il permet une comparaison équitable entre tailles de modèle.',
    example:
      'Ajouter une variable inutile pousse le R² à la hausse mais tire le plus souvent le R² ajusté à la baisse — un signal intégré de complexité inutile.',
    useCases: [
      'Comparer des modèles de régression utilisant un nombre différent de variables.',
      'Sélection de variables, en gardant les prédicteurs qui améliorent réellement l’ajustement.',
      'Tout rapport où une qualité d’ajustement honnête prime sur un chiffre flatteur.',
    ],
    watchOut:
      'Il suppose toujours un modèle linéaire et ne peut détecter le surapprentissage dû à une fuite de données (data leakage) — confirmez toujours avec un jeu de test.',
  },
  'Huber Loss': {
    name: 'Perte de Huber',
    measures: 'Un hybride robuste entre MSE et MAE.',
    detail:
      'La perte de Huber se comporte comme la MSE pour les petites erreurs (lisse, entraînement rapide) et comme la MAE pour les grandes (robuste aux valeurs aberrantes), avec bascule à un seuil réglable δ.',
    example:
      'Avec δ=1, une erreur de 0,5 est notée de façon quadratique ; une erreur de 10 est notée à peu près linéairement, si bien que les valeurs aberrantes ne dominent pas.',
    useCases: [
      'Régression sur données comportant des valeurs aberrantes occasionnelles à ne pas surajuster.',
      'Entraînement robuste de modèles qui, sinon, poursuivraient les points extrêmes.',
      'Fonctions de valeur en apprentissage par renforcement (la perte « smooth L1 »).',
    ],
    watchOut:
      'Le seuil δ doit être réglé à l’échelle de vos données — trop petit, il agit comme la MAE partout ; trop grand, comme la MSE partout.',
  },
  Silhouette: {
    measures: 'À quel point chaque point s’insère dans son cluster comparé au plus proche.',
    detail:
      'Pour chaque point, a est sa distance moyenne à son propre cluster et b au cluster voisin le plus proche. Proche de +1 : clusters compacts et bien séparés ; proche de 0 : chevauchement ; négatif : probablement mal assigné.',
    example:
      'Un point avec a=1,0 (son cluster) et b=4,0 (cluster suivant) obtient (4−1)/4 = 0,75 — confortablement dans le bon groupe.',
    useCases: [
      'Choisir le nombre de clusters k en prenant le pic de silhouette moyenne.',
      'Diagnostiquer si les clusters sont réellement distincts ou se chevauchent.',
      'Comparer différents algorithmes de partitionnement sur les mêmes données.',
    ],
    watchOut:
      'Elle suppose des clusters à peu près convexes et de tailles similaires, et coûte cher sur de grands jeux de données (distances par paires).',
  },
  'Davies–Bouldin': {
    measures: 'Chevauchement moyen dans le pire cas — plus bas, plus compact.',
    detail:
      'Pour chaque cluster, il trouve son voisin le plus similaire (centroïdes proches, forte dispersion) et moyenne ces pires cas. Plus bas signifie des clusters compacts et éloignés.',
    example:
      'Deux clusters compacts et distants obtiennent un score proche de 0 ; deux clusters épais et se chevauchant obtiennent un score élevé. Le meilleur k minimise souvent le DBI.',
    useCases: [
      'Sélectionner le nombre de clusters, en alternative à la silhouette.',
      'Validation interne bon marché quand la silhouette par paires est trop lente.',
      'Comparer des solutions de partitionnement sur compacité vs séparation.',
    ],
    watchOut:
      'Il utilise les centroïdes et la distance euclidienne, favorisant donc les clusters sphériques et pouvant induire en erreur sur des formes allongées ou fondées sur la densité.',
  },
  'Calinski–Harabasz': {
    measures: 'Rapport entre variance inter-clusters et intra-cluster.',
    detail:
      'Aussi appelé critère du rapport de variance : élevé quand les clusters sont denses et bien séparés. Plus haut est meilleur, et il se calcule rapidement.',
    example:
      'Doubler la distance entre clusters tout en les gardant compacts fait fortement monter le score CH.',
    useCases: [
      'Sélection rapide de k sur de grands jeux de données où la silhouette coûte trop cher.',
      'Validation interne pour un partitionnement sphérique de type k-means.',
      'Comparer des partitions ayant le même nombre d’échantillons.',
    ],
    watchOut:
      'La valeur brute n’a pas de borne supérieure et croît avec le nombre d’échantillons ; ne la comparez donc qu’entre exécutions sur le même jeu de données. Elle favorise aussi les clusters convexes.',
  },
  Inertia: {
    name: 'Inertie',
    measures: 'Distance quadratique totale des points à leurs centroïdes.',
    detail:
      'Somme des carrés intra-cluster — exactement ce que k-means minimise. Elle diminue toujours quand k augmente, on cherche donc le « coude » où les gains se stabilisent.',
    example:
      'En traçant l’inertie en fonction de k, la courbe chute fortement puis s’aplatit ; le coude (ex. k=4) est le choix pragmatique.',
    useCases: [
      'La méthode du coude de k-means pour choisir le nombre de clusters.',
      'Suivi de la convergence lors d’un partitionnement itératif.',
      'Un score rapide de compacité pour un partitionnement fixé.',
    ],
    watchOut:
      'Elle ne mesure que la compacité, jamais la séparation, et atteint mécaniquement 0 à k=N — ne l’utilisez jamais seule pour choisir k.',
  },
  'Adjusted Rand Index': {
    name: 'Indice de Rand ajusté',
    measures: 'À quel point les clusters correspondent à des étiquettes connues, corrigé du hasard.',
    detail:
      'L’ARI compte les paires de points sur lesquelles deux étiquetages s’accordent (même cluster ou différent), puis corrige de l’accord attendu par hasard. 1 est parfait, 0 est aléatoire.',
    example:
      'Si votre partitionnement retrouve parfaitement trois vrais groupes, ARI = 1,0 ; s’il est aléatoire par rapport à eux, ARI ≈ 0.',
    useCases: [
      'Évaluer un partitionnement quand des étiquettes de vérité terrain existent pour validation.',
      'Comparer deux exécutions de partitionnement pour en juger la stabilité.',
      'Comparer des algorithmes de partitionnement sur des jeux de test étiquetés.',
    ],
    watchOut:
      'Il nécessite des étiquettes de vérité terrain, c’est donc une métrique externe — inutile dans le cas non supervisé habituel où les étiquettes manquent.',
  },
  NMI: {
    measures: 'Information partagée entre un partitionnement et des étiquettes.',
    detail:
      'L’information mutuelle normalisée mesure combien connaître le cluster renseigne sur la vraie étiquette, ramenée à 0–1. Elle est invariante à la façon dont les clusters sont numérotés.',
    example:
      'NMI = 1 signifie que le partitionnement et les étiquettes se prédisent parfaitement l’un l’autre ; 0 signifie indépendants.',
    useCases: [
      'Comparer des partitionnements à nombres de clusters différents face à des étiquettes.',
      'Évaluation de détection de communautés en science des réseaux.',
      'Toute validation externe où la permutation cluster–étiquette ne doit pas compter.',
    ],
    watchOut:
      'La NMI simple (non ajustée) dérive à la hausse quand le nombre de clusters croît — préférez l’AMI (ajustée) quand les nombres de clusters diffèrent.',
  },
  'Precision@k': {
    name: 'Précision@k',
    measures: 'À quel point les k premiers résultats sont pertinents.',
    detail:
      'Parmi les k premiers éléments affichés, quelle fraction est pertinente ? Cela correspond à la façon dont les utilisateurs consomment réellement les listes classées — seulement les premiers.',
    example: 'Si 3 des 5 premiers résultats de recherche sont pertinents, P@5 = 3/5 = 0,60.',
    useCases: [
      'Qualité des résultats de moteur de recherche sur la première page.',
      'Systèmes de recommandation où l’on ne montre qu’une poignée d’éléments.',
      'Toute surface « top-N » : carrousels d’accueil, autocomplétion, fils d’actualité.',
    ],
    watchOut:
      'Elle ignore l’ordre à l’intérieur des k premiers et le nombre total d’éléments pertinents — un excellent résultat au rang 5 compte autant qu’au rang 1.',
  },
  'Recall@k': {
    name: 'Rappel@k',
    measures: 'Couverture des éléments pertinents dans les k premiers.',
    detail:
      'Parmi tout ce qui était pertinent, quelle fraction figure dans les k premiers ? Cela capture quelle part du bon contenu vous avez fait remonter.',
    example:
      'S’il y a 10 éléments pertinents et que 4 apparaissent dans les 20 premiers, R@20 = 4/10 = 0,40.',
    useCases: [
      'Étapes de récupération qui alimentent un ré-ordonnanceur (re-ranker) en aval (le rappel doit être élevé).',
      'Recommandeurs jugés sur la part des éléments pertinents retrouvés pour chaque utilisateur.',
      'Recherche juridique ou médicale où manquer un document pertinent coûte cher.',
    ],
    watchOut:
      'Le Recall@k monte trivialement quand k grandit ; il n’a donc de sens qu’à un k fixe et réaliste, lu à côté de la Precision@k.',
  },
  MAP: {
    measures: 'Qualité de classement moyennée sur de nombreuses requêtes.',
    detail:
      'La précision moyenne (Average Precision) récompense le fait de placer les éléments pertinents haut dans un classement ; la MAP moyenne cela sur toutes les requêtes. L’ordre dans la liste compte.',
    example:
      'Une requête avec des éléments pertinents aux rangs 1 et 3 obtient une AP plus élevée qu’une aux rangs 3 et 7 ; la MAP moyenne l’AP de chaque requête.',
    useCases: [
      'Bancs d’essai de recherche d’information (type TREC).',
      'Classements de détection d’objets (mAP par classes/IoU).',
      'Comparer des ordonnanceurs quand la position des éléments pertinents compte.',
    ],
    watchOut:
      'La MAP traite la pertinence comme binaire (pertinent ou non). Pour une pertinence graduée — « plutôt » vs « très » pertinent — utilisez le NDCG.',
  },
  NDCG: {
    measures: 'Pertinence graduée escomptée selon la position, normalisée.',
    detail:
      'Le gain cumulatif escompté récompense les éléments très pertinents près du sommet, avec un escompte logarithmique de position ; diviser par le classement idéal le normalise à 0–1.',
    example:
      'Un élément « parfait » au rang 1 donne le crédit plein ; le même au rang 8 en donne bien moins, mis à l’échelle par 1/log₂(rang+1).',
    useCases: [
      'Classement en recherche web, la métrique de qualité standard de l’industrie.',
      'Recommandeurs avec notes en étoiles ou pertinence à plusieurs niveaux.',
      'Tout classement où « à quel point c’est pertinent » varie, pas seulement « pertinent ou non ».',
    ],
    watchOut:
      'Il nécessite des jugements de pertinence gradués, coûteux à collecter, et le choix des fonctions de gain/escompte influe sur les chiffres.',
  },
  MRR: {
    measures: 'À quelle hauteur apparaît la première bonne réponse.',
    detail:
      'Le rang réciproque est 1 sur la position du premier résultat pertinent ; la MRR moyenne cela sur les requêtes. Idéal quand l’utilisateur veut une seule bonne réponse.',
    example:
      'Premier résultat pertinent au rang 1 → score 1,0 ; au rang 4 → score 0,25. La moyenne de ces valeurs donne la MRR.',
    useCases: [
      'Systèmes de questions-réponses et assistants vocaux (une seule bonne réponse attendue).',
      'Recherche « j’ai de la chance » et repérage d’un élément connu.',
      'Liaison d’entités et autocomplétion où la première suggestion importe le plus.',
    ],
    watchOut:
      'Elle ne s’intéresse qu’au premier résultat pertinent et ignore tout le reste — inutile quand l’utilisateur veut de nombreux éléments pertinents.',
  },
  'Hit Rate': {
    name: 'Taux de réussite',
    measures: 'Part des requêtes ayant au moins un résultat pertinent.',
    detail:
      'La fraction des requêtes (ou utilisateurs) pour lesquelles au moins un élément pertinent est apparu dans les k premiers. Une mesure de couverture grossière mais très intuitive.',
    example:
      'Si 80 des 100 utilisateurs ont eu au moins une bonne recommandation dans leur top-10, HR@10 = 0,80.',
    useCases: [
      'Tests A/B de recommandeurs rapportés comme un simple taux de succès.',
      'Évaluation en démarrage à froid (cold-start) : a-t-on fait remonter quoi que ce soit d’utile ?',
      'Synthèses de direction nécessitant un chiffre simple à expliquer.',
    ],
    watchOut:
      'C’est du tout-ou-rien par requête — un résultat compte comme dix, et il ne dit rien de la qualité du classement.',
  },
  'Brier Score': {
    name: 'Score de Brier',
    measures: 'Erreur quadratique moyenne des probabilités prédites.',
    detail:
      'Le score de Brier n’est que la MSE appliquée aux prévisions de probabilité face à des issues 0/1. Il récompense d’être à la fois exact et bien calibré.',
    example:
      'Prévoir 0,9 pour un événement qui se produit contribue (0,9−1)² = 0,01 ; prévoir 0,9 quand il ne se produit pas contribue 0,81.',
    useCases: [
      'Prévision météo et d’événements probabilistes.',
      'Évaluation de classifieurs calibrés qui sortent des probabilités.',
      'Modèles de risque où la probabilité elle-même est le produit.',
    ],
    watchOut:
      'Un seul nombre de Brier mêle calibration et résolution ; décomposez-le si vous devez savoir quelle partie échoue.',
  },
  'Expected Calib. Error': {
    name: 'Erreur de calibration attendue',
    measures: 'Écart entre la confiance affichée et l’exactitude réelle.',
    detail:
      'L’ECE regroupe les prédictions par confiance et mesure, dans chaque groupe, l’écart entre confiance moyenne et exactitude réelle — puis pondère par la taille du groupe.',
    example:
      'Si le modèle dit « 90 % de confiance » sur un lot mais n’a raison que 70 % du temps, ce groupe contribue un écart de 0,20 à l’ECE.',
    useCases: [
      'Auditer si les probabilités d’un modèle peuvent être prises au pied de la lettre.',
      'Modèles d’apprentissage profond, réputés trop confiants.',
      'Systèmes critiques pour la sécurité (médecine, autonomie) exigeant une confiance honnête.',
    ],
    watchOut:
      'L’ECE dépend du nombre de groupes (bins) et peut masquer des erreurs qui se compensent à l’intérieur d’un même groupe — inspectez un diagramme de fiabilité en parallèle.',
  },
  'KL Divergence': {
    name: 'Divergence KL',
    measures: 'Information perdue en approximant une distribution par une autre.',
    detail:
      'La divergence KL mesure à quelle distance une distribution Q se trouve d’une référence P. Zéro signifie identiques ; plus grand signifie que Q est un moins bon substitut de P.',
    example:
      'Si les vrais taux de classes sont P=[0,5 ; 0,5] mais qu’un modèle prédit Q=[0,9 ; 0,1], KL(P‖Q) = 0,5·ln(0,5/0,9) + 0,5·ln(0,5/0,1) ≈ 0,51 nat.',
    useCases: [
      'Entraînement de VAE et inférence variationnelle (le terme de régularisation KL).',
      'Détection de dérive (drift) de données ou de prédictions entre deux périodes.',
      'Comparer une distribution apprise à une cible ou un a priori (prior).',
    ],
    watchOut:
      'Elle est asymétrique — KL(P‖Q) ≠ KL(Q‖P) — et explose quand Q attribue une probabilité quasi nulle là où P est positive ; utilisez la divergence de Jensen-Shannon pour une version symétrique et bornée.',
  },
  'Cross-Entropy': {
    name: 'Entropie croisée',
    measures: 'Coût de décrire la vraie distribution avec la distribution prédite.',
    detail:
      'L’entropie croisée est la surprise moyenne des vraies étiquettes sous la distribution prédite. La minimiser équivaut à un ajustement par maximum de vraisemblance. Son plancher est l’entropie de la vraie distribution, H(p), pas 0.',
    example:
      'Pour des étiquettes one-hot, elle se réduit à la log loss : la pénalité est −log de la probabilité que le modèle a donnée à la bonne classe.',
    useCases: [
      'La fonction de perte d’entraînement standard des réseaux de neurones de classification.',
      'Modélisation du langage, où la perplexité n’est que exp(entropie croisée).',
      'Tout modèle à sortie softmax ajusté par maximum de vraisemblance.',
    ],
    watchOut:
      'Comme la log loss, elle punit sévèrement les erreurs trop confiantes et nécessite des probabilités bornées loin de 0 exact pour rester finie.',
  },
  'p-value': {
    name: 'valeur p',
    measures: 'Compatibilité des données avec l’hypothèse nulle.',
    detail:
      'La probabilité d’observer des données au moins aussi extrêmes si l’hypothèse nulle était vraie. De petites valeurs p jettent le doute sur la nulle ; ce n’est PAS la probabilité que la nulle soit vraie.',
    example:
      'p = 0,03 signifie « s’il n’y avait vraiment aucun effet, des résultats aussi forts surviendraient 3 % du temps » — souvent jugé significatif au seuil de 0,05.',
    useCases: [
      'Tests A/B pour juger si un gain dépasse le bruit.',
      'Test de significativité des variables en statistique classique.',
      'Test d’hypothèses scientifiques dans pratiquement tous les domaines.',
    ],
    watchOut:
      'La significativité statistique n’est pas l’importance pratique, et multiplier les tests gonfle les faux positifs — corrigez pour les comparaisons multiples et rapportez les tailles d’effet.',
  },
  'Confidence Interval': {
    name: 'Intervalle de confiance',
    measures: 'Une plage plausible pour un paramètre inconnu.',
    detail:
      'Un IC à 95 % est construit par une procédure qui, sur de nombreux échantillons répétés, capture le vrai paramètre 95 % du temps. Il communique l’incertitude bien mieux qu’une estimation ponctuelle isolée.',
    example:
      '« Gain de conversion = 4 % ± 1,5 % (IC à 95 %) » indique que la plage plausible va d’environ 2,5 % à 5,5 %.',
    useCases: [
      'Rapporter des résultats de tests A/B avec une bande d’incertitude.',
      'Toute estimation — moyennes, coefficients, prévisions — nécessitant des barres d’erreur.',
      'Décider si un effet est assez précis pour agir.',
    ],
    watchOut:
      'C’est un énoncé sur la procédure, pas une probabilité de 95 % que cet intervalle précis contienne la valeur — et un IC large signale qu’il faut plus de données.',
  },
  'Pearson r': {
    name: 'r de Pearson',
    measures: 'Force et sens d’une relation linéaire.',
    detail:
      'Le coefficient de corrélation de Pearson va de −1 (droite négative parfaite) à 0 (aucun lien linéaire) jusqu’à +1 (droite positive parfaite).',
    example:
      'r = 0,85 entre heures d’étude et notes indique une forte tendance linéaire positive ; r = 0 signifierait aucune relation en ligne droite.',
    useCases: [
      'Analyse exploratoire rapide de la façon dont deux variables numériques évoluent ensemble.',
      'Filtrage de variables et vérification de multicolinéarité avant la modélisation.',
      'Rapporter la force d’association linéaire en recherche.',
    ],
    watchOut:
      'Il ne voit que les motifs linéaires et est facilement faussé par les valeurs aberrantes — une forte relation courbe peut donner r ≈ 0. Tracez toujours les données.',
  },
  'Spearman ρ': {
    name: 'ρ de Spearman',
    measures: 'Force d’une relation monotone.',
    detail:
      'Le rho de Spearman applique la corrélation de Pearson aux rangs des données ; il capture donc toute relation systématiquement croissante ou décroissante, pas seulement les droites.',
    example:
      'Pour une relation courbe mais toujours croissante, le ρ de Spearman peut être proche de 1 même quand le r de Pearson est bien plus bas.',
    useCases: [
      'Données ordinales (notes, classements) où les distances n’ont pas de sens.',
      'Relations non linéaires mais monotones qui mettent Pearson en défaut.',
      'Analyse d’association robuste quand les valeurs aberrantes inquiètent.',
    ],
    watchOut:
      'Il capture la force monotone, pas linéaire, et — comme toute corrélation — n’implique jamais la causalité.',
  },
  'KS Statistic': {
    name: 'Statistique KS',
    measures: 'Plus grand écart entre deux distributions cumulées.',
    detail:
      'La statistique KS est la distance verticale maximale entre deux fonctions de répartition (CDF). Elle teste si deux échantillons proviennent de la même distribution, ou un échantillon d’une référence.',
    example:
      'Un KS de 0,4 entre les distributions de scores d’entraînement et de production signale un décalage substantiel à examiner.',
    useCases: [
      'Surveillance de la dérive (drift) des variables et des scores entre données d’entraînement et données en production.',
      'Tests d’adéquation face à une distribution théorique.',
      'Scoring de crédit, où le KS sépare les bonnes des mauvaises populations.',
    ],
    watchOut:
      'Elle est la plus sensible près du centre de la distribution et moins dans les queues, là où la dérive importe pourtant souvent.',
  },
  PSI: {
    name: 'indice de stabilité de population',
    measures: 'De combien une distribution s’est déplacée dans le temps.',
    detail:
      'L’indice de stabilité de population compare la distribution actuelle d’une variable à une base de référence, groupe par groupe. Règles empiriques : <0,1 stable, 0,1–0,25 décalage modéré, >0,25 dérive significative.',
    example:
      'Un PSI de 0,3 sur une variable d’entrée signifie que les données de production ont assez dérivé de l’entraînement pour que le modèle opère peut-être hors distribution.',
    useCases: [
      'Surveillance de modèles en production et alerte de dérive.',
      'Gouvernance des modèles de risque de crédit, où c’est un standard courant de suivi.',
      'Décider quand un modèle doit être ré-entraîné.',
    ],
    watchOut:
      'Le PSI dépend du schéma de regroupement (bucketing) et ne signale que le déplacement d’une distribution, pas s’il a réellement nui à la performance du modèle.',
  },
}
