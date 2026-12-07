import agentsData from '../../../mock-data/agents.json'
import completionsData from '../../../mock-data/chat-completions.json'
import metricsData from '../../../mock-data/dashboard-metrics.json'
import { env } from '@/core/config/env'
import type { AiAgent, ChatCompletionResponse } from '@/core/types/ai'

export type DashboardMetric = {
  label: string
  value: string
  hint: string
}

export const fixtureAgents: AiAgent[] = agentsData.agents.map((agent) => ({
  ...agent,
  model: agent.model || env.aiDefaultModel,
})) as AiAgent[]

export const fixtureDashboardMetrics: DashboardMetric[] = metricsData.metrics

export const chatSamples = completionsData.samplesByCategory as Record<
  string,
  { response: ChatCompletionResponse }
>