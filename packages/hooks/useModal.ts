import type React from 'react'
import { create } from 'zustand'

export type ModalState = {
  isOpen: boolean
  content: React.ReactNode | null
  isFullScreen: boolean
  openModal: (children: React.ReactNode) => void
  closeModal: () => void
  setFullScreen: (isFullScreen: boolean) => void
}

export const useModal = create<ModalState>((set) => ({
  isOpen: false,
  content: null,
  isFullScreen: false,
  openModal: (children) => set({ isOpen: true, content: children }),
  closeModal: () => set({ isOpen: false, content: null }),
  setFullScreen: (isFullScreen: boolean) => set({ isFullScreen }),
}))
