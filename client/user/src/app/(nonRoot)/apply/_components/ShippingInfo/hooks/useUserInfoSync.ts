'use client'

import type { UserSummariesResponse } from '@/api/auth'
import { useUserSummaries } from '@/api/auth/queries'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { formatPhone } from '@tookscan/utils'
import { useCallback, useEffect, useRef, useState } from 'react'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (key: keyof ShippingInfoType, value: any) => void
) {
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )
  const isInitialMount = useRef(true)
  const prevIsSameAsDefault = useRef(isSameAsDefault)

  const { data } = useUserSummaries()

  // userSummaries 데이터가 변경될 때만 defaultInfo 업데이트
  useEffect(() => {
    if (data) {
      const mappedInfo = mapToShippingInfo(data)
      setDefaultInfo(mappedInfo)
    }
  }, [data])

  // isSameAsDefault가 변경될 때만 shippingInfo 업데이트
  useEffect(() => {
    if (prevIsSameAsDefault.current !== isSameAsDefault) {
      if (isSameAsDefault) {
        // 체크박스 체크 시 defaultInfo 값으로 설정
        Object.entries(defaultInfo).forEach(([key, value]) => {
          setShippingInfo(key as keyof ShippingInfoType, value)
        })
      } else {
        // 체크박스 해제 시 빈 값으로 설정
        Object.entries(INITIAL_SHIPPING_INFO).forEach(([key, value]) => {
          setShippingInfo(key as keyof ShippingInfoType, value)
        })
      }
      prevIsSameAsDefault.current = isSameAsDefault
    }
  }, [isSameAsDefault, defaultInfo, setShippingInfo])

  // 초기 마운트 시에만 shippingInfo 초기화
  useEffect(() => {
    if (isInitialMount.current && data) {
      const mappedInfo = mapToShippingInfo(data)
      Object.entries(mappedInfo).forEach(([key, value]) => {
        setShippingInfo(key as keyof ShippingInfoType, value)
      })
      isInitialMount.current = false
    }
  }, [data, setShippingInfo])

  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => !prev)
  }, [])

  const handleEditClick = useCallback(() => {
    if (isSameAsDefault) {
      setIsSameAsDefault(false)
    }
  }, [isSameAsDefault])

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
