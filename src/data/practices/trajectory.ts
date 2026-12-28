import type { MetricPractices, Source } from '../../types'

const gan2025: Source = {
  title: 'Gan & Sun, RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation (arXiv 2025)',
  url: 'https://arxiv.org/abs/2505.03275',
  checked: '2026-12',
}
const paramanayakam2025: Source = {
  title: 'Paramanayakam et al., Less is More: Optimizing Function Calling for LLM Execution on Edge Devices (DATE 2025)',
  url: 'https://arxiv.org/abs/2411.15399',
  checked: '2026-12',
}
const yuan2024: Source = {
  title: 'Yuan et al., EASYTOOL: Enhancing LLM-based Agents with Concise Tool Instruction (arXiv 2024)',
  url: 'https://arxiv.org/abs/2401.06201',
  checked: '2026-12',
}
const hsieh2023: Source = {
  title: 'Hsieh et al., Tool Documentation Enables Zero-Shot Tool-Usage with Large Language Models (arXiv 2023)',
  url: 'https://arxiv.org/abs/2308.00675',
  checked: '2026-12',
}
const shen2023: Source = {
  title: 'Shen et al., TaskBench: Benchmarking Large Language Models for Task Automation (arXiv 2023)',
  url: 'https://arxiv.org/abs/2311.18760',
  checked: '2026-12',
}
const zhang2023: Source = {
  title: 'Zhang et al., Don’t Fine-Tune, Decode: Syntax Error-Free Tool Use via Constrained Decoding (arXiv 2023)',
  url: 'https://arxiv.org/abs/2310.07075',
  checked: '2026-12',
}
const wang2024awm: Source = {
  title: 'Wang et al., Agent Workflow Memory (arXiv 2024)',
  url: 'https://arxiv.org/abs/2409.07429',
  checked: '2026-12',
}
const wang2024code: Source = {
  title: 'Wang et al., Executable Code Actions Elicit Better LLM Agents (ICML 2024)',
  url: 'https://arxiv.org/abs/2402.01030',
  checked: '2026-12',
}
const qian2025: Source = {
  title: 'Qian et al., SMART: Self-Aware Agent for Tool Overuse Mitigation (arXiv 2025)',
  url: 'https://arxiv.org/abs/2502.11435',
  checked: '2026-12',
}
const zeng2026: Source = {
  title: 'Zeng et al., The Tool-Overuse Illusion: Why Does LLM Prefer External Tools over Internal Knowledge? (arXiv 2026)',
  url: 'https://arxiv.org/abs/2604.19749',
  checked: '2026-12',
}
const tam2024: Source = {
  title: 'Tam et al., Let Me Speak Freely? A Study on the Impact of Format Restrictions on Performance of Large Language Models (arXiv 2024)',
  url: 'https://arxiv.org/abs/2408.02442',
  checked: '2026-12',
}
const geng2025: Source = {
  title: 'Geng et al., JSONSchemaBench: A Rigorous Benchmark of Structured Outputs for Language Models (arXiv 2025)',
  url: 'https://arxiv.org/abs/2501.10868',
  checked: '2026-12',
}
const awsRetry: Source = {
  title: 'AWS Well-Architected, Reliability Pillar, REL05-BP03 Control and limit retry calls',
  url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_limit_retries.html',
  checked: '2026-12',
}
const chen2026: Source = {
  title: 'Chen et al., DeLoop: Repeated Actions as Self-Supervision for Long-Horizon Agents (arXiv 2026)',
  url: 'https://arxiv.org/abs/2610.19376',
  checked: '2026-12',
}
const gumaan2026: Source = {
  title: 'Gumaan, Feedback That Backfires: Why Small Language Model Agents Repeat the Call They Just Watched Fail (arXiv 2026)',
  url: 'https://arxiv.org/abs/2608.23651',
  checked: '2026-12',
}
const zhu2025: Source = {
  title: 'Zhu et al., MultiAgentBench: Evaluating the Collaboration and Competition of LLM agents (arXiv 2025)',
  url: 'https://arxiv.org/abs/2503.01935',
  checked: '2026-12',
}
const ma2024: Source = {
  title: 'Ma et al., AgentBoard: An Analytical Evaluation Board of Multi-turn LLM Agents (NeurIPS Datasets and Benchmarks 2024)',
  url: 'https://arxiv.org/abs/2401.13178',
  checked: '2026-12',
}

export const TRAJECTORY: Record<string, MetricPractices> = {
  'tool-call-accuracy': {
    kind: 'improve',
    items: [
      {
        action: [
          'Show the model only the tools useful for the request, picked by a search step, instead of the whole catalogue.',
          'Ne montrez au modèle que les outils utiles à la demande, choisis par une étape de recherche, au lieu de tout le catalogue.',
        ],
        finding: [
          'With one Qwen model on web-search tasks, the right tool server was chosen 43% of the time after such a search, against 14% with the full list. Another team saw better tool choice on most small models tested.',
          'Avec un modèle Qwen sur des tâches de recherche web, le bon serveur d’outils est choisi dans 43 % des cas après ce tri, contre 14 % avec la liste entière. Une autre équipe voit un meilleur choix pour la plupart des petits modèles testés.',
        ],
        limit: [
          'If the search misses the right tool, the model cannot call it; the first study sees this step weaken with very large catalogues. It made only about 20 trials per method. Both measure the choice of tool, not the order of calls.',
          'Si la recherche oublie le bon outil, le modèle ne peut pas l’appeler ; la première étude la voit faiblir sur de très grands catalogues. Elle ne compte qu’une vingtaine d’essais par méthode. Les deux mesurent le choix de l’outil, pas l’ordre des appels.',
        ],
        evidence: 'replicated',
        sources: [gan2025, paramanayakam2025],
      },
      {
        action: [
          'Rewrite long tool documentation as a short instruction: what the tool does, its parameters, and an example of use.',
          'Réécrivez les longues documentations d’outils en une consigne courte : ce que fait l’outil, ses paramètres et un exemple d’usage.',
        ],
        finding: [
          'On 100 ToolBench requests checked by three people, models given such instructions invented fewer tool names and passed fewer invalid parameters than with the original documentation.',
          'Sur 100 demandes de ToolBench vérifiées par trois personnes, les modèles ainsi guidés inventent moins de noms d’outils et passent moins de paramètres invalides qu’avec la documentation d’origine.',
        ],
        limit: [
          'The study counts invalid calls. A valid call can still carry the wrong value, which this metric also penalises. The models tested date from 2023.',
          'L’étude compte les appels invalides. Un appel valide peut encore contenir une mauvaise valeur, que cette métrique pénalise aussi. Les modèles testés datent de 2023.',
        ],
        evidence: 'study',
        sources: [yuan2024],
      },
    ],
  },
  'tool-call-f1': {
    kind: 'improve',
    items: [
      {
        action: [
          'Give the model the documentation of each tool, before spending time on collecting examples of use.',
          'Donnez au modèle la documentation de chaque outil, avant de passer du temps à réunir des exemples d’usage.',
        ],
        finding: [
          'On 50 cloud command-line tasks with 200 tools unknown to GPT-3.5, F1 went from 0.13 to 0.45 with the documentation alone, against 0.19 at best on average with examples alone.',
          'Sur 50 tâches en ligne de commande avec 200 outils inconnus de GPT-3.5, le F1 passe de 0,13 à 0,45 avec la seule documentation, contre 0,19 au mieux en moyenne avec les seuls exemples.',
        ],
        limit: [
          'F1 stays below 0.5, so documentation is not enough. It was also too long to give in full: a search step chose the pages, and can miss the right one.',
          'Le F1 reste sous 0,5 : la documentation ne suffit pas. Elle était aussi trop longue pour être donnée en entier : une recherche choisissait les pages, et peut manquer la bonne.',
        ],
        evidence: 'study',
        sources: [hsieh2023],
      },
      {
        action: [
          'Add one or two complete examples of a request with its expected calls, above all for a small model.',
          'Ajoutez un ou deux exemples complets de demande avec les appels attendus, surtout pour un petit modèle.',
        ],
        finding: [
          'On everyday-service tasks (TaskBench), two examples raised the F1 of tool choice from 72% to 92% for CodeLlama-13B, but only from 97% to 98% for GPT-4.',
          'Sur des tâches de services du quotidien (TaskBench), deux exemples font passer le F1 du choix d’outil de 72 % à 92 % pour CodeLlama-13B, mais seulement de 97 % à 98 % pour GPT-4.',
        ],
        limit: [
          'This F1 covers the names of the tools; with parameter values, the scores are lower. Another study found no gain from examples once the documentation was provided.',
          'Ce F1 porte sur le nom des outils ; avec les valeurs des paramètres, les scores sont plus bas. Une autre étude ne trouve aucun gain à ajouter des exemples quand la documentation est fournie.',
        ],
        evidence: 'study',
        sources: [shen2023, hsieh2023],
      },
    ],
  },
  'trajectory-match': {
    kind: 'improve',
    items: [
      {
        action: [
          'Give the agent short, uniform tool instructions, so that it finds the expected sequence of calls more easily.',
          'Donnez à l’agent des consignes d’outils courtes et uniformes, pour qu’il trouve plus facilement la suite d’appels attendue.',
        ],
        finding: [
          'On a movie website with 55 tools (RestBench), the share of runs containing the reference path in order rose with ChatGPT and with Vicuna-13B, compared with the original descriptions.',
          'Sur un site de films doté de 55 outils (RestBench), la part d’exécutions contenant le chemin de référence dans l’ordre augmente avec ChatGPT et avec Vicuna-13B, par rapport aux descriptions d’origine.',
        ],
        limit: [
          'This corresponds to the “in order” level: extra calls are not penalised. Nothing shows the same gain for an exact match.',
          'Cela correspond au niveau « dans l’ordre » : les appels en plus ne sont pas pénalisés. Rien ne montre le même gain pour une correspondance exacte.',
        ],
        evidence: 'study',
        sources: [yuan2024],
      },
      {
        action: [
          'With an open model, constrain generation so that it can only write existing tool names and valid arguments.',
          'Avec un modèle ouvert, contraignez la génération pour qu’il ne puisse écrire que des noms d’outils existants et des arguments valides.',
        ],
        finding: [
          'With an agent based on Vicuna, the share of outputs containing the reference path went from 20.6% to 36% on a music service, and from 15% to 23% on a movie website.',
          'Avec un agent fondé sur Vicuna, la part de sorties contenant le chemin de référence passe de 20,6 % à 36 % sur un service de musique, et de 15 % à 23 % sur un site de films.',
        ],
        limit: [
          'The model starts from very low and often made syntax errors. A model that already writes valid calls has less to gain, and a valid call can still be the wrong step.',
          'Le modèle part de très bas et faisait souvent des erreurs de syntaxe. Un modèle qui écrit déjà des appels valides a moins à gagner, et un appel valide peut rester une mauvaise étape.',
        ],
        evidence: 'study',
        sources: [zhang2023],
      },
      {
        action: [
          'Extract reusable routines from correct past runs, and give them to the agent for similar tasks.',
          'Tirez des procédures réutilisables des exécutions passées correctes, et donnez-les à l’agent pour des tâches semblables.',
        ],
        finding: [
          'On recorded web tasks (Mind2Web, GPT-4), steps matching the reference went from 36.2% to 45.1%, and tasks where every step matched from 2.0% to 4.8%.',
          'Sur des tâches web enregistrées (Mind2Web, GPT-4), les étapes conformes à la référence passent de 36,2 % à 45,1 %, et les tâches entièrement conformes de 2,0 % à 4,8 %.',
        ],
        limit: [
          'Complete matches remain rare. The authors note that routines drawn from wrong runs can harm, and that agents struggle to see when to depart from a routine.',
          'Les correspondances complètes restent rares. Les auteurs notent que des procédures tirées d’exécutions fausses peuvent nuire, et que l’agent voit mal quand il doit s’en écarter.',
        ],
        evidence: 'study',
        sources: [wang2024awm],
      },
    ],
    note: [
      'Raise this score only if the reference path is really the right one. These studies use close variants of the metric, on models from 2023.',
      'Ne cherchez à augmenter ce score que si le chemin de référence est vraiment le bon. Ces études utilisent des variantes proches de la métrique, sur des modèles de 2023.',
    ],
  },
  'calls-per-run': {
    kind: 'improve',
    items: [
      {
        action: [
          'Let a capable model act by writing code that chains several tools, rather than one call per turn.',
          'Laissez un modèle performant agir en écrivant du code qui enchaîne plusieurs outils, plutôt qu’un appel par tour.',
        ],
        finding: [
          'On 82 tasks with several tools, GPT-4 Turbo needed 5.5 turns on average with code, against 7.6 with JSON calls, and solved more tasks (74% against 52%). Turns fell for 12 of the 17 models tested.',
          'Sur 82 tâches à plusieurs outils, GPT-4 Turbo utilise 5,5 tours en moyenne avec du code, contre 7,6 avec des appels JSON, et réussit plus de tâches (74 % contre 52 %). Les tours baissent pour 12 des 17 modèles testés.',
        ],
        limit: [
          'This lowers the calls to the model, not necessarily those to the tools, since one block of code can contain several. Weak models gained little, and running generated code requires an isolated environment.',
          'Cela réduit les appels au modèle, pas forcément les appels d’outils : un bloc de code peut en contenir plusieurs. Les modèles faibles y gagnent peu, et le code généré doit tourner dans un environnement isolé.',
        ],
        evidence: 'study',
        sources: [wang2024code],
      },
      {
        action: [
          'If you train the model, teach it when a tool is unnecessary, or reward efficiency as well as the right answer.',
          'Si vous entraînez le modèle, apprenez-lui quand un outil est inutile, ou récompensez la sobriété autant que la bonne réponse.',
        ],
        finding: [
          'One team cut tool use by 24% on average while improving results. Another, on maths, went from 5.1 to 1.7 tool turns for a 7B model, with accuracy down by 1.1 points on average.',
          'Une équipe réduit l’usage des outils de 24 % en moyenne tout en améliorant les résultats. Une autre, en maths, passe de 5,1 à 1,7 tours d’outil pour un modèle 7B, avec 1,1 point d’exactitude en moins en moyenne.',
        ],
        limit: [
          'Valid when the model can answer by itself. The first study also has a counter-example: a 24B model lost about 6 points in maths by using its tools less.',
          'Valable quand le modèle peut répondre seul. La première étude contient aussi un contre-exemple : un modèle 24B perd environ 6 points en maths en utilisant moins ses outils.',
        ],
        evidence: 'replicated',
        sources: [qian2025, zeng2026],
      },
      {
        action: [
          'For recurring tasks, give the agent routines drawn from past successes, so that it does not search for the path again.',
          'Pour des tâches récurrentes, donnez à l’agent des procédures tirées de réussites passées, pour qu’il ne cherche pas de nouveau le chemin.',
        ],
        finding: [
          'On simulated websites (WebArena, GPT-4), the agent took 5.9 steps on average, against 7.9 for the basic agent, while solving more tasks (35.5% against 15%).',
          'Sur des sites web simulés (WebArena, GPT-4), l’agent fait 5,9 étapes en moyenne, contre 7,9 pour l’agent de base, tout en réussissant plus de tâches (35,5 % contre 15 %).',
        ],
        limit: [
          'The gain assumes that tasks resemble one another. A routine drawn from a wrong run can lower the results, and building routines costs extra model calls.',
          'Le gain suppose des tâches qui se ressemblent. Une procédure tirée d’une exécution fausse peut dégrader les résultats, et construire ces procédures demande des appels supplémentaires.',
        ],
        evidence: 'study',
        sources: [wang2024awm],
      },
    ],
    note: [
      'Fewer calls is not a goal in itself: always check that the success rate does not fall.',
      'Réduire les appels n’est pas un but en soi : vérifiez toujours que le taux de réussite ne baisse pas.',
    ],
  },
  'tool-error-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Constrain generation with the tool’s schema, so that the model cannot write an unknown name or a malformed argument.',
          'Contraignez la génération avec le schéma de l’outil, pour que le modèle ne puisse écrire ni nom inconnu ni argument mal formé.',
        ],
        finding: [
          'On ToolEval, this brought the tasks with a syntax error to 0 for ToolLLM and Mistral-7B, against 21 to 100% without the constraint, and more tasks were completed.',
          'Sur ToolEval, les tâches avec erreur de syntaxe tombent à 0 pour ToolLLM et Mistral-7B, contre 21 à 100 % sans contrainte, et davantage de tâches aboutissent.',
        ],
        limit: [
          'A valid call can still be wrong, and breakdowns of the service remain. One study saw a strict format harm reasoning; another, with other prompts, saw a slight gain. Test it on your case.',
          'Un appel valide peut rester faux, et les pannes du service demeurent. Une étude voit un format strict nuire au raisonnement ; une autre, avec d’autres consignes, voit un léger gain. Testez sur votre cas.',
        ],
        evidence: 'study',
        sources: [zhang2023, tam2024, geng2025],
      },
      {
        action: [
          'Describe each tool with a short instruction and a usage scenario, rather than its name and signature alone.',
          'Décrivez chaque outil par une consigne courte et un cas d’usage, plutôt que par son seul nom et sa signature.',
        ],
        finding: [
          'On maths problems solved with calculation tools, the share of tasks with a tool error fell from 9.4% to 2.3% for ChatGPT, and from 20.3% to 10.2% for Vicuna-30B, against an agent guided by examples.',
          'Sur des problèmes de maths résolus avec des outils de calcul, la part de tâches avec une erreur d’outil passe de 9,4 % à 2,3 % pour ChatGPT et de 20,3 % à 10,2 % pour Vicuna-30B, face à un agent guidé par des exemples.',
        ],
        limit: [
          'Only 13 simple tools and about 130 problems. The study counts tasks with at least one error, not failed calls, and says nothing about breakdowns of the service.',
          'Seulement 13 outils simples et environ 130 problèmes. L’étude compte les tâches avec au moins une erreur, pas les appels en échec, et ne dit rien des pannes du service.',
        ],
        evidence: 'study',
        sources: [yuan2024],
      },
      {
        action: [
          'Sort errors before retrying: retry brief failures with a growing, slightly random delay, never a refused permission or a wrong configuration.',
          'Triez les erreurs avant de relancer : relancez les pannes passagères avec un délai croissant, un peu aléatoire, jamais un droit refusé ni une mauvaise configuration.',
        ],
        finding: [
          'AWS recommends this because spaced retries let an overloaded service recover, whereas an error of permission or configuration will not go away by itself. It gives no measured gain.',
          'AWS le recommande, car des relances espacées laissent un service surchargé se rétablir, alors qu’une erreur de droit ou de configuration ne disparaît pas seule. Aucun gain chiffré n’est donné.',
        ],
        limit: [
          'Retries at several layers multiply the load, and repeating an action that is not safe to repeat can duplicate its effects. Keep counting the first failures, or the rate will hide them.',
          'Des relances à plusieurs niveaux multiplient la charge, et répéter une action non répétable peut en doubler les effets. Continuez à compter les premiers échecs, sinon le taux les cache.',
        ],
        evidence: 'guidance',
        sources: [awsRetry],
      },
    ],
  },
  'loop-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Keep the full history of actions as long as it fits, and measure the loop rate again whenever you start summarising it.',
          'Gardez l’historique complet des actions tant qu’il tient dans le contexte, et mesurez de nouveau le taux de boucles dès que vous le résumez.',
        ],
        finding: [
          'On long programming tasks (CodeGym), a Qwen3-8B agent looped in 29% of runs with its full history, and in 57% once that history was summarised. Three Gemini models show the same trend.',
          'Sur de longues tâches de programmation (CodeGym), un agent Qwen3-8B boucle dans 29 % des exécutions avec son historique complet, et dans 57 % quand il est résumé. Trois modèles Gemini montrent la même tendance.',
        ],
        limit: [
          'The full history does not remove loops, and it cannot be kept for ever. Adding a list of past actions to the summary was not enough: 52 to 63% of runs still looped.',
          'L’historique complet ne supprime pas les boucles et ne peut pas grandir sans fin. Ajouter au résumé la liste des actions passées n’a pas suffi : 52 à 63 % des exécutions bouclaient encore.',
        ],
        evidence: 'study',
        sources: [chen2026],
      },
      {
        action: [
          'Block exact repeats of a call in the code around the agent, but treat this as a safety net and not as a cure.',
          'Bloquez la répétition exacte d’un appel dans le code qui entoure l’agent, mais voyez-y un filet de sécurité, pas un remède.',
        ],
        finding: [
          'In two studies on small models (0.5B and 8B), blocking made most executed repeats disappear, but the success rate hardly moved. In the second, the agent went on proposing the same calls.',
          'Dans deux études sur de petits modèles (0,5B et 8B), le blocage fait disparaître la plupart des répétitions exécutées, mais la réussite ne bouge presque pas. Dans la seconde, l’agent continue de proposer les mêmes appels.',
        ],
        limit: [
          'Blocking lowers the measured rate without freeing the agent: count refused calls too. It also blocks legitimate repeats, such as trying again after a breakdown or checking a state that changes.',
          'Le blocage baisse le taux mesuré sans débloquer l’agent : comptez aussi les appels refusés. Il empêche aussi des répétitions légitimes, comme réessayer après une panne ou relire un état qui change.',
        ],
        evidence: 'replicated',
        sources: [gumaan2026, chen2026],
      },
      {
        action: [
          'If you can train the model, use its own loops: the repeated action as a bad example, the action that broke the loop as a good one.',
          'Si vous pouvez entraîner le modèle, servez-vous de ses propres boucles : l’action répétée comme mauvais exemple, celle qui en sort comme bon exemple.',
        ],
        finding: [
          'On CodeGym with a summarised history, this training took the loop rate of Qwen3-8B from 57.3% to 6.1%, with about a third of the steps.',
          'Sur CodeGym avec un historique résumé, cet entraînement fait passer le taux de boucles de Qwen3-8B de 57,3 % à 6,1 %, avec environ un tiers des étapes.',
        ],
        limit: [
          'Fewer loops does not mean more success: for this model, success only went from 25.1% to 25.9%. A single, very recent study, not yet confirmed by another team.',
          'Moins de boucles ne veut pas dire plus de réussite : pour ce modèle, elle passe seulement de 25,1 % à 25,9 %. Une seule étude, très récente, pas encore confirmée par une autre équipe.',
        ],
        evidence: 'study',
        sources: [chen2026],
      },
    ],
    note: [
      'The evidence is recent (2026), comes mostly from small models, and each study defines a loop in its own way.',
      'Les preuves sont récentes (2026), viennent surtout de petits modèles, et chaque étude définit la boucle à sa façon.',
    ],
  },
  'milestone-kpi': {
    kind: 'measure',
    items: [
      {
        action: [
          'Compare teams only at equal size, and always show the score of the final task next to the KPI.',
          'Ne comparez que des équipes de même taille, et affichez toujours la note de la tâche finale à côté du KPI.',
        ],
        finding: [
          'In MultiAgentBench, on 20 research tasks, going from 1 to 7 agents lowered the KPI while the average score of the task rose gradually: the two can move in opposite directions.',
          'Dans MultiAgentBench, sur 20 tâches de recherche, passer de 1 à 7 agents fait baisser le KPI alors que la note moyenne de la tâche monte peu à peu : les deux peuvent aller en sens contraire.',
        ],
        limit: [
          'One scenario from one benchmark. Part of the fall comes from the formula itself, which divides by the number of agents.',
          'Un seul scénario d’un seul banc d’essai. Une partie de la baisse vient de la formule elle-même, qui divise par le nombre d’agents.',
        ],
        evidence: 'study',
        sources: [zhu2025],
      },
      {
        action: [
          'Have people define and check the milestones, detect them with explicit rules, then compare the score with human ratings.',
          'Faites définir et vérifier les jalons par des personnes, détectez-les par des règles explicites, puis comparez le score à des notes humaines.',
        ],
        finding: [
          'AgentBoard did this for the progress of single agents: on 60 runs per type of task, its score followed human ratings very closely (correlation above 0.95).',
          'AgentBoard l’a fait pour l’avancement d’agents seuls : sur 60 exécutions par type de tâche, son score suit de très près les notes humaines (corrélation supérieure à 0,95).',
        ],
        limit: [
          'This validates the detection of progress, not the sharing of work between agents, which AgentBoard does not measure. Labelling by hand is slow and hard to extend to complex tasks.',
          'Cela valide la détection de l’avancement, pas le partage du travail entre agents, qu’AgentBoard ne mesure pas. L’annotation à la main est lente et difficile à étendre à des tâches complexes.',
        ],
        evidence: 'study',
        sources: [ma2024],
      },
    ],
    note: [
      'We found no solid proof of a way to raise this KPI. The article that introduced it announces a 3% gain from one planning method, but its own chart shows a lower KPI with that method than with a simple prompt.',
      'Nous n’avons trouvé aucune preuve solide d’un moyen d’augmenter ce KPI. L’article qui l’a créé annonce 3 % de gain avec une méthode de planification, mais son propre graphique montre un KPI plus bas qu’avec une consigne simple.',
    ],
  },
}
