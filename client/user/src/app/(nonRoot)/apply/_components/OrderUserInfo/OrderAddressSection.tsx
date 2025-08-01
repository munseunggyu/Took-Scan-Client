'use client'

import type { AddressPayload } from '@/types/book'
import { fetchKakaoAddress } from '@tookscan/api/kakao'
import { Button, Icon, InputField } from '@tookscan/components'
import { useBottomSheet, useModal } from '@tookscan/hooks'
import { useCallback, useState } from 'react'
import DaumPostcodeEmbed from 'react-daum-postcode'
import { useFormContext } from 'react-hook-form'
import type { ApplyFormData } from '../../_types/apply'
import { DeliveryRequestModal, REQUEST_OPTIONS } from '../Modal/DeliveryRequest'
import { OrderFieldTitle } from './OrderFieldTitle'

interface AddressSectionProps {
  fieldName: 'delivery_info.address'
  isEditing: boolean
  toggleEditing: (value: boolean) => void
}

export function OrderAddressSection({
  fieldName,
  isEditing,
  toggleEditing,
}: AddressSectionProps) {
  const { openModal, closeModal } = useModal()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const { watch, setValue, register } = useFormContext<ApplyFormData>()
  const address = watch(fieldName)
  const requestFieldName = 'delivery_info.request'
  const deliveryRequest = watch(requestFieldName)
  const [customRequest, setCustomRequest] = useState('')
  const [isDirectInput, setIsDirectInput] = useState(false)

  const inputReadOnly = !address?.latitude || !isEditing

  const setAddress = (next: AddressPayload) => setValue?.(fieldName, next)

  const handleEditToggle = () => {
    toggleEditing(true)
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

  const handleDeliveryRequestClick = useCallback(() => {
    openSheet(
      <DeliveryRequestModal
        onSelect={(value) => {
          if (value === '직접 입력') {
            setIsDirectInput(true)
          } else {
            setIsDirectInput(false)
          }
          setValue(requestFieldName, value)
        }}
        onClose={closeSheet}
        initialValue={deliveryRequest}
      />
    )
  }, [openSheet, closeSheet, deliveryRequest])

  return (
    <div className="flex flex-col gap-2">
      <OrderFieldTitle
        title="책 받을 주소"
        description="스캔한 책을 돌려받을 주소에요."
        editable={!isEditing}
        onEdit={handleEditToggle}
      />
      <div className="flex flex-row gap-2">
        <InputField
          type="text"
          {...register('delivery_info.address.zone_code')}
          placeholder="우편번호"
          readOnly={inputReadOnly}
          className="max-w-full"
        />
        <Button
          size="md"
          type="button"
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
        {...register('delivery_info.address.address_name', {
          required: true,
        })}
        placeholder="주소 입력"
        readOnly={inputReadOnly}
        className="max-w-full"
      />
      <InputField
        type="text"
        {...register('delivery_info.address.address_detail', {
          required: true,
        })}
        placeholder="상세주소 입력"
        readOnly={(!address?.zone_code && !address?.address_name) || !isEditing}
        className="max-w-full"
      />
      <div>
        <button
          className={`body2 border-black-200 disabled:bg-black-50 flex h-[2.875rem] w-full max-w-full items-center rounded-md border px-4 py-[14px] md:rounded-lg md:px-[18px] md:py-3`}
          onClick={handleDeliveryRequestClick}
          disabled={
            !isEditing || (!address?.zone_code && !address?.address_name)
          }
        >
          {!!deliveryRequest
            ? REQUEST_OPTIONS.find((option) => option === deliveryRequest)
              ? deliveryRequest
              : '직접 입력'
            : '배송 요청사항 선택'}
          <Icon id="arrowDown" width={20} height={20} className="ml-auto" />
        </button>
        {isDirectInput && (
          <div className="mt-2">
            <InputField
              type="text"
              className="max-w-full"
              placeholder="요청 사항을 입력하세요"
              value={customRequest}
              onChange={(e) => {
                const value = e.target.value
                if (!!value) {
                  setValue(requestFieldName, value)
                }
                setCustomRequest(value)
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
