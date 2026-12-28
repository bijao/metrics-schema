# Metrics Schema

[![CI](https://github.com/bijao/metrics-schema/actions/workflows/ci.yml/badge.svg)](https://github.com/bijao/metrics-schema/actions/workflows/ci.yml)

Une référence interactive, en français et en anglais, de 86 métriques : 42 pour le
machine learning classique et 44 pour l'IA générative et les agents. Chaque fiche donne la formule complète et ses notations, la façon de lire
la valeur, un exemple calculé pas à pas, ce que la métrique veut dire et ne veut pas
dire, des cas d'usage, les pièges, des astuces et des bonnes pratiques tirées d'études citées.

**[Ouvrir le site](https://metrics-schema.vercel.app)**

[![Page d'accueil de Metrics Schema](assets/accueil.png)](https://metrics-schema.vercel.app)

*An interactive reference of 86 metrics for machine learning, generative AI and agents, in English and French.*

## Contenu

### Machine learning classique

| Famille | Métriques |
| --- | --- |
| Classification | Accuracy, Precision, Recall, Specificity, F1, Fβ, ROC-AUC, PR-AUC, Log Loss, MCC, Cohen's Kappa, Balanced Accuracy |
| Régression | MAE, MSE, RMSE, RMSLE, MAPE, R², R² ajusté, Huber |
| Clustering | Silhouette, Davies-Bouldin, Calinski-Harabasz, Inertie, ARI, NMI |
| Ranking et recommandation | Precision@k, Recall@k, MAP, NDCG, MRR, Hit Rate |
| Probabilités et calibration | Brier, ECE, KL, Cross-Entropy |
| Statistiques et dérive | p-value, intervalle de confiance, Pearson, Spearman, KS, PSI |

### IA générative et agentique

| Famille | Métriques |
| --- | --- |
| Qualité et préférence | Perplexity, BLEU, ROUGE-L, BERTScore, Win Rate, Bradley–Terry, Judge–Human Agreement, Eval Standard Error, Paired Difference |
| Factualité et RAG | Faithfulness, Context Precision, Context Recall, Answer Relevancy, Noise Sensitivity, FActScore, Correct Given Attempted, Semantic Entropy |
| Agents : réussite et fiabilité | Task Success Rate, pass@k, pass^k, 50% Time Horizon, Fault Robustness |
| Agents : trajectoire et outils | Tool Call Accuracy, Tool Call F1, Trajectory Match, Calls per Run, Tool Error Rate, Loop Rate, Milestone KPI |
| Latence et débit | TTFT, TPOT, End-to-End Latency, Output Throughput, Goodput |
| Coût et usage en production | Tokens per Task, Cost per Successful Task, Cache Hit Rate, Resolution Rate, Escalation Rate |
| Sécurité et garde-fous | Attack Success Rate, Utility Under Attack, Policy Violation Rate, False Refusal Rate, StrongREJECT |

[![Section IA générative et agentique](assets/ia-generative.png)](https://metrics-schema.vercel.app/#genai)

Ces fiches indiquent aussi qui attribue la note (code, LLM juge ou humain), quand mesurer,
le statut de la définition, les fiches liées et les sources, avec leur date de consultation.

## Bonnes pratiques

Chaque fiche contient des pratiques pour améliorer la métrique, ou pour bien la mesurer
quand la faire monter n'a pas de sens, comme pour la p-value : 222 pratiques et 238 sources
en tout. Chacune donne ce que dit la source, sa limite, et le niveau de preuve :

| Niveau | Sens |
| --- | --- |
| Théorie | résultat mathématique ou définition |
| Une étude | mesuré dans une étude |
| Plusieurs études | observé par plusieurs études indépendantes |
| Recommandation | conseil d'experts ou d'éditeur, effet non mesuré |

Un résultat vaut pour les conditions étudiées : il reste à vérifier sur vos propres données.

## Fonctionnalités

- Deux sections, chacune avec son adresse, ses filtres et son compteur :
  [`#genai`](https://metrics-schema.vercel.app/#genai) ouvre celle sur l'IA générative.
- Recherche dans les noms, les définitions et les exemples, qui signale aussi les résultats
  de l'autre section.
- Formules composées en LaTeX avec [KaTeX](https://katex.org), lisibles par les lecteurs d'écran.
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
  data/metrics.ts      # les 42 métriques classiques en anglais et leurs familles
  data/metricsFr.ts    # la traduction française
  data/guides/         # formules LaTeX, notations et interprétation, dans les deux langues
  data/genai/          # les 44 fiches d'IA générative, un fichier par famille, et leurs sources
  data/practices/      # les bonnes pratiques et leurs sources, un fichier par famille
  routing.ts           # adresses des sections et des fiches
  latex.ts             # rendu des formules, virgule décimale en français
  components/          # liste, carte, fiche détaillée et schémas SVG
  i18n.tsx             # textes de l'interface dans les deux langues
  App.tsx              # navigation et langue
tests/
  metrics.test.ts      # données complètes et exemples chiffrés recalculés
  guides.test.ts       # formules valides et calculs détaillés recalculés
  genai.test.ts        # fiches d'IA générative complètes et exemples recalculés
  practices.test.ts    # bonnes pratiques présentes pour chaque métrique, avec leurs sources
  routing.test.ts      # adresses uniques, et liens déjà publiés inchangés
```

Les tests vérifient que chaque métrique existe dans les deux langues et que chaque
formule LaTeX est valide. Ils recalculent aussi les exemples chiffrés à partir des
données de départ, comme l'AUC, l'ARI ou le NDCG.

Projet en React, TypeScript et Vite, avec React et KaTeX pour seules dépendances à
l'exécution.

## Licence

[MIT](LICENSE)
