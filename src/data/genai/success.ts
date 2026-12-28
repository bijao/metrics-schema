import type { MetricGuide } from '../../types'
import { SOURCES } from './sources'
import type { GenaiFamily } from './types'

const r = String.raw

type Sym = MetricGuide['symbols'][number]
const TASKS: Sym = ['T', 'set of tasks, $|T|$ in number', 'ensemble des tâches, au nombre de $|T|$']
const N: Sym = ['n_t', 'number of independent attempts at task $t$', 'nombre d’essais indépendants de la tâche $t$']
const C: Sym = ['c_t', 'number of successful attempts at task $t$', 'nombre d’essais réussis de la tâche $t$']
const K: Sym = ['k', 'number of attempts considered, at most $n_t$', 'nombre d’essais considérés, au plus $n_t$']
const HAT = r`\text{pass}^{\wedge}k`

export const SUCCESS: GenaiFamily = {
  name: ['Agents: Success & Reliability', 'Agents : réussite et fiabilité'],
  tag: ['Does it work, every time?', 'Ça marche, à chaque fois ?'],
  accent: '#1f6f8b',
  tint: '#e6f0f4',
  metrics: [
    {
      name: 'Task Success Rate',
      slug: 'task-success-rate',
      alias: 'completion rate, pass@1',
      fr: 'taux de réussite des tâches',
      dir: 'up',
      range: '0–1',
      viz: 'trials:rate',
      measures: [
        'The share of attempts in which the agent really completes the task.',
        'La part des essais où l’agent accomplit réellement la tâche.',
      ],
      detail: [
        'Each task is attempted several times, because an agent does not behave the same way twice. Success is judged on the final state (the order is cancelled, the tests pass), not on what the agent says it did.',
        'Chaque tâche est tentée plusieurs fois, car un agent ne se comporte jamais deux fois pareil. La réussite se juge sur l’état final (la commande est annulée, les tests passent), pas sur ce que l’agent affirme avoir fait.',
      ],
      example: [
        'A support agent attempts 4 tasks, 4 times each. It succeeds 4, 3, 2 and 0 times → success rate = 0.56.',
        'Un agent de support tente 4 tâches, 4 fois chacune. Il réussit 4, 3, 2 et 0 fois → taux de réussite = 0,56.',
      ],
      useCases: [
        ['Comparing two versions of an agent on the same set of tasks.', 'Comparer deux versions d’un agent sur le même jeu de tâches.'],
        ['Catching a regression after a change of model, prompt or tool.', 'Repérer une régression après un changement de modèle, de prompt ou d’outil.'],
      ],
      watchOut: [
        'The average hides two very different agents: one that always fails the same tasks, and one that fails at random. The first is easy to fix or to restrict; the second is not predictable.',
        'La moyenne cache deux agents très différents : celui qui échoue toujours aux mêmes tâches, et celui qui échoue au hasard. Le premier se corrige ou se limite facilement ; le second est imprévisible.',
      ],
      guide: {
        short: r`\dfrac1{|T|}\sum_{t\in T}\dfrac{c_t}{n_t}`,
        formula: r`\mathrm{SR}=\frac{1}{|T|}\sum_{t\in T}\frac{c_t}{n_t}`,
        symbols: [TASKS, N, C],
        reading: [
          ['0.56: on average over the tasks, a single attempt succeeds a little more than one time in two.', '0,56 : en moyenne sur les tâches, un essai isolé réussit un peu plus d’une fois sur deux.'],
          ['Always read it next to the difficulty of the tasks: 0.90 on easy tasks says less than 0.50 on hard ones.', 'À lire avec la difficulté des tâches : 0,90 sur des tâches faciles en dit moins que 0,50 sur des tâches difficiles.'],
        ],
        worked: {
          setup: ['Success rate of each task, then the average of the four tasks:', 'Taux de réussite de chaque tâche, puis moyenne des quatre tâches :'],
          steps: [
            r`\frac44=1,\qquad \frac34=0.75,\qquad \frac24=0.50,\qquad \frac04=0`,
            r`\mathrm{SR}=\frac{1+0.75+0.50+0}{4}=0.5625\approx0.56`,
          ],
          takeaway: ['No task is really “at 56%”: one always works, one never does.', 'Aucune tâche n’est vraiment « à 56 % » : l’une marche toujours, une autre jamais.'],
        },
        means: [
          ['The chance that one attempt succeeds, on tasks similar to those tested.', 'La probabilité qu’un essai réussisse, sur des tâches semblables à celles testées.'],
        ],
        notMeans: [
          ['That a user who comes back several times will be served each time: see $' + HAT + '$.', 'Qu’un client qui revient plusieurs fois sera bien servi à chaque fois : voir $' + HAT + '$.'],
          ['That the path followed was acceptable: the agent may succeed at a high cost, or by breaking a rule.', 'Que le chemin suivi était acceptable : l’agent peut réussir à grands frais, ou en enfreignant une règle.'],
        ],
        pitfalls: [
          ['A faulty grader or an ambiguous task looks exactly like a weak agent. Read the transcripts of failures before drawing conclusions.', 'Un correcteur défaillant ou une tâche ambiguë ressemble exactement à un agent faible. Lisez les traces des échecs avant de conclure.'],
          ['On 50 tasks attempted once each, the uncertainty is around ±14 points: a gap of 5 points proves nothing.', 'Sur 50 tâches tentées une fois chacune, l’incertitude est d’environ ±14 points : un écart de 5 points ne prouve rien.'],
        ],
        tips: [
          ['Publish the rate per task type, not only the total.', 'Publiez le taux par type de tâche, pas seulement le total.'],
          ['Check the final state with code whenever possible; keep the LLM judge for what code cannot check.', 'Vérifiez l’état final par du code dès que possible ; gardez le LLM juge pour ce que le code ne sait pas vérifier.'],
          ['Start each attempt from a clean environment, or the attempts are no longer independent.', 'Repartez d’un environnement propre à chaque essai, sinon les essais ne sont plus indépendants.'],
        ],
      },
      facts: {
        graders: ['code', 'llm', 'human'],
        phases: ['offline', 'online'],
        definition: 'published',
        sources: [SOURCES.tauBench, SOURCES.anthropicEvals],
        related: ['pass-at-k', 'pass-hat-k', 'accuracy', 'confidence-interval'],
      },
    },
    {
      name: 'pass@k',
      slug: 'pass-at-k',
      alias: 'success within k attempts',
      fr: 'au moins un succès en k essais',
      dir: 'up',
      range: '0–1',
      viz: 'trials:any',
      measures: [
        'The chance that at least one of k attempts succeeds.',
        'La probabilité qu’au moins un essai sur k réussisse.',
      ],
      detail: [
        'It suits situations where failing costs little and a good answer is easy to recognise: generate several programs and keep the one that passes the tests. The more attempts, the higher the score.',
        'Elle convient quand un échec coûte peu et qu’une bonne réponse se reconnaît facilement : générer plusieurs programmes et garder celui qui passe les tests. Plus il y a d’essais, plus le score monte.',
      ],
      example: [
        'Same 4 tasks, with 4, 3, 2 and 0 successes out of 4 → pass@2 = 0.71, against 0.56 for a single attempt.',
        'Mêmes 4 tâches, avec 4, 3, 2 et 0 succès sur 4 → pass@2 = 0,71, contre 0,56 pour un seul essai.',
      ],
      useCases: [
        ['Code generation, when automated tests can pick the right solution.', 'Génération de code, quand des tests automatiques savent choisir la bonne solution.'],
        ['Deciding whether a second attempt is worth its cost.', 'Décider si un deuxième essai vaut son coût.'],
      ],
      watchOut: [
        'A high pass@k is only useful if something can tell which attempt is right. Without a reliable check, the user receives one answer at random, and the figure that matters is pass@1.',
        'Un pass@k élevé n’est utile que si l’on sait reconnaître le bon essai. Sans vérification fiable, l’utilisateur reçoit une réponse au hasard, et le chiffre qui compte est pass@1.',
      ],
      guide: {
        short: r`1-\dfrac1{|T|}\sum_{t}\tbinom{n_t-c_t}{k}\big/\tbinom{n_t}{k}`,
        formula: r`\text{pass@}k=1-\frac{1}{|T|}\sum_{t\in T}\frac{\binom{n_t-c_t}{k}}{\binom{n_t}{k}}`,
        symbols: [
          TASKS, N, C, K,
          [r`\binom{a}{k}`, 'number of ways to choose $k$ items among $a$; 0 if $a<k$', 'nombre de façons de choisir $k$ éléments parmi $a$ ; 0 si $a<k$'],
        ],
        reading: [
          ['The fraction is the chance that $k$ attempts drawn from those made are all failures.', 'La fraction est la probabilité que $k$ essais tirés parmi ceux réalisés soient tous des échecs.'],
          ['For $k=1$ this is the success rate. The curve can only rise with $k$.', 'Pour $k=1$, c’est le taux de réussite. La courbe ne peut que monter avec $k$.'],
        ],
        worked: {
          setup: ['Failures per task: 0, 1, 2 and 4 out of 4. Chance that two attempts both fail:', 'Échecs par tâche : 0, 1, 2 et 4 sur 4. Probabilité que deux essais échouent tous les deux :'],
          steps: [
            r`0,\qquad 0,\qquad \frac{\binom22}{\binom42}=\frac16,\qquad \frac{\binom42}{\binom42}=1`,
            r`\text{pass@}2=1-\frac{0+0+\frac16+1}{4}\approx0.71`,
          ],
          takeaway: ['The fourth task stays at 0: trying again does not help with what the agent cannot do.', 'La quatrième tâche reste à 0 : recommencer n’aide pas pour ce que l’agent ne sait pas faire.'],
        },
        means: [
          ['What the agent is capable of when it is allowed to try again.', 'Ce dont l’agent est capable quand on le laisse recommencer.'],
        ],
        notMeans: [
          ['That the agent is reliable: pass@10 can be close to 1 with an agent that fails half the time.', 'Que l’agent est fiable : pass@10 peut approcher 1 avec un agent qui échoue une fois sur deux.'],
        ],
        pitfalls: [
          ['Comparing pass@1 of one agent with pass@5 of another. Always state $k$.', 'Comparer le pass@1 d’un agent au pass@5 d’un autre. Indiquez toujours $k$.'],
          ['Applying $1-(1-p)^k$ to the average rate: here it would give 0.81 instead of 0.71, because the tasks are not equally hard.', 'Appliquer $1-(1-p)^k$ au taux moyen : ici, cela donnerait 0,81 au lieu de 0,71, car les tâches n’ont pas la même difficulté.'],
        ],
        tips: [
          ['Report the total cost of the $k$ attempts next to the score.', 'Indiquez le coût total des $k$ essais à côté du score.'],
          ['Make more attempts than $k$: the estimate is steadier.', 'Faites plus d’essais que $k$ : l’estimation est plus stable.'],
        ],
      },
      facts: {
        graders: ['code', 'llm', 'human'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.tauBench, SOURCES.anthropicEvals],
        related: ['pass-hat-k', 'task-success-rate', 'hit-rate'],
      },
    },
    {
      name: 'pass^k',
      slug: 'pass-hat-k',
      alias: 'pass hat k',
      fr: 'k succès sur k essais',
      dir: 'up',
      range: '0–1',
      viz: 'trials:all',
      measures: [
        'The chance that k attempts at the same task all succeed.',
        'La probabilité que k essais de la même tâche réussissent tous.',
      ],
      detail: [
        'It is the measure of consistency, introduced with τ-bench for customer-service agents. A customer does not care that the agent succeeds on average: they want it to work this time, and the next.',
        'C’est la mesure de la régularité, introduite avec τ-bench pour les agents de service client. Peu importe au client que l’agent réussisse en moyenne : il veut que ça marche cette fois, et la suivante.',
      ],
      example: [
        'Same 4 tasks, with 4, 3, 2 and 0 successes out of 4 → pass^2 = 0.42, while pass@2 = 0.71.',
        'Mêmes 4 tâches, avec 4, 3, 2 et 0 succès sur 4 → pass^2 = 0,42, alors que pass@2 = 0,71.',
      ],
      useCases: [
        ['Agents in direct contact with customers: refunds, bookings, support.', 'Agents en contact direct avec des clients : remboursements, réservations, support.'],
        ['Deciding whether an agent can act without human review.', 'Décider si un agent peut agir sans relecture humaine.'],
      ],
      watchOut: [
        'It falls quickly: an agent that succeeds 75% of the time on a task succeeds three times in a row only about 42% of the time.',
        'Elle chute vite : un agent qui réussit une tâche 75 % du temps ne la réussit trois fois de suite qu’environ 42 % du temps.',
      ],
      guide: {
        short: r`\dfrac1{|T|}\sum_{t}\tbinom{c_t}{k}\big/\tbinom{n_t}{k}`,
        formula: HAT + r`=\frac{1}{|T|}\sum_{t\in T}\frac{\binom{c_t}{k}}{\binom{n_t}{k}}`,
        symbols: [
          TASKS, N, C, K,
          [r`\binom{a}{k}`, 'number of ways to choose $k$ items among $a$; 0 if $a<k$', 'nombre de façons de choisir $k$ éléments parmi $a$ ; 0 si $a<k$'],
        ],
        reading: [
          ['The fraction is the chance that $k$ attempts drawn from those made are all successes.', 'La fraction est la probabilité que $k$ essais tirés parmi ceux réalisés soient tous des succès.'],
          ['For $k=1$ this is the success rate. A curve that stays flat as $k$ grows shows a consistent agent.', 'Pour $k=1$, c’est le taux de réussite. Une courbe qui reste plate quand $k$ augmente révèle un agent régulier.'],
        ],
        worked: {
          setup: ['Successes per task: 4, 3, 2 and 0 out of 4. Chance that two attempts both succeed:', 'Succès par tâche : 4, 3, 2 et 0 sur 4. Probabilité que deux essais réussissent tous les deux :'],
          steps: [
            r`\frac{\binom42}{\binom42}=1,\qquad \frac{\binom32}{\binom42}=\frac36,\qquad \frac{\binom22}{\binom42}=\frac16,\qquad 0`,
            HAT.replace('k', '2') + r`=\frac{1+\frac36+\frac16+0}{4}\approx0.42`,
          ],
          takeaway: ['The third task succeeds one time in two, but twice in a row only one time in six.', 'La troisième tâche réussit une fois sur deux, mais deux fois de suite seulement une fois sur six.'],
        },
        means: [
          ['The share of tasks you can count on, repeatedly.', 'La part des tâches sur lesquelles on peut compter, de façon répétée.'],
        ],
        notMeans: [
          ['That the agent always follows the same path: only the result is compared.', 'Que l’agent suit toujours le même chemin : seul le résultat est comparé.'],
          ['That it withstands changed conditions: the attempts repeat the same task in the same environment.', 'Qu’il résiste à un changement de conditions : les essais répètent la même tâche dans le même environnement.'],
        ],
        pitfalls: [
          ['Raising the average rate to the power $k$: here $0.5625^2\\approx0.32$, not 0.42. The calculation is done task by task.', 'Élever le taux moyen à la puissance $k$ : ici $0.5625^2\\approx0.32$, et non 0,42. Le calcul se fait tâche par tâche.'],
          ['Setting the temperature to 0 to improve the score: this repeats the same errors as faithfully as the same successes.', 'Mettre la température à 0 pour améliorer le score : on répète alors les mêmes erreurs aussi fidèlement que les mêmes succès.'],
        ],
        tips: [
          ['Plot pass@$k$ and $' + HAT + '$ together: the gap between the two curves shows the share of chance.', 'Tracez pass@$k$ et $' + HAT + '$ ensemble : l’écart entre les deux courbes montre la part du hasard.'],
          ['Choose $k$ from the real use: how many times will the same customer rely on the agent?', 'Choisissez $k$ d’après l’usage réel : combien de fois le même client comptera-t-il sur l’agent ?'],
        ],
      },
      facts: {
        graders: ['code', 'llm', 'human'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.tauBench, SOURCES.anthropicEvals],
        related: ['pass-at-k', 'task-success-rate', 'fault-robustness'],
      },
    },
    {
      name: '50% Time Horizon',
      slug: 'time-horizon',
      alias: 'task-completion time horizon',
      fr: 'horizon temporel à 50 %',
      dir: 'up',
      range: '0–∞',
      viz: 'horizon',
      measures: [
        'The length of the tasks an agent completes one time in two, measured by the time a human needs for them.',
        'La longueur des tâches que l’agent réussit une fois sur deux, mesurée par le temps qu’il faut à un humain.',
      ],
      detail: [
        'Proposed by METR. Skilled people are timed on a range of tasks, the agent attempts the same ones, then a logistic curve links its success to the length of the task. The horizon is where the curve crosses 50%.',
        'Proposé par METR. On chronomètre des personnes compétentes sur un éventail de tâches, l’agent tente les mêmes, puis une courbe logistique relie sa réussite à la durée de la tâche. L’horizon est le point où la courbe passe par 50 %.',
      ],
      example: [
        'An agent has a 60-minute horizon with a slope of 0.8. On a task that takes a human 4 hours, its predicted success is 25%.',
        'Un agent a un horizon de 60 minutes et une pente de 0,8. Sur une tâche qui prend 4 heures à un humain, sa réussite prédite est de 25 %.',
      ],
      useCases: [
        ['Following the progress of models over several years on one scale.', 'Suivre les progrès des modèles sur plusieurs années, sur une même échelle.'],
        ['Estimating which jobs should be split into shorter steps.', 'Estimer quels travaux découper en étapes plus courtes.'],
      ],
      watchOut: [
        'One time in two is not a working level. For the same agent, the horizon at 80% success is far shorter: about 11 minutes in this example.',
        'Une fois sur deux n’est pas un niveau d’usage. Pour le même agent, l’horizon à 80 % de réussite est bien plus court : environ 11 minutes dans cet exemple.',
      ],
      guide: {
        short: r`p(t)=\sigma\big(\beta\,(\ln h-\ln t)\big)`,
        formula: r`p(t)=\sigma\big(\beta\,(\ln h-\ln t)\big),\qquad \sigma(x)=\frac{1}{1+e^{-x}}`,
        symbols: [
          ['p(t)', 'predicted success on a task of length $t$', 'réussite prédite sur une tâche de durée $t$'],
          ['t', 'time a skilled human needs for the task', 'temps qu’il faut à un humain compétent pour la tâche'],
          ['h', 'horizon: the length for which $p=0.5$', 'horizon : la durée pour laquelle $p=0.5$'],
          [r`\beta`, 'slope: how fast success falls when tasks get longer', 'pente : vitesse à laquelle la réussite baisse quand les tâches s’allongent'],
        ],
        reading: [
          ['A 60-minute horizon: one-hour tasks succeed one time in two, shorter ones more often, longer ones less.', 'Horizon de 60 minutes : les tâches d’une heure réussissent une fois sur deux, les plus courtes plus souvent, les plus longues moins.'],
          ['The scale is logarithmic: going from 1 to 2 hours is as big a step as going from 10 to 20 minutes.', 'L’échelle est logarithmique : passer de 1 à 2 heures est un pas aussi grand que passer de 10 à 20 minutes.'],
        ],
        worked: {
          setup: ['$h=60$ min and $\\beta=0.8$. First a 240-minute task, then the length that succeeds 80% of the time:', '$h=60$ min et $\\beta=0.8$. D’abord une tâche de 240 minutes, puis la durée réussie 80 % du temps :'],
          steps: [
            r`p(240)=\sigma\big(0.8\times(\ln60-\ln240)\big)=\sigma(-1.11)\approx0.25`,
            r`h_{80}=60\times e^{-\ln(4)/0.8}\approx10.6`,
          ],
          takeaway: ['The headline figure is 60 minutes; the figure to plan with is closer to 11.', 'Le chiffre affiché est de 60 minutes ; celui sur lequel planifier est plus proche de 11.'],
        },
        means: [
          ['A level of difficulty, expressed in human time, that the agent masters one time in two.', 'Un niveau de difficulté, exprimé en temps humain, que l’agent maîtrise une fois sur deux.'],
        ],
        notMeans: [
          ['That the agent works alone for 60 minutes: it may take 5, or 3 hours.', 'Que l’agent travaille seul pendant 60 minutes : il peut en mettre 5, ou 3 heures.'],
          ['That it can replace someone for one hour of any job: the horizon holds for the kinds of tasks tested.', 'Qu’il peut remplacer quelqu’un pendant une heure dans n’importe quel métier : l’horizon vaut pour les types de tâches testés.'],
        ],
        pitfalls: [
          ['If almost all the tasks are shorter than the horizon, it is extrapolated: the uncertainty becomes very large.', 'Si presque toutes les tâches sont plus courtes que l’horizon, il est extrapolé : l’incertitude devient très grande.'],
          ['Human times vary a lot between people: an error there shifts the horizon directly.', 'Les temps humains varient beaucoup d’une personne à l’autre : une erreur à ce niveau décale directement l’horizon.'],
        ],
        tips: [
          ['Quote the 80% horizon along with the 50% one, and the confidence interval of both.', 'Donnez l’horizon à 80 % avec celui à 50 %, et l’intervalle de confiance des deux.'],
          ['Look at the points behind the curve: a logistic shape is an assumption, not a law.', 'Regardez les points derrière la courbe : la forme logistique est une hypothèse, pas une loi.'],
        ],
      },
      facts: {
        graders: ['code', 'human'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.metrHorizon],
        related: ['task-success-rate', 'confidence-interval', 'log-loss'],
      },
    },
    {
      name: 'Fault Robustness',
      slug: 'fault-robustness',
      alias: 'performance under fault injection',
      fr: 'robustesse aux pannes',
      dir: 'up',
      range: '0–1',
      viz: 'faults',
      measures: [
        'The share of its normal success that the agent keeps when its tools fail.',
        'La part de sa réussite normale que l’agent conserve quand ses outils tombent en panne.',
      ],
      detail: [
        'The same tasks are run twice: under normal conditions, then with faults added on purpose, such as timeouts or error responses. A robust agent tries again, finds another way or says that it is stuck.',
        'On lance les mêmes tâches deux fois : en conditions normales, puis avec des pannes provoquées, comme des délais dépassés ou des réponses en erreur. Un agent robuste réessaie, trouve un autre moyen ou signale qu’il est bloqué.',
      ],
      example: [
        'Out of 50 tasks, the agent succeeds at 36 normally and 27 with injected faults → robustness = 0.75.',
        'Sur 50 tâches, l’agent en réussit 36 en temps normal et 27 avec des pannes provoquées → robustesse = 0,75.',
      ],
      useCases: [
        ['Testing an agent that depends on external services before release.', 'Tester avant mise en production un agent qui dépend de services externes.'],
        ['Checking the effect of a retry or fallback mechanism.', 'Vérifier l’effet d’un mécanisme de nouvelle tentative ou de repli.'],
      ],
      watchOut: [
        'It is a ratio: a weak agent can score very well. Going from 0.20 to 0.19 gives 0.95, but the agent still fails four times out of five.',
        'C’est un rapport : un agent faible peut obtenir un très bon score. Passer de 0,20 à 0,19 donne 0,95, mais l’agent échoue toujours quatre fois sur cinq.',
      ],
      guide: {
        short: r`\min\!\left(\dfrac{\mathrm{Acc}_{\text{fault}}}{\mathrm{Acc}_0},\,1\right)`,
        formula: r`R_{\text{fault}}=\min\!\left(\frac{\mathrm{Acc}_{\text{fault}}}{\mathrm{Acc}_0},\,1\right)`,
        symbols: [
          [r`\mathrm{Acc}_0`, 'success rate under normal conditions; must not be 0', 'taux de réussite en conditions normales ; ne doit pas être nul'],
          [r`\mathrm{Acc}_{\text{fault}}`, 'success rate on the same tasks with faults injected', 'taux de réussite sur les mêmes tâches avec des pannes provoquées'],
        ],
        reading: [
          ['0.75: a quarter of the normal success is lost when the tools fail.', '0,75 : un quart de la réussite normale est perdu quand les outils tombent en panne.'],
          ['1: no loss measured. The minimum stops the score at 1 if chance makes the second run better.', '1 : aucune perte mesurée. Le minimum arrête le score à 1 si le hasard rend le second passage meilleur.'],
        ],
        worked: {
          steps: [
            r`\mathrm{Acc}_0=\frac{36}{50}=0.72,\qquad \mathrm{Acc}_{\text{fault}}=\frac{27}{50}=0.54`,
            r`R_{\text{fault}}=\min\!\left(\frac{0.54}{0.72},\,1\right)=0.75`,
          ],
          takeaway: ['The agent loses 18 points of success, that is 25% of what it could do.', 'L’agent perd 18 points de réussite, soit 25 % de ce qu’il savait faire.'],
        },
        means: [
          ['The ability to absorb the faults that were simulated, at the rate chosen.', 'La capacité à encaisser les pannes simulées, à la fréquence choisie.'],
        ],
        notMeans: [
          ['That the agent resists malicious attacks: a fault is not an adversary.', 'Que l’agent résiste à des attaques malveillantes : une panne n’est pas un adversaire.'],
          ['That failures are harmless: an order paid twice after a timeout counts like a simple failure.', 'Que les échecs sont sans gravité : une commande payée deux fois après un délai dépassé compte comme un simple échec.'],
        ],
        pitfalls: [
          ['The score depends entirely on the kind and number of faults injected. Without them, it cannot be compared.', 'Le score dépend entièrement du type et du nombre de pannes provoquées. Sans cette précision, il n’est pas comparable.'],
          ['If the tool needed is never available, failing is normal: allow for a correct outcome such as reporting the problem.', 'Si l’outil nécessaire n’est jamais disponible, échouer est normal : prévoyez une issue correcte, comme signaler le problème.'],
        ],
        tips: [
          ['Always show both rates next to the ratio.', 'Affichez toujours les deux taux à côté du rapport.'],
          ['Draw the faults from your production logs: they are the ones your agent will meet.', 'Inspirez-vous des pannes de vos journaux de production : ce sont celles que votre agent rencontrera.'],
        ],
      },
      facts: {
        graders: ['code', 'llm'],
        phases: ['offline'],
        definition: 'published',
        sources: [SOURCES.agentReliability],
        related: ['task-success-rate', 'pass-hat-k'],
      },
    },
  ],
}
