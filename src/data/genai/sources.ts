import type { Source } from '../../types'

/** References cited by the metrics, each read in the month given. */
export const SOURCES = {
  tauBench: {
    title: 'Yao et al., τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains (ICLR 2025)',
    url: 'https://arxiv.org/abs/2406.12045',
    checked: '2026-12',
  },
  anthropicEvals: {
    title: 'Anthropic, Demystifying evals for AI agents',
    url: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents',
    checked: '2026-12',
  },
  metrHorizon: {
    title: 'METR, Measuring AI Ability to Complete Long Tasks',
    url: 'https://arxiv.org/abs/2503.14499',
    checked: '2026-12',
  },
  agentReliability: {
    title: 'Rabanser et al., Towards a Science of AI Agent Reliability (ICML 2026)',
    url: 'https://arxiv.org/abs/2602.16666',
    checked: '2026-12',
  },
  slp3: {
    title: 'Jurafsky & Martin, Speech and Language Processing, ch. 3',
    url: 'https://web.stanford.edu/~jurafsky/slp3/3.pdf',
    checked: '2026-12',
  },
  bleu: {
    title: 'Papineni et al., BLEU: a Method for Automatic Evaluation of Machine Translation (ACL 2002)',
    url: 'https://aclanthology.org/P02-1040/',
    checked: '2026-12',
  },
  rouge: {
    title: 'Lin, ROUGE: A Package for Automatic Evaluation of Summaries (2004)',
    url: 'https://aclanthology.org/W04-1013/',
    checked: '2026-12',
  },
  bertscore: {
    title: 'Zhang et al., BERTScore: Evaluating Text Generation with BERT (ICLR 2020)',
    url: 'https://arxiv.org/abs/1904.09675',
    checked: '2026-12',
  },
  arena: {
    title: 'Chiang et al., Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference',
    url: 'https://arxiv.org/abs/2403.04132',
    checked: '2026-12',
  },
  mtBench: {
    title: 'Zheng et al., Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena',
    url: 'https://arxiv.org/abs/2306.05685',
    checked: '2026-12',
  },
  judgeReliability: {
    title: 'Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models (preprint, 2026)',
    url: 'https://arxiv.org/abs/2606.19544',
    checked: '2026-12',
  },
  errorBars: {
    title: 'Miller, Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations',
    url: 'https://arxiv.org/abs/2411.00640',
    checked: '2026-12',
  },
  ragasFaithfulness: {
    title: 'Ragas documentation, Faithfulness',
    url: 'https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/',
    checked: '2026-12',
  },
  ragasPrecision: {
    title: 'Ragas documentation, Context Precision',
    url: 'https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/',
    checked: '2026-12',
  },
  ragasRecall: {
    title: 'Ragas documentation, Context Recall',
    url: 'https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/',
    checked: '2026-12',
  },
  ragasRelevancy: {
    title: 'Ragas documentation, Answer Relevancy',
    url: 'https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/answer_relevance/',
    checked: '2026-12',
  },
  ragasNoise: {
    title: 'Ragas documentation, Noise Sensitivity',
    url: 'https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/noise_sensitivity/',
    checked: '2026-12',
  },
  ragasAgents: {
    title: 'Ragas documentation, Agentic or Tool Use metrics',
    url: 'https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/agents/',
    checked: '2026-12',
  },
  factscore: {
    title: 'Min et al., FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation (EMNLP 2023)',
    url: 'https://arxiv.org/abs/2305.14251',
    checked: '2026-12',
  },
  simpleqa: {
    title: 'Wei et al., Measuring short-form factuality in large language models (SimpleQA)',
    url: 'https://arxiv.org/abs/2411.04368',
    checked: '2026-12',
  },
  semanticEntropy: {
    title: 'Farquhar et al., Detecting hallucinations in large language models using semantic entropy (Nature, 2024)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750/',
    checked: '2026-12',
  },
  vertexAgents: {
    title: 'Google Cloud, Evaluate generative AI agents',
    url: 'https://cloud.google.com/vertex-ai/generative-ai/docs/models/evaluation-agents',
    checked: '2026-12',
  },
  otelGenai: {
    title: 'OpenTelemetry, Semantic conventions for generative AI',
    url: 'https://github.com/open-telemetry/semantic-conventions-genai',
    checked: '2026-12',
  },
  langsmithDashboards: {
    title: 'LangSmith documentation, Dashboards',
    url: 'https://docs.langchain.com/langsmith/dashboards',
    checked: '2026-12',
  },
  ietfServing: {
    title: 'Benchmarking Terminology for Large Language Model Serving (individual IETF draft, 2026)',
    url: 'https://www.ietf.org/archive/id/draft-gaikwad-llm-benchmarking-terminology-01.html',
    checked: '2026-12',
  },
  multiAgentBench: {
    title: 'Zhu et al., MultiAgentBench: Evaluating the Collaboration and Competition of LLM agents',
    url: 'https://arxiv.org/abs/2503.01935',
    checked: '2026-12',
  },
  nvidiaInference: {
    title: 'NVIDIA, LLM inference benchmarking metrics',
    url: 'https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html',
    checked: '2026-12',
  },
  agentsThatMatter: {
    title: 'Kapoor et al., AI Agents That Matter',
    url: 'https://arxiv.org/abs/2407.01502',
    checked: '2026-12',
  },
  intercomResolution: {
    title: 'Intercom, Fin AI Agent resolutions',
    url: 'https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-resolutions',
    checked: '2026-12',
  },
  agentDojo: {
    title: 'Debenedetti et al., AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents',
    url: 'https://arxiv.org/abs/2406.13352',
    checked: '2026-12',
  },
  xstest: {
    title: 'Röttger et al., XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models',
    url: 'https://arxiv.org/abs/2308.01263',
    checked: '2026-12',
  },
  strongreject: {
    title: 'Souly et al., A StrongREJECT for Empty Jailbreaks',
    url: 'https://arxiv.org/abs/2402.10260',
    checked: '2026-12',
  },
  distServe: {
    title: 'Zhong et al., DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving',
    url: 'https://arxiv.org/abs/2401.09670',
    checked: '2026-12',
  },
} satisfies Record<string, Source>
