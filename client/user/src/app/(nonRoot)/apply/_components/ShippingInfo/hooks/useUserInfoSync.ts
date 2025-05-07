'use client'

import { getUserSummaries } from '@/api'
import type { ShippingInfo as ShippingInfoType } from '@/app/(nonRoot)/apply/_types/apply'
import { debounce } from 'lodash'
import { useCallback, useEffect, useState } from 'react'
import { INITIAL_SHIPPING_INFO } from '../utils/constants'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (info: ShippingInfoType) => void
) {
  // "회원정보와 동일" 체크 상태
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )

  // 서버에서 기본 정보 로드
  useEffect(() => {
    async function loadUserData() {
      try {
        const data = await getUserSummaries()
        if (data) {
          const updated: ShippingInfoType = {
            ...INITIAL_SHIPPING_INFO,
            recipient: data.name || '',
            phone: data.phone_number || '',
            email: data.email || '',
            address: data.address?.address_name || '',
            addressDetail: data.address?.address_detail || '',
            region_1depth_name: data.address?.region_1depth_name || '',
            region_2depth_name: data.address?.region_2depth_name || '',
            region_3depth_name: data.address?.region_3depth_name || '',
            region_4depth_name: data.address?.region_4depth_name || '',
            longitude: data.address?.longitude || 0,
            latitude: data.address?.latitude || 0,
            request: '',
            coupon: '',
          }
          setDefaultInfo(updated)
          setShippingInfo(updated)
          setIsSameAsDefault(true)
        }
      } catch (error) {
        console.error('Failed to load user info:', error)
      }
    }
    loadUserData()
  }, [setShippingInfo])

  // 기본 정보와 동일 여부 체크
  const checkIsSameAsDefault = useCallback(
    debounce((current: ShippingInfoType) => {
      const same =
        current.recipient === defaultInfo.recipient &&
        current.phone === defaultInfo.phone &&
        current.email === defaultInfo.email &&
        current.address === defaultInfo.address &&
        current.addressDetail === defaultInfo.addressDetail

      setIsSameAsDefault(same)
    }, 300),
    [defaultInfo]
  )

  useEffect(() => {
    checkIsSameAsDefault(shippingInfo)
  }, [shippingInfo, checkIsSameAsDefault])

  // ON/OFF 토글
  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => !prev)
  }, [])

  // ON일 때만 서버 정보로 덮어쓰기
  useEffect(() => {
    if (isSameAsDefault) {
      setShippingInfo(defaultInfo)
    }
  }, [isSameAsDefault, defaultInfo, setShippingInfo])

  return { isSameAsDefault, handleSyncUserInfoToggle }
}
