// _types/funnel.ts (예시)
import type { ShippingInfo } from '@/app/(nonRoot)/apply/_types/apply'
import type { Coupon } from '@/types'
import type { Books } from '@tookscan/types'

export interface ApplyTerms {
  applyTerms1: boolean
  applyTerms2: boolean
  applyTerms3: boolean
  applyTerms4: boolean
}

// FunnelContext는 각 단계에서 공통으로 사용하는 속성을 모은 타입입니다.
export interface FunnelContext {
  books: Books[]
  shippingInfo?: ShippingInfo // ShippingInfo.coupon은 string이어야 함
  terms?: ApplyTerms
  couponInfo?: Coupon
  user?: {
    name: string
    phone: string
    address: string
    detailAddress: string
    postalCode: string
  }
}

export type ApplySteps = {
  Step1: FunnelContext // books만 있는 경우
  Step2: FunnelContext & { shippingInfo: ShippingInfo } // shippingInfo가 반드시 있음
  Step3: FunnelContext & { shippingInfo: ShippingInfo; terms: ApplyTerms } // terms가 반드시 있음
}

export type ApplyStep = keyof ApplySteps
