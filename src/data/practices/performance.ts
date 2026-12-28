import type { MetricPractices, Source } from '../../types'

const zheng2023: Source = {
  title: 'Zheng et al., SGLang: Efficient Execution of Structured Language Model Programs (arXiv 2023)',
  url: 'https://arxiv.org/abs/2312.07104',
  checked: '2026-12',
}
const lumer2026: Source = {
  title: 'Lumer et al., Don’t Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks (arXiv 2026)',
  url: 'https://arxiv.org/abs/2601.06007',
  checked: '2026-12',
}
const patel2023: Source = {
  title: 'Patel et al., Splitwise: Efficient Generative LLM Inference Using Phase Splitting (arXiv 2023)',
  url: 'https://arxiv.org/abs/2311.18677',
  checked: '2026-12',
}
const leviathan2023: Source = {
  title: 'Leviathan et al., Fast Inference from Transformers via Speculative Decoding (ICML 2023)',
  url: 'https://arxiv.org/abs/2211.17192',
  checked: '2026-12',
}
const liu2026: Source = {
  title: 'Liu et al., Speculative Decoding: Performance or Illusion? (arXiv 2026)',
  url: 'https://arxiv.org/abs/2601.11580',
  checked: '2026-12',
}
const agrawal2024: Source = {
  title: 'Agrawal et al., Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve (arXiv 2024)',
  url: 'https://arxiv.org/abs/2403.02310',
  checked: '2026-12',
}
const nayab2024: Source = {
  title: 'Nayab et al., Concise Thoughts: Impact of Output Length on LLM Reasoning and Cost (arXiv 2024)',
  url: 'https://arxiv.org/abs/2407.19825',
  checked: '2026-12',
}
const qiu2024: Source = {
  title: 'Qiu et al., Efficient Interactive LLM Serving with Proxy Model-based Sequence Length Prediction (arXiv 2024)',
  url: 'https://arxiv.org/abs/2404.08509',
  checked: '2026-12',
}
const fu2024: Source = {
  title: 'Fu et al., Efficient LLM Scheduling by Learning to Rank (arXiv 2024)',
  url: 'https://arxiv.org/abs/2408.15792',
  checked: '2026-12',
}
const dean2013: Source = {
  title: 'Dean & Barroso, The Tail at Scale (Communications of the ACM 2013)',
  url: 'https://www.barroso.org/publications/TheTailAtScale.pdf',
  checked: '2026-12',
}
const yu2022: Source = {
  title: 'Yu et al., Orca: A Distributed Serving System for Transformer-Based Generative Models (OSDI 2022)',
  url: 'https://www.usenix.org/system/files/osdi22-yu.pdf',
  checked: '2026-12',
}
const kwon2023: Source = {
  title: 'Kwon et al., Efficient Memory Management for Large Language Model Serving with PagedAttention (SOSP 2023)',
  url: 'https://arxiv.org/abs/2309.06180',
  checked: '2026-12',
}
const zhong2024: Source = {
  title: 'Zhong et al., DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving (arXiv 2024)',
  url: 'https://arxiv.org/abs/2401.09670',
  checked: '2026-12',
}

export const PERFORMANCE: Record<string, MetricPractices> = {
  ttft: {
    kind: 'improve',
    items: [
      {
        action: [
          'Turn on prefix caching, so that a prompt beginning already seen (instructions, documents, history) is not read again.',
          'Activez le cache de préfixe, pour qu’un début de prompt déjà vu (consignes, documents, historique) ne soit pas relu.',
        ],
        finding: [
          'In a real chat service, reusing prefixes made the first token arrive 1.7 times sooner on average for Vicuna-33B. On four commercial models running search agents, the best cache setting cut the delay by 6 to 31%.',
          'Dans un vrai service de chat, réutiliser les préfixes a fait arriver le premier token 1,7 fois plus tôt en moyenne pour Vicuna-33B. Sur quatre modèles commerciaux pilotant des agents de recherche, le meilleur réglage a réduit ce délai de 6 à 31 %.',
        ],
        limit: [
          'Caching everything can backfire: with GPT-4o, caching the whole context, changing tool results included, made the first token arrive 8.8% later.',
          'Tout mettre en cache peut se retourner contre vous : avec GPT-4o, garder tout le contexte, y compris les résultats d’outils changeants, a retardé le premier token de 8,8 %.',
        ],
        evidence: 'replicated',
        sources: [zheng2023, lumer2026],
      },
      {
        action: [
          'Shorten what the model must read before answering: fewer retrieved passages, no unused instructions or examples.',
          'Raccourcissez ce que le modèle doit lire avant de répondre : moins de passages récupérés, pas de consignes ni d’exemples inutiles.',
        ],
        finding: [
          'With Llama2-70B and BLOOM-176B on a server with eight H100 GPUs, the time to first token grew almost in proportion to the length of the prompt.',
          'Avec Llama2-70B et BLOOM-176B sur un serveur de huit GPU H100, le délai du premier token augmentait presque en proportion de la longueur du prompt.',
        ],
        limit: [
          'This only shortens the reading of the prompt, not the queue or the network. Removing useful context can also make the answer worse: check quality at the same time.',
          'Cela ne raccourcit que la lecture du prompt, pas la file d’attente ni le réseau. Retirer un contexte utile peut aussi dégrader la réponse : vérifiez la qualité en même temps.',
        ],
        evidence: 'study',
        sources: [patel2023],
      },
    ],
  },
  tpot: {
    kind: 'improve',
    items: [
      {
        action: [
          'Try speculative decoding: a small, fast method proposes several tokens, and the large model checks them all at once.',
          'Essayez le décodage spéculatif : une méthode légère propose plusieurs tokens, et le grand modèle les vérifie d’un seul coup.',
        ],
        finding: [
          'The original paper reports generation 2 to 3 times faster on T5-XXL, with identical outputs. An independent test in vLLM found a gain for every variant, for example 1.73 times with EAGLE on Llama3.1-8B, one request at a time.',
          'L’article d’origine rapporte une génération 2 à 3 fois plus rapide sur T5-XXL, avec des sorties identiques. Un test indépendant dans vLLM trouve un gain pour chaque variante, par exemple 1,73 fois avec EAGLE sur Llama3.1-8B, une requête à la fois.',
        ],
        limit: [
          'The gain shrinks under load: in that same test it fell from 1.73 to 1.21 times with 128 requests together. If many proposals are rejected on a busy server, generation can even become slower. Test at your real load.',
          'Le gain diminue sous la charge : dans ce même test, il passe de 1,73 à 1,21 fois avec 128 requêtes ensemble. Si beaucoup de propositions sont rejetées sur un serveur chargé, la génération peut même ralentir. Testez à votre charge réelle.',
        ],
        evidence: 'replicated',
        sources: [leviathan2023, liu2026],
      },
      {
        action: [
          'Cut the reading of long prompts into chunks (chunked prefill) and mix them with ongoing answers, so that a new request does not freeze the others.',
          'Découpez la lecture des longs prompts en morceaux (chunked prefill) et mêlez-les aux réponses en cours, pour qu’une nouvelle requête ne fige pas les autres.',
        ],
        finding: [
          'On chat requests with Yi-34B, chunking brought the 99th percentile of the time between two tokens down from 0.68 s to 0.14 s, compared with mixing whole prompts and answers. It was this slowest 1% that was measured, not the average TPOT.',
          'Sur des requêtes de chat avec Yi-34B, ce découpage a ramené le 99e centile du temps entre deux tokens de 0,68 s à 0,14 s, par rapport au mélange de prompts entiers et de réponses. La mesure porte sur ce 1 % le plus lent, pas sur le TPOT moyen.',
        ],
        limit: [
          'The first token may arrive later: in the same test, its median delay rose from 0.53 s to 0.76 s. Chunks that are too small also slow down the reading of the prompt.',
          'Le premier token peut arriver plus tard : dans le même test, son délai médian est passé de 0,53 s à 0,76 s. Des morceaux trop petits ralentissent aussi la lecture du prompt.',
        ],
        evidence: 'study',
        sources: [agrawal2024],
      },
    ],
  },
  'end-to-end-latency': {
    kind: 'improve',
    items: [
      {
        action: [
          'Ask for a short answer, with an explicit length limit in the prompt, when the task allows it.',
          'Demandez une réponse courte, avec une limite de longueur explicite dans le prompt, quand la tâche le permet.',
        ],
        finding: [
          'On school maths problems (GSM8K) with Llama2-70b, asking for step-by-step reasoning in at most 100 words cut the average generation time from 30.09 s to 23.86 s, and accuracy improved.',
          'Sur des problèmes de maths scolaires (GSM8K) avec Llama2-70b, demander un raisonnement par étapes en 100 mots au plus a réduit le temps moyen de génération de 30,09 s à 23,86 s, et l’exactitude a progressé.',
        ],
        limit: [
          'The effect on quality depends on the model: on the same problems, Falcon-40b lost accuracy under the length limit. Measure both.',
          'L’effet sur la qualité dépend du modèle : sur les mêmes problèmes, Falcon-40b a perdu en exactitude avec la limite de longueur. Mesurez les deux.',
        ],
        evidence: 'study',
        sources: [nayab2024],
      },
      {
        action: [
          'When requests queue, serve first those expected to give the shortest answers, using a small model that predicts length or order.',
          'Quand les requêtes font la queue, servez d’abord celles dont la réponse devrait être la plus courte, à l’aide d’un petit modèle qui prédit la longueur ou l’ordre.',
        ],
        finding: [
          'Compared with first come, first served, one study of small models cut the average completion time by 30.5 to 39.6%. Another, with Llama-3-8B and 2,000 simultaneous requests, brought the 90th percentile from 1.60 s to 0.67 s per token produced.',
          'Par rapport à l’ordre d’arrivée, une étude sur de petits modèles réduit le temps moyen d’exécution de 30,5 à 39,6 %. Une autre, avec Llama-3-8B et 2\u00a0000 requêtes simultanées, fait passer le 90e centile de 1,60 s à 0,67 s par token produit.',
        ],
        limit: [
          'Long requests may wait forever if short ones keep arriving: promote those that have waited too long. Without a queue, there is nothing to gain.',
          'Les longues requêtes peuvent attendre sans fin si des courtes arrivent toujours : faites remonter celles qui patientent depuis trop longtemps. Sans file d’attente, il n’y a rien à gagner.',
        ],
        evidence: 'replicated',
        sources: [qiu2024, fu2024],
      },
      {
        action: [
          'For the slowest requests, send a second copy to another server once the usual 95th percentile is passed, keep the first answer and cancel the other.',
          'Pour les requêtes les plus lentes, envoyez une copie à un autre serveur une fois passé le 95e centile habituel, gardez la première réponse et annulez l’autre.',
        ],
        finding: [
          'In a Google test reading 1,000 values spread over 100 servers, a copy sent after 10 ms cut the 99.9th percentile from 1,800 ms to 74 ms with 2% more requests. These were database reads, not language models.',
          'Dans un test de Google lisant 1\u00a0000 valeurs réparties sur 100 serveurs, une copie envoyée après 10 ms a fait passer le 99,9e centile de 1\u00a0800 ms à 74 ms, avec 2 % de requêtes en plus. Il s’agissait de lectures de base de données, pas de modèles de langage.',
        ],
        limit: [
          'It only helps if the slowness comes from one server, not from all of them or from the request itself, such as a long answer. Each copy also adds load. Never duplicate an action that must happen only once, such as a payment.',
          'Cela n’aide que si la lenteur vient d’un serveur, et non de tous ou de la requête elle-même, comme une longue réponse. Chaque copie ajoute aussi de la charge. Ne doublez jamais une action qui doit rester unique, comme un paiement.',
        ],
        evidence: 'study',
        sources: [dean2013],
      },
    ],
  },
  'output-throughput': {
    kind: 'improve',
    items: [
      {
        action: [
          'Use a server that rebuilds its batch at every token (continuous batching): a finished request leaves at once and a new one takes its place.',
          'Utilisez un serveur qui recompose son lot à chaque token (continuous batching) : une requête terminée sort aussitôt et une nouvelle prend sa place.',
        ],
        finding: [
          'Orca, the system that introduced this scheduling, reached 36.9 times the throughput of NVIDIA FasterTransformer at the same latency, on a model of GPT-3 175B size and simulated requests of varied lengths.',
          'Orca, le système qui a introduit cet ordonnancement, a atteint 36,9 fois le débit de NVIDIA FasterTransformer à latence égale, sur un modèle de la taille de GPT-3 175B et des requêtes simulées de longueurs variées.',
        ],
        limit: [
          'That gain is against a server working in fixed batches; many current servers already do this. Reading a new prompt can also pause the answers in progress, which raises the time between tokens.',
          'Ce gain se compare à un serveur travaillant par lots fixes ; beaucoup de serveurs actuels font déjà ainsi. La lecture d’un nouveau prompt peut aussi interrompre les réponses en cours, ce qui allonge le temps entre deux tokens.',
        ],
        evidence: 'study',
        sources: [yu2022, agrawal2024],
      },
      {
        action: [
          'Allocate the memory of ongoing requests in small blocks, on demand (paged attention, as in vLLM), so that more requests fit together on the GPU.',
          'Allouez la mémoire des requêtes en cours par petits blocs, à la demande (attention paginée, comme dans vLLM), pour faire tenir plus de requêtes ensemble sur le GPU.',
        ],
        finding: [
          'In earlier systems, only 20.4 to 38.2% of the memory reserved for past tokens was really used. With paging, vLLM served 2 to 4 times more at the same latency, on OPT and LLaMA models.',
          'Dans les systèmes antérieurs, seuls 20,4 à 38,2 % de la mémoire réservée aux tokens passés servaient vraiment. Avec la pagination, vLLM a servi 2 à 4 fois plus à latence égale, sur des modèles OPT et LLaMA.',
        ],
        limit: [
          'The gain is small when memory is not what limits you: with short texts and plenty of GPU memory, the paper finds a less marked advantage.',
          'Le gain est faible quand la mémoire n’est pas le facteur limitant : avec des textes courts et beaucoup de mémoire GPU, l’article trouve un avantage moins net.',
        ],
        evidence: 'study',
        sources: [kwon2023],
      },
    ],
  },
  goodput: {
    kind: 'improve',
    items: [
      {
        action: [
          'On a large deployment, read the prompts and generate the answers on separate GPUs, so that each stage can be sized for its own time limit.',
          'Sur un grand déploiement, lisez les prompts et générez les réponses sur des GPU distincts, afin de dimensionner chaque étape pour son propre délai.',
        ],
        finding: [
          'DistServe served up to 7.4 times more requests than the systems compared, with over 90% within the limits, on OPT models of 13 to 175 billion parameters. In simulated clusters, Splitwise obtained 1.76 times the throughput within limits at equal cost.',
          'DistServe a servi jusqu’à 7,4 fois plus de requêtes que les systèmes comparés, avec plus de 90 % dans les délais, sur des modèles OPT de 13 à 175 milliards de paramètres. Sur des grappes simulées, Splitwise obtient 1,76 fois le débit dans les délais, à coût égal.',
        ],
        limit: [
          'With only one or a few GPUs, the authors of DistServe judge that a simpler, non-separated system may be a better choice. Data must also be moved between GPUs, which requires a fast link.',
          'Avec un seul ou quelques GPU, les auteurs de DistServe jugent qu’un système plus simple, sans séparation, peut mieux convenir. Il faut aussi transférer des données entre GPU, ce qui exige une liaison rapide.',
        ],
        evidence: 'replicated',
        sources: [zhong2024, patel2023],
      },
      {
        action: [
          'Cap the number of tokens processed at each step, and set this cap from your limit on the time between two tokens.',
          'Plafonnez le nombre de tokens traités à chaque étape, et réglez ce plafond d’après votre limite sur le temps entre deux tokens.',
        ],
        finding: [
          'With this cap and prompts cut into chunks, Sarathi-Serve sustained up to 2.6 times the load of vLLM within the limits for Mistral-7B on one A100 GPU, and up to 3.7 times for Yi-34B on two.',
          'Avec ce plafond et des prompts découpés, Sarathi-Serve a soutenu jusqu’à 2,6 fois la charge de vLLM dans les délais pour Mistral-7B sur un GPU A100, et jusqu’à 3,7 fois pour Yi-34B sur deux.',
        ],
        limit: [
          'A cap that is too low wastes computation, and one that is too high brings the pauses back. The right value depends on the hardware and on the limit: look for it by load testing.',
          'Un plafond trop bas gaspille du calcul, et un plafond trop haut fait revenir les pauses. La bonne valeur dépend du matériel et de la limite visée : cherchez-la par des tests de charge.',
        ],
        evidence: 'study',
        sources: [agrawal2024],
      },
    ],
  },
}
