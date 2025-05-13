'use client'

import type {
  AddressPayload,
  ShippingInfo as ShippingInfoType,
} from '@/types/book'
import { fetchKakaoAddress } from '@tookscan/api/kakao'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { Books } from '@tookscan/types'
import { hasNonDropBooks } from '@tookscan/utils'
import { useCallback, useEffect, useState } from 'react'
import DaumPostcodeEmbed from 'react-daum-postcode'

interface AddressSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => void
  context: {
    books: Books[]
  }
  isSameAsDefault: boolean
  onEditClick: () => void
  onRequestClick: () => void
  deliveryRequest: string
}

export function AddressSection({
  shippingInfo,
  handleChange,
  context,
  onRequestClick,
  onEditClick,
  isSameAsDefault,
  deliveryRequest,
}: AddressSectionProps) {
  const { openModal, closeModal } = useModal()
  const [isEditing, setIsEditing] = useState(false)

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onEditClick()
    }
  }

  // 주소 검색 모달
  const handleSearchAddress = useCallback(() => {
    openModal(
      <DaumPostcodeEmbed
        style={{ width: '100%', height: 400 }}
        onComplete={async (data) => {
          const baseAddr = data.roadAddress || data.address
          try {
            const doc = await fetchKakaoAddress(baseAddr)
            if (doc) {
              handleChange('address', {
                address_name: doc.address_name,
                region_1depth_name: doc.region_1depth_name,
                region_2depth_name: doc.region_2depth_name,
                region_3depth_name: doc.region_3depth_name,
                region_4depth_name: doc.region_4depth_name || '',
                zone_code: doc.zone_code,
                address_detail: '', // 상세주소는 별도 입력
                longitude: doc.longitude,
                latitude: doc.latitude,
              })
            }
          } catch (e) {
            console.error('카카오 주소 API 실패', e)
          } finally {
            closeModal()
          }
        }}
        autoClose={false}
      />
    )
  }, [openModal, closeModal, handleChange])

  useEffect(() => {
    console.log(
      'ShippingInfo에서 shippingInfo.zone_code:',
      shippingInfo.zone_code
    )
  }, [shippingInfo.zone_code])

  if (!hasNonDropBooks(context.books)) {
    return null
  }

  return (
    <div className="flex flex-col gap-2">
      <TitleLabel
        size="lg"
        title="책 받을 주소"
        description={
          <span className="flex flex-row justify-between">
            스캔한 책을 돌려받을 주소에요.
            <button onClick={handleEditToggle}>
              <Icon
                id="modify"
                width={15}
                height={15}
                className="flex text-gray-500"
              />
            </button>
          </span>
        }
      />
      <div className="flex flex-row gap-2">
        <InputField
          type="simple"
          value={shippingInfo.address?.zone_code || ''}
          onChange={(e) => {
            if (shippingInfo.address) {
              handleChange('address', {
                ...shippingInfo.address,
                zone_code: e.target.value,
              })
            }
          }}
          placeholder="우편번호"
          readOnly={!isEditing}
          className="max-w-full"
        />
        <Button
          size="md"
          className="px-6 py-3"
          onClick={handleSearchAddress}
          disabled={!isEditing}
        >
          주소 검색
        </Button>
      </div>
      <InputField
        type="simple"
        value={shippingInfo.address?.address_name || ''}
        onChange={(e) => {
          if (shippingInfo.address) {
            handleChange('address', {
              ...shippingInfo.address,
              address_name: e.target.value,
            })
          }
        }}
        placeholder="주소 입력"
        readOnly={!isEditing}
        className="max-w-full"
      />
      <InputField
        type="simple"
        value={shippingInfo.address?.address_detail || ''}
        onChange={(e) => {
          if (shippingInfo.address) {
            handleChange('address', {
              ...shippingInfo.address,
              address_detail: e.target.value,
            })
          }
        }}
        placeholder="상세주소 입력"
        readOnly={!isEditing}
        className="max-w-full"
      />

      <div
        className={`body2 flex h-[3.125rem] w-full max-w-full items-center rounded-md px-[1.12rem] py-3 ${
          isEditing
            ? 'bg-blue-secondary text-text-alternative cursor-pointer'
            : 'bg-black-50 text-text-disable cursor-not-allowed'
        }`}
        onClick={isEditing ? onRequestClick : undefined}
      >
        {deliveryRequest || '배송 요청 사항 선택'}
        <Icon id="arrowDown" width={20} height={20} className="ml-auto" />
      </div>
    </div>
  )
}
