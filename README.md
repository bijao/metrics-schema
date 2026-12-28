# Metrics Schema

[![CI](https://github.com/bijao/metrics-schema/actions/workflows/ci.yml/badge.svg)](https://github.com/bijao/metrics-schema/actions/workflows/ci.yml)

Une référence interactive, en français et en anglais, de 42 métriques utilisées en
data science. Chaque fiche explique ce que la métrique mesure, donne un exemple
chiffré, des cas d'usage et le piège à éviter.

**[Ouvrir le site](https://metrics-schema.vercel.app)**

[![Page d'accueil de Metrics Schema](assets/accueil.png)](https://metrics-schema.vercel.app)

*An interactive reference of 42 data-science metrics, in English and French.*

## Contenu

| Famille | Métriques |
| --- | --- |
| Classification | Accuracy, Precision, Recall, Specificity, F1, Fβ, ROC-AUC, PR-AUC, Log Loss, MCC, Cohen's Kappa, Balanced Accuracy |
| Régression | MAE, MSE, RMSE, RMSLE, MAPE, R², R² ajusté, Huber |
| Clustering | Silhouette, Davies-Bouldin, Calinski-Harabasz, Inertie, ARI, NMI |
| Ranking et recommandation | Precision@k, Recall@k, MAP, NDCG, MRR, Hit Rate |
| Probabilités et calibration | Brier, ECE, KL, Cross-Entropy |
| Statistiques et dérive | p-value, intervalle de confiance, Pearson, Spearman, KS, PSI |

## Fonctionnalités

- Filtre par famille et recherche dans les noms, les définitions et les exemples.
- Fiche détaillée avec un schéma, accessible par un lien direct, par exemple
  [`#rmsle`](https://metrics-schema.vercel.app/#rmsle).
- Navigation au clavier : `←` et `→` pour changer de métrique, `Échap` pour revenir.
- Choix de la langue conservé d'une visite à l'autre.

![Fiche de la valeur p](assets/fiche.png)

## Lancer le projet

Il faut Node.js 24.

```bash
npm install
npm run dev      # serveur de développement
npm test         # tests
npm run build    # vérification des types et version de production
```

## Structure

```
src/
  data/metrics.ts      # les 42 métriques en anglais, leurs formules et leurs familles
  data/metricsFr.ts    # la traduction française
  components/          # liste, carte, fiche détaillée et schémas SVG
  i18n.tsx             # textes de l'interface dans les deux langues
  App.tsx              # navigation et langue
tests/
  metrics.test.ts      # données complètes et exemples chiffrés recalculés
```

Les tests vérifient que chaque métrique existe dans les deux langues. Ils recalculent
aussi une partie des exemples chiffrés, comme F2, RMSLE ou la divergence KL.

Projet en React, TypeScript et Vite, sans autre dépendance à l'exécution que React.

## Licence

[MIT](LICENSE)
