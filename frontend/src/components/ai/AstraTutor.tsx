import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAIStore } from '@/stores/aiStore'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/Button'

export function AstraTutor() {
  const { isOpen, messages, topicSlug, currentStep, toggle, open, addMessage } = useAIStore()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async (text: string) => {
    if (!text.trim()) return
    addMessage('user', text)
    setInput('')
    setLoading(true)
    try {
      const res = await api<{ reply: string }>('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({
          message: text,
          topic_slug: topicSlug,
          context: currentStep ? { current_step: currentStep } : undefined,
        }),
      })
      addMessage('assistant', res.reply)
    } catch {
      addMessage('assistant', "I'm here to help! Connect to the backend to enable full AI responses. For now: break problems into smaller steps and visualize the data structure.")
    } finally {
      setLoading(false)
    }
  }

  const quickActions = [
    { label: 'Explain', prompt: 'Explain this concept simply' },
    { label: 'Quiz me', prompt: 'Generate a quick quiz question' },
    { label: 'Simplify', prompt: 'Simplify this explanation' },
    { label: 'Hint', prompt: 'Give me a hint without the full answer' },
  ]

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-h-[480px] glass rounded-2xl border border-white/[0.08] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div>
                <span className="font-semibold text-[#A78BFA]">✨ Astra</span>
                {topicSlug && (
                  <p className="text-xs text-[#8B879B]">Context: {topicSlug}{currentStep ? ` · Step ${currentStep}` : ''}</p>
                )}
              </div>
              <button onClick={toggle} className="text-[#8B879B] hover:text-white text-lg">−</button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[280px]">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`text-sm rounded-xl px-3 py-2 ${
                    m.role === 'user'
                      ? 'bg-[#7C3AED]/20 ml-8 text-[#F8F7FF]'
                      : 'bg-[#221D30] mr-4 text-[#B9B5C9]'
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {loading && <div className="text-xs text-[#8B879B] animate-pulse">Astra is thinking...</div>}
            </div>

            <div className="px-3 pb-2 flex gap-1 flex-wrap">
              {quickActions.map((a) => (
                <button
                  key={a.label}
                  onClick={() => send(a.prompt)}
                  className="text-xs px-2 py-1 rounded-lg bg-white/5 text-[#A78BFA] hover:bg-white/10"
                >
                  {a.label}
                </button>
              ))}
            </div>

            <div className="p-3 border-t border-white/10 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(input)}
                placeholder="Ask Astra..."
                className="flex-1 bg-[#13111A] border border-white/10 rounded-xl px-3 py-2 text-sm text-[#F8F7FF] placeholder:text-[#5F5B6E] focus:outline-none focus:border-[#7C3AED]/50"
              />
              <Button size="sm" onClick={() => send(input)} disabled={loading}>Send</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={open}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#EC4899] shadow-lg shadow-[#7C3AED]/40 flex items-center justify-center text-2xl"
          aria-label="Open Astra AI Tutor"
        >
          ✨
        </motion.button>
      )}
    </>
  )
}
