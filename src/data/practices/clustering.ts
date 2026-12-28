import type { MetricPractices, Source } from '../../types'

const lenssen2022: Source = {
  title: 'Lenssen & Schubert, Clustering by Direct Optimization of the Medoid Silhouette (SISAP 2022)',
  url: 'https://arxiv.org/abs/2209.12553',
  checked: '2026-12',
}
const gagolewski2021: Source = {
  title: 'Gagolewski et al., Are Cluster Validity Measures (In)valid? (Information Sciences 2021)',
  url: 'https://arxiv.org/abs/2208.01261',
  checked: '2026-12',
}
const schubert2023: Source = {
  title: 'Schubert, Stop using the elbow criterion for k-means and how to choose the number of clusters instead (SIGKDD Explorations 2023)',
  url: 'https://arxiv.org/abs/2212.12189',
  checked: '2026-12',
}
const arthur2007: Source = {
  title: 'Arthur & Vassilvitskii, k-means++: The Advantages of Careful Seeding (SODA 2007)',
  url: 'https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf',
  checked: '2026-12',
}
const sieranoja2020: Source = {
  title: 'Sieranoja, Clustering with kNN graph and k-means (PhD thesis, University of Eastern Finland 2020)',
  url: 'https://erepo.uef.fi/bitstream/handle/123456789/23815/urn_isbn_978-952-61-3645-5.pdf',
  checked: '2026-12',
}
const celebi2013: Source = {
  title: 'Celebi et al., A Comparative Study of Efficient Initialization Methods for the K-Means Clustering Algorithm (Expert Systems with Applications 2013)',
  url: 'https://arxiv.org/abs/1209.1960',
  checked: '2026-12',
}
const telgarsky2010: Source = {
  title: 'Telgarsky & Vattani, Hartigan’s Method: k-means Clustering without Voronoi (AISTATS 2010)',
  url: 'https://proceedings.mlr.press/v9/telgarsky10a/telgarsky10a.pdf',
  checked: '2026-12',
}
const slonim2013: Source = {
  title: 'Slonim et al., Hartigan’s K-Means Versus Lloyd’s K-Means – Is It Time for a Change? (IJCAI 2013)',
  url: 'https://www.ijcai.org/Proceedings/13/Papers/249.pdf',
  checked: '2026-12',
}
const herrmann2022: Source = {
  title: 'Herrmann et al., Enhancing cluster analysis via topological manifold learning (arXiv 2022)',
  url: 'https://arxiv.org/abs/2207.00510',
  checked: '2026-12',
}
const umapDocs: Source = {
  title: 'UMAP documentation, Using UMAP for Clustering',
  url: 'https://umap-learn.readthedocs.io/en/latest/clustering.html',
  checked: '2026-12',
}
const romano2016: Source = {
  title: 'Romano et al., Adjusting for Chance Clustering Comparison Measures (JMLR 2016)',
  url: 'https://jmlr.org/papers/volume17/15-627/15-627.pdf',
  checked: '2026-12',
}
const gates2017: Source = {
  title: 'Gates & Ahn, The Impact of Random Models on Clustering Similarity (JMLR 2017)',
  url: 'https://www.jmlr.org/papers/volume18/17-039/17-039.pdf',
  checked: '2026-12',
}
const mcconville2019: Source = {
  title: 'McConville et al., N2D: (Not Too) Deep Clustering via Clustering the Local Manifold of an Autoencoded Embedding (arXiv 2019)',
  url: 'https://arxiv.org/abs/1908.05968',
  checked: '2026-12',
}
const strehl2002: Source = {
  title: 'Strehl & Ghosh, Cluster Ensembles – A Knowledge Reuse Framework for Combining Multiple Partitions (JMLR 2002)',
  url: 'https://jmlr.org/papers/volume3/strehl02a/strehl02a.pdf',
  checked: '2026-12',
}
const vinh2010: Source = {
  title: 'Vinh et al., Information Theoretic Measures for Clusterings Comparison: Variants, Properties, Normalization and Correction for Chance (JMLR 2010)',
  url: 'https://jmlr.org/papers/volume11/vinh10a/vinh10a.pdf',
  checked: '2026-12',
}

export const CLUSTERING: Record<string, MetricPractices> = {
  silhouette: {
    kind: 'improve',
    items: [
      {
        action: [
          'If the silhouette is your criterion, optimise it directly with a medoid method (each cluster represented by one of its points), such as PAMSIL or FasterMSC.',
          'Si la silhouette est votre critère, optimisez-la directement avec une méthode à médoïdes (chaque cluster est représenté par un de ses points), comme PAMSIL ou FasterMSC.',
        ],
        finding: [
          'On two single-cell gene expression datasets, PAMSIL raised the mean silhouette from 0.64 to 0.66 and from 0.82 to 0.84 compared with the usual PAM. FasterMSC, much faster, optimises a close variant and reached 0.65 and 0.83.',
          'Sur deux jeux d’expression génétique de cellules, PAMSIL a fait passer la silhouette moyenne de 0,64 à 0,66 et de 0,82 à 0,84 par rapport à la méthode PAM usuelle. FasterMSC, bien plus rapide, optimise une variante proche et a atteint 0,65 et 0,83.',
        ],
        limit: [
          'The gains are small. PAMSIL is very slow: about 12 seconds against 0.02 for PAM on the smaller dataset. A higher silhouette does not prove that the clusters are the right ones.',
          'Les gains sont faibles. PAMSIL est très lent : environ 12 secondes contre 0,02 pour PAM sur le plus petit jeu. Une silhouette plus haute ne prouve pas que les clusters sont les bons.',
        ],
        evidence: 'study',
        sources: [lenssen2022],
      },
      {
        action: [
          'Do not choose between algorithms on the silhouette alone: also test a Gaussian mixture or a neighbour-graph method, and have some of the clusters checked by an expert.',
          'Ne départagez pas des algorithmes sur la seule silhouette : testez aussi un mélange gaussien ou une méthode à graphe de voisins, et faites vérifier des clusters par un expert.',
        ],
        finding: [
          'On 62 benchmark datasets with the number of clusters given, the partitions with the highest silhouette found agreed poorly with the expert ones: mean adjusted Rand index of 0.44, against 0.63 for Gaussian mixtures.',
          'Sur 62 jeux de référence, à nombre de clusters imposé, les partitions de plus haute silhouette trouvées concordaient mal avec celles des experts : indice de Rand ajusté moyen de 0,44, contre 0,63 pour des mélanges gaussiens.',
        ],
        limit: [
          'This concerns comparisons at a fixed number of clusters. The authors do not rule out using such indices to choose that number.',
          'Ce constat porte sur des comparaisons à nombre de clusters fixé. Les auteurs n’excluent pas d’utiliser ces indices pour choisir ce nombre.',
        ],
        evidence: 'study',
        sources: [gagolewski2021],
      },
    ],
  },
  daviesbouldin: {
    kind: 'measure',
    items: [
      {
        action: [
          'Always show the size of each cluster next to the index, and reject solutions made of one huge cluster and a few tiny ones.',
          'Affichez toujours la taille de chaque cluster à côté de l’indice, et écartez les solutions faites d’un énorme cluster et de quelques clusters minuscules.',
        ],
        finding: [
          'When the index was optimised directly on 62 benchmark datasets, the partitions were extremely unequal (median Gini index of sizes 0.95, where 0 means equal sizes). Their mean adjusted Rand index against expert labels was only 0.31.',
          'Quand l’indice a été optimisé directement sur 62 jeux de référence, les partitions étaient très inégales (indice de Gini médian des tailles de 0,95, où 0 signifie des tailles égales). Leur indice de Rand ajusté moyen face aux experts n’était que de 0,31.',
        ],
        limit: [
          'Some data really do contain rare groups: unequal sizes are a warning, not proof of an error. The authors note that size balance does not reliably predict quality.',
          'Certaines données contiennent vraiment des groupes rares : des tailles inégales sont une alerte, pas la preuve d’une erreur. Les auteurs notent que l’équilibre des tailles ne prédit pas la qualité de façon fiable.',
        ],
        evidence: 'study',
        sources: [gagolewski2021],
      },
      {
        action: [
          'Before trusting the number of clusters it suggests, repeat the search with a much larger maximum $k$, and run it on simulated data without structure.',
          'Avant de croire le nombre de clusters qu’il suggère, refaites la recherche avec un $k$ maximal bien plus grand, et appliquez-la à des données simulées sans structure.',
        ],
        finding: [
          'On toy data drawn from a single normal distribution, so with no groups, the index chose 10 clusters when up to 10 were tried, and 22 when up to 25 were tried. It did find the 3 clusters of the two simplest datasets.',
          'Sur des données simulées tirées d’une seule loi normale, donc sans groupes, l’indice a choisi 10 clusters avec un maximum de 10, et 22 avec un maximum de 25. Il a bien retrouvé les 3 clusters des deux jeux les plus simples.',
        ],
        limit: [
          'This was measured on five simulated datasets clustered with k-means. A stable answer is reassuring but does not prove that the clusters exist.',
          'Cela a été mesuré sur cinq jeux simulés, partitionnés avec k-means. Une réponse stable rassure, mais ne prouve pas que les clusters existent.',
        ],
        evidence: 'study',
        sources: [schubert2023],
      },
    ],
  },
  calinskiharabasz: {
    kind: 'improve',
    items: [
      {
        action: [
          'At a fixed number of clusters, raise it by minimising the within-cluster variance: run k-means from many starting points and keep the best run.',
          'À nombre de clusters fixé, augmentez-le en minimisant la variance intra-cluster : lancez k-means depuis de nombreux points de départ et gardez le meilleur essai.',
        ],
        finding: [
          'The total variance of the data is constant. At fixed $k$, minimising the within-cluster variance is therefore the same problem as maximising this index: it is the objective of k-means and of Ward’s method.',
          'La variance totale des données est constante. À $k$ fixé, minimiser la variance intra-cluster revient donc à maximiser cet indice : c’est l’objectif de k-means et de la méthode de Ward.',
        ],
        limit: [
          'A high index does not guarantee useful clusters: on 62 benchmark datasets, the partitions that maximised it had a mean adjusted Rand index of 0.49 against expert labels.',
          'Un indice élevé ne garantit pas des clusters utiles : sur 62 jeux de référence, les partitions qui le maximisaient avaient un indice de Rand ajusté moyen de 0,49 face aux étiquettes d’experts.',
        ],
        evidence: 'theory',
        sources: [gagolewski2021],
      },
      {
        action: [
          'Before keeping the $k$ at the peak, check that $k=1$ is not a better answer, for example with the Bayesian information criterion (BIC), which penalises extra clusters.',
          'Avant de garder le $k$ du pic, vérifiez que $k=1$ n’est pas une meilleure réponse, par exemple avec le critère d’information bayésien (BIC), qui pénalise les clusters en trop.',
        ],
        finding: [
          'On simulated data, the index found the true number in the three datasets with clusters (3, 3 and 25). On two datasets without any, it still proposed 4 to 20 clusters, whereas a corrected version of the BIC answered 1.',
          'Sur des données simulées, l’indice a retrouvé le bon nombre dans les trois jeux avec clusters (3, 3 et 25). Sur deux jeux sans aucun cluster, il en proposait quand même de 4 à 20, alors qu’une version corrigée du BIC répondait 1.',
        ],
        limit: [
          'These are five toy datasets. Not all versions of the BIC are equal: the uncorrected one proposed up to 25 clusters on uniform data.',
          'Il ne s’agit que de cinq jeux simulés. Toutes les versions du BIC ne se valent pas : la version non corrigée proposait jusqu’à 25 clusters sur des données uniformes.',
        ],
        evidence: 'study',
        sources: [schubert2023],
      },
    ],
  },
  inertia: {
    kind: 'improve',
    items: [
      {
        action: [
          'Start k-means from well spread centres (k-means++ or furthest point), repeat with different random draws, and keep the run with the lowest inertia.',
          'Démarrez k-means avec des centres bien écartés (k-means++ ou point le plus éloigné), répétez avec des tirages différents, et gardez l’essai d’inertie la plus basse.',
        ],
        finding: [
          'k-means++ gave an inertia at least 10% lower than random starts on real data. In another benchmark, k-means misplaced about 15% of clusters; furthest-point starts reduced this to 6%, and to 1% with 100 repeats.',
          'k-means++ a donné une inertie au moins 10 % plus basse qu’un départ aléatoire sur des données réelles. Dans un autre banc d’essai, k-means se trompait sur environ 15 % des clusters ; le départ au point le plus éloigné ramène ce taux à 6 %, et à 1 % avec 100 essais.',
        ],
        limit: [
          'Studies disagree on the best start: a third one ranks furthest point among the poor ones and prefers a greedy k-means++. None of them fixes a badly chosen $k$.',
          'Les études divergent sur le meilleur départ : une troisième classe le point le plus éloigné parmi les mauvais et préfère un k-means++ glouton. Aucun ne corrige un $k$ mal choisi.',
        ],
        evidence: 'replicated',
        sources: [arthur2007, sieranoja2020, celebi2013],
      },
      {
        action: [
          'Use Hartigan’s algorithm, which moves one point at a time while counting the shift of the centres, instead of the usual Lloyd algorithm.',
          'Utilisez l’algorithme de Hartigan, qui déplace un point à la fois en tenant compte du mouvement des centres, à la place de l’algorithme usuel de Lloyd.',
        ],
        finding: [
          'It is proved that each of its stopping points is also one for Lloyd, but not the reverse. One study measured an inertia about 5 to 10% lower on average; another found a lower cost on all 12 real datasets, usually by less than 3%.',
          'Il est prouvé que chacun de ses points d’arrêt en est aussi un pour Lloyd, mais pas l’inverse. Une étude a mesuré une inertie plus basse d’environ 5 à 10 % en moyenne ; une autre, un coût plus bas sur 12 jeux réels sur 12, le plus souvent de moins de 3 %.',
        ],
        limit: [
          'The gain is smaller after a k-means++ start, and it grows with the number of clusters. The algorithm can still stop at a local minimum.',
          'Le gain est plus faible après un départ k-means++, et il augmente avec le nombre de clusters. L’algorithme peut toujours s’arrêter sur un minimum local.',
        ],
        evidence: 'replicated',
        sources: [telgarsky2010, slonim2013],
      },
      {
        action: [
          'Do not read the number of clusters from the elbow of the curve: use a defined criterion, such as Calinski–Harabasz, the BIC or the gap statistic.',
          'Ne lisez pas le nombre de clusters sur le coude de la courbe : utilisez un critère défini, comme Calinski–Harabasz, le BIC ou la statistique gap.',
        ],
        finding: [
          'On simulated data, every elbow detection method tested failed on a dataset with 25 clusters and on uniform data without clusters. Calinski–Harabasz and the BIC found the 25 clusters when up to 50 were tried.',
          'Sur des données simulées, toutes les méthodes de détection du coude testées ont échoué sur un jeu de 25 clusters et sur des données uniformes sans cluster. Calinski–Harabasz et le BIC ont retrouvé les 25 clusters avec un maximum de 50.',
        ],
        limit: [
          'These are toy datasets, and the alternatives also fail: on uniform data, the gap statistic saw 14 to 21 clusters. The author stresses that preparing the data matters more.',
          'Ce sont des jeux simulés, et les autres critères échouent aussi : sur des données uniformes, la statistique gap voyait de 14 à 21 clusters. L’auteur insiste davantage sur la préparation des données.',
        ],
        evidence: 'study',
        sources: [schubert2023],
      },
    ],
  },
  'adjusted-rand-index': {
    kind: 'improve',
    items: [
      {
        action: [
          'With a density method such as DBSCAN, first project the data into a few dimensions with UMAP, which keeps neighbouring points together, then cluster the projection.',
          'Avec une méthode par densité comme DBSCAN, projetez d’abord les données en quelques dimensions avec UMAP, qui garde ensemble les points voisins, puis partitionnez la projection.',
        ],
        finding: [
          'On real datasets, the best ARI of DBSCAN rose from 0.58 to 0.86 for handwritten digits (Pendigits) and from 0.00 to 0.90 for MNIST, with 3 dimensions and 10 neighbours.',
          'Sur des jeux réels, le meilleur ARI de DBSCAN est passé de 0,58 à 0,86 pour des chiffres manuscrits (Pendigits) et de 0,00 à 0,90 pour MNIST, avec 3 dimensions et 10 voisins.',
        ],
        limit: [
          'These are best values, with the DBSCAN radius chosen using the labels. The ARI fell when clusters overlap strongly or are a few outliers. UMAP can also split a real cluster.',
          'Ce sont des valeurs maximales, le rayon de DBSCAN étant choisi grâce aux étiquettes. L’ARI a baissé quand les clusters se chevauchent fortement ou se réduisent à quelques points isolés. UMAP peut aussi couper un vrai cluster.',
        ],
        evidence: 'study',
        sources: [herrmann2022, umapDocs],
      },
      {
        action: [
          'Keep the ARI when the reference classes are large and of similar size; if they are very unequal with small classes, report the AMI (adjusted mutual information) instead.',
          'Gardez l’ARI quand les classes de référence sont grandes et de tailles proches ; si elles sont très inégales avec de petites classes, donnez plutôt l’AMI (information mutuelle ajustée).',
        ],
        finding: [
          'ARI and AMI belong to the same mathematical family. Its analysis shows that the AMI favours solutions with pure clusters, which matters for small classes, whereas the ARI favours balanced solutions.',
          'L’ARI et l’AMI appartiennent à la même famille mathématique. Son analyse montre que l’AMI favorise les solutions aux clusters purs, ce qui compte pour les petites classes, alors que l’ARI favorise les solutions équilibrées.',
        ],
        limit: [
          'It is a guideline drawn from theory and small examples, not a numerical threshold. Choose the index before seeing the results.',
          'C’est un repère tiré de la théorie et de petits exemples, pas un seuil chiffré. Choisissez l’indice avant de voir les résultats.',
        ],
        evidence: 'theory',
        sources: [romano2016],
      },
      {
        action: [
          'If your algorithm fixes only the number of clusters, as k-means does, check your conclusions with an ARI whose chance level is also computed at a fixed number of clusters.',
          'Si votre algorithme ne fixe que le nombre de clusters, comme k-means, vérifiez vos conclusions avec un ARI dont le niveau du hasard est lui aussi calculé à nombre de clusters fixé.',
        ],
        finding: [
          'The usual ARI assumes that cluster sizes are fixed. On 35 gene expression studies, 7 clusterings judged better than chance by the usual ARI were worse than chance with the other calculation, and 3 changed the other way.',
          'L’ARI usuel suppose les tailles des clusters fixées. Sur 35 études d’expression génétique, 7 partitions jugées meilleures que le hasard par l’ARI usuel étaient pires avec l’autre calcul, et 3 changeaient dans l’autre sens.',
        ],
        limit: [
          'This variant is not the usual ARI: the two values must not be mixed in one table. The authors do not claim that one chance model is always better.',
          'Cette variante n’est pas l’ARI usuel : ne mélangez pas les deux valeurs dans un même tableau. Les auteurs n’affirment pas qu’un modèle du hasard soit toujours meilleur.',
        ],
        evidence: 'study',
        sources: [gates2017],
      },
    ],
  },
  nmi: {
    kind: 'improve',
    items: [
      {
        action: [
          'For images or other data with many variables, reduce the dimension with UMAP, which preserves neighbourhoods, before applying the clustering algorithm.',
          'Pour des images ou d’autres données à nombreuses variables, réduisez la dimension avec UMAP, qui préserve les voisinages, avant d’appliquer l’algorithme de clustering.',
        ],
        finding: [
          'With a Gaussian mixture, NMI rose from 0.33 to 0.88 on MNIST and from 0.54 to 0.85 on USPS (handwritten digits). Another team, taking the best DBSCAN setting each time, went from 0.70 to 0.85 on Pendigits.',
          'Avec un mélange gaussien, la NMI est passée de 0,33 à 0,88 sur MNIST et de 0,54 à 0,85 sur USPS (chiffres manuscrits). Une autre équipe, avec le meilleur réglage de DBSCAN chaque fois, est passée de 0,70 à 0,85 sur Pendigits.',
        ],
        limit: [
          'The gain varies: only 0.65 to 0.70 on movement sensor data. UMAP does not fully preserve density and can create false splits, so check the clusters on the original variables.',
          'Le gain varie : seulement de 0,65 à 0,70 sur des données de capteurs de mouvement. UMAP ne conserve pas entièrement la densité et peut créer de fausses coupures : vérifiez les clusters sur les variables d’origine.',
        ],
        evidence: 'replicated',
        sources: [mcconville2019, herrmann2022, umapDocs],
      },
      {
        action: [
          'When you do not know which algorithm suits your data, combine several clusterings into a consensus: the one that shares the most information with all of them.',
          'Quand vous ignorez quel algorithme convient à vos données, combinez plusieurs partitions en un consensus : celle qui partage le plus d’information avec toutes les autres.',
        ],
        finding: [
          'Combining 10 algorithms gave a mean NMI of 0.85 against 0.57 for the average single algorithm on simulated data, and 0.38 against 0.33 on Yahoo news pages (800 items each).',
          'Combiner 10 algorithmes a donné une NMI moyenne de 0,85 contre 0,57 pour un algorithme moyen sur des données simulées, et de 0,38 contre 0,33 sur des pages d’actualité Yahoo (800 éléments chaque fois).',
        ],
        limit: [
          'The consensus beats the average algorithm, not always the best one: on the Yahoo pages it stayed slightly below the best group of methods.',
          'Le consensus bat l’algorithme moyen, pas toujours le meilleur : sur les pages Yahoo, il restait un peu en dessous du meilleur groupe de méthodes.',
        ],
        evidence: 'study',
        sources: [strehl2002],
      },
      {
        action: [
          'Report the adjusted version (AMI) as soon as you compare different numbers of clusters with few points per cluster, and give the number of points per cluster.',
          'Donnez la version ajustée (AMI) dès que vous comparez des nombres de clusters différents avec peu de points par cluster, et indiquez le nombre de points par cluster.',
        ],
        finding: [
          'In simulations, the mean NMI between purely random clusterings increases with the number of clusters, and more so when there are few points per cluster. An index corrected for chance stays close to 0.',
          'En simulation, la NMI moyenne entre des partitions purement aléatoires augmente avec le nombre de clusters, surtout quand il y a peu de points par cluster. Un indice corrigé du hasard reste proche de 0.',
        ],
        limit: [
          'With many points per cluster, the chance level of NMI is already close to 0 and the correction changes little.',
          'Avec beaucoup de points par cluster, le niveau de la NMI dû au hasard est déjà proche de 0 et la correction change peu de chose.',
        ],
        evidence: 'study',
        sources: [vinh2010],
      },
    ],
  },
}
