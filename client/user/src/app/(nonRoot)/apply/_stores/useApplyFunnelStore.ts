// src/stores/useApplyFunnelStore.ts
import type { FunnelContext } from '@/app/(nonRoot)/apply/_types/funnel'
import { create } from 'zustand'

export interface ApplyFunnelState {
  step: 'Step1_1' | 'Step1_2' | 'Step2_1'
  context: FunnelContext
  /**
   * setStep: step을 변경하고, 기존 context와 병합하여 업데이트함.
   * newContext를 업데이트할 때 ShippingInfo가 포함되어 있다면 coupon 값이 반드시 string이 되도록 처리
   */
  setStep: (
    step: 'Step1_1' | 'Step1_2' | 'Step2_1',
    newContext?: Partial<FunnelContext>
  ) => void
  reset: () => void
  changeStep: (step: 'Step1_1' | 'Step1_2' | 'Step2_1') => void
  shallowChangeStep: (step: 'Step1_1' | 'Step1_2' | 'Step2_1') => void
}

export const useApplyFunnelStore = create<ApplyFunnelState>((set) => ({
  step: 'Step1_1',
  context: { books: [] },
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
  // Shallow Routing으로 리렌더링 없이 페이지 이동
  shallowChangeStep: (step) =>
    set(() => {
      const url = new URL(window.location.href)
      const searchParams = new URLSearchParams(url.search)
      searchParams.set('step', step)

      window.history.pushState(
        null,
        '',
        `${url.pathname}?${searchParams.toString()}`
      )
      return {}
    }),
  reset: () => set(() => ({ step: 'Step1_1', context: { books: [] } })),
}))
