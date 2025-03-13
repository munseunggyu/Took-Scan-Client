import { useApplyContext } from '@/app/(nonRoot)/apply/_contexts/ApplyContext'
import { termsData } from '@/components/Terms'
import { Accordion, TitleLabel } from '@tookscan/components'
import { useEffect } from 'react'

const TermsAgreement = () => {
  const { terms, setTerms } = useApplyContext()

  const applyTerms = [
    termsData.applyTerms1,
    termsData.applyTerms2,
    termsData.applyTerms3,
    termsData.applyTerms4,
  ]

  useEffect(() => {
    setTerms((prev) => {
      let changed = false
      const newState = { ...prev }

      if (!('applyTerms1' in newState)) {
        newState.applyTerms1 = false
        changed = true
      }

      if (!('applyTerms2' in newState)) {
        newState.applyTerms2 = false
        changed = true
      }

      if (!('applyTerms3' in newState)) {
        newState.applyTerms3 = false
        changed = true
      }

      if (!('applyTerms4' in newState)) {
        newState.applyTerms4 = false
        changed = true
      }

      return changed ? newState : prev
    })
  }, [setTerms, applyTerms])

  if (applyTerms.length === 0) return null

  const isAllChecked =
    terms.applyTerms1 &&
    terms.applyTerms2 &&
    terms.applyTerms3 &&
    terms.applyTerms4

  const handleAllAgreementChange = () => {
    const newVal = !isAllChecked
    setTerms((prev) => ({
      ...prev,
      applyTerms1: newVal,
      applyTerms2: newVal,
      applyTerms3: newVal,
      applyTerms4: newVal,
    }))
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
          title={termsData.applyTerms1.title}
          contents={termsData.applyTerms1.contents}
          isCheck={terms.applyTerms1 ?? false}
          onClick={() =>
            setTerms((prev) => ({
              ...prev,
              applyTerms1: !prev.applyTerms1,
            }))
          }
        />

        <Accordion
          title={termsData.applyTerms2.title}
          contents={termsData.applyTerms2.contents}
          isCheck={terms.applyTerms2 ?? false}
          onClick={() =>
            setTerms((prev) => ({
              ...prev,
              applyTerms2: !prev.applyTerms2,
            }))
          }
        />

        <Accordion
          title={termsData.applyTerms3.title}
          contents={termsData.applyTerms3.contents}
          isCheck={terms.applyTerms3 ?? false}
          onClick={() =>
            setTerms((prev) => ({
              ...prev,
              applyTerms3: !prev.applyTerms3,
            }))
          }
        />

        <Accordion
          title={termsData.applyTerms4.title}
          contents={termsData.applyTerms4.contents}
          isCheck={terms.applyTerms4 ?? false}
          onClick={() =>
            setTerms((prev) => ({
              ...prev,
              applyTerms4: !prev.applyTerms4,
            }))
          }
        />
      </div>
    </div>
  )
}

export default TermsAgreement
