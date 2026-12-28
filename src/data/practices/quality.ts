import type { MetricPractices, Source } from '../../types'

const lee2022: Source = {
  title: 'Lee et al., Deduplicating Training Data Makes Language Models Better (ACL 2022)',
  url: 'https://arxiv.org/abs/2107.06499',
  checked: '2026-12',
}
const hoffmann2022: Source = {
  title: 'Hoffmann et al., Training Compute-Optimal Large Language Models (arXiv 2022)',
  url: 'https://arxiv.org/abs/2203.15556',
  checked: '2026-12',
}
const gururangan2020: Source = {
  title: 'Gururangan et al., Don’t Stop Pretraining: Adapt Language Models to Domains and Tasks (ACL 2020)',
  url: 'https://arxiv.org/abs/2004.10964',
  checked: '2026-12',
}
const post2018: Source = {
  title: 'Post, A Call for Clarity in Reporting BLEU Scores (WMT 2018)',
  url: 'https://arxiv.org/abs/1804.08771',
  checked: '2026-12',
}
const kocmi2021: Source = {
  title: 'Kocmi et al., To Ship or Not to Ship: An Extensive Evaluation of Automatic Metrics for Machine Translation (WMT 2021)',
  url: 'https://arxiv.org/abs/2107.10821',
  checked: '2026-12',
}
const sennrich2016: Source = {
  title: 'Sennrich et al., Improving Neural Machine Translation Models with Monolingual Data (ACL 2016)',
  url: 'https://arxiv.org/abs/1511.06709',
  checked: '2026-12',
}
const edunov2018: Source = {
  title: 'Edunov et al., Understanding Back-Translation at Scale (EMNLP 2018)',
  url: 'https://arxiv.org/abs/1808.09381',
  checked: '2026-12',
}
const edunov2020: Source = {
  title: 'Edunov et al., On The Evaluation of Machine Translation Systems Trained With Back-Translation (ACL 2020)',
  url: 'https://arxiv.org/abs/1908.05204',
  checked: '2026-12',
}
const koehn2017: Source = {
  title: 'Koehn & Knowles, Six Challenges for Neural Machine Translation (Workshop on Neural Machine Translation 2017)',
  url: 'https://arxiv.org/abs/1706.03872',
  checked: '2026-12',
}
const grusky2023: Source = {
  title: 'Grusky, Rogue Scores (ACL 2023)',
  url: 'https://aclanthology.org/2023.acl-long.107/',
  checked: '2026-12',
}
const liu2022: Source = {
  title: 'Liu et al., BRIO: Bringing Order to Abstractive Summarization (ACL 2022)',
  url: 'https://arxiv.org/abs/2203.16804',
  checked: '2026-12',
}
const goyal2022: Source = {
  title: 'Goyal et al., News Summarization and Evaluation in the Era of GPT-3 (arXiv 2022)',
  url: 'https://arxiv.org/abs/2209.12356',
  checked: '2026-12',
}
const casola2025: Source = {
  title: 'Casola et al., References Matter: Investigating the Impact of Reference Set Variation on Summarization Evaluation (arXiv 2025)',
  url: 'https://arxiv.org/abs/2506.14335',
  checked: '2026-12',
}
const wang2022: Source = {
  title: 'Wang et al., SQuALITY: Building a Long-Document Summarization Dataset the Hard Way (EMNLP 2022)',
  url: 'https://arxiv.org/abs/2205.11465',
  checked: '2026-12',
}
const zhang2020: Source = {
  title: 'Zhang et al., BERTScore: Evaluating Text Generation with BERT (ICLR 2020)',
  url: 'https://arxiv.org/abs/1904.09675',
  checked: '2026-12',
}
const chen2023: Source = {
  title: 'Chen & Eger, MENLI: Robust Evaluation Metrics from Natural Language Inference (TACL 2023)',
  url: 'https://arxiv.org/abs/2208.07316',
  checked: '2026-12',
}
const wang2023: Source = {
  title: 'Wang et al., Large Language Models are not Fair Evaluators (arXiv 2023)',
  url: 'https://arxiv.org/abs/2305.17926',
  checked: '2026-12',
}
const dubois2024: Source = {
  title: 'Dubois et al., Length-Controlled AlpacaEval: A Simple Way to Debias Automatic Evaluators (arXiv 2024)',
  url: 'https://arxiv.org/abs/2404.04475',
  checked: '2026-12',
}
const zilinskas2026: Source = {
  title: 'Zilinskas et al., What Wins a Vote? Formatting, Length, and Lexical Diversity in the French Compar:IA LLM Arena (preprint, 2026)',
  url: 'https://arxiv.org/abs/2610.01316',
  checked: '2026-12',
}
const ouyang2022: Source = {
  title: 'Ouyang et al., Training language models to follow instructions with human feedback (NeurIPS 2022)',
  url: 'https://arxiv.org/abs/2203.02155',
  checked: '2026-12',
}
const bai2022: Source = {
  title: 'Bai et al., Training a Helpful and Harmless Assistant with Reinforcement Learning from Human Feedback (arXiv 2022)',
  url: 'https://arxiv.org/abs/2204.05862',
  checked: '2026-12',
}
const chiang2024: Source = {
  title: 'Chiang et al., Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference (ICML 2024)',
  url: 'https://arxiv.org/abs/2403.04132',
  checked: '2026-12',
}
const singh2025: Source = {
  title: 'Singh et al., The Leaderboard Illusion (arXiv 2025)',
  url: 'https://arxiv.org/abs/2504.20879',
  checked: '2026-12',
}
const huang2026: Source = {
  title: 'Huang et al., Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings (ICLR 2026)',
  url: 'https://arxiv.org/abs/2508.11847',
  checked: '2026-12',
}
const krumdick2026: Source = {
  title: 'Krumdick et al., No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding (COLM 2026)',
  url: 'https://arxiv.org/abs/2503.05061',
  checked: '2026-12',
}
const verga2024: Source = {
  title: 'Verga et al., Replacing Judges with Juries: Evaluating LLM Generations with a Panel of Diverse Models (arXiv 2024)',
  url: 'https://arxiv.org/abs/2404.18796',
  checked: '2026-12',
}
const miller2024: Source = {
  title: 'Miller, Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations (arXiv 2024)',
  url: 'https://arxiv.org/abs/2411.00640',
  checked: '2026-12',
}
const zhang2025: Source = {
  title: 'Zhang et al., Beyond the Singular: Revealing the Value of Multiple Generations in Benchmark Evaluation (arXiv 2025)',
  url: 'https://arxiv.org/abs/2502.08943',
  checked: '2026-12',
}
const card2020: Source = {
  title: 'Card et al., With Little Power Comes Great Responsibility (EMNLP 2020)',
  url: 'https://arxiv.org/abs/2010.06595',
  checked: '2026-12',
}
const dror2018: Source = {
  title: 'Dror et al., The Hitchhiker’s Guide to Testing Statistical Significance in Natural Language Processing (ACL 2018)',
  url: 'https://aclanthology.org/P18-1128/',
  checked: '2026-12',
}

export const QUALITY: Record<string, MetricPractices> = {
  perplexity: {
    kind: 'improve',
    items: [
      {
        action: [
          'Remove near-duplicate documents from the training data before training.',
          'Retirez les documents presque identiques des données avant l’entraînement.',
        ],
        finding: [
          'Trained on the C4 web corpus without near-duplicates, models reached the lowest perplexity on two outside test sets (LM1B and Wiki-40B), although they had seen fewer tokens.',
          'Entraînés sur le corpus web C4 sans ses quasi-doublons, des modèles ont obtenu la perplexité la plus basse sur deux jeux de test extérieurs (LM1B et Wiki-40B), en ayant pourtant vu moins de tokens.',
        ],
        limit: [
          'On C4 itself, overall perplexity stayed similar, and it rose on test texts that had duplicates in the training data. Another similarity threshold could change the results.',
          'Sur C4 même, la perplexité globale reste semblable, et elle monte sur les textes de test ayant des doublons à l’entraînement. Un autre seuil de similarité pourrait changer les résultats.',
        ],
        evidence: 'study',
        sources: [lee2022],
      },
      {
        action: [
          'When your training budget grows, increase model size and training data in equal proportion.',
          'Quand votre budget d’entraînement augmente, faites grandir le modèle et les données dans la même proportion.',
        ],
        finding: [
          'This rule comes from over 400 trained models. With the same computing budget as Gopher (280B parameters), Chinchilla (70B, four times more data) reached 7.16 on Wikitext103, against 7.75.',
          'Cette règle vient de plus de 400 modèles entraînés. Avec le même budget de calcul que Gopher (280 milliards de paramètres), Chinchilla (70 milliards, quatre fois plus de données) atteint 7,16 sur Wikitext103, contre 7,75.',
        ],
        limit: [
          'The authors warn that with four times more data, test texts may have leaked into training and flattered this figure. Their analysis covers only models that saw each text less than once on average.',
          'Les auteurs préviennent qu’avec quatre fois plus de données, des textes de test ont pu se glisser dans l’entraînement et flatter ce chiffre. Leur analyse se limite à des modèles entraînés sur moins d’un passage complet des données.',
        ],
        evidence: 'study',
        sources: [hoffmann2022],
      },
      {
        action: [
          'For a specialised field, continue pretraining on a large set of unlabelled texts from that field.',
          'Pour un domaine spécialisé, poursuivez le préentraînement sur un grand ensemble de textes non annotés de ce domaine.',
        ],
        finding: [
          'With RoBERTa, the loss on unseen texts fell from 1.32 to 0.99 in biomedicine and from 1.63 to 1.34 in computer science. This is the loss on masked words, a close relative of perplexity, not perplexity itself.',
          'Avec RoBERTa, la perte sur des textes jamais vus passe de 1,32 à 0,99 en biomédecine et de 1,63 à 1,34 en informatique. Il s’agit de la perte sur des mots masqués, proche de la perplexité, mais pas de la perplexité elle-même.',
        ],
        limit: [
          'No gain on news, close to the original training data (1.08 to 1.16). And the model gets worse elsewhere: after biomedicine, its loss on general texts rose from 1.19 to 1.63.',
          'Aucun gain sur l’actualité, proche des données d’origine (de 1,08 à 1,16). Et le modèle se dégrade ailleurs : après la biomédecine, sa perte sur des textes généraux passe de 1,19 à 1,63.',
        ],
        evidence: 'study',
        sources: [gururangan2020],
      },
    ],
  },
  bleu: {
    kind: 'improve',
    items: [
      {
        action: [
          'Compute BLEU with SacreBLEU on ordinary, unsplit text, and publish the version line it prints.',
          'Calculez BLEU avec SacreBLEU sur le texte ordinaire, non découpé, et publiez la ligne de version qu’il affiche.',
        ],
        finding: [
          'For one and the same system from the WMT 2017 campaign, common ways of preparing the reference text moved BLEU by about 1 point on average, and by up to 1.8.',
          'Pour un seul et même système de la campagne WMT 2017, les façons courantes de préparer le texte de référence déplacent BLEU d’environ 1 point en moyenne, et jusqu’à 1,8.',
        ],
        limit: [
          'The scores become comparable, not more faithful: in another study, BLEU ranked 203 pairs of systems the opposite way to human judges, with a median gap of 1.3 points.',
          'Les scores deviennent comparables, pas plus fidèles : dans une autre étude, BLEU classe 203 paires de systèmes à l’inverse des juges humains, avec un écart médian de 1,3 point.',
        ],
        evidence: 'study',
        sources: [post2018, kocmi2021],
      },
      {
        action: [
          'If you have many texts in the target language only, translate them back into the source language and add these pairs to the training data.',
          'Si vous avez beaucoup de textes dans la seule langue cible, retraduisez-les vers la langue source et ajoutez ces paires à l’entraînement.',
        ],
        finding: [
          'From English to German, this “back-translation” brought 2.8 to 3.4 BLEU points in a first study. In another team’s work, the average over five test sets rose from 31.0 to 33.5.',
          'De l’anglais vers l’allemand, cette « rétrotraduction » apporte de 2,8 à 3,4 points de BLEU dans une première étude. Chez une autre équipe, la moyenne sur cinq jeux de test passe de 31,0 à 33,5.',
        ],
        limit: [
          'The BLEU gain appears when the test source is itself a translation. On naturally written sources BLEU showed no clear gain, even though professional translators preferred the result.',
          'Le gain de BLEU apparaît quand la source du test est elle-même une traduction. Sur des sources écrites naturellement, BLEU ne montre pas de gain net, alors que des traducteurs professionnels préfèrent le résultat.',
        ],
        evidence: 'replicated',
        sources: [sennrich2016, edunov2018, edunov2020],
      },
      {
        action: [
          'Tune the beam size (the number of candidate translations kept at each step) on validation data, and normalise scores by length.',
          'Réglez la largeur du faisceau (le nombre de traductions candidates gardées à chaque étape) sur des données de validation, et normalisez les scores par la longueur.',
        ],
        finding: [
          'Over 8 language pairs, the best size ranged from 4 to around 30, and quality almost always fell beyond it. Normalising by length gave a better optimum for 5 of the 8 pairs.',
          'Sur 8 paires de langues, la meilleure largeur va de 4 à environ 30, et la qualité baisse presque toujours au-delà. Normaliser par la longueur donne un meilleur optimum pour 5 des 8 paires.',
        ],
        limit: [
          'These are translation systems from 2016, so do not reuse the values: tune your own. Even with normalisation, very wide beams still lowered quality.',
          'Ce sont des systèmes de traduction de 2016 : ne reprenez pas ces valeurs, réglez les vôtres. Même avec normalisation, un faisceau très large dégrade encore la qualité.',
        ],
        evidence: 'study',
        sources: [koehn2017],
      },
    ],
  },
  'rouge-l': {
    kind: 'improve',
    items: [
      {
        action: [
          'Check your tool against the original ROUGE program, and publish the package, the options and the sentence splitting.',
          'Vérifiez votre outil par rapport au programme d’origine de ROUGE, et publiez le paquet, les options et le découpage en phrases.',
        ],
        finding: [
          'On CNN/Daily Mail, not splitting into sentences lowered ROUGE-L by 11.17 points, and reducing words to their stem raised it by 1.31. The top five models differed by only 0.53 on average.',
          'Sur CNN/Daily Mail, ne pas découper en phrases retire 11,17 points à ROUGE-L, et réduire les mots à leur racine en ajoute 1,31. Les cinq meilleurs modèles ne diffèrent que de 0,53 en moyenne.',
        ],
        limit: [
          'This makes scores correct and comparable, but ROUGE-L still only sees shared words, not whether the summary is true.',
          'Les scores deviennent justes et comparables, mais ROUGE-L ne voit toujours que les mots communs, pas la véracité du résumé.',
        ],
        evidence: 'study',
        sources: [grusky2023],
      },
      {
        action: [
          'Fine-tune the summariser to rank several of its own candidate summaries by quality, instead of only imitating the reference.',
          'Affinez le modèle de résumé pour qu’il classe par qualité plusieurs de ses propres résumés candidats, au lieu de seulement imiter la référence.',
        ],
        finding: [
          'With this method (BRIO), where candidates are ranked by ROUGE, ROUGE-L rose from 41.09 to 44.57 on CNN/Daily Mail (BART model) and from 39.53 to 40.40 on XSum (PEGASUS).',
          'Avec cette méthode (BRIO), où les candidats sont classés selon ROUGE, ROUGE-L passe de 41,09 à 44,57 sur CNN/Daily Mail (modèle BART) et de 39,53 à 40,40 sur XSum (PEGASUS).',
        ],
        limit: [
          'A higher ROUGE is not a better summary for readers: in a later study on news, people preferred GPT-3 summaries to BRIO’s, although GPT-3 scored over 7 ROUGE-L points lower.',
          'Un ROUGE plus haut ne fait pas un meilleur résumé pour le lecteur : dans une étude ultérieure sur l’actualité, des personnes préfèrent les résumés de GPT-3 à ceux de BRIO, malgré plus de 7 points de ROUGE-L en moins.',
        ],
        evidence: 'study',
        sources: [liu2022, goyal2022],
      },
      {
        action: [
          'Score against several human references when you can, and average over them rather than keeping the best match.',
          'Comparez à plusieurs références humaines quand vous le pouvez, et faites-en la moyenne plutôt que de garder la meilleure.',
        ],
        finding: [
          'With a single reference, changing it would often change how ROUGE ranks the systems. On SummEval, averaged ROUGE-L ranked them more stably than BERTScore beyond 3 references.',
          'Avec une seule référence, en changer modifierait souvent le classement des systèmes selon ROUGE. Sur SummEval, ROUGE-L moyenné donne un classement plus stable que BERTScore au-delà de 3 références.',
        ],
        limit: [
          'More stable does not mean closer to people: agreement with human judgements improved on SummEval, but not on GUMSum nor in a separate study on long documents (SQuALITY).',
          'Plus stable ne veut pas dire plus proche des humains : l’accord avec leurs jugements progresse sur SummEval, mais pas sur GUMSum, ni dans une autre étude sur de longs documents (SQuALITY).',
        ],
        evidence: 'study',
        sources: [casola2025, wang2022],
      },
    ],
  },
  bertscore: {
    kind: 'measure',
    items: [
      {
        action: [
          'Choose the model’s layer on examples scored by people, and do not take the last one by default.',
          'Choisissez la couche du modèle sur des exemples notés par des humains, et ne prenez pas la dernière par défaut.',
        ],
        finding: [
          'On WMT16 translations, middle layers tended to agree best with human scores and the final ones clearly less, for BERT, RoBERTa, XLNet and XLM. For RoBERTa-large, layer 17 of 24 was best.',
          'Sur les traductions de WMT16, les couches intermédiaires s’accordent en général le mieux avec les notes humaines, et les dernières nettement moins, pour BERT, RoBERTa, XLNet et XLM. Pour RoBERTa-large, la 17e sur 24 est la meilleure.',
        ],
        limit: [
          'These layers were chosen on machine translation. For another task or model, the best layer may differ and must be checked again.',
          'Ces couches ont été choisies sur de la traduction automatique. Pour une autre tâche ou un autre modèle, la meilleure couche peut changer et doit être revérifiée.',
        ],
        evidence: 'study',
        sources: [zhang2020],
      },
      {
        action: [
          'Combine BERTScore, as a weighted average, with a model that detects whether one text follows from or contradicts another (natural language inference, NLI).',
          'Combinez BERTScore, par une moyenne pondérée, avec un modèle qui détecte si un texte découle d’un autre ou le contredit (inférence en langage naturel, NLI).',
        ],
        finding: [
          'In machine translation, giving NLI a weight of 0.2 raised BERTScore’s correlation with human scores by about 4%, and its accuracy on deliberately misleading examples by about 24%.',
          'En traduction automatique, donner à la NLI un poids de 0,2 augmente d’environ 4 % la corrélation de BERTScore avec les notes humaines, et d’environ 24 % son exactitude sur des exemples conçus pour tromper.',
        ],
        limit: [
          'The weight must be tuned for each task: the best was 0.2 to 0.3 in translation but 0.8 in summarisation. NLI is also weak at spotting fluency problems such as typos.',
          'Le poids se règle pour chaque tâche : le meilleur est de 0,2 à 0,3 en traduction, mais de 0,8 en résumé. La NLI repère aussi mal les défauts de forme, comme les fautes de frappe.',
        ],
        evidence: 'study',
        sources: [chen2023],
      },
    ],
    note: [
      'We found no solid evidence that raising BERTScore for its own sake makes texts better. These practices therefore aim at a more reliable measurement.',
      'Nous n’avons pas trouvé de preuve solide que faire monter BERTScore pour lui-même améliore les textes. Ces pratiques visent donc une mesure plus fiable.',
    ],
  },
  'win-rate': {
    kind: 'improve',
    items: [
      {
        action: [
          'Train the model on human comparisons between answers (reinforcement learning from human feedback, RLHF).',
          'Entraînez le modèle sur des comparaisons humaines entre réponses (apprentissage par renforcement à partir de retours humains, RLHF).',
        ],
        finding: [
          'Evaluators preferred InstructGPT (175B, trained on written examples and then with RLHF) to GPT-3 of the same size 85% of the time. At another company, preference scores also rose clearly during RLHF.',
          'Des évaluateurs préfèrent InstructGPT (175 milliards de paramètres, entraîné sur des exemples rédigés puis par RLHF) à GPT-3 de même taille dans 85 % des cas. Dans une autre entreprise, les scores de préférence montent aussi nettement pendant le RLHF.',
        ],
        limit: [
          'Being preferred is not being better at everything: this training lowered InstructGPT’s results on some public tests, such as SQuAD and DROP. Mixing in pretraining data greatly reduced the loss.',
          'Être préféré n’est pas être meilleur partout : cet entraînement a fait baisser InstructGPT sur certains tests publics, comme SQuAD et DROP. Y mêler des données de préentraînement réduit fortement cette perte.',
        ],
        evidence: 'replicated',
        sources: [ouyang2022, bai2022],
      },
      {
        action: [
          'With an LLM judge, ask for the explanation before the verdict, and average several verdicts taken in both orders.',
          'Avec un juge LLM, demandez l’explication avant le verdict, et faites la moyenne de plusieurs verdicts rendus dans les deux ordres.',
        ],
        finding: [
          'With ChatGPT as judge, Vicuna-13B’s win rate against ChatGPT went from 2.5% to 82.5% just by changing its position. The full method raised the judge’s accuracy against human verdicts from 44.4% to 58.7%.',
          'Avec ChatGPT comme juge, le taux de victoire de Vicuna-13B face à ChatGPT passe de 2,5 % à 82,5 % par simple changement de position. La méthode complète fait passer l’exactitude du juge, face aux verdicts humains, de 44,4 % à 58,7 %.',
        ],
        limit: [
          'Measured on 80 questions with 2023 judges. The corrected judge stayed below the average human (71.7%), and it needs several calls per pair.',
          'Mesuré sur 80 questions, avec des juges de 2023. Le juge corrigé reste sous la moyenne humaine (71,7 %), et il faut plusieurs appels par paire.',
        ],
        evidence: 'study',
        sources: [wang2023],
      },
      {
        action: [
          'Publish, next to the raw win rate, one corrected for length: a regression estimates the preference if both answers were equally long.',
          'Publiez, à côté du taux brut, un taux corrigé de la longueur : une régression estime la préférence si les deux réponses étaient aussi longues.',
        ],
        finding: [
          'On AlpacaEval, asking one model to be brief or detailed moved its win rate from 22.9% to 64.3%, but only from 41.9% to 51.6% once corrected. Rank correlation with Chatbot Arena rose from 0.94 to 0.98.',
          'Sur AlpacaEval, demander à un même modèle d’être bref ou détaillé fait varier son taux de 22,9 % à 64,3 %, mais seulement de 41,9 % à 51,6 % après correction. La corrélation de rang avec Chatbot Arena passe de 0,94 à 0,98.',
        ],
        limit: [
          'Length can also reflect a more complete answer. On the French arena Compar:IA, rankings corrected for presentation were not shown to match ability tests better: keep both figures.',
          'La longueur peut aussi refléter une réponse plus complète. Sur l’arène française Compar:IA, rien ne montre que les classements corrigés de la présentation suivent mieux les tests de capacité : gardez les deux chiffres.',
        ],
        evidence: 'study',
        sources: [dubois2024, zilinskas2026],
      },
    ],
  },
  'bradley-terry': {
    kind: 'measure',
    items: [
      {
        action: [
          'Choose the next duels where they shrink the confidence intervals most, rather than at random.',
          'Choisissez les prochains duels là où ils réduisent le plus les intervalles de confiance, plutôt qu’au hasard.',
        ],
        finding: [
          'In a simulation built from Chatbot Arena votes, drawing pairs at random needed 5% to 54% more votes for the same precision, depending on the quantity estimated.',
          'Dans une simulation construite à partir des votes de Chatbot Arena, tirer les paires au hasard demande de 5 % à 54 % de votes en plus pour la même précision, selon la grandeur estimée.',
        ],
        limit: [
          'Pairs are then no longer drawn equally often: the votes must be reweighted by their probability of being drawn, as the authors do.',
          'Les paires ne sont alors plus tirées aussi souvent les unes que les autres : il faut repondérer les votes selon leur probabilité de tirage, comme le font les auteurs.',
        ],
        evidence: 'study',
        sources: [chiang2024],
      },
      {
        action: [
          'Publish the score of every variant you entered, not only the best one.',
          'Publiez le score de toutes les variantes que vous avez inscrites, pas seulement de la meilleure.',
        ],
        finding: [
          'The best of several noisy scores is, on average, higher than a single score: this is proved. In the authors’ simulation, keeping the best of 20 variants added about 50 points.',
          'Le meilleur de plusieurs scores bruités est, en moyenne, plus haut qu’un score unique : c’est démontré. Dans la simulation des auteurs, garder la meilleure de 20 variantes ajoute environ 50 points.',
        ],
        limit: [
          'The size of the bias depends on the number of variants and on how much their scores vary: the 50 points are not a correction to apply everywhere.',
          'L’ampleur du biais dépend du nombre de variantes et de la dispersion de leurs scores : ces 50 points ne sont pas une correction à appliquer partout.',
        ],
        evidence: 'theory',
        sources: [singh2025],
      },
      {
        action: [
          'Before announcing a winner, test whether removing a very small share of the votes changes the top of the ranking.',
          'Avant d’annoncer un vainqueur, testez si le retrait d’une toute petite part des votes change la tête du classement.',
        ],
        finding: [
          'On 57,477 Chatbot Arena votes, removing 2 well-chosen votes was enough to change the first place. On MT-bench, 92 out of 3,355 human votes had to be removed.',
          'Sur 57 477 votes de Chatbot Arena, retirer 2 votes bien choisis suffit à changer la première place. Sur MT-bench, il faut en retirer 92 sur 3 355 votes humains.',
        ],
        limit: [
          'This is a worst case, not a random loss of votes. And if the method finds nothing, that does not prove the ranking is solid.',
          'C’est le pire des cas, pas une perte de votes au hasard. Et si la méthode ne trouve rien, cela ne prouve pas que le classement est solide.',
        ],
        evidence: 'study',
        sources: [huang2026],
      },
    ],
  },
  'judge-agreement': {
    kind: 'improve',
    items: [
      {
        action: [
          'When a question has a right answer, give the judge a reference answer checked by a person.',
          'Quand une question a une bonne réponse, donnez au juge une réponse de référence vérifiée par une personne.',
        ],
        finding: [
          'On finance, maths and reasoning questions, expert-written references raised agreement with human annotators for every judge tested. On the questions GPT-4o could solve, overall κ went from 0.46 to 0.69.',
          'Sur des questions de finance, de maths et de raisonnement, des références écrites par des experts augmentent l’accord avec les humains pour tous les juges testés. Sur les questions que GPT-4o sait résoudre, le κ global passe de 0,46 à 0,69.',
        ],
        limit: [
          'A wrong reference can be worse than none: κ fell to 0.21. The study covers only questions with a clear answer, not matters of style or taste.',
          'Une référence fausse peut être pire que pas de référence : le κ tombe à 0,21. L’étude ne porte que sur des questions à réponse nette, pas sur le style ni le goût.',
        ],
        evidence: 'study',
        sources: [krumdick2026],
      },
      {
        action: [
          'Try a panel of several smaller judges from different model families, and combine their verdicts.',
          'Essayez un jury de plusieurs petits juges issus de familles de modèles différentes, et combinez leurs verdicts.',
        ],
        finding: [
          'On three question-answering sets, a panel of three models agreed with people better than GPT-4 alone: κ of 0.76 against 0.63, 0.91 against 0.84, and 0.87 against 0.83.',
          'Sur trois jeux de questions-réponses, un jury de trois modèles s’accorde mieux avec les humains que GPT-4 seul : κ de 0,76 contre 0,63, de 0,91 contre 0,84 et de 0,87 contre 0,83.',
        ],
        limit: [
          'On one of the three sets, a single small judge did slightly better than the panel. The authors did not test maths or reasoning, nor how best to choose the panel.',
          'Sur l’un des trois jeux, un petit juge seul fait un peu mieux que le jury. Les auteurs n’ont testé ni les maths ni le raisonnement, ni la meilleure façon de choisir le jury.',
        ],
        evidence: 'study',
        sources: [verga2024],
      },
      {
        action: [
          'When the judge compares two answers, have it explain before deciding, then combine several verdicts in both orders.',
          'Quand le juge compare deux réponses, faites-le expliquer avant de trancher, puis combinez plusieurs verdicts dans les deux ordres.',
        ],
        finding: [
          'On 80 questions annotated by people, κ went from 0.24 to 0.37 with GPT-4 as judge, and from 0.06 to 0.31 with ChatGPT.',
          'Sur 80 questions annotées par des humains, le κ passe de 0,24 à 0,37 avec GPT-4 comme juge, et de 0,06 à 0,31 avec ChatGPT.',
        ],
        limit: [
          'The judges stayed below the average human (κ of 0.54). With ChatGPT, asking for more than 3 explanations brought no further gain, while each one adds to the cost.',
          'Les juges restent sous la moyenne humaine (κ de 0,54). Avec ChatGPT, demander plus de 3 explications n’apporte plus de gain, alors que chacune ajoute un coût.',
        ],
        evidence: 'study',
        sources: [wang2023],
      },
    ],
  },
  'eval-standard-error': {
    kind: 'measure',
    items: [
      {
        action: [
          'When questions share a document or are translations of each other, compute the standard error by group, and publish the number of groups.',
          'Quand des questions partagent un document ou sont des traductions les unes des autres, calculez l’erreur standard par groupe, et publiez le nombre de groupes.',
        ],
        finding: [
          'The simple formula assumes independent questions; the grouped one adds the links within each group. On real results, the error went from 0.44 to 1.34 points on DROP, but only from 0.46 to 0.51 on RACE-H.',
          'La formule simple suppose des questions indépendantes ; celle par groupe ajoute les liens internes à chaque groupe. Sur des résultats réels, l’erreur passe de 0,44 à 1,34 point sur DROP, mais seulement de 0,46 à 0,51 sur RACE-H.',
        ],
        limit: [
          'The groups themselves must be independent, and you must know them: a hidden link between groups remains uncorrected.',
          'Les groupes doivent eux-mêmes être indépendants, et vous devez les connaître : un lien caché entre groupes n’est pas corrigé.',
        ],
        evidence: 'theory',
        sources: [miller2024],
      },
      {
        action: [
          'If the model’s answers vary from one run to the next, ask each question several times and use the average score per question.',
          'Si les réponses du modèle varient d’un essai à l’autre, posez chaque question plusieurs fois et utilisez le score moyen par question.',
        ],
        finding: [
          'The variance has two parts, and repetition reduces only the one due to the model’s randomness. In a worked example with right/wrong scores, two answers per question cut the total variance by a third, four by half.',
          'La variance a deux parts, et répéter ne réduit que celle due au hasard du modèle. Dans un exemple calculé avec des scores juste/faux, deux réponses par question réduisent la variance totale d’un tiers, quatre de moitié.',
        ],
        limit: [
          'The part due to the choice of questions does not move: only more questions reduce it. In the example, repetition can never remove more than two thirds of the variance.',
          'La part due au choix des questions ne bouge pas : seules des questions en plus la réduisent. Dans l’exemple, répéter ne peut jamais retirer plus de deux tiers de la variance.',
        ],
        evidence: 'theory',
        sources: [miller2024, zhang2025],
      },
      {
        action: [
          'Do not lower the temperature (which sets how random the answers are) just to get a smaller standard error.',
          'Ne baissez pas la température (qui règle la part de hasard dans les réponses) dans le seul but de réduire l’erreur standard.',
        ],
        finding: [
          'A calculation shows why: in a true/false example, going from temperature 1 to 0 removes the randomness of answers but triples the variance between questions. In another, it also shifts the average score.',
          'Un calcul montre pourquoi : dans un exemple vrai/faux, passer de la température 1 à 0 supprime le hasard des réponses, mais triple la variance entre questions. Dans un autre, le score moyen change aussi.',
        ],
        limit: [
          'These are constructed examples, not measurements. If you want to study the model at a low temperature, evaluating it at that temperature is the right choice.',
          'Ce sont des exemples construits, pas des mesures. Si vous voulez étudier le modèle à basse température, l’évaluer à cette température est le bon choix.',
        ],
        evidence: 'theory',
        sources: [miller2024],
      },
    ],
  },
  'paired-difference': {
    kind: 'measure',
    items: [
      {
        action: [
          'Before the test, calculate how many questions are needed to detect the smallest gap that matters to you.',
          'Avant le test, calculez combien de questions il faut pour détecter le plus petit écart qui compte pour vous.',
        ],
        finding: [
          'In a worked example, detecting a 3-point gap 80% of the time takes about 969 independent questions. In translation, typical test sets of 2,000 sentences detect a 1-point BLEU gap only about 75% of the time.',
          'Dans un exemple calculé, détecter un écart de 3 points 80 % du temps demande environ 969 questions indépendantes. En traduction, les jeux habituels de 2 000 phrases ne détectent un écart de 1 point de BLEU qu’environ 75 % du temps.',
        ],
        limit: [
          'The result depends on variances assumed in advance. Estimate them on earlier results or validation data that resemble the test.',
          'Le résultat dépend de variances supposées à l’avance. Estimez-les sur des résultats passés ou des données de validation qui ressemblent au test.',
        ],
        evidence: 'theory',
        sources: [miller2024, card2020],
      },
      {
        action: [
          'Publish the difference with its paired standard error and the correlation between the two models’ scores.',
          'Publiez la différence avec son erreur standard appariée et la corrélation entre les scores des deux modèles.',
        ],
        finding: [
          'The more the two models succeed on the same questions, the more pairing reduces the variance. In a worked example with a correlation of 0.5, it falls by a third without any extra question.',
          'Plus les deux modèles réussissent les mêmes questions, plus l’appariement réduit la variance. Dans un exemple calculé avec une corrélation de 0,5, elle baisse d’un tiers sans aucune question de plus.',
        ],
        limit: [
          'Without correlation between the two models, there is no gain. And if questions come in related groups, the grouped version of the formula is needed.',
          'Sans corrélation entre les deux modèles, il n’y a aucun gain. Et si les questions forment des groupes liés, il faut la version par groupe de la formule.',
        ],
        evidence: 'theory',
        sources: [miller2024],
      },
      {
        action: [
          'Match the test to the score: McNemar’s test for right/wrong answers, a paired permutation or bootstrap test when the distribution is unknown.',
          'Adaptez le test au score : test de McNemar pour des réponses juste/faux, test apparié par permutation ou bootstrap quand la distribution est inconnue.',
        ],
        finding: [
          'A methodological guide for language processing recommends this. McNemar’s test uses the questions where the models disagree; the other two resample the observed scores many times.',
          'C’est ce que recommande un guide méthodologique du traitement des langues. Le test de McNemar utilise les questions où les modèles divergent ; les deux autres rééchantillonnent de nombreuses fois les scores observés.',
        ],
        limit: [
          'All these tests assume independent questions, which is rarely true with texts. The guide also notes that the bootstrap is less effective on a small test set.',
          'Tous ces tests supposent des questions indépendantes, ce qui est rarement vrai avec des textes. Le guide note aussi que le bootstrap est moins efficace sur un petit jeu de test.',
        ],
        evidence: 'guidance',
        sources: [dror2018, card2020],
      },
    ],
  },
}
