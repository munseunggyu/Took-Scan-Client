'use client'

import type {
  AddressPayload,
  ShippingInfo as ShippingInfoType,
} from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { fetchKakaoAddress } from '@tookscan/api/kakao'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { Books } from '@tookscan/types'
import { hasNonDropBooks } from '@tookscan/utils'
import { useCallback, useEffect, useState } from 'react'
import DaumPostcodeEmbed from 'react-daum-postcode'
import { useFormContext } from 'react-hook-form'

interface AddressSectionProps {
  shippingInfo?: ShippingInfoType
  handleChange?: (
    key: keyof ShippingInfoType,
    value: string | AddressPayload
  ) => void
  context?: {
    books: Books[]
  }
  isSameAsDefault?: boolean
  onEditClick?: () => void
  onRequestClick: () => void
  deliveryRequest: string
  isDirectInput: boolean
  defaultInfo?: ShippingInfoType
  skipBooksCheck?: boolean
  hideEditButton?: boolean
}

export function AddressSection({
  shippingInfo = INITIAL_SHIPPING_INFO,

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
  const { watch, setValue } = useFormContext<ShippingInfoType>()
  const address = watch('address')

  const addressMissing =
    !defaultInfo?.address?.address_name ||
    !defaultInfo?.address?.zone_code ||
    !defaultInfo?.address?.region_1depth_name ||
    !defaultInfo?.address?.region_2depth_name ||
    !defaultInfo?.address?.region_3depth_name

  const [isEditing, setIsEditing] = useState(isSameAsDefault && addressMissing)
  const [customRequest, setCustomRequest] = useState('')

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onEditClick?.()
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
              handleChange?.('address', {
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

  // '직접 입력'이 해제되면 customRequest 초기화
  useEffect(() => {
    if (!isDirectInput) setCustomRequest('')
  }, [isDirectInput])

  const handleCustomRequestChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCustomRequest(e.target.value)
    handleChange?.('request', e.target.value)
  }

  // '직접 입력'이 아닐 때는 선택된 옵션을 바로 반영 (최초 마운트/옵션 변경 시에만)
  useEffect(() => {
    if (!isDirectInput) {
      handleChange?.('request', deliveryRequest)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDirectInput]) // deliveryRequest는 의도적으로 제외

  useEffect(() => {
    if (isSameAsDefault) {
      if (addressMissing) setIsEditing(true)
      else setIsEditing(false)
    }
  }, [isSameAsDefault, addressMissing])

  useEffect(() => {
    if (hideEditButton) {
      setIsEditing(true)
    }
  }, [hideEditButton])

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
            if (address) {
              setValue('address', {
                ...address,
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
          if (address) {
            setValue('address', {
              ...address,
              address_name: e.target.value,
            })
          }
        }}
        placeholder="주소 입력"
        readOnly={!isEditing}
        className="max-w-full"
      />
      <InputField
        type="text"
        value={address?.address_detail ?? ''}
        onChange={(e) => {
          if (address) {
            setValue('address', {
              ...address,
              address_detail: e.target.value,
              address_name: address.address_name || '',
              region_1depth_name: address.region_1depth_name || '',
              region_2depth_name: address.region_2depth_name || '',
              region_3depth_name: address.region_3depth_name || '',
              region_4depth_name: address.region_4depth_name || '',
              zone_code: address.zone_code || '',
              longitude: address.longitude || 0,
              latitude: address.latitude || 0,
            })
          }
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
