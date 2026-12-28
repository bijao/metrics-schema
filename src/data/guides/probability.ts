import type { MetricGuide } from '../../types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const PX: Sym = ['p(x)', 'true or reference probability of $x$', 'probabilité réelle ou de référence de $x$']
const QX: Sym = ['q(x)', 'probability predicted by the model', 'probabilité prédite par le modèle']

export const PROBABILITY: Record<string, MetricGuide> = {
  'Brier Score': {
    short: r`\dfrac1n\sum_i(\hat p_i-y_i)^2`,
    formula: r`\mathrm{BS}=\frac1n\sum_{i=1}^{n}(\hat p_i-y_i)^2`,
    symbols: [['n', 'number of forecasts', 'nombre de prévisions'], [r`\hat p_i`, 'predicted probability of the event', 'probabilité prédite de l’événement'], ['y_i', '1 if the event occurs, otherwise 0', '1 si l’événement se produit, sinon 0']],
    reading: [
      ['0 is perfect. Always answering 0.5 gives 0.25.', '0 est parfait. Répondre toujours 0,5 donne 0,25.'],
      ['The right baseline is to always predict the prevalence $\\pi$, which gives $\\pi(1-\\pi)$: 0.0099 for a 1% event.', 'La bonne référence consiste à prédire toujours la prévalence $\\pi$, ce qui donne $\\pi(1-\\pi)$ : 0,0099 pour un événement à 1 %.'],
    ],
    worked: {
      setup: ['Three forecasts: 0.9 (occurs), 0.2 (does not occur), 0.6 (occurs).', 'Trois prévisions : 0,9 (se produit), 0,2 (ne se produit pas), 0,6 (se produit).'],
      steps: [r`\mathrm{BS}=\frac{(0.9-1)^2+(0.2-0)^2+(0.6-1)^2}{3}=\frac{0.01+0.04+0.16}{3}=0.07`],
      takeaway: ['The hesitant forecast at 0.6 costs more than the other two combined.', 'La prévision hésitante à 0,6 coûte plus que les deux autres réunies.'],
    },
    means: [['The squared gap between announced probabilities and what happened; it is lowest on average when you state your true probability.', 'L’écart quadratique entre les probabilités annoncées et la réalité ; il est minimal en moyenne quand on annonce sa vraie probabilité.']],
    notMeans: [
      ['That the model is well calibrated: a low score can come from an easy or rare event.', 'Que le modèle est bien calibré : un score bas peut venir d’un événement facile ou rare.'],
      ['An error rate of 7%.', 'Un taux d’erreur de 7 %.'],
    ],
    pitfalls: [['For a rare event, all models look excellent: 0.01 may be no better than the baseline.', 'Pour un événement rare, tous les modèles paraissent excellents : 0,01 ne fait peut-être pas mieux que la référence.']],
    tips: [
      ['Use the skill score $1-\\mathrm{BS}/\\mathrm{BS}_{\\mathrm{ref}}$: 0 equals the baseline, 1 is perfect.', 'Utilisez le score de compétence $1-\\mathrm{BS}/\\mathrm{BS}_{\\mathrm{ref}}$ : 0 égale la référence, 1 est parfait.'],
      ['Less severe than log loss on overconfident errors, and always finite.', 'Moins sévère que la log loss sur les erreurs trop confiantes, et toujours fini.'],
    ],
  },
  'Expected Calib. Error': {
    short: r`\sum_m\dfrac{|B_m|}{n}\abs{\mathrm{acc}_m-\mathrm{conf}_m}`,
    formula: r`\mathrm{ECE}=\sum_{m=1}^{M}\frac{|B_m|}{n}\,\Big|\mathrm{acc}(B_m)-\mathrm{conf}(B_m)\Big|`,
    symbols: [
      ['B_m', 'predictions whose confidence falls in bin $m$', 'prédictions dont la confiance tombe dans le groupe $m$'],
      ['M,\\;n', 'number of bins, number of predictions', 'nombre de groupes, nombre de prédictions'],
      [r`\mathrm{acc}(B_m)`, 'share of correct predictions in the bin', 'part de prédictions correctes dans le groupe'],
      [r`\mathrm{conf}(B_m)`, 'mean confidence in the bin', 'confiance moyenne dans le groupe'],
    ],
    reading: [
      ['0: confidence matches reality, bin by bin. 0.11: an average gap of 11 percentage points.', '0 : la confiance correspond à la réalité, groupe par groupe. 0,11 : un écart moyen de 11 points de pourcentage.'],
    ],
    worked: {
      setup: ['100 predictions in three bins: 50 at 0.90 confidence and 0.70 accuracy, 30 at 0.70 and 0.70, 20 at 0.55 and 0.60.', '100 prédictions en trois groupes : 50 à 0,90 de confiance et 0,70 d’exactitude, 30 à 0,70 et 0,70, 20 à 0,55 et 0,60.'],
      steps: [r`\mathrm{ECE}=\tfrac{50}{100}\times0.20+\tfrac{30}{100}\times0+\tfrac{20}{100}\times0.05=0.10+0+0.01=0.11`],
      takeaway: ['Almost all of the error comes from the overconfident bin.', 'Presque toute l’erreur vient du groupe trop confiant.'],
    },
    means: [['How far announced confidence can be taken literally, on average.', 'À quel point on peut prendre la confiance annoncée au pied de la lettre, en moyenne.']],
    notMeans: [
      ['That the model is good: always announcing the prevalence can give an ECE of 0 without distinguishing anything.', 'Que le modèle est bon : annoncer toujours la prévalence peut donner une ECE de 0 sans rien distinguer.'],
      ['Whether the model is too confident or not confident enough: the absolute value removes the sign.', 'Si le modèle est trop ou pas assez confiant : la valeur absolue supprime le signe.'],
    ],
    pitfalls: [
      ['With few data per bin, noise alone produces a positive ECE.', 'Avec peu de données par groupe, le bruit suffit à produire une ECE positive.'],
      ['In multi-class problems, the usual version only checks the confidence of the predicted class.', 'En multi-classe, la version usuelle ne contrôle que la confiance de la classe prédite.'],
    ],
    tips: [
      ['Correct with temperature scaling or isotonic regression, fitted on separate data.', 'Corrigez par temperature scaling ou régression isotonique, ajustés sur des données séparées.'],
      ['Try equal-sized bins and several values of $M$: a solid conclusion does not depend on them.', 'Essayez des groupes de même effectif et plusieurs valeurs de $M$ : une conclusion solide n’en dépend pas.'],
    ],
  },
  'KL Divergence': {
    short: r`\sum_x p(x)\ln\dfrac{p(x)}{q(x)}`,
    formula: r`D_{\mathrm{KL}}(P\,\Vert\,Q)=\sum_x p(x)\ln\frac{p(x)}{q(x)}`,
    symbols: [PX, ['q(x)', 'probability given by the approximation', 'probabilité donnée par l’approximation'], [r`P\,\Vert\,Q`, 'order matters: $P$ is the reference', 'l’ordre compte : $P$ est la référence']],
    reading: [
      ['0 if and only if the two distributions are identical. No upper bound.', '0 si et seulement si les deux distributions sont identiques. Pas de borne supérieure.'],
      ['In nats with $\\ln$, in bits with $\\log_2$: 1 nat ≈ 1.44 bits.', 'En nats avec $\\ln$, en bits avec $\\log_2$ : 1 nat ≈ 1,44 bit.'],
    ],
    worked: {
      setup: ['Same $P$ and $Q$, in both directions.', 'Mêmes $P$ et $Q$, dans les deux sens.'],
      steps: [r`D_{\mathrm{KL}}(P\Vert Q)=0.5\ln\frac{0.5}{0.9}+0.5\ln\frac{0.5}{0.1}\approx-0.294+0.805\approx0.51`, r`D_{\mathrm{KL}}(Q\Vert P)=0.9\ln\frac{0.9}{0.5}+0.1\ln\frac{0.1}{0.5}\approx0.529-0.161\approx0.37`],
      takeaway: ['0.51 in one direction, 0.37 in the other: always state the order.', '0,51 dans un sens, 0,37 dans l’autre : précisez toujours l’ordre.'],
    },
    means: [['The average extra cost, in information, of using $Q$ when reality follows $P$.', 'Le surcoût moyen, en information, quand on utilise $Q$ alors que la réalité suit $P$.']],
    notMeans: [
      ['A distance in the mathematical sense: it is not symmetric and does not satisfy the triangle inequality.', 'Une distance au sens mathématique : elle n’est pas symétrique et ne respecte pas l’inégalité triangulaire.'],
      ['A percentage of difference.', 'Un pourcentage de différence.'],
    ],
    pitfalls: [['Estimated from histograms, it depends on the bins, and one empty bin in $Q$ is enough to make it infinite.', 'Estimée sur des histogrammes, elle dépend du découpage, et une seule case vide dans $Q$ suffit à la rendre infinie.']],
    tips: [
      ['Minimising $D_{\\mathrm{KL}}(P\\Vert Q)$ pushes $Q$ to cover all of $P$; the reverse direction pushes it to concentrate on one mode.', 'Minimiser $D_{\\mathrm{KL}}(P\\Vert Q)$ pousse $Q$ à couvrir tout $P$ ; le sens inverse le pousse à se concentrer sur un mode.'],
      ['Smooth the empty bins with a small constant, and report it.', 'Lissez les cases vides avec une petite constante, en l’indiquant.'],
    ],
  },
  'Cross-Entropy': {
    short: r`-\sum_x p(x)\ln q(x)`,
    formula: r`H(p,q)=-\sum_x p(x)\ln q(x)=H(p)+D_{\mathrm{KL}}(p\,\Vert\,q)`,
    symbols: [PX, QX, ['H(p)', 'entropy of $p$: the floor that cannot be lowered', 'entropie de $p$ : le plancher incompressible'], [r`D_{\mathrm{KL}}`, 'KL divergence: the avoidable part', 'divergence KL : la part évitable']],
    reading: [
      ['Compare it with $H(p)$, not with 0. With one-hot labels, $H(p)=0$.', 'Comparez-la à $H(p)$, pas à 0. Avec des étiquettes one-hot, $H(p)=0$.'],
      ['With $K$ classes, a uniform prediction gives $\\ln K$: 2.30 for 10 classes.', 'Avec $K$ classes, une prédiction uniforme donne $\\ln K$ : 2,30 pour 10 classes.'],
    ],
    worked: {
      setup: ['With $p=[0.5\\,;\\,0.5]$ and $q=[0.9\\,;\\,0.1]$, as on the KL divergence page.', 'Avec $p=[0.5\\,;\\,0.5]$ et $q=[0.9\\,;\\,0.1]$, comme sur la fiche de la divergence KL.'],
      steps: [r`H(p,q)=-0.5\ln0.9-0.5\ln0.1\approx1.20`, r`H(p)+D_{\mathrm{KL}}(p\Vert q)=\ln2+0.51\approx0.69+0.51=1.20`],
      takeaway: ['Of the 1.20, 0.69 is unavoidable; only 0.51 is due to the model.', 'Sur 1,20, 0,69 est incompressible ; seul 0,51 est imputable au modèle.'],
    },
    means: [['The average surprise when reality follows $p$ and one expects $q$.', 'La surprise moyenne quand la réalité suit $p$ et que l’on s’attend à $q$.']],
    notMeans: [
      ['An error rate or an accuracy.', 'Un taux d’erreur ou une exactitude.'],
      ['That a loss above 0 can always be reduced: noisy labels impose a floor.', 'Qu’une perte supérieure à 0 peut toujours être réduite : des étiquettes bruitées imposent un plancher.'],
    ],
    pitfalls: [
      ['Many libraries expect logits, not probabilities: applying softmax twice degrades training without any error message.', 'Beaucoup de bibliothèques attendent des logits, pas des probabilités : appliquer softmax deux fois dégrade l’entraînement sans message d’erreur.'],
    ],
    tips: [
      ['At the start of training, check that the loss is close to $\\ln K$. If not, look for an initialisation or label bug.', 'Au début de l’entraînement, vérifiez que la perte est proche de $\\ln K$. Sinon, cherchez un bug d’initialisation ou d’étiquettes.'],
      ['Perplexity $e^{H(p,q)}$ is more telling: “the model hesitates between that many options”.', 'La perplexité $e^{H(p,q)}$ est plus parlante : « le modèle hésite entre tant d’options ».'],
    ],
  },
}
