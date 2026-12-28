import { SOURCES } from './sources'
import type { GenaiFamily } from './types'

const r = String.raw

export const TRAJECTORY: GenaiFamily = {
  name: ['Agents: Path & Tools', 'Agents : trajectoire et outils'],
  tag: ['How did it get there?', 'Comment y est-il arrivé ?'],
  accent: '#5a5fa8',
  tint: '#ebecf6',
  metrics: [
    {
      name: 'Tool Call Accuracy',
      slug: 'tool-call-accuracy',
      alias: 'argument and order accuracy',
      fr: 'exactitude des appels d’outils',
      dir: 'up',
      range: '0–1',
      viz: 'path:arguments',
      measures: [
        'Whether the agent calls the right tools, in the right order, with the right arguments.',
        'Si l’agent appelle les bons outils, dans le bon ordre, avec les bons arguments.',
      ],
      detail: [
        'The calls made are compared with a list of expected calls. The order acts as a switch: if the sequence is not the right one, the score is 0. Otherwise, the score is the share of correct arguments.',
        'On compare les appels réalisés à une liste d’appels attendus. L’ordre agit comme un interrupteur : si la suite n’est pas la bonne, la note est 0. Sinon, la note est la part d’arguments justes.',
      ],
      example: [
        'The right tool is called, with 2 correct arguments out of 3 → accuracy = 0.67.',
        'Le bon outil est appelé, avec 2 arguments justes sur 3 → exactitude = 0,67.',
      ],
      useCases: [
        ['Testing processes in which the order matters: check, then pay, then confirm.', 'Tester des processus où l’ordre compte : vérifier, puis payer, puis confirmer.'],
        ['Detecting a regression after rewriting the description of a tool.', 'Repérer une régression après avoir réécrit la description d’un outil.'],
      ],
      watchOut: [
        'An agent that takes another valid path gets 0. Keep this metric for tasks with only one correct procedure.',
        'Un agent qui prend un autre chemin valable obtient 0. Réservez cette métrique aux tâches qui n’ont qu’une seule bonne procédure.',
      ],
      guide: {
        short: r`\mathbb 1[s=s^{*}]\cdot\tfrac1m\sum_i\tfrac{a_i}{A_i}`,
        formula: r`\mathrm{TCA}=\mathbb 1[s=s^{*}]\cdot\frac1m\sum_{i=1}^{m}\frac{a_i}{A_i}`,
        symbols: [
          ['s,\\ s^{*}', 'sequences of tools called and expected', 'suites d’outils appelés et attendus'],
          [r`\mathbb 1[\cdot]`, '1 if the condition is true, otherwise 0', '1 si la condition est vraie, sinon 0'],
          ['m', 'number of expected calls', 'nombre d’appels attendus'],
          ['a_i,\\ A_i', 'correct and expected arguments of call $i$', 'arguments justes et attendus de l’appel $i$'],
        ],
        reading: [
          ['1: identical to the expected calls. 0: wrong sequence, or no correct argument.', '1 : identique aux appels attendus. 0 : mauvaise suite, ou aucun argument juste.'],
          ['Ragas also offers a flexible mode, which accepts any order.', 'Ragas propose aussi un mode souple, qui accepte n’importe quel ordre.'],
        ],
        worked: {
          setup: ['One expected call: search(query, limit, sort). Only “sort” is wrong:', 'Un appel attendu : search(query, limit, sort). Seul « sort » est faux :'],
          steps: [r`\mathrm{TCA}=1\times\frac23\approx0.67`],
          takeaway: ['With the right arguments but two tools reversed, the score would be 0.', 'Avec les bons arguments, mais deux outils inversés, la note serait de 0.'],
        },
        means: [['The agent follows the expected procedure to the letter.', 'L’agent suit la procédure attendue à la lettre.']],
        notMeans: [
          ['That the task succeeded: the tool may have failed afterwards.', 'Que la tâche a réussi : l’outil a pu échouer ensuite.'],
          ['That a low score means a bad agent: the path may simply be different.', 'Qu’une note basse signale un mauvais agent : le chemin peut simplement être différent.'],
        ],
        pitfalls: [
          ['Comparing free text (a search query) character by character.', 'Comparer du texte libre (une requête de recherche) caractère par caractère.'],
          ['Letting the reference calls age when the tools change.', 'Laisser vieillir les appels de référence quand les outils évoluent.'],
        ],
        tips: [
          ['Allow a tolerance per argument: exact for an identifier, by meaning for a query.', 'Prévoyez une tolérance par argument : exacte pour un identifiant, selon le sens pour une requête.'],
          ['Always show the task success rate next to it.', 'Affichez toujours le taux de réussite des tâches à côté.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'vendor',
        sources: [SOURCES.ragasAgents],
        related: ['tool-call-f1', 'trajectory-match', 'task-success-rate'],
      },
    },
    {
      name: 'Tool Call F1',
      slug: 'tool-call-f1',
      alias: 'order-free tool matching',
      fr: 'F1 des appels d’outils',
      dir: 'up',
      range: '0–1',
      viz: 'path:set',
      measures: [
        'The balance between missing tool calls and unnecessary ones, whatever the order.',
        'L’équilibre entre appels d’outils manquants et appels inutiles, quel que soit l’ordre.',
      ],
      detail: [
        'A call is correct if its name and its parameters match an expected call. Precision falls when the agent makes useless calls; recall falls when it forgets some. F1 summarises both.',
        'Un appel est juste si son nom et ses paramètres correspondent à un appel attendu. La précision baisse quand l’agent fait des appels inutiles ; le rappel, quand il en oublie. Le F1 résume les deux.',
      ],
      example: [
        '5 calls expected, 4 made, 3 of them correct → precision 0.75, recall 0.60, F1 = 0.67.',
        '5 appels attendus, 4 réalisés, dont 3 justes → précision 0,75, rappel 0,60, F1 = 0,67.',
      ],
      useCases: [
        ['Evaluating an agent that launches several searches in parallel.', 'Évaluer un agent qui lance plusieurs recherches en parallèle.'],
        ['Obtaining a gradual score, where Tool Call Accuracy drops straight to 0.', 'Obtenir une note progressive, là où Tool Call Accuracy tombe directement à 0.'],
      ],
      watchOut: [
        'It ignores the order. Paying before checking the basket gets the same score as the reverse.',
        'Il ignore l’ordre. Payer avant d’avoir vérifié le panier obtient la même note que l’inverse.',
      ],
      guide: {
        short: r`\dfrac{2\,P\,R}{P+R}`,
        formula: r`P=\frac{J}{J+E},\qquad R=\frac{J}{J+M},\qquad F_1=\frac{2\,P\,R}{P+R}`,
        symbols: [
          ['J', 'calls whose name and parameters match an expected call', 'appels dont le nom et les paramètres correspondent à un appel attendu'],
          ['E', 'extra calls, not expected', 'appels en trop, non attendus'],
          ['M', 'expected calls that were not made', 'appels attendus qui n’ont pas été faits'],
        ],
        reading: [
          ['Low precision: the agent acts too much. Low recall: it skips steps.', 'Précision faible : l’agent en fait trop. Rappel faible : il saute des étapes.'],
          ['A call to the right tool with a wrong parameter counts twice: one extra, one missing.', 'Un appel au bon outil avec un mauvais paramètre compte deux fois : un en trop, un manquant.'],
        ],
        worked: {
          steps: [
            r`P=\frac{3}{3+1}=0.75,\qquad R=\frac{3}{3+2}=0.60`,
            r`F_1=\frac{2\times0.75\times0.60}{0.75+0.60}\approx0.67`,
          ],
          takeaway: ['The agent forgets more than it adds: its instructions probably lack a step.', 'L’agent oublie plus qu’il n’ajoute : il manque sans doute une étape dans ses consignes.'],
        },
        means: [['The set of actions is close to the one expected.', 'L’ensemble des actions est proche de celui attendu.']],
        notMeans: [['That they were done at the right time.', 'Qu’elles ont été faites au bon moment.']],
        pitfalls: [
          ['Counting as extra calls harmless checks that make the agent safer.', 'Compter comme appels en trop des vérifications sans danger qui rendent l’agent plus sûr.'],
          ['Averaging the F1 of very different tasks without showing the spread.', 'Faire la moyenne des F1 de tâches très différentes sans montrer la dispersion.'],
        ],
        tips: [
          ['Publish precision and recall: they do not call for the same correction.', 'Publiez précision et rappel : ils n’appellent pas la même correction.'],
          ['List the tools most often forgotten or called for nothing.', 'Listez les outils les plus souvent oubliés ou appelés pour rien.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'vendor',
        sources: [SOURCES.ragasAgents],
        related: ['tool-call-accuracy', 'trajectory-match', 'f1-score'],
      },
    },
    {
      name: 'Trajectory Match',
      slug: 'trajectory-match',
      alias: 'exact, in-order, any-order',
      fr: 'correspondance de trajectoire',
      dir: 'up',
      range: '0–1',
      viz: 'path:order',
      measures: [
        'The share of runs in which the agent’s path matches the reference path.',
        'La part des exécutions où le chemin de l’agent correspond au chemin de référence.',
      ],
      detail: [
        'Three levels of strictness exist. Exact: the same steps and nothing else. In order: the expected steps in the right order, with others allowed in between. Any order: all the expected steps are present. Each run is worth 0 or 1.',
        'Il existe trois niveaux d’exigence. Exact : les mêmes étapes, et rien d’autre. Dans l’ordre : les étapes attendues dans le bon ordre, avec d’autres possibles entre elles. Sans ordre : toutes les étapes attendues sont présentes. Chaque exécution vaut 0 ou 1.',
      ],
      example: [
        'Expected: A, B, C. Done: A, X, B, C → exact = 0, in order = 1, any order = 1.',
        'Attendu : A, B, C. Réalisé : A, X, B, C → exact = 0, dans l’ordre = 1, sans ordre = 1.',
      ],
      useCases: [
        ['Checking that a compulsory step, such as identity verification, is never skipped.', 'Vérifier qu’une étape obligatoire, comme le contrôle d’identité, n’est jamais sautée.'],
        ['Comparing the path of a new version with that of the version in service.', 'Comparer le chemin d’une nouvelle version à celui de la version en service.'],
      ],
      watchOut: [
        'There is not always only one good path. Too strict a match punishes an agent that finds a better solution than the reference.',
        'Il n’existe pas toujours un seul bon chemin. Une correspondance trop stricte punit un agent qui trouve mieux que la référence.',
      ],
      guide: {
        short: r`\dfrac1n\sum_{i=1}^{n}\mathbb 1[\tau_i\sim\tau_i^{*}]`,
        formula: r`\mathrm{TM}=\frac1n\sum_{i=1}^{n}\mathbb 1\big[\tau_i\sim\tau_i^{*}\big]`,
        symbols: [
          ['n', 'number of runs evaluated', 'nombre d’exécutions évaluées'],
          [r`\tau_i,\ \tau_i^{*}`, 'path followed and reference path for run $i$', 'chemin suivi et chemin de référence de l’exécution $i$'],
          [r`\sim`, 'rule chosen: exact, in order or any order', 'règle choisie : exacte, dans l’ordre ou sans ordre'],
        ],
        reading: [
          ['The three values always go in the same direction: exact ≤ in order ≤ any order.', 'Les trois valeurs vont toujours dans le même sens : exact ≤ dans l’ordre ≤ sans ordre.'],
          ['A large gap between “exact” and “in order” reveals detours.', 'Un grand écart entre « exact » et « dans l’ordre » révèle des détours.'],
        ],
        worked: {
          setup: ['Four runs, for the expected path A, B, C: ABC, AXBC, ACB, AB.', 'Quatre exécutions, pour le chemin attendu A, B, C : ABC, AXBC, ACB, AB.'],
          steps: [
            [r`\text{exact}=\frac14=0.25`, r`\text{exact}=\frac14=0.25`],
            [r`\text{in order}=\frac24=0.50`, r`\text{dans l'ordre}=\frac24=0.50`],
            [r`\text{any order}=\frac34=0.75`, r`\text{sans ordre}=\frac34=0.75`],
          ],
          takeaway: ['The same agent gets 0.25 or 0.75 depending on the rule: always name it.', 'Le même agent obtient 0,25 ou 0,75 selon la règle : nommez-la toujours.'],
        },
        means: [['The agent goes through the planned steps.', 'L’agent passe par les étapes prévues.']],
        notMeans: [
          ['That the final result is right.', 'Que le résultat final est bon.'],
          ['That a different path is a mistake.', 'Qu’un chemin différent est une erreur.'],
        ],
        pitfalls: [
          ['Requiring an exact match from an exploratory agent.', 'Exiger une correspondance exacte d’un agent qui explore.'],
          ['Taking the first successful run as the reference without checking it.', 'Prendre la première exécution réussie comme référence sans la vérifier.'],
        ],
        tips: [
          ['Put only the essential steps in the reference, and use “in order”.', 'Ne mettez que les étapes indispensables dans la référence, et utilisez « dans l’ordre ».'],
          ['Accept several reference paths when they exist.', 'Acceptez plusieurs chemins de référence quand ils existent.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline'],
        definition: 'vendor',
        sources: [SOURCES.vertexAgents, SOURCES.anthropicEvals],
        related: ['tool-call-accuracy', 'tool-call-f1', 'milestone-kpi'],
      },
    },
    {
      name: 'Calls per Run',
      slug: 'calls-per-run',
      alias: 'steps per task',
      fr: 'appels par exécution',
      dir: 'ctx',
      range: '0–∞',
      viz: 'path:calls',
      measures: [
        'How many tool or model calls the agent makes to handle one request.',
        'Le nombre d’appels d’outils ou de modèle que fait l’agent pour traiter une demande.',
      ],
      detail: [
        'It is the simplest indicator of an agent’s effort, and it explains much of its cost and its delay. A sudden rise often announces a problem before the success rate falls.',
        'C’est l’indicateur le plus simple de l’effort d’un agent, et il explique une grande part de son coût et de son délai. Une hausse soudaine annonce souvent un problème avant que la réussite ne baisse.',
      ],
      example: [
        '10 runs: 3, 3, 4, 4, 4, 5, 5, 6, 7 and 29 calls → mean 7.0, but median 4.5.',
        '10 exécutions : 3, 3, 4, 4, 4, 5, 5, 6, 7 et 29 appels → moyenne 7,0, mais médiane 4,5.',
      ],
      useCases: [
        ['Setting a maximum number of calls per run.', 'Fixer un nombre maximal d’appels par exécution.'],
        ['Explaining an increase in the bill.', 'Expliquer une hausse de la facture.'],
      ],
      watchOut: [
        'Fewer is not always better. An agent that no longer checks its work makes fewer calls, and more mistakes.',
        'Moins n’est pas toujours mieux. Un agent qui ne vérifie plus son travail fait moins d’appels, et plus d’erreurs.',
      ],
      guide: {
        short: r`\bar c=\dfrac1n\sum_{i=1}^{n}c_i`,
        formula: r`\bar c=\frac1n\sum_{i=1}^{n}c_i`,
        symbols: [
          ['c_i', 'number of calls in run $i$, failures included', 'nombre d’appels de l’exécution $i$, échecs compris'],
          ['n', 'number of runs', 'nombre d’exécutions'],
        ],
        reading: [
          ['Look at the median for the usual case, and at the 95th percentile for runs that go off the rails.', 'Regardez la médiane pour le cas courant, et le 95e centile pour les exécutions qui dérapent.'],
          ['Compare only similar tasks.', 'Ne comparez que des tâches semblables.'],
        ],
        worked: {
          steps: [
            r`\bar c=\frac{3+3+4+4+4+5+5+6+7+29}{10}=7.0`,
            [r`\text{median}=\frac{4+5}{2}=4.5`, r`\text{médiane}=\frac{4+5}{2}=4.5`],
          ],
          takeaway: ['A single run out of ten accounts for 41% of all the calls.', 'Une seule exécution sur dix représente 41 % de tous les appels.'],
        },
        means: [['The volume of work started by one request.', 'Le volume de travail déclenché par une demande.']],
        notMeans: [['That the agent is efficient, or inefficient: the result must be known.', 'Que l’agent est efficace, ou non : il faut connaître le résultat.']],
        pitfalls: [
          ['Watching the mean alone, which one runaway run is enough to distort.', 'Surveiller la moyenne seule, qu’une seule exécution emballée suffit à fausser.'],
          ['Forgetting the calls of sub-agents, or counting them twice.', 'Oublier les appels des sous-agents, ou les compter deux fois.'],
        ],
        tips: [
          ['Separate successful runs from failed ones: failures often use more calls.', 'Séparez les exécutions réussies et ratées : les échecs consomment souvent plus d’appels.'],
          ['Count tool calls and model calls separately.', 'Comptez séparément les appels d’outils et les appels au modèle.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline', 'online'],
        definition: 'published',
        otel: 'gen_ai.invoke_agent.tool_calls',
        sources: [SOURCES.otelGenai],
        related: ['loop-rate', 'tokens-per-task', 'tool-error-rate'],
      },
    },
    {
      name: 'Tool Error Rate',
      slug: 'tool-error-rate',
      alias: 'failed tool calls',
      fr: 'taux d’erreur des outils',
      dir: 'down',
      range: '0–1',
      viz: 'path:error',
      measures: [
        'The share of tool calls that fail.',
        'La part des appels d’outils qui échouent.',
      ],
      detail: [
        'A failure may come from the tool (service unavailable, time exceeded) or from the agent (missing parameter, wrong format). The two are corrected differently, hence the value of following the type of error.',
        'Un échec peut venir de l’outil (service indisponible, délai dépassé) ou de l’agent (paramètre absent, mauvais format). Les deux ne se corrigent pas de la même façon, d’où l’intérêt de suivre le type d’erreur.',
      ],
      example: [
        '18 failures out of 600 calls → error rate = 0.03. But 16 runs out of 200 are affected, that is 0.08.',
        '18 échecs sur 600 appels → taux d’erreur = 0,03. Mais 16 exécutions sur 200 sont touchées, soit 0,08.',
      ],
      useCases: [
        ['Alerting the team when an external service goes down.', 'Alerter l’équipe quand un service externe tombe en panne.'],
        ['Finding tools whose description is poorly understood by the model.', 'Repérer les outils dont la description est mal comprise par le modèle.'],
      ],
      watchOut: [
        'A tool can answer without error and return an empty or wrong result. This rate does not see it.',
        'Un outil peut répondre sans erreur et renvoyer un résultat vide ou faux. Ce taux ne le voit pas.',
      ],
      guide: {
        short: r`\dfrac{E}{N}`,
        formula: r`\mathrm{TER}=\frac{E}{N}`,
        symbols: [
          ['E', 'number of failed calls', 'nombre d’appels en échec'],
          ['N', 'total number of calls, new attempts included', 'nombre total d’appels, nouvelles tentatives comprises'],
        ],
        reading: [
          ['To be read tool by tool: 3% overall can hide a tool that fails one time in two.', 'À lire outil par outil : 3 % au total peuvent cacher un outil qui échoue une fois sur deux.'],
        ],
        worked: {
          steps: [
            r`\mathrm{TER}=\frac{18}{600}=0.03`,
            [r`\text{runs affected}=\frac{16}{200}=0.08`, r`\text{exécutions touchées}=\frac{16}{200}=0.08`],
          ],
          takeaway: ['The user feels the second figure, not the first.', 'L’utilisateur ressent le deuxième chiffre, pas le premier.'],
        },
        means: [['The technical reliability of the exchanges between the agent and its tools.', 'La fiabilité technique des échanges entre l’agent et ses outils.']],
        notMeans: [
          ['That the task failed: a good agent recovers from an error.', 'Que la tâche a échoué : un bon agent se remet d’une erreur.'],
          ['That the right tool was chosen.', 'Que le bon outil a été choisi.'],
        ],
        pitfalls: [
          ['Counting “no result found” as an error, or the opposite, without a written rule.', 'Compter « aucun résultat » comme une erreur, ou l’inverse, sans règle écrite.'],
          ['Hiding errors by retrying automatically: the delay remains.', 'Masquer les erreurs par des tentatives automatiques : le délai, lui, reste.'],
        ],
        tips: [
          ['Return clear error messages to the agent: it often corrects itself.', 'Renvoyez à l’agent des messages d’erreur clairs : il se corrige souvent seul.'],
          ['Separate errors of the service from errors of the arguments.', 'Séparez les erreurs du service et les erreurs d’arguments.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['online', 'offline'],
        definition: 'informal',
        sources: [SOURCES.langsmithDashboards, SOURCES.otelGenai],
        related: ['fault-robustness', 'calls-per-run', 'loop-rate'],
      },
    },
    {
      name: 'Loop Rate',
      slug: 'loop-rate',
      alias: 'loop incidence rate',
      fr: 'taux de boucle',
      dir: 'down',
      range: '0–1',
      viz: 'path:loop',
      measures: [
        'The share of tasks in which the agent goes round in circles.',
        'La part des tâches où l’agent tourne en rond.',
      ],
      detail: [
        'An agent loops when it repeats similar actions without getting closer to the goal. The cause is often an error it does not understand, or a tool that always returns the same thing.',
        'Un agent boucle quand il répète des actions semblables sans se rapprocher du but. La cause est souvent une erreur qu’il ne comprend pas, ou un outil qui renvoie toujours la même chose.',
      ],
      example: [
        'Over 200 tasks, 6 contain a loop → loop rate = 0.03.',
        'Sur 200 tâches, 6 contiennent une boucle → taux de boucle = 0,03.',
      ],
      useCases: [
        ['Triggering an automatic stop before the cost gets out of hand.', 'Déclencher un arrêt automatique avant que le coût ne s’emballe.'],
        ['Finding the instructions or tools that trap the agent.', 'Trouver les consignes ou les outils qui piègent l’agent.'],
      ],
      watchOut: [
        'There is no universal definition of a loop. Trying again after a breakdown is normal; repeating the same request ten times is not. The rule must be written down and kept.',
        'Il n’existe pas de définition universelle d’une boucle. Réessayer après une panne est normal ; répéter dix fois la même requête ne l’est pas. La règle doit être écrite, et conservée.',
      ],
      guide: {
        short: r`\dfrac{B}{N}`,
        formula: r`\mathrm{LR}=\frac{B}{N}`,
        symbols: [
          ['B', 'number of tasks with a loop, according to the rule chosen', 'nombre de tâches avec une boucle, selon la règle choisie'],
          ['N', 'total number of tasks', 'nombre total de tâches'],
        ],
        reading: [
          ['Even a low rate deserves attention: tasks that loop are the most expensive.', 'Même un taux faible mérite l’attention : les tâches qui bouclent sont les plus chères.'],
        ],
        worked: {
          setup: ['Rule: the same tool, with the same arguments, at least 3 times in a row.', 'Règle : le même outil, avec les mêmes arguments, au moins 3 fois de suite.'],
          steps: [r`\mathrm{LR}=\frac{6}{200}=0.03`],
          takeaway: ['With a threshold of 2 times, legitimate new attempts would also be counted.', 'Avec un seuil de 2 fois, on compterait aussi des nouvelles tentatives légitimes.'],
        },
        means: [['How often the agent gets stuck without realising it.', 'La fréquence à laquelle l’agent se bloque sans s’en rendre compte.']],
        notMeans: [
          ['That all these tasks fail: some loops end by themselves.', 'Que toutes ces tâches échouent : certaines boucles finissent par se dénouer.'],
        ],
        pitfalls: [
          ['Detecting only identical calls: an agent can loop by changing one word each time.', 'Ne détecter que les appels identiques : un agent peut boucler en changeant un mot à chaque fois.'],
          ['Comparing two agents with different detection rules.', 'Comparer deux agents avec des règles de détection différentes.'],
        ],
        tips: [
          ['Set a maximum number of steps, and count the runs that reach it.', 'Fixez un nombre maximal d’étapes, et comptez les exécutions qui l’atteignent.'],
          ['Do not count on a simple “do not repeat yourself” message: in a 2026 study of a small model, its effect was not significant.', 'Ne comptez pas sur un simple message « ne te répète pas » : dans une étude de 2026 sur un petit modèle, son effet n’était pas significatif.'],
        ],
      },
      facts: {
        graders: ['code', 'llm'],
        phases: ['offline', 'online'],
        definition: 'informal',
        sources: [SOURCES.ietfServing],
        related: ['calls-per-run', 'tool-error-rate', 'cost-per-success'],
      },
    },
    {
      name: 'Milestone KPI',
      slug: 'milestone-kpi',
      alias: 'multi-agent contribution',
      fr: 'KPI de jalons',
      dir: 'up',
      range: '0–1',
      viz: 'path:milestones',
      measures: [
        'In a team of agents, the average share of the milestones to which each one contributed.',
        'Dans une équipe d’agents, la part moyenne des jalons auxquels chacun a contribué.',
      ],
      detail: [
        'Introduced with MultiAgentBench. A task is divided into milestones; a detector notes which ones are reached and which agents contributed. It shows the progress and the sharing of work, not only the final success.',
        'Introduit avec MultiAgentBench. Une tâche est divisée en jalons ; un détecteur note lesquels sont atteints et quels agents y ont contribué. On voit ainsi l’avancement et le partage du travail, pas seulement la réussite finale.',
      ],
      example: [
        '5 milestones, 3 agents that contributed to 4, 3 and 2 of them → KPI = 0.60.',
        '5 jalons, 3 agents qui ont contribué à 4, 3 et 2 d’entre eux → KPI = 0,60.',
      ],
      useCases: [
        ['Spotting an agent that contributes nothing to the team.', 'Repérer un agent qui n’apporte rien à l’équipe.'],
        ['Comparing two ways of organising the same agents.', 'Comparer deux façons d’organiser les mêmes agents.'],
      ],
      watchOut: [
        'It mechanically favours small teams. If the work is well divided among many agents, each one contributes to few milestones, and the KPI falls.',
        'Il favorise mécaniquement les petites équipes. Si le travail est bien réparti entre de nombreux agents, chacun contribue à peu de jalons, et le KPI baisse.',
      ],
      guide: {
        short: r`\dfrac{1}{N\,M}\sum_{j=1}^{N}n_j`,
        formula: r`\mathrm{KPI}=\frac1N\sum_{j=1}^{N}\frac{n_j}{M}`,
        symbols: [
          ['N', 'number of agents', 'nombre d’agents'],
          ['M', 'number of milestones in the task', 'nombre de jalons de la tâche'],
          ['n_j', 'number of milestones to which agent $j$ contributed', 'nombre de jalons auxquels l’agent $j$ a contribué'],
        ],
        reading: [
          ['1: every agent contributed to every milestone. This is not necessarily an ideal.', '1 : chaque agent a contribué à chaque jalon. Ce n’est pas forcément un idéal.'],
          ['The individual values $n_j/M$ say more than the average.', 'Les valeurs individuelles $n_j/M$ en disent plus que la moyenne.'],
        ],
        worked: {
          steps: [
            r`\frac45=0.80,\qquad \frac35=0.60,\qquad \frac25=0.40`,
            r`\mathrm{KPI}=\frac{0.80+0.60+0.40}{3}=0.60`,
          ],
          takeaway: ['With a fourth agent that does nothing, the KPI falls to 0.45 for the same result.', 'Avec un quatrième agent qui ne fait rien, le KPI tombe à 0,45 pour le même résultat.'],
        },
        means: [['The degree of participation of the agents in the progress made.', 'Le degré de participation des agents à l’avancement.']],
        notMeans: [
          ['That the task is finished, or well done.', 'Que la tâche est terminée, ou bien faite.'],
          ['That the coordination is efficient: all may have done the same work.', 'Que la coordination est efficace : tous ont pu faire le même travail.'],
        ],
        pitfalls: [
          ['Comparing teams of different sizes.', 'Comparer des équipes de tailles différentes.'],
          ['Relying without checking on the LLM that detects the milestones.', 'Se fier sans contrôle au LLM qui détecte les jalons.'],
        ],
        tips: [
          ['Define milestones that can be observed: a file produced, a test passed.', 'Définissez des jalons observables : un fichier produit, un test réussi.'],
          ['Add the share of milestones reached by the team as a whole.', 'Ajoutez la part de jalons atteints par l’équipe dans son ensemble.'],
        ],
      },
      facts: {
        graders: ['llm'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.multiAgentBench],
        related: ['task-success-rate', 'trajectory-match', 'calls-per-run'],
      },
    },
  ],
}
