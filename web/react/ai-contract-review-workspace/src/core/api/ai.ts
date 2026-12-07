import { apiClient } from '@/core/api/client'
import { fixtureAgents } from '@/core/api/fixtures'
import { buildMockCompletion } from '@/core/api/mockCompletion'
import { env } from '@/core/config/env'
import type {
  AiAgent,
  ChatCompletionRequest,
  ChatCompletionResponse,
} from '@/core/types/ai'

export const aiApi = {
  async listAgents(): Promise<AiAgent[]> {
    try {
      return await apiClient<AiAgent[]>('/agents')
    } catch {
      return fixtureAgents
    }
  },

  getAgentById(agentId: string): AiAgent | undefined {
    return fixtureAgents.find((agent) => agent.id === agentId)
  },

  async completeChat(
    request: ChatCompletionRequest,
  ): Promise<ChatCompletionResponse> {
    try {
      return await apiClient<ChatCompletionResponse>('/chat/completions', {
        method: 'POST',
        body: {
          ...request,
          model: request.model ?? env.aiDefaultModel,
          stream: request.stream ?? env.aiStreamingEnabled,
        },
      })
    } catch {
      return buildMockCompletion(request)
    }
  },
}