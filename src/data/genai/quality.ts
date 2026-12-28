import { SOURCES } from './sources'
import type { GenaiFamily } from './types'

const r = String.raw

export const QUALITY: GenaiFamily = {
  name: ['Quality & Preference', 'Qualité et préférence'],
  tag: ['Is the text any good?', 'Le texte est-il bon ?'],
  accent: '#7a4a8c',
  tint: '#f1e9f5',
  metrics: [
    {
      name: 'Perplexity',
      slug: 'perplexity',
      alias: 'PPL',
      fr: 'perplexité',
      dir: 'down',
      range: '1–∞',
      viz: 'tokens',
      measures: [
        'How surprised a language model is by a text, token after token.',
        'À quel point un modèle de langage est surpris par un texte, token après token.',
      ],
      detail: [
        'A perplexity of 10 means that the model hesitates, on average, as if it had to choose between 10 equally likely tokens. It is the exponential of the cross-entropy, and it evaluates the model itself, not the answers it writes.',
        'Une perplexité de 10 signifie que le modèle hésite, en moyenne, comme s’il devait choisir entre 10 tokens également probables. C’est l’exponentielle de l’entropie croisée, et elle évalue le modèle lui-même, pas les réponses qu’il rédige.',
      ],
      example: [
        'A model gives the 4 tokens of a sentence the probabilities 0.5, 0.25, 0.5 and 0.125 → perplexity = 3.36.',
        'Un modèle attribue aux 4 tokens d’une phrase les probabilités 0,5, 0,25, 0,5 et 0,125 → perplexité = 3,36.',
      ],
      useCases: [
        ['Following the training or fine-tuning of a language model.', 'Suivre l’entraînement ou l’ajustement d’un modèle de langage.'],
        ['Checking the loss caused by compressing (quantising) a model.', 'Vérifier la perte causée par la compression (quantification) d’un modèle.'],
      ],
      watchOut: [
        'Two models can only be compared if they split the text in the same way: with different tokenizers, the figure is not on the same scale.',
        'Deux modèles ne se comparent que s’ils découpent le texte de la même façon : avec des tokenizers différents, le chiffre n’est pas sur la même échelle.',
      ],
      guide: {
        short: r`\Big(\prod_{i=1}^{N}p_i\Big)^{-1/N}`,
        formula: r`\mathrm{PPL}=\Big(\prod_{i=1}^{N}p_i\Big)^{-1/N}=\exp\Big(-\frac1N\sum_{i=1}^{N}\ln p_i\Big)`,
        symbols: [
          ['N', 'number of tokens in the text', 'nombre de tokens du texte'],
          ['p_i', 'probability the model gave to token $i$, knowing the previous ones', 'probabilité que le modèle donnait au token $i$, connaissant les précédents'],
        ],
        reading: [
          ['1: the model predicted every token with certainty. The higher the value, the greater the hesitation.', '1 : le modèle a prédit chaque token avec certitude. Plus la valeur monte, plus il hésite.'],
          ['There is no universal “good” value: compare with a reference model on the same text.', 'Il n’existe pas de « bonne » valeur universelle : comparez à un modèle de référence sur le même texte.'],
        ],
        worked: {
          steps: [
            r`0.5\times0.25\times0.5\times0.125=0.0078125`,
            r`\mathrm{PPL}=0.0078125^{-1/4}\approx3.36`,
          ],
          takeaway: ['The model hesitates as if between 3 or 4 equally likely tokens.', 'Le modèle hésite comme entre 3 ou 4 tokens également probables.'],
        },
        means: [['The text looks like what the model has learned to predict.', 'Le texte ressemble à ce que le modèle a appris à prédire.']],
        notMeans: [
          ['That the text is true, useful or well written.', 'Que le texte est vrai, utile ou bien écrit.'],
          ['That the model follows instructions well: that must be tested on tasks.', 'Que le modèle suit bien les consignes : cela se teste sur des tâches.'],
        ],
        pitfalls: [
          ['A test text already seen during training gives a flattering value.', 'Un texte de test déjà vu à l’entraînement donne une valeur flatteuse.'],
          ['A single token given probability 0 makes the perplexity infinite.', 'Un seul token de probabilité 0 rend la perplexité infinie.'],
        ],
        tips: [
          ['State the text, the tokenizer and the context length with the figure.', 'Indiquez le texte, le tokenizer et la longueur de contexte avec le chiffre.'],
          ['Work with the sum of logarithms: the product of thousands of probabilities rounds to 0.', 'Calculez avec la somme des logarithmes : le produit de milliers de probabilités s’arrondit à 0.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.slp3],
        related: ['cross-entropy', 'log-loss', 'semantic-entropy'],
      },
    },
    {
      name: 'BLEU',
      slug: 'bleu',
      alias: 'bilingual evaluation understudy',
      fr: 'score BLEU',
      dir: 'up',
      range: '0–1',
      viz: 'overlap:words',
      measures: [
        'How many of the word sequences in a text also appear in a reference text.',
        'La part des suites de mots d’un texte que l’on retrouve dans un texte de référence.',
      ],
      detail: [
        'Designed for machine translation. It compares sequences of 1 to 4 words, then lowers the score of texts that are too short, since a very short text could otherwise look perfect. It is often shown out of 100.',
        'Conçu pour la traduction automatique. Il compare des suites de 1 à 4 mots, puis abaisse la note des textes trop courts, qui pourraient sinon paraître parfaits. On l’affiche souvent sur 100.',
      ],
      example: [
        '“the cat is on mat” compared with “the cat is on the mat” → BLEU = 0.58.',
        '« the cat is on mat » comparé à « the cat is on the mat » → BLEU = 0,58.',
      ],
      useCases: [
        ['Following a translation system from one version to the next.', 'Suivre un système de traduction d’une version à l’autre.'],
        ['Comparing with older published results.', 'Se comparer à d’anciens résultats publiés.'],
      ],
      watchOut: [
        'It only sees the words. An excellent translation that uses synonyms gets a low score, and a missing “not” costs almost nothing.',
        'Il ne voit que les mots. Une excellente traduction qui emploie des synonymes obtient une note basse, et l’oubli d’un « ne pas » ne coûte presque rien.',
      ],
      guide: {
        short: r`\mathrm{BP}\cdot\exp\Big(\tfrac14\sum_{n=1}^{4}\ln p_n\Big)`,
        formula: r`\mathrm{BLEU}=\mathrm{BP}\cdot\exp\Big(\sum_{n=1}^{4}\tfrac14\ln p_n\Big),\qquad \mathrm{BP}=\min\big(1,\,e^{1-r/c}\big)`,
        symbols: [
          ['p_n', 'share of the $n$-word sequences of the text found in the reference (each counted at most as often as there)', 'part des suites de $n$ mots du texte retrouvées dans la référence (comptées au plus autant de fois qu’elles y figurent)'],
          [r`\mathrm{BP}`, 'brevity penalty', 'pénalité de brièveté'],
          ['c,\\ r', 'lengths of the text evaluated and of the reference', 'longueurs du texte évalué et de la référence'],
        ],
        reading: [
          ['1: same text as the reference. 0: at least one sequence length has no match.', '1 : texte identique à la référence. 0 : au moins une longueur de suite n’a aucune correspondance.'],
          ['A human translation does not get 1 either: there are several right ways to translate.', 'Une traduction humaine n’obtient pas 1 non plus : il existe plusieurs bonnes traductions.'],
        ],
        worked: {
          setup: ['5 words against 6. Sequences found, for 1, 2, 3 and 4 words:', '5 mots contre 6. Suites retrouvées, pour 1, 2, 3 et 4 mots :'],
          steps: [
            r`p_1=\frac55,\qquad p_2=\frac34,\qquad p_3=\frac23,\qquad p_4=\frac12`,
            r`\mathrm{BP}=e^{1-6/5}\approx0.82`,
            r`\mathrm{BLEU}=0.82\times\Big(1\times\frac34\times\frac23\times\frac12\Big)^{1/4}\approx0.58`,
          ],
          takeaway: ['One missing word is enough to lose 42 points.', 'Un seul mot oublié suffit à perdre 42 points.'],
        },
        means: [['The wording is close to that of the reference.', 'La formulation est proche de celle de la référence.']],
        notMeans: [
          ['That the meaning is right, or wrong.', 'Que le sens est juste, ou faux.'],
          ['That a chatbot answers well: free answers have no single correct wording.', 'Qu’un assistant répond bien : une réponse libre n’a pas de formulation unique.'],
        ],
        pitfalls: [
          ['Averaging the BLEU of each sentence: the score was designed for a whole corpus, and is often 0 on a short sentence.', 'Faire la moyenne des BLEU phrase par phrase : le score est conçu pour un corpus entier, et vaut souvent 0 sur une phrase courte.'],
          ['Comparing two articles that do not split words in the same way.', 'Comparer deux articles qui ne découpent pas les mots de la même façon.'],
        ],
        tips: [
          ['Use several reference texts if you have them.', 'Utilisez plusieurs textes de référence si vous en avez.'],
          ['Add a measure of meaning, such as BERTScore, or human review.', 'Ajoutez une mesure du sens, comme BERTScore, ou une relecture humaine.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.bleu],
        related: ['rouge-l', 'bertscore', 'precision'],
      },
    },
    {
      name: 'ROUGE-L',
      slug: 'rouge-l',
      alias: 'longest common subsequence',
      fr: 'score ROUGE-L',
      dir: 'up',
      range: '0–1',
      viz: 'overlap:words',
      measures: [
        'The longest series of words shared, in the same order, by a summary and its reference.',
        'La plus longue série de mots communs, dans le même ordre, entre un résumé et sa référence.',
      ],
      detail: [
        'Designed for summaries. The shared words must be in the same order, but not necessarily next to each other. Recall says how much of the reference is covered; precision says how much of the summary is on topic.',
        'Conçu pour les résumés. Les mots communs doivent être dans le même ordre, mais pas forcément côte à côte. Le rappel dit quelle part de la référence est couverte ; la précision, quelle part du résumé est utile.',
      ],
      example: [
        '“the cat is on mat” against “the cat is on the mat” → recall 0.83, precision 1, F1 = 0.91.',
        '« the cat is on mat » contre « the cat is on the mat » → rappel 0,83, précision 1, F1 = 0,91.',
      ],
      useCases: [
        ['Comparing automatic summaries with summaries written by people.', 'Comparer des résumés automatiques à des résumés écrits par des personnes.'],
        ['Detecting quickly a summary that forgets a large part of the content.', 'Repérer rapidement un résumé qui oublie une grande partie du contenu.'],
      ],
      watchOut: [
        'A summary can copy the words of the reference and reverse the meaning. A faithful summary in other words gets a low score.',
        'Un résumé peut reprendre les mots de la référence et inverser le sens. Un résumé fidèle, mais écrit autrement, obtient une note basse.',
      ],
      guide: {
        short: r`F_1=\dfrac{2\,P\,R}{P+R},\ \ R=\dfrac{\mathrm{LCS}}{m}`,
        formula: r`R=\frac{\mathrm{LCS}}{m},\qquad P=\frac{\mathrm{LCS}}{n},\qquad F_1=\frac{2\,P\,R}{P+R}`,
        symbols: [
          [r`\mathrm{LCS}`, 'length of the longest common subsequence', 'longueur de la plus longue sous-séquence commune'],
          ['m,\\ n', 'number of words in the reference and in the text evaluated', 'nombre de mots de la référence et du texte évalué'],
        ],
        reading: [
          ['Low recall: content is missing. Low precision: the summary says too much.', 'Rappel faible : il manque du contenu. Précision faible : le résumé en dit trop.'],
          ['The original article lets recall weigh more than precision. $F_1$, used here, gives them the same weight.', 'L’article d’origine permet de donner plus de poids au rappel qu’à la précision. $F_1$, utilisé ici, leur donne le même poids.'],
        ],
        worked: {
          setup: ['The 5 words “the cat is on mat” appear in this order in the reference, which has 6 words:', 'Les 5 mots « the cat is on mat » apparaissent dans cet ordre dans la référence, qui en compte 6 :'],
          steps: [
            r`R=\frac56\approx0.83,\qquad P=\frac55=1`,
            r`F_1=\frac{2\times1\times0.83}{1+0.83}\approx0.91`,
          ],
          takeaway: ['For the same pair, BLEU gives 0.58: scores from two metrics cannot be compared.', 'Pour la même paire, BLEU donne 0,58 : les notes de deux métriques ne se comparent pas.'],
        },
        means: [['The text takes up the words of the reference, in the same order.', 'Le texte reprend les mots de la référence, dans le même ordre.']],
        notMeans: [
          ['That the summary is accurate: see Faithfulness.', 'Que le résumé est exact : voir Faithfulness.'],
          ['That it reads well.', 'Qu’il est agréable à lire.'],
        ],
        pitfalls: [
          ['Quoting “ROUGE” without saying which one (1, 2 or L) nor whether it is recall or F1.', 'Citer « ROUGE » sans préciser lequel (1, 2 ou L), ni s’il s’agit du rappel ou du F1.'],
          ['Looking at recall alone: a very long text raises it without effort.', 'Regarder le rappel seul : un texte très long le fait monter sans effort.'],
        ],
        tips: [
          ['Apply the same preparation (case, punctuation, word endings) to all the systems compared.', 'Appliquez la même préparation (casse, ponctuation, terminaisons) à tous les systèmes comparés.'],
          ['Check the facts separately, with a claim-based metric.', 'Vérifiez les faits à part, avec une métrique fondée sur les affirmations.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.rouge],
        related: ['bleu', 'bertscore', 'faithfulness', 'f1-score'],
      },
    },
    {
      name: 'BERTScore',
      slug: 'bertscore',
      alias: 'embedding-based similarity',
      fr: 'similarité par représentations contextuelles',
      dir: 'up',
      range: '−1–1',
      viz: 'overlap:meaning',
      measures: [
        'How close two texts are in meaning, by matching each word with the most similar one.',
        'La proximité de sens entre deux textes, en associant chaque mot au plus semblable.',
      ],
      detail: [
        'A language model turns each token into a vector that depends on its context. Each token is then matched with its closest counterpart in the other text. “Car” and “vehicle” can therefore match, which BLEU does not allow.',
        'Un modèle de langage transforme chaque token en un vecteur qui dépend de son contexte. Chaque token est ensuite associé au plus proche dans l’autre texte. « Voiture » et « véhicule » peuvent donc correspondre, ce que BLEU ne permet pas.',
      ],
      example: [
        'Average best similarity: 0.80 from the reference side, 0.75 from the text side → F1 = 0.77.',
        'Meilleure similarité moyenne : 0,80 du côté de la référence, 0,75 du côté du texte → F1 = 0,77.',
      ],
      useCases: [
        ['Evaluating translations or rewordings when several wordings are acceptable.', 'Évaluer des traductions ou reformulations quand plusieurs formulations sont acceptables.'],
        ['Complementing BLEU or ROUGE with a measure closer to meaning.', 'Compléter BLEU ou ROUGE par une mesure plus proche du sens.'],
      ],
      watchOut: [
        'Two sentences that contradict each other often remain very close: “the drug is safe” and “the drug is not safe” share almost everything.',
        'Deux phrases contradictoires restent souvent très proches : « le médicament est sûr » et « le médicament n’est pas sûr » partagent presque tout.',
      ],
      guide: {
        short: r`F=\dfrac{2\,P\,R}{P+R},\ \ R=\tfrac1m\sum_i\max_j s_{ij}`,
        formula: r`R=\frac1m\sum_{i=1}^{m}\max_{j}\,s_{ij},\qquad P=\frac1n\sum_{j=1}^{n}\max_{i}\,s_{ij},\qquad F=\frac{2\,P\,R}{P+R}`,
        symbols: [
          ['s_{ij}', 'cosine similarity between token $i$ of the reference and token $j$ of the text', 'similarité cosinus entre le token $i$ de la référence et le token $j$ du texte'],
          ['m,\\ n', 'number of tokens in the reference and in the text', 'nombre de tokens de la référence et du texte'],
        ],
        reading: [
          ['In practice, the raw values are squeezed into a narrow high zone: even unrelated texts rarely fall near 0.', 'En pratique, les valeurs brutes sont tassées dans une zone haute et étroite : même des textes sans rapport tombent rarement près de 0.'],
          ['The gap between two systems says more than the value itself.', 'L’écart entre deux systèmes en dit plus que la valeur elle-même.'],
        ],
        worked: {
          setup: ['With $R=0.80$ and $P=0.75$:', 'Avec $R=0.80$ et $P=0.75$ :'],
          steps: [r`F=\frac{2\times0.75\times0.80}{0.75+0.80}\approx0.77`],
          takeaway: ['0.77 is not “77% correct”: it is an average similarity.', '0,77 ne veut pas dire « 77 % juste » : c’est une similarité moyenne.'],
        },
        means: [['The words of both texts have close counterparts.', 'Les mots des deux textes ont des équivalents proches.']],
        notMeans: [
          ['That the facts are the same: a changed number or negation barely moves the score.', 'Que les faits sont les mêmes : un chiffre modifié ou une négation bouge à peine la note.'],
        ],
        pitfalls: [
          ['Mixing raw and rescaled scores: some tools subtract a baseline so that the values are easier to read. The two cannot be compared.', 'Mélanger scores bruts et rééchelonnés : certains outils retirent une valeur de base pour faciliter la lecture. Les deux ne se comparent pas.'],
          ['Changing the underlying model: the whole scale shifts.', 'Changer de modèle sous-jacent : toute l’échelle se déplace.'],
        ],
        tips: [
          ['Publish the model, the layer and the version used.', 'Publiez le modèle, la couche et la version utilisés.'],
          ['Choose a model trained on the language of your texts.', 'Choisissez un modèle entraîné sur la langue de vos textes.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.bertscore],
        related: ['bleu', 'rouge-l', 'answer-relevancy'],
      },
    },
    {
      name: 'Win Rate',
      slug: 'win-rate',
      alias: 'pairwise preference rate',
      fr: 'taux de victoire',
      dir: 'up',
      range: '0–1',
      viz: 'duel:win',
      measures: [
        'How often one system’s answer is preferred to another’s.',
        'La fréquence à laquelle la réponse d’un système est préférée à celle d’un autre.',
      ],
      detail: [
        'Two answers to the same question are shown side by side, without naming the systems, and a person or an LLM judge chooses. Comparing is often easier than giving a mark out of 10.',
        'On présente côte à côte deux réponses à la même question, sans nommer les systèmes, et une personne ou un LLM juge choisit. Comparer est souvent plus facile que donner une note sur 10.',
      ],
      example: [
        'Out of 100 duels, A wins 60, draws 10 and loses 30 → win rate = 0.65, counting a draw as half a win.',
        'Sur 100 duels, A en gagne 60, fait 10 nuls et en perd 30 → taux de victoire = 0,65, si un nul compte pour une demi-victoire.',
      ],
      useCases: [
        ['Choosing between two prompts or two models on real questions.', 'Choisir entre deux prompts ou deux modèles sur des questions réelles.'],
        ['Judging tone or clarity, where no exact answer exists.', 'Juger le ton ou la clarté, quand il n’existe pas de réponse exacte.'],
      ],
      watchOut: [
        'LLM judges often favour the first answer shown, or the longest. Without precaution, you measure the layout rather than the quality.',
        'Les LLM juges favorisent souvent la première réponse présentée, ou la plus longue. Sans précaution, on mesure la présentation plutôt que la qualité.',
      ],
      guide: {
        short: r`\dfrac{W+\frac12\,T}{W+T+L}`,
        formula: r`\mathrm{WR}=\frac{W+\frac12\,T}{W+T+L}`,
        symbols: [
          ['W,\\ T,\\ L', 'numbers of wins, draws and losses', 'nombres de victoires, de nuls et de défaites'],
        ],
        reading: [
          ['0.5: no preference. Above, the system is preferred more often than its opponent.', '0,5 : aucune préférence. Au-dessus, le système est préféré plus souvent que son adversaire.'],
          ['The value always refers to one opponent and one set of questions.', 'La valeur dépend toujours d’un adversaire et d’un jeu de questions.'],
        ],
        worked: {
          steps: [r`\mathrm{WR}=\frac{60+\frac12\times10}{60+10+30}=\frac{65}{100}=0.65`],
          takeaway: ['Leaving out the draws would give 60/90, or 0.67: say which rule you use.', 'En ignorant les nuls, on obtiendrait 60/90, soit 0,67 : précisez la règle utilisée.'],
        },
        means: [['On these questions, the judges prefer A to this opponent.', 'Sur ces questions, les juges préfèrent A à cet adversaire.']],
        notMeans: [
          ['That A’s answers are good: they may be the less bad of the two.', 'Que les réponses de A sont bonnes : elles sont peut-être les moins mauvaises des deux.'],
          ['That A is preferred on every type of question.', 'Que A est préféré sur tous les types de questions.'],
        ],
        pitfalls: [
          ['Showing A always in first position.', 'Présenter toujours A en première position.'],
          ['Using as a judge a model from the same family as one of the two competitors.', 'Prendre comme juge un modèle de la même famille que l’un des deux concurrents.'],
        ],
        tips: [
          ['Have each pair judged in both orders, and count a disagreement as a draw.', 'Faites juger chaque paire dans les deux ordres, et comptez un désaccord comme un nul.'],
          ['Give the confidence interval: with 100 duels, it is around ±10 points.', 'Donnez l’intervalle de confiance : avec 100 duels, il est d’environ ±10 points.'],
        ],
      },
      facts: {
        graders: ['human', 'llm'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.arena, SOURCES.mtBench],
        related: ['bradley-terry', 'judge-agreement', 'eval-standard-error'],
      },
    },
    {
      name: 'Bradley–Terry Score',
      slug: 'bradley-terry',
      alias: 'arena score, Elo-style rating',
      fr: 'score de Bradley–Terry',
      dir: 'up',
      range: 'relative scale',
      viz: 'logistic',
      measures: [
        'The strength of each model, estimated from a large number of duels.',
        'La force de chaque modèle, estimée à partir d’un grand nombre de duels.',
      ],
      detail: [
        'It is the principle of rankings such as Chatbot Arena. Each model receives a score such that the gap between two scores predicts who will win. Models can thus be ranked even if they have never met.',
        'C’est le principe de classements comme Chatbot Arena. Chaque modèle reçoit un score tel que l’écart entre deux scores prédit le vainqueur. On peut ainsi classer des modèles qui ne se sont jamais affrontés.',
      ],
      example: [
        'Model A has a score 0.5 above model B → A is expected to win 62% of the duels.',
        'Le modèle A a un score supérieur de 0,5 à celui du modèle B → A devrait gagner 62 % des duels.',
      ],
      useCases: [
        ['Ranking many models without organising every possible duel.', 'Classer de nombreux modèles sans organiser tous les duels possibles.'],
        ['Following user preference over time.', 'Suivre la préférence des utilisateurs au fil du temps.'],
      ],
      watchOut: [
        'A first place is not always significant: if the confidence intervals of two models overlap widely, their order may be due to chance.',
        'Une première place n’est pas toujours significative : si les intervalles de confiance de deux modèles se recouvrent largement, leur ordre peut être dû au hasard.',
      ],
      guide: {
        short: r`P(a\succ b)=\dfrac{1}{1+e^{\,\xi_b-\xi_a}}`,
        formula: r`P(a\succ b)=\frac{1}{1+e^{\,\xi_b-\xi_a}}`,
        symbols: [
          [r`P(a\succ b)`, 'probability that model $a$ is preferred to model $b$', 'probabilité que le modèle $a$ soit préféré au modèle $b$'],
          [r`\xi_a,\ \xi_b`, 'scores of the two models, estimated by logistic regression on all the duels', 'scores des deux modèles, estimés par régression logistique sur l’ensemble des duels'],
        ],
        reading: [
          ['Only the gap counts: adding 100 to all the scores changes nothing.', 'Seul l’écart compte : ajouter 100 à tous les scores ne change rien.'],
          ['On the “Elo” scale of many rankings, 400 points correspond to odds of 10 to 1; a gap of 100 points gives 64%.', 'Sur l’échelle « Elo » de nombreux classements, 400 points correspondent à une cote de 10 contre 1 ; un écart de 100 points donne 64 %.'],
        ],
        worked: {
          setup: ['$\\xi_a-\\xi_b=0.5$, then a gap of 100 points on the Elo scale:', '$\\xi_a-\\xi_b=0.5$, puis un écart de 100 points sur l’échelle Elo :'],
          steps: [
            r`P(a\succ b)=\frac{1}{1+e^{-0.5}}\approx0.62`,
            r`P(a\succ b)=\frac{1}{1+10^{-100/400}}\approx0.64`,
          ],
          takeaway: ['Even with a clear lead, the weaker model still wins more than one duel in three.', 'Même avec une nette avance, le modèle le plus faible gagne encore plus d’un duel sur trois.'],
        },
        means: [['The average preference of the voters, on the questions they asked.', 'La préférence moyenne des votants, sur les questions qu’ils ont posées.']],
        notMeans: [
          ['That the model is the best for your use: your questions are not those of the voters.', 'Que le modèle est le meilleur pour votre usage : vos questions ne sont pas celles des votants.'],
          ['That it is more accurate: a pleasant answer can win a vote while being wrong.', 'Qu’il est plus exact : une réponse agréable peut gagner un vote tout en étant fausse.'],
        ],
        pitfalls: [
          ['Comparing scores from two different rankings: each one has its own origin.', 'Comparer les scores de deux classements différents : chacun a sa propre origine.'],
          ['Assuming that preferences form a perfect order: A can beat B, B beat C, and C beat A.', 'Supposer que les préférences forment un ordre parfait : A peut battre B, B battre C, et C battre A.'],
        ],
        tips: [
          ['Translate the gap into a probability of winning: it is much easier to read.', 'Traduisez l’écart en probabilité de victoire : c’est bien plus parlant.'],
          ['Look at the rankings by category (code, French, long questions) rather than the overall one.', 'Regardez les classements par catégorie (code, français, questions longues) plutôt que le classement général.'],
        ],
      },
      facts: {
        graders: ['human', 'llm'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.arena],
        related: ['win-rate', 'log-loss', 'confidence-interval'],
      },
    },
    {
      name: 'Judge–Human Agreement',
      slug: 'judge-agreement',
      alias: 'LLM-as-a-judge kappa',
      fr: 'accord entre LLM juge et humains',
      dir: 'up',
      range: '−1–1',
      viz: 'agreement',
      measures: [
        'How far an LLM judge agrees with people, beyond what chance would give.',
        'À quel point un LLM juge est d’accord avec des humains, au-delà de ce que donnerait le hasard.',
      ],
      detail: [
        'Before trusting an LLM judge, its verdicts are compared with those of people on the same answers. Raw agreement is misleading when almost all the answers are good. Cohen’s kappa corrects for this.',
        'Avant de faire confiance à un LLM juge, on compare ses verdicts à ceux de personnes sur les mêmes réponses. L’accord brut trompe quand presque toutes les réponses sont bonnes. Le kappa de Cohen corrige cet effet.',
      ],
      example: [
        'Judge and human agree on 85% of answers. The judge accepts 80% of them, the human 85% → κ = 0.48 only.',
        'Le juge et l’humain sont d’accord sur 85 % des réponses. Le juge en accepte 80 %, l’humain 85 % → κ = 0,48 seulement.',
      ],
      useCases: [
        ['Validating a judge before using it on thousands of answers.', 'Valider un juge avant de l’utiliser sur des milliers de réponses.'],
        ['Checking that a judge remains reliable after a change of model or instructions.', 'Vérifier qu’un juge reste fiable après un changement de modèle ou de consignes.'],
      ],
      watchOut: [
        'Every metric scored by an LLM inherits the errors of its judge. If the agreement has not been measured, neither has the quality of the metric.',
        'Toute métrique notée par un LLM hérite des erreurs de son juge. Si l’accord n’a pas été mesuré, la qualité de la métrique ne l’a pas été non plus.',
      ],
      guide: {
        short: r`\kappa=\dfrac{p_o-p_e}{1-p_e}`,
        formula: r`\kappa=\frac{p_o-p_e}{1-p_e},\qquad p_e=j\,h+(1-j)(1-h)`,
        symbols: [
          ['p_o', 'observed agreement', 'accord observé'],
          ['p_e', 'agreement expected by chance', 'accord attendu par hasard'],
          ['j,\\ h', 'share of answers accepted by the judge and by the human', 'part des réponses acceptées par le juge et par l’humain'],
        ],
        reading: [
          ['0: no better than chance. 1: perfect agreement. Below 0: they contradict each other.', '0 : pas mieux que le hasard. 1 : accord parfait. Sous 0 : ils se contredisent.'],
          ['The right point of comparison is the agreement between two people on the same answers.', 'Le bon point de comparaison est l’accord entre deux personnes sur les mêmes réponses.'],
        ],
        worked: {
          setup: ['$p_o=0.85$, $j=0.80$ and $h=0.85$:', '$p_o=0.85$, $j=0.80$ et $h=0.85$ :'],
          steps: [
            r`p_e=0.80\times0.85+0.20\times0.15=0.71`,
            r`\kappa=\frac{0.85-0.71}{1-0.71}\approx0.48`,
          ],
          takeaway: ['Two verdicts given at random would already agree 71% of the time.', 'Deux verdicts rendus au hasard s’accorderaient déjà 71 % du temps.'],
        },
        means: [['The judge separates good and bad answers roughly as people do.', 'Le juge sépare bonnes et mauvaises réponses à peu près comme les humains.']],
        notMeans: [
          ['That the judge is right: the people may be mistaken too.', 'Que le juge a raison : les humains peuvent se tromper aussi.'],
          ['That it is unbiased: a judge can be very consistent and still prefer long answers.', 'Qu’il est sans biais : un juge peut être très régulier et préférer malgré tout les réponses longues.'],
        ],
        pitfalls: [
          ['Reporting only the raw agreement: a 2026 preprint on 21 judges finds κ 33 to 41 points lower.', 'Ne publier que l’accord brut : une prépublication de 2026 portant sur 21 juges trouve un κ inférieur de 33 à 41 points.'],
          ['Adjusting the judge’s instructions and measuring agreement on the same examples.', 'Ajuster les consignes du juge et mesurer l’accord sur les mêmes exemples.'],
        ],
        tips: [
          ['Ask the judge a precise yes/no question rather than a mark out of 10.', 'Posez au juge une question précise, par oui ou non, plutôt qu’une note sur 10.'],
          ['Include enough bad answers in the sample: they are what shows the judge’s value.', 'Mettez assez de mauvaises réponses dans l’échantillon : ce sont elles qui révèlent la valeur du juge.'],
        ],
      },
      facts: {
        graders: ['human', 'llm'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.mtBench, SOURCES.judgeReliability],
        related: ['cohens-kappa', 'win-rate', 'faithfulness'],
      },
    },
    {
      name: 'Eval Standard Error',
      slug: 'eval-standard-error',
      alias: 'error bar of an evaluation',
      fr: 'erreur standard d’une évaluation',
      dir: 'down',
      range: '0–∞',
      viz: 'ci',
      measures: [
        'The uncertainty of an average score, due to the limited number of questions.',
        'L’incertitude d’une note moyenne, due au nombre limité de questions.',
      ],
      detail: [
        'A set of questions is only a sample of all those that could be asked. With other questions of the same kind, the score would have been slightly different. The standard error says by how much.',
        'Un jeu de questions n’est qu’un échantillon de toutes celles qu’on pourrait poser. Avec d’autres questions du même type, la note aurait été un peu différente. L’erreur standard dit de combien.',
      ],
      example: [
        'A model answers 80% of 400 questions correctly → standard error = 0.02, that is 80% ± 3.9 points.',
        'Un modèle répond juste à 80 % de 400 questions → erreur standard = 0,02, soit 80 % ± 3,9 points.',
      ],
      useCases: [
        ['Knowing whether a gain of 2 points deserves attention.', 'Savoir si un gain de 2 points mérite l’attention.'],
        ['Choosing the number of questions before building a test set.', 'Choisir le nombre de questions avant de constituer un jeu de test.'],
      ],
      watchOut: [
        'The simple formula assumes independent questions. If ten questions concern the same document, they are partly repeats, and the real uncertainty is larger.',
        'La formule simple suppose des questions indépendantes. Si dix questions portent sur le même document, elles se répètent en partie, et l’incertitude réelle est plus grande.',
      ],
      guide: {
        short: r`\mathrm{SE}=\dfrac{s}{\sqrt n}`,
        formula: r`\mathrm{SE}=\frac{s}{\sqrt n},\qquad \mathrm{CI}_{95\%}=\bar x\pm1.96\,\mathrm{SE}`,
        symbols: [
          ['s', 'standard deviation of the scores; for right/wrong scores, $\\sqrt{\\bar x(1-\\bar x)}$', 'écart-type des notes ; pour des notes juste/faux, $\\sqrt{\\bar x(1-\\bar x)}$'],
          ['n', 'number of independent questions', 'nombre de questions indépendantes'],
          [r`\bar x`, 'average score', 'note moyenne'],
        ],
        reading: [
          ['Four times more questions are needed to halve the uncertainty.', 'Il faut quatre fois plus de questions pour diviser l’incertitude par deux.'],
          ['It measures the precision of the test, not the quality of the model.', 'Elle mesure la précision du test, pas la qualité du modèle.'],
        ],
        worked: {
          steps: [
            r`\mathrm{SE}=\sqrt{\frac{0.80\times0.20}{400}}=0.02`,
            r`\mathrm{CI}_{95\%}=0.80\pm1.96\times0.02=0.80\pm0.039`,
          ],
          takeaway: ['A competitor at 82% on another set of 400 questions is not distinguishable.', 'Un concurrent à 82 % sur un autre jeu de 400 questions n’est pas distinguable.'],
        },
        means: [['The size of the variations due to the choice of questions alone.', 'L’ampleur des variations dues au seul choix des questions.']],
        notMeans: [
          ['That the test is representative: a biased set gives a very precise wrong answer.', 'Que le test est représentatif : un jeu biaisé donne une réponse fausse, mais très précise.'],
        ],
        pitfalls: [
          ['Counting ten attempts at the same question as ten independent questions.', 'Compter dix essais de la même question comme dix questions indépendantes.'],
          ['Ignoring groups of related questions: the corrected error can be more than three times larger.', 'Ignorer les groupes de questions liées : l’erreur corrigée peut être plus de trois fois plus grande.'],
        ],
        tips: [
          ['Write the number of questions and the standard error next to each score.', 'Notez le nombre de questions et l’erreur standard à côté de chaque score.'],
          ['To compare two models on the same questions, use the paired difference: it is more precise.', 'Pour comparer deux modèles sur les mêmes questions, utilisez la différence appariée : elle est plus précise.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.errorBars],
        related: ['paired-difference', 'confidence-interval', 'task-success-rate'],
      },
    },
    {
      name: 'Paired Difference',
      slug: 'paired-difference',
      alias: 'question-level comparison',
      fr: 'différence appariée',
      dir: 'ctx',
      range: '−1–1',
      viz: 'ci',
      measures: [
        'The gap between two models, calculated question by question.',
        'L’écart entre deux modèles, calculé question par question.',
      ],
      detail: [
        'Two models tested on the same questions tend to fail on the same ones. Comparing them question by question removes this shared difficulty, and makes smaller gaps visible without any extra question.',
        'Deux modèles testés sur les mêmes questions échouent souvent aux mêmes. Les comparer question par question retire cette difficulté commune, et rend visibles des écarts plus petits sans question supplémentaire.',
      ],
      example: [
        'On 400 questions, only A is right 40 times and only B 24 times → difference = 0.04, with an interval from 0.001 to 0.079.',
        'Sur 400 questions, A seul a raison 40 fois et B seul 24 fois → différence = 0,04, avec un intervalle de 0,001 à 0,079.',
      ],
      useCases: [
        ['Deciding whether a new version is really better than the old one.', 'Décider si une nouvelle version est vraiment meilleure que l’ancienne.'],
        ['Finding the questions on which two models disagree.', 'Trouver les questions sur lesquelles deux modèles divergent.'],
      ],
      watchOut: [
        'An interval that excludes 0 indicates a difference that chance hardly explains. It does not say that the difference is large enough to matter.',
        'Un intervalle qui exclut 0 indique un écart que le hasard explique mal. Il ne dit pas que cet écart est assez grand pour compter.',
      ],
      guide: {
        short: r`\bar d=\dfrac1n\sum_i(a_i-b_i)`,
        formula: r`\bar d=\frac1n\sum_{i=1}^{n}(a_i-b_i),\qquad \mathrm{SE}=\frac{s_d}{\sqrt n}`,
        symbols: [
          ['a_i,\\ b_i', 'scores of models A and B on question $i$', 'notes des modèles A et B à la question $i$'],
          ['s_d', 'standard deviation of the differences $a_i-b_i$', 'écart-type des différences $a_i-b_i$'],
          ['n', 'number of questions', 'nombre de questions'],
        ],
        reading: [
          ['Positive: A is better. Negative: B is better.', 'Positive : A est meilleur. Négative : B est meilleur.'],
          ['Questions on which both succeed or both fail give 0: only the disagreements count.', 'Les questions où tous deux réussissent ou échouent donnent 0 : seuls les désaccords comptent.'],
        ],
        worked: {
          setup: ['40 differences of $+1$, 24 of $-1$, and 336 of 0:', '40 différences de $+1$, 24 de $-1$ et 336 nulles :'],
          steps: [
            r`\bar d=\frac{40-24}{400}=0.04`,
            r`\mathrm{SE}\approx\sqrt{\frac{64/400-0.04^2}{400}}\approx0.020`,
            r`0.04\pm1.96\times0.0199\;\Rightarrow\;[0.001,\,0.079]`,
          ],
          takeaway: ['With an unpaired comparison (A at 80%, B at 76%), the error would be 0.029 and the gap would not stand out.', 'Avec une comparaison non appariée (A à 80 %, B à 76 %), l’erreur serait de 0,029 et l’écart ne ressortirait pas.'],
        },
        means: [['The average gain from replacing B with A, on questions of this kind.', 'Le gain moyen si l’on remplace B par A, sur des questions de ce type.']],
        notMeans: [
          ['That A is better everywhere: here, B alone was right 24 times.', 'Que A est meilleur partout : ici, B seul avait raison 24 fois.'],
        ],
        pitfalls: [
          ['Testing twenty variants and keeping only the one that stands out: at this threshold, chance alone makes about one in twenty stand out.', 'Tester vingt variantes et ne garder que celle qui se détache : à ce seuil, le hasard seul en fait ressortir environ une sur vingt.'],
          ['Comparing models that did not receive exactly the same questions.', 'Comparer des modèles qui n’ont pas reçu exactement les mêmes questions.'],
        ],
        tips: [
          ['Read the questions on which the models disagree: they teach more than the average.', 'Lisez les questions où les modèles divergent : elles en apprennent plus que la moyenne.'],
          ['Set in advance the smallest gap that would change your decision.', 'Fixez à l’avance le plus petit écart qui changerait votre décision.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.errorBars],
        related: ['eval-standard-error', 'p-value', 'confidence-interval'],
      },
    },
  ],
}
