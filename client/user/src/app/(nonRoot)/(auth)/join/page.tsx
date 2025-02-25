// Page.tsx (예시)
'use client'

import { useJoinHandlers, useJoinStore } from './JoinStore'
import StepOneUI from './Step/StepOne'
import StepTwoUI from './Step/StepTwo'

const Page = () => {
  const {
    step,
    setStep,
    stepState,
    setStepState,
    verificationState,
    setVerificationState,
    agreement,
    setAgreement,
    adAgreement,
    setAdAgreement,
    emailConsent,
    setEmailConsent,
    smsConsent,
    setSmsConsent,
    isValidating,
    setIsValidating,
    idValidationMessage,
    setIdValidationMessage,
    openModal,
    closeModal,
  } = useJoinStore()

  const handlers = useJoinHandlers({
    stepState,
    setStepState,
    verificationState,
    setVerificationState,
    agreement,
    setAgreement,
    adAgreement,
    setAdAgreement,
    emailConsent,
    setEmailConsent,
    smsConsent,
    setSmsConsent,
    idValidationMessage,
    setIdValidationMessage,
    isValidating,
    setIsValidating,
    openModal,
    closeModal,
  })

  return (
    <div className="mb-12 flex w-full flex-col items-center">
      <div className="mx-auto mt-10 w-full max-w-[25rem] px-4 text-left">
        <div className="font-bold text-blue-primary btn1">회원가입</div>
        <div className="mt-2 font-bold leading-tight text-black-800 title2">
          툭스캔과 함께해요!
        </div>
      </div>
      <div className="w-full max-w-[30rem]">
        {step === 1 ? (
          <StepOneUI setStep={setStep} />
        ) : (
          <StepTwoUI
            stepState={stepState}
            handlers={handlers}
            idValidationMessage={idValidationMessage}
            isValidating={isValidating}
          />
        )}
      </div>
    </div>
  )
}

export default Page
