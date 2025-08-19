import type { Address } from '@/api/auth'
import type { Coupon } from '@/types/order'
import type { Books } from '@tookscan/types'

export interface Terms {
  applyTerms1: boolean
  applyTerms2: boolean
  applyTerms3: boolean
  applyTerms4: boolean
}

export interface ApplyFormData {
  books: Books[]
  totalBooks: number
  isChangedUserInfo: boolean
  is_one_day_scan: boolean
  coupon?: Coupon
  delivery_info: {
    email: string
    phone_number: string
    receiver_name: string
    request: string
    address: Address
  }
}
