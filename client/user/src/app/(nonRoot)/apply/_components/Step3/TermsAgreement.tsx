'use client'
import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'
import { additionalTerm } from '@/components/Terms'
import { Accordion, TitleLabel } from '@tookscan/components'
import { useEffect } from 'react'

interface Terms {
  applyTerms1: boolean // 서비스 이용약관
  applyTerms2: boolean // 개인정보 처리방침
  applyTerms3: boolean // 배송 약관
  applyTerms4: boolean // 추가 약관
}

const TermsAgreement = () => {
  const { context, setStep } = useApplyFunnel()

  useEffect(() => {
    if ('terms' in context) {
      setStep('Step3', {
        ...context,
        terms: {
          applyTerms1: false,
          applyTerms2: false,
          applyTerms3: false,
          applyTerms4: false,
        },
      })
    }
  }, [])

  if (!('terms' in context)) return null

  const isAllChecked =
    context.terms.applyTerms1 &&
    context.terms.applyTerms2 &&
    context.terms.applyTerms3 &&
    context.terms.applyTerms4

  const handleAllAgreementChange = () => {
    const newVal = !isAllChecked
    setStep('Step3', {
      ...context,
      terms: {
        applyTerms1: newVal,
        applyTerms2: newVal,
        applyTerms3: newVal,
        applyTerms4: newVal,
      },
    })
  }

  return (
    <div className="flex flex-col justify-start gap-6">
      <TitleLabel
        title="이용약관 동의"
        description="툭스캔 서비스 이용약관을 확인하고 동의해주세요."
        size="lg"
        type="default"
      />

      <Accordion
        title="전체 동의"
        isCheck={isAllChecked}
        onClick={handleAllAgreementChange}
      />

      <div className="flex flex-col justify-start gap-4">
        <Accordion
          title="서비스 이용약관 동의"
          contents="서비스 이용약관 내용"
          isCheck={context.terms.applyTerms1 ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                applyTerms1: !context.terms.applyTerms1,
              },
            })
          }
        />

        <Accordion
          title="개인정보 처리방침 동의"
          contents="개인정보 처리방침 내용"
          isCheck={context.terms.applyTerms2 ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                applyTerms2: !context.terms.applyTerms2,
              },
            })
          }
        />

        <Accordion
          title="배송 약관 동의"
          contents="배송 약관 내용"
          isCheck={context.terms.applyTerms3 ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                applyTerms3: !context.terms.applyTerms3,
              },
            })
          }
        />

        <Accordion
          title={additionalTerm.title}
          contents={additionalTerm.content}
          isCheck={context.terms.applyTerms4 ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                applyTerms4: !context.terms.applyTerms4,
              },
            })
          }
        />
      </div>
    </div>
  )
}

export default TermsAgreement
