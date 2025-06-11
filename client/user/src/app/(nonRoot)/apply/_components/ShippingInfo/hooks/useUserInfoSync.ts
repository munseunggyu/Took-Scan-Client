'use client'

import type { UserSummariesResponse } from '@/api/auth'
import { useUserSummaries } from '@/api/auth/queries'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { formatPhone } from '@tookscan/utils'
import { useCallback, useEffect, useState, useRef } from 'react'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (
    key: keyof ShippingInfoType,
    value: ShippingInfoType[keyof ShippingInfoType]
  ) => void
) {
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )
  const isInitialMount = useRef(true)

  const { data } = useUserSummaries()

  // 초기 데이터 설정
  useEffect(() => {
    if (data && isInitialMount.current) {
      const mappedInfo = mapToShippingInfo(data)
      setDefaultInfo(mappedInfo)
      if (isSameAsDefault) {
        Object.entries(mappedInfo).forEach(([key, value]) => {
          setShippingInfo(key as keyof ShippingInfoType, value)
        })
      }
      isInitialMount.current = false
    }
  }, [data, isSameAsDefault, setShippingInfo])

  // shippingInfo가 변경될 때마다 defaultInfo와 비교하여 isSameAsDefault 업데이트
  useEffect(() => {
    if (!isInitialMount.current) {
      const isDifferent = Object.entries(defaultInfo).some(([key, value]) => {
        const currentValue = shippingInfo[key as keyof ShippingInfoType]
        return JSON.stringify(currentValue) !== JSON.stringify(value)
      })
      setIsSameAsDefault(!isDifferent)
    }
  }, [shippingInfo, defaultInfo])

  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => {
      const next = !prev
      if (next) {
        Object.entries(defaultInfo).forEach(([key, value]) => {
          setShippingInfo(key as keyof ShippingInfoType, value)
        })
      } else {
        Object.entries(INITIAL_SHIPPING_INFO).forEach(([key, value]) => {
          setShippingInfo(key as keyof ShippingInfoType, value)
        })
      }
      return next
    })
  }, [defaultInfo, setShippingInfo])

  const handleEditClick = useCallback(() => {
    Object.entries(defaultInfo).forEach(([key, value]) => {
      setShippingInfo(key as keyof ShippingInfoType, value)
    })
  }, [defaultInfo, setShippingInfo])

  return {
    isSameAsDefault,
    handleSyncUserInfoToggle,
    handleEditClick,
    defaultInfo,
  }
}

export function mapToShippingInfo(
  data: UserSummariesResponse['data']
): ShippingInfoType {
  return {
    ...INITIAL_SHIPPING_INFO,
    recipient: data?.name || '',
    phone: formatPhone(data?.phone_number) || '',
    email: data?.email || '',
    address: {
      address_name: data?.address?.address_name || '',
      region_1depth_name: data?.address?.region_1depth_name || '',
      region_2depth_name: data?.address?.region_2depth_name || '',
      region_3depth_name: data?.address?.region_3depth_name || '',
      region_4depth_name: data?.address?.region_4depth_name || '',
      longitude: data?.address?.longitude || 0,
      latitude: data?.address?.latitude || 0,
      zone_code: data?.address?.zone_code || '',
      address_detail: data?.address?.address_detail || '',
    },
    request: '',
    coupon: '',
  }
}
