import type { MetricGuide } from '../../types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const K: Sym = ['k', 'number of results examined', 'nombre de résultats examinés']
const Q: Sym = ['Q', 'set of queries, $|Q|$ in number', 'ensemble des requêtes, au nombre de $|Q|$']
const REL: Sym = [r`\mathrm{rel}_i`, '1 if the result at rank $i$ is relevant, otherwise 0', '1 si le résultat de rang $i$ est pertinent, sinon 0']

export const RANKING: Record<string, MetricGuide> = {
  'Precision@k': {
    short: r`\dfrac1k\sum_{i=1}^{k}\mathrm{rel}_i`,
    formula: r`P@k=\frac1k\sum_{i=1}^{k}\mathrm{rel}_i`,
    symbols: [K, REL],
    reading: [
      ['0.60 at $k=5$: 3 of the 5 results shown are useful.', '0,60 pour $k=5$ : 3 des 5 résultats affichés sont utiles.'],
      ['The maximum can be below 1: with 2 relevant items in all, P@5 cannot exceed 0.40.', 'Le maximum peut être inférieur à 1 : avec 2 éléments pertinents au total, P@5 ne dépasse pas 0,40.'],
    ],
    worked: {
      setup: ['Relevance of the first five results: 1, 0, 1, 1, 0.', 'Pertinence des cinq premiers résultats : 1, 0, 1, 1, 0.'],
      steps: [r`P@5=\frac{1+0+1+1+0}{5}=\frac35=0.60`],
      takeaway: ['The order 0, 0, 1, 1, 1 would give exactly the same score.', 'L’ordre 0, 0, 1, 1, 1 donnerait exactement le même score.'],
    },
    means: [['The share of useful results on the screen the user sees.', 'La part de résultats utiles sur l’écran que voit l’utilisateur.']],
    notMeans: [
      ['That the best result is first.', 'Que le meilleur résultat est en tête.'],
      ['That everything relevant was found.', 'Que tout ce qui est pertinent a été trouvé.'],
    ],
    pitfalls: [['Results without a judgement are often counted as irrelevant, which penalises new systems.', 'Les résultats non jugés sont souvent comptés comme non pertinents, ce qui pénalise les nouveaux systèmes.']],
    tips: [
      ['Choose $k$ equal to the number of results really visible.', 'Prenez $k$ égal au nombre de résultats réellement visibles.'],
      ['Decide in advance what to do with lists shorter than $k$.', 'Décidez à l’avance du traitement des listes plus courtes que $k$.'],
    ],
  },
  'Recall@k': {
    short: r`\dfrac1{|\mathcal R|}\sum_{i=1}^{k}\mathrm{rel}_i`,
    formula: r`R@k=\frac{1}{|\mathcal R|}\sum_{i=1}^{k}\mathrm{rel}_i`,
    symbols: [K, REL, [r`|\mathcal R|`, 'total number of relevant items', 'nombre total d’éléments pertinents']],
    reading: [
      ['0.40 at $k=20$: 40% of the relevant items are in the first 20.', '0,40 pour $k=20$ : 40 % des éléments pertinents sont dans les 20 premiers.'],
      ['If there are more than $k$ relevant items, the maximum is $k/|\\mathcal R|$, not 1.', 'S’il y a plus de $k$ éléments pertinents, le maximum est $k/|\\mathcal R|$, pas 1.'],
    ],
    worked: {
      steps: [r`R@20=\frac{4}{10}=0.40,\qquad P@20=\frac{4}{20}=0.20`],
      takeaway: ['Six relevant items are out of reach for everything that comes after in the pipeline.', 'Six éléments pertinents sont hors de portée pour toute la suite de la chaîne.'],
    },
    means: [['The ceiling for the next stage: a re-ranker cannot recover what was not retrieved.', 'Le plafond de l’étape suivante : un ré-ordonnanceur ne peut pas récupérer ce qui n’a pas été trouvé.']],
    notMeans: [
      ['That the results shown are mostly relevant.', 'Que les résultats affichés sont surtout pertinents.'],
      ['That relevant items are well placed within the $k$.', 'Que les éléments pertinents sont bien placés parmi les $k$.'],
    ],
    pitfalls: [
      ['The total number of relevant items is rarely known: in practice, recall is relative to what was judged.', 'Le nombre total d’éléments pertinents est rarement connu : en pratique, le rappel est relatif à ce qui a été jugé.'],
      ['Queries with no relevant item give 0/0: exclude them, and say so.', 'Les requêtes sans élément pertinent donnent 0/0 : excluez-les, en le précisant.'],
    ],
    tips: [
      ['Plot recall against $k$: the plateau shows how many candidates to pass on.', 'Tracez le rappel en fonction de $k$ : le plateau indique combien de candidats transmettre.'],
    ],
  },
  MAP: {
    short: r`\dfrac1{|Q|}\sum_{q\in Q}\mathrm{AP}(q)`,
    formula: r`\mathrm{MAP}=\frac{1}{|Q|}\sum_{q\in Q}\mathrm{AP}(q),\qquad \mathrm{AP}(q)=\frac{1}{|\mathcal R_q|}\sum_{i=1}^{n}P@i\cdot\mathrm{rel}_i`,
    symbols: [
      Q,
      [r`\mathrm{AP}(q)`, 'average precision of query $q$', 'précision moyenne de la requête $q$'],
      [r`|\mathcal R_q|`, 'number of relevant items for $q$', 'nombre d’éléments pertinents pour $q$'],
      ['P@i', 'precision over the first $i$ results', 'précision sur les $i$ premiers résultats'],
      REL,
    ],
    reading: [
      ['1: for every query, all relevant items come first.', '1 : pour chaque requête, tous les éléments pertinents sont en tête.'],
      ['Each query has the same weight, whether it has 1 or 100 relevant items.', 'Chaque requête a le même poids, qu’elle ait 1 ou 100 éléments pertinents.'],
    ],
    worked: {
      setup: ['The two queries above: relevant items at ranks 1 and 3, then at ranks 3 and 7.', 'Les deux requêtes ci-dessus : éléments pertinents aux rangs 1 et 3, puis aux rangs 3 et 7.'],
      steps: [r`\mathrm{AP}_1=\frac12\left(\frac11+\frac23\right)\approx0.83,\qquad \mathrm{AP}_2=\frac12\left(\frac13+\frac27\right)\approx0.31`, r`\mathrm{MAP}=\frac{0.83+0.31}{2}\approx0.57`],
      takeaway: ['The average of 0.57 matches neither query: look at the distribution of the APs.', 'La moyenne de 0,57 ne correspond à aucune des deux requêtes : regardez la distribution des AP.'],
    },
    means: [['Relevant items tend to be high in the list, for the average query.', 'Les éléments pertinents sont plutôt haut dans la liste, pour la requête moyenne.']],
    notMeans: [
      ['That 57% of results are relevant.', 'Que 57 % des résultats sont pertinents.'],
      ['The same thing as mAP in object detection, which averages over classes and depends on an overlap threshold (IoU).', 'La même chose que la mAP en détection d’objets, moyennée sur les classes et dépendante d’un seuil de recouvrement (IoU).'],
    ],
    pitfalls: [['For MAP@k, some divide by $|\\mathcal R_q|$ and others by $\\min(k,|\\mathcal R_q|)$: the results differ.', 'Pour la MAP@k, certains divisent par $|\\mathcal R_q|$, d’autres par $\\min(k,|\\mathcal R_q|)$ : les résultats diffèrent.']],
    tips: [
      ['Compare two systems query by query with a paired test, not just by their averages.', 'Comparez deux systèmes requête par requête avec un test apparié, pas seulement leurs moyennes.'],
      ['Start with the queries of lowest AP: that is where there is most to learn.', 'Commencez par les requêtes d’AP la plus basse : c’est là que l’on apprend le plus.'],
    ],
  },
  NDCG: {
    short: r`\dfrac{\mathrm{DCG}@k}{\mathrm{IDCG}@k}`,
    formula: r`\mathrm{NDCG}@k=\frac{\mathrm{DCG}@k}{\mathrm{IDCG}@k},\qquad \mathrm{DCG}@k=\sum_{i=1}^{k}\frac{2^{g_i}-1}{\log_2(i+1)}`,
    symbols: [
      ['g_i', 'relevance grade of the result at rank $i$ (e.g. 0 to 3)', 'note de pertinence du résultat de rang $i$ (par ex. de 0 à 3)'],
      [r`\log_2(i+1)`, 'discount: the lower the rank, the less it counts', 'escompte : plus le résultat est bas, moins il compte'],
      [r`\mathrm{IDCG}@k`, 'DCG of the ideal order, sorted by decreasing grade', 'DCG de l’ordre idéal, trié par note décroissante'],
      K,
    ],
    reading: [
      ['1: the order is ideal. The value is a fraction of the best possible gain.', '1 : l’ordre est idéal. La valeur est une fraction du meilleur gain possible.'],
      ['A random order can already give a high value: compare with a simple baseline.', 'Un ordre au hasard peut déjà donner une valeur élevée : comparez à une référence simple.'],
    ],
    worked: {
      setup: ['Three results with grades 3, 0, 2. The ideal order is 3, 2, 0.', 'Trois résultats notés 3, 0, 2. L’ordre idéal est 3, 2, 0.'],
      steps: [r`\mathrm{DCG}@3=\frac{7}{\log_2 2}+\frac{0}{\log_2 3}+\frac{3}{\log_2 4}=7+0+1.5=8.5`, r`\mathrm{IDCG}@3=\frac{7}{\log_2 2}+\frac{3}{\log_2 3}+0\approx8.89`, r`\mathrm{NDCG}@3=\frac{8.5}{8.89}\approx0.96`],
      takeaway: ['The best result is in the right place, so the error at rank 2 costs little.', 'Le meilleur résultat est à la bonne place : l’erreur au rang 2 coûte donc peu.'],
    },
    means: [['How close the order is to the ideal one, the top of the list counting most.', 'À quel point l’ordre est proche de l’idéal, le haut de la liste comptant le plus.']],
    notMeans: [
      ['That the results are good: if all are mediocre and well sorted, NDCG is 1.', 'Que les résultats sont bons : s’ils sont tous médiocres mais bien triés, le NDCG vaut 1.'],
      ['That 96% of results are relevant.', 'Que 96 % des résultats sont pertinents.'],
    ],
    pitfalls: [
      ['Two gains coexist, $2^{g}-1$ and $g$. scikit-learn uses the linear gain $g$: values are not comparable.', 'Deux gains coexistent, $2^{g}-1$ et $g$. scikit-learn utilise le gain linéaire $g$ : les valeurs ne sont pas comparables.'],
      ['If no item is relevant, IDCG is 0. The convention chosen (0, 1 or exclusion) changes the average.', 'Si aucun élément n’est pertinent, l’IDCG vaut 0. La convention retenue (0, 1 ou exclusion) change la moyenne.'],
    ],
    tips: [
      ['Always state $k$, the gain and the discount.', 'Précisez toujours $k$, le gain et l’escompte.'],
      ['Compute the ideal order over all judged items, not only those returned.', 'Calculez l’ordre idéal sur tous les éléments jugés, pas seulement ceux renvoyés.'],
    ],
  },
  MRR: {
    short: r`\dfrac1{|Q|}\sum_{q\in Q}\dfrac1{\mathrm{rank}_q}`,
    formula: r`\mathrm{MRR}=\frac{1}{|Q|}\sum_{q\in Q}\frac{1}{\mathrm{rank}_q}`,
    symbols: [Q, [r`\mathrm{rank}_q`, 'rank of the first relevant result for query $q$', 'rang du premier résultat pertinent pour la requête $q$']],
    reading: [
      ['1: the right answer is always first. 0.5: for instance, always second.', '1 : la bonne réponse est toujours première. 0,5 : par exemple, toujours deuxième.'],
      ['If nothing relevant is found, the query counts as 0.', 'Si rien de pertinent n’est trouvé, la requête compte pour 0.'],
    ],
    worked: {
      setup: ['Three queries whose first right answer is at ranks 1, 4 and 2.', 'Trois requêtes dont la première bonne réponse est aux rangs 1, 4 et 2.'],
      steps: [r`\mathrm{MRR}=\frac13\left(\frac11+\frac14+\frac12\right)=\frac{1.75}{3}\approx0.58`],
      takeaway: ['Going from rank 2 to rank 1 gains 0.5; from rank 10 to rank 9, about 0.01.', 'Passer du rang 2 au rang 1 rapporte 0,5 ; du rang 10 au rang 9, environ 0,01.'],
    },
    means: [['How quickly a user looking for one answer finds it.', 'La rapidité avec laquelle un utilisateur qui cherche une réponse la trouve.']],
    notMeans: [
      ['That the average rank is $1/\\mathrm{MRR}$: here $1/0.58\\approx1.7$, while the average rank is 2.33.', 'Que le rang moyen vaut $1/\\mathrm{MRR}$ : ici $1/0.58\\approx1.7$, alors que le rang moyen est 2,33.'],
      ['That the first answer is right 58% of the time.', 'Que la première réponse est juste 58 % du temps.'],
    ],
    pitfalls: [['The score is dominated by ranks 1 and 2: it barely sees progress deeper in the list.', 'Le score est dominé par les rangs 1 et 2 : il voit à peine les progrès plus bas dans la liste.']],
    tips: [
      ['Add Hit Rate@1 and Hit Rate@k: together they are easier to explain.', 'Ajoutez le Hit Rate@1 et le Hit Rate@k : ensemble, ils s’expliquent plus facilement.'],
      ['State the cut-off (MRR@10, for example) beyond which the query counts as 0.', 'Précisez la limite (MRR@10, par exemple) au-delà de laquelle la requête compte pour 0.'],
    ],
  },
  'Hit Rate': {
    short: r`\dfrac1{|Q|}\sum_{q\in Q}\mathbf 1[\mathrm{rank}_q\le k]`,
    formula: r`\mathrm{HR}@k=\frac{1}{|Q|}\sum_{q\in Q}\mathbf 1\big[\mathrm{rank}_q\le k\big]`,
    symbols: [Q, [r`\mathrm{rank}_q`, 'rank of the first relevant result for query $q$', 'rang du premier résultat pertinent pour la requête $q$'], K, [r`\mathbf 1[\cdot]`, '1 if the condition is true, otherwise 0', '1 si la condition est vraie, sinon 0']],
    reading: [
      ['0.80 at $k=10$: 80 users out of 100 see at least one good item in their top 10.', '0,80 pour $k=10$ : 80 utilisateurs sur 100 voient au moins un bon élément dans leur top 10.'],
      ['It can only increase with $k$.', 'Il ne peut qu’augmenter avec $k$.'],
    ],
    worked: {
      steps: [r`\mathrm{HR}@10=\frac{80}{100}=0.80`],
      takeaway: ['20 users out of 100 saw nothing relevant: they are the ones to study.', '20 utilisateurs sur 100 n’ont rien vu de pertinent : ce sont eux qu’il faut étudier.'],
    },
    means: [['The probability that a list contains at least one useful item.', 'La probabilité qu’une liste contienne au moins un élément utile.']],
    notMeans: [
      ['That 80% of recommendations are good.', 'Que 80 % des recommandations sont bonnes.'],
      ['That users clicked: relevance is measured on past data.', 'Que les utilisateurs ont cliqué : la pertinence est mesurée sur des données passées.'],
    ],
    pitfalls: [['Ranking the right item against only 100 random items makes the task easier and can change the order of the models.', 'Classer le bon élément face à 100 éléments tirés au hasard seulement facilite la tâche et peut changer l’ordre des modèles.']],
    tips: [
      ['With a single relevant item per user, Hit Rate@k and Recall@k are the same thing.', 'Avec un seul élément pertinent par utilisateur, Hit Rate@k et Recall@k sont identiques.'],
      ['Compare with a list of the most popular items: it is a tough baseline.', 'Comparez à la liste des éléments les plus populaires : c’est une référence difficile à battre.'],
    ],
  },
}
