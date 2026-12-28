import type { MetricPractices, Source } from '../../types'

const yang2024: Source = {
  title: 'Yang et al., SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering (NeurIPS 2024)',
  url: 'https://arxiv.org/abs/2405.15793',
  checked: '2026-12',
}
const huang2024: Source = {
  title: 'Huang et al., Large Language Models Cannot Self-Correct Reasoning Yet (ICLR 2024)',
  url: 'https://arxiv.org/abs/2310.01798',
  checked: '2026-12',
}
const kamoi2024: Source = {
  title: 'Kamoi et al., When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs (arXiv 2024)',
  url: 'https://arxiv.org/abs/2406.01297',
  checked: '2026-12',
}
const yao2024: Source = {
  title: 'Yao et al., τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains (ICLR 2025)',
  url: 'https://arxiv.org/abs/2406.12045',
  checked: '2026-12',
}
const wang2024: Source = {
  title: 'Wang et al., Planning In Natural Language Improves LLM Search For Code Generation (arXiv 2024)',
  url: 'https://arxiv.org/abs/2409.03733',
  checked: '2026-12',
}
const chen2022: Source = {
  title: 'Chen et al., CodeT: Code Generation with Generated Tests (arXiv 2022)',
  url: 'https://arxiv.org/abs/2207.10397',
  checked: '2026-12',
}
const brown2024: Source = {
  title: 'Brown et al., Large Language Monkeys: Scaling Inference Compute with Repeated Sampling (arXiv 2024)',
  url: 'https://arxiv.org/abs/2407.21787',
  checked: '2026-12',
}
const reddy2026: Source = {
  title: 'Reddy et al., Reason Less, Verify More: Deterministic Gates Recover a Silent Policy-Violation Failure Mode in Tool-Using LLM Agents (arXiv 2026)',
  url: 'https://arxiv.org/abs/2607.07405',
  checked: '2026-12',
}
const mishra2025: Source = {
  title: 'Mishra et al., How Can Input Reformulation Improve Tool Usage Accuracy in a Complex Dynamic Environment? A Study on τ-bench (Findings of EMNLP 2025)',
  url: 'https://aclanthology.org/2025.findings-emnlp.1250',
  checked: '2026-12',
}
const kwa2025: Source = {
  title: 'Kwa et al., Measuring AI Ability to Complete Long Software Tasks (arXiv 2025)',
  url: 'https://arxiv.org/abs/2503.14499',
  checked: '2026-12',
}
const barry2026: Source = {
  title: 'Barry, Impact of modeling assumptions on time horizon results (METR research note, 2026)',
  url: 'https://metr.org/notes/2026-03-20-impact-of-modelling-assumptions-on-time-horizon-results/',
  checked: '2026-12',
}
const kwa2026: Source = {
  title: 'Kwa, Clarifying limitations of time horizon (METR research note, 2026)',
  url: 'https://metr.org/notes/2026-01-22-time-horizon-limitations/',
  checked: '2026-12',
}
const mazumder2026: Source = {
  title: 'Mazumder & Lia, AgentCheck: A Reproduce–Intervene–Mitigate Workbench for LLM Agents over MCP (arXiv 2026)',
  url: 'https://arxiv.org/abs/2607.11098',
  checked: '2026-12',
}
const awsRetry: Source = {
  title: 'AWS Well-Architected, Reliability Pillar, REL05-BP03 Control and limit retry calls',
  url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_limit_retries.html',
  checked: '2026-12',
}
const vuddanti2026: Source = {
  title: 'Vuddanti et al., PALADIN: Self-Correcting Language Model Agents to Cure Tool-Failure Cases (ICLR 2026)',
  url: 'https://arxiv.org/abs/2509.25238',
  checked: '2026-12',
}
const zhang2026: Source = {
  title: 'Zhang et al., Robust Tool Use via Fission-GRPO: Learning to Recover from Execution Errors (ACL 2026)',
  url: 'https://aclanthology.org/2026.acl-long.1880',
  checked: '2026-12',
}

export const SUCCESS: Record<string, MetricPractices> = {
  'task-success-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Give the agent tools designed for a language model: a few simple actions, short feedback, and a guard that rejects invalid edits.',
          'Donnez à l’agent des outils pensés pour un modèle de langage : peu d’actions, simples, des retours courts et un garde-fou qui refuse les modifications invalides.',
        ],
        finding: [
          'On 300 software bugs to fix (SWE-bench Lite), GPT-4 Turbo solved 18% with such an interface, against 11% with a plain Linux shell. Without the guard on edits, it fell to 15%.',
          'Sur 300 bugs logiciels à corriger (SWE-bench Lite), GPT-4 Turbo en résout 18 % avec une telle interface, contre 11 % avec un simple terminal Linux. Sans le garde-fou, il retombe à 15 %.',
        ],
        limit: [
          'Measured on code repair only. The settings matter: showing the agent whole files, or only 30 lines at a time, lowered the result.',
          'Mesuré uniquement sur la correction de code. Les réglages comptent : montrer des fichiers entiers, ou seulement 30 lignes à la fois, fait baisser le résultat.',
        ],
        evidence: 'study',
        sources: [yang2024],
      },
      {
        action: [
          'Have the agent correct itself from an outside signal (a test, a tool, a database), not from a simple rereading of its own answer.',
          'Faites corriger l’agent à partir d’un signal extérieur (un test, un outil, une base de données), et non d’une simple relecture de sa réponse.',
        ],
        finding: [
          'Asked to review its own answers to maths problems, GPT-4 Turbo went from 91.5% to 88% correct. A survey of the field concludes that correction works well when reliable outside feedback exists.',
          'Invité à relire ses réponses à des problèmes de maths, GPT-4 Turbo passe de 91,5 % à 88 % de bonnes réponses. Une revue du domaine conclut que la correction marche bien avec un retour extérieur fiable.',
        ],
        limit: [
          'The drop was measured on reasoning questions, not on complete agents. The survey also notes that large-scale fine-tuning can make self-correction work.',
          'La baisse a été mesurée sur des questions de raisonnement, pas sur des agents complets. La revue note aussi qu’un réentraînement à grande échelle peut rendre l’autocorrection efficace.',
        ],
        evidence: 'study',
        sources: [huang2024, kamoi2024],
      },
      {
        action: [
          'Write the business rules in the agent’s instructions, above all those that common sense does not reveal.',
          'Écrivez les règles métier dans les instructions de l’agent, surtout celles que le bon sens ne permet pas de deviner.',
        ],
        finding: [
          'In a simulated airline service with complex rules (τ-bench), removing the rules from the instructions took GPT-4o from 33.2% to 10.8% success.',
          'Dans un service client aérien simulé, aux règles complexes (τ-bench), retirer les règles des instructions fait passer GPT-4o de 33,2 % à 10,8 % de réussite.',
        ],
        limit: [
          'The effect depends on the rules and the model: only 4.4 points in the retail domain, where rules are close to common sense, and almost nothing for GPT-3.5 on the airline tasks.',
          'L’effet dépend des règles et du modèle : 4,4 points seulement dans le commerce, où les règles sont proches du bon sens, et presque rien pour GPT-3.5 sur les tâches aériennes.',
        ],
        evidence: 'study',
        sources: [yao2024],
      },
    ],
  },
  'pass-at-k': {
    kind: 'improve',
    items: [
      {
        action: [
          'Make the attempts really different: ask for several solution ideas in plain language first, then write one program per idea.',
          'Rendez les essais vraiment différents : demandez d’abord plusieurs idées de solution en langage courant, puis un programme par idée.',
        ],
        finding: [
          'On LiveCodeBench (programming problems), with 200 attempts, this raised pass@200 from 60.6% to 73.0% for GPT-4o, compared with simply repeating the same request.',
          'Sur LiveCodeBench (problèmes de programmation), avec 200 essais, le pass@200 de GPT-4o passe de 60,6 % à 73,0 %, par rapport à une simple répétition de la même demande.',
        ],
        limit: [
          'The authors note that the method often lowers pass@1 for several models. It pays off only if you do make several attempts and can check them.',
          'Les auteurs notent que la méthode fait souvent baisser le pass@1 pour plusieurs modèles. Elle n’est utile que si vous faites vraiment plusieurs essais et savez les vérifier.',
        ],
        evidence: 'study',
        sources: [wang2024],
      },
      {
        action: [
          'For code, have the model also write tests, then keep the program that agrees best with those tests and with the other programs.',
          'Pour du code, faites aussi écrire des tests par le modèle, puis gardez le programme qui s’accorde le mieux avec ces tests et avec les autres programmes.',
        ],
        finding: [
          'With 100 programs per HumanEval problem, this choice raised the pass@1 of the code-davinci-002 model from 47.0% to 65.8%: part of the potential of many attempts reaches the user.',
          'Avec 100 programmes par problème de HumanEval, ce tri fait passer le pass@1 du modèle code-davinci-002 de 47,0 % à 65,8 % : une partie du potentiel des essais multiples profite à l’utilisateur.',
        ],
        limit: [
          'It sorts the attempts, it does not create good ones: pass@100 out of 100 programs stays the same. On harder contest problems, pass@1 only went from 0.7% to 2.1%.',
          'Ce tri n’ajoute aucune bonne réponse : le pass@100 sur 100 programmes ne change pas. Sur des problèmes de concours plus durs, le pass@1 passe seulement de 0,7 % à 2,1 %.',
        ],
        evidence: 'study',
        sources: [chen2022],
      },
      {
        action: [
          'Increase the number of attempts only where an automatic check can recognise the right one; do not count on a majority vote.',
          'N’augmentez le nombre d’essais que si un contrôle automatique sait reconnaître le bon ; ne comptez pas sur un vote majoritaire.',
        ],
        finding: [
          'On maths problems (Llama-3-8B), going from 100 to 10,000 attempts raised the share of problems solved at least once from 82.9% to 98.4%. Voting or a scoring model gained at most one point.',
          'Sur des problèmes de maths (Llama-3-8B), passer de 100 à 10 000 essais porte la part de problèmes résolus au moins une fois de 82,9 % à 98,4 %. Le vote ou un modèle de notation gagnent au plus un point.',
        ],
        limit: [
          'Even automatic checks make mistakes: in the same study, 11.3% of the software problems had unstable tests, which do not always give the same verdict.',
          'Même un contrôle automatique se trompe : dans la même étude, 11,3 % des problèmes logiciels avaient des tests instables, qui ne donnent pas toujours le même verdict.',
        ],
        evidence: 'study',
        sources: [brown2024],
      },
    ],
  },
  'pass-hat-k': {
    kind: 'improve',
    items: [
      {
        action: [
          'Before any action that changes data, check the business rule with ordinary code and refuse the call if it breaks the rule.',
          'Avant toute action qui modifie des données, vérifiez la règle métier par du code classique et refusez l’appel s’il l’enfreint.',
        ],
        finding: [
          'On 50 simulated airline tasks with GPT-4o mini, four such checks raised $\\text{pass}^{\\wedge}5$ from 8% to 26%, and the success of a single attempt from 29.6% to 42%.',
          'Sur 50 tâches aériennes simulées avec GPT-4o mini, quatre contrôles de ce type font passer $\\text{pass}^{\\wedge}5$ de 8 % à 26 %, et la réussite d’un essai isolé de 29,6 % à 42 %.',
        ],
        limit: [
          'One domain, and one check brought most of the gain; another was wrong 95% of the time it fired. It adds little when the tools already enforce the rules, and a blocked agent does not always recover.',
          'Un seul domaine, et un seul contrôle apporte l’essentiel du gain ; un autre bloquait à tort 95 % du temps. L’apport est faible si les outils appliquent déjà les règles, et l’agent bloqué ne s’en sort pas toujours.',
        ],
        evidence: 'study',
        sources: [reddy2026],
      },
      {
        action: [
          'Before the agent decides, restate the user’s request together with the rules and the tools that apply to it.',
          'Avant que l’agent ne décide, reformulez la demande de l’utilisateur avec les règles et les outils qui la concernent.',
        ],
        finding: [
          'On τ-bench with GPT-4o, this raised $\\text{pass}^{\\wedge}5$ from 0.26 to 0.37 in retail and from 0.20 to 0.30 in the airline domain, compared with plain function calling.',
          'Sur τ-bench avec GPT-4o, $\\text{pass}^{\\wedge}5$ passe de 0,26 à 0,37 dans le commerce et de 0,20 à 0,30 dans l’aérien, par rapport à l’appel de fonctions simple.',
        ],
        limit: [
          'Tested on this benchmark only. In retail, the success of a single attempt was slightly lower (0.58 against 0.61): the gain is in consistency, not in average success.',
          'Testé sur ce seul banc d’essai. Dans le commerce, la réussite d’un essai isolé est un peu plus basse (0,58 contre 0,61) : on gagne en régularité, pas en réussite moyenne.',
        ],
        evidence: 'study',
        sources: [mishra2025],
      },
    ],
    note: [
      'Few studies measure $\\text{pass}^{\\wedge}k$ itself. Both results come from the same family of simulated customer-service tasks; check them on your own tasks.',
      'Peu d’études mesurent $\\text{pass}^{\\wedge}k$ lui-même. Ces deux résultats viennent de la même famille de tâches de service client simulé ; vérifiez-les sur vos propres tâches.',
    ],
  },
  'time-horizon': {
    kind: 'measure',
    items: [
      {
        action: [
          'Compute the confidence interval by resampling at three levels: task families, then tasks, then attempts.',
          'Calculez l’intervalle de confiance en retirant au hasard à trois niveaux : familles de tâches, puis tâches, puis essais.',
        ],
        finding: [
          'METR uses this method, because similar tasks are not independent. Its intervals have often spanned a factor of about 2 in each direction, so a gap of 10 or 20% between two models means little.',
          'METR utilise cette méthode, car des tâches voisines ne sont pas indépendantes. Ses intervalles couvrent souvent un facteur 2 environ de chaque côté : un écart de 10 ou 20 % entre deux modèles ne dit presque rien.',
        ],
        limit: [
          'The interval covers the choice of tasks and chance, not errors in the human times or in the shape of the curve. The factor of 2 is specific to METR’s set of tasks.',
          'L’intervalle couvre le choix des tâches et le hasard, pas les erreurs sur les temps humains ni sur la forme de la courbe. Le facteur 2 est propre au jeu de tâches de METR.',
        ],
        evidence: 'study',
        sources: [kwa2025, kwa2026, barry2026],
      },
      {
        action: [
          'Refit the horizon with several curve shapes and publish the range obtained, above all when the model nears the longest tasks.',
          'Recalculez l’horizon avec plusieurs formes de courbe et publiez la fourchette obtenue, surtout quand le modèle approche des tâches les plus longues.',
        ],
        finding: [
          'On METR’s data, reasonable alternatives to the logistic curve lowered the 50% horizon of recent models by up to 35%, and raised the 80% horizon by up to 100%.',
          'Sur les données de METR, des courbes de remplacement raisonnables baissent l’horizon à 50 % des modèles récents jusqu’à 35 %, et augmentent l’horizon à 80 % jusqu’à 100 %.',
        ],
        limit: [
          'This does not replace long tasks: METR’s set had none over 30 hours, and its author sees the choice of tasks as the main uncertainty. This is a research note, not a peer-reviewed paper.',
          'Cela ne remplace pas des tâches longues : METR n’en avait aucune de plus de 30 heures, et l’auteur voit dans le choix des tâches la première incertitude. C’est une note de recherche, non relue par des pairs.',
        ],
        evidence: 'study',
        sources: [barry2026],
      },
      {
        action: [
          'Have several people do each task under timed conditions, take the geometric mean of their times, and say how many times were only estimated.',
          'Faites chronométrer plusieurs personnes par tâche, prenez la moyenne géométrique de leurs temps, et dites combien de durées ont seulement été estimées.',
        ],
        finding: [
          'In METR’s data, 80% of individual timings fall within a factor of about 3 of the assumed true length, and 80% of the estimates made without timing within a factor of 4.',
          'Dans les données de METR, 80 % des chronométrages individuels sont à un facteur 3 environ de la durée supposée vraie, et 80 % des durées estimées sans chronomètre à un facteur 4.',
        ],
        limit: [
          'Averaging reduces the noise but not a bias in who is timed: METR’s author notes that top engineers would be faster than the professionals it recruited.',
          'La moyenne réduit le bruit, pas le biais lié aux personnes choisies : l’auteur de METR note que les meilleurs ingénieurs iraient plus vite que les professionnels recrutés.',
        ],
        evidence: 'study',
        sources: [barry2026, kwa2026],
      },
    ],
    note: [
      'These practices concern the measurement. Almost all the evidence comes from METR, which created the metric: independent checks are still rare.',
      'Ces pratiques portent sur la mesure. Presque toutes les preuves viennent de METR, qui a créé la métrique : les vérifications indépendantes restent rares.',
    ],
  },
  'fault-robustness': {
    kind: 'improve',
    items: [
      {
        action: [
          'Retry brief failures in the code around the tool, with a growing, slightly random delay and a maximum number of tries.',
          'Relancez les pannes passagères dans le code qui entoure l’outil, avec un délai croissant, un peu aléatoire, et un nombre d’essais limité.',
        ],
        finding: [
          'On a Llama agent, an automatic retry raised the scenarios handled correctly from 3 to 10 out of 10 for timeouts, and from 5 to 10 for tool errors. The delay and the cap are AWS recommendations.',
          'Sur un agent Llama, une relance automatique fait passer les scénarios bien gérés de 3 à 10 sur 10 pour les délais dépassés, et de 5 à 10 pour les erreurs d’outil. Le délai et le plafond sont des conseils d’AWS.',
        ],
        limit: [
          'Only ten scenarios per fault, on the weakest agent tested. A retry does nothing for outdated data, and AWS warns that repeating an action that is not safe to repeat can duplicate its effects.',
          'Dix scénarios par panne seulement, sur l’agent le plus faible testé. Relancer ne corrige pas une donnée périmée, et AWS rappelle que répéter une action non répétable peut en doubler les effets.',
        ],
        evidence: 'study',
        sources: [mazumder2026, awsRetry],
      },
      {
        action: [
          'If you train the model, include failed calls followed by a good recovery, not only runs where everything works.',
          'Si vous entraînez le modèle, ajoutez des appels en échec suivis d’une bonne reprise, et pas seulement des exécutions où tout marche.',
        ],
        finding: [
          'Two teams measured more recoveries after an error: from 24% to 90% for a 12B model against the untrained model, and 5.7 points more for an 8B model against ordinary reinforcement learning.',
          'Deux équipes mesurent plus de reprises après une erreur : de 24 % à 90 % pour un modèle 12B face au modèle non entraîné, et 5,7 points de plus pour un modèle 8B face à un apprentissage par renforcement ordinaire.',
        ],
        limit: [
          'Both measure the recovery rate, not this ratio. The larger gain comes from simulated failures, scored by another language model; real breakdowns may differ.',
          'Les deux mesurent le taux de reprise, pas ce rapport. Le gain le plus fort vient de pannes simulées et notées par un autre modèle de langage ; les pannes réelles peuvent différer.',
        ],
        evidence: 'replicated',
        sources: [vuddanti2026, zhang2026],
      },
    ],
    note: [
      'We found no study that improves this exact ratio. The evidence is about recovering from errors, which should support it.',
      'Nous n’avons trouvé aucune étude qui améliore ce rapport précis. Les preuves portent sur la reprise après erreur, qui devrait y contribuer.',
    ],
  },
}
