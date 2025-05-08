'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import {
  Button,
  Icon,
  InputField,
  SearchAddress,
  TitleLabel,
} from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { Books } from '@tookscan/types'
import { hasNonDropBooks } from '@tookscan/utils'
import { useCallback, useState } from 'react'

interface AddressSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  context: {
    books: Books[]
  }
  isSameAsDefault: boolean
  onToggleSameAsDefault: () => void
}

export function AddressSection({
  shippingInfo,
  handleChange,
  context,
  isSameAsDefault,
  onToggleSameAsDefault,
}: AddressSectionProps) {
  const { openModal, closeModal } = useModal()
  const [isEditing, setIsEditing] = useState(false)

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onToggleSameAsDefault()
    }
  }

  // 주소 검색 모달
  const handleSearchAddress = useCallback(() => {
    openModal(
      <SearchAddress
        closeModal={closeModal}
        onChange={(e) => handleChange('address', e.target.value)}
      />
    )
  }, [openModal, closeModal, handleChange])

  if (!hasNonDropBooks(context.books)) {
    return null
  }

  return (
    <>
      <TitleLabel
        size="lg"
        title="주소"
        description={
          <span className="flex w-full items-center justify-between">
            스캔 완료 후 책을 돌려받을 주소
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
          value={shippingInfo.address}
          onChange={() => {}}
          placeholder="주소"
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
        value={shippingInfo.addressDetail}
        onChange={(e) => handleChange('addressDetail', e.target.value)}
        placeholder="아파트 동/호수 등"
        readOnly={!isEditing}
        className="max-w-full"
      />
    </>
  )
}
