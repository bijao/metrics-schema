import type { MetricGuide } from '../../types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const K: Sym = ['k', 'number of clusters', 'nombre de clusters']
const CJ: Sym = ['C_j', 'set of points in cluster $j$', 'ensemble des points du cluster $j$']
const MU: Sym = [r`\mu_j`, 'centroid (mean) of cluster $j$', 'centroïde (moyenne) du cluster $j$']

export const CLUSTERING: Record<string, MetricGuide> = {
  Silhouette: {
    short: r`\dfrac{b-a}{\max(a,b)}`,
    formula: r`s_i=\frac{b_i-a_i}{\max(a_i,b_i)},\qquad S=\frac1n\sum_{i=1}^{n}s_i`,
    symbols: [
      ['a_i', 'mean distance from point $i$ to the other points of its cluster', 'distance moyenne du point $i$ aux autres points de son cluster'],
      ['b_i', 'mean distance from point $i$ to the nearest other cluster', 'distance moyenne du point $i$ au cluster voisin le plus proche'],
      ['S', 'mean silhouette over the $n$ points', 'silhouette moyenne sur les $n$ points'],
    ],
    reading: [
      ['Near 1: well placed. Near 0: on the border. Negative: closer to another cluster.', 'Proche de 1 : bien placé. Proche de 0 : à la frontière. Négatif : plus proche d’un autre cluster.'],
      ['Mostly useful for comparing several values of $k$ on the same data.', 'Surtout utile pour comparer plusieurs valeurs de $k$ sur les mêmes données.'],
    ],
    worked: {
      setup: ['Add a second point, on the border, with $a=2.0$ and $b=2.2$.', 'Ajoutons un second point, à la frontière, avec $a=2.0$ et $b=2.2$.'],
      steps: [r`s_1=\frac{4.0-1.0}{4.0}=0.75,\qquad s_2=\frac{2.2-2.0}{2.2}\approx0.09`, r`S=\frac{0.75+0.09}{2}\approx0.42`],
      takeaway: ['An average of 0.42 mixes a clear case and an ambiguous one: look at the distribution.', 'Une moyenne de 0,42 mélange un cas net et un cas ambigu : regardez la distribution.'],
    },
    means: [['Points are, on average, closer to their own cluster than to the neighbouring one.', 'Les points sont en moyenne plus proches de leur cluster que du cluster voisin.']],
    notMeans: [
      ['That the clusters are real or useful to the business.', 'Que les clusters sont réels ou utiles au métier.'],
      ['That 75% of points are well classified.', 'Que 75 % des points sont bien classés.'],
    ],
    pitfalls: [
      ['It is undefined for a single cluster, so it can never tell you that there is no structure.', 'Elle n’est pas définie pour un seul cluster : elle ne peut donc pas vous dire qu’il n’y a aucune structure.'],
      ['Unscaled variables distort the distances: the one with the largest unit decides.', 'Des variables non normalisées faussent les distances : celle qui a la plus grande unité décide.'],
    ],
    tips: [
      ['Draw the silhouette plot by cluster: a good average can hide a very bad cluster.', 'Tracez les silhouettes par cluster : une bonne moyenne peut cacher un très mauvais cluster.'],
      ['On large datasets, compute it on a random sample.', 'Sur de grands volumes, calculez-la sur un échantillon aléatoire.'],
    ],
  },
  'Davies–Bouldin': {
    short: r`\dfrac1k\sum_i\max_{j\neq i}\dfrac{\sigma_i+\sigma_j}{d(\mu_i,\mu_j)}`,
    formula: r`\mathrm{DB}=\frac1k\sum_{i=1}^{k}\max_{j\neq i}\frac{\sigma_i+\sigma_j}{d(\mu_i,\mu_j)}`,
    symbols: [
      K,
      [r`\sigma_i`, 'mean distance from the points of cluster $i$ to its centroid', 'distance moyenne des points du cluster $i$ à son centroïde'],
      [r`d(\mu_i,\mu_j)`, 'distance between the centroids of $i$ and $j$', 'distance entre les centroïdes de $i$ et $j$'],
    ],
    reading: [
      ['The lower the better, with a minimum of 0.', 'Plus c’est bas, mieux c’est ; le minimum est 0.'],
      ['A ratio of 1 for a pair means the two spreads added together equal the distance between centres.', 'Un rapport de 1 pour une paire signifie que la somme des deux dispersions égale la distance entre les centres.'],
    ],
    worked: {
      setup: ['Two clusters with spreads 1.0 and 1.5, whose centres are 5 apart. Then bring the centres to 2.5.', 'Deux clusters de dispersions 1,0 et 1,5, dont les centres sont à 5 l’un de l’autre. On rapproche ensuite les centres à 2,5.'],
      steps: [r`\mathrm{DB}=\frac{1.0+1.5}{5}=0.50`, r`\mathrm{DB}'=\frac{1.0+1.5}{2.5}=1.00`],
      takeaway: ['Halving the distance between centres doubles the index.', 'Diviser par deux la distance entre les centres double l’indice.'],
    },
    means: [['On average, how much each cluster is confused with its most troublesome neighbour.', 'En moyenne, à quel point chaque cluster se confond avec son voisin le plus gênant.']],
    notMeans: [
      ['An error rate: no true label is used.', 'Un taux d’erreur : aucune vraie étiquette n’est utilisée.'],
      ['That a low score proves the right number of clusters.', 'Qu’un score bas prouve le bon nombre de clusters.'],
    ],
    pitfalls: [['Clusters reduced to a single point have zero spread and can lower the index artificially.', 'Des clusters réduits à un seul point ont une dispersion nulle et peuvent faire baisser l’indice artificiellement.']],
    tips: [
      ['Compare it with the silhouette: if they disagree on $k$, look at the data in projection.', 'Croisez-le avec la silhouette : s’ils ne donnent pas le même $k$, regardez les données en projection.'],
      ['Identify the pair that gives each maximum: those are the clusters to merge or review.', 'Repérez la paire qui donne chaque maximum : ce sont les clusters à fusionner ou à revoir.'],
    ],
  },
  'Calinski–Harabasz': {
    short: r`\dfrac{B/(k-1)}{W/(n-k)}`,
    formula: r`\mathrm{CH}=\frac{B/(k-1)}{W/(n-k)},\qquad B=\sum_{j=1}^{k}n_j\lVert\mu_j-\mu\rVert^2,\qquad W=\sum_{j=1}^{k}\sum_{x\in C_j}\lVert x-\mu_j\rVert^2`,
    symbols: [
      ['B', 'between-cluster dispersion', 'dispersion inter-clusters'],
      ['W', 'within-cluster dispersion (the inertia)', 'dispersion intra-cluster (l’inertie)'],
      ['n,\\;n_j', 'total number of points, and number in cluster $j$', 'nombre total de points, et nombre dans le cluster $j$'],
      K, CJ, MU,
      [r`\mu`, 'centroid of all the data', 'centroïde de toutes les données'],
    ],
    reading: [
      ['The higher the better, but the value alone means nothing: look for the peak as $k$ varies.', 'Plus c’est haut, mieux c’est, mais la valeur seule ne dit rien : cherchez le pic quand $k$ varie.'],
    ],
    worked: {
      setup: ['Six points on a line: {1, 2, 3} and {9, 10, 11}. The centres are 2 and 10, the overall mean is 6.', 'Six points sur une droite : {1, 2, 3} et {9, 10, 11}. Les centres sont 2 et 10, la moyenne générale est 6.'],
      steps: [r`B=3\times(2-6)^2+3\times(10-6)^2=96,\qquad W=2+2=4`, r`\mathrm{CH}=\frac{96/(2-1)}{4/(6-2)}=\frac{96}{1}=96`],
      takeaway: ['With centres twice as far apart, $B$ and the score would be multiplied by 4.', 'Avec des centres deux fois plus éloignés, $B$ et le score seraient multipliés par 4.'],
    },
    means: [['The clusters are far apart relative to their internal spread.', 'Les clusters sont éloignés par rapport à leur dispersion interne.']],
    notMeans: [
      ['A significance test: despite its F-statistic form, the clusters were built to maximise this kind of ratio.', 'Un test de significativité : malgré sa forme de statistique F, les clusters ont été construits pour maximiser ce type de rapport.'],
      ['That 96 is “good”: there is no universal threshold.', 'Que 96 est « bon » : il n’existe pas de seuil universel.'],
    ],
    pitfalls: [['If the score only rises with $k$, there is no clear peak: do not force a conclusion.', 'Si le score ne fait que monter avec $k$, il n’y a pas de pic net : ne forcez pas la conclusion.']],
    tips: [
      ['Fast to compute: use it to sort out many values of $k$, then refine with the silhouette.', 'Rapide à calculer : servez-vous-en pour trier de nombreuses valeurs de $k$, puis affinez avec la silhouette.'],
      ['Standardise the variables before computing it.', 'Standardisez les variables avant de le calculer.'],
    ],
  },
  Inertia: {
    short: r`\sum_j\sum_{x\in C_j}\lVert x-\mu_j\rVert^2`,
    formula: r`W=\sum_{j=1}^{k}\sum_{x\in C_j}\lVert x-\mu_j\rVert^2`,
    symbols: [K, CJ, MU, [r`\lVert\cdot\rVert`, 'Euclidean distance', 'distance euclidienne']],
    reading: [
      ['Lower means more compact, at equal $k$ only.', 'Plus bas signifie plus compact, à $k$ égal seulement.'],
      ['The unit is squared and depends on the scale of the variables.', 'L’unité est au carré et dépend de l’échelle des variables.'],
    ],
    worked: {
      setup: ['The six points {1, 2, 3} and {9, 10, 11}, with one cluster, then two, then three.', 'Les six points {1, 2, 3} et {9, 10, 11}, avec un cluster, puis deux, puis trois.'],
      steps: [r`W_{1}=5^2+4^2+3^2+3^2+4^2+5^2=100`, r`W_{2}=(1+0+1)+(1+0+1)=4,\qquad W_{3}=2+0.5+0=2.5`],
      takeaway: ['From 100 to 4, then only to 2.5: the elbow is at $k=2$.', 'De 100 à 4, puis seulement à 2,5 : le coude est à $k=2$.'],
    },
    means: [['How much information is lost by replacing each point with the centre of its cluster.', 'Ce que l’on perd en remplaçant chaque point par le centre de son cluster.']],
    notMeans: [
      ['That a lower inertia with a larger $k$ is a better clustering.', 'Qu’une inertie plus basse avec un $k$ plus grand est un meilleur partitionnement.'],
      ['That the clusters are separated.', 'Que les clusters sont séparés.'],
    ],
    pitfalls: [
      ['k-means can stop at a local minimum: two runs can give different inertias.', 'k-means peut s’arrêter sur un minimum local : deux exécutions peuvent donner des inerties différentes.'],
      ['The elbow is often ambiguous, and its look depends on the scale of the chart.', 'Le coude est souvent ambigu et son apparence dépend de l’échelle du graphique.'],
    ],
    tips: [
      ['Run k-means++ several times and keep the lowest inertia.', 'Lancez k-means++ plusieurs fois et gardez l’inertie la plus basse.'],
      ['Compare with the inertia of data without structure: that is the idea of the gap statistic.', 'Comparez à l’inertie de données sans structure : c’est l’idée de la statistique gap.'],
    ],
  },
  'Adjusted Rand Index': {
    short: r`\dfrac{\mathrm{RI}-\mathbb E[\mathrm{RI}]}{\max(\mathrm{RI})-\mathbb E[\mathrm{RI}]}`,
    formula: r`\mathrm{ARI}=\frac{\sum_{ij}\binom{n_{ij}}2-E}{\frac12\Big[\sum_i\binom{a_i}2+\sum_j\binom{b_j}2\Big]-E},\qquad E=\frac{\sum_i\binom{a_i}2\sum_j\binom{b_j}2}{\binom n2}`,
    symbols: [
      ['n_{ij}', 'points in true class $i$ and in cluster $j$', 'points de la classe réelle $i$ et du cluster $j$'],
      ['a_i,\\;b_j', 'sizes of class $i$ and cluster $j$', 'tailles de la classe $i$ et du cluster $j$'],
      [r`\binom{m}{2}`, 'number of pairs among $m$ points, $m(m-1)/2$', 'nombre de paires parmi $m$ points, $m(m-1)/2$'],
      ['E', 'value expected by chance', 'valeur attendue par hasard'],
      [r`\mathrm{RI}`, 'on the card: Rand index, share of pairs treated the same way', 'sur la carte : indice de Rand, part des paires traitées de la même façon'],
    ],
    reading: [
      ['1: identical partitions. About 0: no better than chance. Negative: worse than chance.', '1 : partitions identiques. Environ 0 : pas mieux que le hasard. Négatif : pire que le hasard.'],
    ],
    worked: {
      setup: ['Six points, true classes {A, A, A, B, B, B}, clusters {1, 1, 2, 2, 2, 2}. The non-zero counts are 2, 1 and 3.', 'Six points, classes réelles {A, A, A, B, B, B}, clusters {1, 1, 2, 2, 2, 2}. Les effectifs non nuls sont 2, 1 et 3.'],
      steps: [r`\sum_{ij}\binom{n_{ij}}2=1+0+3=4,\qquad \sum_i\binom{a_i}2=3+3=6,\qquad \sum_j\binom{b_j}2=1+6=7`, r`E=\frac{6\times7}{15}=2.8`, r`\mathrm{ARI}=\frac{4-2.8}{\frac12(6+7)-2.8}=\frac{1.2}{3.7}\approx0.32`],
      takeaway: ['The unadjusted Rand index is 10/15 ≈ 0.67: part of that agreement was due to chance.', 'L’indice de Rand non ajusté vaut 10/15 ≈ 0,67 : une partie de cet accord venait du hasard.'],
    },
    means: [['Pairs of points are grouped or separated as in the reference, beyond chance.', 'Les paires de points sont réunies ou séparées comme dans la référence, au-delà du hasard.']],
    notMeans: [
      ['That 32% of points are in the right cluster.', 'Que 32 % des points sont dans le bon cluster.'],
      ['That a low score means bad clusters: they may describe another valid structure.', 'Qu’un score bas signifie de mauvais clusters : ils décrivent peut-être une autre structure valable.'],
    ],
    pitfalls: [['Large clusters dominate, because the number of pairs grows with the square of the size.', 'Les grands clusters dominent, car le nombre de paires croît avec le carré de la taille.']],
    tips: [
      ['Without labels, compute the ARI between two runs with different seeds: a low value signals instability.', 'Sans étiquettes, calculez l’ARI entre deux exécutions de graines différentes : une valeur basse signale une instabilité.'],
      ['No need to align cluster numbers: the ARI does not depend on them.', 'Inutile d’aligner les numéros de clusters : l’ARI n’en dépend pas.'],
    ],
  },
  NMI: {
    short: r`\dfrac{2\,I(U;V)}{H(U)+H(V)}`,
    formula: r`\mathrm{NMI}=\frac{I(U;V)}{\frac12\big[H(U)+H(V)\big]},\qquad I(U;V)=\sum_{u,v}p(u,v)\ln\frac{p(u,v)}{p(u)\,p(v)}`,
    symbols: [
      ['U,\\;V', 'true classes and clusters', 'classes réelles et clusters'],
      ['I(U;V)', 'mutual information', 'information mutuelle'],
      [r`H(U)`, 'entropy, $-\\sum_u p(u)\\ln p(u)$', 'entropie, $-\\sum_u p(u)\\ln p(u)$'],
      ['p(u,v)', 'share of points in class $u$ and cluster $v$', 'part des points de la classe $u$ et du cluster $v$'],
    ],
    reading: [
      ['0: knowing the cluster says nothing about the class. 1: each determines the other.', '0 : connaître le cluster n’apprend rien sur la classe. 1 : chacun détermine l’autre.'],
      ['Unlike the ARI, a random clustering generally gives a value above 0.', 'Contrairement à l’ARI, un partitionnement au hasard donne en général une valeur supérieure à 0.'],
    ],
    worked: {
      setup: ['Same data as for the ARI: classes {A, A, A, B, B, B}, clusters {1, 1, 2, 2, 2, 2}.', 'Mêmes données que pour l’ARI : classes {A, A, A, B, B, B}, clusters {1, 1, 2, 2, 2, 2}.'],
      steps: [
        r`I=\tfrac26\ln2+\tfrac16\ln\tfrac12+\tfrac36\ln\tfrac32\approx0.318`,
        r`H(U)=\ln2\approx0.693,\qquad H(V)=-\tfrac13\ln\tfrac13-\tfrac23\ln\tfrac23\approx0.637`,
        r`\mathrm{NMI}=\frac{0.318}{\frac12(0.693+0.637)}\approx0.48`,
      ],
      takeaway: ['0.48 against an ARI of 0.32 on the same data: the two scales are not interchangeable.', '0,48 contre un ARI de 0,32 sur les mêmes données : les deux échelles ne sont pas interchangeables.'],
    },
    means: [['The information shared by the two groupings, relative to their average information content.', 'L’information partagée par les deux regroupements, rapportée à leur contenu moyen en information.']],
    notMeans: [
      ['A share of well-classified points.', 'Une part de points bien classés.'],
      ['That a small positive value is a real signal: check it against chance.', 'Qu’une petite valeur positive est un vrai signal : comparez-la au hasard.'],
    ],
    pitfalls: [['Several normalisations exist (arithmetic or geometric mean, max, min). Two papers may not compute the same NMI.', 'Il existe plusieurs normalisations (moyenne arithmétique ou géométrique, max, min). Deux articles peuvent ne pas calculer la même NMI.']],
    tips: [
      ['State the normalisation; this page uses the arithmetic mean, the scikit-learn default.', 'Indiquez la normalisation ; cette fiche utilise la moyenne arithmétique, le choix par défaut de scikit-learn.'],
      ['Shuffle the labels a few times to see the level obtained by chance.', 'Mélangez les étiquettes quelques fois pour voir le niveau obtenu par hasard.'],
    ],
  },
}
