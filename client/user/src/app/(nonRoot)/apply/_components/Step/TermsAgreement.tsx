'use client'
// import { additionalTerm } from '@/components/Terms'
// Accordion,
import { TitleLabel } from '@tookscan/components'
// import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

// 잠시 에러가 발생해 주석처리
const TermsAgreement = () => {
  // const { context, setStep } = useApplyFunnelStore()
  // 'terms'는 항상 존재한다고 가정하므로, non-null assertion을 사용
  // const terms = context.terms!

  // const isAllChecked =
  //   terms.applyTerms1 &&
  //   terms.applyTerms2 &&
  //   terms.applyTerms3 &&
  //   terms.applyTerms4

  // const handleAllAgreementChange = () => {
  //   const newVal = !isAllChecked
  //   setStep('Step2_1', {
  //     ...context,
  //     terms: {
  //       applyTerms1: newVal,
  //       applyTerms2: newVal,
  //       applyTerms3: newVal,
  //       applyTerms4: newVal,
  //     },
  //   })
  // }

  return (
    <div className="flex flex-col justify-start gap-6">
      <TitleLabel
        title="이용약관 동의"
        description="툭스캔 서비스 이용약관을 확인하고 동의해주세요."
        size="lg"
        type="default"
      />

      {/* <Accordion
        title="전체 동의"
        isCheck={isAllChecked}
        onClick={handleAllAgreementChange}
      />

      <div className="flex flex-col justify-start gap-4">
        <Accordion
          title="서비스 이용약관 동의"
          contents="서비스 이용약관 내용"
          isCheck={terms.applyTerms1}
          onClick={() =>
            setStep('Step2_1', {
              ...context,
              terms: {
                ...terms,
                applyTerms1: !terms.applyTerms1,
              },
            })
          }
        />

        <Accordion
          title="개인정보 처리방침 동의"
          contents="개인정보 처리방침 내용"
          isCheck={terms.applyTerms2}
          onClick={() =>
            setStep('Step2_1', {
              ...context,
              terms: {
                ...terms,
                applyTerms2: !terms.applyTerms2,
              },
            })
          }
        />

        <Accordion
          title="배송 약관 동의"
          contents="배송 약관 내용"
          isCheck={terms.applyTerms3}
          onClick={() =>
            setStep('Step2_1', {
              ...context,
              terms: {
                ...terms,
                applyTerms3: !terms.applyTerms3,
              },
            })
          }
        />

        <Accordion
          title={additionalTerm.title}
          contents={additionalTerm.content}
          isCheck={terms.applyTerms4}
          onClick={() =>
            setStep('Step2_1', {
              ...context,
              terms: {
                ...terms,
                applyTerms4: !terms.applyTerms4,
              },
            })
          }
        />
      </div> */}
    </div>
  )
}

export default TermsAgreement
