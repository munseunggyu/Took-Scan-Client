'use client'

import { fetchKakaoAddress } from '@tookscan/api'
import { Button, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import DaumPostcodeEmbed from 'react-daum-postcode'
import { Controller, useFormContext } from 'react-hook-form'

interface AddressInputProps {
  disabled?: boolean
}

export function AddressInput({ disabled = false }: AddressInputProps) {
  const { control, setValue } = useFormContext()
  const { openModal, closeModal } = useModal()

  const handleSearchAddress = async () => {
    openModal(
      <DaumPostcodeEmbed
        style={{ width: '100%', height: 400 }}
        onComplete={async (data) => {
          const baseAddr = data.roadAddress || data.address
          try {
            const doc = await fetchKakaoAddress(baseAddr)
            if (doc) {
              setValue('address.address_name', doc.address_name, {
                shouldValidate: true,
              })
              setValue('address.region_1depth_name', doc.region_1depth_name)
              setValue('address.region_2depth_name', doc.region_2depth_name)
              setValue('address.region_3depth_name', doc.region_3depth_name)
              setValue('address.region_4depth_name', doc.region_4depth_name)
              setValue('address.zone_code', doc.zone_code, {
                shouldValidate: true,
              })
              setValue('address.address_detail', '')
              setValue('address.longitude', doc.longitude)
              setValue('address.latitude', doc.latitude)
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
  }

  return (
    <div>
      <label className="btn1 text-text-normal">책 받을 주소</label>
      <p className="caption1 text-text-alternative mb-2">
        스캔한 책을 돌려받을 주소에요.
      </p>
      <div className="space-y-2">
        <div className="flex gap-x-2">
          <Controller
            control={control}
            rules={{ required: true }}
            name="address.zone_code"
            render={({ field }) => (
              <InputField
                {...field}
                placeholder="우편번호"
                className="max-w-full"
                readOnly
              />
            )}
          />
          <Button
            variant="primary"
            type="button"
            size="md"
            onClick={handleSearchAddress}
            disabled={disabled}
          >
            주소 검색
          </Button>
        </div>

        <Controller
          control={control}
          rules={{ required: true }}
          name="address.address_name"
          render={({ field }) => (
            <InputField
              {...field}
              placeholder="주소 입력"
              className="max-w-full"
              readOnly
            />
          )}
        />

        <Controller
          control={control}
          name="address.address_detail"
          render={({ field }) => (
            <InputField
              {...field}
              placeholder="상세주소 입력"
              className="max-w-full"
              readOnly={disabled}
            />
          )}
        />
      </div>
    </div>
  )
}
