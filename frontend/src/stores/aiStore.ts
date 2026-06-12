import { create } from 'zustand'

interface AIState {
  isOpen: boolean
  messages: { role: 'user' | 'assistant'; content: string }[]
  topicSlug: string | null
  currentStep: number | null
  toggle: () => void
  open: () => void
  close: () => void
  addMessage: (role: 'user' | 'assistant', content: string) => void
  setContext: (topicSlug: string | null, step: number | null) => void
  clearMessages: () => void
}

export const useAIStore = create<AIState>((set) => ({
  isOpen: false,
  messages: [
    {
      role: 'assistant',
      content: "Hi! I'm Astra, your DSA tutor. Ask me anything about data structures and algorithms!",
    },
  ],
  topicSlug: null,
  currentStep: null,
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  addMessage: (role, content) =>
    set((s) => ({ messages: [...s.messages, { role, content }] })),
  setContext: (topicSlug, currentStep) => set({ topicSlug, currentStep }),
  clearMessages: () =>
    set({
      messages: [
        {
          role: 'assistant',
          content: "Hi! I'm Astra, your DSA tutor. How can I help you learn today?",
        },
      ],
    }),
}))
