import { create } from 'zustand'

type ToastType = 'default' | 'success' | 'error' | 'info'
type ToastSize = 'desktop' | 'mobile'

export interface Toast {
  id: string
  message: string
  type: ToastType
  size?: ToastSize
  icon?: string
}

export type ToastState = {
  isOpen: boolean
  toasts: Toast[]
  showToast: (
    message: string,
    type: ToastType,
    icon?: string,
    size?: ToastSize
  ) => void
  removeToast: (id: string) => void
}

export const useToast = create<ToastState>((set) => ({
  isOpen: false,
  toasts: [],

  showToast: (message, type, icon, size = 'desktop') => {
    const id = Date.now().toString()
    set({ isOpen: true, toasts: [{ id, message, type, icon, size }] })

    setTimeout(() => {
      set({ isOpen: false, toasts: [] })
    }, 3000)
  },
  removeToast: (id) =>
    set((state) => ({
      isOpen: false,
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}))
