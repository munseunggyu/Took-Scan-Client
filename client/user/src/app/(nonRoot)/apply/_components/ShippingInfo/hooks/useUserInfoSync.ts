'use client'

import type { UserSummariesResponse } from '@/api/auth'
import { useUserSummaries } from '@/api/auth/queries'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { formatPhone } from '@tookscan/utils'
import { useCallback, useEffect, useState } from 'react'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (info: ShippingInfoType) => void
) {
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )

  const { data, isLoading, isError } = useUserSummaries()

  useEffect(() => {
    if (data) {
      setDefaultInfo(mapToShippingInfo(data))
      if (isSameAsDefault) {
        setShippingInfo(mapToShippingInfo(data))
      }
    } else {
      setDefaultInfo(INITIAL_SHIPPING_INFO)
      setShippingInfo(INITIAL_SHIPPING_INFO)
    }
  }, [data, isSameAsDefault, setShippingInfo])

  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => {
      const next = !prev
      if (next) {
        setShippingInfo(defaultInfo)
      }
      return next
    })
  }, [defaultInfo, setShippingInfo])

  const handleEditClick = useCallback(() => {
    if (isSameAsDefault) {
      setIsSameAsDefault(false)
    }
  }, [isSameAsDefault])

  return {
    isSameAsDefault,
    handleSyncUserInfoToggle,
    handleEditClick,
    isLoading,
    isError,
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
