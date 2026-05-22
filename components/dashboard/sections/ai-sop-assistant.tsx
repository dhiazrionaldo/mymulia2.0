'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send, Download, Sparkles } from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  downloadLink?: string
}

export function AISopAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content:
        'Hello! I\'m your Enterprise AI Assistant. Ask me anything about SOPs, policies, and company procedures. For example: "What is the HSE SOP for warehouse layout?"',
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI response with relevant SOP
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content:
          'Based on our HSE protocols, warehouse layout must comply with OSHA standards including:\n\n• Min 6ft aisles for equipment passage\n• Emergency exits within 150ft\n• Proper ventilation systems\n• Clear floor markings\n\nFor complete details, download the comprehensive SOP document below.',
        downloadLink: 'SOP_HSE_2026.pdf',
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  return (
    <Card className="border-0 bg-gradient-to-b from-green-50 to-white p-4 rounded-xl shadow-sm flex flex-col h-96">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-green-100">
        <Sparkles className="h-5 w-5 text-green-600" />
        <h3 className="font-bold text-gray-900">Ask Enterprise AI</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs rounded-lg px-4 py-2 text-sm ${
                msg.type === 'user'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
              {msg.downloadLink && (
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2 w-full text-xs border-white text-green-700 bg-white hover:bg-gray-50 gap-1"
                >
                  <Download className="h-3 w-3" />
                  {msg.downloadLink}
                </Button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm text-gray-800">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" />
                <span className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2 pt-3 border-t border-green-100">
        <Input
          placeholder="Ask about SOPs..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          className="text-sm border-green-200 bg-white"
          disabled={isLoading}
        />
        <Button
          size="icon"
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  )
}
