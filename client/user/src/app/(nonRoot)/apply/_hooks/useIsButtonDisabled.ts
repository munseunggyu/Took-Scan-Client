// useIsButtonDisabled.ts
'use client'

import type { ApplyStep, ApplySteps } from '@/app/(nonRoot)/apply/_types/funnel'
import { hasNonDropBooks } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import { isPromotion } from '@/utils'
import { useMemo } from 'react'
import { isValidEmail } from '../_utils/purchaseUtils'

export function useIsButtonDisabled(
  step: ApplyStep,
  context: ApplySteps[ApplyStep]
) {
  return useMemo(() => {
    const { books = [] } = context
    if (books.length === 0) return true

    // Step3
    if (step === 'Step3' && 'terms' in context) {
      const { applyTerms1, applyTerms2, applyTerms3, applyTerms4 } =
        context.terms
      return !(applyTerms1 && applyTerms2 && applyTerms3 && applyTerms4)
    }

    // Step2
    if (step === 'Step2' && 'shippingInfo' in context) {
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
