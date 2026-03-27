import { createFileRoute } from '@tanstack/react-router'
import Anthropic from '@anthropic-ai/sdk'
import products from '@/data/products'
import type { Product } from '@/data/products'

const client = new Anthropic()

interface RecommendInput {
  productId: number
  reason: string
}

const tools: Anthropic.Tool[] = [
  {
    name: 'getProducts',
    description: 'Get all available products from the catalog with full details',
    input_schema: {
      type: 'object' as const,
      properties: {},
      required: [],
    },
  },
  {
    name: 'recommendProduct',
    description:
      'Display a product recommendation card to the user. MUST be called when recommending a specific product.',
    input_schema: {
      type: 'object' as const,
      properties: {
        productId: {
          type: 'number',
          description: 'The ID of the product to recommend',
        },
        reason: {
          type: 'string',
          description: 'A short, friendly reason why this product fits the user',
        },
      },
      required: ['productId', 'reason'],
    },
  },
]

export const Route = createFileRoute('/api/product-chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = (await request.json()) as {
            messages: Array<{ role: 'user' | 'assistant'; content: string }>
          }

          const recommendations: Array<{ product: Product; reason: string }> = []
          let responseText = ''
          let currentMessages: Anthropic.MessageParam[] = messages

          // Agentic loop: handle tool calls until Claude is done
          while (true) {
            const response = await client.messages.create({
              model: 'claude-opus-4-6',
              max_tokens: 1024,
              system: `You are a friendly and knowledgeable product assistant for Product Company.
Help users discover and choose the right products. When users ask about products or need recommendations,
use the getProducts tool to access the catalog. When recommending a specific product, ALWAYS call
the recommendProduct tool — this displays a visual product card to the user.
Be concise, warm, and helpful. Focus on matching products to user needs.`,
              tools,
              messages: currentMessages,
            })

            const toolUseBlocks = response.content.filter(
              (b): b is Anthropic.ToolUseBlock => b.type === 'tool_use',
            )
            const textBlock = response.content.find(
              (b): b is Anthropic.TextBlock => b.type === 'text',
            )

            if (textBlock) {
              responseText = textBlock.text
            }

            if (toolUseBlocks.length === 0 || response.stop_reason === 'end_turn') {
              break
            }

            // Execute tools and collect results
            const toolResults: Anthropic.ToolResultBlockParam[] = []

            for (const tool of toolUseBlocks) {
              if (tool.name === 'getProducts') {
                toolResults.push({
                  type: 'tool_result',
                  tool_use_id: tool.id,
                  content: JSON.stringify(products),
                })
              } else if (tool.name === 'recommendProduct') {
                const input = tool.input as RecommendInput
                const product = products.find((p) => p.id === input.productId)
                if (product) {
                  recommendations.push({ product, reason: input.reason })
                  toolResults.push({
                    type: 'tool_result',
                    tool_use_id: tool.id,
                    content: 'Product recommendation card displayed to the user.',
                  })
                } else {
                  toolResults.push({
                    type: 'tool_result',
                    tool_use_id: tool.id,
                    content: 'Product not found.',
                    is_error: true,
                  })
                }
              }
            }

            currentMessages = [
              ...currentMessages,
              { role: 'assistant', content: response.content },
              { role: 'user', content: toolResults },
            ]
          }

          return Response.json({ text: responseText, recommendations })
        } catch (err) {
          console.error('product-chat error:', err)
          return Response.json({ error: 'Internal server error' }, { status: 500 })
        }
      },
    },
  },
})
