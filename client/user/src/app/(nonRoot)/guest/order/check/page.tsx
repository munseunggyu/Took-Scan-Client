'use client'

import { getGuestOrder } from '@/api'
import { useMutation } from '@tanstack/react-query'
import { Button, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const GuestOrderInquiry = () => {
  const { showToast } = useToast()
  const [formValues, setFormValues] = useState({
    name: '',
    orderNumber: '',
  })
  const router = useRouter()

  const { mutate: viewOrderMutate } = useMutation({
    mutationKey: ['guestOrder', formValues.name, formValues.orderNumber],
    mutationFn: () => getGuestOrder(formValues.name, formValues.orderNumber),
    onSuccess: (data) => {
      if (data.success) {
        router.push(
          `/guest/order/list?order=${formValues.orderNumber}&name=${formValues.name}&id=${data.data.id}`
        )
      } else if (!data.success && data.error) {
        showToast(
          '주문자 명 또는 주문 번호를 다시 확인해주세요',
          'error',
          'warning-2'
        )
      }
    },
    onError: () => {
      showToast(
        '주문자 명 또는 주문 번호를 다시 확인해주세요',
        'error',
        'warning-2'
      )
    },
  })

  return (
    <div className="flex w-full max-w-[32rem] flex-col gap-12">
      {/* 타이틀 */}
      <div className="mx-auto w-full gap-3 text-left">
        <div className="font-bold text-blue-primary h3">비회원 주문조회</div>
        <div className="mt-2 text-lg font-bold leading-tight text-black-800 title2">
          <p>툭스캔과 함께라면</p>
          <p>간편해지는 나의 생활</p>
        </div>
        <p className="mt-2 text-sm text-gray-600 body2">
          비회원이실 경우, 주문시의 주문번호로 주문조회가 가능해요!
        </p>
      </div>

      {/* 상자 */}
      <div className="w-full max-w-[28rem] rounded-lg bg-white px-[3.12rem] pb-[3.12rem] pt-[1.5rem] shadow-md">
        {/* 상자 제목 */}
        <div className="p-[1.12rem] text-center font-bold text-blue-primary h2">
          비회원 주문조회
        </div>
        <hr className="mt-2 h-[2px] w-full bg-blue-500" /> {/* 디바이더 */}
        {/* 입력 필드 */}
        <div className="mt-8 space-y-4">
          <InputField
            type="simple"
            placeholder="주문자 명"
            value={formValues.name}
            onChange={(e) =>
              setFormValues({ ...formValues, name: e.target.value })
            }
          />
          <InputField
            type="simple"
            placeholder="주문 번호"
            value={formValues.orderNumber}
            onChange={(e) =>
              setFormValues({ ...formValues, orderNumber: e.target.value })
            }
          />
        </div>
        {/* 조회 버튼 */}
        <Button
          className="mt-8 w-full"
          variant="primary"
          size="md"
          onClick={() => {
            viewOrderMutate()
          }}
        >
          조회
        </Button>
        {/* <div className="mt-[2rem] flex w-full items-center justify-center">
          <div className="flex w-fit flex-row rounded-md bg-blue-secondary px-[1rem] py-[0.5rem] text-[0.75rem] text-blue-primary">
            {' '}
            <Icon id="sad" width={17} height={16} />
            주문 번호를 잊었어요
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default GuestOrderInquiry
