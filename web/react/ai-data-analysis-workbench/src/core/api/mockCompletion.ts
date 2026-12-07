import { env } from '@/core/config/env'
import type {
  AiMessage,
  ChatCompletionRequest,
  ChatCompletionResponse,
} from '@/core/types/ai'
import { chatSamples, fixtureAgents } from '@/core/api/fixtures'

function createMessageId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `msg_${Date.now()}`
}

export function buildMockCompletion(
  request: ChatCompletionRequest,
): ChatCompletionResponse {
  const agent = request.agentId
    ? fixtureAgents.find((item) => item.id === request.agentId)
    : undefined

  const category = agent?.category ?? 'general'
  const template =
    chatSamples[category]?.response ?? chatSamples.general.response
  const model = request.model ?? env.aiDefaultModel

  const message: AiMessage = {
    ...template.message,
    id: createMessageId(),
    createdAt: new Date().toISOString(),
    model,
  }

  return {
    message,
    usage: template.usage,
  }
}