// src/stores/useApplyFunnelStore.ts
import type { FunnelContext } from '@/app/(nonRoot)/apply/_types/funnel'
import type { Coupon } from '@/types/order'
import { create } from 'zustand'

export interface ApplyFunnelState {
  step: 'Step1' | 'Step2' | 'Step3'
  context: FunnelContext
  /**
   * setStep: step을 변경하고, 기존 context와 병합하여 업데이트함.
   * newContext를 업데이트할 때 ShippingInfo가 포함되어 있다면 coupon 값이 반드시 string이 되도록 처리
   */
  setStep: (
    step: 'Step1' | 'Step2' | 'Step3',
    newContext?: Partial<FunnelContext>
  ) => void
  reset: () => void
  changeStep: (step: 'Step1' | 'Step2' | 'Step3') => void
  toggleBookChecked: (id: string) => void
  toggleAllBookChecked: () => void
  onedayScan: boolean
  setOnedayScan: (onedayScan: boolean) => void
  updateCoupon: (coupon: Coupon) => void
}

export const useApplyFunnelStore = create<ApplyFunnelState>((set) => ({
  step: 'Step1',
  context: { books: [] },
  onedayScan: false,
  setOnedayScan: (onedayScan) => set({ onedayScan }),
  setStep: (step, newContext) =>
    set((state) => {
      let merged = newContext
        ? { ...state.context, ...newContext }
        : state.context

      // 만약 merged.shippingInfo가 업데이트되었는데 coupon이 undefined라면 빈 문자열을 채워줍니다.
      if (merged.shippingInfo) {
        merged = {
          ...merged,
          shippingInfo: {
            ...merged.shippingInfo,
            coupon: merged.shippingInfo.coupon ?? '',
          },
        }
      }
      return { step, context: merged }
    }),
  changeStep: (step) =>
    set(() => {
      return { step: step }
    }),
  toggleBookChecked: (id: string) =>
    set((state) => {
      const book = state.context.books.find((book) => book.id === id)
      if (book) {
        book.isChecked = !book.isChecked
      }
      return { context: { ...state.context, books: state.context.books } }
    }),
  toggleAllBookChecked: () =>
    set((state) => {
      const allChecked = state.context.books.every((book) => book.isChecked)
      return {
        context: {
          ...state.context,
          books: state.context.books.map((book) => ({
            ...book,
            isChecked: !allChecked,
          })),
        },
      }
    }),
  updateCoupon: (coupon) =>
    set((state) => ({
      context: { ...state.context, couponInfo: coupon },
    })),
  reset: () =>
    set(() => ({ step: 'Step1', context: { books: [] }, onedayScan: false })),
}))
