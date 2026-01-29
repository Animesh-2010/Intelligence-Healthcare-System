import { useState, useRef, useEffect } from 'react'
import { Send, Loader, AlertCircle } from 'lucide-react'
import { chatbotAPI } from '../services/api'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

const Medibot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m Medibot, your AI health assistant. Ask me anything about health, diseases, medications, or general wellness. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const response = await chatbotAPI.sendMessage(input);
      const { reply, sources } = response.data;

      const botText =
        sources && sources.length > 0
          ? `${reply}\n\nSources:\n${sources.map((s: string) => `- ${s}`).join('\n')}`
          : reply;

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err: any) {
      console.error(err);
      const backendMessage = err?.response?.data?.detail || err?.message;
      setError(backendMessage || 'Medibot is unavailable right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <div className="max-w-4xl mx-auto w-full h-screen flex flex-col px-4">
        {/* Header */}
        <div className="py-6 border-b border-border-color">
          <h1 className="text-3xl font-bold glow">
            <span className="gradient-text">💬 Medibot - AI Health Assistant</span>
          </h1>
          <p className="text-light-text text-sm mt-1">
            Ask me anything about health, diseases, or wellness
          </p>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-primary text-dark-bg'
                    : 'bg-section-bg border border-border-color text-light-text'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-2 ${
                  message.sender === 'user'
                    ? 'text-dark-bg/70'
                    : 'text-gray-400'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-section-bg border border-border-color text-light-text px-4 py-3 rounded-lg flex items-center gap-2">
                <Loader size={16} className="animate-spin" />
                <span className="text-sm">Medibot is thinking...</span>
              </div>
            </div>
          )}
          {error && (
            <div className="flex justify-start">
              <div className="bg-red-900/20 border border-red-500 text-red-100 px-4 py-3 rounded-lg flex items-center gap-2">
                <AlertCircle size={16} />
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-border-color py-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your health question here..."
              className="flex-1 bg-section-bg border border-border-color rounded-lg px-4 py-3 text-light-text placeholder-gray-500 focus:outline-none focus:border-primary"
              disabled={loading}
            />
            <button
              onClick={handleSendMessage}
              disabled={loading || !input.trim()}
              className="bg-primary text-dark-bg px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            💡 Tip: For serious health concerns, always consult with a healthcare professional.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Medibot
