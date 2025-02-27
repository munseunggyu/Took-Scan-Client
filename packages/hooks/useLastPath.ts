import { create } from 'zustand'

interface LastPathState {
  lastPath: string
  setLastPath: (path: string) => void
}

export const useLastPath = create<LastPathState>((set) => ({
  lastPath: '/',
  setLastPath: (path: string) => set({ lastPath: path }),
}))
