import { SOURCES } from './sources'
import type { GenaiFamily } from './types'

const r = String.raw

export const PERFORMANCE: GenaiFamily = {
  name: ['Latency & Throughput', 'Latence et débit'],
  tag: ['How fast, for how many?', 'À quelle vitesse, pour combien ?'],
  accent: '#a85a1f',
  tint: '#f7ebdf',
  metrics: [
    {
      name: 'Time to First Token',
      slug: 'ttft',
      alias: 'TTFT',
      fr: 'délai jusqu’au premier token',
      dir: 'down',
      range: '0–∞',
      viz: 'timeline:first',
      measures: [
        'The time between sending a request and the arrival of the first word.',
        'Le temps entre l’envoi d’une demande et l’arrivée du premier mot.',
      ],
      detail: [
        'It is what the user feels first in a conversation. It adds up the queue, the reading of the whole prompt by the model (prefill) and the network. The longer the prompt, the longer it takes.',
        'C’est ce que l’utilisateur ressent en premier dans une conversation. Il additionne la file d’attente, la lecture de tout le prompt par le modèle (prefill) et le réseau. Plus le prompt est long, plus il augmente.',
      ],
      example: [
        '120 ms of queue, 230 ms of prefill and 50 ms of network → TTFT = 400 ms.',
        '120 ms d’attente, 230 ms de prefill et 50 ms de réseau → TTFT = 400 ms.',
      ],
      useCases: [
        ['Setting a service objective for a chat or voice assistant.', 'Fixer un objectif de service pour un assistant conversationnel ou vocal.'],
        ['Measuring the benefit of prompt caching.', 'Mesurer le gain apporté par la mise en cache des prompts.'],
      ],
      watchOut: [
        'Measured on the server, it does not include the network trip to the user. Two teams can publish “the TTFT” and speak of two different things.',
        'Mesuré côté serveur, il ne comprend pas le trajet réseau jusqu’à l’utilisateur. Deux équipes peuvent publier « le TTFT » et parler de deux choses différentes.',
      ],
      guide: {
        short: r`t_1-t_0`,
        formula: [
          r`\mathrm{TTFT}=t_1-t_0\approx T_{\text{queue}}+T_{\text{prefill}}+T_{\text{network}}`,
          r`\mathrm{TTFT}=t_1-t_0\approx T_{\text{attente}}+T_{\text{prefill}}+T_{\text{réseau}}`,
        ],
        symbols: [
          ['t_0', 'moment the request is sent', 'instant d’envoi de la demande'],
          ['t_1', 'moment the first non-empty token is received', 'instant de réception du premier token non vide'],
        ],
        reading: [
          ['A stable median with a rising 95th percentile often signals a queue that is filling up.', 'Une médiane stable et un 95e centile qui monte signalent souvent une file d’attente qui se remplit.'],
        ],
        worked: {
          steps: [r`\mathrm{TTFT}=120+230+50=400\ \mathrm{ms}`],
          takeaway: ['More than half comes from reading the prompt: shortening or caching it is the first lever.', 'Plus de la moitié vient de la lecture du prompt : le raccourcir ou le mettre en cache est le premier levier.'],
        },
        means: [['How quickly the service gives a sign of life.', 'La rapidité avec laquelle le service donne signe de vie.']],
        notMeans: [
          ['That the full answer arrives quickly.', 'Que la réponse complète arrive vite.'],
          ['That something useful is displayed: the first tokens may be hidden reasoning.', 'Que quelque chose d’utile s’affiche : les premiers tokens peuvent être un raisonnement masqué.'],
        ],
        pitfalls: [
          ['Testing with short prompts when the real ones contain ten pages of documents.', 'Tester avec des prompts courts, alors que les vrais contiennent dix pages de documents.'],
          ['Measuring with a single user: the queue only appears under load.', 'Mesurer avec un seul utilisateur : la file d’attente n’apparaît que sous la charge.'],
        ],
        tips: [
          ['For a reasoning model, also follow the time to the first visible word.', 'Pour un modèle qui raisonne, suivez aussi le délai jusqu’au premier mot visible.'],
          ['Say where the measurement is taken: server, client or browser.', 'Précisez où se fait la mesure : serveur, client ou navigateur.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['online', 'offline'],
        definition: 'published',
        otel: 'gen_ai.server.time_to_first_token',
        sources: [SOURCES.nvidiaInference, SOURCES.otelGenai],
        related: ['tpot', 'end-to-end-latency', 'cache-hit-rate'],
      },
    },
    {
      name: 'Time per Output Token',
      slug: 'tpot',
      alias: 'TPOT, inter-token latency (ITL)',
      fr: 'temps par token de sortie',
      dir: 'down',
      range: '0–∞',
      viz: 'timeline:rest',
      measures: [
        'The average time between two tokens once the answer has started.',
        'Le temps moyen entre deux tokens, une fois la réponse commencée.',
      ],
      detail: [
        'It is the pace at which the text appears. The first token is left out, because its delay depends on something else: reading the prompt. This is why the denominator is reduced by 1.',
        'C’est le rythme d’apparition du texte. On met de côté le premier token, car son délai dépend d’autre chose : la lecture du prompt. C’est pourquoi on retire 1 au dénominateur.',
      ],
      example: [
        'An answer of 301 tokens takes 6.4 s, with a first token after 0.4 s → TPOT = 20 ms, or 50 tokens per second.',
        'Une réponse de 301 tokens prend 6,4 s, avec un premier token après 0,4 s → TPOT = 20 ms, soit 50 tokens par seconde.',
      ],
      useCases: [
        ['Checking that the text is displayed faster than it is read.', 'Vérifier que le texte s’affiche plus vite qu’il ne se lit.'],
        ['Comparing two models or two servers on long answers.', 'Comparer deux modèles ou deux serveurs sur de longues réponses.'],
      ],
      watchOut: [
        'It is an average: it hides pauses. A text that freezes for two seconds and then speeds up can have an excellent TPOT.',
        'C’est une moyenne : elle cache les saccades. Un texte qui se fige deux secondes puis accélère peut avoir un excellent TPOT.',
      ],
      guide: {
        short: r`\dfrac{T_{\text{total}}-\mathrm{TTFT}}{n-1}`,
        formula: r`\mathrm{TPOT}=\frac{T_{\text{total}}-\mathrm{TTFT}}{n-1}`,
        symbols: [
          [r`T_{\text{total}}`, 'total duration of the request', 'durée totale de la requête'],
          [r`\mathrm{TTFT}`, 'time to first token', 'délai jusqu’au premier token'],
          ['n', 'number of output tokens, at least 2', 'nombre de tokens de sortie, au moins 2'],
        ],
        reading: [
          ['Its inverse gives the speed: 20 ms per token = 50 tokens per second for this user.', 'Son inverse donne la vitesse : 20 ms par token = 50 tokens par seconde pour cet utilisateur.'],
        ],
        worked: {
          steps: [
            r`\mathrm{TPOT}=\frac{6.4-0.4}{301-1}=\frac{6}{300}=0.020\ \mathrm{s}`,
            r`\frac{1}{0.020}=50\ \mathrm{tokens/s}`,
          ],
          takeaway: ['Dividing 6.4 s by 301 would give 21 ms: the mixture would hide the origin of the delay.', 'Diviser 6,4 s par 301 donnerait 21 ms : le mélange masquerait l’origine du délai.'],
        },
        means: [['The speed of writing perceived by one user.', 'La vitesse d’écriture perçue par un utilisateur.']],
        notMeans: [['The total capacity of the server: see Output Throughput.', 'La capacité totale du serveur : voir Output Throughput.']],
        pitfalls: [
          ['Comparing tools that do not calculate it the same way: some include the first token.', 'Comparer des outils qui ne le calculent pas pareil : certains incluent le premier token.'],
          ['Comparing models with different tokenizers: a “token” does not contain the same amount of text.', 'Comparer des modèles aux tokenizers différents : un « token » ne contient pas la même quantité de texte.'],
        ],
        tips: [
          ['Also follow the longest pause between two tokens.', 'Suivez aussi la plus longue pause entre deux tokens.'],
          ['To compare models, convert into words per second.', 'Pour comparer des modèles, convertissez en mots par seconde.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['online', 'offline'],
        definition: 'published',
        otel: 'gen_ai.server.time_per_output_token',
        sources: [SOURCES.nvidiaInference, SOURCES.otelGenai],
        related: ['ttft', 'end-to-end-latency', 'output-throughput'],
      },
    },
    {
      name: 'End-to-End Latency',
      slug: 'end-to-end-latency',
      alias: 'p50, p95, p99',
      fr: 'latence de bout en bout',
      dir: 'down',
      range: '0–∞',
      viz: 'timeline:all',
      measures: [
        'The total time until the answer, or the agent’s task, is finished.',
        'Le temps total jusqu’à la fin de la réponse, ou de la tâche de l’agent.',
      ],
      detail: [
        'It is given as percentiles rather than as a mean. The p95 is the time that 95% of requests do not exceed. For an agent, it covers all its model calls and tool calls.',
        'On la donne en centiles plutôt qu’en moyenne. Le p95 est la durée que 95 % des requêtes ne dépassent pas. Pour un agent, elle couvre tous ses appels au modèle et aux outils.',
      ],
      example: [
        '18 requests take 2 s and 2 take 12 s → mean 3 s, median 2 s, p95 = 12 s.',
        '18 requêtes durent 2 s et 2 durent 12 s → moyenne 3 s, médiane 2 s, p95 = 12 s.',
      ],
      useCases: [
        ['Setting a commitment such as “95% of requests in under 5 s”.', 'Prendre un engagement du type « 95 % des demandes en moins de 5 s ».'],
        ['Finding the slowest step in an agent’s run.', 'Trouver l’étape la plus lente dans l’exécution d’un agent.'],
      ],
      watchOut: [
        'It depends on the length of the answer. A more talkative model seems slower, even at the same speed.',
        'Elle dépend de la longueur de la réponse. Un modèle plus bavard semble plus lent, même à vitesse égale.',
      ],
      guide: {
        short: r`\mathrm{TTFT}+(n-1)\,\mathrm{TPOT}`,
        formula: r`T_{\text{total}}=\mathrm{TTFT}+(n-1)\,\mathrm{TPOT},\qquad p_q=x_{(\lceil qN\rceil)}`,
        symbols: [
          ['n', 'number of output tokens', 'nombre de tokens de sortie'],
          ['p_q', 'percentile of order $q$, for example $q=0.95$', 'centile d’ordre $q$, par exemple $q=0.95$'],
          ['x_{(i)}', 'the $i$-th duration in ascending order, among $N$', 'la $i$-ième durée dans l’ordre croissant, parmi $N$'],
        ],
        reading: [
          ['p50: usual experience. p95 and p99: experience of the users who complain.', 'p50 : expérience courante. p95 et p99 : expérience de ceux qui se plaignent.'],
          ['A user who makes 20 requests has a good chance of meeting the p95 at least once.', 'Un utilisateur qui fait 20 demandes a de bonnes chances de rencontrer le p95 au moins une fois.'],
        ],
        worked: {
          setup: ['20 durations sorted in ascending order:', '20 durées classées dans l’ordre croissant :'],
          steps: [
            r`\bar x=\frac{18\times2+2\times12}{20}=3\ \mathrm{s}`,
            r`p_{50}=x_{(10)}=2\ \mathrm{s},\qquad p_{95}=x_{(19)}=12\ \mathrm{s}`,
          ],
          takeaway: ['No request lasted 3 s: here, the mean describes nobody.', 'Aucune requête n’a duré 3 s : ici, la moyenne ne décrit personne.'],
        },
        means: [['The real waiting time before a complete result.', 'L’attente réelle avant un résultat complet.']],
        notMeans: [['The feeling of speed: a text that starts early seems faster.', 'L’impression de rapidité : un texte qui commence tôt paraît plus rapide.']],
        pitfalls: [
          ['Averaging the p95 of several servers: percentiles cannot be averaged.', 'Faire la moyenne des p95 de plusieurs serveurs : les centiles ne se moyennent pas.'],
          ['Calculating a p99 on 50 requests: it is just the slowest one.', 'Calculer un p99 sur 50 requêtes : c’est simplement la plus lente.'],
        ],
        tips: [
          ['Group requests by answer length before comparing.', 'Regroupez les requêtes par longueur de réponse avant de comparer.'],
          ['Include requests that failed or timed out, or say that they are excluded.', 'Incluez les requêtes en échec ou hors délai, ou dites qu’elles sont exclues.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['online', 'offline'],
        definition: 'published',
        otel: 'gen_ai.invoke_agent.duration',
        sources: [SOURCES.nvidiaInference, SOURCES.ietfServing, SOURCES.otelGenai],
        related: ['ttft', 'tpot', 'goodput'],
      },
    },
    {
      name: 'Output Throughput',
      slug: 'output-throughput',
      alias: 'tokens per second (TPS)',
      fr: 'débit de sortie',
      dir: 'up',
      range: '0–∞',
      viz: 'load:throughput',
      measures: [
        'The number of tokens the whole system produces per second.',
        'Le nombre de tokens que l’ensemble du système produit par seconde.',
      ],
      detail: [
        'It is a measure of capacity: it adds up all the users served at the same time. It is used to size the servers and estimate the cost of one token.',
        'C’est une mesure de capacité : elle additionne tous les utilisateurs servis en même temps. Elle sert à dimensionner les serveurs et à estimer le coût d’un token.',
      ],
      example: [
        '45,000 tokens produced in 60 s → throughput = 750 tokens/s.',
        '45 000 tokens produits en 60 s → débit = 750 tokens/s.',
      ],
      useCases: [
        ['Calculating the number of servers needed at peak times.', 'Calculer le nombre de serveurs nécessaires aux heures de pointe.'],
        ['Comparing two configurations of the same model.', 'Comparer deux configurations d’un même modèle.'],
      ],
      watchOut: [
        'Serving more users at once raises the total throughput but slows each one down. The best throughput is often obtained when the experience is already bad.',
        'Servir plus d’utilisateurs à la fois augmente le débit total, mais ralentit chacun. Le meilleur débit s’obtient souvent quand l’expérience est déjà mauvaise.',
      ],
      guide: {
        short: r`\dfrac{1}{\Delta t}\sum_i n_i`,
        formula: r`\mathrm{TPS}=\frac{1}{\Delta t}\sum_{i=1}^{N}n_i`,
        symbols: [
          ['n_i', 'number of output tokens of request $i$', 'nombre de tokens de sortie de la requête $i$'],
          ['N', 'number of requests completed', 'nombre de requêtes terminées'],
          [r`\Delta t`, 'time between the first request and the last answer', 'durée entre la première requête et la dernière réponse'],
        ],
        reading: [
          ['As the load rises, throughput grows and then reaches a ceiling: that is the capacity.', 'Quand la charge monte, le débit croît puis plafonne : c’est la capacité.'],
        ],
        worked: {
          steps: [r`\mathrm{TPS}=\frac{45\,000}{60}=750\ \mathrm{tokens/s}`],
          takeaway: ['With 15 simultaneous users, that is about 50 tokens/s for each.', 'Avec 15 utilisateurs simultanés, cela fait environ 50 tokens/s pour chacun.'],
        },
        means: [['The volume of text the installation can supply.', 'Le volume de texte que l’installation peut fournir.']],
        notMeans: [['The speed seen by a user: that is the inverse of the TPOT.', 'La vitesse vue par un utilisateur : c’est l’inverse du TPOT.']],
        pitfalls: [
          ['Adding input tokens to output tokens to publish a larger figure.', 'Additionner tokens d’entrée et de sortie pour publier un chiffre plus grand.'],
          ['Including the start-up and end phases of the test, when the load is low.', 'Inclure les phases de démarrage et de fin du test, où la charge est faible.'],
        ],
        tips: [
          ['Always give the number of simultaneous requests and the lengths of the texts.', 'Donnez toujours le nombre de requêtes simultanées et la longueur des textes.'],
          ['Prefer goodput to choose a configuration.', 'Préférez le goodput pour choisir une configuration.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.nvidiaInference, SOURCES.ietfServing],
        related: ['goodput', 'tpot'],
      },
    },
    {
      name: 'Goodput',
      slug: 'goodput',
      alias: 'SLO-compliant throughput',
      fr: 'débit utile',
      dir: 'up',
      range: '0–∞',
      viz: 'load:goodput',
      measures: [
        'The number of requests per second served within the promised time.',
        'Le nombre de requêtes par seconde servies dans les délais promis.',
      ],
      detail: [
        'A fast server for some and very slow for others may have an excellent throughput. Goodput counts only the requests that meet the service objectives, for example a first token in under 500 ms.',
        'Un serveur rapide pour certains et très lent pour d’autres peut avoir un excellent débit. Le goodput ne compte que les requêtes qui respectent les objectifs de service, par exemple un premier token en moins de 500 ms.',
      ],
      example: [
        '12 requests per second, 85% of them within the objectives → goodput = 10.2 requests/s.',
        '12 requêtes par seconde, dont 85 % dans les objectifs → goodput = 10,2 requêtes/s.',
      ],
      useCases: [
        ['Finding the maximum load before quality of service collapses.', 'Trouver la charge maximale avant que la qualité de service ne s’effondre.'],
        ['Comparing two suppliers on what users actually receive.', 'Comparer deux fournisseurs sur ce que les utilisateurs reçoivent vraiment.'],
      ],
      watchOut: [
        'It depends entirely on the objectives chosen. A very loose objective makes goodput equal to throughput.',
        'Il dépend entièrement des objectifs choisis. Avec un objectif très souple, le goodput est égal au débit.',
      ],
      guide: {
        short: r`\lambda\cdot a`,
        formula: r`\mathrm{Goodput}=\lambda\cdot a,\qquad a=\frac{N_{\mathrm{SLO}}}{N}`,
        symbols: [
          [r`\lambda`, 'throughput, in requests per second', 'débit, en requêtes par seconde'],
          ['a', 'share of requests that meet all the objectives', 'part des requêtes qui respectent tous les objectifs'],
          [r`N_{\mathrm{SLO}},\ N`, 'compliant requests and total requests', 'requêtes conformes et requêtes totales'],
        ],
        reading: [
          ['As the load rises, goodput climbs, peaks, then falls, while throughput stays high.', 'Quand la charge monte, le goodput croît, culmine, puis chute, alors que le débit reste élevé.'],
          ['The peak shows the load not to be exceeded.', 'Le sommet indique la charge à ne pas dépasser.'],
        ],
        worked: {
          steps: [r`\mathrm{Goodput}=12\times0.85=10.2`],
          takeaway: ['1.8 requests per second consume resources without satisfying anyone.', '1,8 requête par seconde consomme des ressources sans satisfaire personne.'],
        },
        means: [['The capacity that is really useful.', 'La capacité réellement utile.']],
        notMeans: [['That the answers are good: only the speed is judged.', 'Que les réponses sont bonnes : seule la rapidité est jugée.']],
        pitfalls: [
          ['Publishing goodput without the objectives that go with it.', 'Publier un goodput sans les objectifs qui l’accompagnent.'],
          ['Checking each objective separately: a request must meet them all at once.', 'Vérifier chaque objectif séparément : une requête doit les respecter tous à la fois.'],
        ],
        tips: [
          ['Set the objectives from the use: a voice assistant and a night-time report do not have the same needs.', 'Fixez les objectifs d’après l’usage : un assistant vocal et un rapport de nuit n’ont pas les mêmes besoins.'],
          ['Draw goodput against the load, not a single point.', 'Tracez le goodput en fonction de la charge, pas un seul point.'],
        ],
      },
      facts: {
        graders: ['code'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.distServe, SOURCES.ietfServing],
        related: ['output-throughput', 'end-to-end-latency', 'ttft'],
      },
    },
  ],
}
