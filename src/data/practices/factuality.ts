import type { MetricPractices, Source } from '../../types'

const cad: Source = {
  title: 'Shi et al., Trusting Your Evidence: Hallucinate Less with Context-aware Decoding (arXiv 2023)',
  url: 'https://arxiv.org/abs/2305.14739',
  checked: '2026-12',
}
const adacad: Source = {
  title: 'Wang et al., AdaCAD: Adaptively Decoding to Balance Conflicts between Contextual and Parametric Knowledge (arXiv 2024)',
  url: 'https://arxiv.org/abs/2409.07394',
  checked: '2026-12',
}
const alce: Source = {
  title: 'Gao et al., Enabling Large Language Models to Generate Text with Citations (arXiv 2023)',
  url: 'https://arxiv.org/abs/2305.14627',
  checked: '2026-12',
}
const contextFaithful: Source = {
  title: 'Zhou et al., Context-faithful Prompting for Large Language Models (arXiv 2023)',
  url: 'https://arxiv.org/abs/2303.11315',
  checked: '2026-12',
}
const bertRerank: Source = {
  title: 'Nogueira & Cho, Passage Re-ranking with BERT (arXiv 2019)',
  url: 'https://arxiv.org/abs/1901.04085',
  checked: '2026-12',
}
const beir: Source = {
  title: 'Thakur et al., BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models (NeurIPS Datasets and Benchmarks 2021)',
  url: 'https://arxiv.org/abs/2104.08663',
  checked: '2026-12',
}
const gpl: Source = {
  title: 'Wang et al., GPL: Generative Pseudo Labeling for Unsupervised Domain Adaptation of Dense Retrieval (arXiv 2021)',
  url: 'https://arxiv.org/abs/2112.07577',
  checked: '2026-12',
}
const chenHybrid: Source = {
  title: 'Chen et al., Out-of-Domain Semantics to the Rescue! Zero-Shot Hybrid Retrieval Models (arXiv 2022)',
  url: 'https://arxiv.org/abs/2201.10582',
  checked: '2026-12',
}
const bruch: Source = {
  title: 'Bruch et al., An Analysis of Fusion Functions for Hybrid Retrieval (ACM TOIS 2023)',
  url: 'https://arxiv.org/abs/2210.11934',
  checked: '2026-12',
}
const chunkSize: Source = {
  title: 'Bhat et al., Rethinking Chunk Size for Long-Document Retrieval: A Multi-Dataset Analysis (arXiv 2025)',
  url: 'https://arxiv.org/abs/2505.21700',
  checked: '2026-12',
}
const hyde: Source = {
  title: 'Gao et al., Precise Zero-Shot Dense Retrieval without Relevance Labels (arXiv 2022)',
  url: 'https://arxiv.org/abs/2212.10496',
  checked: '2026-12',
}
const weller: Source = {
  title: 'Weller et al., When do Generative Query and Document Expansions Fail? A Comprehensive Study Across Methods, Retrievers, and Datasets (arXiv 2023)',
  url: 'https://arxiv.org/abs/2309.08541',
  checked: '2026-12',
}
const clarify: Source = {
  title: 'Zhang & Choi, Clarify When Necessary: Resolving Ambiguity Through Interaction with LMs (arXiv 2023)',
  url: 'https://arxiv.org/abs/2311.09469',
  checked: '2026-12',
}
const clam: Source = {
  title: 'Kuhn et al., CLAM: Selective Clarification for Ambiguous Questions with Generative Language Models (arXiv 2022)',
  url: 'https://arxiv.org/abs/2212.07769',
  checked: '2026-12',
}
const instructGpt: Source = {
  title: 'Ouyang et al., Training language models to follow instructions with human feedback (NeurIPS 2022)',
  url: 'https://arxiv.org/abs/2203.02155',
  checked: '2026-12',
}
const powerOfNoise: Source = {
  title: 'Cuconasu et al., The Power of Noise: Redefining Retrieval for RAG Systems (SIGIR 2024)',
  url: 'https://arxiv.org/abs/2401.14887',
  checked: '2026-12',
}
const yoran: Source = {
  title: 'Yoran et al., Making Retrieval-Augmented Language Models Robust to Irrelevant Context (ICLR 2024)',
  url: 'https://arxiv.org/abs/2310.01558',
  checked: '2026-12',
}
const raft: Source = {
  title: 'Zhang et al., RAFT: Adapting Language Model to Domain Specific RAG (arXiv 2024)',
  url: 'https://arxiv.org/abs/2403.10131',
  checked: '2026-12',
}
const distracted: Source = {
  title: 'Shi et al., Large Language Models Can Be Easily Distracted by Irrelevant Context (arXiv 2023)',
  url: 'https://arxiv.org/abs/2302.00093',
  checked: '2026-12',
}
const cove: Source = {
  title: 'Dhuliawala et al., Chain-of-Verification Reduces Hallucination in Large Language Models (arXiv 2023)',
  url: 'https://arxiv.org/abs/2309.11495',
  checked: '2026-12',
}
const factTune: Source = {
  title: 'Tian et al., Fine-tuning Language Models for Factuality (arXiv 2023)',
  url: 'https://arxiv.org/abs/2311.08401',
  checked: '2026-12',
}
const flame: Source = {
  title: 'Lin et al., FLAME: Factuality-Aware Alignment for Large Language Models (arXiv 2024)',
  url: 'https://arxiv.org/abs/2405.01525',
  checked: '2026-12',
}
const selfRag: Source = {
  title: 'Asai et al., Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection (arXiv 2023)',
  url: 'https://arxiv.org/abs/2310.11511',
  checked: '2026-12',
}
const sufficientContext: Source = {
  title: 'Joren et al., Sufficient Context: A New Lens on Retrieval Augmented Generation Systems (ICLR 2025)',
  url: 'https://arxiv.org/abs/2411.06037',
  checked: '2026-12',
}
const rTuning: Source = {
  title: 'Zhang et al., R-Tuning: Instructing Large Language Models to Say ‘I Don’t Know’ (arXiv 2023)',
  url: 'https://arxiv.org/abs/2311.09677',
  checked: '2026-12',
}
const gekhman: Source = {
  title: 'Gekhman et al., Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations? (arXiv 2024)',
  url: 'https://arxiv.org/abs/2405.05904',
  checked: '2026-12',
}
const kalai: Source = {
  title: 'Kalai et al., Why Language Models Hallucinate (arXiv 2025)',
  url: 'https://arxiv.org/abs/2509.04664',
  checked: '2026-12',
}
const kuhn: Source = {
  title: 'Kuhn et al., Semantic Uncertainty: Linguistic Invariances for Uncertainty Estimation in Natural Language Generation (ICLR 2023)',
  url: 'https://arxiv.org/abs/2302.09664',
  checked: '2026-12',
}
const farquhar: Source = {
  title: 'Farquhar et al., Detecting hallucinations in large language models using semantic entropy (Nature, 2024)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750/',
  checked: '2026-12',
}
const alphabetSize: Source = {
  title: 'McCabe et al., Estimating Semantic Alphabet Size for LLM Uncertainty Quantification (ICLR 2026)',
  url: 'https://arxiv.org/abs/2509.14478',
  checked: '2026-12',
}

export const FACTUALITY: Record<string, MetricPractices> = {
  faithfulness: {
    kind: 'improve',
    items: [
      {
        action: [
          'Ask the model to answer according to the supplied text only, for example by presenting the passage as someone’s words and asking what that person says.',
          'Demandez au modèle de répondre uniquement d’après le texte fourni, par exemple en présentant le passage comme les propos d’une personne et en demandant ce qu’elle affirme.',
        ],
        finding: [
          'On questions whose passage contradicted what GPT-3.5 and Llama-2-7B-chat had memorised, this wording plus an explicit instruction made them fall back on memory less often. The study counted these fallbacks, not supported claims.',
          'Sur des questions dont le passage contredisait ce que GPT-3.5 et Llama-2-7B-chat avaient mémorisé, cette formulation, avec une consigne explicite, a réduit les retours à la mémoire. L’étude comptait ces retours, pas les affirmations soutenues.',
        ],
        limit: [
          'The method assumes that the passage is reliable: if it is wrong, the model will follow it more closely.',
          'La méthode suppose que le passage est fiable : s’il est faux, le modèle le suivra d’autant plus.',
        ],
        evidence: 'study',
        sources: [contextFaithful],
      },
      {
        action: [
          'Generate several answers with citations, then keep the one whose cited passages best support its sentences.',
          'Générez plusieurs réponses avec citations, puis gardez celle dont les passages cités soutiennent le mieux les phrases.',
        ],
        finding: [
          'With ChatGPT and 4 answers per question, the share of sentences fully supported by their citations, as judged by people, rose from 74.7 to 79.3% on ASQA and from 50.8 to 59.7% on ELI5 (long-answer questions).',
          'Avec ChatGPT et 4 réponses par question, la part de phrases entièrement soutenues par leurs citations, selon des humains, est passée de 74,7 à 79,3 % sur ASQA et de 50,8 à 59,7 % sur ELI5 (questions à réponse longue).',
        ],
        limit: [
          'You pay for several answers. The automatic score used to choose also overstates the gain: measure the result with another judge or with people.',
          'Vous payez plusieurs réponses. La note automatique qui sert à choisir surestime aussi le gain : mesurez le résultat avec un autre juge ou avec des humains.',
        ],
        evidence: 'study',
        sources: [alce],
      },
      {
        action: [
          'If you control decoding, favour the words that the document makes more likely, with a strength that adapts to each case (context-aware decoding).',
          'Si vous contrôlez le décodage, favorisez les mots que le document rend plus probables, avec une force adaptée à chaque cas (décodage guidé par le contexte).',
        ],
        finding: [
          'On news summaries, a fixed strength raised automatic factuality scores for eight models. In a later study with Llama3-70B, the adaptive version beat ordinary decoding on AlignScore, a consistency score, on three summary datasets.',
          'Sur des résumés d’actualité, une force fixe a amélioré les notes automatiques de factualité de huit modèles. Dans une étude ultérieure avec Llama3-70B, la version adaptative a dépassé le décodage ordinaire sur AlignScore, une note de cohérence, pour trois jeux de résumés.',
        ],
        limit: [
          'With a fixed strength, accuracy fell from 88.2 to 64.0% when the document and the model’s memory agreed. You also need access to the model’s token probabilities.',
          'Avec une force fixe, l’exactitude est tombée de 88,2 à 64,0 % quand le document et la mémoire du modèle concordaient. Il faut aussi accéder aux probabilités des mots.',
        ],
        evidence: 'study',
        sources: [cad, adacad],
      },
    ],
  },
  'context-precision': {
    kind: 'improve',
    items: [
      {
        action: [
          'Add a reranker: a model that reads the question and each retrieved passage together, then sorts the passages again.',
          'Ajoutez un reclasseur : un modèle qui lit ensemble la question et chaque passage trouvé, puis trie de nouveau les passages.',
        ],
        finding: [
          'On TREC-CAR, a BERT reranker raised mean average precision, a close relative of this metric, from 15.3 to 33.5 compared with tuned BM25 (keyword search). On BEIR, another reranker beat BM25 on 16 of 18 datasets (nDCG@10).',
          'Sur TREC-CAR, un reclasseur BERT a porté la précision moyenne (MAP), proche de cette métrique, de 15,3 à 33,5 face à BM25 réglé (recherche par mots-clés). Sur BEIR, un autre a battu BM25 sur 16 jeux sur 18 (nDCG@10).',
        ],
        limit: [
          'It cannot bring back a passage that the first search missed, and it is slow: about 450 ms per query on a GPU in BEIR, against 20 ms for BM25 on a CPU.',
          'Il ne peut pas récupérer un passage manqué par la première recherche, et il est lent : environ 450 ms par requête sur GPU dans BEIR, contre 20 ms pour BM25 sur CPU.',
        ],
        evidence: 'replicated',
        sources: [bertRerank, beir],
      },
      {
        action: [
          'Adapt the embedding model to your own documents, using generated questions that a reranker scores against your passages.',
          'Adaptez le modèle de vectorisation à vos documents, avec des questions générées qu’un reclasseur note face à vos passages.',
        ],
        finding: [
          'On six specialised datasets, this method (GPL) raised the average ranking score nDCG@10 from 45.2 to 51.5 compared with the same type of model trained only on general web questions.',
          'Sur six jeux de données spécialisés, cette méthode (GPL) a fait passer la note moyenne de classement nDCG@10 de 45,2 à 51,5, face au même type de modèle entraîné seulement sur des questions générales du web.',
        ],
        limit: [
          'The study measured nDCG@10, not Context Precision. Simply reranking the results of the unadapted model did almost as well on average (50.7), without retraining it.',
          'L’étude mesurait nDCG@10, pas Context Precision. Reclasser simplement les résultats du modèle non adapté faisait presque aussi bien en moyenne (50,7), sans le réentraîner.',
        ],
        evidence: 'study',
        sources: [gpl],
      },
    ],
  },
  'context-recall': {
    kind: 'improve',
    items: [
      {
        action: [
          'Combine keyword search (BM25) and embedding search, then merge the two lists, for example by reciprocal rank fusion, which adds up scores based on rank.',
          'Combinez la recherche par mots-clés (BM25) et la recherche vectorielle, puis fusionnez les deux listes, par exemple par fusion des rangs réciproques, qui additionne des notes fondées sur le rang.',
        ],
        finding: [
          'On three datasets outside the training domain, the hybrid found on average 9.5% more relevant documents than BM25 and 20.4% more than embeddings alone (relative Recall@1000). A second team also found hybrids better on most datasets.',
          'Sur trois jeux hors du domaine d’entraînement, l’hybride a trouvé en moyenne 9,5 % de documents pertinents de plus que BM25 et 20,4 % de plus que les vecteurs seuls (Recall@1000, en relatif). Une seconde équipe a aussi observé un avantage sur la plupart des jeux.',
        ],
        limit: [
          'These studies count documents among up to 1,000 results, not claims covered by a few passages. The gain can vanish: on FiQA, embeddings alone did as well.',
          'Ces études comptent des documents parmi 1 000 résultats au plus, pas des affirmations couvertes par quelques passages. Le gain peut disparaître : sur FiQA, les vecteurs seuls faisaient aussi bien.',
        ],
        evidence: 'replicated',
        sources: [chenHybrid, bruch],
      },
      {
        action: [
          'Test several chunk sizes, for example from 64 to 1,024 tokens, on your own questions and with your own embedding model.',
          'Testez plusieurs tailles de découpage, par exemple de 64 à 1 024 tokens, sur vos questions et avec votre modèle de vectorisation.',
        ],
        finding: [
          'No size won everywhere. Finding the right chunk in first place worked best with 64 tokens on SQuAD (short factual answers), while on TechQA (technical) it rose from 16.5% with 128 tokens to 61.3% with 512.',
          'Aucune taille ne gagne partout. Trouver le bon morceau en première place marchait mieux avec 64 tokens sur SQuAD (réponses courtes), alors que sur TechQA (technique) le taux passait de 16,5 % avec 128 tokens à 61,3 % avec 512.',
        ],
        limit: [
          'The study used two embedding models, no overlap between chunks and partly artificial long documents. At an equal number of chunks, larger ones also send more text to the model.',
          'L’étude portait sur deux modèles de vectorisation, sans chevauchement, avec des documents longs en partie artificiels. À nombre égal, des morceaux plus grands envoient aussi plus de texte au modèle.',
        ],
        evidence: 'study',
        sources: [chunkSize],
      },
      {
        action: [
          'If your embedding search is weak in your field, have an LLM write a hypothetical answer and search with that text (HyDE).',
          'Si votre recherche vectorielle est faible dans votre domaine, faites rédiger une réponse hypothétique par un LLM et cherchez avec ce texte (HyDE).',
        ],
        finding: [
          'With Contriever, an embedding model trained without labels, HyDE raised Recall@1000 from 74.6 to 88.0% on TREC DL19 and from 75.4 to 84.4% on DL20 (web search).',
          'Avec Contriever, un modèle de vectorisation entraîné sans annotations, HyDE a fait passer le Recall@1000 de 74,6 à 88,0 % sur TREC DL19 et de 75,4 à 84,4 % sur DL20 (recherche web).',
        ],
        limit: [
          'A study of 11 expansion techniques and 24 retrieval models found that such expansions help weak models but generally harm the ranking of strong ones. Test before adopting it.',
          'Une étude de 11 techniques d’expansion et 24 modèles de recherche montre qu’elles aident les modèles faibles, mais dégradent en général le classement des plus forts. Testez avant d’adopter.',
        ],
        evidence: 'study',
        sources: [hyde, weller],
      },
    ],
  },
  'answer-relevancy': {
    kind: 'improve',
    items: [
      {
        action: [
          'When a question can be understood in several ways, have the system ask a short clarifying question before it answers.',
          'Quand une question peut se comprendre de plusieurs façons, faites poser au système une courte question de précision avant de répondre.',
        ],
        finding: [
          'Two teams found that language models answered ambiguous questions more accurately after a clarification (GPT-3 and Llama 2 in one study, GPT-3 models in the other). They measured accuracy, not this relevancy score.',
          'Deux équipes ont constaté que des modèles de langue répondaient plus justement aux questions ambiguës après une précision (GPT-3 et Llama 2 dans une étude, des modèles GPT-3 dans l’autre). Elles mesuraient l’exactitude, pas cette note de pertinence.',
        ],
        limit: [
          'Asking every time adds needless turns to clear questions, and sometimes lowered accuracy by leading the conversation off-topic.',
          'Demander à chaque fois ajoute des échanges inutiles pour les questions claires, et a parfois réduit l’exactitude en faisant dévier la conversation.',
        ],
        evidence: 'replicated',
        sources: [clarify, clam],
      },
      {
        action: [
          'Use a model trained to follow instructions and tuned on human preferences rather than a raw language model.',
          'Utilisez un modèle entraîné à suivre des consignes et ajusté sur des préférences humaines, plutôt qu’un modèle de langue brut.',
        ],
        finding: [
          'Human raters judged that InstructGPT, tuned this way, failed to follow the right instruction less often than GPT-3, on real user requests. This is a human judgement, not the relevancy score of this card.',
          'Des évaluateurs humains ont jugé qu’InstructGPT, ajusté ainsi, manquait moins souvent la bonne consigne que GPT-3, sur de vraies demandes d’utilisateurs. C’est un jugement humain, pas la note de pertinence de cette fiche.',
        ],
        limit: [
          'Such a model can also hedge too much: the authors saw it give several possible answers to a simple question that had one fairly clear answer.',
          'Un tel modèle peut aussi être trop prudent : les auteurs l’ont vu donner plusieurs réponses possibles à une question simple qui en avait une assez claire.',
        ],
        evidence: 'study',
        sources: [instructGpt],
      },
    ],
    note: [
      'We found no solid study showing that a technique raises this exact score. These practices rest on neighbouring measures: accuracy after clarification and human judgement of instruction following.',
      'Nous n’avons pas trouvé d’étude solide montrant qu’une technique améliore cette note précise. Ces pratiques s’appuient sur des mesures voisines : l’exactitude après précision et le jugement humain sur le respect des consignes.',
    ],
  },
  'noise-sensitivity': {
    kind: 'improve',
    items: [
      {
        action: [
          'Before writing the answer, remove the passages that resemble the question but do not help to answer it.',
          'Avant de rédiger la réponse, retirez les passages qui ressemblent à la question mais n’aident pas à y répondre.',
        ],
        finding: [
          'With Llama 2, one such passage placed next to the right document cut accuracy from 0.56 to 0.43 or 0.46, depending on its position. In another study, filtering with a small entailment model kept retrieval from hurting. Both measured accuracy.',
          'Avec Llama 2, un seul passage de ce type ajouté au bon document a fait chuter l’exactitude de 0,56 à 0,43 ou 0,46 selon sa position. Dans une autre étude, un petit modèle d’implication servant de filtre a évité que la recherche ne nuise. Toutes deux mesuraient l’exactitude.',
        ],
        limit: [
          'The filter also throws away useful passages, which reduced the gains when retrieval was helpful. Watch Context Recall.',
          'Le filtre écarte aussi des passages utiles, ce qui a réduit les gains quand la recherche aidait. Surveillez Context Recall.',
        ],
        evidence: 'study',
        sources: [powerOfNoise, yoran],
      },
      {
        action: [
          'If you fine-tune the model, mix useful and irrelevant passages in its training examples.',
          'Si vous ajustez le modèle, mélangez des passages utiles et des passages hors sujet dans ses exemples d’entraînement.',
        ],
        finding: [
          'Two teams found that models trained on such mixtures answered better with imperfect retrieval than models trained only on the best passages. In one, 1,000 examples were enough. Both measured the accuracy of answers.',
          'Deux équipes ont constaté que des modèles entraînés sur de tels mélanges répondaient mieux, avec une recherche imparfaite, que ceux entraînés sur les seuls meilleurs passages. Dans l’une, 1 000 exemples suffisaient. Toutes deux mesuraient l’exactitude.',
        ],
        limit: [
          'The best mixture varied from one dataset to another, and the tests stayed in the training domain or close to it. Check again when your documents change.',
          'Le meilleur mélange variait d’un jeu de données à l’autre, et les tests restaient dans le domaine d’entraînement ou proches de lui. Vérifiez de nouveau quand vos documents changent.',
        ],
        evidence: 'replicated',
        sources: [yoran, raft],
      },
      {
        action: [
          'State in the prompt that the model may ignore irrelevant information.',
          'Précisez dans la consigne que le modèle peut ignorer les informations hors sujet.',
        ],
        finding: [
          'On school maths problems with one irrelevant sentence added, this instruction raised the accuracy of code-davinci-002 from 72.4 to 77.8% with step-by-step prompting. This was not a document search test.',
          'Sur des problèmes de maths scolaires où l’on avait ajouté une phrase hors sujet, cette consigne a fait passer l’exactitude de code-davinci-002 de 72,4 à 77,8 % avec un raisonnement par étapes. Ce n’était pas un test de recherche documentaire.',
        ],
        limit: [
          'The gain is partial and uneven: it was almost nil for one of the newer model’s prompts, and a single irrelevant sentence could still mislead the models.',
          'Le gain est partiel et inégal : il était presque nul pour l’une des consignes du modèle plus récent, et une seule phrase hors sujet pouvait encore tromper les modèles.',
        ],
        evidence: 'study',
        sources: [distracted],
      },
    ],
  },
  factscore: {
    kind: 'improve',
    items: [
      {
        action: [
          'Give the model retrieved passages from a reliable source before it writes, instead of relying on its memory.',
          'Donnez au modèle des passages tirés d’une source fiable avant qu’il rédige, au lieu de compter sur sa mémoire.',
        ],
        finding: [
          'On biographies, adding Wikipedia passages raised FActScore from 39.1 to 55.4 for Llama 2 7B in one study, and from 44.5 to 78.0 in another with a different set-up.',
          'Sur des biographies, l’ajout de passages de Wikipédia a fait passer le FActScore de Llama 2 7B de 39,1 à 55,4 dans une étude, et de 44,5 à 78,0 dans une autre, au protocole différent.',
        ],
        limit: [
          'Here the texts were written from Wikipedia and checked against Wikipedia. The gain shows agreement with that source, not truth beyond it.',
          'Ici, les textes étaient rédigés d’après Wikipédia et vérifiés avec Wikipédia. Le gain montre l’accord avec cette source, pas la vérité au-delà.',
        ],
        evidence: 'replicated',
        sources: [flame, selfRag],
      },
      {
        action: [
          'Have the model write questions that check its draft, answer them without seeing the draft again, then correct the text.',
          'Faites rédiger au modèle des questions qui vérifient son brouillon, faites-le y répondre sans revoir ce brouillon, puis corrigez le texte.',
        ],
        finding: [
          'On biographies written by Llama 65B, this chain of verification raised FActScore from 55.9 to 71.4 in its most complete version, without any external source.',
          'Sur des biographies rédigées par Llama 65B, cette chaîne de vérification a fait passer le FActScore de 55,9 à 71,4 dans sa version la plus complète, sans aucune source externe.',
        ],
        limit: [
          'The texts became shorter (12.3 facts on average instead of 16.6), generation costs more, and the model cannot correct what it does not know.',
          'Les textes sont devenus plus courts (12,3 faits en moyenne au lieu de 16,6), la génération coûte plus cher, et le modèle ne peut pas corriger ce qu’il ignore.',
        ],
        evidence: 'study',
        sources: [cove],
      },
      {
        action: [
          'Fine-tune the model to prefer, among its own answers, those with the highest share of confirmed facts (preference optimisation, DPO).',
          'Ajustez le modèle pour qu’il préfère, parmi ses propres réponses, celles qui ont la plus forte part de faits confirmés (optimisation par préférences, DPO).',
        ],
        finding: [
          'On biographies, the share of correct facts of Llama 2 7B went from 70.1 to 89.5% in one study, and FActScore from 37.9 to 41.6 in a second team’s pilot, compared with ordinary fine-tuning.',
          'Sur des biographies, la part de faits corrects de Llama 2 7B est passée de 70,1 à 89,5 % dans une étude, et le FActScore de 37,9 à 41,6 dans l’essai d’une seconde équipe, face à un ajustement ordinaire.',
        ],
        limit: [
          'Use the model’s own answers: in the second study, preferring texts written with retrieved documents lowered FActScore to 23.5.',
          'Partez des réponses du modèle lui-même : dans la seconde étude, préférer des textes rédigés avec des documents retrouvés a fait tomber le FActScore à 23,5.',
        ],
        evidence: 'replicated',
        sources: [factTune, flame],
      },
    ],
  },
  'correct-given-attempted': {
    kind: 'improve',
    items: [
      {
        action: [
          'Let the system answer only above a confidence threshold, and choose this threshold on a validation set from the curve of accuracy against share of questions answered.',
          'Ne laissez répondre le système qu’au-dessus d’un seuil de confiance, choisi sur des données de validation d’après la courbe de l’exactitude en fonction de la part de questions traitées.',
        ],
        finding: [
          'In document-based question answering, combining the model’s confidence with a check that the passages are sufficient raised the share of correct answers among those given by 2 to 10% for Gemini, GPT and Gemma.',
          'En réponse à des questions sur documents, combiner la confiance du modèle et un contrôle vérifiant que les passages suffisent a augmenté de 2 à 10 % la part de réponses justes parmi celles données, pour Gemini, GPT et Gemma.',
        ],
        limit: [
          'The higher the threshold, the fewer questions get an answer. The sufficiency check added nothing for Gemma 27B on Musique, where its accuracy was low.',
          'Plus le seuil est haut, moins de questions reçoivent une réponse. Le contrôle des passages n’a rien apporté à Gemma 27B sur Musique, où son exactitude était faible.',
        ],
        evidence: 'study',
        sources: [sufficientContext],
      },
      {
        action: [
          'When you fine-tune, find the questions the model does not know and teach it to express its doubt on them, instead of forcing the right answer.',
          'Lors d’un ajustement, repérez les questions que le modèle ne sait pas traiter et apprenez-lui à y exprimer son doute, au lieu d’imposer la bonne réponse.',
        ],
        finding: [
          'In one study, accuracy on the questions answered was 61.8%, against 43.0% for a model trained to answer everything. Another team also found better accuracy on answered questions with this approach.',
          'Dans une étude, l’exactitude sur les questions traitées était de 61,8 %, contre 43,0 % pour un modèle entraîné à répondre à tout. Une autre équipe a aussi observé une meilleure exactitude sur les questions traitées.',
        ],
        limit: [
          'In the first study, the model then answered only 58.7% of the questions. Part of the gain comes from leaving out the hard ones.',
          'Dans la première étude, le modèle ne répondait alors qu’à 58,7 % des questions. Une partie du gain vient de l’abandon des plus difficiles.',
        ],
        evidence: 'replicated',
        sources: [gekhman, rTuning],
      },
      {
        action: [
          'State the scoring rule in the prompt: answer only above a confidence $t$, 1 point if right, 0 for “I don’t know”, and a penalty of $t/(1-t)$ if wrong.',
          'Annoncez le barème dans la consigne : ne répondre qu’au-dessus d’une confiance $t$, 1 point si c’est juste, 0 pour « je ne sais pas », et une pénalité de $t/(1-t)$ si c’est faux.',
        ],
        finding: [
          'With this rule, answering is worth more on average than abstaining only if the probability of being right exceeds $t$. With plain right-or-wrong marking, abstaining is never the best choice.',
          'Avec ce barème, répondre rapporte en moyenne plus que s’abstenir seulement si la probabilité d’avoir raison dépasse $t$. Avec une note juste ou faux, s’abstenir n’est jamais le meilleur choix.',
        ],
        limit: [
          'This is a mathematical result about the rule, not a measured gain. It helps only if the model can judge its own confidence.',
          'C’est un résultat mathématique sur le barème, pas un gain mesuré. Il n’aide que si le modèle sait évaluer sa propre confiance.',
        ],
        evidence: 'theory',
        sources: [kalai],
      },
    ],
  },
  'semantic-entropy': {
    kind: 'measure',
    items: [
      {
        action: [
          'Sample the answers at a moderate temperature, between 0.5 and 1, keep it fixed and report it with the score.',
          'Tirez les réponses à une température modérée, entre 0,5 et 1, gardez-la fixe et indiquez-la avec la note.',
        ],
        finding: [
          'With OPT models on TriviaQA and CoQA, 0.5 separated right from wrong answers best among the values tested. The later Nature study used 1 and did not find the method very sensitive to sampling details.',
          'Avec des modèles OPT sur TriviaQA et CoQA, 0,5 séparait le mieux les réponses justes et fausses parmi les valeurs testées. L’étude ultérieure de Nature utilisait 1 et n’a pas trouvé la méthode très sensible aux détails du tirage.',
        ],
        limit: [
          'The best value may differ for your model. At 1.5, many answers no longer made sense and grouping them by meaning became unreliable.',
          'La meilleure valeur peut changer avec votre modèle. À 1,5, beaucoup de réponses n’avaient plus de sens et leur regroupement devenait peu fiable.',
        ],
        evidence: 'study',
        sources: [kuhn, farquhar],
      },
      {
        action: [
          'Take about ten answers per question, and present the value obtained by counting them as a probable underestimate.',
          'Prenez une dizaine de réponses par question, et présentez la valeur obtenue par comptage comme une sous-estimation probable.',
        ],
        finding: [
          'On CoQA, going beyond 10 answers, up to 20, did not significantly improve error detection. But a later study shows that counting so few answers underestimates the true entropy on average, because some meanings never appear.',
          'Sur CoQA, dépasser 10 réponses, jusqu’à 20, n’améliorait pas nettement la détection des erreurs. Mais une étude ultérieure montre que compter si peu de réponses sous-estime en moyenne la vraie entropie, car certains sens n’apparaissent jamais.',
        ],
        limit: [
          'Ten may be enough to rank questions by risk, not to know the exact entropy. Errors in grouping can also push the value up.',
          'Dix réponses peuvent suffire pour classer les questions par risque, pas pour connaître l’entropie exacte. Des erreurs de regroupement peuvent aussi faire monter la valeur.',
        ],
        evidence: 'study',
        sources: [kuhn, alphabetSize],
      },
      {
        action: [
          'Give the question together with the answers to the model that groups them by meaning, then check a sample of its decisions by hand.',
          'Donnez la question avec les réponses au modèle qui les regroupe par sens, puis vérifiez à la main un échantillon de ses décisions.',
        ],
        finding: [
          'The authors compared 300 decisions per dataset with human labels: about 93% were right on TriviaQA and 95% on CoQA. The question matters because “Paris” alone does not state the same thing as a full sentence.',
          'Les auteurs ont comparé 300 décisions par jeu de données à des annotations humaines : environ 93 % étaient justes sur TriviaQA et 95 % sur CoQA. La question compte, car « Paris » seul ne dit pas la même chose qu’une phrase complète.',
        ],
        limit: [
          'These rates concern short answers. In the same study, the accuracy of the grouping fell to 61% at a temperature of 1.5. Long texts must first be split into claims.',
          'Ces taux concernent des réponses courtes. Dans la même étude, la justesse du regroupement tombait à 61 % à une température de 1,5. Les textes longs doivent d’abord être découpés en affirmations.',
        ],
        evidence: 'study',
        sources: [kuhn, farquhar],
      },
    ],
  },
}
