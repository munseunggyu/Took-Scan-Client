'use client'

import type { ShippingInfo } from '@/app/(nonRoot)/apply/_types/apply'

export const INITIAL_SHIPPING_INFO: ShippingInfo = {
  recipient: '',
  phone: '',
  defaultPhone: '',
  email: '',
  defaultEmail: '',
  address: '',
  defaultAddress: '',
  addressDetail: '',
  defaultAddressDetail: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  longitude: 0,
  latitude: 0,
  request: '',
  coupon: '',
}
