export interface AddressPayload {
  address_name: string
  region_1depth_name: string
  region_2depth_name: string
  region_3depth_name: string
  region_4depth_name?: string
  zone_code: string
  address_detail: string
  longitude: number
  latitude: number
}

export interface ShippingInfo {
  phone_number: string
  email?: string
  address?: AddressPayload // 없으면 undefined
  request: string
  recipient: string
  phone: string
  zone_code: string
  address_detail: string
  defaultPhone: string
  defaultEmail: string
  defaultAddress: string
  defaultAddressDetail: string

  coupon?: string
  is_receive_email?: boolean
  is_receive_sms?: boolean
}

export const INITIAL_SHIPPING_INFO: ShippingInfo = {
  phone_number: '',
  email: '',
  address: undefined,
  request: '',
  recipient: '',
  phone: '',
  zone_code: '',

  defaultPhone: '',
  defaultEmail: '',

  defaultAddress: '',
  address_detail: '',
  defaultAddressDetail: '',

  coupon: '',
  is_receive_email: false,
  is_receive_sms: false,
}

export type Terms = Record<number, boolean>

export const initialTerms: Terms = {}
