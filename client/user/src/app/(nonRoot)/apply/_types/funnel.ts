import type { Books, ShippingInfo } from '@/types/book'
import type { Coupon } from '@/types'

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
    terms: Record<string, boolean>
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
