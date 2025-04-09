import type { Coupon } from '@/types'
import type { Books, ShippingInfo } from '@/types/book'

export interface ApplyTerms {
  applyTerms1: boolean
  applyTerms2: boolean
  applyTerms3: boolean
  applyTerms4: boolean
}

export type ApplySteps = {
  Step1: {
    books: Books[]
    user?: {
      name: string
      phone: string
      address: string
      detailAddress: string
      postalCode: string
    }
  }
  Step2: {
    books: Books[]
    shippingInfo: ShippingInfo
    user?: {
      name: string
      phone: string
      address: string
      detailAddress: string
      postalCode: string
    }
  }
  Step3: {
    books: Books[]
    shippingInfo: ShippingInfo
    terms: ApplyTerms
    couponInfo?: Coupon
    user?: {
      name: string
      phone: string
      address: string
      detailAddress: string
      postalCode: string
    }
  }
}

export type ApplyStep = keyof ApplySteps
