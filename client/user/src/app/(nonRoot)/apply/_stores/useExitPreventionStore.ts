import { create } from 'zustand'

interface ExitPreventionState {
  showExitModal: boolean
  targetPath: string | null
  setShowExitModal: (show: boolean) => void
  setTargetPath: (path: string | null) => void
}

export const useExitPreventionStore = create<ExitPreventionState>((set) => ({
  showExitModal: false,
  targetPath: null,
  setShowExitModal: (show) => set({ showExitModal: show }),
  setTargetPath: (path) => set({ targetPath: path }),
}))
