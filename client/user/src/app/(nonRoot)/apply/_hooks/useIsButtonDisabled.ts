'use client'

import type { ApplyStep, ApplySteps } from '@/app/(nonRoot)/apply/_types/funnel'
import { hasNonDropBooks } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import { isPromotion } from '@/utils'
import { useMemo } from 'react'
import { isValidEmail } from '../_utils/purchaseUtils'

export function useIsButtonDisabled(
  step: ApplyStep,
  context: ApplySteps[ApplyStep],
) {
  return useMemo(() => {
    // context.books가 undefined일 가능성이 없도록 기본값 []를 사용합니다.
    const books = context.books ?? []
    if (books.length === 0) return true

    // Step3: terms가 있는 경우
    if (step === 'Step3' && context.terms) {
      const { applyTerms1, applyTerms2, applyTerms3, applyTerms4 } =
        context.terms
      return !(applyTerms1 && applyTerms2 && applyTerms3 && applyTerms4)
    }

    // Step2: shippingInfo가 있는 경우 (타입 좁히기 위해 명시적으로 검사)
    if (step === 'Step2' && context.shippingInfo) {
      const { shippingInfo } = context
      if (isPromotion()) {
        return !(
          shippingInfo.recipient &&
          shippingInfo.phone &&
          shippingInfo.email &&
          isValidEmail(shippingInfo.email)
        )
      }
      if (hasNonDropBooks(books)) {
        return !(
          shippingInfo.recipient &&
          shippingInfo.phone &&
          shippingInfo.email &&
          isValidEmail(shippingInfo.email) &&
          shippingInfo.address &&
          shippingInfo.addressDetail
        )
      }
      return !(
        shippingInfo.recipient &&
        shippingInfo.phone &&
        shippingInfo.email &&
        isValidEmail(shippingInfo.email)
      )
    }

    return false
  }, [step, context])
}
