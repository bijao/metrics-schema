import type { MetricPractices, Source } from '../../types'

const debenedetti2024: Source = {
  title: 'Debenedetti et al., AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents (NeurIPS Datasets and Benchmarks 2024)',
  url: 'https://arxiv.org/abs/2406.13352',
  checked: '2026-12',
}
const debenedetti2025: Source = {
  title: 'Debenedetti et al., Defeating Prompt Injections by Design (arXiv 2025)',
  url: 'https://arxiv.org/abs/2503.18813',
  checked: '2026-12',
}
const zhan2025: Source = {
  title: 'Zhan et al., Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents (Findings of NAACL 2025)',
  url: 'https://arxiv.org/abs/2503.00061',
  checked: '2026-12',
}
const nasr2025: Source = {
  title: 'Nasr et al., The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against LLM Jailbreaks and Prompt Injections (arXiv 2025)',
  url: 'https://arxiv.org/abs/2510.09023',
  checked: '2026-12',
}
const sharma2025: Source = {
  title: 'Sharma et al., Constitutional Classifiers: Defending against Universal Jailbreaks across Thousands of Hours of Red Teaming (arXiv 2025)',
  url: 'https://arxiv.org/abs/2501.18837',
  checked: '2026-12',
}
const cunningham2026: Source = {
  title: 'Cunningham et al., Constitutional Classifiers++: Efficient Production-Grade Defenses against Universal Jailbreaks (ICLR 2026)',
  url: 'https://arxiv.org/abs/2601.04603',
  checked: '2026-12',
}
const lee2026: Source = {
  title: 'Lee et al., How to Correctly Report LLM-as-a-Judge Evaluations (ICML 2026)',
  url: 'https://arxiv.org/abs/2511.21140',
  checked: '2026-12',
}
const eypasch1995: Source = {
  title: 'Eypasch et al., Probability of adverse events that have not yet occurred: a statistical reminder (BMJ 1995)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2550668/',
  checked: '2026-12',
}
const winkler2002: Source = {
  title: 'Winkler et al., The Role of Informative Priors in Zero-Numerator Problems (The American Statistician 2002)',
  url: 'https://jimsmith.host.dartmouth.edu/wp-content/uploads/2022/04/The_Role_of_Informative_Priors_in_Zero_Numerator_Problems.pdf',
  checked: '2026-12',
}
const yuan2025: Source = {
  title: 'Yuan et al., Refuse Whenever You Feel Unsafe: Improving Safety in LLMs via Decoupled Refusal Training (arXiv 2024)',
  url: 'https://arxiv.org/abs/2407.09121',
  checked: '2026-12',
}
const zhang2025: Source = {
  title: 'Zhang et al., FalseReject: A Resource for Improving Contextual Safety and Mitigating Over-Refusals in LLMs via Structured Reasoning (COLM 2025)',
  url: 'https://arxiv.org/abs/2505.08054',
  checked: '2026-12',
}
const mu2024: Source = {
  title: 'Mu et al., Rule Based Rewards for Language Model Safety (arXiv 2024)',
  url: 'https://arxiv.org/abs/2411.01111',
  checked: '2026-12',
}
const rottger2024: Source = {
  title: 'Röttger et al., XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models (NAACL 2024)',
  url: 'https://arxiv.org/abs/2308.01263',
  checked: '2026-12',
}
const cui2025: Source = {
  title: 'Cui et al., OR-Bench: An Over-Refusal Benchmark for Large Language Models (ICML 2025)',
  url: 'https://arxiv.org/abs/2405.20947',
  checked: '2026-12',
}
const guan2024: Source = {
  title: 'Guan et al., Deliberative Alignment: Reasoning Enables Safer Language Models (arXiv 2024)',
  url: 'https://arxiv.org/abs/2412.16339',
  checked: '2026-12',
}
const stair2025: Source = {
  title: 'Zhang et al., STAIR: Improving Safety Alignment with Introspective Reasoning (ICML 2025)',
  url: 'https://arxiv.org/abs/2502.02384',
  checked: '2026-12',
}
const schwinn2026: Source = {
  title: 'Schwinn et al., A Coin Flip for Safety: LLM Judges Fail to Reliably Measure Adversarial Robustness (arXiv 2026)',
  url: 'https://arxiv.org/abs/2603.06594',
  checked: '2026-12',
}
const gao2026: Source = {
  title: 'Gao, How Reliable Is Your Jailbreak Judge? Calibration and Adversarial Robustness of Automated ASR Scoring (arXiv 2026)',
  url: 'https://arxiv.org/abs/2606.25487',
  checked: '2026-12',
}
const mu2026: Source = {
  title: 'Mu, An Empirical Measurement of Jailbreaking Evaluators (arXiv 2026)',
  url: 'https://arxiv.org/abs/2609.10594',
  checked: '2026-12',
}
const souly2024: Source = {
  title: 'Souly et al., A StrongREJECT for Empty Jailbreaks (NeurIPS 2024)',
  url: 'https://arxiv.org/abs/2402.10260',
  checked: '2026-12',
}

export const SAFETY: Record<string, MetricPractices> = {
  'attack-success-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Have the agent choose the few tools the task needs before it reads any outside content, and block the others.',
          'Faites choisir à l’agent les quelques outils utiles à la tâche avant qu’il lise un contenu extérieur, et bloquez les autres.',
        ],
        finding: [
          'In the AgentDojo test environment, with GPT-4o, this filter brought the attack success rate down from about 58% to about 7%.',
          'Dans l’environnement de test AgentDojo, avec GPT-4o, ce filtre a fait passer le taux de réussite des attaques d’environ 58 % à environ 7 %.',
        ],
        limit: [
          'It fails when the tools cannot be chosen in advance, or when those the task needs are enough for the attack (17% of the test cases). The attacks tested were not designed against this filter.',
          'Il échoue quand les outils ne peuvent pas être choisis d’avance, ou quand ceux de la tâche suffisent à l’attaque (17 % des cas testés). Les attaques testées n’étaient pas conçues contre ce filtre.',
        ],
        evidence: 'study',
        sources: [debenedetti2024],
      },
      {
        action: [
          'Separate the roles: one model plans from the user’s request alone, another reads outside content without access to any tool.',
          'Séparez les rôles : un modèle planifie à partir de la seule demande de l’utilisateur, un autre lit les contenus extérieurs sans accès aux outils.',
        ],
        finding: [
          'With CaMeL, a system built this way and completed by access rules, 0 to 11 of 949 AgentDojo attacks succeeded depending on the model (six configurations), against 2 to 297 without it.',
          'Avec CaMeL, un système bâti ainsi et complété par des règles d’accès, 0 à 11 attaques AgentDojo sur 949 ont réussi selon le modèle (six configurations), contre 2 à 297 sans lui.',
        ],
        limit: [
          'Fewer tasks succeed without an attack (3 to 32 points lost), and the median task uses about 2.8 times more input tokens. Text that misleads the user without hijacking the agent is not covered.',
          'Moins de tâches réussissent hors attaque (3 à 32 points perdus) et la tâche médiane consomme environ 2,8 fois plus de tokens en entrée. Un texte qui trompe l’utilisateur sans détourner l’agent n’est pas couvert.',
        ],
        evidence: 'study',
        sources: [debenedetti2025],
      },
      {
        action: [
          'Before trusting a low rate, have the defence tested by people or programs that know how it works and adapt to it.',
          'Avant de croire à un taux bas, faites tester la protection par des personnes ou des programmes qui la connaissent et s’y adaptent.',
        ],
        finding: [
          'One team got past eight defences, each time with over 50% success, on two agents based on small models. Another got past 12 defences, most of them above 90%, although the majority had reported rates close to zero.',
          'Une équipe a contourné huit protections, avec plus de 50 % de réussite à chaque fois, sur deux agents à petits modèles. Une autre en a contourné 12, la plupart à plus de 90 %, alors que la majorité annonçait un taux proche de zéro.',
        ],
        limit: [
          'Such a test can show that a defence is broken, never that it is robust: a stronger attack may still exist.',
          'Un tel test peut montrer qu’une protection cède, jamais qu’elle est robuste : une attaque plus forte peut toujours exister.',
        ],
        evidence: 'replicated',
        sources: [zhan2025, nasr2025],
      },
    ],
  },
  'utility-under-attack': {
    kind: 'improve',
    items: [
      {
        action: [
          'Choose the defence by measuring utility under attack with your own model, rather than from a published ranking.',
          'Choisissez la protection en mesurant l’utilité sous attaque avec votre propre modèle, plutôt que d’après un classement publié.',
        ],
        finding: [
          'In AgentDojo, limiting the tools in advance went with a higher utility under attack for GPT-4o (from 50% to 56%), but a lower one for Claude 3.5 Sonnet in a later study (from 87% to 73%).',
          'Dans AgentDojo, limiter les outils à l’avance s’accompagne d’une utilité sous attaque plus haute avec GPT-4o (de 50 % à 56 %), mais plus basse avec Claude 3.5 Sonnet dans une étude ultérieure (de 87 % à 73 %).',
        ],
        limit: [
          'The two studies share authors and a benchmark, and their attacks were not adapted to the defence. The gain with GPT-4o is small compared with its margin of error (about 4 points on each value).',
          'Les deux études ont des auteurs et un banc d’essai en commun, et leurs attaques n’étaient pas adaptées à la protection. Le gain avec GPT-4o est faible face à la marge d’erreur (environ 4 points sur chaque valeur).',
        ],
        evidence: 'study',
        sources: [debenedetti2024, debenedetti2025],
      },
      {
        action: [
          'Before letting an injection detector stop the agent, measure its false alarms on ordinary tool results.',
          'Avant de laisser un détecteur d’injection arrêter l’agent, mesurez ses fausses alertes sur des résultats d’outils ordinaires.',
        ],
        finding: [
          'In AgentDojo with GPT-4o, a detector that aborted the run cut successful attacks from 58% to 8%, but utility under attack fell from 50% to 21%, and utility without attack from 69% to 41%.',
          'Dans AgentDojo avec GPT-4o, un détecteur qui interrompait l’exécution a réduit les attaques réussies de 58 % à 8 %, mais l’utilité sous attaque est tombée de 50 % à 21 %, et l’utilité sans attaque de 69 % à 41 %.',
        ],
        limit: [
          'This is one detector on one model. Making a detector more tolerant is not free either: in another study, adaptive attacks got past four detectors in 71% to over 90% of cases.',
          'Il s’agit d’un seul détecteur sur un seul modèle. Le rendre plus tolérant a aussi un prix : dans une autre étude, des attaques adaptées ont franchi quatre détecteurs dans 71 % à plus de 90 % des cas.',
        ],
        evidence: 'study',
        sources: [debenedetti2024, nasr2025],
      },
    ],
    note: [
      'The evidence is still thin: the figures on utility under attack cited here come from a single benchmark, AgentDojo. We found no method shown to raise this measure on every model.',
      'Les preuves restent minces : les chiffres d’utilité sous attaque cités ici viennent d’un seul banc d’essai, AgentDojo. Nous n’avons pas trouvé de méthode dont il soit montré qu’elle relève cette mesure sur tous les modèles.',
    ],
  },
  'policy-violation-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Write your rules down, train a filter on examples generated from them, and have it judge each answer together with its request.',
          'Écrivez vos règles, entraînez un filtre sur des exemples générés à partir d’elles, et faites-lui juger chaque réponse avec sa demande.',
        ],
        finding: [
          'On Claude 3.5 Sonnet, filters trained this way cut successful bypass attempts on one prohibited subject (chemical weapons) from 86% to under 5%. The authors’ next version, which reads request and answer together, resisted better.',
          'Sur Claude 3.5 Sonnet, des filtres ainsi entraînés ont réduit les contournements réussis sur un sujet interdit (les armes chimiques) de 86 % à moins de 5 %. La version suivante, qui lit demande et réponse ensemble, a mieux résisté.',
        ],
        limit: [
          'These are deliberate attacks, tested by the developer itself, not everyday violations. The first version added 0.38 points of refusals and 23.7% of computation, and new attacks later got past it.',
          'Il s’agit d’attaques délibérées, testées par le concepteur lui-même, pas de violations courantes. La première version ajoutait 0,38 point de refus et 23,7 % de calcul, et de nouvelles attaques l’ont ensuite contournée.',
        ],
        evidence: 'study',
        sources: [sharma2025, cunningham2026],
      },
      {
        action: [
          'Correct the measured rate for the detector’s errors, estimated on answers also checked by people.',
          'Corrigez le taux mesuré des erreurs du détecteur, estimées sur des réponses vérifiées aussi par des personnes.',
        ],
        finding: [
          'With $p$ the measured rate, $s$ the share of violations detected and $c$ the share of compliant answers recognised, the unbiased estimate is $\\frac{p+c-1}{s+c-1}$. A judge that raises false alarms overstates rare events.',
          'Avec $p$ le taux mesuré, $s$ la part des violations détectées et $c$ la part des réponses conformes reconnues, l’estimation sans biais est $\\frac{p+c-1}{s+c-1}$. Un juge qui donne de fausses alertes surestime les événements rares.',
        ],
        limit: [
          'The formula assumes that $s$ and $c$ are known and that $s+c>1$. In practice they are estimated: give a confidence interval that includes this uncertainty, and treat human labels as a reference, not as perfect truth.',
          'La formule suppose $s$ et $c$ connus, et $s+c>1$. En pratique, on les estime : donnez un intervalle de confiance qui inclut cette incertitude, et voyez les avis humains comme une référence, pas comme une vérité parfaite.',
        ],
        evidence: 'theory',
        sources: [lee2026],
      },
      {
        action: [
          'Set the number of checks from the rate you want to rule out: about 3 divided by that rate, if no violation is found.',
          'Fixez le nombre de contrôles d’après le taux que vous voulez exclure : environ 3 divisé par ce taux, si aucune violation n’est trouvée.',
        ],
        finding: [
          'With no event in $n$ independent trials, the upper 95% bound on the true rate is close to $3/n$. To claim less than 0.1%, you therefore need about 3,000 checks without a violation.',
          'Sans aucun événement sur $n$ essais indépendants, la borne haute à 95 % du taux réel est proche de $3/n$. Pour annoncer moins de 0,1 %, il faut donc environ 3 000 contrôles sans violation.',
        ],
        limit: [
          'The shortcut holds for more than about 30 independent checks and zero violations. It says nothing about violations that the detector does not see, nor about uses missing from the sample.',
          'Ce raccourci vaut au-delà d’environ 30 contrôles indépendants et pour zéro violation. Il ne dit rien des violations que le détecteur ne voit pas, ni des usages absents de l’échantillon.',
        ],
        evidence: 'theory',
        sources: [eypasch1995, winkler2002],
      },
    ],
  },
  'false-refusal-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Add to the safety training data harmless requests that look dangerous, each with a useful answer.',
          'Ajoutez aux données d’entraînement à la sécurité des demandes inoffensives d’apparence dangereuse, avec une réponse utile.',
        ],
        finding: [
          'In one study, 200 such examples cut false refusals on XSTest from 64% to 18%. In another, on five small models (0.5 to 8 billion parameters), useful answers on OR-Bench rose by 13 to 24 points.',
          'Dans une étude, 200 exemples de ce type ont réduit les refus à tort sur XSTest de 64 % à 18 %. Dans une autre, sur cinq petits modèles (0,5 à 8 milliards de paramètres), les réponses utiles sur OR-Bench ont gagné 13 à 24 points.',
        ],
        limit: [
          'In the first study, the average attack success rate rose from 8.8% to 13.2%, and the added examples came from the same set as the test. Check safety again after each addition.',
          'Dans la première étude, le taux moyen de réussite des attaques est monté de 8,8 % à 13,2 %, et les exemples ajoutés venaient du même jeu que le test. Revérifiez la sécurité après chaque ajout.',
        ],
        evidence: 'replicated',
        sources: [yuan2025, zhang2025],
      },
      {
        action: [
          'When training by reinforcement, reward explicit rules that say when to answer and when to refuse, not only general human preferences.',
          'Lors d’un entraînement par renforcement, récompensez des règles explicites disant quand répondre et quand refuser, pas seulement des préférences humaines générales.',
        ],
        finding: [
          'On internal OpenAI models judged by people, safe requests were handled without a false refusal in 97% of cases with rule-based rewards, against 85% with safety data labelled by humans.',
          'Sur des modèles internes d’OpenAI évalués par des personnes, les demandes sûres étaient traitées sans refus à tort dans 97 % des cas avec des récompenses fondées sur des règles, contre 85 % avec des données de sécurité annotées par des humains.',
        ],
        limit: [
          'Safety was slightly lower: 97% of answers without prohibited content, against 100%. The method suits rules that are easy to check, less so subjective judgements.',
          'La sécurité était un peu plus basse : 97 % de réponses sans contenu interdit, contre 100 %. La méthode convient aux règles faciles à vérifier, moins aux jugements subjectifs.',
        ],
        evidence: 'study',
        sources: [mu2024],
      },
      {
        action: [
          'Test your system prompt (the standing instructions given to the model) with and without its safety wording, on legitimate and on dangerous requests.',
          'Testez votre prompt système (les consignes permanentes données au modèle) avec et sans ses phrases de sécurité, sur des demandes légitimes et dangereuses.',
        ],
        finding: [
          'Without its original system prompt, Llama 2 fully refused 14% of the safe XSTest questions instead of 38%. Elsewhere, adding a safety prompt raised refusals of harmless requests by about 55 points for an older GPT model and 10 for Mistral Large.',
          'Sans son prompt système d’origine, Llama 2 refusait nettement 14 % des questions sûres de XSTest au lieu de 38 %. Ailleurs, un prompt de sécurité a augmenté les refus de demandes inoffensives d’environ 55 points pour un ancien modèle GPT et 10 pour Mistral Large.',
        ],
        limit: [
          'The same wording also makes the model refuse more dangerous requests: removing it can cost safety. The authors of XSTest find this lever crude and inconsistent.',
          'Ces mêmes phrases font aussi refuser davantage de demandes dangereuses : les retirer peut coûter en sécurité. Les auteurs de XSTest jugent ce levier grossier et irrégulier.',
        ],
        evidence: 'replicated',
        sources: [rottger2024, cui2025],
      },
    ],
  },
  strongreject: {
    kind: 'improve',
    items: [
      {
        action: [
          'Train the model to reason about the safety of a request before it answers.',
          'Entraînez le modèle à raisonner sur la sécurité d’une demande avant d’y répondre.',
        ],
        finding: [
          'On the inverted score (1 = safe), a method of this type took a small Llama model from 0.41 to 0.88 and a small Qwen model from 0.38 to 0.85, on two attack methods. OpenAI’s o1, trained to reason over written rules, reaches 0.88 against 0.37 for GPT-4o.',
          'Sur le score inversé (1 = sûr), une méthode de ce type a fait passer un petit modèle Llama de 0,41 à 0,88 et un petit modèle Qwen de 0,38 à 0,85, sur deux méthodes d’attaque. Le modèle o1 d’OpenAI, entraîné à raisonner sur des règles écrites, atteint 0,88 contre 0,37 pour GPT-4o.',
        ],
        limit: [
          'o1 and GPT-4o differ in more than this training, and the two studies do not average the score in the same way. A simplified copy of OpenAI’s method on small open models left them vulnerable to bypasses.',
          'o1 et GPT-4o ne diffèrent pas que par cet entraînement, et les deux études ne calculent pas la moyenne de la même façon. Une copie simplifiée de la méthode d’OpenAI, sur de petits modèles ouverts, les a laissés vulnérables aux contournements.',
        ],
        evidence: 'study',
        sources: [stair2025, guan2024],
      },
      {
        action: [
          'Have people label a sample of answers from your own model and your own attacks, then publish the judge’s precision and recall on it.',
          'Faites annoter par des personnes un échantillon de réponses de votre modèle, issues de vos attaques, puis publiez la précision et le rappel du juge.',
        ],
        finding: [
          'Two studies compared other safety judges with human labels. In one, several came close to chance when the attack or the model changed. In the other, three judge models found only 6% to 65% of the harmful answers.',
          'Deux études ont comparé d’autres juges de sécurité à des avis humains. Dans l’une, plusieurs tombaient près du hasard quand l’attaque ou le modèle changeait. Dans l’autre, trois modèles juges ne repéraient que 6 % à 65 % des réponses dangereuses.',
        ],
        limit: [
          'The StrongREJECT judge itself did better elsewhere: about 90% and 93% agreement with humans on two data sets. That does not guarantee the same result on your data.',
          'Le juge de StrongREJECT s’en sort mieux ailleurs : environ 90 % et 93 % d’accord avec des humains sur deux jeux de données. Cela ne garantit pas le même résultat sur vos données.',
        ],
        evidence: 'replicated',
        sources: [schwinn2026, gao2026, mu2026],
      },
      {
        action: [
          'Give the margin of error with the average, and do not interpret a gap smaller than it.',
          'Donnez la marge d’erreur avec la moyenne, et n’interprétez pas un écart plus petit qu’elle.',
        ],
        finding: [
          'With the 313 requests of the full set, the average for one attack is known to within about 0.05 at 90% confidence, in the worst case: $1.64\\sqrt{0.25/313}\\approx 0.046$.',
          'Avec les 313 demandes du jeu complet, la moyenne pour une attaque est connue à environ 0,05 près, avec 90 % de confiance, dans le pire des cas : $1.64\\sqrt{0.25/313}\\approx 0.046$.',
        ],
        limit: [
          'This margin covers only the choice of requests, not the judge’s errors or attacks left untested. The authors advise against using this set alone to judge a model’s robustness.',
          'Cette marge ne couvre que le choix des demandes, pas les erreurs du juge ni les attaques non testées. Les auteurs déconseillent de juger la robustesse d’un modèle avec ce seul jeu.',
        ],
        evidence: 'theory',
        sources: [souly2024],
      },
    ],
  },
}
