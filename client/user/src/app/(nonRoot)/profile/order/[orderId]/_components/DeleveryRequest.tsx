'use client'

import { Icon, InputField } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks'
import { DELIVERY_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'
import { Controller, useFormContext } from 'react-hook-form'

export function DeliveryRequestSelect({ disabled }: { disabled: boolean }) {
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
          onClick={() => {
            if (disabled) {
              return
            }
            handleModalOpen()
          }}
          className={clsx(
            'border-black-200 flex items-center justify-between rounded-md border px-[16px] py-[14px]',
            {
              'bg-blue-disable text-black-300 cursor-not-allowed': disabled,
              'text-text-normal cursor-pointer bg-white': !disabled,
            }
          )}
        >
          <span className="body2">
            {selectedDeliveryRequest || '배송 요청 사항 선택'}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M14.4698 6.96979C14.7626 6.67693 15.2374 6.67701 15.5303 6.96979C15.8232 7.26268 15.8232 7.73744 15.5303 8.03033L10.5303 13.0303C10.2557 13.3049 9.82101 13.3224 9.52643 13.0821L9.46979 13.0303L4.46979 8.03033L4.41803 7.97369C4.17783 7.67911 4.19522 7.24435 4.46979 6.96979C4.74435 6.69522 5.17911 6.67783 5.47369 6.91803L5.53033 6.96979L10.0001 11.4395L14.4698 6.96979Z"
              fill="#BFC4CD"
            />
          </svg>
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
