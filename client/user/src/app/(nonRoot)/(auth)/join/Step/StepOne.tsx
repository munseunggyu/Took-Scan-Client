'use client'

import { fetchTerms } from '@/api'
import type { Term } from '@/types'
import { TermsType } from '@/types'
import { useQuery } from '@tanstack/react-query'
import { Confirm } from '@tookscan/components'
import { Button } from '@tookscan/components/ui/Button'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import { InputField } from '@tookscan/components/ui/InputField'
import { usePhoneAuth } from '@tookscan/hooks'
import StepIndicator from '../_components/StepIndicator'
import { useJoinStore } from '../JoinStore'

interface StepOneProps {
  setStep: (step: number) => void
}
const StepOneUI = ({ setStep }: StepOneProps) => {
  const {
    agreement,
    setAgreement,
    adAgreement,
    setAdAgreement,
    emailConsent,
    setEmailConsent,
    smsConsent,
    setSmsConsent,
    openModal,
    closeModal,
  } = useJoinStore()

  const {
    formValues,
    setFormValues,
    sendAuth,
    verifyAuth,
    timeLeft,
    formatTime,
  } = usePhoneAuth()

  // 약관 데이터 조회
  const { data: termsData } = useQuery<Term[]>({
    queryKey: ['signupTerms'],
    queryFn: () => fetchTerms(TermsType.SIGN_UP),
  })
  const visibleTerms: Term[] = termsData?.filter((term) => term.isVisible) || []

  // 필수 약관 동의 체크
  const allRequiredAgreed = visibleTerms
    .filter((term) => term.isRequired)
    .every((term) => agreement[term.id])

  const isNextButtonEnabled =
    formValues.username.trim() !== '' &&
    formValues.phone.trim() !== '' &&
    formValues.verificationCode.trim() !== '' &&
    timeLeft > 0 &&
    allRequiredAgreed

  const getFormattedPhone = (phone: string) => {
    const digits = phone.replace(/\D/g, '')
    if (digits.length === 11) {
      return digits.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
    }
    return digits
  }
  const formattedPhone = getFormattedPhone(formValues.phone)

  const handleInputChange = (key: keyof typeof formValues, value: string) => {
    if (key === 'phone') {
      const digits = value.replace(/\D/g, '').slice(0, 11)
      setFormValues((prev) => ({ ...prev, phone: digits }))
    } else if (key === 'verificationCode') {
      const digits = value.replace(/\D/g, '').slice(0, 6)
      setFormValues((prev) => ({ ...prev, verificationCode: digits }))
    } else {
      setFormValues((prev) => ({ ...prev, [key]: value }))
    }
  }

  // 약관 전체 동의 토글
  const handleAllAgreementChange = () => {
    const newState = !visibleTerms.every((term) => agreement[term.id])
    visibleTerms.forEach((term) => {
      setAgreement((prev) => ({ ...prev, [term.id]: newState }))
    })
    setAdAgreement(newState)
    setEmailConsent(newState)
    setSmsConsent(newState)
  }

  const handleAdAgreementChange = () => {
    if (adAgreement) {
      setEmailConsent(false)
      setSmsConsent(false)
      setAdAgreement(false)
    } else {
      setEmailConsent(true)
      setSmsConsent(true)
      setAdAgreement(true)
    }
  }

  const handleConsentChange = (type: 'email' | 'sms') => {
    if (type === 'email') {
      setEmailConsent((prev) => {
        const newVal = !prev
        setAdAgreement(newVal || smsConsent)
        return newVal
      })
    } else {
      setSmsConsent((prev) => {
        const newVal = !prev
        setAdAgreement(emailConsent || newVal)
        return newVal
      })
    }
  }

  const handleOpenPrivacyPolicy = () => {
    openModal(
      <Confirm title="개인정보 수집 및 이용 동의">
        <p className="body2">고객 서비스 이용에 관한 안내 및 이용자 식별</p>
        <div className="mt-4 flex justify-end gap-3">
          <Button variant="secondary" size="md" onClick={closeModal}>
            닫기
          </Button>
        </div>
      </Confirm>
    )
  }

  const handleNext = async () => {
    const result = await verifyAuth()
    if (result.success) {
      setStep(2)
    }
  }

  return (
    <div className="mx-auto mt-6 w-full max-w-[30rem] rounded-lg bg-white p-6 shadow-md">
      <StepIndicator currentStep={1} />
      <div className="mt-4 space-y-4">
        <InputField
          type="simple"
          placeholder="이름"
          value={formValues.username}
          onChange={(e) => handleInputChange('username', e.target.value)}
        />
        <div className="flex space-x-2">
          <InputField
            type="simple"
            placeholder="전화번호"
            value={formattedPhone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
          />
          <Button
            variant="primary"
            size="md"
            onClick={() => sendAuth()}
            disabled={!formValues.username || !formValues.phone}
            className="px-6"
          >
            인증 받기
          </Button>
        </div>
        {timeLeft > 0 && (
          <InputField
            type="simple"
            placeholder="인증번호 입력"
            value={formValues.verificationCode}
            onChange={(e) =>
              handleInputChange('verificationCode', e.target.value)
            }
            suffix={timeLeft > 0 ? formatTime(timeLeft) : '시간 초과'}
          />
        )}
      </div>
      {/* 약관 동의 섹션 */}
      <div className="mt-4 flex items-center">
        <CheckButton
          size="lg"
          isChecked={
            visibleTerms.length > 0 &&
            visibleTerms.every((term) => agreement[term.id])
          }
          onClick={handleAllAgreementChange}
        />
        <span className="ml-1.5 text-black-600">전체 동의</span>
      </div>
      <div className="mt-2 h-[1px] w-full bg-gray-300"></div>
      <div className="mt-2 space-y-0.5">
        {visibleTerms.map((term) => (
          <div key={term.id} className="flex items-center justify-between">
            <div
              className="flex cursor-pointer items-center"
              onClick={() =>
                setAgreement((prev) => ({
                  ...prev,
                  [term.id]: !prev[term.id],
                }))
              }
            >
              <CheckButton
                size="lg"
                isChecked={agreement[term.id] || false}
                onClick={() => {}}
              />
              <span className="ml-1.5 text-black-600">
                {term.isRequired ? '[필수]' : '[선택]'} {term.title}
              </span>
            </div>
            <button
              onClick={() =>
                openModal(
                  <Confirm title={term.title}>
                    <p className="body2">{term.content}</p>
                    <div className="mt-4 flex justify-end gap-3">
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={closeModal}
                      >
                        닫기
                      </Button>
                    </div>
                  </Confirm>
                )
              }
              className="text-gray-600"
            >
              &gt;
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center">
          <CheckButton
            size="lg"
            isChecked={adAgreement}
            onClick={handleAdAgreementChange}
          />
          <span className="ml-1.5 text-black-600">
            [선택] 광고 및 이벤트 목적의 개인정보 수집 및 이용 동의
          </span>
        </div>
        <button className="text-gray-600" onClick={handleOpenPrivacyPolicy}>
          &gt;
        </button>
      </div>
      <div className="mt-2 flex gap-x-4 rounded-md border border-gray-400 p-3">
        <div className="flex items-center gap-x-2">
          <CheckButton
            size="lg"
            isChecked={emailConsent}
            onClick={() => handleConsentChange('email')}
          />
          <span className="text-black-600">E-Mail</span>
        </div>
        <div className="flex items-center gap-x-2">
          <CheckButton
            size="lg"
            isChecked={smsConsent}
            onClick={() => handleConsentChange('sms')}
          />
          <span className="text-black-600">SMS</span>
        </div>
      </div>
      <Button
        variant={isNextButtonEnabled ? 'primary' : 'disabled'}
        size="lg"
        disabled={!isNextButtonEnabled}
        onClick={handleNext}
        className="mt-4 w-full"
      >
        다음
      </Button>
    </div>
  )
}

export default StepOneUI
