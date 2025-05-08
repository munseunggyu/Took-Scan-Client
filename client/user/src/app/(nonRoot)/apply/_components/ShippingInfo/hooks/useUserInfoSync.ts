'use client'

import { getUserSummaries } from '@/api'
import type { ShippingInfo as ShippingInfoType } from '@/app/(nonRoot)/apply/_types/apply'
import type { UserSummariesResponse } from '@/types/api/user'
import { useQuery } from '@tanstack/react-query'
import { debounce } from 'lodash'
import { useCallback, useEffect, useRef, useState } from 'react'
import { INITIAL_SHIPPING_INFO } from '../utils/constants'
import { formatPhone } from '../utils/phone'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (info: ShippingInfoType) => void
) {
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )
  const defaultRef = useRef(defaultInfo)
  useEffect(() => {
    defaultRef.current = defaultInfo
  }, [defaultInfo])

  // 1. useQuery로 회원정보 fetch
  const { data, isLoading, isError } = useQuery({
    queryKey: ['userSummaries'],
    queryFn: getUserSummaries,
    staleTime: 5 * 60_000,
    select: (data) => (data ? mapToShippingInfo(data) : INITIAL_SHIPPING_INFO),
  })

  useEffect(() => {
    if (data) {
      setDefaultInfo(data)
      setShippingInfo(data)
      setIsSameAsDefault(true)
    }
  }, [data, setShippingInfo])

  // ① debounce 콜백 (한 번만 만들고)
  const check = useRef(
    debounce((current: ShippingInfoType) => {
      const def = defaultRef.current
      const same =
        current.recipient === def.recipient &&
        current.phone === def.phone &&
        current.email === def.email &&
        current.address === def.address &&
        current.addressDetail === def.addressDetail &&
        current.region_1depth_name === def.region_1depth_name &&
        current.region_2depth_name === def.region_2depth_name &&
        current.region_3depth_name === def.region_3depth_name &&
        current.region_4depth_name === def.region_4depth_name &&
        current.longitude === def.longitude &&
        current.latitude === def.latitude
      if (same) {
        setShippingInfo(def)
        setIsSameAsDefault(true)
      } else {
        setIsSameAsDefault(false)
      }
    }, 300)
  ).current

  // ② 오직 토글이 OFF 상태일 때만 비교
  useEffect(() => {
    if (!isSameAsDefault) {
      check(shippingInfo)
    }
    return () => {
      check.cancel()
    }
  }, [shippingInfo, isSameAsDefault, check])

  // ③ 사용자가 토글 버튼 누르면 ON/OFF 전환
  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => {
      const next = !prev
      if (next) {
        setShippingInfo(defaultRef.current)
      }
      return next
    })
  }, [setShippingInfo])

  return { isSameAsDefault, handleSyncUserInfoToggle, isLoading, isError }
}

function mapToShippingInfo(
  data: UserSummariesResponse['data']
): ShippingInfoType {
  return {
    ...INITIAL_SHIPPING_INFO,
    recipient: data?.name || '',
    phone: formatPhone(data?.phone_number) || '',
    email: data?.email || '',
    address: data?.address?.address_name || '',
    addressDetail: data?.address?.address_detail || '',
    region_1depth_name: data?.address?.region_1depth_name || '',
    region_2depth_name: data?.address?.region_2depth_name || '',
    region_3depth_name: data?.address?.region_3depth_name || '',
    region_4depth_name: data?.address?.region_4depth_name || '',
    longitude: data?.address?.longitude || 0,
    latitude: data?.address?.latitude || 0,
    request: '',
    coupon: '',
  }
}
