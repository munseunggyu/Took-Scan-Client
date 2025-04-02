'use client'
import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'
import { additionalTerm } from '@/components/Terms'
import { Accordion, TitleLabel } from '@tookscan/components'
import { useEffect } from 'react'

const TermsAgreement = () => {
  const { context, setStep } = useApplyFunnel()

  useEffect(() => {
    if ('terms' in context) {
      setStep('Step3', {
        ...context,
        terms: {
          all: false,
          service: false,
          privacy: false,
          shipping: false,
          additional: false,
        },
      })
    }
  }, [])

  if (!('terms' in context)) return null

  const isAllChecked =
    context.terms.service &&
    context.terms.privacy &&
    context.terms.shipping &&
    context.terms.additional

  const handleAllAgreementChange = () => {
    const newVal = !isAllChecked
    setStep('Step3', {
      ...context,
      terms: {
        all: newVal,
        service: newVal,
        privacy: newVal,
        shipping: newVal,
        additional: newVal,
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
          isCheck={context.terms.service ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                service: !context.terms.service,
              },
            })
          }
        />

        <Accordion
          title="개인정보 처리방침 동의"
          contents="개인정보 처리방침 내용"
          isCheck={context.terms.privacy ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                privacy: !context.terms.privacy,
              },
            })
          }
        />

        <Accordion
          title="배송 약관 동의"
          contents="배송 약관 내용"
          isCheck={context.terms.shipping ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                shipping: !context.terms.shipping,
              },
            })
          }
        />

        <Accordion
          title={additionalTerm.title}
          contents={additionalTerm.content}
          isCheck={context.terms.additional ?? false}
          onClick={() =>
            setStep('Step3', {
              ...context,
              terms: {
                ...context.terms,
                additional: !context.terms.additional,
              },
            })
          }
        />
      </div>
    </div>
  )
}

export default TermsAgreement
