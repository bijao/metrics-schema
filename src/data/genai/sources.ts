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
} satisfies Record<string, Source>
