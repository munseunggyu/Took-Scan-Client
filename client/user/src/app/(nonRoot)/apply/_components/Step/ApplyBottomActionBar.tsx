'use client'

import { BottomActionBar, Button } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import { useEffect, useMemo, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import type { ApplyStep } from '../../_types/funnel'
import { finalCost } from '../../_utils/calculateBookPrice'

interface StepSheetProps {
  step: ApplyStep
  goToNextStep: () => void
}

const ApplyBottomActionBar = ({ step, goToNextStep }: StepSheetProps) => {
  const { isLargeScreen } = useIsMobile()
  const { context, onedayScan } = useApplyFunnelStore()
  const [isFormValid, setIsFormValid] = useState(false)

  const hasBooks = context.books?.length > 0

  const formattedCost = useMemo(
    () => formatWon(finalCost(context.books, context.couponInfo, onedayScan)),
    [context, onedayScan]
  )

  const handleSubmit = () => {}

  // 책 담기 form 유효성 검사
  useEffect(() => {
    const checkFormValidity = () => {
      if (typeof window !== 'undefined') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setIsFormValid(!!(window as any).__scanFormValid)
      }
    }

    checkFormValidity()

    const interval = setInterval(checkFormValidity, 100)

    return () => clearInterval(interval)
  }, [])
  // 책 담기 버튼
  const AddBookButton = () => (
    <Button
      form="scan-form"
      type="submit"
      size="md"
      className="w-full font-semibold"
      disabled={!isFormValid}
      variant={hasBooks ? 'secondary' : 'primary'}
    >
      {hasBooks ? '추가' : `담기`}
    </Button>
  )

  // &&원 주문하기 버튼
  const OrderButton = () => (
    <Button
      type="button"
      onClick={goToNextStep}
      size="md"
      className="w-full font-semibold"
    >
      {formattedCost} 주문하기
    </Button>
  )

  // 최종 제출 버튼튼
  const FinalSubmitButton = () => (
    <Button
      type="button"
      size="md"
      onClick={handleSubmit}
      className="w-full font-semibold"
    >
      {formattedCost} 주문하기
    </Button>
  )

  const renderActionButtons = () => {
    if (isLargeScreen) {
      if (step === 'Step1') {
        return (
          <div className="flex w-full gap-2">
            <AddBookButton />
            {hasBooks && <OrderButton />}
          </div>
        )
      }
      if (step === 'Step2') {
        return <FinalSubmitButton />
      }
      return null
    }

    // Small Screen
    if (step === 'Step1') {
      return (
        <div className="flex w-full gap-2">
          <AddBookButton />
          {hasBooks && (
            <Button
              onClick={goToNextStep}
              size="md"
              className="w-full font-semibold"
            >
              주문 확인하기
            </Button>
          )}
        </div>
      )
    }
    if (step === 'Step2') {
      return <OrderButton />
    }
    if (step === 'Step3') {
      return <FinalSubmitButton />
    }
    return null
  }

  return <BottomActionBar>{renderActionButtons()}</BottomActionBar>
}
export default ApplyBottomActionBar
