// purchaseUtils.ts
import type { ShippingInfo, Terms } from '@/app/(nonRoot)/apply/_types/apply'
import type { ApplyStep, ApplySteps } from '@/app/(nonRoot)/apply/_types/funnel'

export const defaultShippingInfo: ShippingInfo = {
  recipient: '',
  phone: '',
  email: '',
  address: '',
  addressDetail: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  longitude: 0,
  latitude: 0,
  request: '',
  coupon: '',
  defaultPhone: '',
  defaultEmail: '',
  defaultAddress: '',
  defaultAddressDetail: '',
  zonecode: '',
}

export const defaultTerms: Terms = {
  applyTerms1: false,
  applyTerms2: false,
  applyTerms3: false,
  applyTerms4: false,
}

export function isStep2(
  context: ApplySteps[ApplyStep]
): context is ApplySteps['Step2'] {
  return 'shippingInfo' in context
}

export function isStep3(
  context: ApplySteps[ApplyStep]
): context is ApplySteps['Step3'] {
  return 'terms' in context
}

export function isValidEmail(email: string): boolean {
  return /\S+@\S+\.\S+/.test(email)
}
