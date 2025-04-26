export type RestoreOption = 'RAW' | 'SPRING' | 'DISCARD'

export type Books = {
  id?: string
  name: string
  pages?: number
  restoreOption?: RestoreOption
  request?: string
  isChecked: boolean
}

export interface ShippingInfo {
  recipient: string
  phone: string
  email: string
  coupon?: string
  address: string
  region_1depth_name: string
  region_2depth_name: string
  region_3depth_name: string
  region_4depth_name?: string
  addressDetail: string
  longitude: number
  latitude: number
  request: string
}

export const initialShippingInfo: ShippingInfo = {
  recipient: '',
  phone: '',
  email: '',
  address: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  addressDetail: '',
  longitude: 0,
  latitude: 0,
  request: '',
}

export type Terms = Record<number, boolean>

export const initialTerms: Terms = {}
