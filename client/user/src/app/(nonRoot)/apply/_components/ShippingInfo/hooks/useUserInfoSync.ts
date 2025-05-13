'use client'

import { getUserSummaries } from '@/api'
import type { UserSummariesResponse } from '@/types/api/user'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { initialShippingInfo } from '@/types/book'
import { useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useState } from 'react'
import { formatPhone } from '../utils/phone'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (info: ShippingInfoType) => void
) {
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] =
    useState<ShippingInfoType>(initialShippingInfo)
  useEffect(() => {
    setDefaultInfo(initialShippingInfo)
  }, [])

  const { data, isLoading, isError } = useQuery({
    queryKey: ['userSummaries'],
    queryFn: getUserSummaries,
    staleTime: 5 * 60_000,
    select: (data) => (data ? mapToShippingInfo(data) : initialShippingInfo),
  })

  useEffect(() => {
    if (data) {
      setDefaultInfo(data)
      if (isSameAsDefault) {
        setShippingInfo(data)
      }
    }
  }, [data, isSameAsDefault, setShippingInfo])

  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => {
      const next = !prev
      if (next) {
        setShippingInfo(defaultInfo)
      } else {
        setShippingInfo(initialShippingInfo)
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
  }
}

export function mapToShippingInfo(
  data: UserSummariesResponse['data']
): ShippingInfoType {
  return {
    ...initialShippingInfo,
    recipient: data?.name || '',
    phone: formatPhone(data?.phone_number) || '',
    email: data?.email || '',
    address: data?.address
      ? {
          address_name: data.address.address_name || '',
          address_detail: data.address.address_detail || '',
          region_1depth_name: data.address.region_1depth_name || '',
          region_2depth_name: data.address.region_2depth_name || '',
          region_3depth_name: data.address.region_3depth_name || '',
          region_4depth_name: data.address.region_4depth_name || '',
          zone_code: data.address.zone_code || '',
          longitude: data.address.longitude ?? 0,
          latitude: data.address.latitude ?? 0,
        }
      : undefined,
    request: '',
    coupon: '',
    is_receive_email: false,
    is_receive_sms: false,
  }
}
