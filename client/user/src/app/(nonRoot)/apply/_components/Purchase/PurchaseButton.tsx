'use client'

import { Button, Confirm } from '@tookscan/components'
import Image from 'next/image'
import type { ReactNode } from 'react'
import React from 'react'

import type { ShippingInfo, Terms } from '@/app/(nonRoot)/apply/_types/apply'
import type { ApplyStep, ApplySteps } from '@/app/(nonRoot)/apply/_types/funnel'
import orderCheck from '@/assets/images/order/orderCheck.svg'

interface PurchaseButtonProps {
  // Step 정보 (Step1 | Step2 | Step3)
  step: ApplyStep
  // 현재 Step의 context (books, shippingInfo, terms 등)
  context: ApplySteps[ApplyStep]

  // 모달 제어
  openModal: (node: ReactNode) => void
  closeModal: () => void

  // step 변경 함수, useApplyFunnel().setStep
  setStep: (step: ApplyStep, newContext: ApplySteps[ApplyStep]) => void

  // 버튼 비활성화 여부
  isButtonDisabled: boolean

  // 모바일에서 드롭다운이 열려있는지 여부, 닫는 함수
  isDropdownOpen: boolean
  setIsDropdownOpen: (value: boolean) => void

  // 주문 실행 함수
  apply: () => void

  // Step1 -> Step2 넘어갈 때 새로 만드는 shippingInfo, Step2 -> Step3 넘어갈 때 새로 만드는 terms
  defaultShippingInfo: ShippingInfo
  defaultTerms: Terms
}

export const PurchaseButton: React.FC<PurchaseButtonProps> = ({
  step,
  context,
  openModal,
  closeModal,
  setStep,
  isButtonDisabled,
  isDropdownOpen,
  setIsDropdownOpen,
  apply,
  defaultShippingInfo,
  defaultTerms,
}) => {
  function handleClick() {
    // 모바일에서 열려있으면 닫기
    if (isDropdownOpen) {
      setIsDropdownOpen(false)
    }

    if (step === 'Step1' || step === 'Step2') {
      // Step1 -> Step2, Step2 -> Step3
      const nextStep = step === 'Step1' ? 'Step2' : 'Step3'
      const nextContext = {
        ...context,
        ...(step === 'Step1' && { shippingInfo: defaultShippingInfo }),
        ...(step === 'Step2' && { terms: defaultTerms }),
      }

      setStep(nextStep, nextContext as ApplySteps[ApplyStep])
    } else if (step === 'Step3') {
      // 신청하기 모달 띄우기
      openModal(
        <Confirm title="신청하기">
          <div className="flex w-full flex-col items-center gap-6">
            <Image src={orderCheck} alt="orderCheck" width={72} height={72} />
            <p className="text-center text-gray-900 h3">
              해당 주문을 신청할까요?
            </p>
            <p className="text-center text-gray-500 body2">
              주문목록을 확인하고, 신청해주세요.
            </p>
            <div className="flex w-full gap-3">
              <Button
                variant="secondary"
                size="lg"
                onClick={closeModal}
                className="flex-1"
              >
                닫기
              </Button>
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => {
                  closeModal()
                  apply()
                }}
              >
                신청하기
              </Button>
            </div>
          </div>
        </Confirm>,
      )
    }
  }

  return (
    <Button
      size="lg"
      className="w-full"
      variant="primary"
      disabled={isButtonDisabled}
      onClick={handleClick}
    >
      {step === 'Step3' ? '신청하기' : '다음'}
    </Button>
  )
}
