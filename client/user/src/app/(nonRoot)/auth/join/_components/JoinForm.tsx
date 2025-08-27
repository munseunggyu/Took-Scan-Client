'use client'

import { useSignUpDefault, useSignUpOAuth } from '@/api/auth'
import { AuthConsent, Credentials } from '@/app/(nonRoot)/auth/join/_components'
import { useAuth, useToast } from '@tookscan/hooks'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useSignupVerificationFlow } from '../_hooks'

const DEFAULT_ERROR_MESSAGE = '알 수 없는 오류가 발생했습니다.'

export type SignupFormData = {
  // 1단계 필드
  username: string
  phone: string
  verificationCode: string
  isVerified: boolean
  isEasyLogin: boolean

  // 약관동의 필드
  joinTerms1: boolean
  joinTerms2: boolean
  joinTerms3: boolean
  marketingAll: boolean
  emailConsent: boolean
  smsConsent: boolean
  allTermsAgreed: boolean

  // 2단계 필드
  serialId: string
  password: string
  confirmPassword: string
  gender: 'MALE' | 'FEMALE'
  birthYear: string
}

interface JoinFormProps {
  step: number
  handleStep: (step: number) => void
}

export const JoinForm = ({ step, handleStep }: JoinFormProps) => {
  const searchParams = useSearchParams()
  const isEasyLogin = searchParams.get('provider') === 'easy'
  const { refetchAuth } = useAuth()
  const router = useRouter()

  const {
    // state
    verificationError,
    isVerificationSent,
    verificationTimer,
    isVerificationExpired,
    isBlocked,
    isCooldown,

    // actions
    sendVerification,
    verifyCode,
    resendCode,
    clearVerificationError,
  } = useSignupVerificationFlow()

  const { showToast } = useToast()

  const methods = useForm<SignupFormData>({
    mode: 'onChange',
    defaultValues: {
      // 1단계 필드
      username: '',
      phone: '',
      verificationCode: '',
      isVerified: false,
      isEasyLogin: false,

      // 약관동의 필드
      joinTerms1: false,
      joinTerms2: false,
      joinTerms3: false,
      marketingAll: false,
      emailConsent: false,
      smsConsent: false,
      allTermsAgreed: false,

      // 2단계 필드
      serialId: '',
      password: '',
      confirmPassword: '',
      gender: 'MALE',
      birthYear: '',
    },
  })

  const { mutate: signUpOauthMutate } = useSignUpOAuth()
  const { mutate: signUpMutate } = useSignUpDefault()

  const handleStepOneComplete = () => {
    const formData = methods.getValues()

    const verificationPayload = {
      phone: formData.phone.replace(/-/g, ''),
      verificationCode: formData.verificationCode,
    }

    verifyCode(verificationPayload, {
      onSuccess: (result) => {
        if (result.success) {
          if (!isEasyLogin) {
            return handleStep(2)
          }

          const signUpPayload = {
            name: formData.username,
            phone_number: formData.phone.replace(/-/g, ''),
            is_receive_email: formData.emailConsent || false,
            is_receive_sms: formData.smsConsent || false,
          }

          signUpOauthMutate(signUpPayload, {
            onSuccess: (res) => {
              if (res.success) {
                refetchAuth()
                window.history.go(-2) // OAuth URL과 join 페이지를 히스토리에서 제거
                window.location.replace('/join/success')
              }
            },
            onError: (error) => {
              showToast(error?.error?.message ?? DEFAULT_ERROR_MESSAGE, 'error')
            },
          })
        } else if (result.error) {
          showToast(result.error?.message ?? DEFAULT_ERROR_MESSAGE, 'error')
        }
      },
    })
  }

  const handleStepTwoComplete = () => {
    const formData = methods.getValues()

    const signUpPayload = {
      name: formData.username,
      serial_id: formData.serialId,
      password: formData.password,
      phone_number: formData.phone.replace(/-/g, ''),
      is_receive_email: formData.emailConsent || false,
      is_receive_sms: formData.smsConsent || false,
      gender: formData.gender as 'MALE' | 'FEMALE',
      birth: formData.birthYear,
    }

    signUpMutate(signUpPayload, {
      onSuccess: (res) => {
        if (res.success) {
          refetchAuth()
          window.location.replace('/join/success')
        }
      },
      onError: (error) => {
        showToast(error?.error?.message ?? DEFAULT_ERROR_MESSAGE, 'error')
      },
    })
  }

  // 최초 브라우저 회원가입 시 뒤로가기 에러 방지
  useEffect(() => {
    if (!isEasyLogin) return
    window.history.pushState(null, '', window.location.href)

    const handleBackButton = () => {
      window.history.pushState(null, '', window.location.href)
      router.replace('/auth/login')
    }

    window.addEventListener('popstate', handleBackButton)

    return () => {
      window.removeEventListener('popstate', handleBackButton)
    }
  }, [])

  return (
    <FormProvider {...methods}>
      {/* {!isEasyLogin && <StepIndicator currentStep={step} />} */}
      <div className="mt-4 flex flex-1 flex-col">
        {step === 1 && (
          <AuthConsent
            isEasyLogin={isEasyLogin}
            onComplete={handleStepOneComplete}
            verificationError={verificationError}
            isVerificationSent={isVerificationSent}
            verificationTimer={verificationTimer}
            isVerificationExpired={isVerificationExpired}
            isBlocked={isBlocked}
            isCooldown={isCooldown}
            sendVerification={sendVerification}
            resendCode={resendCode}
            clearVerificationError={clearVerificationError}
          />
        )}
        {step === 2 && <Credentials onComplete={handleStepTwoComplete} />}
      </div>
    </FormProvider>
  )
}
