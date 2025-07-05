'use client'

import { getUserDetail } from '@/api/user'
import type { UserDetailRes } from '@/types'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { useQuery } from '@tanstack/react-query'
import { formatPhone } from '@tookscan/utils'
import isEqual from 'lodash/isEqual'
import { useCallback, useEffect, useState } from 'react'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (info: ShippingInfoType) => void
) {
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )

  const { data } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
    select: (data) => (data ? mapToShippingInfo(data) : INITIAL_SHIPPING_INFO),
  })

  // 유저 정보 불러오면 defaultInfo 세팅, isSameAsDefault가 true면 폼도 세팅
  useEffect(() => {
    if (data) {
      setDefaultInfo(data)
      if (isSameAsDefault) {
        setShippingInfo(data)
      }
    }
  }, [data, isSameAsDefault, setShippingInfo])

  // shippingInfo가 defaultInfo와 다르면 체크 해제, 같으면 체크
  useEffect(() => {
    setIsSameAsDefault(isEqual(shippingInfo, defaultInfo))
  }, [shippingInfo, defaultInfo])

  // 체크박스 토글
  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => {
      const next = !prev
      if (next) {
        setShippingInfo(defaultInfo)
      } else {
        setShippingInfo({
          ...INITIAL_SHIPPING_INFO,
          recipient: defaultInfo.recipient,
        })
      }
      return next
    })
  }, [defaultInfo, setShippingInfo])

  // 수정 버튼: 값은 그대로, 단지 수정 가능하게만
  const handleEditClick = useCallback(() => {
    // 별도 동작 필요 없음 (값이 바뀌면 useEffect에서 자동 체크 해제)
  }, [])

  return {
    isSameAsDefault,
    setIsSameAsDefault,
    handleSyncUserInfoToggle,
    handleEditClick,
    defaultInfo,
  }
}

export function mapToShippingInfo(
  data: UserDetailRes['data']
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
    request: data?.delivery_request || '',
    coupon: '',
  }
}
