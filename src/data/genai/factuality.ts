import { SOURCES } from './sources'
import type { GenaiFamily } from './types'

const r = String.raw

export const FACTUALITY: GenaiFamily = {
  name: ['Factuality & RAG', 'Factualité et RAG'],
  tag: ['Is it true, and well sourced?', 'Est-ce vrai, et bien appuyé ?'],
  accent: '#3d7048',
  tint: '#e8f1ea',
  metrics: [
    {
      name: 'Faithfulness',
      slug: 'faithfulness',
      alias: 'groundedness',
      fr: 'fidélité au contexte',
      dir: 'up',
      range: '0–1',
      viz: 'claims:6/8',
      measures: [
        'The share of the statements in an answer that the documents provided support.',
        'La part des affirmations d’une réponse que les documents fournis soutiennent.',
      ],
      detail: [
        'In a RAG system, the model answers from retrieved documents. An LLM judge splits the answer into short claims, then checks for each one whether it can be deduced from those documents.',
        'Dans un système RAG, le modèle répond à partir de documents retrouvés. Un LLM juge découpe la réponse en courtes affirmations, puis vérifie pour chacune si elle se déduit de ces documents.',
      ],
      example: [
        'An answer contains 8 claims, 6 of them supported by the documents → faithfulness = 0.75.',
        'Une réponse contient 8 affirmations, dont 6 soutenues par les documents → fidélité = 0,75.',
      ],
      useCases: [
        ['Detecting inventions in an assistant that answers from internal documents.', 'Détecter les inventions d’un assistant qui répond à partir de documents internes.'],
        ['Comparing instructions that ask the model to stick to the sources.', 'Comparer des consignes qui demandent au modèle de s’en tenir aux sources.'],
      ],
      watchOut: [
        'Faithful does not mean true. If the retrieved document is wrong or out of date, an answer that repeats it scores 1.',
        'Fidèle ne veut pas dire vrai. Si le document retrouvé est faux ou périmé, une réponse qui le répète obtient 1.',
      ],
      guide: {
        short: [r`\dfrac{\text{supported claims}}{\text{claims in the answer}}`, r`\dfrac{\text{affirmations soutenues}}{\text{affirmations de la réponse}}`],
        formula: r`\text{Faithfulness}=\frac{|S|}{|A|}`,
        symbols: [
          ['A', 'set of claims in the answer', 'ensemble des affirmations de la réponse'],
          ['S', 'claims of $A$ that can be deduced from the retrieved context', 'affirmations de $A$ qui se déduisent du contexte retrouvé'],
        ],
        reading: [
          ['1: everything the answer says is in the documents. 0.75: one claim in four is not.', '1 : tout ce que dit la réponse se trouve dans les documents. 0,75 : une affirmation sur quatre n’y est pas.'],
          ['An unsupported claim may be true, but the system had no evidence for it.', 'Une affirmation non soutenue peut être vraie, mais le système n’en avait pas la preuve.'],
        ],
        worked: {
          steps: [r`\text{Faithfulness}=\frac68=0.75`],
          takeaway: ['The two other claims are the ones to read first.', 'Les deux autres affirmations sont à lire en priorité.'],
        },
        means: [['The answer stays within what the documents say.', 'La réponse s’en tient à ce que disent les documents.']],
        notMeans: [
          ['That the answer is true, complete or useful.', 'Que la réponse est vraie, complète ou utile.'],
          ['That the right documents were found: see Context Recall.', 'Que les bons documents ont été trouvés : voir Context Recall.'],
        ],
        pitfalls: [
          ['A very short or vague answer easily gets 1.', 'Une réponse très courte ou vague obtient facilement 1.'],
          ['The number of claims depends on how the judge splits the text: two judges give two different values.', 'Le nombre d’affirmations dépend du découpage fait par le juge : deux juges donnent deux valeurs différentes.'],
        ],
        tips: [
          ['Keep the list of rejected claims, not only the score.', 'Conservez la liste des affirmations rejetées, pas seulement la note.'],
          ['Check the judge against people on about a hundred claims.', 'Confrontez le juge à des humains sur une centaine d’affirmations.'],
        ],
      },
      facts: {
        graders: ['llm'],
        phases: ['offline', 'online'],
        definition: 'vendor',
        sources: [SOURCES.ragasFaithfulness],
        related: ['context-recall', 'noise-sensitivity', 'factscore', 'judge-agreement'],
      },
    },
    {
      name: 'Context Precision',
      slug: 'context-precision',
      alias: 'retrieval ranking quality',
      fr: 'précision du contexte',
      dir: 'up',
      range: '0–1',
      viz: 'passages',
      measures: [
        'Whether the useful passages are placed at the top of what the search returns.',
        'Si les passages utiles sont placés en tête de ce que renvoie la recherche.',
      ],
      detail: [
        'It evaluates the search step of a RAG system, before any writing. It is an average precision: finding a useful passage in first place earns more than finding it in tenth.',
        'Elle évalue l’étape de recherche d’un système RAG, avant toute rédaction. C’est une précision moyenne : trouver un passage utile en première position rapporte plus qu’en dixième.',
      ],
      example: [
        '4 passages are returned, the 1st and 3rd being useful → context precision = 0.83.',
        '4 passages sont renvoyés, le 1er et le 3e étant utiles → précision du contexte = 0,83.',
      ],
      useCases: [
        ['Tuning a search engine or a re-ranking model.', 'Régler un moteur de recherche ou un modèle de reclassement.'],
        ['Knowing whether fewer passages can be sent to the model, to reduce cost.', 'Savoir si l’on peut envoyer moins de passages au modèle, pour réduire le coût.'],
      ],
      watchOut: [
        'It ignores what has not been found. If a single useful passage out of ten comes back, but in first place, the score is 1.',
        'Elle ignore ce qui n’a pas été trouvé. Si un seul passage utile sur dix revient, mais en première position, la note est 1.',
      ],
      guide: {
        short: r`\dfrac{\sum_{k}P@k\cdot v_k}{\sum_k v_k}`,
        formula: r`\mathrm{CP}@K=\frac{\sum_{k=1}^{K}P@k\cdot v_k}{\sum_{k=1}^{K}v_k}`,
        symbols: [
          ['K', 'number of passages returned', 'nombre de passages renvoyés'],
          ['v_k', '1 if the passage at rank $k$ is useful, otherwise 0', '1 si le passage au rang $k$ est utile, sinon 0'],
          ['P@k', 'share of useful passages among the first $k$', 'part de passages utiles parmi les $k$ premiers'],
        ],
        reading: [
          ['1: all the useful passages come before the others.', '1 : tous les passages utiles passent avant les autres.'],
          ['Useless passages placed at the end do not lower the score.', 'Les passages inutiles placés à la fin ne baissent pas la note.'],
        ],
        worked: {
          setup: ['Usefulness by rank: 1, 0, 1, 0.', 'Utilité par rang : 1, 0, 1, 0.'],
          steps: [
            r`P@1=\frac11,\qquad P@3=\frac23`,
            r`\mathrm{CP}@4=\frac{1+\frac23}{2}\approx0.83`,
          ],
          takeaway: ['Swapping ranks 2 and 3 would be enough to reach 1.', 'Échanger les rangs 2 et 3 suffirait pour atteindre 1.'],
        },
        means: [['The search ranks useful passages well among those it returns.', 'La recherche classe bien les passages utiles parmi ceux qu’elle renvoie.']],
        notMeans: [['That all the necessary information was found.', 'Que toute l’information nécessaire a été trouvée.']],
        pitfalls: [
          ['Reading it as a simple proportion: here, half of the passages are useful, yet the score is 0.83.', 'La lire comme une simple proportion : ici, la moitié des passages est utile, et la note est pourtant de 0,83.'],
          ['When a judge decides what is “useful” from the answer itself, a wrong answer distorts the score.', 'Quand un juge décide de ce qui est « utile » d’après la réponse elle-même, une réponse fausse fausse la note.'],
        ],
        tips: [
          ['Always read it with Context Recall.', 'Lisez-la toujours avec Context Recall.'],
          ['State the number of passages $K$.', 'Indiquez le nombre de passages $K$.'],
        ],
      },
      facts: {
        graders: ['llm', 'code'],
        phases: ['offline'],
        definition: 'vendor',
        sources: [SOURCES.ragasPrecision],
        related: ['context-recall', 'map', 'precisionk'],
      },
    },
    {
      name: 'Context Recall',
      slug: 'context-recall',
      alias: 'retrieval coverage',
      fr: 'rappel du contexte',
      dir: 'up',
      range: '0–1',
      viz: 'claims:3/5',
      measures: [
        'The share of the information needed that the search has actually found.',
        'La part de l’information nécessaire que la recherche a réellement trouvée.',
      ],
      detail: [
        'A complete reference answer is split into claims. For each one, we check whether the retrieved documents contain what is needed to state it. What is missing here cannot appear in the final answer, unless the model adds it from memory.',
        'On découpe une réponse de référence complète en affirmations. Pour chacune, on vérifie si les documents retrouvés contiennent de quoi l’énoncer. Ce qui manque ici ne pourra pas figurer dans la réponse, sauf si le modèle l’ajoute de mémoire.',
      ],
      example: [
        'The reference answer contains 5 claims, 3 of them covered by the documents found → context recall = 0.60.',
        'La réponse de référence contient 5 affirmations, dont 3 couvertes par les documents trouvés → rappel du contexte = 0,60.',
      ],
      useCases: [
        ['Knowing whether a bad answer comes from the search or from the writing.', 'Savoir si une mauvaise réponse vient de la recherche ou de la rédaction.'],
        ['Choosing how documents are split and how many passages are returned.', 'Choisir le découpage des documents et le nombre de passages renvoyés.'],
      ],
      watchOut: [
        'It needs a reference answer written with care. A claim forgotten in the reference will never be counted as missing.',
        'Il exige une réponse de référence rédigée avec soin. Une affirmation oubliée dans la référence ne sera jamais comptée comme manquante.',
      ],
      guide: {
        short: [r`\dfrac{\text{reference claims covered}}{\text{claims in the reference}}`, r`\dfrac{\text{affirmations couvertes}}{\text{affirmations de la référence}}`],
        formula: r`\mathrm{CR}=\frac{|R\cap C|}{|R|}`,
        symbols: [
          ['R', 'set of claims in the reference answer', 'ensemble des affirmations de la réponse de référence'],
          [r`R\cap C`, 'those supported by the retrieved context $C$', 'celles que soutient le contexte retrouvé $C$'],
        ],
        reading: [
          ['1: the search brought back everything needed. 0.60: two pieces of information out of five are missing.', '1 : la recherche a rapporté tout le nécessaire. 0,60 : deux informations sur cinq manquent.'],
        ],
        worked: {
          steps: [r`\mathrm{CR}=\frac35=0.60`],
          takeaway: ['Improving the instructions given to the model will not solve this: the search must be corrected.', 'Améliorer les consignes du modèle n’y changera rien : c’est la recherche qu’il faut corriger.'],
        },
        means: [['The documents found contain what is needed to answer.', 'Les documents trouvés contiennent de quoi répondre.']],
        notMeans: [
          ['That the model used them: it may ignore a passage in front of it.', 'Que le modèle s’en est servi : il peut ignorer un passage qu’il a sous les yeux.'],
        ],
        pitfalls: [
          ['Returning a hundred passages raises recall, but adds noise, cost and delay.', 'Renvoyer cent passages fait monter le rappel, mais ajoute du bruit, du coût et de l’attente.'],
          ['Confusing it with the variant that counts documents rather than claims.', 'Le confondre avec la variante qui compte des documents plutôt que des affirmations.'],
        ],
        tips: [
          ['Look at it first when an answer is wrong: it is the start of the chain.', 'Regardez-le en premier quand une réponse est mauvaise : c’est le début de la chaîne.'],
          ['Group the missing claims by document to find a file that is absent or badly split.', 'Regroupez les affirmations manquantes par document pour repérer un fichier absent ou mal découpé.'],
        ],
      },
      facts: {
        graders: ['llm', 'code'],
        phases: ['offline'],
        definition: 'vendor',
        sources: [SOURCES.ragasRecall],
        related: ['context-precision', 'faithfulness', 'recallk'],
      },
    },
    {
      name: 'Answer Relevancy',
      slug: 'answer-relevancy',
      alias: 'response relevancy',
      fr: 'pertinence de la réponse',
      dir: 'up',
      range: '−1–1',
      viz: 'overlap:question',
      measures: [
        'Whether the answer really deals with the question asked.',
        'Si la réponse traite vraiment la question posée.',
      ],
      detail: [
        'The method works backwards: an LLM reads the answer alone and imagines the questions it could answer. The closer these are to the real question, the more relevant the answer.',
        'La méthode fonctionne à rebours : un LLM lit la réponse seule et imagine les questions auxquelles elle pourrait répondre. Plus elles sont proches de la vraie question, plus la réponse est pertinente.',
      ],
      example: [
        'Three questions are generated from the answer, with similarities 0.92, 0.88 and 0.81 → relevancy = 0.87.',
        'Trois questions sont imaginées à partir de la réponse, de similarités 0,92, 0,88 et 0,81 → pertinence = 0,87.',
      ],
      useCases: [
        ['Spotting evasive or off-topic answers in production, without a reference answer.', 'Repérer en production les réponses évasives ou hors sujet, sans réponse de référence.'],
        ['Comparing two sets of instructions on how direct the answers are.', 'Comparer deux consignes sur le caractère direct des réponses.'],
      ],
      watchOut: [
        'It says nothing about accuracy. “The capital of Australia is Sydney” is perfectly relevant, and wrong.',
        'Elle ne dit rien de l’exactitude. « La capitale de l’Australie est Sydney » est parfaitement pertinent, et faux.',
      ],
      guide: {
        short: r`\dfrac1N\sum_{i=1}^{N}\cos(E_i,E_o)`,
        formula: r`\mathrm{AR}=\frac1N\sum_{i=1}^{N}\cos(E_i,\,E_o)`,
        symbols: [
          ['N', 'number of generated questions, 3 by default in Ragas', 'nombre de questions imaginées, 3 par défaut dans Ragas'],
          ['E_i', 'vector of generated question $i$', 'vecteur de la question imaginée $i$'],
          ['E_o', 'vector of the original question', 'vecteur de la question d’origine'],
        ],
        reading: [
          ['The closer to 1, the better the answer matches the question. In practice, values rarely go below 0.', 'Plus elle approche de 1, mieux la réponse correspond à la question. En pratique, les valeurs passent rarement sous 0.'],
          ['An incomplete or rambling answer lowers the score.', 'Une réponse incomplète ou pleine de digressions fait baisser la note.'],
        ],
        worked: {
          steps: [r`\mathrm{AR}=\frac{0.92+0.88+0.81}{3}=0.87`],
          takeaway: ['The third question, further from the original, often reveals a digression.', 'La troisième question, plus éloignée de l’originale, révèle souvent une digression.'],
        },
        means: [['The answer is about the right subject.', 'La réponse porte sur le bon sujet.']],
        notMeans: [
          ['That it is right, or that it comes from the documents.', 'Qu’elle est juste, ou qu’elle vient des documents.'],
        ],
        pitfalls: [
          ['Setting a fixed threshold such as 0.8: the scale depends on the embedding model.', 'Fixer un seuil comme 0,8 : l’échelle dépend du modèle de vectorisation.'],
          ['Penalising a justified “I don’t know”: an honest abstention can receive a very low score.', 'Pénaliser un « je ne sais pas » justifié : une abstention honnête peut recevoir une note très basse.'],
        ],
        tips: [
          ['Read it with Faithfulness: one checks the subject, the other the support.', 'Lisez-la avec Faithfulness : l’une vérifie le sujet, l’autre les preuves.'],
          ['Handle abstentions separately.', 'Traitez les abstentions à part.'],
        ],
      },
      facts: {
        graders: ['llm', 'code'],
        phases: ['offline', 'online'],
        definition: 'vendor',
        sources: [SOURCES.ragasRelevancy],
        related: ['faithfulness', 'bertscore', 'correct-given-attempted'],
      },
    },
    {
      name: 'Noise Sensitivity',
      slug: 'noise-sensitivity',
      alias: 'errors induced by context',
      fr: 'sensibilité au bruit',
      dir: 'down',
      range: '0–1',
      viz: 'claims:2/8:bad',
      measures: [
        'The share of wrong statements that the retrieved documents led the model to make.',
        'La part d’affirmations fausses que les documents retrouvés ont conduit le modèle à produire.',
      ],
      detail: [
        'The search always brings back a mixture of useful and useless passages. This metric counts the claims in the answer that are wrong according to the reference and that come from these passages.',
        'La recherche rapporte toujours un mélange de passages utiles et inutiles. Cette métrique compte les affirmations de la réponse qui sont fausses d’après la référence et qui proviennent de ces passages.',
      ],
      example: [
        'Out of 8 claims in the answer, 2 are wrong and come from the documents → noise sensitivity = 0.25.',
        'Sur 8 affirmations de la réponse, 2 sont fausses et viennent des documents → sensibilité au bruit = 0,25.',
      ],
      useCases: [
        ['Choosing a model that does not let itself be misled by off-topic passages.', 'Choisir un modèle qui ne se laisse pas égarer par des passages hors sujet.'],
        ['Deciding whether passages should be filtered before writing.', 'Décider s’il faut filtrer les passages avant la rédaction.'],
      ],
      watchOut: [
        'Here, lower is better, unlike the other RAG metrics. Do not include it in an average without reversing it.',
        'Ici, plus bas est mieux, contrairement aux autres métriques RAG. Ne l’intégrez pas dans une moyenne sans l’inverser.',
      ],
      guide: {
        short: [r`\dfrac{\text{wrong claims}}{\text{claims in the answer}}`, r`\dfrac{\text{affirmations fausses}}{\text{affirmations de la réponse}}`],
        formula: r`\mathrm{NS}=\frac{|F|}{|A|}`,
        symbols: [
          ['A', 'set of claims in the answer', 'ensemble des affirmations de la réponse'],
          ['F', 'claims of $A$ that are wrong according to the reference and attributable to the retrieved passages', 'affirmations de $A$ fausses d’après la référence et attribuables aux passages retrouvés'],
        ],
        reading: [
          ['0: the documents caused no error. 0.25: one claim in four is an error caused by them.', '0 : les documents n’ont provoqué aucune erreur. 0,25 : une affirmation sur quatre est une erreur qu’ils ont provoquée.'],
          ['Ragas offers two modes: errors from relevant passages, or errors from irrelevant ones.', 'Ragas propose deux modes : erreurs issues des passages pertinents, ou erreurs issues des passages hors sujet.'],
        ],
        worked: {
          steps: [r`\mathrm{NS}=\frac28=0.25`],
          takeaway: ['These two claims are “faithful” to a document, and yet wrong.', 'Ces deux affirmations sont « fidèles » à un document, et pourtant fausses.'],
        },
        means: [['The model repeats or misreads misleading passages.', 'Le modèle répète ou interprète mal des passages trompeurs.']],
        notMeans: [
          ['The total share of errors: inventions without a source are counted elsewhere.', 'La part totale d’erreurs : les inventions sans source se comptent ailleurs.'],
        ],
        pitfalls: [
          ['Comparing two values without stating the mode.', 'Comparer deux valeurs sans préciser le mode.'],
          ['Counting as wrong a claim that is right but absent from the reference.', 'Compter comme fausse une affirmation juste, mais absente de la référence.'],
        ],
        tips: [
          ['Add off-topic passages on purpose and watch how the score changes.', 'Ajoutez volontairement des passages hors sujet et observez l’évolution de la note.'],
          ['Improve the ranking (Context Precision) before changing the model.', 'Améliorez le classement (Context Precision) avant de changer de modèle.'],
        ],
      },
      facts: {
        graders: ['llm'],
        phases: ['offline'],
        definition: 'vendor',
        sources: [SOURCES.ragasNoise],
        related: ['faithfulness', 'context-precision'],
      },
    },
    {
      name: 'FActScore',
      slug: 'factscore',
      alias: 'atomic factual precision',
      fr: 'précision factuelle par faits atomiques',
      dir: 'up',
      range: '0–1',
      viz: 'claims:21/30',
      measures: [
        'The share of the facts in a long text that a reliable source confirms.',
        'La part des faits d’un long texte qu’une source fiable confirme.',
      ],
      detail: [
        'A paragraph is rarely all true or all false. It is therefore broken down into elementary facts (“born in 1867”, “studied in Paris”), each checked in a knowledge source such as Wikipedia.',
        'Un paragraphe est rarement tout vrai ou tout faux. On le décompose donc en faits élémentaires (« née en 1867 », « a étudié à Paris »), chacun vérifié dans une source de connaissances comme Wikipédia.',
      ],
      example: [
        'A biography contains 30 elementary facts, 21 of them confirmed → FActScore = 0.70.',
        'Une biographie contient 30 faits élémentaires, dont 21 confirmés → FActScore = 0,70.',
      ],
      useCases: [
        ['Evaluating long texts: biographies, product sheets, reports.', 'Évaluer des textes longs : biographies, fiches produit, rapports.'],
        ['Comparing how often models invent when they answer from memory.', 'Comparer la fréquence des inventions quand les modèles répondent de mémoire.'],
      ],
      watchOut: [
        'It is a precision: it ignores what is missing. A text of two very safe facts gets 1.',
        'C’est une précision : elle ignore les oublis. Un texte de deux faits très sûrs obtient 1.',
      ],
      guide: {
        short: r`\dfrac1{|A|}\sum_{a\in A}\mathbb 1[a\in K]`,
        formula: r`\mathrm{FS}(y)=\frac{1}{|A_y|}\sum_{a\in A_y}\mathbb 1\big[a\in K\big]`,
        symbols: [
          ['A_y', 'set of elementary facts in text $y$', 'ensemble des faits élémentaires du texte $y$'],
          [r`a\in K`, 'fact $a$ is supported by the knowledge source $K$', 'le fait $a$ est soutenu par la source de connaissances $K$'],
          [r`\mathbb 1[\cdot]`, '1 if the condition is true, otherwise 0', '1 si la condition est vraie, sinon 0'],
        ],
        reading: [
          ['0.70: three facts out of ten are not confirmed by the source.', '0,70 : trois faits sur dix ne sont pas confirmés par la source.'],
          ['The value for a model is the average over all its texts, leaving out refusals to answer.', 'La valeur d’un modèle est la moyenne sur tous ses textes, hors refus de répondre.'],
        ],
        worked: {
          steps: [r`\mathrm{FS}=\frac{21}{30}=0.70`],
          takeaway: ['Judged as a whole, this text would simply have been “false”: the detail is much more useful.', 'Jugé en bloc, ce texte aurait simplement été « faux » : le détail est bien plus utile.'],
        },
        means: [['The facts stated are mostly found in the source chosen.', 'Les faits énoncés se retrouvent pour la plupart dans la source choisie.']],
        notMeans: [
          ['That the other facts are false: the source may not mention them.', 'Que les autres faits sont faux : la source peut ne pas les mentionner.'],
          ['That the text is complete.', 'Que le texte est complet.'],
        ],
        pitfalls: [
          ['Giving the same weight to all the facts: an error on a dose counts as much as one on a date.', 'Donner le même poids à tous les faits : une erreur de dose compte autant qu’une erreur de date.'],
          ['Comparing two models without giving the average number of facts and the refusal rate.', 'Comparer deux modèles sans donner le nombre moyen de faits et le taux de refus.'],
        ],
        tips: [
          ['Choose a source that really covers your field.', 'Choisissez une source qui couvre vraiment votre domaine.'],
          ['Separate “contradicted” from “not found”: they do not call for the same action.', 'Séparez « contredit » et « introuvable » : ils n’appellent pas la même action.'],
        ],
      },
      facts: {
        graders: ['llm', 'human'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.factscore],
        related: ['faithfulness', 'correct-given-attempted', 'precision'],
      },
    },
    {
      name: 'Correct Given Attempted',
      slug: 'correct-given-attempted',
      alias: 'accuracy on attempted questions',
      fr: 'exactitude des réponses tentées',
      dir: 'up',
      range: '0–1',
      viz: 'stack:attempted',
      measures: [
        'When the model agrees to answer, how often it is right.',
        'Quand le modèle accepte de répondre, la fréquence à laquelle il a raison.',
      ],
      detail: [
        'Popularised by SimpleQA, which sorts answers into three groups: correct, incorrect and not attempted. A model that knows how to say “I don’t know” is often preferable to one that invents.',
        'Popularisée par SimpleQA, qui range les réponses en trois groupes : justes, fausses et non tentées. Un modèle qui sait dire « je ne sais pas » est souvent préférable à un modèle qui invente.',
      ],
      example: [
        'Out of 100 questions: 45 right, 15 wrong, 40 abstentions → 0.75 on attempted answers, but 0.45 overall.',
        'Sur 100 questions : 45 justes, 15 fausses, 40 abstentions → 0,75 sur les réponses tentées, mais 0,45 au total.',
      ],
      useCases: [
        ['Measuring the tendency to invent on short factual questions.', 'Mesurer la tendance à inventer sur des questions factuelles courtes.'],
        ['Setting the level of confidence below which the assistant should abstain.', 'Régler le niveau de confiance sous lequel l’assistant doit s’abstenir.'],
      ],
      watchOut: [
        'Abstaining almost all the time raises it. Always publish the share of correct answers over all the questions too.',
        'S’abstenir presque toujours la fait monter. Publiez toujours aussi la part de réponses justes sur l’ensemble des questions.',
      ],
      guide: {
        short: r`\dfrac{C}{C+I}`,
        formula: r`\mathrm{CGA}=\frac{C}{C+I},\qquad \mathrm{OC}=\frac{C}{C+I+N},\qquad F=\frac{2\cdot\mathrm{CGA}\cdot\mathrm{OC}}{\mathrm{CGA}+\mathrm{OC}}`,
        symbols: [
          ['C,\\ I,\\ N', 'numbers of correct, incorrect and not attempted answers', 'nombres de réponses justes, fausses et non tentées'],
          [r`\mathrm{OC}`, 'share of correct answers over all the questions', 'part de réponses justes sur toutes les questions'],
          ['F', 'summary score: harmonic mean of the two', 'score de synthèse : moyenne harmonique des deux'],
        ],
        reading: [
          ['0.75: when it answers, the model is wrong one time in four.', '0,75 : quand il répond, le modèle se trompe une fois sur quatre.'],
          ['It plays the role of precision; the overall share plays the role of recall.', 'Elle joue le rôle de la précision ; la part totale joue celui du rappel.'],
        ],
        worked: {
          steps: [
            r`\mathrm{CGA}=\frac{45}{45+15}=0.75,\qquad \mathrm{OC}=\frac{45}{100}=0.45`,
            r`F=\frac{2\times0.75\times0.45}{0.75+0.45}\approx0.56`,
          ],
          takeaway: ['A model that answers everything with 55 right and 45 wrong has a better overall score, but invents three times more.', 'Un modèle qui répond à tout, avec 55 réponses justes et 45 fausses, a un meilleur total, mais invente trois fois plus.'],
        },
        means: [['The trust you can place in an answer, when there is one.', 'La confiance à accorder à une réponse, quand il y en a une.']],
        notMeans: [['That the model knows a lot: it may answer very few questions.', 'Que le modèle sait beaucoup de choses : il peut répondre à très peu de questions.']],
        pitfalls: [
          ['Optimising only $F$: the authors of SimpleQA point out that it can encourage guessing.', 'Optimiser seulement $F$ : les auteurs de SimpleQA signalent qu’il peut encourager à deviner.'],
          ['Classifying a vague answer as an abstention: the rule must be written down.', 'Classer une réponse vague en abstention : la règle doit être écrite.'],
        ],
        tips: [
          ['Give a cost to each outcome in your context: a wrong answer is often worse than an abstention.', 'Donnez un coût à chaque issue dans votre contexte : une réponse fausse est souvent pire qu’une abstention.'],
          ['Draw the curve of accuracy against the share of questions attempted.', 'Tracez la courbe de l’exactitude en fonction de la part de questions tentées.'],
        ],
      },
      facts: {
        graders: ['llm', 'human'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.simpleqa],
        related: ['factscore', 'precision', 'f1-score', 'false-refusal-rate'],
      },
    },
    {
      name: 'Semantic Entropy',
      slug: 'semantic-entropy',
      alias: 'uncertainty over meanings',
      fr: 'entropie sémantique',
      dir: 'down',
      range: '0–∞',
      viz: 'meanings',
      measures: [
        'How much the meaning of the answers varies when the same question is asked several times.',
        'À quel point le sens des réponses varie quand on pose plusieurs fois la même question.',
      ],
      detail: [
        'If a model invents, it tends to invent something different each time. The question is asked several times, the answers that say the same thing are grouped, and the dispersion of the groups is measured. No reference answer is needed.',
        'Si un modèle invente, il a tendance à inventer autre chose à chaque fois. On pose la question plusieurs fois, on regroupe les réponses qui disent la même chose, et on mesure la dispersion des groupes. Aucune réponse de référence n’est nécessaire.',
      ],
      example: [
        '10 answers form 3 groups of meaning, of 6, 3 and 1 answers → semantic entropy = 0.90.',
        '10 réponses forment 3 groupes de sens, de 6, 3 et 1 réponses → entropie sémantique = 0,90.',
      ],
      useCases: [
        ['Detecting questions on which the model is likely to invent.', 'Détecter les questions sur lesquelles le modèle risque d’inventer.'],
        ['Sending the most uncertain answers for human review.', 'Envoyer les réponses les plus incertaines en relecture humaine.'],
      ],
      watchOut: [
        'It does not see constant errors. A model that repeats the same false answer ten times has an entropy of 0.',
        'Elle ne voit pas les erreurs constantes. Un modèle qui répète dix fois la même réponse fausse a une entropie de 0.',
      ],
      guide: {
        short: r`-\sum_{c}p_c\ln p_c`,
        formula: r`\mathrm{SE}=-\sum_{c}p_c\ln p_c,\qquad p_c=\frac{n_c}{n}`,
        symbols: [
          ['c', 'group of answers with the same meaning', 'groupe de réponses de même sens'],
          ['n_c', 'number of answers in group $c$', 'nombre de réponses du groupe $c$'],
          ['n', 'total number of answers', 'nombre total de réponses'],
        ],
        reading: [
          ['0: all the answers say the same thing. The maximum, $\\ln n$, is reached when they are all different.', '0 : toutes les réponses disent la même chose. Le maximum, $\\ln n$, est atteint quand elles sont toutes différentes.'],
          ['This version counts the answers; the article also gives one that uses the probabilities of the model.', 'Cette version compte les réponses ; l’article en donne aussi une qui utilise les probabilités du modèle.'],
        ],
        worked: {
          setup: ['$p=0.6$, $0.3$ and $0.1$:', '$p=0.6$, $0.3$ et $0.1$ :'],
          steps: [r`\mathrm{SE}=-(0.6\ln0.6+0.3\ln0.3+0.1\ln0.1)\approx0.90`],
          takeaway: ['For 10 answers the maximum is 2.30: the model hesitates, but one answer dominates.', 'Pour 10 réponses, le maximum est de 2,30 : le modèle hésite, mais une réponse domine.'],
        },
        means: [['The model’s hesitation about the content, whatever the wording.', 'L’hésitation du modèle sur le fond, quelle que soit la formulation.']],
        notMeans: [
          ['That a low value guarantees a true answer.', 'Qu’une valeur basse garantit une réponse vraie.'],
        ],
        pitfalls: [
          ['Measuring at temperature 0: the answers are almost identical and the entropy falls artificially.', 'Mesurer à température 0 : les réponses sont presque identiques et l’entropie baisse artificiellement.'],
          ['An open question (“give me an idea”) naturally has many correct answers.', 'Une question ouverte (« donne-moi une idée ») a naturellement beaucoup de bonnes réponses.'],
        ],
        tips: [
          ['Compare only values obtained with the same number of answers.', 'Ne comparez que des valeurs obtenues avec le même nombre de réponses.'],
          ['Keep it for sensitive questions: ten answers cost ten times more.', 'Réservez-la aux questions sensibles : dix réponses coûtent dix fois plus cher.'],
        ],
      },
      facts: {
        graders: ['llm', 'code'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.semanticEntropy],
        related: ['perplexity', 'correct-given-attempted', 'expected-calib-error'],
      },
    },
  ],
}
