import type { MetricPractices, Source } from '../../types'

const lindenbauer2025: Source = {
  title: 'Lindenbauer et al., The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management (NeurIPS 2025 workshop)',
  url: 'https://arxiv.org/abs/2508.21433',
  checked: '2026-12',
}
const han2024: Source = {
  title: 'Han et al., Token-Budget-Aware LLM Reasoning (arXiv 2024)',
  url: 'https://arxiv.org/abs/2412.18547',
  checked: '2026-12',
}
const jiang2023: Source = {
  title: 'Jiang et al., LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression (arXiv 2023)',
  url: 'https://arxiv.org/abs/2310.06839',
  checked: '2026-12',
}
const chen2023: Source = {
  title: 'Chen et al., FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance (arXiv 2023)',
  url: 'https://arxiv.org/abs/2305.05176',
  checked: '2026-12',
}
const ong2025: Source = {
  title: 'Ong et al., RouteLLM: Learning to Route LLMs with Preference Data (ICLR 2025)',
  url: 'https://arxiv.org/abs/2406.18665',
  checked: '2026-12',
}
const guo2026: Source = {
  title: 'Guo et al., EET: Experience-Driven Early Termination for Cost-Efficient Software Engineering Agents (arXiv 2026)',
  url: 'https://arxiv.org/abs/2601.05777',
  checked: '2026-12',
}
const wang2026fail: Source = {
  title: 'Wang et al., Fail-Fast, Restart-Smart: Early Failure Prediction and Restart for SWE Agentic Tasks (arXiv 2026)',
  url: 'https://arxiv.org/abs/2608.03222',
  checked: '2026-12',
}
const kapoor2024: Source = {
  title: 'Kapoor et al., AI Agents That Matter (arXiv 2024)',
  url: 'https://arxiv.org/abs/2407.01502',
  checked: '2026-12',
}
const anthropicCaching: Source = {
  title: 'Anthropic, Prompt caching (Claude API documentation)',
  url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching',
  checked: '2026-12',
}
const lumer2026: Source = {
  title: 'Lumer et al., Don’t Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks (arXiv 2026)',
  url: 'https://arxiv.org/abs/2601.06007',
  checked: '2026-12',
}
const zheng2023: Source = {
  title: 'Zheng et al., SGLang: Efficient Execution of Structured Language Model Programs (arXiv 2023)',
  url: 'https://arxiv.org/abs/2312.07104',
  checked: '2026-12',
}
const peng2023: Source = {
  title: 'Peng et al., AI Revolution on Chat Bot: Evidence from a Randomized Controlled Experiment (arXiv 2024)',
  url: 'https://arxiv.org/abs/2401.10956',
  checked: '2026-12',
}
const wang2026alibaba: Source = {
  title: 'Wang et al., Agentic AI and Human-in-the-Loop Interventions: Field Experimental Evidence from Alibaba’s Customer Service Operations (arXiv 2026)',
  url: 'https://arxiv.org/abs/2605.14830',
  checked: '2026-12',
}
const disorbo2026: Source = {
  title: 'DosSantos DiSorbo & Ju, Act or Escalate? Evaluating Escalation Behavior in Automation with Language Models (arXiv 2026)',
  url: 'https://arxiv.org/abs/2604.08588',
  checked: '2026-12',
}
const geifman2017: Source = {
  title: 'Geifman & El-Yaniv, Selective Classification for Deep Neural Networks (arXiv 2017)',
  url: 'https://arxiv.org/abs/1705.08500',
  checked: '2026-12',
}

export const COST: Record<string, MetricPractices> = {
  'tokens-per-task': {
    kind: 'improve',
    items: [
      {
        action: [
          'In a long agent run, replace old tool results with a short placeholder, and keep the recent ones and the agent’s own reasoning.',
          'Dans une longue exécution d’agent, remplacez les anciens résultats d’outils par une courte mention, et gardez les plus récents ainsi que le raisonnement de l’agent.',
        ],
        finding: [
          'On code repair tasks (SWE-bench Verified), this halved the cost per task in four of five model settings, for example 1.29 to 0.61 dollars with Qwen3-Coder 480B, by reducing the tokens read again. Summarising with a model did no better overall.',
          'Sur des tâches de correction de code (SWE-bench Verified), le coût par tâche a été divisé par deux dans quatre réglages de modèle sur cinq, par exemple de 1,29 à 0,61 dollar avec Qwen3-Coder 480B, grâce à moins de tokens relus. Résumer avec un modèle n’a pas fait mieux globalement.',
        ],
        limit: [
          'Success can suffer: with Gemini 2.5 Flash in reasoning mode, it fell from 40.4 to 36.4%. The gain is small on short runs, and the tests cover software tasks only.',
          'La réussite peut en souffrir : avec Gemini 2.5 Flash en mode raisonnement, elle est passée de 40,4 à 36,4 %. Le gain est faible sur les exécutions courtes, et les tests ne portent que sur des tâches de logiciel.',
        ],
        evidence: 'study',
        sources: [lindenbauer2025],
      },
      {
        action: [
          'For step-by-step reasoning, have the model estimate how many tokens the question needs, then state that budget in the prompt.',
          'Pour un raisonnement par étapes, faites estimer au modèle le nombre de tokens nécessaires à la question, puis indiquez ce budget dans le prompt.',
        ],
        finding: [
          'On question sets that are mostly mathematics, this cut output tokens by 67% on average compared with ordinary step-by-step reasoning, with less than 3 points of accuracy lost.',
          'Sur des jeux de questions surtout mathématiques, cela a réduit les tokens de sortie de 67 % en moyenne par rapport au raisonnement par étapes habituel, avec moins de 3 points d’exactitude perdus.',
        ],
        limit: [
          'A budget that is too tight backfires: the model ignores it and may write more than with a reasonable budget. On the hardest set (college level), accuracy fell from 78 to 70%.',
          'Un budget trop serré produit l’effet inverse : le modèle l’ignore et peut écrire plus qu’avec un budget raisonnable. Sur le jeu le plus difficile (niveau universitaire), l’exactitude est passée de 78 à 70 %.',
        ],
        evidence: 'study',
        sources: [han2024],
      },
      {
        action: [
          'For long documents, use a small model to keep only the passages and words useful to the question before calling the large one.',
          'Pour de longs documents, utilisez un petit modèle pour ne garder que les passages et les mots utiles à la question avant d’appeler le grand.',
        ],
        finding: [
          'With LongLLMLingua and GPT-3.5-Turbo, answers to questions over several documents improved by up to 21.4% with about 4 times fewer input tokens, when the useful document was buried in the middle.',
          'Avec LongLLMLingua et GPT-3.5-Turbo, les réponses à des questions sur plusieurs documents ont progressé de 21,4 % au plus avec environ 4 fois moins de tokens en entrée, quand le document utile était noyé au milieu.',
        ],
        limit: [
          'The text is compressed again for each question, which prevents it from being reused from the cache, and the small model has its own cost. The authors warn that it may work less well when the link between question and text is subtle.',
          'Le texte est compressé à nouveau pour chaque question, ce qui empêche de le réutiliser depuis le cache, et le petit modèle a son propre coût. Les auteurs préviennent que l’effet peut être moindre si le lien entre question et texte est subtil.',
        ],
        evidence: 'study',
        sources: [jiang2023],
      },
    ],
  },
  'cost-per-success': {
    kind: 'improve',
    items: [
      {
        action: [
          'Send easy requests to a cheap model and call the expensive one only when needed, with a router or a check of the first answer.',
          'Confiez les demandes faciles à un modèle bon marché et n’appelez le plus cher qu’en cas de besoin, avec un routeur ou un contrôle de la première réponse.',
        ],
        finding: [
          'FrugalGPT classified financial headlines at a fifth of the cost of GPT-4, with accuracy of 0.872 against 0.857. RouteLLM divided costs by 3.66 on MT Bench compared with random routing, at 95% of GPT-4’s quality.',
          'FrugalGPT a classé des titres financiers pour un cinquième du coût de GPT-4, avec une exactitude de 0,872 contre 0,857. RouteLLM a divisé les coûts par 3,66 sur MT Bench par rapport à un routage au hasard, à 95 % de la qualité de GPT-4.',
        ],
        limit: [
          'The gain depends on the task: only about 1.4 to 1.5 times on MMLU and GSM8K. A router trained on questions unlike yours can do no better than chance, so keep labelled examples of your own.',
          'Le gain dépend de la tâche : seulement 1,4 à 1,5 fois environ sur MMLU et GSM8K. Un routeur entraîné sur des questions différentes des vôtres peut ne pas faire mieux que le hasard : gardez des exemples annotés de votre cas.',
        ],
        evidence: 'replicated',
        sources: [chen2023, ong2025],
      },
      {
        action: [
          'Stop runs that are likely to fail early, using a signal learned from past runs rather than a simple limit on the number of steps.',
          'Arrêtez tôt les exécutions qui vont sans doute échouer, d’après un signal appris sur les exécutions passées plutôt qu’avec une simple limite d’étapes.',
        ],
        finding: [
          'On SWE-bench Verified (code repair), one method cut the total cost by 32% on average, with at most 0.2 points of success lost. Another saved 14.6 to 20.4% of tokens with four models.',
          'Sur SWE-bench Verified (correction de code), une méthode a réduit le coût total de 32 % en moyenne, avec au plus 0,2 point de réussite perdu. Une autre a économisé 14,6 à 20,4 % des tokens avec quatre modèles.',
        ],
        limit: [
          'Some runs that would have succeeded are stopped too: about 5% of them in the second study. A plain limit on steps saved more (41.4%) but lowered success by 10.7%. Both studies concern code only.',
          'On arrête aussi des exécutions qui auraient réussi : environ 5 % d’entre elles dans la seconde étude. Une simple limite d’étapes économisait plus (41,4 %), mais faisait baisser la réussite de 10,7 %. Les deux études ne portent que sur du code.',
        ],
        evidence: 'replicated',
        sources: [guo2026, wang2026fail],
      },
      {
        action: [
          'Before adopting a complex agent, compare it at equal success with a simple baseline, such as one model that retries when a check fails.',
          'Avant d’adopter un agent complexe, comparez-le à réussite égale à une solution simple, comme un seul modèle qui recommence quand un contrôle échoue.',
        ],
        finding: [
          'On the HumanEval coding tasks, retrying with a gradually higher temperature matched the best agent, with no significant difference in accuracy. One of the complex agents cost over 50 times more.',
          'Sur les exercices de code HumanEval, recommencer en augmentant peu à peu la température a égalé le meilleur agent, sans différence significative d’exactitude. L’un des agents complexes coûtait plus de 50 fois plus cher.',
        ],
        limit: [
          'Retrying works here because example tests say whether the code is right. Without a reliable automatic check, the simple baseline loses this advantage.',
          'Recommencer fonctionne ici parce que des tests d’exemple disent si le code est juste. Sans contrôle automatique fiable, la solution simple perd cet avantage.',
        ],
        evidence: 'study',
        sources: [kapoor2024],
      },
    ],
  },
  'cache-hit-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Keep tool definitions and instructions strictly identical from one request to the next, and place the cache breakpoint just after them, before anything that varies.',
          'Gardez les définitions d’outils et les consignes strictement identiques d’une requête à l’autre, et placez le point de cache juste après elles, avant tout ce qui varie.',
        ],
        finding: [
          'Anthropic’s documentation requires an identical beginning, and explains that a breakpoint placed on a block containing the time never gives a hit. A study of agents adds that changing the list of tools invalidates the prefix.',
          'La documentation d’Anthropic exige un début identique, et explique qu’un point de cache posé sur un bloc contenant l’heure ne donne jamais de réutilisation. Une étude sur les agents ajoute que modifier la liste des outils invalide le préfixe.',
        ],
        limit: [
          'The rules depend on the supplier. At Anthropic, a prompt that is too short is not cached, and an entry expires after 5 minutes without use by default.',
          'Les règles dépendent du fournisseur. Chez Anthropic, un prompt trop court n’est pas mis en cache, et une entrée expire par défaut après 5 minutes sans utilisation.',
        ],
        evidence: 'guidance',
        sources: [anthropicCaching, lumer2026],
      },
      {
        action: [
          'If you run your own server, process waiting requests that share the longest cached prefix first, instead of in order of arrival.',
          'Si vous gérez votre propre serveur, traitez d’abord les requêtes en attente qui partagent le plus long préfixe en cache, plutôt que dans l’ordre d’arrivée.',
        ],
        finding: [
          'In SGLang, this order reached 96% of the best possible hit rate on average over the paper’s test programs. The authors also prove that it is optimal for a batch known in advance, if the cache can hold the longest request.',
          'Dans SGLang, cet ordre a atteint en moyenne 96 % du meilleur taux possible sur les programmes de test de l’article. Les auteurs prouvent aussi qu’il est optimal pour un lot connu d’avance, si le cache peut contenir la plus longue requête.',
        ],
        limit: [
          'A request with a rare prefix may wait a very long time: the authors report this risk and leave it unsolved. Requests with nothing in common gain nothing.',
          'Une requête au préfixe rare peut attendre très longtemps : les auteurs signalent ce risque sans le résoudre. Des requêtes sans rien en commun n’y gagnent rien.',
        ],
        evidence: 'study',
        sources: [zheng2023],
      },
    ],
  },
  'resolution-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Let users ask in their own words and answer from your support documents, instead of making them go through a menu, and test the change on randomly chosen conversations.',
          'Laissez les utilisateurs poser leur question avec leurs mots et répondez à partir de vos documents d’aide, au lieu d’imposer un menu, et testez ce changement sur des conversations tirées au hasard.',
        ],
        finding: [
          'In a randomised trial at Microsoft (1,413 sessions of developers with access problems), 7.9% of sessions ended with a request for an engineer, against 17.1% with the menu. The trial counts these requests, not confirmed resolutions.',
          'Dans un essai randomisé chez Microsoft (1\u00a0413 sessions de développeurs ayant un problème d’accès), 7,9 % des sessions ont fini par une demande d’ingénieur, contre 17,1 % avec le menu. L’essai compte ces demandes, pas les résolutions confirmées.',
        ],
        limit: [
          'Fewer requests for help do not prove satisfaction. In an experiment at Alibaba, entrusting chats to an AI agent did not significantly change repeat contacts, but lowered ratings by 0.41 points out of 5 compared with human advisers.',
          'Moins de demandes d’aide ne prouve pas la satisfaction. Dans une expérience chez Alibaba, confier des conversations à un agent d’IA n’a pas changé nettement les retours de clients, mais a fait baisser les notes de 0,41 point sur 5 par rapport à des conseillers humains.',
        ],
        evidence: 'study',
        sources: [peng2023, wang2026alibaba],
      },
    ],
    note: [
      'The evidence is thin here. The field studies we found measure neighbouring quantities (requests for a person, repeat contacts, answers judged correct), not the resolution rate of an AI assistant as defined on this page.',
      'Les preuves sont minces ici. Les études de terrain trouvées mesurent des grandeurs voisines (demandes d’aide humaine, retours de clients, réponses jugées correctes), pas le taux de résolution d’un assistant d’IA tel que défini sur cette page.',
    ],
  },
  'escalation-rate': {
    kind: 'measure',
    items: [
      {
        action: [
          'Set the escalation threshold from the costs: pass the case on when the probability of being right is below $1-c_h/c_e$, where $c_h$ is the cost of a human review and $c_e$ that of an error.',
          'Fixez le seuil d’escalade d’après les coûts : transmettez le cas quand la probabilité d’avoir raison est inférieure à $1-c_h/c_e$, où $c_h$ est le coût d’une reprise humaine et $c_e$ celui d’une erreur.',
        ],
        finding: [
          'It is proved that this threshold minimises the expected cost when the probabilities are reliable. If an error costs four times a review, the agent should escalate below 75%. The right rate therefore follows from your costs, not from a general target.',
          'Il est prouvé que ce seuil minimise le coût attendu quand les probabilités sont fiables. Si une erreur coûte quatre fois une reprise, l’agent doit transmettre en dessous de 75 %. Le bon taux découle donc de vos coûts, pas d’une cible générale.',
        ],
        limit: [
          'Language models often misjudge their own reliability: in the same paper, most of the eight tested were poorly calibrated, some too confident and others not enough. Check the probabilities on your own cases first.',
          'Les modèles de langage jugent souvent mal leur propre fiabilité : dans le même article, la plupart des huit modèles testés étaient mal calibrés, certains trop sûrs d’eux et d’autres pas assez. Vérifiez d’abord ces probabilités sur vos propres cas.',
        ],
        evidence: 'theory',
        sources: [disorbo2026],
      },
      {
        action: [
          'Never report this rate alone: give next to it the error rate on the cases the agent kept, and draw one against the other for several thresholds.',
          'Ne publiez jamais ce taux seul : donnez à côté le taux d’erreur sur les cas gardés par l’agent, et tracez l’un en fonction de l’autre pour plusieurs seuils.',
        ],
        finding: [
          'A system that may decline to answer is described by two quantities, the share of cases it handles and its error on them; the curve linking them sums up its performance. Escalation is the complement of the first.',
          'Un système qui peut refuser de répondre se décrit par deux grandeurs, la part des cas qu’il traite et son erreur sur ceux-ci ; la courbe qui les relie résume ses performances. L’escalade est le complément de la première.',
        ],
        limit: [
          'This framework comes from classification, where each answer is right or wrong. For an agent, you must have a sample of kept cases reviewed, and a curve drawn on past requests no longer holds if the requests change.',
          'Ce cadre vient de la classification, où chaque réponse est juste ou fausse. Pour un agent, il faut faire relire un échantillon des cas gardés, et une courbe tracée sur d’anciennes demandes ne vaut plus si les demandes changent.',
        ],
        evidence: 'theory',
        sources: [geifman2017],
      },
      {
        action: [
          'Break the rate down by reason and by moment: separate cases beyond the agent’s abilities from those passed on because the customer was already unhappy.',
          'Décomposez le taux par motif et par moment : séparez les cas qui dépassent l’agent de ceux transmis parce que le client était déjà mécontent.',
        ],
        finding: [
          'At Alibaba, chats passed on for a technical limit ended with ratings and repeat contacts similar to those handled by people. Those passed on after signs of frustration had 6 points more repeat contacts and ratings 0.93 points lower out of 5.',
          'Chez Alibaba, les conversations transmises pour une limite technique ont fini avec des notes et des retours de clients semblables à celles traitées par des personnes. Celles transmises après des signes d’agacement ont eu 6 points de retours en plus et des notes plus basses de 0,93 point sur 5.',
        ],
        limit: [
          'These groups were compared with similar chats, not drawn at random: the gap does not prove that an earlier handover would have been enough. The agent handled only simple, standard requests.',
          'Ces groupes ont été comparés à des conversations semblables, et non tirés au sort : l’écart ne prouve pas qu’un transfert plus précoce aurait suffi. L’agent ne traitait que des demandes simples et standardisées.',
        ],
        evidence: 'study',
        sources: [wang2026alibaba],
      },
    ],
    note: [
      'There is little direct research on this rate for AI assistants in service. The first two practices rest on general decision theory, the third on a single field experiment.',
      'Il existe peu de recherches directes sur ce taux pour les assistants d’IA en service. Les deux premières pratiques reposent sur la théorie générale de la décision, la troisième sur une seule expérience de terrain.',
    ],
  },
}
