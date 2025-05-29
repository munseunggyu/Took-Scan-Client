'use client'

import { Icon, InputField } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks'
import { DELIVERY_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'
import { Controller, useFormContext } from 'react-hook-form'

export function DeliveryRequestSelect() {
  const { control, setValue, watch } = useFormContext()
  const { open: openSheet, close: closeSheet } = useBottomSheet()

  const selectedDeliveryRequest = watch('deliveryRequest')
  const showCustomInput =
    selectedDeliveryRequest &&
    !DELIVERY_OPTIONS.slice(0, -1).includes(selectedDeliveryRequest)

  const selectDeliveryOption = (option: string) => {
    setValue('deliveryRequest', option, { shouldValidate: true })
    setValue('customDeliveryRequest', '', { shouldValidate: true })
    closeSheet()
  }

  const handleModalOpen = () => {
    openSheet(
      <div className="px-4 pb-8 pt-5">
        <div className="mb-5 flex items-center justify-between">
          <span className="h1">배송 요청 사항</span>
          <button onClick={closeSheet} className="p-1">
            <Icon id="close" width={24} height={24} />
          </button>
        </div>
        <ul className="divide-black-100 border-b-black-100 m-0 list-none divide-y border-b p-0">
          {DELIVERY_OPTIONS.map((option) => (
            <li
              key={option}
              className={clsx(
                'flex cursor-pointer appearance-none items-center justify-between px-1 py-4',
                { 'text-blue-primary': selectedDeliveryRequest === option }
              )}
              onClick={() => selectDeliveryOption(option)}
            >
              {option}
              {selectedDeliveryRequest === option && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path
                    stroke="#5592FC"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 6.8 6.75 11 13 4"
                  ></path>
                </svg>
              )}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="mt-2 space-y-2">
      <div className="space-y-1">
        <div
          onClick={handleModalOpen}
          className="border-blue-secondary bg-blue-secondary cursor-pointer rounded border-[0.5px] px-[16px] py-[14px]"
        >
          <span className="text-normal body2">
            {selectedDeliveryRequest || '배송 요청 사항 선택'}
          </span>
        </div>
        <Controller
          name="deliveryRequest"
          control={control}
          render={({ field }) => <input type="hidden" {...field} />}
        />
      </div>

      {showCustomInput && (
        <Controller
          name="customDeliveryRequest"
          control={control}
          rules={{
            required: showCustomInput ? '직접 입력 내용을 입력해주세요' : false,
          }}
          render={({ field }) => (
            <InputField
              id="customDeliveryRequest"
              {...field}
              className="text-text-normal max-w-full"
              placeholder="요청 사항을 입력하세요"
            />
          )}
        />
      )}
    </div>
  )
}
