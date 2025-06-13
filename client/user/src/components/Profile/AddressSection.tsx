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
import { useFormContext } from 'react-hook-form'

interface AddressSectionProps {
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
  isDirectInput: boolean
  defaultInfo: ShippingInfoType
  skipBooksCheck?: boolean
  hideEditButton?: boolean
  address?: ShippingInfoType['address']
  onChange?: (key: string, value: any) => void
}

export function AddressSection({
  address: propAddress,
  onChange: propOnChange,
  handleChange,
  context,
  onRequestClick,
  onEditClick,
  isSameAsDefault,
  deliveryRequest,
  isDirectInput,
  defaultInfo,
  skipBooksCheck = false,
  hideEditButton = false,
}: AddressSectionProps) {
  const { openModal, closeModal } = useModal()
  const form = useFormContext<ShippingInfoType>()
  const address = propAddress ?? form?.watch?.('address')
  const addressMissing =
    !defaultInfo?.address?.address_name ||
    !defaultInfo?.address?.zone_code ||
    !defaultInfo?.address?.region_1depth_name ||
    !defaultInfo?.address?.region_2depth_name ||
    !defaultInfo?.address?.region_3depth_name

  const setAddress = propOnChange
    ? (next: AddressPayload) => propOnChange('address', next)
    : (next: AddressPayload) => form?.setValue?.('address', next)
  const [isEditing, setIsEditing] = useState(false)
  const [customRequest, setCustomRequest] = useState('')

  // isSameAsDefault, addressMissing 상태에 맞춰 편집 모드 켜기/끄기
  useEffect(() => {
    setIsEditing(isSameAsDefault && addressMissing)
  }, [isSameAsDefault, addressMissing])

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onEditClick?.()
    }
  }

  // 상세주소 직접입력 핸들러
  const handleCustomRequestChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCustomRequest(e.target.value)
    handleChange?.('request', e.target.value)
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
              setAddress({
                address_name: doc.address_name ?? '',
                region_1depth_name: doc.region_1depth_name ?? '',
                region_2depth_name: doc.region_2depth_name ?? '',
                region_3depth_name: doc.region_3depth_name ?? '',
                region_4depth_name: doc.region_4depth_name ?? '',
                zone_code: doc.zone_code ?? '',
                longitude: doc.longitude ?? 0,
                latitude: doc.latitude ?? 0,
                address_detail: address?.address_detail ?? '', // 기존 상세주소 보존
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
  }, [openModal, closeModal, setAddress, address])

  if (!skipBooksCheck && !hasNonDropBooks(context?.books ?? [])) {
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
            {!hideEditButton && (
              <button type="button" onClick={handleEditToggle}>
                <Icon
                  id="modify"
                  width={15}
                  height={15}
                  className="flex text-gray-500"
                />
              </button>
            )}
          </span>
        }
      />
      <div className="flex flex-row gap-2">
        <InputField
          type="text"
          value={address?.zone_code ?? ''}
          onChange={(e) => {
            setAddress({
              address_name: address?.address_name ?? '',
              region_1depth_name: address?.region_1depth_name ?? '',
              region_2depth_name: address?.region_2depth_name ?? '',
              region_3depth_name: address?.region_3depth_name ?? '',
              region_4depth_name: address?.region_4depth_name ?? '',
              zone_code: e.target.value,
              longitude: address?.longitude ?? 0,
              latitude: address?.latitude ?? 0,
              address_detail: address?.address_detail ?? '',
            })
          }}
          placeholder="우편번호"
          readOnly={!isEditing}
          className="max-w-full"
        />
        <Button
          size="md"
          variant="secondary"
          className="h-[2.875rem] w-fit whitespace-nowrap px-6 py-3"
          onClick={handleSearchAddress}
          disabled={!isEditing}
        >
          주소 검색
        </Button>
      </div>
      <InputField
        type="text"
        value={address?.address_name ?? ''}
        onChange={(e) => {
          setAddress({
            address_name: e.target.value,
            region_1depth_name: address?.region_1depth_name ?? '',
            region_2depth_name: address?.region_2depth_name ?? '',
            region_3depth_name: address?.region_3depth_name ?? '',
            region_4depth_name: address?.region_4depth_name ?? '',
            zone_code: address?.zone_code ?? '',
            longitude: address?.longitude ?? 0,
            latitude: address?.latitude ?? 0,
            address_detail: address?.address_detail ?? '',
          })
        }}
        placeholder="주소 입력"
        readOnly={!isEditing}
        className="max-w-full"
      />
      <InputField
        type="text"
        value={address?.address_detail ?? ''}
        onChange={(e) => {
          setAddress({
            address_name: address?.address_name ?? '',
            region_1depth_name: address?.region_1depth_name ?? '',
            region_2depth_name: address?.region_2depth_name ?? '',
            region_3depth_name: address?.region_3depth_name ?? '',
            region_4depth_name: address?.region_4depth_name ?? '',
            zone_code: address?.zone_code ?? '',
            longitude: address?.longitude ?? 0,
            latitude: address?.latitude ?? 0,
            address_detail: e.target.value,
          })
        }}
        placeholder="상세주소 입력"
        readOnly={!isEditing}
        className="max-w-full"
      />
      <div>
        <div
          className={`body2 border-black-200 bg-black-50 flex h-[2.875rem] w-full max-w-full items-center rounded-md border px-4 py-[14px] md:rounded-lg md:px-[18px] md:py-3 ${
            isEditing ? 'cursor-pointer bg-white' : 'cursor-default'
          }`}
          onClick={isEditing ? onRequestClick : undefined}
        >
          {deliveryRequest || '배송 요청 사항 선택'}
          <Icon id="arrowDown" width={20} height={20} className="ml-auto" />
        </div>
        {isDirectInput && (
          <div className="mt-2">
            <InputField
              type="text"
              className="max-w-full"
              placeholder="요청 사항을 입력하세요"
              value={customRequest}
              onChange={handleCustomRequestChange}
            />
          </div>
        )}
      </div>
    </div>
  )
}
