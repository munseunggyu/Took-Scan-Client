import { create } from 'zustand'

const CHARS_PER_LINE = 30 // 고정된 한 줄 기준
const DEFAULT_MAX_TOASTS = 4 // 기본 최대 개수
const SHORT_DURATION = 2000 // 한 줄 메시지 duration (2초)
const LONG_DURATION = 3500 // 두 줄 이상 메시지 duration (3.5초)

export type ToastType = 'default' | 'success' | 'error' | 'info'

export interface Toast {
  id: string
  type: ToastType
  message: string
}

interface ToastWithTimer extends Toast {
  timerId?: NodeJS.Timeout
}

interface ToastStore {
  toasts: ToastWithTimer[]
  maxToasts: number
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
  showToast: (message: string, type?: ToastType) => void
  setMaxToasts: (max: number) => void
}

// 메시지 길이에 따른 duration 계산 함수
const calculateDuration = (
  message: string,
  customDuration?: number
): number => {
  if (customDuration !== undefined) {
    return customDuration
  }

  const estimatedLines = Math.ceil(message.length / CHARS_PER_LINE)

  // 한 줄: 2초, 두 줄 이상: 3.5초
  return estimatedLines <= 1 ? SHORT_DURATION : LONG_DURATION
}

export const useToast = create<ToastStore>((set, get) => ({
  toasts: [],
  maxToasts: DEFAULT_MAX_TOASTS,

  addToast: (toast) => {
    const id = Math.random().toString(36).substr(2, 9)
    const duration = calculateDuration(toast.message)

    // 타이머 설정
    const timerId = setTimeout(() => {
      get().removeToast(id)
    }, duration)

    const newToast = { ...toast, id, duration, timerId }

    set((state) => {
      let newToasts = [...state.toasts, newToast]

      // 최대 개수 초과시 가장 오래된 토스트 제거 (FIFO)
      if (newToasts.length > state.maxToasts) {
        const removedToasts = newToasts.slice(
          0,
          newToasts.length - state.maxToasts
        )
        newToasts = newToasts.slice(-state.maxToasts)

        // 제거된 토스트들의 타이머 정리
        removedToasts.forEach((removedToast) => {
          if (removedToast.timerId) {
            clearTimeout(removedToast.timerId)
          }
        })
      }

      return { toasts: newToasts }
    })
  },

  removeToast: (id) => {
    set((state) => {
      const toastToRemove = state.toasts.find((toast) => toast.id === id)

      // 해당 토스트의 타이머도 정리
      if (toastToRemove?.timerId) {
        clearTimeout(toastToRemove.timerId)
      }

      return {
        toasts: state.toasts.filter((toast) => toast.id !== id),
      }
    })
  },

  showToast: (message, type = 'default') => {
    get().addToast({ type, message })
  },

  setMaxToasts: (max) => {
    set((state) => {
      let newToasts = state.toasts

      // 현재 토스트가 새로운 최대값을 초과하면 오래된 것부터 제거
      if (newToasts.length > max) {
        const removedToasts = newToasts.slice(0, newToasts.length - max)
        newToasts = newToasts.slice(-max)

        // 제거된 토스트들의 타이머 정리
        removedToasts.forEach((removedToast) => {
          if (removedToast.timerId) {
            clearTimeout(removedToast.timerId)
          }
        })
      }

      return {
        maxToasts: max,
        toasts: newToasts,
      }
    })
  },
}))
