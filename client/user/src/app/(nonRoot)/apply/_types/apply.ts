// /app/(nonRoot)/apply/_types/apply.ts
export interface ShippingInfo {
  recipient: string
  phone: string
  email: string
  address: string
  addressDetail: string
  defaultPhone: string
  defaultEmail: string
  defaultAddress: string
  defaultAddressDetail: string
  region_1depth_name: string
  region_2depth_name: string
  region_3depth_name: string
  region_4depth_name?: string
  longitude: number
  latitude: number
  request: string
  coupon: string
  zonecode: string
  is_receive_email?: boolean
  is_receive_sms?: boolean
}

export interface Terms {
  applyTerms1: boolean
  applyTerms2: boolean
  applyTerms3: boolean
  applyTerms4: boolean
}
