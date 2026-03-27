import { useState } from 'react'
import type { Product } from '@/data/products'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  recommendations?: Array<{ product: Product; reason: string }>
}

interface ApiMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ApiResponse {
  text: string
  recommendations: Array<{ product: Product; reason: string }>
}

export function useProductChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = async (userMessage: string) => {
    const newUserMsg: ChatMessage = { role: 'user', content: userMessage }
    const updatedMessages = [...messages, newUserMsg]
    setMessages(updatedMessages)
    setIsLoading(true)

    const apiMessages: ApiMessage[] = updatedMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }))

    try {
      const res = await fetch('/api/product-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })

      if (!res.ok) throw new Error('Request failed')

      const data: ApiResponse = await res.json()
      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          content: data.text,
          recommendations: data.recommendations.length > 0 ? data.recommendations : undefined,
        },
      ])
    } catch {
      setMessages([
        ...updatedMessages,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return { messages, isLoading, sendMessage }
}
