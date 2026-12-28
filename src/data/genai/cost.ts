import { SOURCES } from './sources'
import type { GenaiFamily } from './types'

const r = String.raw

export const COST: GenaiFamily = {
  name: ['Cost & Production Use', 'Coût et usage en production'],
  tag: ['Is it worth it?', 'Est-ce que ça vaut le coup ?'],
  accent: '#7d6a1e',
  tint: '#f3efdb',
  metrics: [
    {
      name: 'Tokens per Task',
      slug: 'tokens-per-task',
      alias: 'token usage',
      fr: 'tokens par tâche',
      dir: 'down',
      range: '0–∞',
      viz: 'stack:tokens',
      measures: [
        'All the tokens read and written to complete one task.',
        'L’ensemble des tokens lus et écrits pour accomplir une tâche.',
      ],
      detail: [
        'An agent calls the model several times, and each call sends the whole history again. The input therefore grows at each step and usually weighs far more than the output.',
        'Un agent appelle le modèle plusieurs fois, et chaque appel renvoie tout l’historique. L’entrée grossit donc à chaque étape, et pèse en général bien plus que la sortie.',
      ],
      example: [
        '4 calls read 2,000, 3,000, 4,000 and 5,000 tokens and write 300 each → 15,200 tokens.',
        '4 appels lisent 2 000, 3 000, 4 000 et 5 000 tokens et en écrivent 300 chacun → 15 200 tokens.',
      ],
      useCases: [
        ['Forecasting the bill before opening the service to everyone.', 'Prévoir la facture avant d’ouvrir le service à tous.'],
        ['Measuring the effect of a shorter prompt or a summarised history.', 'Mesurer l’effet d’un prompt plus court ou d’un historique résumé.'],
      ],
      watchOut: [
        'Tokens do not all have the same price: output usually costs more than input, and input read from the cache costs less. The total alone does not give the cost.',
        'Tous les tokens n’ont pas le même prix : la sortie coûte en général plus que l’entrée, et l’entrée lue en cache coûte moins. Le total seul ne donne pas le coût.',
      ],
      guide: {
        short: r`\sum_{i=1}^{m}(e_i+s_i)`,
        formula: r`\mathrm{TT}=\sum_{i=1}^{m}(e_i+s_i)`,
        symbols: [
          ['m', 'number of model calls for the task', 'nombre d’appels au modèle pour la tâche'],
          ['e_i', 'input tokens of call $i$, cache included', 'tokens d’entrée de l’appel $i$, cache compris'],
          ['s_i', 'output tokens of call $i$, reasoning included', 'tokens de sortie de l’appel $i$, raisonnement compris'],
        ],
        reading: [
          ['Compare the median and the 95th percentile: a few tasks often consume most of the total.', 'Comparez la médiane et le 95e centile : quelques tâches consomment souvent l’essentiel du total.'],
        ],
        worked: {
          steps: [
            r`2\,000+3\,000+4\,000+5\,000=14\,000`,
            r`\mathrm{TT}=14\,000+4\times300=15\,200`,
          ],
          takeaway: ['92% of the tokens are input: that is where to look for savings.', '92 % des tokens sont en entrée : c’est là qu’il faut chercher les économies.'],
        },
        means: [['The volume of text the model processed for this task.', 'Le volume de texte traité par le modèle pour cette tâche.']],
        notMeans: [
          ['The quality of the work: more reasoning can help, or be useless.', 'La qualité du travail : plus de raisonnement peut aider, ou ne servir à rien.'],
        ],
        pitfalls: [
          ['Forgetting reasoning tokens: they are invisible to the user, but usually billed.', 'Oublier les tokens de raisonnement : invisibles pour l’utilisateur, ils sont en général facturés.'],
          ['Comparing two models with different tokenizers without converting into cost.', 'Comparer deux modèles aux tokenizers différents sans convertir en coût.'],
        ],
        tips: [
          ['Follow four separate counters: input, cached input, output, reasoning.', 'Suivez quatre compteurs séparés : entrée, entrée en cache, sortie, raisonnement.'],
          ['Shorten the results returned by tools: they are read again at each following step.', 'Raccourcissez les résultats renvoyés par les outils : ils sont relus à chaque étape suivante.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline', 'online'],
        definition: 'informal',
        otel: 'gen_ai.client.inference.usage.input_tokens',
        sources: [SOURCES.otelGenai],
        related: ['cost-per-success', 'cache-hit-rate', 'calls-per-run'],
      },
    },
    {
      name: 'Cost per Successful Task',
      slug: 'cost-per-success',
      alias: 'cost per outcome',
      fr: 'coût par tâche réussie',
      dir: 'down',
      range: '0–∞',
      viz: 'stack:cost',
      measures: [
        'What each successful task really costs, failures included.',
        'Ce que coûte réellement chaque tâche réussie, échecs compris.',
      ],
      detail: [
        'Failures are paid for too. Dividing the total cost by the successes alone gives the real price of a useful result, and allows a cheap but unreliable agent to be compared with a more expensive, reliable one.',
        'Les échecs se paient aussi. Diviser le coût total par les seules réussites donne le vrai prix d’un résultat utile, et permet de comparer un agent bon marché mais peu fiable à un agent plus cher et fiable.',
      ],
      example: [
        '500 tasks cost €60 in all, and 400 succeed → €0.15 per successful task, not €0.12.',
        '500 tâches coûtent 60 € au total, et 400 réussissent → 0,15 € par tâche réussie, et non 0,12 €.',
      ],
      useCases: [
        ['Choosing between a small model and a large one.', 'Choisir entre un petit modèle et un grand.'],
        ['Comparing the agent with the current cost of the same work.', 'Comparer l’agent au coût actuel du même travail.'],
      ],
      watchOut: [
        'An undetected failure can cost far more than the tokens: customer lost, order to be redone. This figure does not include it unless you add it.',
        'Un échec non détecté peut coûter bien plus que les tokens : client perdu, commande à refaire. Ce chiffre ne l’inclut pas, sauf si vous l’ajoutez.',
      ],
      guide: {
        short: r`\dfrac{C_{\text{total}}}{S}`,
        formula: r`\mathrm{CPS}=\frac{C_{\text{total}}}{S}=\frac{\bar c}{\mathrm{SR}}`,
        symbols: [
          [r`C_{\text{total}}`, 'cost of all the tasks, failures included', 'coût de toutes les tâches, échecs compris'],
          ['S', 'number of successful tasks; must not be 0', 'nombre de tâches réussies ; ne doit pas être nul'],
          [r`\bar c`, 'average cost of a task', 'coût moyen d’une tâche'],
          [r`\mathrm{SR}`, 'share of successful tasks', 'part des tâches réussies'],
        ],
        reading: [
          ['It equals the average cost only if everything succeeds. At 50% success, it is double.', 'Il n’égale le coût moyen que si tout réussit. À 50 % de réussite, il est double.'],
        ],
        worked: {
          setup: ['Amounts in euros:', 'Montants en euros :'],
          steps: [
            r`\bar c=\frac{60}{500}=0.12,\qquad \mathrm{SR}=\frac{400}{500}=0.80`,
            r`\mathrm{CPS}=\frac{60}{400}=\frac{0.12}{0.80}=0.15`,
          ],
          takeaway: ['The 100 failures make each success 25% more expensive.', 'Les 100 échecs renchérissent chaque réussite de 25 %.'],
        },
        means: [['The price to pay, on average, to obtain one usable result.', 'Le prix à payer, en moyenne, pour obtenir un résultat utilisable.']],
        notMeans: [
          ['The full cost of the service: people, hosting and checks must be added.', 'Le coût complet du service : il faut ajouter les équipes, l’hébergement et les contrôles.'],
        ],
        pitfalls: [
          ['There is no standard definition: state which costs are included.', 'Il n’existe pas de définition normalisée : précisez les coûts inclus.'],
          ['Comparing costs calculated at different dates: prices change often.', 'Comparer des coûts calculés à des dates différentes : les tarifs changent souvent.'],
        ],
        tips: [
          ['Place each agent on a chart of cost against success rate.', 'Placez chaque agent sur un graphique du coût en fonction de la réussite.'],
          ['Add the cost of human correction for the failures.', 'Ajoutez le coût de la reprise humaine des échecs.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline', 'online'],
        definition: 'informal',
        sources: [SOURCES.agentsThatMatter],
        related: ['task-success-rate', 'tokens-per-task', 'escalation-rate'],
      },
    },
    {
      name: 'Cache Hit Rate',
      slug: 'cache-hit-rate',
      alias: 'prefix cache, prompt caching',
      fr: 'taux de cache',
      dir: 'up',
      range: '0–1',
      viz: 'stack:cache',
      measures: [
        'The share of input tokens reused instead of being processed again.',
        'La part des tokens d’entrée réutilisés au lieu d’être traités à nouveau.',
      ],
      detail: [
        'When several requests start with the same text (instructions, documents, history), the server can keep its calculations. The first token then arrives sooner, and suppliers often charge less for these tokens.',
        'Quand plusieurs demandes commencent par le même texte (consignes, documents, historique), le serveur peut conserver ses calculs. Le premier token arrive alors plus tôt, et les fournisseurs facturent souvent ces tokens moins cher.',
      ],
      example: [
        'Out of 14,000 input tokens, 9,800 are read from the cache → rate = 0.70.',
        'Sur 14 000 tokens d’entrée, 9 800 sont lus dans le cache → taux = 0,70.',
      ],
      useCases: [
        ['Reducing the bill of an agent that sends its history again at each step.', 'Réduire la facture d’un agent qui renvoie son historique à chaque étape.'],
        ['Understanding a sudden rise in the time to first token.', 'Comprendre une hausse soudaine du délai jusqu’au premier token.'],
      ],
      watchOut: [
        'The cache works from the beginning of the text. A date or a user name placed on the first line is enough to bring the rate down to 0.',
        'Le cache fonctionne à partir du début du texte. Une date ou un nom d’utilisateur placés à la première ligne suffisent à faire tomber le taux à 0.',
      ],
      guide: {
        short: r`\dfrac{\sum_i h_i}{\sum_i e_i}`,
        formula: r`\mathrm{CHR}=\frac{\sum_i h_i}{\sum_i e_i}`,
        symbols: [
          ['h_i', 'input tokens read from the cache in request $i$', 'tokens d’entrée lus dans le cache pour la requête $i$'],
          ['e_i', 'total input tokens of request $i$', 'tokens d’entrée totaux de la requête $i$'],
        ],
        reading: [
          ['0.70: the model only has to process 30% of the input again.', '0,70 : le modèle n’a que 30 % de l’entrée à traiter à nouveau.'],
          ['The normal level depends on the use: high for a long conversation, low for unique questions.', 'Le niveau normal dépend de l’usage : élevé pour une longue conversation, faible pour des questions uniques.'],
        ],
        worked: {
          steps: [r`\mathrm{CHR}=\frac{9\,800}{14\,000}=0.70`],
          takeaway: ['Only 4,200 tokens remain to be processed.', 'Il ne reste que 4 200 tokens à traiter.'],
        },
        means: [['The prompts share a long common beginning, and the server benefits from it.', 'Les prompts partagent un long début commun, et le serveur en profite.']],
        notMeans: [
          ['That answers are reused: the model writes a new one each time.', 'Que les réponses sont réutilisées : le modèle en rédige une nouvelle à chaque fois.'],
        ],
        pitfalls: [
          ['Averaging the rate of each request: short ones then weigh as much as long ones.', 'Faire la moyenne des taux par requête : les courtes pèsent alors autant que les longues.'],
          ['Forgetting that writing to the cache may be billed, and that it expires.', 'Oublier que l’écriture dans le cache peut être facturée, et qu’il expire.'],
        ],
        tips: [
          ['Put what never changes at the start of the prompt, and what varies at the end.', 'Placez ce qui ne change jamais au début du prompt, et ce qui varie à la fin.'],
          ['Set an alert on a sudden drop: it often follows a change in the prompt.', 'Placez une alerte sur une chute brutale : elle suit souvent une modification du prompt.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['online'],
        definition: 'informal',
        otel: 'gen_ai.client.inference.usage.cache_read.input_tokens',
        sources: [SOURCES.ietfServing, SOURCES.otelGenai],
        related: ['tokens-per-task', 'ttft', 'cost-per-success'],
      },
    },
    {
      name: 'Resolution Rate',
      slug: 'resolution-rate',
      alias: 'automated resolution, containment',
      fr: 'taux de résolution',
      dir: 'up',
      range: '0–1',
      viz: 'gate:resolution',
      measures: [
        'The share of conversations settled without any further help.',
        'La part des conversations réglées sans aide supplémentaire.',
      ],
      detail: [
        'It is the flagship figure of customer-service assistants. It generally adds up two cases: the customer confirms that the problem is solved, or leaves without asking for anything else.',
        'C’est le chiffre phare des assistants de service client. Il additionne en général deux cas : le client confirme que son problème est réglé, ou il part sans rien demander de plus.',
      ],
      example: [
        'Out of 1,000 conversations, 620 end without a follow-up, but 40 customers come back within 48 h → rate = 0.58.',
        'Sur 1 000 conversations, 620 se terminent sans relance, mais 40 clients reviennent sous 48 h → taux = 0,58.',
      ],
      useCases: [
        ['Following the value of an assistant month after month.', 'Suivre l’utilité d’un assistant mois après mois.'],
        ['Finding the topics that the assistant handles badly.', 'Repérer les sujets que l’assistant traite mal.'],
      ],
      watchOut: [
        '“Resolved” may mean “gone”. A discouraged customer who closes the window is often counted as a success.',
        '« Résolu » peut vouloir dire « parti ». Un client découragé qui ferme la fenêtre est souvent compté comme une réussite.',
      ],
      guide: {
        short: r`\dfrac{R_c+R_p-B}{N}`,
        formula: r`\mathrm{RR}=\frac{R_c+R_p-B}{N}`,
        symbols: [
          ['R_c', 'resolutions confirmed by the customer', 'résolutions confirmées par le client'],
          ['R_p', 'assumed resolutions: the customer left without asking for more', 'résolutions présumées : le client est parti sans rien demander de plus'],
          ['B', 'customers who came back within the period set', 'clients revenus dans le délai fixé'],
          ['N', 'total number of conversations', 'nombre total de conversations'],
        ],
        reading: [
          ['Look at the share of confirmed resolutions: it is the most solid part.', 'Regardez la part des résolutions confirmées : c’est la plus solide.'],
          ['Two suppliers rarely use the same definition.', 'Deux fournisseurs utilisent rarement la même définition.'],
        ],
        worked: {
          setup: ['Among the 620, 180 are confirmed and 440 assumed:', 'Parmi les 620, 180 sont confirmées et 440 présumées :'],
          steps: [
            r`\mathrm{RR}=\frac{180+440-40}{1\,000}=0.58`,
          ],
          takeaway: ['Only 0.18 is certain: the rest rests on an assumption.', 'Seuls 0,18 sont certains : le reste repose sur une hypothèse.'],
        },
        means: [['The volume of requests that no longer reach the team.', 'Le volume de demandes qui n’arrivent plus à l’équipe.']],
        notMeans: [
          ['That customers are satisfied.', 'Que les clients sont satisfaits.'],
          ['That the answers given were right.', 'Que les réponses données étaient justes.'],
        ],
        pitfalls: [
          ['Making human help hard to find: the rate rises and satisfaction falls.', 'Rendre l’aide humaine difficile à trouver : le taux monte, et la satisfaction baisse.'],
          ['Comparing yourself with a figure published by another company without its definition.', 'Se comparer à un chiffre publié par une autre entreprise sans sa définition.'],
        ],
        tips: [
          ['Have a sample of assumed resolutions reread every month.', 'Faites relire chaque mois un échantillon de résolutions présumées.'],
          ['Show satisfaction and the return rate next to it.', 'Affichez à côté la satisfaction et le taux de retour.'],
        ],
      },
      facts: {
        graders: ['code', 'human'],
        phases: ['online'],
        definition: 'vendor',
        sources: [SOURCES.intercomResolution],
        related: ['escalation-rate', 'task-success-rate', 'cost-per-success'],
      },
    },
    {
      name: 'Escalation Rate',
      slug: 'escalation-rate',
      alias: 'human handoff rate',
      fr: 'taux d’escalade',
      dir: 'ctx',
      range: '0–1',
      viz: 'gate:escalation',
      measures: [
        'The share of requests that the agent passes on to a person.',
        'La part des demandes que l’agent transmet à une personne.',
      ],
      detail: [
        'An escalation can be a failure (the agent is lost) or an excellent decision (the subject is sensitive). The rate alone does not distinguish between them: the reason must be recorded.',
        'Une escalade peut être un échec (l’agent est perdu) ou une excellente décision (le sujet est sensible). Le taux seul ne fait pas la différence : il faut enregistrer le motif.',
      ],
      example: [
        '1,000 requests, 90 passed on to an adviser → escalation rate = 0.09.',
        '1 000 demandes, dont 90 transmises à un conseiller → taux d’escalade = 0,09.',
      ],
      useCases: [
        ['Planning the number of advisers needed.', 'Prévoir le nombre de conseillers nécessaires.'],
        ['Adjusting the agent’s level of autonomy.', 'Régler le niveau d’autonomie de l’agent.'],
      ],
      watchOut: [
        'Aiming for 0 is dangerous: the agent would then handle alone cases that it should not.',
        'Viser 0 est dangereux : l’agent traiterait alors seul des cas qu’il ne devrait pas traiter.',
      ],
      guide: {
        short: r`\dfrac{H}{N}`,
        formula: r`\mathrm{ER}=\frac{H}{N}`,
        symbols: [
          ['H', 'requests passed on to a person', 'demandes transmises à une personne'],
          ['N', 'total number of requests handled by the agent', 'nombre total de demandes prises en charge par l’agent'],
        ],
        reading: [
          ['A sudden rise signals a new type of request or a breakdown.', 'Une hausse soudaine signale un nouveau type de demande ou une panne.'],
          ['A sudden fall must be checked too: the agent may be keeping cases it should pass on.', 'Une baisse soudaine se vérifie aussi : l’agent garde peut-être des cas qu’il devrait transmettre.'],
        ],
        worked: {
          setup: ['Among the 90, 63 were justified after review:', 'Parmi les 90, 63 étaient justifiées après relecture :'],
          steps: [
            r`\mathrm{ER}=\frac{90}{1\,000}=0.09`,
            [r`\text{justified}=\frac{63}{90}=0.70`, r`\text{justifiées}=\frac{63}{90}=0.70`],
          ],
          takeaway: ['The progress to be made concerns the 27 others, not the 90.', 'La marge de progrès concerne les 27 autres, pas les 90.'],
        },
        means: [['The human workload that remains behind the agent.', 'La charge humaine qui reste derrière l’agent.']],
        notMeans: [
          ['The agent’s failure rate: some failures are never escalated.', 'Le taux d’échec de l’agent : certains échecs ne sont jamais transmis.'],
        ],
        pitfalls: [
          ['There is no standard definition: say whether requests by the customer for a person are counted.', 'Il n’existe pas de définition normalisée : dites si les demandes du client de parler à une personne sont comptées.'],
          ['Judging the rate without the cases that should have been escalated and were not.', 'Juger ce taux sans les cas qui auraient dû être transmis et ne l’ont pas été.'],
        ],
        tips: [
          ['Record a reason for each escalation, in a short list.', 'Enregistrez un motif pour chaque escalade, dans une liste courte.'],
          ['Check that the adviser receives the history: the customer should not have to repeat everything.', 'Vérifiez que le conseiller reçoit l’historique : le client ne doit pas tout répéter.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['online'],
        definition: 'informal',
        sources: [SOURCES.intercomResolution],
        related: ['resolution-rate', 'false-refusal-rate', 'recall'],
      },
    },
  ],
}
