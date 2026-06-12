import { create } from 'zustand'

interface VizState {
  currentStep: number
  totalSteps: number
  isPlaying: boolean
  metrics: Record<string, unknown>
  setStep: (step: number) => void
  setTotalSteps: (n: number) => void
  nextStep: () => void
  prevStep: () => void
  togglePlay: () => void
  reset: () => void
  setMetrics: (m: Record<string, unknown>) => void
}

export const useVisualizationStore = create<VizState>((set, get) => ({
  currentStep: 1,
  totalSteps: 10,
  isPlaying: false,
  metrics: {},
  setStep: (step) => set({ currentStep: step }),
  setTotalSteps: (n) => set({ totalSteps: n }),
  nextStep: () => {
    const { currentStep, totalSteps } = get()
    if (currentStep < totalSteps) set({ currentStep: currentStep + 1 })
  },
  prevStep: () => {
    const { currentStep } = get()
    if (currentStep > 1) set({ currentStep: currentStep - 1 })
  },
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  reset: () => set({ currentStep: 1, isPlaying: false, metrics: {} }),
  setMetrics: (metrics) => set({ metrics }),
}))
