'use client'

import { getUserSummaries } from '@/api'
import type { ShippingInfo as ShippingInfoType } from '@/app/(nonRoot)/apply/_types/apply'
import { debounce } from 'lodash'
import { useCallback, useEffect, useState } from 'react'
import { INITIAL_SHIPPING_INFO } from '../utils/constants'
import { formatPhone } from '../utils/phone'

export function useUserInfoSync(
  shippingInfo: ShippingInfoType,
  setShippingInfo: (info: ShippingInfoType) => void
) {
  // "회원정보와 동일" 체크 상태 (초기에 true → ON)
  const [isSameAsDefault, setIsSameAsDefault] = useState(true)
  const [defaultInfo, setDefaultInfo] = useState<ShippingInfoType>(
    INITIAL_SHIPPING_INFO
  )

  // 마운트 시 자동으로 유저 정보 불러오기
  useEffect(() => {
    async function loadUserData() {
      try {
        const data = await getUserSummaries()
        if (data) {
          const updated: ShippingInfoType = {
            ...INITIAL_SHIPPING_INFO,
            recipient: data.name || '',
            phone: formatPhone(data.phone_number || ''),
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

  // 회원정보와 동일 여부 체크
  const checkIsSameAsDefault = useCallback(
    debounce((currentInfo: ShippingInfoType) => {
      const isSame =
        currentInfo.recipient === defaultInfo.recipient &&
        currentInfo.phone === defaultInfo.phone &&
        currentInfo.email === defaultInfo.email &&
        currentInfo.address === defaultInfo.address &&
        currentInfo.addressDetail === defaultInfo.addressDetail

      setIsSameAsDefault(isSame)
    }, 300),
    [defaultInfo]
  )

  // shippingInfo가 변경될 때마다 회원정보와 동일 여부 체크
  useEffect(() => {
    checkIsSameAsDefault(shippingInfo)
  }, [shippingInfo, checkIsSameAsDefault])

  // ON <-> OFF 토글
  const handleSyncUserInfoToggle = useCallback(() => {
    setIsSameAsDefault((prev) => !prev)
  }, [])

  return { isSameAsDefault, handleSyncUserInfoToggle }
}
